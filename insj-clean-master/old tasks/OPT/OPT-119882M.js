/* OPT-119882 START */
((self) => {
    'use strict';

    const builderId = 3001;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const $addToCartWrapper = Insider.dom('.add-basket-wrapper').nodes[0];
    let $stickyBar;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        stickyBar: `ins-sticky-bar-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        productInfo: `ins-product-info-${ variationId }`,
        imageBox: `ins-image-box-${ variationId }`,
        restOfImage: `ins-rest-of-image-${ variationId }`,
        addToCartAndDetails: `ins-cart-and-details-${ variationId }`,
        displayFlex: `ins-display-flex-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };
    const selectors = Object.keys(classes).reduce((accumulator, classesObjectKey) => {
        accumulator[classesObjectKey] = `.${ classes[classesObjectKey] }`;

        return accumulator;
    }, {});

    self.init = () => {
        if (!isControlGroup) {
            self.reset();
            self.setCSS();
            self.buildHTML();
        }

        self.setEventListeners();
    };

    self.reset = () => {
        Insider.dom(`${ selectors.style }, ${ selectors.stickyBar } `).remove();

        Insider.eventManager.off(`scroll.page:${ variationId }`, window);
        Insider.eventManager.off(`resize.window:${ variationId }`, window);
    };

    self.setCSS = () => {
        const { stickyBar, closeButton, productInfo, imageBox, addToCartAndDetails, displayFlex } = selectors;

        const styleText =
        `${ stickyBar } {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            height: 180px;
            background: #ffffff;
            z-index: 999999999999;
            display: none;
        }
        ${ closeButton } {
            position: absolute;
            top: 10px;
            right: 22px;
            font-size: 25px;
            color: rgb(0,0,0,0.4);
            padding: 0 10px;
            cursor: pointer;
        }
        ${ productInfo } {
            display: flex;
            align-items: center;
            justify-content: end;
            padding: 26px 30px;
            width: 100%;
        }
        ${ productInfo } .product-name {
            font-size: 20px;
            font-weight: 700;
            color: #333!important;
            margin-bottom: 15px;
        }
        ${ imageBox } {
            height: 130px;
            min-width: 280px;
        }
        ${ imageBox } img {
            height: 100% !important;
            object-fit: contain;
        }
        ${ addToCartAndDetails } {
            display: flex;
            align-items: flex-start;
        }
        ${ addToCartAndDetails } .by-product-item {
            color: #333;
            display: flex;
            align-items: center;
            text-align: left;
            font-size: 14px;
            font-weight: 400;
        }
        ${ addToCartAndDetails } .by-product-item i{
            margin-right: 5px;
            font-family: icomoon!important;
            speak-as: never;
            font-style: normal;
            font-weight: 400;
            font-variant: normal;
            text-transform: none;
            line-height: 1;
        }
        ${ addToCartAndDetails } .container {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 445px;
        }
        ${ addToCartAndDetails } button:contains(Sepete Ekle) {
            padding: 12px;
        }
        ${ addToCartAndDetails } .counter-container {
            margin-right: 24px;
        }
        ${ addToCartAndDetails } .currency-text {
            font-size: 20px;
            font-weight: 700;
            color: #e91d34
        }
        ${ displayFlex } {
            display: flex !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = () => {
        const { stickyBar, closeButton, productInfo, restOfImage, addToCartAndDetails, imageBox, join } = classes;

        const $productName = Insider.dom('.product-content-wrapper').clone();
        const $menuItems = Insider.dom('.by-product-wrapper').clone();
        const $productPicture = Insider.dom('.product-card-body img').clone();
        const $addToCartGroup = Insider.dom('.add-to-cart-segment .container').clone();

        const HTML =
        `<div class="${ stickyBar } ${ join }">
            <div class="${ closeButton }">x</div>
            <div class="${ productInfo }">
                <div class="${ imageBox }"></div>
                <div class="${ restOfImage }">
                    <div class="${ addToCartAndDetails }"></div>
                </div>
            </div>
        </div>`;

        Insider.dom('body').append(HTML);

        $stickyBar = Insider.dom(`.${ stickyBar }`);

        Insider.dom(`.${ imageBox }`).prepend($productPicture);
        Insider.dom(`.${ restOfImage }`).prepend($productName);
        Insider.dom(`.${ addToCartAndDetails }`).append($menuItems);
        Insider.dom(`.${ addToCartAndDetails }`).append($addToCartGroup);
    };

    self.setEventListeners = () => {
        if (!isControlGroup) {
            const { addToCartAndDetails, closeButton } = selectors;

            const $addToCartButton = Insider.dom('.add-to-cart-segment button:contains(Sepete Ekle)');
            const $increaseAmountButton = Insider.dom('.add-to-cart-segment button:has(.icon-Add.plus)');
            const $decreaseAmountButton = Insider.dom('.add-to-cart-segment button:has(.icon-minus.minus)');
            const $campaignPriceElement = Insider.dom(`${ addToCartAndDetails } .currency-text`);
            const $campaignAmountElement = Insider.dom(`${ addToCartAndDetails } .counter-text`);
            const $partnerPriceElement = Insider.dom('.add-to-cart-segment .currency-text');
            const $partnerAmountElement = Insider.dom('.add-to-cart-segment .counter-text');

            Insider.eventManager.once(`click.add:to:cart:${ variationId }`,
                'button:contains(Sepete Ekle)', (element) => {

                    if (Insider.dom(element._originalTarget).parents(`${ addToCartAndDetails }`).exists()) {
                        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                            Insider.__external.sendCustomGoal(builderId, 376, true);
                        } else {
                            Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
                        }

                        $addToCartButton.click();
                    } else {
                        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                            Insider.__external.sendCustomGoal(builderId, 375, true);
                        } else {
                            Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
                        }
                    }
                });

            Insider.eventManager.once(`click.increase:amount:${ variationId }`,
                `${ addToCartAndDetails } button:has(.icon-Add.plus)`, () => {
                    $increaseAmountButton.click();
                });

            Insider.eventManager.once(`click.decrease:amount:${ variationId }`,
                `${ addToCartAndDetails } button:has(.icon-minus.minus)`, () => {
                    $decreaseAmountButton.click();
                });

            Insider.eventManager.once(`click.close:button:${ variationId }`, closeButton, () => {
                self.reset();
            });

            if (!Insider.__external.MutationObserver119882) {
                Insider.__external.MutationObserver119882 = new MutationObserver(function (mutations) {
                    mutations.forEach(function () {
                        $campaignPriceElement.text($partnerPriceElement.text());
                        $campaignAmountElement.text($partnerAmountElement.text());
                    });
                });
            }

            Insider.__external.MutationObserver119882.observe(
                Insider.dom('.add-to-cart-segment .currency-text, .add-to-cart-segment .counter-text').nodes[0],
                {
                    attributes: true,
                    childList: true,
                    characterData: true,
                    subtree: true
                });
        }

        Insider.eventManager.once(`scroll.page:${ variationId }`, window,
            Insider.fns.debounce(() => {
                self.showHideStickyBanner();
            }, 50));
    };

    self.showHideStickyBanner = () => {
        const { displayFlex } = classes;

        if (typeof $addToCartWrapper.getBoundingClientRect === 'function') {
            if (($addToCartWrapper.getBoundingClientRect().bottom || 0) - 93 <= 0) {
                $stickyBar.addClass(displayFlex);

                Insider.campaign.custom.show(variationId);
            } else {
                $stickyBar.removeClass(displayFlex);
            }
        } else {
            Insider.logger.log('getBoundingClientRect is not a function');
        }
    };

    isOnProductPage && self.init();
})({});
/* OPT-119882 END */