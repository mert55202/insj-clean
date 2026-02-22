/* OPT-152292 START */
((self) => {
    'use strict';

    const builderId = 343; /* OPT-158987 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const campaignStorageName = `ins-campaign-storage-${ variationId }`;
    const storageData = Insider.storage.localStorage.get(campaignStorageName) ?? {};
    let productsLength = storageData.products?.length ?? 0;
    let miniSlideValue = 0;
    let detailedSlideValue = 0;

    const productConfig = {
        isMiniTitle: true,
        isMiniCloseButton: false,
        isAddToCart: true,
        isOriginalPrice: true,
        isDiscountedPrice: true,
        isProductName: true,
    };

    /* OPT-158987 START */
    const textConfig = {
        miniTitleImgUrl: 'https://image.useinsider.com/adviceth/defaultImageLibrary/image%20%2821%29-1714983733.png',
        detailedTitleText: 'ประวัติการเข้าชมสินค้าล่าสุด',
        addToCartButtonText: 'Add to Cart',
        addToCartButtonAddedText: 'Added to Cart',
        minimizeChar: '−',
        closeChar: '×',
        arrowChar: '‹',
        currencyChar: '฿',
    };

    const styleConfig = {
        left: '4px',
        bottom: '50%',
        backgroundColor: '#005AA2',
        fontFamily: 'DB Heavent, sans-serif',
        disabledArrowButtonColor: '#DDDDDD',
        miniProductWrapperBackgroundColor: '#FFFFFF',
        extendButtonFirstArrowColor: '#DDDDDD',
        extendButtonSecondArrowColor: '#DDDDDD',
        detailedTitleColor: '#FFFFFF',
        detailedTitleFontSize: '14px',
        detailedTitleFontWeight: '700',
        detailedMinimizeButtonColor: '#FFFFFF',
        detailedMinimizeButtonBackgroundColor: '#28A745',
        detailedCloseButtonColor: '#FFFFFF',
        detailedCloseButtonBackgroundColor: '#28A745',
        detailedProductWrapperBackgroundColor: '#FFFFFF',
        detailedProductOriginalPriceAlign: 'center',
        detailedProductOriginalPriceFontSize: '14px',
        detailedProductOriginalPriceColor: '#FF0000',
        detailedProductOriginalPriceFontWeight: '400',
        detailedProductOriginalPriceTextDecoration: 'line-through',
        detailedProductPriceAlign: 'center',
        detailedProductPriceFontSize: '18px',
        detailedProductPriceColor: '#000000',
        detailedProductPriceFontWeight: '700',
        detailedProductAddToCartButtonColor: '#000000',
        detailedProductAddToCartButtonBorder: '1px solid #65BCFF',
        detailedProductAddToCartButtonBorderRadius: '10px',
        detailedProductAddToCartButtonBackgroundColor: '#f7p31e',
        detailedProductAddToCartButtonFontWeight: '700',
        detailedProductAddToCartButtonFontSize: '12px',
    };

    const mathConfig = {
        miniProductHeight: 86,
        miniSlideCount: 3,
        detailedProductWidth: 175,
        detailedSlideCount: 2,
        carouselItemCount: 7
    };
    /* OPT-158987 END */

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        style: `ins-style-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        invisible: `ins-invisible-${ variationId }`,
        mainWrapper: `ins-main-wrapper-${ variationId }`,
        miniWrapper: `ins-mini-wrapper-${ variationId }`,
        miniTitle: `ins-mini-title-${ variationId }`,
        miniProductWrapper: `ins-mini-product-wrapper-${ variationId }`,
        miniPrevButton: `ins-mini-prev-button-${ variationId }`,
        miniNextButton: `ins-mini-next-button-${ variationId }`,
        miniSliderWrapper: `ins-mini-slider-wrapper-${ variationId }`,
        miniSliderContainer: `ins-mini-slider-container-${ variationId }`,
        miniProductContainer: `ins-mini-product-container-${ variationId }`,
        miniExtendButton: `ins-mini-extend-button-${ variationId }`,
        miniCloseButton: `ins-mini-close-button-${ variationId }`,
        detailedWrapper: `ins-detailed-wrapper-${ variationId }`,
        detailedHeader: `ins-detailed-header-${ variationId }`,
        detailedTitle: `ins-detailed-title-${ variationId }`,
        detailedButtonContainer: `ins-detailed-button-container-${ variationId }`,
        detailedMinimizeButton: `ins-detailed-minimize-button-${ variationId }`,
        detailedCloseButton: `ins-detailed-close-button-${ variationId }`,
        detailedProductWrapper: `ins-detailed-product-wrapper-${ variationId }`,
        detailedProductContainer: `ins-detailed-product-container-${ variationId }`,
        detailedPrevButton: `ins-detailed-prev-button-${ variationId }`,
        detailedNextButton: `ins-detailed-next-button-${ variationId }`,
        detailedSliderWrapper: `ins-detailed-slider-wrapper-${ variationId }`,
        detailedSliderContainer: `ins-detailed-slider-container-${ variationId }`,
        detailedProductImage: `ins-detailed-product-image-${ variationId }`,
        detailedProductOriginalPrice: `ins-detailed-product-original-price-${ variationId }`,
        detailedProductPrice: `ins-detailed-product-price-${ variationId }`,
        detailedProductAddToCartButton: `ins-detailed-product-add-to-cart-button-${ variationId }`,
        disabledArrowButton: `ins-disabled-arrow-button-${ variationId }`,
        customImage: `ins-custom-image-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        productImage: '.page-product-detail .product-detail-image-gallery-container .image-container', /* OPT-153873 */
    });

    self.init = () => {
        if (variationId && !storageData.isCampaignClosed) {
            /* OPT-158987 START */
            if (Insider.systemRules.call('isOnProductPage')) {
                self.checkProductPage();
            }

            self.reset();

            if (productsLength > 0) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.buildCSS();
                    self.buildHTML();
                    self.setEvents();
                }

                Insider.campaign.custom.show(variationId);
            }
            /* OPT-158987 END */
        }
    };

    self.checkProductPage = () => {
        const currentProduct = Insider.systemRules.call('getCurrentProduct');

        storageData.products = (storageData.products ?? []).filter((product) =>
            product.id !== currentProduct.id);

        storageData.products.unshift(currentProduct);

        storageData.products = storageData.products.slice(0, mathConfig.carouselItemCount);

        productsLength = storageData.products.length;

        Insider.storage.localStorage.set({
            name: campaignStorageName,
            value: {
                products: storageData.products,
                isCampaignClosed: storageData.isCampaignClosed ?? false,
            }
        });
    };

    self.reset = () => {
        const { miniExtendButton, detailedMinimizeButton, detailedCloseButton, miniNextButton, miniPrevButton,
            detailedNextButton, detailedPrevButton, detailedProductAddToCartButton, miniCloseButton, style,
            mainWrapper } = selectors;
        const clickSelector = `${ miniExtendButton }, ${ detailedMinimizeButton }, ${ detailedCloseButton },
            ${ miniNextButton }, ${ miniPrevButton }, ${ detailedNextButton }, ${ detailedPrevButton },
            ${ detailedProductAddToCartButton }, ${ miniCloseButton }`;

        Insider.dom(`${ style }, ${ mainWrapper }`).remove();

        Insider.eventManager.off(`click.manage:campaign:${ variationId }`, clickSelector, Insider.fns.noop);
    };

    self.buildCSS = () => {
        const { hide, mainWrapper, miniWrapper, miniTitle, miniProductWrapper, miniPrevButton, miniNextButton,
            miniProductContainer, miniExtendButton, detailedHeader, detailedButtonContainer, invisible,
            detailedTitle, detailedProductWrapper, detailedProductContainer, detailedPrevButton, detailedNextButton,
            disabledArrowButton, miniSliderWrapper, miniSliderContainer, detailedSliderWrapper, detailedSliderContainer,
            detailedMinimizeButton, detailedCloseButton, detailedProductImage,
            detailedProductOriginalPrice, detailedProductPrice, detailedProductAddToCartButton,
            miniCloseButton, customImage } = selectors;
        const { backgroundColor, fontFamily, detailedTitleColor,
            detailedTitleFontSize, detailedTitleFontWeight, left, bottom, miniProductWrapperBackgroundColor,
            extendButtonFirstArrowColor, extendButtonSecondArrowColor,
            detailedMinimizeButtonBackgroundColor, detailedMinimizeButtonColor, detailedCloseButtonBackgroundColor,
            detailedCloseButtonColor, detailedProductWrapperBackgroundColor,
            detailedProductOriginalPriceAlign, detailedProductOriginalPriceColor, detailedProductOriginalPriceFontSize,
            detailedProductOriginalPriceFontWeight, detailedProductPriceAlign, detailedProductPriceColor,
            detailedProductPriceFontSize, detailedProductPriceFontWeight, detailedProductOriginalPriceTextDecoration,
            detailedProductAddToCartButtonBorder, disabledArrowButtonColor,
            detailedProductAddToCartButtonBackgroundColor, detailedProductAddToCartButtonBorderRadius,
            detailedProductAddToCartButtonFontSize, detailedProductAddToCartButtonFontWeight,
            detailedProductAddToCartButtonColor } = styleConfig;
        const { closeChar, arrowChar } = textConfig;

        /* OPT-158987 START */
        const customStyle =
        `${ hide } {
            display: none !important;
        }
        ${ invisible } {
            visibility: collapse;
            height: 23px;
            margin-top: 5px;
        }
        ${ mainWrapper } {
            transform: translate(0, 50%);
            z-index: 2147483647;
            position: fixed;
            display: flex;
            left: ${ left };
            bottom: ${ bottom };
            font-family: ${ fontFamily };
            background: ${ backgroundColor };
            box-shadow: -2px 0 4px rgba(0, 0, 0, 0.3), 2px 0 4px rgba(0, 0, 0, 0.3), 0 2px 4px rgba(0, 0, 0, 0.3);
        }
        ${ miniWrapper } {
            position: relative;
            display: flex;
            flex-direction: column;
            border: 2px solid ${ backgroundColor };
            width: 59px;
            height: 263px;
        }
        ${ miniTitle } {
            width: 59px;
            height: 32px;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 7px;
        }
        ${ miniProductWrapper } {
            z-index: 2147483647;
            background-color: ${ miniProductWrapperBackgroundColor };
        }
        ${ miniPrevButton } {
            cursor: pointer !important;
            height: 28px;
            position: relative;
        }
        ${ miniPrevButton }::before {
            content: "${ arrowChar }";
            font-size: 40px;
            position: absolute;
            left: 24px;
            top: -15px;
            transform: rotate(90deg);
        }
        ${ miniNextButton } {
            cursor: pointer !important;
            height: 28px;
            position: relative;
        }
        ${ miniNextButton }::before {
            content: "${ arrowChar }";
            font-size: 40px;
            position: absolute;
            left: 15px;
            top: -21px;
            transform: rotate(270deg);
        }
        ${ miniSliderWrapper } {
            max-height: 170px;
            overflow: hidden;
        }
        ${ miniSliderContainer } {
            display: flex;
            flex-direction: column;
            transition: transform 0.5s ease;
        }
        ${ miniProductContainer } {
            height: 51px;
            width: 35px;
            margin: 3px 10px;
            justify-content: center;
            align-items: center;
            display: flex;
            box-shadow: 0px 0px 5px 0px #0000005E;
            border-radius: 5px;
        }
        ${ miniProductContainer } a {
            display: block;
        }
        ${ miniProductContainer } img {
            width: 29px;
            height: 29px;
        }
        ${ miniCloseButton } {
            position: absolute;
            background-color: ${ backgroundColor };
            left: -27px;
            top: -2px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            cursor: pointer;
        }
        ${ miniCloseButton }::before {
            content: "${ closeChar }";
            font-size: 35px;
            position: absolute;
            left: 7px;
            top: 2px;
            color: ${ extendButtonFirstArrowColor };
        }
        ${ miniExtendButton } {
            position: absolute;
            background-color: ${ backgroundColor };
            right: -27px;
            top: 38px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            cursor: pointer;
            transform: rotate(180deg);
        }
        ${ miniExtendButton }::before {
            content: "${ arrowChar }";
            font-size: 35px;
            position: absolute;
            left: 6px;
            top: -5px;
            color: ${ extendButtonFirstArrowColor };
        }
        ${ miniExtendButton }::after {
            content: "${ arrowChar }";
            font-size: 35px;
            position: absolute;
            left: 13px;
            top: -5px;
            color: ${ extendButtonSecondArrowColor };
        }
        ${ detailedHeader } {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px;
            width: 413px;
            height: 32px;
            background: linear-gradient(90deg, #005AA2 35.96%, #65BCFF 100%) !important;
        }
        ${ detailedTitle } {
            display: flex;
            flex-wrap: wrap;
            ${ productsLength === 1 ? 'max-width: 72px;' : '' }
            color: ${ detailedTitleColor };
            font-size: ${ detailedTitleFontSize };
            font-weight: ${ detailedTitleFontWeight };
        }
        ${ detailedButtonContainer } {
            display: flex;
            gap: 5px;
        }
        ${ detailedButtonContainer } > div {
            height: 19px;
            width: 19px;
            font-size: 24px;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
        }
        ${ detailedMinimizeButton } {
            background-color: ${ detailedMinimizeButtonBackgroundColor };
            color: ${ detailedMinimizeButtonColor };
        }
        ${ detailedCloseButton } {
            background-color: ${ detailedCloseButtonBackgroundColor };
            color: ${ detailedCloseButtonColor };
        }
        ${ detailedPrevButton } {
            cursor: pointer;
            width: 30px;
            position: relative;
            color: #005AA2;
            font-weight: 700;
        }
        ${ detailedPrevButton }::before {
            content: "${ arrowChar }";
            font-size: 65px;
            position: absolute;
            left: 6px;
            top: 35px;
        }
        ${ detailedNextButton } {
            cursor: pointer;
            width: 30px;
            position: relative;
            color: #005AA2;
            font-weight: 700;
        }
        ${ detailedNextButton }::before {
            content: "${ arrowChar }";
            font-size: 65px;
            position: absolute;
            left: 6px;
            top: 53px;
            transform: rotate(180deg);
        }
        ${ detailedProductWrapper } {
            background-color: ${ detailedProductWrapperBackgroundColor };
            display: flex;
            padding-bottom: 10px;
            padding-top: 10px;
            width: 413px;
            height: 231px
        }
        ${ detailedSliderWrapper } {
            max-width: 345px;
            overflow: hidden;
        }
        ${ detailedSliderContainer } {
            width: max-content;
            transition: transform 0.5s ease;
            display: flex;
        }
        ${ detailedProductContainer } {
            display: flex;
            flex-direction: column;
            align-items: center;
            width: 175px;
            text-align: center;
            padding: 5px;
        }
        ${ detailedProductContainer } a {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-decoration: none;
            color: black;
        }
        ${ detailedProductContainer } a:hover {
            color: black;
        }
        ${ detailedProductImage } {
            width: 103px !important;
            height: 103px !important;
        }
        ${ detailedProductOriginalPrice } {
            text-align: ${ detailedProductOriginalPriceAlign };
            font-size: ${ detailedProductOriginalPriceFontSize };
            font-weight: ${ detailedProductOriginalPriceFontWeight };
            color: ${ detailedProductOriginalPriceColor };
            text-decoration: ${ detailedProductOriginalPriceTextDecoration };
            height: 23px;
        }
        ${ detailedProductPrice } {
            text-align: ${ detailedProductPriceAlign };
            font-size: ${ detailedProductPriceFontSize };
            font-weight: ${ detailedProductPriceFontWeight };
            color: ${ detailedProductPriceColor };
            height: 23px;
        }
        ${ detailedProductAddToCartButton } {
            width: 103px;
            color: ${ detailedProductAddToCartButtonColor };
            border: ${ detailedProductAddToCartButtonBorder };
            background: ${ detailedProductAddToCartButtonBackgroundColor };
            font-weight: ${ detailedProductAddToCartButtonFontWeight };
            font-size: ${ detailedProductAddToCartButtonFontSize };
            border-radius: ${ detailedProductAddToCartButtonBorderRadius };
            margin-top: 10px;
            cursor: pointer;
            height: 21px
        }
        ${ customImage } {
            width: 24.22px;
            height: 24.22px;
        }
        ${ disabledArrowButton } {
            color: ${ disabledArrowButtonColor } !important;
            cursor: default !important;
        }
        @media (max-width: 1199px) and (orientation: landscape) {
            ${ mainWrapper } {
                display: none;
            }
        }`;
        /* OPT-158987 END */

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { hide, goal, mainWrapper, miniWrapper, miniTitle, miniProductWrapper, miniPrevButton, miniNextButton,
            miniProductContainer, miniExtendButton, detailedWrapper, detailedHeader, detailedTitle, invisible,
            detailedButtonContainer, detailedProductWrapper, detailedPrevButton, detailedNextButton,
            detailedProductContainer, detailedMinimizeButton, detailedCloseButton, disabledArrowButton,
            miniSliderWrapper, miniSliderContainer, detailedSliderWrapper, detailedSliderContainer,
            detailedProductImage, detailedProductOriginalPrice, detailedProductPrice,
            detailedProductAddToCartButton, miniCloseButton, customImage } = classes;
        const { miniTitleImgUrl, detailedTitleText, minimizeChar, closeChar, addToCartButtonText } = textConfig;
        const { isAddToCart, isMiniTitle, isMiniCloseButton, isDiscountedPrice, isOriginalPrice } =
            productConfig;

        const detailedProductHtml = storageData.products.map((product) => {
            const { id, url, img, price, originalPrice } = product;
            const originalPriceClass = price === originalPrice ? invisible : detailedProductOriginalPrice;

            return `<div class="${ detailedProductContainer }" data-product-id="${ id }">
                        <a href="${ url }">
                            <img class="${ detailedProductImage }" src="${ img }" />
                            ${ isDiscountedPrice ? `<div class="${ detailedProductPrice }">${ price.toLocaleString() } THB</div>` : '' }
                            ${ isOriginalPrice ? `<div class="${ originalPriceClass }">${ originalPrice.toLocaleString() } THB</div>` : '' }
                        </a>
                        ${ isAddToCart ? `<div class="${ detailedProductAddToCartButton }">${ addToCartButtonText }</div>` : '' }
                    </div>`;
        }).join(''); /* OPT-158987 */

        const miniProductHtml = storageData.products.map((product) => {
            const { url, img } = product;

            return `<div class="${ miniProductContainer }">
                        <a href="${ url }">
                            <img src="${ img }" />
                        </a>
                    </div>`;
        }).join('');

        const outerHtml =
        `<div class="${ mainWrapper }">
            <div class="${ miniWrapper }">
                ${ isMiniTitle ? `<div class="${ miniTitle } ${ goal }"><img class="${ customImage }" src="${ miniTitleImgUrl }"></div>` : '' }
                <div class="${ miniProductWrapper } ${ goal }">
                    <div class="${ miniPrevButton } ${ disabledArrowButton }"></div>
                    <div class="${ miniSliderWrapper }">
                        <div class="${ miniSliderContainer }" style="transform: translateY(0px);">
                            ${ miniProductHtml }
                        </div>
                    </div>
                    <div class="${ miniNextButton } ${ disabledArrowButton }"></div>
                </div>
                ${ isMiniCloseButton ? `<div class="${ miniCloseButton }"></div>` : '' }
                <div class="${ miniExtendButton } ${ goal }"></div>
            </div>
            <div class="${ detailedWrapper } ${ hide }">
                <div class="${ detailedHeader }">
                    <div class="${ detailedTitle } ${ goal }">${ detailedTitleText }</div>
                    <div class="${ detailedButtonContainer }">
                        <div class="${ detailedMinimizeButton } ${ goal }">${ minimizeChar }</div>
                        <div class="${ detailedCloseButton }">${ closeChar }</div>
                    </div>
                </div>
                <div class="${ detailedProductWrapper } ${ goal }">
                    <div class="${ detailedPrevButton } ${ disabledArrowButton }"></div>
                    <div class="${ detailedSliderWrapper }">
                        <div class="${ detailedSliderContainer }" style="transform: translateX(0px);">
                            ${ detailedProductHtml }
                        </div>
                    </div>
                    <div class="${ detailedNextButton } ${ disabledArrowButton }"></div>
                </div>
            </div>
        </div>`;

        Insider.dom('body').append(outerHtml);

        self.changeDetailedArrowStatus();
        self.changeMiniArrowStatus();
    };

    self.changeDetailedArrowStatus = () => {
        const { detailedSlideCount, detailedProductWidth } = mathConfig;
        const { detailedPrevButton, detailedNextButton } = selectors;

        self.changeArrowStatus({
            slideValue: detailedSlideValue,
            productLength: productsLength,
            slideCount: detailedSlideCount,
            productDimension: detailedProductWidth,
            prevButton: detailedPrevButton,
            nextButton: detailedNextButton
        });
    };

    self.changeArrowStatus = ({ slideValue, productLength, slideCount, productDimension, prevButton, nextButton }) => {
        const { disabledArrowButton } = classes;

        if (productLength > slideCount) {
            const maxSlideValue = productLength * -productDimension + productDimension * slideCount;

            Insider.dom(prevButton).toggleClass(disabledArrowButton, slideValue === 0);
            Insider.dom(nextButton).toggleClass(disabledArrowButton, slideValue === maxSlideValue);
        }
    };

    self.changeMiniArrowStatus = () => {
        const { miniSlideCount, miniProductHeight } = mathConfig;
        const { miniPrevButton, miniNextButton } = selectors;

        self.changeArrowStatus({
            slideValue: miniSlideValue,
            productLength: productsLength,
            slideCount: miniSlideCount,
            productDimension: miniProductHeight,
            prevButton: miniPrevButton,
            nextButton: miniNextButton
        });
    };

    self.setEvents = () => {
        const { miniExtendButton, miniWrapper, detailedWrapper, detailedMinimizeButton, detailedCloseButton,
            miniNextButton, miniPrevButton, detailedNextButton, detailedPrevButton, detailedProductAddToCartButton,
            detailedProductContainer, miniCloseButton } = selectors;
        const { hide, miniExtendButton: miniExtendButtonClass, detailedMinimizeButton: detailedMinimizeButtonClass,
            detailedCloseButton: detailedCloseButtonClass, miniNextButton: miniNextButtonClass,
            miniPrevButton: miniPrevButtonClass, detailedNextButton: detailedNextButtonClass,
            detailedPrevButton: detailedPrevButtonClass, detailedProductAddToCartButton:
            detailedProductAddToCartButtonClass, miniCloseButton: miniCloseButtonClass } = classes;
        const clickSelector = `${ miniExtendButton }, ${ detailedMinimizeButton }, ${ detailedCloseButton },
            ${ miniNextButton }, ${ miniPrevButton }, ${ detailedNextButton }, ${ detailedPrevButton },
            ${ detailedProductAddToCartButton }, ${ miniCloseButton }`;

        Insider.eventManager.once(`click.manage:campaign:${ variationId }`, clickSelector, (event) => {
            const $target = Insider.dom(event.currentTarget);

            if ($target.hasClass(miniExtendButtonClass)) {
                Insider.dom(miniWrapper).addClass(hide);
                Insider.dom(detailedWrapper).removeClass(hide);
            } else if ($target.hasClass(detailedMinimizeButtonClass)) {
                Insider.dom(miniWrapper).removeClass(hide);
                Insider.dom(detailedWrapper).addClass(hide);
            } else if ($target.hasClass(detailedCloseButtonClass) || $target.hasClass(miniCloseButtonClass)) {
                storageData.isCampaignClosed = true;

                Insider.storage.localStorage.set({
                    name: campaignStorageName,
                    value: storageData,
                });

                self.reset();
            } else if ($target.hasClass(miniNextButtonClass)) {
                self.slideMini(true);
            } else if ($target.hasClass(miniPrevButtonClass)) {
                self.slideMini(false);
            } else if ($target.hasClass(detailedNextButtonClass)) {
                self.slideDetailed(true);
            } else if ($target.hasClass(detailedPrevButtonClass)) {
                self.slideDetailed(false);
            } else if ($target.hasClass(detailedProductAddToCartButtonClass)) {
                const productId = $target.closest(detailedProductContainer).attr('data-product-id');
                
                fetch(`https://www.advice.co.th/addcart/${ productId }`, {
                    "headers": {
                      "accept": "*/*",
                      "accept-language": "en-US,en;q=0.9",
                      "content-type": "application/json",
                      "priority": "u=1, i",
                      "sec-ch-ua": "\"Chromium\";v=\"124\", \"Google Chrome\";v=\"124\", \"Not-A.Brand\";v=\"99\"",
                      "sec-ch-ua-arch": "\"x86\"",
                      "sec-ch-ua-bitness": "\"64\"",
                      "sec-ch-ua-full-version": "\"124.0.6367.119\"",
                      "sec-ch-ua-full-version-list": "\"Chromium\";v=\"124.0.6367.119\", \"Google Chrome\";v=\"124.0.6367.119\", \"Not-A.Brand\";v=\"99.0.0.0\"",
                      "sec-ch-ua-mobile": "?0",
                      "sec-ch-ua-model": "\"\"",
                      "sec-ch-ua-platform": "\"Windows\"",
                      "sec-ch-ua-platform-version": "\"10.0.0\"",
                      "sec-fetch-dest": "empty",
                      "sec-fetch-mode": "cors",
                      "sec-fetch-site": "same-origin"
                    },
                    "referrer": "https://www.advice.co.th/",
                    "referrerPolicy": "strict-origin-when-cross-origin",
                    "body": "add=2060&input_carttrue=T&addcart_type=new&order_from=HQ",
                    "method": "POST",
                    "mode": "cors",
                    "credentials": "include"
                  });
                                //Insider.systemRules.call('spAddToCart').addToBasket(productId, Insider.fns.noop);

                $target.text(textConfig.addToCartButtonAddedText);
            }
        });
    };

    self.slideMini = (isNext) => {
        const { miniProductHeight, miniSlideCount } = mathConfig;
        const { miniSliderContainer } = selectors;

        if (productsLength > miniSlideCount) {
            const maxSlideValue = productsLength * -miniProductHeight + miniProductHeight * miniSlideCount;
            const isSlidable = (!isNext && miniSlideValue !== 0) || (isNext && miniSlideValue !== maxSlideValue);

            if (isSlidable) {
                miniSlideValue += isNext ? -miniProductHeight * miniSlideCount : miniProductHeight * miniSlideCount;
                miniSlideValue = Math.max(Math.min(miniSlideValue, 0), maxSlideValue);

                Insider.dom(miniSliderContainer).css('transform', `translateY(${ miniSlideValue }px)`);

                self.changeMiniArrowStatus();
            }
        }
    };

    self.slideDetailed = (isNext) => {
        const { detailedProductWidth, detailedSlideCount } = mathConfig;
        const { detailedSliderContainer } =  selectors;

        if (productsLength > detailedSlideCount) {
            const maxSlideValue = productsLength * -detailedProductWidth + detailedProductWidth * detailedSlideCount;
            const isSlidable = (!isNext && detailedSlideValue !== 0) ||
                (isNext && detailedSlideValue !== maxSlideValue);

            if (isSlidable) {
                detailedSlideValue += isNext ? -detailedProductWidth * detailedSlideCount :
                    detailedProductWidth * detailedSlideCount;
                detailedSlideValue = Math.max(Math.min(detailedSlideValue, 0), maxSlideValue);

                Insider.dom(detailedSliderContainer).css('transform', `translateX(${ detailedSlideValue }px)`);

                self.changeDetailedArrowStatus();
            }
        }
    };

    return self.init();
})({});
/* OPT-152292 END */