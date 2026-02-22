/* ZEN-141492 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 1061 : 1062;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const productCategory = Insider.systemRules.call('getProductCategories')[0] || '';
    const desiredCategories = ['LIGHTING', 'HOME', 'GLOBES', 'ELECTRICAL'];
    const condition = desiredCategories.indexOf(productCategory) > -1;
    const bannerClass = `ins-preview-wrapper-${ variationId }`; /* QH-149578 */
    /* OPT-150537 START */
    const productIds = [
        '000500', '000502', '000503', '000505', '000506', '000507', '000508', '000516', '000983', '000985',
        '000986', '000988', '001010', '001011', '001020', '001021', '001410', '001411', '002256', '002257',
        '002262', '100225', '100226', '100240', '100241', '100242', '100243', '100324', '100436', '100437'
    ];
    /* OPT-150537 END */

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        banner: `.${ bannerClass }` /* QH-149578 */
    });

    self.init = () => {
        /* OPT-150537 START */
        if (Insider.systemRules.call('isOnProductPage') && Insider.fns.has(productIds,
            Insider.systemRules.call('getCurrentProduct').id)) {
            self.reset();
            self.buildCSS();
            self.buildHTML();

            return true;
        }
        /* OPT-150537 END */
    };

    self.reset = () => {
        Insider.dom(selectors.banner).remove(); /* QH-149578 */
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.wrapper } {
            color: white;
            background-color: black;
            font-weight: 700;
            text-align: center;
            display: flex;
            justify-content: space-around;
            padding-top: 5px;
            // width: ${ isDesktop ? '75' : '50' }px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        if (!isControlGroup && condition) {
            Insider.fns.onElementLoaded('.fotorama__stage', (item) => { /* QH-149578 */
                const outerHtml =
                `<div class="${ classes.wrapper }">` +
                    `<div class="${ classes.container }">` +
                        `<p class="${ classes.wrapper }">20% OFF BEACON VIP EXCLUSIVE</p>` +
                    '</div>' +
                '</div>';

                Insider.dom(item).after(outerHtml);
            }).listen();
        }

        Insider.dom('.box-tocart .tocart').addClass(`sp-custom-${ variationId }-1`);
    };

    return self.init(); /* QH-149578 */
})({});
/* ZEN-141492 END */