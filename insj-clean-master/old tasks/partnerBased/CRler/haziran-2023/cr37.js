/* OPT-120856 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 72 : 71;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'ins-is-add-to-cart-120856';
    const isAddToCart = Insider.storage.localStorage.get(storageName) || false;
    const isOnCartPage = Insider.systemRules.call('isOnCartPage');

    const classes = {
        mainWrapper: `ins-main-wrapper-${ variationId }`,
        productImage: `ins-product-image-${ variationId }`,
        productText: `ins-product-text-${ variationId }`,
        selectColor: `ins-select-color-${ variationId }`,
        addToCartButton: `ins-add-to-cart-button-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
        warningMessage: `ins-warning-message-${ variationId }`,
    };

    const appendLocation = {
        web: {
            cartPage: '.bc-custom-cart-page',
            miniCart: '.sidecart-container .scrollable-content',
        },
        mobile: {
            cartPage: '.bc-custom-cart-page',
            miniCart: '.sidecart-container .scrollable-content',
        },
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    const productConfig = {
        id: '501082_B7J',
        name: 'Fun%20Socks%20Green%20Dots',
        price: 12.95,
        originalPrice: 12.95,
        img: 'https://cdn11.bigcommerce.com/s-w9ndtozuw7/images/stencil/400x400/products/882/11445/47-414955__12616.1661488086.jpg',
        url: 'https://juliusmarlow.com.au/accessories/socks/fun-socks-green-dots/',
        cats: [
            'Accessories',
            'Socks'
        ],
        quantity: 1,
        product_attributes: {
            product_id: '882',
            attribute_name: 'attribute[815]',
            attribute_value: '11352'
        }
    };

    self.init = () => {
        self.setEvents();

        if (variationId && Insider.systemRules.call('getCartCount') > 0 && !isAddToCart) {
            if (!Insider.campaign.isControlGroup(variationId) ) {
                self.reset();
                self.buildCSS();
                self.buildHTML();

                if (Insider.systemRules.call('getCartCount') === 0) {
                    Insider.storage.localStorage.remove(storageName);
                }
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.setEvents = () => {
        const { addToCartButton } = selectors;

        const $sideCart = Insider.dom('#bc-sidecart');

        Insider.eventManager.once(`click.add:to:cart:button:${ variationId }`, addToCartButton, () => {
            self.requestAddToCart(productConfig);
        });

        if (!Insider.__external.MutationObserverOpt120856 && $sideCart.exists()) {
            Insider.__external.MutationObserverOpt120856 = new MutationObserver(function (mutations) {
                mutations.some(function (mutation) {
                    if (((mutation.target).style).display === 'block') {
                        setTimeout(() => {
                            self.init();
                        }, 1000);
                    }

                    return false;
                });
            });

            Insider.__external.MutationObserverOpt120856.observe($sideCart.nodes[0], {
                attributes: true,
                attributeFilter: ['style']
            });
        }

        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            Insider.storage.localStorage.remove(storageName);
        }
    };

    self.reset = () => {
        const { mainWrapper, style } = selectors;

        Insider.dom(`${ mainWrapper }, ${ style }`).remove();
    };

    self.buildCSS = () => {
        const { mainWrapper, addToCartButton, productText, productImage } = selectors;

        let style =
        `${ addToCartButton } {
            font-family: NewParisSkyline-Regular-Web,Arial,Helvetica,sans-serif;
            height: 33px;
            box-sizing: border-box;
            background: #cf0a2c;
            color: #fff;
            cursor: pointer;
            font-size: 14px;
            text-align: center;
            line-height: ${ isMobile ? '20px;' : '24px;' }
            padding: 5px;
        }
        @media only screen and (max-width: 321px) {
            ${ addToCartButton } {
                font-size: 11px;
                padding: 8px;
            }
        }`;

        if (isOnCartPage) {
            style +=
            `${ mainWrapper } {
                display: ${ isMobile ? 'block;' : 'flex;' }
                gap: 10px;
                align-items: flex-end;
                width: ${ isMobile ? '100%;' : 'max-content;' }
                background-color: #e3dbcb;
                padding: 15px;
                margin-top: 25px;
                position: relative;
            }
            ${ productText } {
                margin-left: 80px;
                ${ isMobile ? 'margin-bottom: 20px;' : '' }
                font-family: NewParisSkyline-Regular-Web,Arial,Helvetica,sans-serif;
                font-size: 14px;
                color: #333;
            }
            ${ productImage } {
                position: absolute;
                width: 65px;
                top: ${ isMobile ? '0px;' : 'unset;' }
            }`;
        } else {
            style +=
            `${ mainWrapper } {
                ${ isMobile ? 'position: relative;' : '' }
                display: ${ isMobile ? 'block;' : 'flex;' }
                ${ isMobile ? '' : 'gap: 10px;' }
                width: ${ isMobile ? '100%;' : 'max-content;' }
                background-color: #e3dbcb;
                padding: ${ isMobile ? '15px' : '15px 15px 0' };
                ${ isMobile ? '' : 'height: 60px;' }
                margin-top: 25px;
                position: relative;
            }
            ${ productText } {
                ${ isMobile ? 'margin-left: 80px;' : 'max-width: 165px;' }
                ${ isMobile ? 'margin-bottom: 20px;' : '' }
                font-family: NewParisSkyline-Regular-Web,Arial,Helvetica,sans-serif;
                font-size: 14px;
                color: #333;
            }
            ${ productImage } {
                position: ${ isMobile ? 'absolute;' : 'relative;' }
                width: 65px;
                top: ${ isMobile ? '0px;' : '-35px;' }
            }`;
        }

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('body');
    };

    self.buildHTML = () => {
        const { mainWrapper, productImage, productText, addToCartButton, goal } = classes;

        const html =
        `<div class="${ mainWrapper }">
            <div class="${ productImage }">
                <img src="${ productConfig.img }">
            </div>
            <div class="${ productText }">Complete the look with our Fun Socks!</div>
            ${ isMobile ? '<div style="display: flex; gap: 5px; justify-content: space-evenly;">' : '' }
            <div class="${ addToCartButton } ${ goal }">${ productConfig.price } | ADD TO CART</div>
            ${ isMobile ? '</div>' : '' }
        </div>`;

        const platform = Insider.browser.getPlatform();
        const appendSelector = isOnCartPage ? appendLocation[platform].cartPage : appendLocation[platform].miniCart;

        Insider.dom(appendSelector).after(html);
    };

    self.requestAddToCart = (product) => {
        Insider.systemRules.call('spAddToCart').addToBasket(product.id, undefined, { product });

        Insider.storage.localStorage.set({
            name: storageName,
            value: true,
            expires: 2
        });
    };

    setTimeout(() => {
        self.init();
    }, 1000);
})({});

false;
/* OPT-120856 END */