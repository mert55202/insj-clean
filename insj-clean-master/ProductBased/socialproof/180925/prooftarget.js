/* OPT-173571 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 569 : 589;
    const variationId = Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId));
    const categoryFilter = ['concealer'];
    const isControlGroup = Insider.campaign.isControlGroup(variationId);

    const algorithm = {
        web: {
            1148: 'trending',
            1149: 'most-popular',
            1150: 'top-sellers'
        },
        mobile: {
            1189: 'trending',
            1190: 'most-popular',
            1191: 'top-sellers'
        }
    }[Insider.browser.getPlatform()][variationId];

    const storageName = `ins-social-proof-eligible-products-${ algorithm }-173571`;
    const storageData = Insider.storage.localStorage.get(storageName);

    self.init = () => {
        if (variationId) {
            if (!isControlGroup && !storageData) {
                self.setRelatedProducts();
            }

            return Insider.systemRules.call('isOnProductPage') && self.isEligible();
        }
    };

    self.setRelatedProducts = () => {
        Insider.request.get({
            url: self.getRecommendationEndpoint(),
            success: (response) => {
                const productList = response?.data;

                if (productList?.length > 0) {
                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: productList,
                        expires: 7
                    });
                }
            },
            error: (error) => {
                Insider.logger.log(`Recommendation request failed with ${ error } for Variation: ${ variationId }`);
            },
            parse: true,
        });
    };

    self.getRecommendationEndpoint = () =>
        `https://recommendationv2.api.useinsider.com/v2/${ algorithm }?details=false&locale=${ Insider.systemRules.call('getLocale') }&partnerName=${ Insider.partner.name }&size=90&currency=${ Insider.systemRules.call('getCurrency') }&filter=(${ self.buildCategoryFilter() })&`;

    self.buildCategoryFilter = () => categoryFilter.map((category) => `[category][~][${ category }]`).join('|');

    self.isEligible = () => {
        if (isControlGroup) {
            return Insider.systemRules.call('getProductCategories').some((category) =>
                Insider.fns.has(categoryFilter, category.toLowerCase().trim()));
        }

        return Insider.fns.has(storageData, Insider.systemRules.call('getCurrentProduct').id);
    };

    return self.init();
})({});
/* OPT-173571 END */