/* OPT-135440 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var currentLanguage = Insider.systemRules.call('getLang');

    var builderId = {
        mobile: {
            en_US: 447,
            ar_AR: 448
        },
        desktop: {
            en_US: 445,
            ar_AR: 446
        }
    }[isDesktop ? 'desktop' : 'mobile'][currentLanguage];

    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);

    var classes = {
        partnerBanner: 'FeatureImage_FeatureImage_Text__xWVux',
        partnerPrimaryImage: 'FeatureImage_primaryImage__nRIzf',
        partnerBannerHeader: 'FeatureImage_FeatureImage_Text_Title__LH_al',
        partnerBannerDescription: 'FeatureImage_FeatureImage_Text_Description__EAoGT',
        partnerMobileNaviagationTabs: 'AfgTabs_dropdownListItem__dl9Xs',
        partnerDesktopNavigationTabs: 'AfgTabs_tabContainer__FhnEE',
        bannerHeader: 'ins-banner-header-' + variationId,
        bannerDescription: 'ins-banner-description-' + variationId,
        style: 'ins-custom-style-' + variationId,
        container: 'ins-custom-container-' + variationId
    };

    var selectors = Insider.fns.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    self.init = function () {
        if (variationId && self.checkCampaignShowable() && !isControlGroup) {
            self.reset();
            self.buildCSS();
            self.updateHtml(true);
            self.setEvents();
        }
    };

    self.checkCampaignShowable = function () {
        return (builderId === 445 && currentLanguage === 'en_US') ||
            (builderId === 447 && currentLanguage === 'en_US') ||
            (builderId === 446 && currentLanguage === 'ar_AR') ||
            (builderId === 448 && currentLanguage === 'ar_AR');
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.container).remove();
    };

    self.buildCSS = function () {
        var customStyle =
        selectors.partnerBanner + ' {' +
            'display:none;' +
        '}' +
        selectors.bannerHeader + ' {' +
            'font-family: ToyotaType;' +
            'font-size: 1.625rem;' +
            'font-weight: 700;' +
            'font-stretch: normal;' +
            'font-style: normal;' +
            'line-height: 2.25rem;' +
            'letter-spacing: normal;' +
        'color: #212121;' +
            'margin-bottom: 16px;' +
            'display: -webkit-box;' +
            '-webkit-line-clamp: 2;' +
            '-webkit-box-orient: vertical;' +
            'overflow: hidden;' +
            'text-overflow: ellipsis;' +
        '}' +
        selectors.bannerDescription + ' {' +
            'font-family: ToyotaType;' +
            'font-size: 1.125rem;' +
            'font-weight: 400;' +
            'font-stretch: normal;' +
            'font-style: normal;' +
            'line-height: 1.625rem;' +
            'letter-spacing: normal;' +
            'color: #212121;' +
            'display: -webkit-box;' +
            '-webkit-line-clamp: 5;' +
            '-webkit-box-orient: vertical;' +
            'overflow: hidden;' +
            'text-overflow: ellipsis;' +
        '}' +
        selectors.container + ' {' +
            (isDesktop ? '' : 'padding:0 15px;') +
            'width: 100%;' +
            'text-align: ' + (currentLanguage === 'ar_AR' ? 'right' : 'left')  + ' !important;' +
            'margin-top: 15px;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.updateHtml = function (isFirst) {
        var headerText = Insider.dom(selectors.partnerBannerHeader + ':not(:visible)').text().trim();
        var descriptionText = Insider.dom(selectors.partnerBannerDescription + ':not(:visible)').text().trim();

        if (!isFirst) {
            Insider.dom(selectors.container).remove();
        }

        if (headerText !== '' && descriptionText !== '') {
            var outerHTML =
            '<div class="' + classes.container + '">' +
                '<h2 class="' + classes.bannerHeader + '">' + headerText + '</h2>' +
                '<p class="' + classes.bannerDescription + '">' + descriptionText + '</p>' +
            '</div>';

            Insider.dom(selectors.partnerPrimaryImage).after(outerHTML);
        }
    };

    self.setEvents = function () {
        if (isDesktop) {
            self.setNavigationClicks(selectors.partnerDesktopNavigationTabs + ':visible');
        } else {
            self.setNavigationClicks(selectors.partnerMobileNaviagationTabs);
        }
    };

    self.setNavigationClicks = function (selector) {
        var actionType = isDesktop ? 'click' : 'touchend';

        Insider.eventManager.once(actionType + '.navigation:change:' + variationId, selector, function () {
            setTimeout(function () {
                self.updateHtml(false);
            }, 10);
        });
    };

    self.init();
})({});

true;
/* OPT-135440 END */