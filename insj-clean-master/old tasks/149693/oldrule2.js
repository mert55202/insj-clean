Insider.__external.ajaxListener = function (callback) {
    'use strict';

    var oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob' &&
                this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(url, this.response, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};

Insider.__external.changeLocationConfig = function (options) {
    var activeVariationId = Insider.campaign.userSegment.segments[options.builderId];

    if (!activeVariationId) {
        return false;
    }

    function changeLocation(variationId) {
        var camp = Insider.campaign.get(variationId) || {};
        var ps = camp.pageSettings || camp.ps || {};
        var locationConfig = ps.locationConfig || {};

        if (options.selectedElement) {
            locationConfig.selectedElement = options.selectedElement;
        }

        if (options.insertAction) {
            locationConfig.insertAction = options.insertAction;
        }
    }

    Insider.campaign.isControlGroup(activeVariationId) ?
        changeLocation(Insider.campaign.getFirstVariationByBuilderId(options.builderId).vi) :
        changeLocation(activeVariationId);

    return true;
};

Insider.__external.sendCustomGoal = function (builderId, goalId, checkGoalExistence) {
    var goalOfCamp = Insider.goalBuilder.getGoalBuildersByBuilderId(builderId)[goalId];
    var variationId = Insider.campaign.userSegment.get()[builderId];
    var storageNameOfGoal = 'sp-goal-' + variationId + '-' + goalId;

    if (typeof goalOfCamp === 'undefined' ||
        (checkGoalExistence && Insider.storage.get(storageNameOfGoal, 'localStorage', true) !== null)) {
        return false;
    }

    goalOfCamp.goalList[0]['selectorString'] = 'true';
    Insider.goalBuilder.addGoalTracking();
};

/* OPT-88631 START */
Insider.__external.CustomExitIntent = {
    exitIntentDefined: {},
    exitIntentTriggered: {},
    campaigns: {},
    set: function (campaignConfig) {
        var defaultConfig = {
            element: window,
            type: 'bounce',
            percentageToExit: 0.23
        };

        campaignConfig = Insider.fns.assign(defaultConfig, campaignConfig);
        this.campaigns[campaignConfig.type] = (this.campaigns[campaignConfig.type] || []);
        this.campaigns[campaignConfig.type].push(campaignConfig.builderId);

        if (this.exitIntentDefined[campaignConfig.type] !== true) {
            this.exitIntentDefined[campaignConfig.type] = true;
            this.listenMouseEvents(campaignConfig);
        }

        return false;
    },
    listenMouseEvents: function (config) {
        var that = this;
        var listenEventType = {
            bounce: 'mouseleave.insCustomExitIntent',
            percentage: 'mousemove.insCustomExitIntent',
            fastScroll: 'scroll.insCustomExitIntent'
        };

        if (listenEventType[config.type] !== undefined) {
            that.eventConditionChecker.lastOffset = sQuery(config.element).scrollTop();
            Insider.eventManager.once(listenEventType[config.type], Insider.dom(config.element), function (event) {
                if (that.eventConditionChecker[config.type](event, config) &&
                    that.exitIntentTriggered[config.type] !== true) {
                    that.exitIntentTriggered[config.type] = true;
                    Insider.eventManager.dispatch('ins:' + config.type + ':exit:intent');
                }
            });
            this.listenExitEvents({
                type: config.type,
                element: config.element
            });
        }
    },
    eventConditionChecker: {
        triggerSpeed: 3,
        scrollDirection: -1,
        lastDate: new Date().getTime(),
        bounce: function (event, config) {
            return (event.pageY - Insider.dom(config.element).scrollTop() <= 0);
        },
        percentage: function (event, config) {
            var rangeY = window.innerHeight * config.percentageToExit;
            var rangeX = window.innerWidth * config.percentageToExit;

            return event.pageY < rangeY && (event.pageX < rangeX || event.pageX > (window.innerWidth - rangeX));
        },
        fastScroll: function (event, config) {
            var delayInMs = event.timeStamp - this.lastDate;
            var offset = sQuery(config.element).scrollTop() - this.lastOffset;
            var speedPerMs = (offset / delayInMs).toFixed(2);
            var variationId = Insider.campaign.userSegment.segments[config.builderId];

            if (this.scrollDirection * speedPerMs >= this.triggerSpeed) {
                if (config.cookieControl === true && spApi.storageData('sp-camp-' + variationId) !== null) {
                    return false;
                }

                return true;
            }
            this.lastDate = event.timeStamp;
            this.lastOffset = sQuery(config.element).scrollTop();
        }
    },
    listenExitEvents: function (config) {
        var that = this;

        Insider.eventManager.once('ins:' + config.type + ':exit:intent', window, function () {
            that.campaigns[config.type].forEach(function (builderId) {
                that.showCamp(builderId);
            });
        });
    },
    showCamp: function (builderId) {
        var campaignTypes = {
            info: 'webInfo',
            custom: 'custom'
        };
        var variationId = Insider.campaign.userSegment.segments[builderId];
        var campaign = Insider.campaign.get(variationId);

        if (this.checkCampaignLanguage(campaign.lang)) {
            var campaignType = campaignTypes[campaign.productAlias] || 'info';

            Insider.campaign[campaignType].show(campaign.id);
        }
    },
    checkCampaignLanguage: function (campaignLang) {
        return 'all_ALL' === campaignLang || Insider.systemRules.call('getLang') === campaignLang;
    }
};
/* OPT-88631 END */

/* OPT-84272 START */
(function (self) {
    var storageName = 'ins-personal-proposal-84272';
    var currentLanguage = Insider.systemRules.call('getLang'); /* OPT-98537 */
    var getStorageValues = Insider.storage.localStorage.get(storageName) || {
        personalProposalValues: {
            investmentExpirienceTime: '',
            portfolioOwner: '',
            investentTime: '',
            timeHorizon: '',
            riskTolerence: '',
            investmentInterest: '',
            investmentExpirienceType: '',
            investmentGoals: '',
            annualTopup: false,
            preProposalStart: false,
            investorProfileDone: false,
            investmentGoalsDone: false,
            riskAssessmentStart: false,
            preProposalComplete: false,
            personalizedProposalStart: false,
            initialInvestment: 0
        }
    };
    var buttonSelector = '.chakra-button';
    var mobileSelector = '.css-en-81260j';
    var pathName = Insider.fns.parseURL().pathname;
    var isMobile = Insider.browser.isMobile();
    var eventName = isMobile ? 'touchend' : 'mousedown'; /* OPT-87288 START-END */

    self.init = function () {
        self.setStorage();
        self.checkPageType();
        self.setEvents();
    };

    self.setStorage = function () {
        Insider.storage.localStorage.set({
            name: storageName,
            value: getStorageValues,
            expires: Insider.dateHelper.ONE_YEAR_AS_DAY
        });
    };

    self.checkPageType = function () {
        if (pathName.indexOf('investment-goals') > -1) {
            getStorageValues.personalProposalValues.investorProfileDone = true;
        } else if (pathName === '/proposal/risk-assessment/result') {
            getStorageValues.personalProposalValues.riskTolerence = (Insider.dom('.chakra-heading').text()
                .split(':')[1] || '').trim();
        } else if (pathName.indexOf('risk-assessment') > -1) {
            getStorageValues.personalProposalValues.investmentGoalsDone = true;
            getStorageValues.personalProposalValues.riskAssessmentStart = true;
        }

        self.setStorage();
    };

    self.setEvents = function () {
        var selectors = {
            preProposalCompeteButton: self.getSelector('.css-en-yra272'),
            personalizedProposalStartButton: self.getSelector('.css-en-141hey6'),
            preProposalStartButton: self.getSelector('.css-en-14iiw5g') /* OPT-87288 START-END */
        };

        if (Insider.dom(selectors.preProposalCompeteButton + ', ' + selectors.personalizedProposalStartButton + ', ' +
                selectors.preProposalStartButton).exists()) {
            Insider.eventManager.once(eventName + '.ins:proposal:conditions:84272',
                selectors.preProposalCompeteButton + ', ' + selectors.personalizedProposalStartButton + ', ' +
                selectors.preProposalStartButton,
                function (event) {
                    if ((eventName === 'mousedown' && event.button === 0) || eventName === 'touchend') {
                        /* OPT-87288 START-END */
                        var clickedButtonSelector = Insider.dom(this).attr('class') || '';

                        if (clickedButtonSelector === (selectors.preProposalCompeteButton).replaceAll('.', ' ').trim() &&
                            pathName === '/proposal/risk-assessment/result') {
                            getStorageValues.personalProposalValues.preProposalComplete = true;
                        } else if (clickedButtonSelector === (selectors.personalizedProposalStartButton)
                            .replaceAll('.', ' ').trim() && pathName === '/kyc') {
                            getStorageValues.personalProposalValues.personalizedProposalStart = true;
                        } else if (clickedButtonSelector === (selectors.preProposalStartButton).replaceAll('.', ' ').trim() &&
                            pathName === '/proposal') {
                            getStorageValues.personalProposalValues.preProposalStart = true;
                        }

                        self.setStorage();
                    }
                });
        }

        Insider.eventManager.once(eventName + '.ins:next:button:84272', buttonSelector + '[type=submit]', function () {
            var selector = currentLanguage === 'ar_AR' ? '.css-ar-ze9rp0' : '.css-en-ze9rp0'; /* OPT-98537 */
            var $selection = Insider.dom(selector);

            switch (Insider.fns.parseURL().hash.replace('#', '')) {
                case 'interested-investments':
                    getStorageValues.personalProposalValues.investmentInterest =
                        self.setSelections($selection.find('.chakra-text:first-child')); /* OPT-96427 */
                    break;

                case 'investment-experience':
                    getStorageValues.personalProposalValues.investmentExpirienceTime = $selection.text();

                    break;

                case 'prior-experience':
                    getStorageValues.personalProposalValues.investmentExpirienceType = self.setSelections($selection);

                    break;

                case '1':
                    getStorageValues.personalProposalValues.portfolioOwner = $selection.text();

                    break;

                case '2':
                    getStorageValues.personalProposalValues.investmentGoals = self.setSelections($selection);

                    break;

                case '3':
                    getStorageValues.personalProposalValues.investentTime =
                        Insider.dom('.chakra-slider__marker').text();

                    var timeHorizon = Insider.dom('.chakra-text.css-en-1il8mrf').text();

                    if (timeHorizon.indexOf('short') > -1) {
                        getStorageValues.personalProposalValues.timeHorizon = 'short';
                    } else if (timeHorizon.indexOf('long') > -1) {
                        getStorageValues.personalProposalValues.timeHorizon = 'long';
                    } else {
                        getStorageValues.personalProposalValues.timeHorizon = 'indefinite';
                    }

                    break;

                case '4':
                    getStorageValues.personalProposalValues.initialInvestment = parseInt(
                        (Insider.dom('.chakra-input').val() || '').replaceAll(',', '')) || 0;

                    if (Insider.dom('#topUpInvestmentAnnually ' + selector).text() === 'Yes') {
                        getStorageValues.personalProposalValues.annualTopup = true;
                    }
                    break;
            }

            self.setStorage();
        });
    };

    self.getSelector = function (selector) {
        return buttonSelector + (isMobile ? mobileSelector : selector);
    };

    self.setSelections = function (selector) {
        var selections = [];

        selector.accessNodes(function (element) {
            selections.push(Insider.dom(element).text());
        });

        return String(selections);
    };

    self.init();
})({});
/* OPT-84272 END */

/* OPT-94381 START */
(function (self) {
    /* OPT-98537 START */
    var currentLanguage = Insider.systemRules.call('getLang');
    var isMobile = Insider.browser.isMobile();

    var portfolioSimulatorConfig = {
        en_US: {
            pathname: '/portfolio/simulator',
            riskToleranceSelector: isMobile ? 'button.css-en-sfzjrp' : 'button.css-en-1vna8sd'
        },

        ar_AR: {
            pathname: '/ar/portfolio/simulator',
            riskToleranceSelector: isMobile ? 'button.css-ar-sfzjrp' : 'button.css-ar-1vna8sd'
        }
    };

    if (Insider.fns.parseURL().pathname === portfolioSimulatorConfig[currentLanguage].pathname) { /* OPT-98537 END */
        Insider.fns.onElementLoaded('.chakra-form-control:visible', function () {
            var timeHorizonText = Insider.dom('div[aria-label="Time horizon slider"] p').text();
            var matchedTimeHorizon = timeHorizonText.match('\[0-9]+');
            var riskTolerance = Insider.dom(portfolioSimulatorConfig[currentLanguage].riskToleranceSelector)
                .text().replace('\n', ''); /* OPT-98537 */
            var storageName = 'ins-portfolio-simulator-attributes-OPT94381';
            var timeHorizon = 0;
            var portfolioSimulatorAttributes = {};
            var mutationObserverClass = 'ins-mutation-observer-OPT94381';
            var $chakraForm = Insider.dom('form .chakra-stack:first');
            var chakraFormNode = $chakraForm.nodes[0];

            self.init = function () {
                self.defineMutationObserver();
            };

            self.defineMutationObserver = function () {
                var mutationObserver = new window.MutationObserver(function (mutations) {
                    var targetMutation = Insider.dom(mutations[0].target);

                    if (targetMutation.hasClass('chakra-button') ||
                        targetMutation.attr('name') === 'timeHorizonInYears') {
                        self.setTimeHorizon();

                        portfolioSimulatorAttributes.timeHorizon = timeHorizon;
                        portfolioSimulatorAttributes.riskTolerance =
                            Insider.dom(portfolioSimulatorConfig[currentLanguage].riskToleranceSelector)
                                .text().replace('\n', ''); /* OPT-98537 */

                        self.setStorage();
                    }
                });

                self.createObserver(mutationObserver);
            };

            self.setTimeHorizon = function () {
                timeHorizonText = Insider.dom('div[aria-label="Time horizon slider"] p').text();

                matchedTimeHorizon = timeHorizonText.match('\[0-9]+');

                if (matchedTimeHorizon) {
                    timeHorizon = Number(matchedTimeHorizon[0]);
                }
            };

            self.createObserver = function (mutationObserver) {
                if ($chakraForm.exists() && !$chakraForm.hasClass(mutationObserverClass)) {
                    $chakraForm.addClass(mutationObserverClass);

                    mutationObserver.observe(chakraFormNode, {
                        attributes: true,
                        childList: true,
                        subtree: true,
                        attributeFilter: ['class', 'value']
                    });
                }
            };

            self.setStorage = function () {
                Insider.storage.localStorage.set({
                    name: storageName,
                    value: portfolioSimulatorAttributes,
                    expires: 365
                });
            };

            self.setTimeHorizon();

            portfolioSimulatorAttributes.timeHorizon = timeHorizon;
            portfolioSimulatorAttributes.riskTolerance = riskTolerance;

            self.setStorage();
            self.init();
        }).listen();
    }
})({});
/* OPT-94381 END */
/* OPT-95177 Start */
(function (self) {
    'use strict';

    var proposalStatus = Insider.storage.localStorage.get('ins-visit-proposal95177') || {
        started: false,
        completed: false,
        opportunities: true,
    };

    self.init = function () {
        self.storeVisitHistory();
        self.isOnProposalPage();
        self.isOnProposalSuccessPage();
        self.isClickedOpportunities();
    };

    self.storeVisitHistory = function () {
        Insider.storage.set({
            name: 'ins-visit-proposal95177',
            value: proposalStatus,
            expires: 365
        }, 'localStorage', false);
    };

    self.isOnProposalPage = function () {
        /* OPT-98342 START */
        if ((Insider.fns.hasParameter('/proposal') && !Insider.fns.hasParameter('/result')) ||
            (Insider.fns.hasParameter('/opportunities/unlock') && !Insider.fns.hasParameter('completed'))) {
        /* OPT-98342 END */
            proposalStatus.started = true;

            self.storeVisitHistory();
        }
    };

    self.isOnProposalSuccessPage = function () {
        if (Insider.fns.hasParameter('/proposal/risk-assessment/result') ||
            Insider.fns.hasParameter('/personalized-proposal') ||
            Insider.fns.hasParameter('/opportunities/unlock/completed')) {
            proposalStatus.completed = true;
            proposalStatus.completedUserSpUID = Insider.getUserId(); /* OPT-106173 */

            self.storeVisitHistory();
        }
    };

    /* OPT-102610 START */
    self.isClickedOpportunities = function () {
        if (Insider.fns.parseURL().pathname === '/opportunities/unlock'
            || Insider.fns.parseURL().pathname === '/ar/opportunities/unlock') {
            proposalStatus.opportunities = true;

            self.storeVisitHistory();

            Insider.eventManager.once(Insider.browser.isMobile() ? 'mousedown' : 'click' + '.submit:opportunities:1026101:',
                '.chakra-button:last', function () {
                    if (!(Insider.dom('.chakra-button:last').nodes[0] || {}).disabled) {
                        proposalStatus.opportunities =
                            !(Insider.dom('.chakra-form-control .chakra-radio__input:first').nodes[0] || {}).checked;
                    }

                    self.storeVisitHistory();
                });
        }
    };
    /* OPT-102610 END */

    self.init();
})({});
/* OPT-95177 End */

/* OPT-111738 START */
(() => {
    const storageObject = {
        'ins-5M-saudiRiyals-assets-available': false,
        'ins-10-transactionsPerQuarter': false,
        'ins-3Years-financeSector-experience': false,
        'ins-professionalCertificate': false,
        'ins-CME-certificate': false,
        'ins-CMIA-client': false,
        'ins-registered-CMI-user': false,
        'ins-noneOfTheAbove': false,
    };

    Insider.fns.onElementLoaded('p:contains("Are you a qualified investor?"), p:contains("هل أنت مستثمر مؤهل؟")',
        () => {
            if (Insider.fns.hasParameter('execution-flow')) {
                Insider.fns.onElementLoaded('.chakra-stack .chakra-button[type="submit"]', () => {
                    Insider.eventManager.once('mousedown.continue:button:111738',
                        '.chakra-stack .chakra-button[type="submit"]',
                        () => {
                            Object.keys(storageObject).forEach((value, index) => {
                                const isChecked = index === 0 ? Insider.dom('.chakra-checkbox__input:first:checked') :
                                    Insider.dom(`.chakra-stack div:nth-child(${ index + 1 }) ` +
                                    '.chakra-checkbox__input:checked');

                                storageObject[value] = isChecked.nodes.length ? true : false;

                            });

                            Insider.storage.localStorage.set({
                                name: 'ins-qualified-investor-selections-111738',
                                value: storageObject,
                                expires: 90,
                            });
                        });
                }).listen();
            }
        }
    ).listen();
})({});
/* OPT-111738 END */

/* OPT-131656 START */
((self) => {
    'use strict';

    const getAttributesPayload = {
        partner_name: Insider.partner.name,
        insider_id: Insider.getUserId(),
        attributes: ['c_utm_campaign_first_touch']
    };

    const attributesStorageName = 'ins-user-utm-campaign-first-touch-131656';

    self.init = () => {
        if (Insider.fns.isNull(Insider.storage.localStorage.get(attributesStorageName))) {
            self.sendRequest();
        }
    };

    self.sendRequest = () => {
        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
            headers: {
                'Content-Type': 'application/json'
            },
            data: Insider.fns.stringify(getAttributesPayload),
            parse: true,
            success: (response) => {
                self.setAttributes((((response || {}).data || {}).attributes || {}));
            },
            error: (response) => {
                Insider.logger.log(response);
            }
        });
    };

    self.setAttributes = (attributes) => {
        const utmCampaignFirstTouch = attributes.c_utm_campaign_first_touch || '';

        Insider.storage.localStorage.set({
            name: attributesStorageName,
            value: utmCampaignFirstTouch,
            expires: 14
        });
    };

    self.init();
})({});
/* OPT-131656 END */
/* OPT-149798 START */
((self) => {
    'use strict';

    const optNumber = '149798';

    const classes = {
        style: `ins-style-${ optNumber }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        playButtonen: '.chakra-button.css-md01j2',
        playButtonar: '.chakra-button.css-1jfiabo',
        closeButtonen: '.chakra-modal__close-btn.css-13cwdno',
        closeButtonar: 'chakra-modal__close-btn.css-1a7lz5q',
        videoOverlay: '.chakra-modal__content-container',
        allCampaign: 'div[class^="ins-"]',
    });

    self.init = () => {
        self.reset();
        self.setEvents();
    };

    self.reset = () => {
        Insider.dom(selectors.style).remove();
    };

    self.setEvents = () => {
        const { playButtonen, closeButtonen, videoOverlay, playButtonar, closeButtonar } = selectors;

        Insider.eventManager.once(`click.open:video:${ optNumber }`, `${ playButtonen }, ${ playButtonar }`, () => {
            self.buildCSS();
        });

        Insider.eventManager.once(`pointerup.close:video:${ optNumber }`, `${ closeButtonen },${ closeButtonar }, ${ videoOverlay }`, () => {
            self.reset();
        });
    };

    self.buildCSS = () => {
        const customStyle =
            `${ selectors.allCampaign } {
                z-index: 0 !important;
            }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    return self.init();
})({});
/* OPT-149798 END */