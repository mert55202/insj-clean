/* OPT-184675 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 138 : 139;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isFirstVariation = Insider.campaign.getFirstVariationByBuilderId(builderId).vi === variationId;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        dollarSign: `ins-custom-dollar-sign-${ variationId }`,
        changedElement: `ins-changed-element-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        textGrey: `ins-custom-text-grey-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        salePrice: '.price__container .price-item:eq(0)',
        discountPrice: '.price__container .price-item:eq(1)',
    });

    self.init = () => {
        if ((variationId &&
            Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            if (!Insider.campaign.isControlGroup(variationId) ) {
                self.reset();
                self.buildCSS();
                self.buildHtml();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, dollarSign, changedElement } = selectors;

        Insider.dom(`${ style }, ${ dollarSign }`).remove();
        Insider.dom(changedElement).removeClass(classes.changedElement);
    };

    self.buildCSS = () => {
        const { dollarSign, textGrey } = selectors;

        const customStyle =
        `${ dollarSign } {
            font-size: 15px;
            vertical-align: top;
            position: relative;
            top: -5px;
        }
        ${ textGrey } {
            color: #918f8f !important;
            right: -10px !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { salePrice, discountPrice } = selectors;
        const { dollarSign, changedElement, goal, textGrey } = classes;
        const priceDollarBadge = isFirstVariation ? Insider.dom(salePrice).text().match(/\$?([\d.]+)/)[1] :
            `<span class="${ dollarSign } ${ goal }">$</span>${ Insider.dom(salePrice).text().match(/\$?([\d.]+)/)[1] }`;
        const discountDollarBadge = isFirstVariation ? '' :
            `<span class="${ dollarSign } ${ textGrey } ${ goal }">$</span>`;

        Insider.dom(salePrice)
            .html(`${ priceDollarBadge }`).addClass(`${ changedElement }, ${ goal }`);

        if (Insider.dom(discountPrice).exists()) {
            const discountPriceValue = Insider.dom(discountPrice)?.text()?.match(/\$?([\d.]+)/)?.[1];

            Insider.dom(discountPrice).before(discountDollarBadge)
                .html(`${ discountPriceValue }`).addClass(`${ changedElement }, ${ goal }`);
        }
    };

    return self.init();
})({});
/* OPT-184675 END */