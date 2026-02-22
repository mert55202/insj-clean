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
        hasListened: `ins-has-listened-${ variationId }`,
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
            Insider.fns.onElementLoaded(selectors.product, () => {
                if (!isControlGroup) {
                    self.reset();
                    self.buildCSS();
                    self.removeReserved();
                }

                /*self.setMutationObserver();*/
                self.listenProductLoadings();

                self.addJoinGoal();

                Insider.campaign.custom.show(variationId);
            }).listen();
        }

        return false;
    };

    self.reset = () => {
        Insider.dom(selectors.style).remove();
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

    /*self.setMutationObserver = () => {
        const { loadingNewProductsElement } = selectors;

        self.addJoinGoal();

        if (Insider.__external.mutationObserver147725) {
            Insider.__external.mutationObserver147725.disconnect();
        }

        Insider.__external.mutationObserver147725 = new MutationObserver(() => {
            if (!isControlGroup) {
                self.removeReserved();
            }

            console.log('geldi')

            self.addJoinGoal();
        });

        Insider.__external.mutationObserver147725.observe(
            Insider.dom(loadingNewProductsElement).getNode(0), {
                attributes: false,
                childList: true,
                characterData: false,
                subtree: true
            });
    };*/

    self.listenProductLoadings = () => {
        const { product, hasListened } = selectors;
        const { hasListened: hasListenedClass } = classes;

        Insider.fns.onElementLoaded(`${ product }:not(${ hasListened })`, () => {
            Insider.dom(product).addClass(hasListenedClass);

            if (!isControlGroup) {
                self.removeReserved();
            }

            console.log('geldi')

            self.addJoinGoal();
            self.listenProductLoadings();
        }).listen();
    };

    self.addJoinGoal = () => {
        Insider.dom(selectors.product).addClass(classes.join);
    };

    return self.init();
})({});
/* OPT-147725 END */