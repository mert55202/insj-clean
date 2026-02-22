/* OPT-67530 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 83 : 84;
    var goalId = isMobile ? 4 : 5;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);

    self.init = function () {
        if (!isControlGroup) {
            Insider.__external.changeSpecificBannerOpt67530 = function (bannerValue) {
                var specificSliderSelector = ' img[data-gtm-promotionbanner-name="' + bannerValue + '"]';
                var sliderAllSelector = {
                    secondSliderSelector: '.swiper-wrapper:eq(0) .swiper-slide:eq(2)',
                    isLastElement: Insider.dom(specificSliderSelector),
                    sliderIndex: Insider.dom(specificSliderSelector).parent().eq(0).parent()
                        .attr('data-swiper-slide-index'),
                };
                var secondSlider = Insider.dom(sliderAllSelector.secondSliderSelector + ' img')
                    .attr('data-gtm-promotionbanner-name');

                if (parseInt(sliderAllSelector.sliderIndex) > 1 && secondSlider !== bannerValue) {
                    sliderAllSelector.isLastElement.parent().eq(0).clone()
                        .appendTo(sliderAllSelector.secondSliderSelector);

                    Insider.dom(sliderAllSelector.secondSliderSelector + ' a:eq(0)').clone()
                        .appendTo(sliderAllSelector.isLastElement.last().parents().nodes[1]);

                    Insider.dom(sliderAllSelector.secondSliderSelector + ' a:first').remove();

                    Insider.dom(Insider.dom(specificSliderSelector).parents().last()).find('a:first').remove();
                }

                Insider.eventManager.once('click.slider:opt:' + variationId, '.home-banner a', function (event) {
                    var sliderName = Insider.dom(event.path[0]).attr('data-gtm-promotionbanner-name');

                    if (sliderName === bannerValue) {
                        (Insider.__external.sendCustomGoal || Insider.fns.noop)(builderId, goalId, true);
                    }
                });
            };
        }

        return true;
    };

    return self.init();
})({});
/* OPT-67530 END */

/* OPT-67530 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 3691 : 3690;
    var goalId = isMobile ? 1007 : 1008;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);

    self.init = function () {
        if (!isControlGroup) {
            Insider.__external.changeSpecificBannerOpt67530 = function (bannerValue) {
                var specificSliderSelector = ' img[data-gtm-promotionbanner-name="' + bannerValue + '"]';
                var sliderAllSelector = {
                    secondSliderSelector: '.swiper-wrapper:eq(0) .swiper-slide:eq(2)',
                    isLastElement: Insider.dom(specificSliderSelector),
                    sliderIndex: Insider.dom(specificSliderSelector).parent().eq(0).parent()
                        .attr('data-swiper-slide-index'),
                };
                var secondSlider = Insider.dom(sliderAllSelector.secondSliderSelector + ' img')
                    .attr('data-gtm-promotionbanner-name');

                if (parseInt(sliderAllSelector.sliderIndex) > 1 && secondSlider !== bannerValue) {
                    sliderAllSelector.isLastElement.parent().eq(0).clone()
                        .appendTo(sliderAllSelector.secondSliderSelector);

                    Insider.dom(sliderAllSelector.secondSliderSelector + ' a:eq(0)').clone()
                        .appendTo(sliderAllSelector.isLastElement.last().parents().nodes[1]);

                    Insider.dom(sliderAllSelector.secondSliderSelector + ' a:first').remove();

                    Insider.dom(Insider.dom(specificSliderSelector).parents().last()).find('a:first').remove();
                }

                Insider.eventManager.once('click.slider:opt:' + variationId, '.home-banner a', function (event) {
                    var sliderName = Insider.dom(event.path[0]).attr('data-gtm-promotionbanner-name');

                    if (sliderName === bannerValue) {
                        (Insider.__external.sendCustomGoal || Insider.fns.noop)(builderId, goalId, true);
                    }
                });
            };
        }

        return true;
    };

    return self.init();
})({});
/* OPT-67530 END */


Insider.dom('.MainBanner .swiper-slide[data-swiper-slide-index="0"]:first').after(Insider.dom('.MainBanner .swiper-slide[data-swiper-slide-index="4"]:last'))
Insider.dom('.MainBanner a[data-banner="MainBannerComponent1"]')
    .parents('.swiper-slide').after(Insider.dom('.MainBanner .banner[data-banner="MainBannerComponent6"]').parents('.swiper-slide'))

Insider.dom('.MainBanner .swiper-slide').accessNodes((item, index) => {
    const $item = Insider.dom(item);

    $item.after('<div>' + index + '</div>')

});

Insider.dom('.MainBanner a[data-banner="MainBannerComponent1"]').parents('.swiper-slide').accessNodes((item, index) => {
    const $item = Insider.dom(item);
    console.log($item)
    console.log(Insider.dom('.MainBanner a[data-banner="MainBannerComponent4"]:eq(' + index + ')').parents('.swiper-slide'))
    Insider.dom('.MainBanner a[data-banner="MainBannerComponent4"]:eq(' + index + ') img').attr('src', 'https://www.iklimhaber.org/wp-content/uploads/2020/06/ca-990x556.jpg')
    $item.after(Insider.dom('.MainBanner a[data-banner="MainBannerComponent4"]:eq(' + index + ')').parents('.swiper-slide'));
});

Insider.dom('.MainBanner a[data-banner="MainBannerComponent4"]:eq(' + 0 + ') img').attr('src', 'https://www.iklimhaber.org/wp-content/uploads/2020/06/ca-990x556.jpg')
Insider.dom('.MainBanner a[data-banner="MainBannerComponent4"]:eq(' + 1 + ') img').attr('src', 'https://www.iklimhaber.org/wp-content/uploads/2020/06/ca-990x556.jpg')

Insider.dom('.MainBanner a[data-banner="MainBannerComponent2"]:first').parents('.swiper-slide')
    .after(Insider.dom('.MainBanner a[data-banner="MainBannerComponent4"]:eq(' + 1 + ')').parents('.swiper-slide'))
Insider.dom('.MainBanner a[data-banner="MainBannerComponent2"]:last').parents('.swiper-slide')
    .after(Insider.dom('.MainBanner a[data-banner="MainBannerComponent4"]:eq(' + 0 + ')').parents('.swiper-slide'))

    Insider.dom('.MainBanner .swiper-slide[data-swiper-slide-index="1"]:first')
        .after(Insider.dom('.MainBanner .swiper-slide[data-swiper-slide-index="4"]:last'))

    Insider.dom('.MainBanner .swiper-slide[data-swiper-slide-index="1"]:last')
        .after(Insider.dom('.MainBanner .swiper-slide[data-swiper-slide-index="4"]:first'))