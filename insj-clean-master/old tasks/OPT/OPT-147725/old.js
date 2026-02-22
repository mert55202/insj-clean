/* OPT-147725 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 679 : 680;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const removedBanner = 'Reserved';

    const classes = {
        displayNone: `ins-display-none-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`
    };
    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector ),
    {
        loadingNewProductsElement: '[class*="Results-module_resultsContainer"]',
        product: '[class*="Results-module_carcard"]',
        reservedProducts: `[class*="Results-module_carcard"]:has(p:contains(${ removedBanner }))`
    });

    self.init = () => {
        if (variationId && Insider.systemRules.call('isOnCategoryPage')) {
            if (!isControlGroup) {
                self.reset();
                self.buildCSS();
                self.removeReserved();
            }

            self.setCampaignVisibility();
            self.setMutationObserver();
            self.addJoinGoal();

            return true;
        }
    };

    self.reset = () => {
        Insider.dom(selectors.style).remove();
    };

    self.setCampaignVisibility = () => {
        if (Insider.dom(selectors.reservedProducts).exists()) {
            Insider.campaign.custom.show(variationId);
        }
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.displayNone } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.removeReserved = () => {
        Insider.dom(selectors.reservedProducts).addClass(classes.displayNone);
    };

    self.setMutationObserver = () => {
        const { loadingNewProductsElement } = selectors;

        if (Insider.dom(loadingNewProductsElement).exists()) {
            if (Insider.__external.mutationObserver147725) {
                Insider.__external.mutationObserver147725.disconnect();
            }

            Insider.__external.mutationObserver147725 = new MutationObserver(() => {
                if (!isControlGroup) {
                    self.removeReserved();
                }

                self.setCampaignVisibility();
            });

            Insider.__external.mutationObserver147725.observe(
                Insider.dom(loadingNewProductsElement).getNode(0), {
                    attributes: false,
                    childList: true,
                    characterData: false,
                    subtree: true
                });
        }
    };

    self.addJoinGoal = () => {
        Insider.dom(selectors.product).addClass(classes.join);
    };

    return self.init();
})({});
/* OPT-147725 END */