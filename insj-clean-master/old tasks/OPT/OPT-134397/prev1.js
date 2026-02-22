/* OPT-115050 START */
((self) => {
    'use strict';

    const builderId = 113;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        addToCartButton: `ins-add-to-cart-button-${ variationId }`,
        productInfo: `ins-right-column-${ variationId }`,
        elementHeightChange: `ins-element-height-change-${ variationId }`,
        setMarginTop: `ins-set-margin-top-${ variationId }`,
    };
    const selectors = Object.keys(classes).reduce((accumulator, classesObjectKey) => {
        accumulator[classesObjectKey] = `.${ classes[classesObjectKey] }`;

        return accumulator;
    }, {});

    const $addToCartButton = Insider.dom('#btn-addToCart');
    const $addToCartWrapper = Insider.dom('#btnaddToCartWrapper');
    const $productPicturesDiv = Insider.dom('#product-gallery-custom');
    const $productInfoDiv = Insider.dom('#product-info > div:visible:nth-child(2)');

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId) && isOnProductPage) {
            self.reset();
            self.setCSS();
            self.setElements();
            self.setEventListeners();

        }

        return isOnProductPage;
    };

    self.reset = () => {
        Insider.dom(`${ selectors.style }`).remove();
        $productInfoDiv.removeClass(`${ classes.productInfo } ${ classes.elementHeightChange }`);
        $addToCartWrapper.removeClass(classes.setMarginTop);
        $addToCartButton.removeClass(classes.addToCartButton);

        Insider.eventManager.off(`scroll.sticky:add:to:cart:${ variationId }`, window);
        Insider.eventManager.off(`resize.window:${ variationId }`, window);
    };

    self.setCSS = () => {
        const { addToCartButton, productInfo, setMarginTop } = selectors;

        const styleText =
        `${ addToCartButton } {
            position: sticky;
            margin-top: 16px;
            margin-bottom: 0;
            top: 88px;
        }
        ${ productInfo } {
            padding-bottom: 0;
        }
        ${ setMarginTop } {
            margin-top: 86px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.setElements = () => {
        $productInfoDiv.addClass(`${ classes.productInfo } ${ classes.elementHeightChange }`)
            .css('height', $productPicturesDiv.nodes[0].clientHeight);
    };

    self.setEventListeners = () => {
        Insider.eventManager.once(`scroll.sticky:add:to:cart:${ variationId }`, window,
            Insider.fns.debounce(() => {
                self.showHideAddToCartButton();
            }, 100));

        Insider.eventManager.once(`resize.window:${ variationId }`, window,
            Insider.fns.debounce(() => {
                $productInfoDiv.css('height', $productPicturesDiv.nodes[0].clientHeight);

                self.showHideAddToCartButton();
            }, 100));
    };

    self.showHideAddToCartButton = () => {
        if (Insider.dom('.quickview_options').nodes[0].getBoundingClientRect().bottom - 70 <= 0) {
            $productInfoDiv.append($addToCartButton.addClass(classes.addToCartButton));
            $addToCartWrapper.addClass(classes.setMarginTop);
        } else {
            $addToCartWrapper.prepend($addToCartButton.removeClass(classes.addToCartButton))
                .removeClass(classes.setMarginTop);
        }
    };

    return self.init();
})({});
/* OPT-115050 END */