/* OPT-119882 START */
((self) => {
    'use strict';

    const builderId = 3001;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    let mutationObserver;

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
        self.reset();

        if (Insider.systemRules.call('isOnProductPage')) {
            if (!isControlGroup) {
                self.setCSS();
                self.buildHTML();
            }

            self.setEventListeners();
            self.showHideStickyBanner();
        }
    };

    self.reset = () => {
        Insider.dom(selectors.stickyBar).remove();
        Insider.dom(selectors.style).remove();

        mutationObserver && mutationObserver.disconnect();
    };

    self.setCSS = () => {
        const { stickyBar, closeButton, productInfo, imageBox, addToCartAndDetails, displayFlex, restOfImage }
            = selectors;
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
            justify-content: end;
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
            width: 90%;
        }
        ${ productInfo } .product-name {
            font-size: 20px;
            font-weight: 700;
            color: #333!important;
            margin-bottom: 15px;
            margin-left: 0px;
        }
        ${ imageBox } {
            height: 130px;
            min-width: 280px;
        }
        ${ imageBox } img {
            height: 100% !important;
            object-fit: contain;
        }
        ${ restOfImage } {
            flex: 1;
        }
        ${ addToCartAndDetails } {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
        }
        ${ addToCartAndDetails } .by-product-item {
            color: #333;
            display: flex;
            align-items: center;
            text-align: left;
            font-size: 14px;
            font-weight: 400;
        }
        ${ addToCartAndDetails } .by-product-wrapper,
        ${ addToCartAndDetails } .product-desc {
            min-width: 420px;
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
            min-width: 370px;
            margin-right: 0 !important;
        }
        ${ addToCartAndDetails } .container button:last-child {
            white-space: nowrap;
        }
        ${ addToCartAndDetails } .counter-container {
            margin-right: 24px;
        }
        ${ addToCartAndDetails } .currency-text {
            font-size: 20px;
            font-weight: 700;
            color: #e91d34;
            margin-right: 5px;
            white-space: nowrap;
        }
        ${ displayFlex } {
            display: flex !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = () => {
        const { stickyBar, closeButton, productInfo, restOfImage, addToCartAndDetails, imageBox, join } = classes;
        const $productName = Insider.dom('.product-content-wrapper').clone();
        const $productPicture = Insider.dom('.product-card-body img').clone();
        const $addToCartGroup = Insider.dom('.add-to-cart-segment .container').clone();
        let $menuItems;

        if (Insider.dom('.by-product-wrapper').css('height') !== '0px') {
            $menuItems = Insider.dom('.by-product-wrapper').clone();
        } else {
            $menuItems = Insider.dom('.product-desc:first').clone();
        }

        const HTML =
        `<div class="${ stickyBar }">
            <div class="${ closeButton }">x</div>
            <div class="${ productInfo } ${ join }">
                <div class="${ imageBox }"></div>
                <div class="${ restOfImage }">
                    <div class="${ addToCartAndDetails }"></div>
                </div>
            </div>
        </div>`;

        Insider.dom('body').append(HTML);

        Insider.dom(selectors.imageBox).prepend($productPicture);
        Insider.dom(selectors.restOfImage).prepend($productName);
        Insider.dom(selectors.addToCartAndDetails).append($menuItems);
        Insider.dom(selectors.addToCartAndDetails).append($addToCartGroup);
    };

    self.setEventListeners = () => {
        if (!isControlGroup) {
            const { addToCartAndDetails, closeButton } = selectors;

            Insider.eventManager.once(`click.add:to:cart:${ variationId }`,
                `${ addToCartAndDetails } button:contains(Sepete Ekle)`, () => {
                    Insider.dom('.add-to-cart-segment button:contains(Sepete Ekle)').click();

                    if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                        Insider.__external.sendCustomGoal(builderId, 376, true);
                    } else {
                        Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
                    }
                });

            Insider.eventManager.once(`click.increase:amount:${ variationId }`,
                `${ addToCartAndDetails } button:has(.icon-Add.plus)`, () => {
                    Insider.dom('.add-to-cart-segment button:has(.icon-Add.plus)').click();
                });

            Insider.eventManager.once(`click.decrease:amount:${ variationId }`,
                `${ addToCartAndDetails } button:has(.icon-minus.minus)`, () => {
                    Insider.dom('.add-to-cart-segment button:has(.icon-minus.minus)').click();
                });

            Insider.eventManager.once(`click.close:button:${ variationId }`, closeButton, () => {
                self.reset();

                !(Insider.storage.localStorage.get('sp-camp-c62') || {}).closed
                    && Insider.campaign.info.storeCloseLog(variationId);
            });

            mutationObserver = new MutationObserver((mutations) => {
                const $campaignPriceElement = Insider.dom(`${ addToCartAndDetails } .currency-text`);
                const $campaignAmountElement = Insider.dom(`${ addToCartAndDetails } .counter-text`);
                const $partnerPriceElement = Insider.dom('.add-to-cart-segment .currency-text');
                const $partnerAmountElement = Insider.dom('.add-to-cart-segment .counter-text');

                mutations.forEach(() => {
                    $campaignPriceElement.text($partnerPriceElement.text());
                    $campaignAmountElement.text($partnerAmountElement.text());
                    $partnerPriceElement.text();
                    $partnerAmountElement.text();
                });
            });

            mutationObserver.observe(
                Insider.dom('.add-to-cart-segment .currency-text, .add-to-cart-segment .counter-text').nodes[0],
                {
                    attributes: true,
                    childList: true,
                    characterData: true,
                    subtree: true
                });
        } else {
            Insider.eventManager.once(`click.partner:add:to:cart:${ variationId }`,
                '.add-to-cart-segment button:contains(Sepete Ekle)', () => {
                    if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                        Insider.__external.sendCustomGoal(builderId, 375, true);
                    } else {
                        Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
                    }
                });
        }

        Insider.eventManager.once(`scroll.page:${ variationId }`, window, Insider.fns.debounce(() => {
            self.showHideStickyBanner();
        }, 50));
    };

    self.showHideStickyBanner = () => {
        const { displayFlex } = classes;

        const $stickyBar = Insider.dom(selectors.stickyBar);
        const $addToCartWrapper = Insider.dom('.add-basket-wrapper').nodes[0];

        if (typeof $addToCartWrapper.getBoundingClientRect === 'function') {
            if (($addToCartWrapper.getBoundingClientRect().bottom || 0) - 93 <= 0) {
                $stickyBar.addClass(displayFlex);

                Insider.systemRules.call('isOnProductPage') && Insider.campaign.custom.show(variationId);
            } else {
                $stickyBar.removeClass(displayFlex);

            }
        } else {
            Insider.logger.log('getBoundingClientRect is not a function');
        }
    };

    variationId && self.init();
})({});

false;
/* OPT-119882 END */

        
@media screen and (min-width: 768px) {
    ${ sizeList } {
        grid-template-columns: repeat(4, 1fr);
    }
}
@media screen and (min-width: 1200px) {
    ${ sizeList } {
        grid-template-columns: repeat(8, 1fr);
    }
}