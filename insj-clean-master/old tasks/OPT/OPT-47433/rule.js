/* OPT-74658 START */
Insider.__external.changeBannerConfig74658 = function (config) {
    var imagePlatform = 'desktopImage';
    var builderId = config.builderIds.desktop;

    if (Insider.browser.isTablet()) {
        imagePlatform = 'tabletImage';
        builderId = config.builderIds.tablet;
    } else if (Insider.browser.isMobile()) {
        imagePlatform = 'mobileImage';
        builderId = config.builderIds.mobile;
    }

    var self = {};
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);

    var heroBannerWrapperSelectors = '.herobanner-wrapper';
    var selectors = {
        heroBackground: heroBannerWrapperSelectors + ':eq(0) .herobanner-background',
        bannerContent: heroBannerWrapperSelectors + ':eq(0) article .content',
        bannerCtaButton: heroBannerWrapperSelectors + ':eq(0) .cta-button button',
        partnerBackground: heroBannerWrapperSelectors + ':eq(1) .herobanner-background',
        partnerTitle: '.rebrand .container .text.parbase'
    };
    /* OPT-75270 START */
    var classes = {
        hide: 'ins-hide-' + variationId,
        headLineColor: 'ins-headline-color-' + variationId,
        subHeadLineColor: 'ins-subheadline-color-' + variationId,
    };/* OPT-75270 END */

    self.init = function () {
        if (!isControlGroup) {
            setTimeout(function () {
                self.reset();
                self.setCss();
                self.changeSliderToStaticImage();
                self.setLazyImages();
                self.buildHtml();
                self.setEvents();
            }, 500);
        }
    };

    self.reset = function () {
        Insider.dom('.ins-custom-style-' + variationId).remove();
        Insider.dom('.' + classes.hide).removeClass(classes.hide);
    };

    self.setCss = function () {
        var style = (
            '.ins-object-fit {' +
            '    object-fit: fill !important;' +
            '}' +
            '.' + classes.hide + ' {' +
            '    display: none !important;' +
            '}' +
            /* OPT-75270 START */
            '.' + classes.headLineColor + '{' +
            '   color: #fff !important' +
            '}' +
            '.' + classes.subHeadLineColor + '{' +
            '   color: #fff !important' +
            '}'
            /* OPT-75270 END */
        );

        Insider.dom('<style>').addClass('ins-custom-style-' + variationId).html(style).appendTo('head');
    };

    self.changeSliderToStaticImage = function () {
        Insider.dom(heroBannerWrapperSelectors + ':first')
            .prepend(Insider.dom('.container-fluid.herobanner-item:first'));

        Insider.dom(heroBannerWrapperSelectors + ' .slick-list').addClass(classes.hide);
        Insider.dom(heroBannerWrapperSelectors + ' .slick-dots').addClass(classes.hide);
    };

    self.setLazyImages = function () {
        var $herobanner = Insider.dom('.herobanner-item:first');

        $herobanner.attr('data-desktop-bg', config.heroBanner.desktopImage);
        $herobanner.attr('data-tablet-bg', config.heroBanner.tabletImage);
        $herobanner.attr('data-mobile-bg', config.heroBanner.mobileImage);
    };

    self.buildHtml = function () {
        Insider.dom(selectors.heroBackground).attr('src', config.heroBanner[imagePlatform]);
        Insider.dom(selectors.heroBackground).attr('data-lazy', config.heroBanner[imagePlatform]);
        Insider.dom(heroBannerWrapperSelectors + ':eq(0) > div > a').attr('href', config.heroBanner.ctaUrl);
        /* OPT-75270 START */
        Insider.dom(selectors.bannerContent + ' h1 span').text(config.heroBanner.headLine);
        Insider.dom(selectors.bannerContent + ' h1 span').addClass(classes.headLineColor);
        Insider.dom(selectors.bannerContent + ' p').text(config.heroBanner.subHeadLine);
        Insider.dom(selectors.bannerContent + ' p').addClass(classes.subHeadLineColor);
        /* OPT-75270 END */
        Insider.dom(selectors.bannerCtaButton).attr('href', config.heroBanner.ctaUrl);
        Insider.dom(selectors.bannerCtaButton).attr('data-hover', config.heroBanner.ctaText);

        Insider.dom('.herobanner-background:first').addClass('ins-object-fit');
    };

    self.setEvents = function () {
        Insider.eventManager.once('resize.ins:reinit:slider:' + variationId, window, function () {
            Insider.fns.onElementLoaded(heroBannerWrapperSelectors + ':first .slick-list:not(.' + classes.hide + ')',
                function () {
                    self.init();
                }).listen();
        });
    };

    self.init();
};

true;
/* OPT-74658 END */