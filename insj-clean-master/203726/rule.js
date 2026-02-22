/* OPT-203726 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 616 : 618;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isOnCategoryPage = Insider.systemRules.call('isOnCategoryPage');
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');
    const selectors = {
        productOverview: '.product-page__product-name',
        productInfoOuterWrapper: '.product-info-outer-wrapper',
    };
    const config = {
        productTexts: [
            'Unflavoured 30 g Pure Whey Protein Isolate',
            'Unflavoured Raw Whey Protein Concentrate 26 g',
            'Light Cocoa 24 g Protein Powder',
            'Cold Coffee 24 g Protein Powder'
        ],
        productButton: 'Pack of 2 KG'
    };

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            if (self.checkProduct()) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.clickProduct();
                }

                Insider.campaign.custom.show(variationId);
            }
        }
    };

    self.checkProduct = () => {
        let hasAnyProduct = false;

        if (isOnProductPage) {
            const productOverviewText = Insider.dom(selectors.productOverview).text();

            hasAnyProduct = config.productTexts.some((productName) =>
                Insider.fns.has(productOverviewText, productName)
            );
        } else if (isOnCategoryPage) {
            hasAnyProduct = config.productTexts.some((productName) =>
                Insider.dom(`a:contains('${ productName }')`).exists()
            );
        }

        return hasAnyProduct;
    };

    self.clickProduct = () => {
        const { productInfoOuterWrapper, productOverview } = selectors;

        if (isOnCategoryPage) {
            config.productTexts.forEach((productName) => {
                Insider.dom(`a:contains('${ productName }')`).parent('div')
                    .find(`button:contains("${ config.productButton }")`).click();
            });
        } else if (isOnProductPage) {
            Insider.dom(productOverview).closest(productInfoOuterWrapper)
                .find(`button:contains("${ config.productButton }")`).click();
        }
    };

    self.init();
})({});
/* OPT-203726 END */