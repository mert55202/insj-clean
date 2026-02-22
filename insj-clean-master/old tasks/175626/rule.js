/* OPT-175472 START */
((self) => {
    'use strict';

    const builderId = 2802;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        show: `ins-custom-show-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`
    };
    const selectors =  Insider.fns.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes[key] }`;

        return accumulator;
    }, {
        wishlistButton: 'div.hidden:has(a[href="/in/en/wishlist"])',
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCss();
                self.buildHtml();
            }

            return true;
        }
    };

    self.reset = () => {
        const { show, goal } = classes;
        const { style, wishlistButton } = selectors;

        Insider.dom(style).remove();
        Insider.dom(wishlistButton).removeClass(`${ show } ${ goal }`);
    };
    self.buildCss = () => {
        const style =
        `${ selectors.show } { 
            display: block !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { show, goal } = classes;

        Insider.dom(selectors.wishlistButton).addClass(`${ show } ${ goal }`);
    };

    return self.init();
})({});
/* OPT-175472 END */