/* OPT-129268 START */
(function (self) {
    var builderId = 151;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var categoryVisitingStorageName = 'ins-has-camera-category-seen-' + variationId;
    var hasSeenCameraCategory = Insider.storage.localStorage.get(categoryVisitingStorageName) || false;

    var classes = {
        arrangedBanner: 'ins-arranged-banner-' + variationId,
        join: 'sp-custom-' + variationId + '-1',
        dublicatedBanner: 'swiper-slide-duplicate',
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        mainSlides: '.MainBanner .swiper-slide:not(.swiper-slide-duplicate)',
        sliderWrapper: '.MainBanner .swiper-wrapper',
    });

    self.init = function () {
        if (variationId) {
            if (hasSeenCameraCategory && Insider.systemRules.call('isOnMainPage')) {
                if (!Insider.campaign.isControlGroup(variationId) && !Insider.dom(selectors.arrangedBanner).exists()) {
                    self.changeBannerLocation();
                }

                Insider.campaign.custom.show(variationId);
            }

            self.setCameraCategoryVisiting();
        }
    };

    self.changeBannerLocation = function () {
        var slideCount = Insider.dom(selectors.mainSlides).length;
        var $sliderWrapper = Insider.dom(selectors.sliderWrapper);
        var slideIndexes = [];
        var changedSlideNumber = 4;
        var changedSlideNewRank = 2;

        for (var i = 0; i < slideCount; i++) {
            slideIndexes.push(i);
        }

        slideIndexes.splice(4, 1);
        slideIndexes.splice(1, 0, 4);

        slideIndexes.slice(-2).forEach(function (index) {
            $sliderWrapper.append(Insider.dom(selectors.mainSlides + ':eq(' + index + ')').clone()
                .addClass(classes.dublicatedBanner + ' ' + classes.arrangedBanner + ' ' + classes.join)
            );
        });

        slideIndexes.forEach(function (slideNumber) {
            $sliderWrapper.append(Insider.dom(Insider.dom(selectors.mainSlides + ':eq(' + slideNumber + ')')).clone()
                .addClass(classes.arrangedBanner + ' ' + classes.join)
            );
        });

        slideIndexes.slice(0, 2).forEach(function (index) {
            $sliderWrapper.append(Insider.dom(selectors.mainSlides + ':eq(' + index + ')').clone()
                .addClass(classes.dublicatedBanner + ' ' + classes.arrangedBanner + ' ' + classes.join)
            );
        });

        Insider.dom('.MainBanner .swiper-slide:not(' + selectors.arrangedBanner + ')').remove();
    };

    self.setCameraCategoryVisiting = function () {
        if ((Insider.systemRules.call('isOnCategoryPage')
            && Insider.systemRules.call('getCategories').indexOf('Cameras') > -1)
            || (Insider.systemRules.call('isOnProductPage')
            && (Insider.systemRules.getCurrentProduct().cats || []).indexOf('Cameras') > -1)) {
            Insider.storage.localStorage.set({
                name: categoryVisitingStorageName,
                value: true,
                expires: 365
            });
        }
    };

    self.init();
})({});

false;
/* OPT-129268 END */

