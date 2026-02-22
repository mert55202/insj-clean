/* OPT-120250 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 327 : 326; /* OPT-132228 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'ins-is-added-to-cart-120250';
    const doesMensAddedToCart = Insider.storage.localStorage.get(storageName) || false; /* OPT-132228 */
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
        /* OPT-132228 START */
        imageAndTextWrapper: `ins-image-and-text-wrapper-${ variationId }`,
        marginTopUnset: `ins-margin-top-unset-${ variationId }`,
        appendLocation: 'minicart-actions',
        /* OPT-132228 END */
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
        /* OPT-132228 START */
        product: [],
        imageSrc: 'https://image.useinsider.com/superdryaus/defaultImageLibrary/24-417767-1691501043.jpeg',
        textContent: 'Complete the look with our Essential T Shirt in Optic',
        addToCartText: '$39.95 | Add to bag',
        /* OPT-132228 END */
    };

    self.init = () => {
        if (Insider.systemRules.call('getCartCount') > 0 && self.checkProductCategory() && !doesMensAddedToCart) { /* OPT-132228 */
            self.getUpsellProducts(); /* OPT-132228 */
        } else if (Insider.systemRules.call('getCartCount') === 0) {
            Insider.storage.localStorage.remove(storageName);
        }

        if (Insider.systemRules.call('isOnProductPage') && !doesMensAddedToCart) { /* OPT-132228 */
            self.setEvents();
        }
    };

    self.checkProductCategory = () =>
        (Insider.utils.getDataFromIO('basket', 'line_items') || []).some((productInBasket) =>
            ((productInBasket.product || {}).taxonomy || []).some((category) => category === 'Mens')); /* OPT-132228 */

    /* OPT-132228 START */
    self.getUpsellProducts = () => {
        const productIds = ['SM21WT8X_3UW_XS', 'SM21WT8X_3UW_S', 'SM21WT8X_3UW_M', 'SM21WT8X_3UW_L', 'SM21WT8X_3UW_XL',
            'SM21WT8X_3UW_2XL', 'SM21WT8X_3UW_3XL'];
        const locale = Insider.systemRules.call('getLocale');
        const currency = Insider.systemRules.call('getCurrency');
        const partner = Insider.partner.partnerId;

        Insider.request.get({
            url: `https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=${ locale }&partnerName=${ partner }&currency=${ currency }&productId=${ productIds.toString() }`,
            success(response) {
                (response.data || []).forEach((product) => {
                    config.product.push({
                        product_attributes: product.product_attributes || {},
                        quantity: product.in_stock || 0,
                        size: (product.item_id || '').split('_').slice(-1)[0]
                    });
                });

                if (config.product.length > 0) {
                    !isControlGroup && self.showCampaign();

                    Insider.campaign.custom.show(variationId);
                }
            },
            error(error) {
                Insider.logger.log(error);
            },
            parse: true,
        });
    };
    /* OPT-132228 END */

    self.showCampaign = () => {
        self.reset();
        self.buildCSS();
        self.buildHTML();
        self.setEvents();
    };

    self.reset = () => {
        const { mainWrapper, style } = selectors;

        Insider.dom(`${ mainWrapper }, ${ style }`).remove();
    };

    self.buildCSS = () => {
        const { mainWrapper, mainContentWrapper, selectSize, addToCartButton, productText, productImage,
            warningMessage, buttonsWrapper, imageAndTextWrapper, marginTopUnset } = selectors;

        const style =
        `${ mainWrapper } {
            width: 100%;
            margin-top: auto;
        }
        ${ mainContentWrapper } {
            display: block;
            gap: 10px;
            align-items: center;
            background-color: #F8F8F8; /* OPT-132228 */
            padding: 15px;
            position: relative;
            border-radius: 10px 10px 10px 10px;
            font-family: "Neue Plak", Helvetica, Arial, sans-serif;
            margin: 5px 15px; /* OPT-132228 */
        }
        /* OPT-132228 START */
        ${ imageAndTextWrapper } {
            display: flex;
            gap: 15px;
            padding-bottom: 15px;
        }
        /* OPT-132228 END */
        ${ addToCartButton } {
            height: 33px;
            box-sizing: border-box;
            background: #EE4300; /* OPT-132228 */
            color: #fff;
            cursor: pointer;
            font-size: ${ isMobile ? '10px;' : '13px;' }
            width: ${ isMobile ? '150px !important;' : '164px;' }
            text-align: center;
            line-height: 20px;
            padding: 5px;
            font-family: inherit;
            /* OPT-132228 START */
            display: flex;
            justify-content: center;
            align-items: center;
            /* OPT-132228 END */
        }
        ${ productImage } {
            width: ${ isMobile ? '62px;' : '72px;' } /* OPT-132228 */
        }
        ${ productImage } img {
            width: 100%; /* OPT-132228 */
        }
        ${ buttonsWrapper } {
            display: flex;
            gap: 5px;
            justify-content: space-evenly;
        }
        ${ productText } {
            font-family: inherit;
            font-size: ${ isMobile ? '13px;' : '15px;' }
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
        }
        ${ marginTopUnset } {
            margin-top: unset !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('body');
    };

    self.buildHTML = () => {
        const { mainWrapper, mainContentWrapper, productImage, productText, addToCartButton, selectSize, goal,
            buttonsWrapper, imageAndTextWrapper, marginTopUnset } = classes;

        const { imageSrc, textContent, addToCartText } = config;

        const html =
        `<div class="${ mainWrapper }">
            <div class="${ mainContentWrapper }">
                <div class="${ imageAndTextWrapper }"> <!-- OPT-132228 -->
                    <div class="${ productImage }">
                        <img src="${ imageSrc }">
                    </div>
                    <div class="${ productText }">${ textContent }</div>
                </div>
                <div class="${ buttonsWrapper }">
                    <label>
                        <select class="${ selectSize }" id="size">
                            <option>Select size</option>
                            ${ self.putSizeOptions() }
                        </select>
                    </label>
                    <div class="${ addToCartButton } ${ goal }">${ addToCartText }</div> <!-- OPT-132228 -->
                </div>
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).addClass(marginTopUnset).before(html); /* OPT-132228 */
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
                    const doesProductListHasMens = Insider.storageAccessor.cartProductList().productList
                        .some((item) => item.name.includes('Mens')); /* OPT-132228 */

                    doesProductListHasMens && self.showCampaign();
                }, 3000);
            });

        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            Insider.storage.localStorage.remove(storageName);
        } else if (Insider.systemRules.call('isOnProductPage') &&
            (Insider.systemRules.call('getProductCategories').includes('Mens') || self.checkProductCategory())) { /* OPT-132228 */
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