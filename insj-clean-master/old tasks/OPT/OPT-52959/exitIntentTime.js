/* OPT-99057 START */
(function (self) {
    'use strict';

    var builderId = 3950;
    var variationId = Insider.campaign.userSegment.segments[builderId];
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isJoined = !!(Insider.storage.localStorage.get('sp-camp-' + variationId) || {})['joined'];

    var classes = {
        wrapper: 'ins-custom-banner-wrapper-' + variationId,
        styleSheet: 'ins-custom-banner-style-' + variationId,
        hide: 'ins-hide',
        center: 'center',
        banner: 'ins-banner',
        airportServices: 'ins-airport-services-' + variationId,
        goal: 'sp-custom-' + variationId + '-1'
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    var partnerSelectors = {
        mainItem: '.extras-main-item',
        airportImage: '.ssr-airport-image',
        selectNowButton: '.options .opt-btn',
        appendTarget: '.content-footer'
    };

    var flightInformation = ((Insider.storage.session.get('IBE.CONFIRMED_FLIGHT') || [])[0] || {}).flight || {};

    var bannerConfig = {
        lounge: {
            image: 'https://image.useinsider.com/airarabia/defaultImageLibrary/airarabia-banner2-1663158808.jpeg',
            altText: 'Relax and unwind in our First & Business Class Lounge'
        },
        chauffeur: {
            image: 'https://image.useinsider.com/airarabia/defaultImageLibrary/airarabia-banner1-1663158773.jpeg',
            altText: 'Book a chauffeur online to and from Sharjah Airport'
        }
    };

    var goals = {
        addToCart: 501,
        sales: 502
    };

    self.init = function () {
        self.reset();
        self.addClassToWrapper();
        self.setControlGroupEvents();
        self.sendSalesGoal();

        if (!Insider.dom(partnerSelectors.airportImage).exists()) {
            return;
        }

        if (!isControlGroup) {
            self.buildHtml();
            self.buildCss();
            self.setVariationEvents();
        }

        self.showCampaign();
    };

    self.reset = function () {
        Insider.dom(selectors.wrapper + ', ' + selectors.styleSheet).remove();
    };

    self.addClassToWrapper = function () {
        Insider.dom(partnerSelectors.airportImage).closest(partnerSelectors.mainItem)
            .addClass(classes.airportServices);
    };

    self.setControlGroupEvents = function () {
        Insider.eventManager.once('mousedown.add:extra:' + variationId,
            selectors.airportServices + ' ' + partnerSelectors.selectNowButton, function () {
                self.sendCustomGoal(goals.addToCart);
            });
    };

    self.sendCustomGoal = function (goalId) {
        if (typeof Insider.__external.sendCustomGoal === 'function') {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
        }
    };

    self.sendSalesGoal = function () {
        if (Insider.fns.hasParameter('confirmOnhold') || Insider.fns.hasParameter('confirmReservation')) {
            setTimeout(function () {
                if (Insider.systemRules.call('isOnAfterPaymentPage') &&
                ((Insider.storage.session.get('IBE.ANCILLARY') || {})['SSR_AIRPORT'] || {}).total > 0) {
                    self.sendCustomGoal(goals.sales);
                }
            }, 1000);
        }
    };

    self.buildHtml = function () {
        var html =
        '<div class="' + classes.wrapper + ' ' + classes.goal + '">' +
            '<div class="' + classes.banner + ' ' + classes.hide + '">' +
                '<img src="' + bannerConfig.lounge.image + '" alt="' + bannerConfig.lounge.altText + '">' +
            '</div>' +
            '<div class="' + classes.banner + ' ' + classes.center + '">' +
                '<img src="' + bannerConfig.chauffeur.image + '" alt="' + bannerConfig.chauffeur.altText + '">' +
            '</div>' +
        '</div>';

        Insider.dom(html).insertBefore(partnerSelectors.appendTarget);

        self.checkOrigin();
    };

    self.checkOrigin = function () {
        if (flightInformation.originCode === 'SHJ') {
            Insider.dom(selectors.wrapper + ' ' + selectors.hide).removeClass(classes.hide);
        }
    };

    self.setVariationEvents = function () {
        Insider.eventManager.once('mousedown.custom:banner:' + variationId, selectors.wrapper, function () {
            Insider.dom(selectors.airportServices + ' ' + partnerSelectors.selectNowButton).click();

            self.sendJoinLog();
        });
    };

    self.sendJoinLog = function () {
        if (isJoined) {
            return;
        }

        Insider.campaign.custom.storeJoinLog(variationId);

        Insider.campaign.custom.updateCampaignCookie({
            joined: true
        }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
    };

    self.buildCss = function () {
        var style =
        selectors.wrapper + '{' +
            'display: flex;' +
            'width: 100%;' +
            'cursor: pointer;' +
        '}' +
        selectors.wrapper + ' ' + selectors.banner + '{' +
            'flex: 1;' +
        '}' +
        selectors.wrapper + ' img{' +
            'max-width: 100%!important;' +
        '}' +
        selectors.wrapper + ' ' + selectors.hide + '{' +
            'display: none!important;' +
        '}' +
        selectors.wrapper + ' .center{' +
            'text-align: center!important;' +
            'margin-left: 15px;' +
        '}';

        Insider.dom('<style>').addClass(classes.styleSheet).html(style).appendTo('head');
    };

    self.showCampaign = function () {
        Insider.campaign.custom.show(variationId);
    };

    Insider.fns.onElementLoaded(partnerSelectors.airportImage, function () {
        self.init();
    }).listen();
})({});

false;
/* OPT-99057 END */