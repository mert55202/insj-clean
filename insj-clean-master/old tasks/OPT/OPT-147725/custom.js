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
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.product, () => {
                if (!isControlGroup) {
                    self.reset();
                    self.buildCSS();
                    self.removeReserved();
                }

                self.listenProductLoadings();

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.reset = () => {
        const { product, style } = selectors;
        const { join, hasListened, displayNone } = classes;

        Insider.dom(product).removeClass(`${ join } ${ hasListened } ${ displayNone }`);
        Insider.dom(style).remove();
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

    self.listenProductLoadings = () => {
        const { product, hasListened } = selectors;
        const { hasListened: hasListenedClass, join } = classes;

        Insider.fns.onElementLoaded(`${ product }:not(${ hasListened })`, () => {
            Insider.dom(product).addClass(`${ hasListenedClass } ${ join }`);

            if (!isControlGroup) {
                self.removeReserved();
            }

            self.listenProductLoadings();
        }).listen();
    };

    self.init();
})({});
/* OPT-147725 END */