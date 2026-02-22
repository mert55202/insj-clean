/* OPT-130713 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 510 : 509; /* OPT-139263 */
    const variationId = Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId));

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        productWrapper: `ins-custom-product-wrapper-${ variationId }`,
        header: `ins-bundle-header-${ variationId }`,
        productTitle: `ins-product-title-${ variationId }`,
        /* OPT-139255 START */
        mainWrapper: `ins-main-bundle-wrapper-${ variationId }`,
        priceContainer: `ins-price-container-${ variationId }`,
        originalPrice: `ins-original-price-${ variationId }`,
        discountRate: `ins-discount-rate-${ variationId }`,
        /* OPT-139255 END */
        salePrice: `ins-product-price-${ variationId }`,
        buttonArea: `ins-button-area-${ variationId }`,
        selectedButtonArea: `ins-selected-button-area-${ variationId }`,
        buttonText: `ins-button-text-${ variationId }`,
        arrowWrapper: `ins-arrow-wrapper-${ variationId }`,
        plusText: `ins-plus-text-${ variationId }`,
        summaryWrapper: `ins-summary-wrapper-${ variationId }`,
        summaryHeader: `ins-summary-header-${ variationId }`,
        summaryContainer: `ins-summary-container-${ variationId }`,
        summaryMiniProduct: `ins-summary-mini-product-${ variationId }`,
        miniProductWrapper: `ins-mini-product-wrapper-${ variationId }`,
        miniProductImage: `ins-mini-product-image-${ variationId }`,
        image: `ins-mini-image-${ variationId }`,
        miniDescriptionWrapper: `ins-mini-description-wrapper-${ variationId }`,
        miniDescription: `ins-mini-product-description-${ variationId }`,
        miniProductPriceWrapper: `ins-mini-product-price-wrapper-${ variationId }`,
        miniProductPrice: `ins-mini-product-price-${ variationId }`,
        totalPriceHeader: `ins-total-price-header-${ variationId }`,
        totalPriceDescription: `ins-total-price-description-${ variationId }`,
        totalPriceWrapper: `ins-total-price-wrapper-${ variationId }`,
        addToCartButton: `ins-add-to-cart-button-${ variationId }`,
        recommender: `ins-custom-recommendation-container-${ variationId }`,
        imageWrapper: `ins-image-wrapper-${ variationId }`,
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        recommenderImage: '.ins-image-area',
        recommenderText: '.ins-dynamic-text',
        /* OPT-139255 START */
        recommenderBox: isMobile ? '.ins-mobile-web-smart-recommender-box-item' : '.ins-web-smart-recommender-box-item',
        recommenderSalePrice: '[data-element-name="Sale Price"] .ins-product-price',
        recommenderPriceContainer: isMobile ? '#layout-wrapper-1697228527699' : '#layout-wrapper-16971971969060',
        recommenderAddToCart: isMobile ? '#wrap-button-1697445201149' : '#wrap-button-16904636470310',
        /* OPT-139255 END */
        recommenderProductId: 'ins-product-id',
        recommenderItem: '.ins-web-smart-recommender-box-item:first',
        recommenderBody: isMobile ? '.ins-mobile-web-smart-recommender-body-wrapper' : '.ins-web-smart-recommender-body-wrapper'
    });

    /* OPT-139263 START */
    let getCurrentProduct;
    let price;
    let oldPrice;
    let productPrice;
    let originalProductPrice;
    let productDiscountRate;
    /* OPT-139263 END */

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(`${ selectors.previewWrapper }:visible`, () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    setTimeout(() => {
                        self.getProductInfo(); /* OPT-139263 */
                        self.setCSS();
                        self.buildCurrentProductHtml();
                        self.buildSummaryHtml();
                        self.setEvents();
                    }, 4000); /* OPT-139263 */
                }
            }).listen();
        }
    };

    self.reset = () => {
        const { wrapper, style, summaryWrapper, arrowWrapper, buttonArea, header,
            selectedButtonArea, previewWrapper, recommender } = selectors;

        Insider.dom(`${ wrapper }, ${ style }, ${ summaryWrapper }, ${ arrowWrapper }, ${ header },
            ${ previewWrapper } ${ buttonArea }, ${ previewWrapper } ${ selectedButtonArea }`).remove();

        Insider.dom(recommender).exists() && jQuery(`${ previewWrapper }:visible`).unwrap();
    };

    /* OPT-139263 START */
    self.getProductInfo = () => {
        getCurrentProduct = Insider.systemRules.call('getCurrentProduct');
        /* OPT-139255 START */
        price = getCurrentProduct.price || 0;
        oldPrice = getCurrentProduct.originalPrice || 0;
        productPrice = self.formatPrice(price);
        originalProductPrice = self.formatPrice(oldPrice);
        productDiscountRate = Math.round(((oldPrice - price) / oldPrice) * 100);
        /* OPT-139255 END */
    };

    self.formatPrice = (newPrice) => {
        /* OPT-139255 START */
        const formattedPrice = Number(newPrice).toFixed(0);

        return formattedPrice.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        /* OPT-139255 END */
    };
    /* OPT-139263 END */

    self.setCSS = () => {
        const { mainWrapper, wrapper, productWrapper, productTitle, salePrice, buttonArea, selectedButtonArea, header,
            buttonText, arrowWrapper, plusText, summaryWrapper, summaryHeader, summaryContainer, summaryMiniProduct,
            addToCartButton, recommender, imageWrapper, miniProductWrapper, miniProductImage, image, priceContainer,
            miniDescription, miniDescriptionWrapper, miniProductPriceWrapper, miniProductPrice, originalPrice,
            totalPriceDescription, totalPriceHeader, totalPriceWrapper, discountRate, recommenderText
        } = selectors; /* OPT-139255 */

        const customStyle = `
        /* OPT-139255 START */
        ${ mainWrapper } {
            display: flex;
            flex-direction: ${ isMobile ? 'column' : 'row' } !important;
            width: 100% !important;
            justify-content: center;
            align-items: center;
            gap: 10px;
            ${ isMobile ? '' : 'height: 360px;' }
        }
        /* OPT-139255 END */
        ${ wrapper } {
            padding: 10px;
            ${ isMobile ? '' : 'width: 240px;' } /* OPT-139255 */
        }
        /* OPT-139263 START */
        ${ recommenderText } {
            ${ isMobile ? 'font-size: 16px !important' : '' };
        }
        /* OPT-139263 END */
        ${ productWrapper } {
            ${ isMobile ? 'width: 100%; height: 100%;' : '' }
            /* OPT-139255 START */
            display: flex;
            align-items: center;
            flex-direction: column;
            border: 1px solid rgb(237, 237, 237) !important;
            padding: ${ isMobile ? '10px 5px' : '6px' };
            ${ isMobile ? 'gap: 10px' : 'justify-content: space-between' };
            /* OPT-139255 END */
        }
        ${ productTitle } {
            /* OPT-139255 START */
            font-size: ${ isMobile ? '16px' : '12px' };
            text-align: center;
            display: -webkit-box !important;
            overflow: hidden !important;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 3;
            ${ isMobile ? 'line-height: 1.4;' : 'min-height: 41px;' }
            /* OPT-139255 END */
        }
        ${ header } {
            text-align: center;
            margin-top: 3vh;
            font-weight: bold;
            /* OPT-139255 START */
            ${ isMobile ? 'font-size: 18px;' : '' }
        }
        ${ priceContainer } {
            display: flex !important;
            justify-content: center;
            width: 100%;
            gap: ${ isMobile ? '5px' : '3px' };
            min-height: 40px;
            align-items: center;
        }
        ${ originalPrice } {
            ${ productPrice === originalProductPrice ? 'display: none;' : '' }
            color: #000 !important;
            font-family: 'SamsungOne';
            font-size: ${ isMobile ? '12px' : '8px' };
            font-weight: 400;
            text-decoration: line-through;
            width: auto;
        }
        ${ discountRate } {
            ${ productDiscountRate === 0 ? 'display: none;' : '' }
            width: auto;
        }
        ${ discountRate } p {
            color: #fff !important;
            background-color: #00838f !important;
            font-family: 'SamsungOne';
            font-weight: 600;
            font-size: ${ isMobile ? '14px' : '8px' };
            padding: 3px 6px;
            border-radius: 10px !important;
        }
        ${ salePrice } {
            width: auto !important;
            font-size: ${ isMobile ? '20px' : '12px' };
            font-family: 'SamsungOne';
            color: #000 !important;
            font-weight: bold;
        }
        /* OPT-139255 END */
        ${ buttonArea } {
            background-color: #fffff !important;
            border-style: solid !important;
            border-width: 1px !important;
            border-color: #000000 !important;
            border-radius: 45px !important;
            background-position: center center !important;
            background-repeat: no-repeat !important;
            background-size: contain !important;
            min-height: 40px;
            display: flex !important;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            color: #000000 !important;
            font-size: ${ isMobile ? '14px' : '12px' }; /* OPT-139255 */
            font-weight: bold;
            width: 100% !important;
        }
        ${ selectedButtonArea } {
            background-color: rgb(33, 137, 255) !important;
            border: 1px solid rgb(33, 137, 255) !important; /* OPT-139255 */
            border-radius: 45px !important;
            min-height: 40px;
            display: flex !important;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            color: #ffffff !important;
            /* OPT-139255 START */
            font-size: ${ isMobile ? '14px' : '12px' } !important;
            font-family: 'SamsungOne';
            /* OPT-139255 END */
            font-weight: bold;
            width: 100% !important;
        }
        ${ buttonText } {
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            color: #fffff !important;
            column-gap: 10px !important;
            font-weight: bold;
            font-size: ${ isMobile ? '14px' : '12px' }; /* OPT-139255 */
        }
        ${ arrowWrapper } {
            /* width: 2% !important;
            text-align: center !important; OPT-139255 */
            position: relative !important;
            /* OPT-139255 START */
            display: flex !important;
            justify-content: center;
            align-items: center;
            /* OPT-139255 END */
        }
        ${ plusText } {
            position: absolute !important;
            /* bottom: 50% !important; OPT-139255 */
            font-size: 12px !important;
            font-weight: bold !important;
            color: #333 !important;
            left: 20px !important; /* OPT-139255 */
            z-index: 3;
        }
        ${ summaryWrapper } {
            /* OPT-139255 START */
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            width: ${ isMobile ? '100%' : '270px' };
            ${ isMobile ? '' : 'height: calc(100% - 20px);' }
            padding: 10px 5px ${ isMobile ? '' : ' 5px' };
            /* OPT-139255 END */
            border: 1px solid #ededed;
        }
        ${ summaryHeader } {
            text-align:center !important;
            font-weight:bold !important;
            padding-top:5px !important;
        }
        ${ summaryContainer } {
            overflow-x:visible !important;
            overflow-y:auto !important;
            margin: 12px 0; /* OPT-139255 */
        }
        /* OPT-139255 START */
        ${ summaryContainer }::-webkit-scrollbar {
            width: 7px;
            background-color: #F1F1F1;
        }
        ${ summaryContainer }::-webkit-scrollbar-thumb {
            background-color: #6d6d6d;
            border-radius: 6px;
        }
        /* OPT-139255 END */
        ${ summaryMiniProduct } {
            display:flex !important;
            border-bottom:1px solid #ccc !important;
            flex-direction: column;
        }
        ${ miniProductWrapper } {
            display: flex !important;
            /* OPT-139255 START */
            flex-direction: row !important;
            align-items: center;
            gap: 3px;
            padding-bottom: 3px;
            ${ isMobile ? '' : 'justify-content: space-evenly;' }
            /* OPT-139255 END */
        }
        ${ miniProductImage } {
            /* OPT-139255 START */
            display: flex;
            justify-content: center;
            align-items: center;
            /* OPT-139255 END */
        }
        ${ image } {
            width: ${ isMobile ? '70px' : '50px' } !important; /* OPT-139255 */
            height: auto !important;
        }
        ${ miniDescriptionWrapper } {
            width: ${ isMobile ? '52%' : '50%' } !important;
        }
        ${ miniDescription } {
            font-size: ${ isMobile ? '13px' : '10px' } !important;
            /* OPT-139255 START */
            display: -webkit-box !important;
            overflow: hidden !important;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 3;
            /* OPT-139255 END */
        }
        ${ miniProductPriceWrapper } {
            ${ isMobile ? `
            text-align: right;
            padding-right: 10px;
            flex: 1;
            ` : `
            padding-left: 5px !important;
            ` }
        }
        ${ miniProductPrice } {
            font-size: ${ isMobile ? '14px' : '11px' } !important; /* OPT-139255 */
        }
        ${ totalPriceHeader } {
            text-align:center !important;
            position: relative;
            top: auto;
            ${ isMobile ? 'margin-top: 15px;' : '' }
        }
        ${ totalPriceDescription } {
            font-weight:bold !important;
            font-size:12px !important;
            text-align:center !important;
        }
        ${ totalPriceWrapper } {
            font-size: 24px !important; /* OPT-139263 */
            font-weight:bold !important;
            padding:4px !important;
            text-align:center !important;
        }
        ${ addToCartButton } {
            text-align: center !important;
            padding: 10px !important; /* OPT-139255 */
            width: 100% !important;
            overflow: hidden !important;
            color: #FFFFFF !important;
            background-color: #2189ff !important;
            min-height: 2em !important;
            border-radius: 45px !important;
            max-width: 300px !important;
            margin: 0 auto !important;
            cursor: pointer !important;
            border: 1px solid #2189ff !important;
            white-space: nowrap !important;
            font-weight: bold;
            font-size: ${ isMobile ? '14px' : '12px' } !important; /* OPT-139255 */
        }
        ${ recommender } {
            ${ isMobile ? '' : 'margin-right: 50px; width: 510px !important;' } /* OPT-139255 */
        }
        ${ imageWrapper } img {
            overflow: hidden;
            width: 100% !important;
            display: flex !important;
            align-items: inherit;
            flex-grow: inherit;
            justify-content: center;
            object-fit: contain;
            height: ${ isMobile ? '30vh' : '200px' }; /* OPT-139255 */
        }
        @media screen and (orientation: landscape) {
            ${ recommender } {
                ${ isMobile ?
        `
        width: 100% !important;
        display: flex;
        justify-content: center;` :
        ''
    }   }
            ${ wrapper } {
                ${ isMobile ?
        `
        height: auto;
        display: inline-block;
        padding: 10px;
        width: 100% !important;` :
        ''
    } }
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildCurrentProductHtml = () => {
        const { recommender, wrapper, productWrapper, imageWrapper, header, productTitle, salePrice,
            selectedButtonArea, buttonText, arrowWrapper, plusText, priceContainer, originalPrice,
            discountRate, mainWrapper } = classes; /* OPT-139255 */

        const { previewWrapper, recommender: recommenderSelector,
            wrapper: wrapperSelector, mainWrapper: mainWrapperSelector } = selectors; /* OPT-139255 */

        const currentProductHtml =
        `<div class="${ wrapper }">
            <div class="${ productWrapper }">
                <a class="${ imageWrapper }">
                    <img src="${ getCurrentProduct.img }">
                </a>
                <a class="${ productTitle }">
                    <div>${ decodeURIComponent(getCurrentProduct.name) }</div>
                </a>
                ${ /* OPT-139255 START */ '' }
                <div class=${ priceContainer }>
                    <!-- OPT-139263 START -->
                    <div class="${ originalPrice }">$ ${ originalProductPrice }</div>
                    <div class="${ salePrice }">$ ${ productPrice } à vista</div>
                    <!-- OPT-139263 END -->
                    <div class="${ discountRate }">
                        <p>↓${ productDiscountRate }%</p>
                    </div>
                </div>
                <div class="${ selectedButtonArea }">
                ${ /* OPT-139255 END */ '' }
                    <a class="${ buttonText }">
                            <div>Adicionado</div>
                    </a>
                </div>
            </div>
        </div>`;

        const mainHtml = `<div class="${ mainWrapper }"></div>`; /* OPT-139255 */
        const headerTitle = 'Comprados juntos com frequencia';
        const headerHtml = `<div class="${ header }">${ headerTitle }</div>`;

        Insider.dom(`${ previewWrapper }`).wrap(`<div class="${ recommender }"></div>`);
        Insider.dom(`${ recommenderSelector }`).wrap(mainHtml); /* OPT-139255 */

        Insider.dom(`${ recommenderSelector }:first`).before(currentProductHtml);
        Insider.dom(`${ mainWrapperSelector }`).before(headerHtml); /* OPT-139255 */

        if (!isMobile) {
            const plusHtml =
            `<div class="${ arrowWrapper }">
                 <div class="${ plusText }">+</div>
            </div>`;

            Insider.dom(wrapperSelector).after(plusHtml);
        }

        setTimeout(() => {
            self.addToCartButtonToRecommender();
        }, 500);
    };

    self.buildSummaryHtml = () => {
        const { summaryContainer, summaryHeader, summaryWrapper, summaryMiniProduct, miniProductWrapper,
            miniProductImage, image, miniDescriptionWrapper, miniDescription, miniProductPriceWrapper,
            miniProductPrice, totalPriceHeader, totalPriceDescription, totalPriceWrapper, addToCartButton } = classes;

        const { recommender, recommenderBody } = selectors;

        const summaryConfig = {
            title: 'RESUMO',
            total: 'Preço total do Combo',
            addToCart: 'Adicionar itens ao carrinho juntos'
        };

        const summaryHtml =
        `<div class="${ summaryWrapper }">
            <div class="${ summaryHeader }">${ summaryConfig.title }</div>
            <div class="${ summaryContainer }">
              <div>
                <div class="${ summaryMiniProduct }">
                  <div product-id="${ getCurrentProduct.id }" class="${ miniProductWrapper }">
                    <div class="${ miniProductImage }">
                      <img class="${ image }" src="${ getCurrentProduct.img }">
                    </div>
                    <div class="${ miniDescriptionWrapper }">
                        <p class=${ miniDescription }>
                            ${ decodeURIComponent(getCurrentProduct.name) }
                        </p>
                    </div>
                    <div class="${ miniProductPriceWrapper }">
                      <p class="${ miniProductPrice }">$ ${ productPrice }</p> ${ /* OPT-139255 */ '' }
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class=${ totalPriceHeader }>
                <div class="${ totalPriceDescription }">${ summaryConfig.total }</div>
                <div class="${ totalPriceWrapper }">
                    <span>$ ${ productPrice }</span> <!-- OPT-139263 -->
                </div>
                <button type="button" class="${ addToCartButton }">${ summaryConfig.addToCart }</button>
            </div>
        </div>`;

        Insider.dom(`${ recommender }:first`).after(summaryHtml);

        !isMobile && Insider.dom(recommenderBody).css('width', 440);
    };

    self.setEvents = () => {
        const { buttonArea, selectedButtonArea, addToCartButton } = selectors;
        const { buttonArea: defaultButtonArea, selectedButtonArea: selectedButton } = classes;

        Insider.eventManager.once(`click.a3dd:to:bundle:${ variationId }`, `${ buttonArea }, ${ selectedButtonArea }`,
            (event) => {
                const $targetedNode = Insider.dom(event.target);

                if ($targetedNode.text().includes('adicionar')) {
                    $targetedNode.removeClass(defaultButtonArea) && $targetedNode.addClass(selectedButton);

                    $targetedNode.text('Adicionado');

                    self.addProductToSummaryBundle(event.target);

                } else {
                    $targetedNode.removeClass(selectedButton) && $targetedNode.addClass(defaultButtonArea);

                    $targetedNode.text('adicionar');

                    self.removeProductFromSummaryBundle(event.target);
                }

                self.changeTotalPrice();
            });

        Insider.eventManager.once(`click.add:bundle:to:cart:${ variationId }`, addToCartButton, () => {
            const productElements = Insider.dom('[product-id]').nodes;

            const productIds = Array.from(productElements).map((element) => element.getAttribute('product-id'));

            const combinedIds = productIds.join('_');

            const totalCount = productIds.length;
            const countWithUnderscore = '1'.repeat(totalCount).split('').join('_');

            window.location.href = `https://shop.samsung.com/br/getProductsBundle?ProductsRefId=${ combinedIds }&ProductsQuantity=${ countWithUnderscore }`;
        });
    };

    self.addToCartButtonToRecommender = () => {
        const { recommenderPriceContainer } = selectors;
        const { buttonArea } = classes;

        const recommenderAddToCartHtml = `
            <div style="border-radius: 45px !important;" class="${ buttonArea }">adicionar</div>`;

        Insider.dom(recommenderPriceContainer).after(recommenderAddToCartHtml);
    };

    self.addProductToSummaryBundle = (target) => {
        const { miniProductWrapper, miniProductImage, image, miniDescriptionWrapper,
            miniDescription, miniProductPriceWrapper, miniProductPrice } = classes;

        const { recommenderBox, recommenderImage, recommenderText, recommenderSalePrice,
            recommenderAddToCart, recommenderProductId, wrapper, summaryMiniProduct } = selectors;

        const productId = Insider.dom(target).next().find(recommenderAddToCart).attr(recommenderProductId) ||
            (Insider.dom(target).closest(wrapper).exists()
                ? getCurrentProduct.id : '');

        let config = {};

        if (productId === getCurrentProduct.id) {
            config = {
                img: getCurrentProduct.img,
                desc: decodeURIComponent(getCurrentProduct.name),
                price: `$ ${ productPrice }` /* OPT-139263 */
            };
        } else {
            config = {
                img: Insider.dom(target).closest(recommenderBox).find(recommenderImage).attr('src'),
                desc: Insider.dom(target).closest(recommenderBox).find(recommenderText).text(),
                price: Insider.dom(target).closest(recommenderBox).find(recommenderSalePrice).text()
                    .replace('à vista', '') /* OPT-139255 */
            };
        }

        const miniProduct =
        `<div product-id="${ productId }" class="${ miniProductWrapper }">
            <div class="${ miniProductImage }">
              <img class="${ image }" src="${ config.img }">
            </div>
            <div class="${ miniDescriptionWrapper }">
                <p class=${ miniDescription }>
                    ${ config.desc }
                </p>
            </div>
            <div class="${ miniProductPriceWrapper }">
              <p class="${ miniProductPrice }">${ config.price }</p>
            </div>
        </div>`;

        Insider.dom(summaryMiniProduct).append(miniProduct);
    };

    self.removeProductFromSummaryBundle = (target) => {
        const { recommenderAddToCart, recommenderProductId, wrapper } = selectors;

        const productId = Insider.dom(target).next().find(recommenderAddToCart).attr(recommenderProductId) ||
            (Insider.dom(target).closest(wrapper).exists() ? getCurrentProduct.id : '');

        Insider.dom(`div[product-id="${ productId }"]`).remove();
    };

    self.changeTotalPrice = () => {
        const { miniProductPrice, totalPriceWrapper } = selectors;
        let result = 0;

        Insider.dom(miniProductPrice).exists() && Insider.dom(miniProductPrice).accessNodes((node) => {
            /* OPT-139255 START */
            const parsedPrice = Insider.dom(node).text().replace(/[^0-9.,]/g, '').replace(/\./g, '').replace(',', '.');

            result += parseFloat(parsedPrice);
            /* OPT-139255 END */
        });

        Insider.dom(`${ totalPriceWrapper } span`).text(`$ ${ self.formatPrice(result) }`); /* OPT-139263 */

        result = 0;
    };

    self.init();
})({});

true;
/* OPT-130713 END */