/* OPT-115050 START */
((self) => {
    'use strict';

    const builderId = 19;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        addToCartButton: `ins-add-to-cart-button-${ variationId }`,
        copiedRightColumn: `ins-copied-right-column-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((accumulator, classesObjectKey) => {
        accumulator[classesObjectKey] = `.${ classes[classesObjectKey] }`;

        return accumulator;
    }, {});

    self.init = () => {//elementonloadekle
        //if (variationId && !Insider.campaign.isControlGroup(variationId) && isOnProductPage) {
            self.reset();
            self.setCSS();
            self.setElements();
            self.setEventListeners();
           // return true;
        //}
    };

    self.reset = () => {
        Insider.dom(`${ selectors.style }`).remove();
        Insider.dom(`${ selectors.addToCartButton }`).remove();

        Insider.eventManager.off(`scroll.sticky:add:to:cart:${ variationId }`, window); //düzenle
        Insider.eventManager.off(`resize.window:${ variationId }`, window);
    };

    self.setCSS = () => {
        const styleText =
        `${ selectors.addToCartButton } {
            position: sticky;
            margin-top: 16px;
            top: 82px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.setElements = () => {
        const cloneAddToCarButton = Insider.dom('#btn-addToCart').clone().addClass(classes.addToCartButton);
        const rightColumn = Insider.dom('#product-info > div:visible:nth-child(2)').clone()
            .addClass(classes.copiedRightColumn);

        Insider.dom('#product-info > div:visible:nth-child(2)').hide();

        Insider.dom('#product-gallery-custom').after(rightColumn);
        Insider.dom(selectors.copiedRightColumn).append(cloneAddToCarButton);

        Insider.dom(selectors.copiedRightColumn).css('height', Insider.dom('#product-gallery-custom').nodes[0].clientHeight);
        Insider.dom(selectors.copiedRightColumn).css({'height': '100vh', 'width': '100vw'});
    };

    self.setEventListeners = () => {
        Insider.eventManager.once(`scroll.sticky:add:to:cart:${ variationId }`, window,
            Insider.fns.debounce(() => {
                self.showHideAddToCartButton();
            }, 100));

        Insider.eventManager.once(`resize.window:${ variationId }`, window,
            Insider.fns.debounce(() => {
                Insider.dom(selectors.copiedRightColumn).css('height', Insider.dom('#product-gallery-custom').nodes[0].clientHeight);
                self.showHideAddToCartButton();
            }, 100));
    };

    self.showHideAddToCartButton = () => {
        if (Insider.dom('#btn-addToCart').nodes[0].getBoundingClientRect().bottom - 74 <= 0) {
            Insider.dom(selectors.addToCartButton).show();
            console.log('göründü');
        } else {
            Insider.dom(selectors.addToCartButton).hide();
            console.log('gizlendi');
        }
    };

    return self.init();
})({});
/* OPT-115050 END */