/* OPT-65587 START */
Insider.__external.changeBannerConfig65587 = function (config) {
    var self = {};
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(config.builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var imagePlatform = 'desktopImage';
    var heroBannerWrapperSelectors = '.herobanner-wrapper';

    self.init = function () {
        if (!isControlGroup) {
            if (Insider.browser.isTablet()) {
                imagePlatform = 'tabletImage';
            } else if (Insider.browser.isMobile()) {
                imagePlatform = 'mobileImage';
            }

            self.setLazyImages();
            self.setCss();
            self.buildHtml();
        }
    };

    self.setLazyImages = function () {
        Insider.dom('.herobanner-item').accessNodes(function (herobannerItem) {
            var $herobanner = Insider.dom(herobannerItem);

            $herobanner.attr('data-desktop-bg', config.heroBanner.desktopImage);
            $herobanner.attr('data-tablet-bg', config.heroBanner.tabletImage);
            $herobanner.attr('data-mobile-bg', config.heroBanner.mobileImage);
        });
    };

    self.setCss = function () {
        var style = (
            '.ins-object-fit {' +
            '    object-fit: fill !important;' +
            '}'
        );

        Insider.dom('<style>').addClass('ins-custom-style-' + variationId).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        Insider.dom('.herobanner-background:eq(0)').attr('src', config.heroBanner[imagePlatform]);
        Insider.dom(heroBannerWrapperSelectors + ':eq(0) > div > a').attr('href', config.heroBanner.ctaUrl);
        Insider.dom(heroBannerWrapperSelectors + ' article .content h2 span span').text(config.heroBanner.headLine);
        Insider.dom(heroBannerWrapperSelectors + ' article .content p span')
            .text(config.heroBanner.subHeadLine);
        Insider.dom(heroBannerWrapperSelectors + ' .cta-button button').attr('href', config.heroBanner.ctaUrl);
        Insider.dom(heroBannerWrapperSelectors + ' .cta-button button').attr('data-hover', config.heroBanner.ctaText);

        Insider.dom('.herobanner-background:eq(1)').attr('src', config.partnerBanner[imagePlatform]);
        Insider.dom('.rebrand .container .text.parbase h3 span:contains("' +
            config.partnerBanner.currentHeadLine + '")')
            .text(config.partnerBanner.headLine);
        Insider.dom('.rebrand .container .text.parbase > div > p:contains("' +
            config.partnerBanner.currentSubHeadLine + '")')
            .text(config.partnerBanner.subHeadLine);

        Insider.dom('.herobanner-background').addClass('ins-object-fit');
    };

    self.init();
};

true;
/* OPT-65587 END */