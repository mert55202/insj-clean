/* OPT-108074 START */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 2586 : 2585;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var bannerWrapperSelector = '.herobanner-wrapper';

Insider.fns.onElementLoaded(bannerWrapperSelector + '.slick-initialized', function () {
    if (!Insider.campaign.isControlGroup(variationId)) {
        Insider.dom(bannerWrapperSelector).addClass('ins-hide-second-slider-' + variationId);
        $('.slick-slider').slick('slickRemove', Insider.dom('[id="slick-slide01"]').attr('data-slick-index'));
    }

    Insider.dom(bannerWrapperSelector + ' .slick-slide').addClass('sp-custom-' + variationId + '-1');

    Insider.eventManager.once((isMobile ? 'touchstart' : 'pointerdown') + '.send:join:goal:' + variationId,
        '.hero-banner-comp',
        function () {
            Insider.dom(bannerWrapperSelector + ' .slick-slide').click();
        });

    Insider.campaign.custom.show(variationId);
}).listen();

false;
/* OPT-108074 END */