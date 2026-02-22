/* OPT-148564 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 760 : 761;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        badge: `ins-custom-badge-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocationProductPage: '.product-item-labels',
    });

    const config = {
        badgeText: 'Web Only',
    };

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, badge } = selectors;

        Insider.dom(`${ style }, ${ badge }`).remove();
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.badge } {
            background-color: #777777;
            color: #fff;
            font-family: "Proxima Nova",serif;
            font-weight: 700;
            padding: 0 0.5rem;
            margin-left: 0.5rem;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { badge, goal } = classes;

        const badgeHTML =
        `<div class="${ badge } ${ goal }">${ config.badgeText }</div>`;

        Insider.dom(selectors.appendLocationProductPage).append(badgeHTML);
    };

    return self.init();
})({});
/* OPT-148564 END */