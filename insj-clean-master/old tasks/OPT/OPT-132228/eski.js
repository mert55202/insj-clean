/* OPT-120250 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 156 : 155;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'ins-is-added-to-cart-120250';
    const doesSocksAddedToCart = Insider.storage.localStorage.get(storageName) || false;
    const isControlGroup = Insider.campaign.isControlGroup(variationId);

    const classes = {
        mainWrapper: `ins-main-wrapper-${ variationId }`,
        mainContentWrapper: `ins-main-content-wrapper-${ variationId }`,
        productImage: `ins-product-image-${ variationId }`,
        productText: `ins-product-text-${ variationId }`,
        buttonsWrapper: `ins-buttons-wrapper-${ variationId }`,
        selectSize: `ins-select-size-${ variationId }`,
        addToCartButton: `ins-add-to-cart-button-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
        warningMessage: `ins-warning-message-${ variationId }`,
        mutationObserverClass: `ins-mutation-observer-${ variationId }`,
        appendLocation: 'drawer__footer',
        drawer: 'drawer',
        removeButton: 'button.button--tertiary'
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        partnersAddToCartButton: isMobile ?
            '.product-form__buttons .product-form__submit.button.button--full-width.button--secondary' :
            '#product-form-desktop-template--15882992844964__main .product-form__buttons'
    });

    const config = {
        product: [
            {
                id: '42869017051300',
                img: 'https://cdn.shopify.com/s/files/1/0617/9894/0836/products/14-389217.jpg?v=1666467876',
                name: 'Active%20Core%20Crew%20Socks%203%20Pairs%20White',
                originalPrice: 20,
                price: 20,
                quantity: 1,
                size: 'S',
                url: 'https://reebok.com.au/products/active-core-crew-socks-3-pairs-white',
            },
            {
                id: '42869017084068',
                img: 'https://cdn.shopify.com/s/files/1/0617/9894/0836/products/14-389217.jpg?v=1666467876',
                name: 'Active%20Core%20Crew%20Socks%203%20Pairs%20White',
                originalPrice: 20,
                price: 20,
                quantity: 1,
                size: 'M',
                url: 'https://reebok.com.au/products/active-core-crew-socks-3-pairs-white?variant=42869017084068'
            },
            {
                id: '42869017116836',
                img: 'https://cdn.shopify.com/s/files/1/0617/9894/0836/products/14-389217.jpg?v=1666467876',
                name: 'Active%20Core%20Crew%20Socks%203%20Pairs%20White',
                originalPrice: 20,
                price: 20,
                quantity: 1,
                size: 'L',
                url: 'https://reebok.com.au/products/active-core-crew-socks-3-pairs-white?variant=42869017116836',
            },
            {
                id: '42869017149604',
                img: 'https://cdn.shopify.com/s/files/1/0617/9894/0836/products/14-389217.jpg?v=1666467876',
                name: 'Active%20Core%20Crew%20Socks%203%20Pairs%20White',
                originalPrice: 20,
                price: 20,
                quantity: 1,
                size: 'XL',
                url: 'https://reebok.com.au/products/active-core-crew-socks-3-pairs-white?variant=42869017149604',
            },
        ],
        imageSrc: 'https://image.useinsider.com/reebokau/defaultImageLibrary/ezgif.com-webp-to-jpg__2_-removebg-preview-1680787467.png',
        textContent: 'Complete the look with our Active Core Crew Socks 3 Pack',
        addToCartText: ' | ADD TO CART',
    };

    self.init = () => {
        if (Insider.systemRules.call('getCartCount') > 0 && self.checkProductCategory() && !doesSocksAddedToCart) {
            !isControlGroup && self.showCampaign();

            Insider.campaign.custom.show(variationId);
        } else if (Insider.systemRules.call('getCartCount') === 0) {
            Insider.storage.localStorage.remove(storageName);
        }

        if (Insider.systemRules.call('isOnProductPage') && !doesSocksAddedToCart) {
            self.setEvents();
        }
    };

    self.checkProductCategory = () =>
        (Insider.utils.getDataFromIO('basket', 'line_items') || []).some((productInBasket) =>
            (productInBasket.product.taxonomy || []).some((category) =>
                (category === 'Womens Shoes' || category === 'Shoes' || category === 'Mens Shoes')));

    self.showCampaign = () => {
        self.reset();
        self.buildCSS();
        self.buildHTML();
        self.setEvents();

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        const { mainWrapper, style } = selectors;

        Insider.dom(`${ mainWrapper }, ${ style }`).remove();
    };

    self.buildCSS = () => {
        const {
            mainWrapper,
            mainContentWrapper,
            selectSize,
            addToCartButton,
            productText,
            productImage,
            warningMessage,
            buttonsWrapper
        } = selectors;

        const style =
        `${ mainWrapper } {
            width: 100%;
        }
        ${ mainContentWrapper } {
            display: block;
            gap: 10px;
            align-items: center;
            background-color: #faf6ea;
            padding: 15px;
            position: relative;
            border-radius: 10px 10px 10px 10px;
            font-family: "Neue Plak", Helvetica, Arial, sans-serif;
            margin: ${ isMobile ? '1.5rem 0px 1.5rem 0px;' : '1.5rem 0px 1.5rem 1rem;' }
        }
        ${ addToCartButton } {
            height: 33px;
            box-sizing: border-box;
            background: #e41d1b;
            color: #fff;
            cursor: pointer;
            font-size: ${ isMobile ? '10px;' : '13px;' }
            width: ${ isMobile ? '150px !important;' : '164px;' }
            text-align: center;
            line-height: 20px;
            padding: 5px;
            font-family: inherit;
        }
        ${ productImage } {
            position: absolute;
            width: 65px;
            top: 0px;
            left: 0px;
        }
        ${ productImage } img {
            width: ${ isMobile ? '90px;' : '100px;' }
        }
        ${ buttonsWrapper } {
            display: flex;
            gap: 5px;
            justify-content: space-evenly;
        }
        ${ productText } {
            font-family: inherit;
            margin-left: 80px;
            font-size: ${ isMobile ? '13px;' : '15px;' }
            margin-bottom: 30px;
            color: #244696;
        }
        @media only screen and (width: 375px) {
            ${ mainWrapper } ${ productImage } img {
                width: 76px;
            }
        }
        @media only screen and (max-width: 389px) {
            ${ mainWrapper } ${ productText }{
                margin-bottom: 10px !important;
            }
        }
        ${ selectSize } {
            border-radius: 0px 0px 0px 0px;
            box-sizing: border-box;
            background: #fff;
            border: 1px solid #999;
            outline: none;
            height: 33px;
            width: ${ isMobile ? '150px !important;' : '164px;' }
            color: #0f0f0f;
            cursor: pointer;
            font-family: inherit;
            font-size: ${ isMobile ? '13px;' : '16px;' }
            font-style: initial;
            font-weight: initial;
            text-align: left;
            text-decoration: initial;
            line-height: 1.25;
        } 
        ${ warningMessage } {
            color: red;
            font-size:12px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('body');
    };

    self.buildHTML = () => {
        const {
            mainWrapper,
            mainContentWrapper,
            productImage,
            productText,
            addToCartButton,
            selectSize,
            goal,
            buttonsWrapper
        } = classes;

        const { product, imageSrc, textContent, addToCartText } = config;

        const html =
        `<div class="${ mainWrapper }">
            <div class="${ mainContentWrapper }">
                <div class="${ productImage }">
                    <img src="${ imageSrc }">
                </div>
                <div class="${ productText }">${ textContent }</div>
                <div class="${ buttonsWrapper }">
                    <label>
                        <select class="${ selectSize }" id="size">
                            <option>Select size</option>
                            ${ self.putSizeOptions() }
                        </select>
                    </label>
                    <div class="${ addToCartButton } ${ goal }">$${ product[0].price }${ addToCartText }</div>
                </div>
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).before(html);
    };

    self.putSizeOptions = () => config.product.reduce((sizeHtml, eachProduct) => {
        sizeHtml += `<option>${ eachProduct.size }</option>`;

        return sizeHtml;
    }, '');

    self.setEvents = () => {
        const { addToCartButton, productText, warningMessage, removeButton, partnersAddToCartButton } = selectors;
        const { product } = config;

        const $campaign = Insider.dom(selectors.mainWrapper);
        const eventType = isMobile ? 'touchend' : 'click';

        !isControlGroup && Insider.eventManager.once(`${ eventType }.add:to:cart:custom:button:${ variationId }`,
            addToCartButton, () => {
                const selectedSize = Insider.dom('#size').val() || '';

                if (selectedSize !== 'Select size') {
                    product.some((item, index) => {
                        if (item.size === selectedSize) {
                            self.requestAddToCart(product[index]);
                            $campaign.hide();

                            return true;
                        }
                    });
                } else if (!Insider.dom(warningMessage).exists()) {
                    Insider.dom(productText).prepend(`<div class="${ classes.warningMessage }">Please select size!`);
                }
            });

        !isControlGroup && Insider.eventManager.once(`${ eventType }.remove:button:${ variationId }`,
            removeButton, () => {
                setTimeout(() => {
                    const doesProductListHasShoes = Insider.storageAccessor.cartProductList().productList
                        .some((item) => item.name.includes('Shoes'));

                    doesProductListHasShoes && self.showCampaign();
                }, 3000);
            });

        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            Insider.storage.localStorage.remove(storageName);
        } else if (Insider.systemRules.call('isOnProductPage') &&
            (Insider.systemRules.call('getProductCategories').includes('Shoes') || self.checkProductCategory())) {
            Insider.eventManager.once(`${ eventType }.add:to:cart:button:${ variationId }`, partnersAddToCartButton,
                () => {
                    setTimeout(() => {
                        !isControlGroup ? self.showCampaign() : Insider.campaign.custom.show(variationId);
                    }, 2000);
                });
        }
    };

    self.requestAddToCart = (sendProduct) => {
        Insider.systemRules.call('spAddToCart').addToBasket(sendProduct.id, false,
            { product: sendProduct });

        Insider.storage.localStorage.set({
            name: storageName,
            value: true,
            expires: 2
        });
    };

    variationId && self.init();
})({});

false;
/* OPT-120250 END */