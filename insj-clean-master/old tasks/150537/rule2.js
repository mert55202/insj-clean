/* ZEN-141492 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 1056 : 1060;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const productCategory = Insider.systemRules.call('getProductCategories')[0] || '';
    const desiredCategories = ['LIGHTING', 'Lamps', 'HOME', 'GLOBES']; /* ZEN-150175 */
    const condition = desiredCategories.indexOf(productCategory) > -1;
    const bannerClass = 'ins-preview-wrapper-' + variationId;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.init = () => {
        self.reset();
        self.buildCSS();
        self.buildHTML();

        return condition;
    };

    self.reset = () => {
        Insider.dom('.' + bannerClass).remove();
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.wrapper } {
            color: white;
            background-color: black;
            font-weight: 700;
            text-align: center;
            padding: 2px 0px 2px 0px;
            margin: 0px;
            font-size: 12px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        if (!isControlGroup && condition) {
            const outerHtml =
            `<div class="${ classes.wrapper }">` +
                `<div class="${ classes.container }">` +
                    `<p class="${ classes.wrapper}">20% OFF BEACON VIP EXCLUSIVE</p>` +
                '</div>' +
            '</div>';

            Insider.dom('.product.photo.product-item-photo').after(outerHtml);
        }

        Insider.dom('.box-tocart .tocart').addClass('sp-custom-' + variationId + '-1');
    };

    self.init();
})({});

true;
/* ZEN-141492 END */