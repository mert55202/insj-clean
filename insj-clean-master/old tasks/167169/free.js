var OPT24500test = spApi.storageData('ins-OPT-24500-test');

if (OPT24500test) {
    /* OPT-15397 START */
    var getJoinedCampaigns = function () {
        var joinedCampaignsCampaigns = '';

        for (var key in window.localStorage) {
            var value = window.localStorage.getItem(key) || '';
            /* OPT-24500 Start */
            var joinedCampaign = '';

            if (key.indexOf('sp-camp') > -1 && value.indexOf('\\"joined\\":true') > -1) {
                joinedCampaign = key.split('-')[2] || '';
            } else if (key.indexOf('ins-wp') > -1) {
                joinedCampaign = (key.split('-')[1] || '') + '-' + (key.split('-')[2] || '');
            }

            if (joinedCampaign) {
                joinedCampaign = ',insider-' + joinedCampaign;
                joinedCampaigns += joinedCampaign;
            }
            /* OPT-24500 End */
        }

        return joinedCampaigns;
    };

    var resetToDefault = function (previousUtm) {
        var utmArray = previousUtm.split(',').filter(function (campaign) {
            return campaign.indexOf('insider') === -1;
        });

        if (utmArray.length > 1) {
            return utmArray.join(',');
        }

        return utmArray.join('');
    };

    var changeQueryParams = function (campaigns) {
        var storageName = 'queryParamsData';
        var queryStorage = JSON.parse(spApi.sessionStorageGet(storageName));
        var utmContentElement = sQuery('.hiddenfield.section').find('[name="UTM_CONTENT"]');

        if (queryStorage === null) {
            var utmContent = campaigns.substring(1);
            var data = {
                value: {
                    utm_content: utmContent
                }
            };

            spApi.sessionStorageSet(storageName, JSON.stringify(data));
            utmContentElement.attr('value', utmContent);
        } else {
            if (queryStorage['value'] === undefined) {
                queryStorage['value'] = {};
            }

            var previousUtm = queryStorage['value']['utm_content'] || '';

            previousUtm = resetToDefault(previousUtm);

            if (campaigns.indexOf(',') === 0) {
                campaigns = campaigns.substring(1);
            }

            if (previousUtm.length > 0 && campaigns.length > 0) {
                previousUtm = previousUtm + ',';
            }

            var utmContent = previousUtm + campaigns;

            queryStorage['value']['utm_content'] = utmContent;
            spApi.sessionStorageSet(storageName, JSON.stringify(queryStorage));
            utmContentElement.attr('value', utmContent);
        }
    };

    var isOnTestDriveFormPage = function () {
        /* OPT-24500 START */
        var urls = ['test-surusu', 'yeni-arac-al', 'yeni-clio-5-kesfedin', 'ilk-sen-ol'];

        return urls.some(function (url) {
            return spApi.hasParameter(url);
        });
        /* OPT-24500 END */
    };

    if (isOnTestDriveFormPage()) {
        var campaigns = getJoinedCampaigns();

        changeQueryParams(campaigns);
    }
    /* OPT-15397 END */
} else {
    /* OPT-15397 START */
    var getJoinedCampaigns = function () {
        var joinedCampaigns = '';

        for (var key in window.localStorage) {
            var value = window.localStorage.getItem(key) || '';

            if (key.indexOf('sp-camp') > -1 && (value.indexOf('\\"joined\\":true') > -1 ||
                    value.indexOf('"joined":true') > -1)) {
                joinedCampaigns = joinedCampaigns + ',insider-' + (key.split('-')[2] || '');
            }
        }

        return joinedCampaigns;
    };

    var resetToDefault = function (previousUtm) {
        var utmArray = previousUtm.split(',').filter(function (campaign) {
            return campaign.indexOf('insider') === -1;
        });

        if (utmArray.length > 1) {
            return utmArray.join(',');
        }

        return utmArray.join('');
    };

    var changeQueryParams = function (campaigns) {
        var storageName = 'queryParamsData';
        var queryStorage = JSON.parse(spApi.sessionStorageGet(storageName));
        var utmContentElement = sQuery('.hiddenfield.section').find('[name="UTM_CONTENT"]');

        if (queryStorage === null) {
            var utmContent = campaigns.substring(1);
            var data = {
                value: {
                    utm_content: utmContent
                }
            };

            spApi.sessionStorageSet(storageName, JSON.stringify(data));
            utmContentElement.attr('value', utmContent);
        } else {
            if (queryStorage['value'] === undefined) {
                queryStorage['value'] = {};
            }

            var previousUtm = queryStorage['value']['utm_content'] || '';

            previousUtm = resetToDefault(previousUtm);

            if (campaigns.indexOf(',') === 0) {
                campaigns = campaigns.substring(1);
            }

            if (previousUtm.length > 0 && campaigns.length > 0) {
                previousUtm = previousUtm + ',';
            }

            var utmContent = previousUtm + campaigns;

            queryStorage['value']['utm_content'] = utmContent;
            spApi.sessionStorageSet(storageName, JSON.stringify(queryStorage));
            utmContentElement.attr('value', utmContent);
        }
    };

    var isOnTestDriveFormPage = function () {
        return spApi.hasParameter('test-surusu') || spApi.hasParameter('yeni-arac-al');
    };

    if (isOnTestDriveFormPage()) {
        var campaigns = getJoinedCampaigns();

        changeQueryParams(campaigns);
    }
    /* OPT-15397 END */
}

/* OPT-16579 START */
sQuery.each(Insider.campaign.all, function (index, camp) {
    /* OPT-25958 START - END */
    if (camp.productAlias === 'info') {
        spApi.getCamp(camp.id).show(function () {
            sQuery('.sp-advanced-css-' + camp.id + ' .sp-fancybox-iframe').pm(function () {
                sQuery('head').append('<script href="https://cdn.api.useinsider.com/' +
                    'Renault+Life/RenaultLife-Regular.ttf" rel="stylesheet" "></script>');
                sQuery('div').css('font-family', 'Renault Light');
                sQuery('span').css('font-family', 'Renault Light');
            }, undefined, camp.id);
        });
    }
});
/* OPT-16579 END */
/* OPT-27713 Start */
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
/* OPT-27713 End*/

/* OPT-29427 START */
(function (self) {
    var localStorageSelector = 'ins-joined-campaigns-OPT-29427';
    var spUID = Insider.storage.get('spUID', 0, 1) || '';
    var deviceType = Insider.browser.isMobile() ? 'mobile' : 'desktop';
    var variationId = 677;

    self.construct = function () {
        /* OPT-39234 START */
        var storageValue = Insider.storage.get(localStorageSelector) || [];
        var alreadyJoinedCampaigns = typeof storageValue === 'string' ? JSON.parse(storageValue || '[]') : storageValue;
        /* OPT-39234 END */
        var joinedCampaigns = self.getJoinedCampaigns();
        var justJoinedCampaigns = self.getDifferentCampaigns(alreadyJoinedCampaigns, joinedCampaigns);
        var isDataSentBefore = false;

        if (justJoinedCampaigns.length > 0) {
            self.setSubmitEvents(alreadyJoinedCampaigns, justJoinedCampaigns);
            self.getAjaxRequestsPayload(function (url, response, data) {
                if (url.indexOf('/wired/commerce/v1/async/wired-service-leads/api/v2/leads') > -1) {
                    var leadSubmissionId = JSON.parse(data).leadInfo.leadSubmissionId;
                    var pn = JSON.parse(data).client.mobilePhone;
                    var em = JSON.parse(data).client.email;
                    var optin = JSON.parse(data).client.generalOptin;

                    if (!isDataSentBefore) {
                        isDataSentBefore = true;
                        self.sendDataToInfo(leadSubmissionId, justJoinedCampaigns.pop(), pn, em, optin);
                    }
                }
            });
        }

        Insider.__external.isListeningFormSubmit39234 = true; /* OPT-39234 */
    };

    /* OPT-59227 Start */
    self.getJoinedCampaigns = function () {
        var allStorageDataItems = Insider.storage.all();
        var joinedCampaigns = [];

        Object.values(allStorageDataItems).forEach(function (storageDataItem) {
            if (storageDataItem.name.indexOf('sp-camp') !== -1 || storageDataItem.name.indexOf('ins-wp') !== -1 ||
                storageDataItem.name.indexOf('sp-goal') !== -1) {
                var storageDataItemsValue = storageDataItem.value;
                var storageDataItemName = storageDataItem.name.split('-');

                if (!Insider.campaign.custom.isControlGroup(storageDataItemName[2]) &&
                    (storageDataItemsValue.joDa || (storageDataItemsValue.value || {}).joDa ||
                    (storageDataItemsValue.goalType || {}) === 'join')) {
                    joinedCampaigns.indexOf(storageDataItem.name) === -1 && joinedCampaigns.push(storageDataItem.name);
                }
            }
        });

        return joinedCampaigns;
    };
    /* OPT-59227 End */

    self.getDifferentCampaigns = function (alreadyJoinedCampaigns, joinedCampaigns) {
        var justJoinedCampaigns = [];

        joinedCampaigns.forEach(function (justJoinedCampaignName) {
            if (alreadyJoinedCampaigns.indexOf(justJoinedCampaignName) === -1) {
                justJoinedCampaigns.indexOf(justJoinedCampaignName) === -1 &&
                    justJoinedCampaigns.push(justJoinedCampaignName);
            }
        });

        return justJoinedCampaigns;
    };

    self.setSubmitEvents = function (oldCampaigns, newCampaigns) { /* OPT-59227 Start */
        Insider.eventManager.once('click.ins-OPT-31877', '.Button_navNext.CheckoutNavigationButtons__button',
            function () {
                Insider.storage.localStorage.set({ name: 'REN_ORIGIN', value: 'INSIDER', expires: 1 }); /* OPT-59227 End */ /* OPT-109184 */

                self.saveNewCampaigns(oldCampaigns, newCampaigns);
            });
    };

    self.saveNewCampaigns = function (oldCampaigns, newCampaigns) {
        newCampaigns.forEach(function (newCampaign) {
            oldCampaigns.push(newCampaign);
        });

        Insider.storage.set({
            name: localStorageSelector,
            value: oldCampaigns
        });
    };

    self.getAjaxRequestsPayload = function (callback) {
        var oldSend = XMLHttpRequest.prototype.send;

        XMLHttpRequest.prototype.send = function (data) {
            function handler() {
                if (this.status === 202 && typeof callback === 'function') {
                    callback(this.responseURL, this.responseText, data);
                }
            }

            this.removeEventListener('readystatechange', handler);
            this.addEventListener('readystatechange', handler.bind(this));
            oldSend.apply(this, arguments);
        };
    };

    self.sendDataToInfo = function (leadSubmissionId, campaignName, phone, email, optinText) {
        /* OPT-78112 START */
        var infoData = {
            form_data: [
                {
                    type: 'text',
                    id: '5095415328101',
                    text: 'campName',
                    required_question: false,
                    options: [
                        {
                            id: '1597857621550',
                            text: campaignName,
                            type: 'text'
                        }
                    ]
                },
                {
                    type: 'text',
                    id: '8969115588905',
                    text: 'leadSubmissionId',
                    required_question: false,
                    options: [
                        {
                            id: '7114594598570',
                            text: leadSubmissionId,
                            type: 'text'
                        }
                    ]
                },
                {
                    type: 'text',
                    id: '0020639851829',
                    text: 'deviceType',
                    required_question: false,
                    options: [
                        {
                            id: '6009293519382',
                            text: deviceType,
                            type: 'text'
                        }
                    ]
                }
            ],
            coupon_action: {
                type: 'none'
            },
            campaign_id: variationId,
            uid: spUID,
            source: 'https://www.renault.com.tr/'
        };

        fetch('https://carrier.useinsider.com/v2/form/save-questionnaire/renault', {
            headers: {
                'accept': '*/*',
                'accept-language': 'en-US,en;q=0.9',
                'cache-control': 'no-cache',
                'content-type': 'application/json',
                'partner': 'renault',
                'pragma': 'no-cache',
                'sec-ch-ua': '" Not A;Brand";v="99", "Chromium";v="96", "Google Chrome";v="96"',
                'sec-ch-ua-mobile': '?0',
                'sec-ch-ua-platform': '"Linux"',
                'sec-fetch-dest': 'empty',
                'sec-fetch-mode': 'cors',
                'sec-fetch-site': 'same-site'
            },
            referrer: 'https://www.renault.com.tr/',
            referrerPolicy: 'strict-origin-when-cross-origin',
            body: Insider.fns.stringify(infoData),
            method: 'POST',
            mode: 'cors',
            credentials: 'omit'
        });
        /* OPT-78112 END */

        /* OPT-167854 START */
        const optin = optinText === 'Yes';

        const data = {
            partner: Insider.partner.name,
            source: 'web',
            users: [{
                insider_id: Insider.getUserId(),
                attributes: {
                    so: optin,
                    wbo: optin,
                    eo: optin,
                    em: email,
                    pn: phone
                }
            }],
            lane: 2
        };

        fetch('https://unification.useinsider.com/api/attribute/v1/update', {
            body: Insider.fns.stringify(data),
            method: 'POST',
        }).catch((error) => {
            Insider.logger.log(`${ error } ,variationId: ${ variationId }`);
        });
        /* OPT-167854 END */
    };

    if (Insider.systemRules.call('isOnCartPage')) {
        !Insider.__external.isListeningFormSubmit39234 && self.construct(); /* OPT-39234 */
    }
}({}));

if (Insider.fns.hasParameter('utm_content') && Insider.fns.hasParameter('webPushId')) {
    var pushName = Insider.fns.getParameter('utm_content');
    var pushId = Insider.fns.getParameter('webPushId');
    var currentDate = new Date().getTime();

    Insider.storage.set({
        name: 'ins-wp-' + pushName,
        value: {
            pushName: pushName,
            pushId: pushId,
            joined: true,
            joDa: currentDate
        }
    });
}
/* OPT-29427 END */

/* OPT-40438 START */
Insider.__external.showTestDriveInfoAboveButton = function (builderId) {
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var infoBoxSelector = '.sp-fancybox-wrap-' + variationId;
    var testDriveBtnSelector = 'a.SubNav__button.Button.Button_ghost';

    Insider.fns.onElementLoaded(infoBoxSelector, function (element) {
        var locationFixClass = 'ins-info-position-' + variationId;

        element.addClass(locationFixClass).insertBefore(testDriveBtnSelector);

        Insider.dom('#ins-custom-style-' + variationId).remove();
        Insider.dom('head').append('<style id="ins-custom-style-' + variationId + '"> .' +
            locationFixClass + '{ transform: translate3d(-25%, -100%, 10px);' +
            'top: auto !important; left: auto !important; z-index: 9999999 !important; }</style>');

        Insider.dom(testDriveBtnSelector).css('z-index', '99999');
        Insider.dom('.SubNav').css('z-index', 10);

        Insider.fns.onElementLoaded('.sp-fancybox-overlay', function (el) {
            el.insertBefore('.SubNav__button.Button.Button_primary');
        }).listen();
    }).listen();

    return true;
};
/* OPT-40438 END */

/* OPT-46392 START */
Insider.__external.ajaxListener = function (callback) {
    'use strict';

    var oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob' &&
                this.readyState === 4 && (this.status === 200 || this.status === 202) &&
                typeof callback === 'function') {
                callback(url.toString(), this.response, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};

Insider.__external.insertBannerImage = function (config) {
    var self = {};

    self.init = function () {
        self.reset();
        self.addStyle();
        self.insertHTML();
        self.setEvents();
    };

    self.reset = function () {
        Insider.dom('.ins-custom-style-' + config.variationId + ',.ins-custom-banner-wrapper-' + config.variationId)
            .remove();
    };

    self.addStyle = function () {
        var bannerStyle = '<style type="text/css" class="ins-custom-style-' + config.variationId + '">' +
            '.ins-custom-banner-wrapper-' + config.variationId + ' {' +
            '    width: 100%;' +
            '    min-height: 400px;' +
            '    background: white;' +
            '}' +
            '.ins-custom-banner-wrapper-' + config.variationId + ' .ins-custom-banner-container {' +
            '    background: #f3f5f6;' +
            '    min-height: 350px;' +
            '    margin-top: 40px;' +
            '    margin-bottom: 10px;' +
            '    grid-template-columns: 50% 50%;' +
            '    display: grid;' +
            '}' +
            '.ins-custom-banner-wrapper-' + config.variationId + ' .ins-custom-banner-container img {' +
            '    height: 350px;' +
            '    margin: auto;' +
            '    margin-right: 0;' +
            '}' +
            '.ins-custom-banner-wrapper-' + config.variationId + ' .ins-banner-content {' +
            '    display: inline-block;' +
            '    text-align: center;' +
            '}' +
            '.ins-custom-banner-wrapper-' + config.variationId + ' .ins-banner-content h1 {' +
            '    font-size: 3.5rem;' +
            '    width: 95%;' +
            '    margin: 5% auto;' +
            '    font-weight: bold;' +
            '}' +
            '.ins-custom-banner-wrapper-' + config.variationId + ' .ins-banner-content span {' +
            '    font-size: 2rem;' +
            '}' +
            '.ins-custom-banner-wrapper-' + config.variationId + ' .ins-banner-buttons {' +
            '    margin: 20px 0;' +
            '}' +
            '.ins-custom-banner-wrapper-' + config.variationId + ' .ins-banner-button {' +
            '    width: 256px;' +
            '    margin: 1%' +
            '}';

        Insider.dom('head').append(bannerStyle);

    };

    self.insertHTML = function () {
        var bannerHTML = '' +
            '<div class="ins-custom-banner-wrapper-' + config.variationId + '">' +
            '    <div class="ins-custom-banner-container">' +
            '        <img src="' + config.imageURL + '">' +
            '        <div class="ins-banner-content">' +
            '            <h1>' + config.strapline + '</h1>' +
            '            <span>' + config.description + '</span>' +
            '            <div class="ins-banner-buttons">' +
            '                <button class="Button Button_ghost ins-banner-button sp-custom-' +
            config.variationId + '-1" ' +
            'data-track-button-text="' + config.ctaFirst.toLocaleUpperCase() + '">' +
            config.ctaFirst + '</button>' + (config.ctaSecond && config.ctaSecondURL ? '<button ' +
                'class="Button Button_primary ins-banner-button sp-custom-' + config.variationId +
                '-2" data-track-button-text="' +
                config.ctaSecond.toLocaleUpperCase() + '">' + config.ctaSecond + '</button>' : '') +
            '            </div>' +
            '        </div>' +
            '    </div>' +
            '</div>';

        Insider.fns.onElementLoaded(config.insertSelector, function () {
            Insider.dom(config.insertSelector)[config.insertAction](bannerHTML);
        }).listen();
    };

    self.setEvents = function () {
        if (!Insider.__external.urlListenerSet) {
            Insider.__external.urlListenerSet = true;
            Insider.__external.previousURL = window.location.href;

            Insider.observer.observe(Insider.dom('html').getNode(0), Insider.fns.debounce(function () {
                var currentURL = window.location.href;

                if (Insider.__external.previousURL !== currentURL) {
                    Insider.eventManager.dispatch('ins:url:changed', {
                        previousURL: Insider.__external.previousURL,
                        currentURL: window.location.href
                    });

                    Insider.__external.previousURL = window.location.href;
                }
            }, 100));
        }

        Insider.eventManager.once('ins:url:changed.ins:changed:' + config.variationId, function () {
            self.reset();
        });

        config.builderId = config.builderId || Insider.campaign.getBuilderIdByVariationId(config.variationId);

        if (config.ctaFirstGoalId) {
            Insider.eventManager.once('click.ins:click:first:' + config.variationId,
                '.ins-custom-banner-wrapper-' + config.variationId + ' .ins-banner-button:eq(0)',
                function (event) {
                    event.preventDefault();

                    if (!Insider.__external['goalSent' + config.ctaFirstGoalId]) {
                        Insider.__external['goalSent' + config.ctaFirstGoalId] = true;

                        Insider.__external.sendCustomGoal(config.builderId, config.ctaFirstGoalId, true);
                    }

                    setTimeout(function () {
                        window.location.href = config.ctaFirstURL;
                    }, 100);
                });
        }

        if (config.ctaSecondGoalId) {
            Insider.eventManager.once('click.ins:click:second:' + config.variationId,
                '.ins-custom-banner-wrapper-' + config.variationId + ' .ins-banner-button:eq(1)',
                function (event) {
                    event.preventDefault();

                    if (!Insider.__external['goalSent' + config.ctaSecondGoalId]) {
                        Insider.__external['goalSent' + config.ctaFirstGoalId] = true;

                        Insider.__external.sendCustomGoal(config.builderId, config.ctaSecondGoalId, true);
                    }

                    setTimeout(function () {
                        window.location.href = config.ctaSecondURL;
                    }, 100);
                });
        }
    };

    self.init();
};

(function () {
    var baseUrl = {
        brochure: 'https://cdn.group.renault.com/ren/tr/brochures',
        general: 'https://www.renault.com.tr/binek-araclar',
        image: 'https://www.renault.com.tr/agg/vn/unique/ONE_DACIA_PP_LARGE_DENSITY2/ONE_CF_DACIA_RECAP_VIEW1.png?uri=',
        sale: 'https://www.renault.com.tr/bize-ulasin/yeni-arac-model-secimi/yeni-arac-al.html?modelAdminId='
    };
    var storage = {
        lastVisitedProduct: 'ins-last-visited-product-details-46725',
        lastVisitedConfigurator: 'ins-last-visited-configurator-details-46725',
        lastCompletedConfigurator: 'ins-last-completed-configurator-details-46725',
        isJoined: 'ins-configurator-joined-46725',
        isDone: 'ins-configurator-done-46725',
        successfulLead: 'ins-lead-collected-46725'
    };

    Insider.__external.vehicleDetails = {
        'yeni-clio': {
            name: 'Yeni CLIO',
            compare: baseUrl.general + '/yeni-clio/karsilastirma.html',
            brochure: baseUrl.brochure + '/clio-bja/Yeni-CLIO-11.2020-v2.pdf',
            configurator: baseUrl.general + '/yeni-clio/konfigurator.html',
            sale: baseUrl.sale + 'clio-bja-ph1',
            image: baseUrl.image + 'https://tr.co.rplug.renault.com/product/model/CL5/yeni-clio/c/A-ENS_0MDL2P1SERIELIM3_-TEEQB',
            strapline: {
                bannerA: 'Hangi #BENZER5İZ Yeni CLIO sensin? ',
                bannerB: 'Hemen kendi #BENZER5İZ Yeni CLIO\'nu oluştur. ₺2.200\'den başlayan fiyatlarla seni bekliyor.'
            },
            price: {
                monthly: '₺2.200',
                annually: '₺155.000',
                monthlyV2: '₺2.225 / ay'
            }
        },
        'clio': {
            name: 'CLIO',
            compare: baseUrl.general + '/clio/karsilastirma.html',
            brochure: baseUrl.brochure + '/CLIO-HB-One-Page-Brosur-112020.pdf.asset.pdf/86c791acaa.pdf',
            configurator: baseUrl.general + '/clio/konfigurator.html',
            sale: baseUrl.sale + 'clio-b98-ph2',
            image: baseUrl.image + 'https://tr.co.rplug.renault.com/product/model/CL4/clio-hb/c/A-ENS_0MDL2P1SERIELIM1_-TENNP',
            strapline: {
                bannerA: 'Hangi CLIO senin tarzını yansıtır? ',
                bannerB: 'Kendi CLIO\'nu oluşturmaya hazır mısın? ₺1.700\'den başlayan fiyatlarla seni bekliyor.'
            },
            price: {
                monthly: '₺1.700',
                annually: '₺137.900',
                monthlyV2: '₺1.728 / ay'
            }
        },
        'clio-sport-tourer': {
            name: 'CLIO Sport Tourer',
            compare: baseUrl.general + '/clio-sport-tourer/karsilastirma.html',
            brochure: baseUrl.brochure + '/CLIO-ST-One-Page-Brosur-112020.pdf',
            configurator: baseUrl.general + '/clio-sport-tourer/konfigurator.html',
            sale: baseUrl.sale + 'clio-estate-k98-ph2',
            image: baseUrl.image + 'https://tr.co.rplug.renault.com/product/model/CK4;ck=VP/clio-sport-tourer/c/A-ENS_0MDL2P1SERIELIM1_-TENNP',
            strapline: {
                bannerA: 'Hangi CLIO Sport Tourer tam senin için? ',
                bannerB: 'Kendi CLIO Sport Tourer\'nu oluşturmaya hazır mısın? ₺1.700\'den başlayan fiyatlarla seni bekliyor.'
            },
            price: {
                monthly: '₺1.700',
                annually: '₺140.900',
                monthlyV2: '₺1.773 / ay'
            }
        },
        'yeni-captur': {
            name: 'Yeni CAPTUR',
            compare: baseUrl.general + '/yeni-captur/karsilastirma.html',
            brochure: baseUrl.brochure + '/captur-hjb-ph1/Yeni-CAPTUR-10.2020.pdf',
            configurator: baseUrl.general + '/yeni-captur/konfigurator.html',
            sale: baseUrl.sale + 'captur-hjb-ph1',
            image: baseUrl.image + 'https://tr.co.rplug.renault.com/product/model/CP1/hjb/c/A-ENS_0MDL2P1SERIELIM3_-TEEPY',
            strapline: {
                bannerA: '#HerTürlü seni yansıtan Yeni CAPTUR hangisi? ',
                bannerB: '#HerTürlü seni yansıtan Yeni CAPTUR\'u oluşturmaya hazır mısın? ₺3.500\'den başlayan fiyatlarla seni bekliyor.'
            },
            price: {
                monthly: '₺3.500',
                annually: '₺298.000',
                monthlyV2: '₺3.503 / ay'
            }
        },
        'suv-kadjar': {
            name: 'Yeni KADJAR',
            compare: baseUrl.general + '/suv-kadjar/karsilastirma.html',
            brochure: baseUrl.brochure + '/kadjar-hfe-ph2/Kadjar-ph2-032020.pdf.asset.pdf/bc258cc403.pdf?modelAdminId=kadjar-hfe-ph2',
            configurator: baseUrl.general + '/suv-kadjar/konfigurator.html',
            sale: baseUrl.sale + 'kadjar-hfe-ph2',
            image: baseUrl.image + 'https://tr.co.rplug.renault.com/product/model/FEH/kadjar/c/A-ENS_0MDL2P1SERIELIM2_-TERQH',
            strapline: {
                bannerA: 'Yeni KADJAR ile yeni maceraları keşfetmeye hazır mısın? ',
                bannerB: 'Tam istediğin gibi Yeni KADJAR oluşturmak için hazır mısın? ₺4.000\'den başlayan fiyatlarla seni bekliyor.'
            },
            price: {
                monthly: '₺4.000',
                annually: '₺362.100',
                monthlyV2: '₺4.052 / ay'
            }
        },
        'megane-sedan': {
            name: 'MEGANE Sedan',
            compare: baseUrl.general + '/megane-sedan/karsilastirma.html',
            brochure: baseUrl.brochure + '/megane-sedan/Megane-Sedan-032020.pdf',
            configurator: baseUrl.general + '/megane-sedan/konfigurator.html',
            sale: baseUrl.sale + 'megane-sedan-lff-ph1',
            image: baseUrl.image + 'https://tr.co.rplug.renault.com/product/model/FF1/megane-sedan/c/A-TEKPN-ENS_0MDL2P1SERIELIM2_',
            strapline: {
                bannerA: 'Hangi MEGANE Sedan sensin, Klasik, Spor ya da Şık?',
                bannerB: 'Tam istediğin gibi MEGANE Sedan oluşturmak için hazır mısın? ₺2.600\'den başlayan fiyatlarla seni bekliyor.'
            },
            price: {
                monthly: '₺2.600',
                annually: '₺201.100',
                monthlyV2: '₺2.626 / ay'
            }
        },
        'yeni-talisman': {
            name: 'Yeni TALISMAN',
            compare: baseUrl.general + '/yeni-talisman/karsilastirma.html',
            brochure: baseUrl.brochure + '/talisman-lfd/talisman-lfd-ph2/Yeni-TALISMAN-11.2020.pdf',
            configurator: baseUrl.general + '/yeni-talisman/konfigurator.html',
            sale: baseUrl.sale + 'talisman-lfd-ph2',
            image: baseUrl.image + 'https://tr.co.rplug.renault.com/product/model/FDL/talisman/c/A-ENS_0MDL2P1SERIELIM2_-TEKNG',
            strapline: {
                bannerA: 'Hangi TALISMAN sensin, Klasik, Spor ya da Şık?',
                bannerB: 'Tam istediğin gibi TALISMAN oluşturmak için hazır mısın? ₺5.800\'den başlayan fiyatlarla seni bekliyor.'
            },
            price: {
                monthly: '₺5.800',
                annually: '₺520.000',
                monthlyV2: '₺5.879 / ay'
            }
        },
        'symbol': {
            name: 'SYMBOL',
            compare: baseUrl.general + '/symbol/karsilastirma.html',
            brochure: baseUrl.brochure + '/symbol-l46/tr-renault-symbol-112019.pdf',
            configurator: baseUrl.general + '/symbol/konfigurator.html',
            sale: baseUrl.sale + 'symbol-l46-ph2',
            image: baseUrl.image + 'https://tr.co.rplug.renault.com/product/model/46L/symbol/c/A-ENS_0MDL2P1SERIELIM1_-TECNM',
            strapline: {
                bannerA: 'Hangi SYMBOL sensin, Klasik, Spor ya da Şık?',
                bannerB: 'Tam istediğin gibi SYMBOL oluşturmak için hazır mısın? ₺2.100\'den başlayan fiyatlarla seni bekliyor.'
            },
            price: {
                monthly: '₺2.100',
                annually: '₺141.050',
                monthlyV2: '₺2.118 / ay'
            }
        },
        'yeni-koleos': {
            name: 'Yeni KOLEOS',
            compare: baseUrl.general + '/yeni-koleos/karsilastirma.html',
            brochure: baseUrl.brochure + '/koleos-hzg-ph2/Yeni-Koleos-102020.pdf',
            configurator: baseUrl.general + '/yeni-koleos/konfigurator.html',
            sale: baseUrl.sale + 'koleos-hzg-ph2',
            image: baseUrl.image + 'https://tr.co.rplug.renault.com/product/model/ZGH/koleos/c/A-ENS_0MDL2P1SERIELIM1_-TENPN',
            strapline: {
                bannerA: 'Yeni KOLEOS ile yeniden tanışmaya hazır mısın? ',
                bannerB: 'Tam istediğin gibi Yeni KOLEOS oluşturmak için hazır mısın? ₺5.100\'den başlayan fiyatlarla seni bekliyor.'
            },
            price: {
                monthly: '₺5.100',
                annually: '₺493.100',
                monthlyV2: '₺5.164 / ay'
            }
        }
    };

    if (Insider.systemRules.call('isOnProductPage')) {
        Insider.storage.set({
            name: storage.lastVisitedProduct,
            value: {
                id: Insider.systemRules.call('getCurrentProduct').id
            },
            expires: 7
        });
    }

    if (Insider.dom('.GridContainer .CfgSteps:contains("KONFİGÜRATÖR")').exists() &&
        Insider.fns.hasParameter('konfigurator') && Insider.fns.hasParameter('binek-araclar')) {
        var lastVisitedConfiguratorDetails = {
            id: (window.location.href.split('araclar/')[1] || '').split('/')[0],
            url: window.location.href.split('?')[0],
            image: (Insider.__external.vehicleDetails[(window.location.href.split('araclar/')[1] || '')
                .split('/')[0]] || {}).image
        };
        var configuratorParameter = Insider.fns.getParameter('conf');

        if (configuratorParameter) {
            lastVisitedConfiguratorDetails.url += '?conf=' + configuratorParameter;
            lastVisitedConfiguratorDetails.image = baseUrl.image + configuratorParameter;
        }

        Insider.storage.set({
            name: storage.lastVisitedConfigurator,
            value: lastVisitedConfiguratorDetails,
            expires: 7
        });
    }

    if (Insider.dom('.GridContainer .CfgSteps__steps > li:eq(5) .CfgStep__button.is-active').exists() &&
        Insider.fns.hasParameter('konfigurator') && Insider.fns.hasParameter('binek-araclar')) {
        Insider.storage.set({
            name: storage.lastCompletedConfigurator,
            value: lastVisitedConfiguratorDetails,
            expires: 7
        });

        Insider.storage.set({
            name: storage.isDone,
            value: true,
            expires: 7
        });
    }

    Insider.eventManager.once('click.ins:configurator:join:46392',
        '.SubNav__buttons [data-track-button-text="KONFİGÜRATÖR"], ' +
        ' .SubNav__buttons [data-track-button-text="Konfigüratör"]',
        function () {
            Insider.storage.set({
                name: storage.isJoined,
                value: true,
                expires: 7
            });
        });

    if (!Insider.__external.leadFormListenerSet) {
        Insider.__external.leadFormListenerSet = true;

        Insider.__external.ajaxListener(function (url) {
            if (url.indexOf('api/v2/leads') > -1) {
                Insider.storage.set({
                    name: storage.successfulLead,
                    value: true,
                    expires: 7
                });
            }
        });
    }

    Insider.__external.isUserAbandonedConfigurator = function () {
        return Insider.storage.get(storage.isJoined) !== null &&
            Insider.storage.get(storage.isDone) === null;
    };

    Insider.__external.isUserCompletedConfigurator = function () {
        return Insider.storage.get(storage.isDone) !== null;
    };

    Insider.__external.isUserNonInteractionConfigurator = function () {
        return Insider.storage.get(storage.isJoined) === null &&
            Insider.storage.get(storage.isDone) === null;
    };

    Insider.__external.isUserSubmittedLead = function () {
        return Insider.storage.get(storage.successfulLead) !== null;
    };

    Insider.__external.lastVisitedConfiguratorDetails = function () {
        return Insider.storage.get(storage.lastVisitedConfigurator) || {};
    };

    Insider.__external.lastCompletedConfiguratorDetails = function () {
        return Insider.storage.get(storage.lastCompletedConfigurator) || {};
    };

    Insider.__external.lastVisitedProductDetails = function () {
        return Insider.storage.get(storage.lastVisitedProduct) || {};
    };

    Insider.__external.isOnConfiguratorSuccessPage = function () {
        return Insider.dom('.GridContainer .CfgSteps__steps > li:eq(5) .CfgStep__button.is-active').exists() &&
            Insider.fns.hasParameter('konfigurator') && Insider.fns.hasParameter('binek-araclar');
    };
})({});
/* OPT-46392 END */

/* OPT-47464 Start */
(function (self) {
    var currentTime = Insider.dateHelper.getTime();
    var storageName = 'satin-alim-form-47464';

    self.init = function () {
        self.setStorage();
    };

    self.setStorage = function () {
        if (Insider.fns.hasParameter('yeni-arac-al')) {
            var storageData = {
                time: currentTime,
                success: self.isFormSucceed()
            };

            Insider.storage.set({
                name: storageName,
                value: storageData,
                expires: Insider.dateHelper.addDay(30)
            }, 'localStorage', false);
        }
    };

    self.isFormSucceed = function () {
        return Insider.fns.hasParameter('yeni-arac-al-onay.html?');
    };

    self.init();
})({});
/* OPT-47464 End */