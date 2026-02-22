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
        price: `ins-product-price-${ variationId }`,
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
        mainWrapper: `ins-main-bundle-wrapper-${ variationId }`, /* OPT-139263 */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        recommenderBox: isMobile ? '.ins-wrap-layout-quadruple' : '.ins-web-smart-recommender-box-item',
        recommenderImage: '.ins-image-area',
        recommenderText: '.ins-dynamic-text',
        recommenderPrice: '.ins-product-price',
        recommenderAddToCart: '.ins-add-to-cart-wrapper',
        recommenderProductId: 'ins-product-id',
        recommenderHideElement: '.ins-add-element-area.ins-element-select-menu.ins-erase-container',
        currentProductPrice: '.samsungbr-app-pdp-2-x-spotPrice:first',
        recommenderItem: '.ins-web-smart-recommender-box-item:first',
        recommenderBody: isMobile ? '.ins-mobile-web-smart-recommender-body-wrapper' : '.ins-web-smart-recommender-body-wrapper'
    });

    const productPrice = Insider.dom('.hubble-block-text').text().replace(',', '.') ||
        Insider.dom('.device-price-info').text().replace(',', '.'); /* OPT-139263 */
    const getCurrentProduct = Insider.systemRules.call('getCurrentProduct');

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(`${ selectors.previewWrapper }:visible`, () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    setTimeout(() => {
                        self.setCSS();
                        self.buildCurrentProductHtml();
                        self.buildSummaryHtml();
                        self.setEvents();
                    }, 2000);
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

    self.setCSS = () => {
        const { wrapper, productWrapper, productTitle, price, buttonArea, selectedButtonArea, header,
            buttonText, arrowWrapper, plusText, summaryWrapper, summaryHeader, summaryContainer, summaryMiniProduct,
            addToCartButton, recommender, imageWrapper, miniProductWrapper, miniProductImage, image,
            miniDescription, miniDescriptionWrapper, miniProductPriceWrapper, miniProductPrice,
            totalPriceDescription, totalPriceHeader, totalPriceWrapper, mainWrapper } = selectors;

        const customStyle =
        `${ wrapper } {
            height: auto;
            display: inline-block;
            padding: 10px;
            ${ !isMobile ? 'margin-left: 10vh;' : '' }
        }
        ${ mainWrapper } {
            display: flex;
            flex-direction: ${ isMobile ? 'column' : 'row' } !important;
            width: 100% !important;
            justify-content: center;
            align-items: center;
            margin-top: 5px;
            gap: 10px;
            ${ isMobile ? '' : 'height: 360px;' }
        }
        ${ productWrapper } {
            ${ isMobile ? 'width: 100%; height: 100%;' : '' }
            border-width: 1px !important;
            border-style: solid !important;
            border-top-style: solid !important;
            border-right-style: solid !important;
            border-bottom-style: solid !important;
            border-left-style: solid !important;
            border-color: rgb(237, 237, 237) !important;
        }
        ${ productTitle } {
            font-size: 12px;
            display: flex !important;
            align-items: center;
            justify-content: center;
        }
        ${ header } {
            text-align: center;
            margin-top: 3vh;
            font-weight: bold;
        }
        ${ price } {
            width: 100% !important;
            min-height: 50px;
            display: flex;
            justify-content: center;
            align-items: center;
            color: #e13d3d !important;
            padding-bottom: 6px;
            font-weight: bold;
        }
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
            font-size: 12px;
            font-weight: bold;
            ${ isMobile ? 'width: 100% !important;' : '' }
        }
        ${ selectedButtonArea } {
            background-color: rgb(33, 137, 255) !important;
            border-style: solid !important;
            border-width: 1px !important;
            border-color: rgb(33, 137, 255) !important;
            border-radius: 45px !important;
            background-position: center center !important;
            background-repeat: no-repeat !important;
            background-size: contain !important;
            min-height: 40px;
            display: flex !important;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            color: #ffffff !important;
            font-size: 12px;
            font-weight: bold;
            ${ isMobile ? 'width: 100% !important;' : '' }
        }
        ${ buttonText } {
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            color: #fffff !important;
            column-gap: 10px !important;
            font-weight: bold;
        }
        ${ arrowWrapper } {
            width: 2% !important;
            text-align: center !important;
            position: relative !important;
            display: inline-block !important;
        }
        ${ plusText } {
            position: absolute !important;
            bottom: 50% !important;
            font-size: 12px !important;
            font-weight: bold !important;
            color: #333 !important;
            left: 30px !important;
            z-index: 3;
        }
        ${ summaryWrapper } {
            width: ${ isMobile ? '100' : '20' }%;
            display: inline-grid;
            align-content: space-around;
            ${ isMobile ?
        `
                margin-right: 10vh;
                ` :
        `
                margin-top: 10px;
                border: 1px solid #ededed;
                `
    }
        }
        ${ summaryHeader } {
            text-align:center !important;
            font-weight:bold !important;
            padding-top:5px !important;
        }
        ${ summaryContainer } {
            overflow-x:visible !important;
            overflow-y:auto !important;
        }
        ${ summaryMiniProduct } {
            display:flex !important;
            border-bottom:1px solid #ccc !important;
            flex-direction: column;
        }
        ${ miniProductWrapper } {
            display: flex !important;
            width: 100% !important;
            text-align: center !important;
            padding: 1% 0 1% 0 !important;
        }
        ${ miniProductImage } {
            display: inline-block !important;
            float:left !important;
            width:50px !important;
            height:50px !important;
        }
        ${ image } {
            width:100% !important;
            height:auto !important;
            float:left !important;
        }
        ${ miniDescriptionWrapper } {
            display:inline-block !important;
            width:50% !important;
            position: relative !important;
            overflow: visible !important;
        }
        ${ miniDescription } {
            margin: 0 !important;
            position:absolute !important;
            top:50% !important;
            transform: translate(0%, -50%) !important;
            font-size: 10px !important;
        }
        ${ miniProductPriceWrapper } {
            font-size:.9em !important;
            float:right !important; 
            padding-left:5px !important;
            position: relative !important;
        }
        ${ miniProductPrice } {
            margin:0 !important;
            position:absolute !important;
            top:50% !important;
            transform: translate(0%, -50%) !important;
            font-size:.9em !important;
            white-space: nowrap !important;
            font-size: 12px !important;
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
            padding: 10px 5% 11px 5% !important;
            width: 100% !important;
            overflow: hidden !important;
            color: #FFFFFF !important;
            background-color: #2189ff !important;
            min-height: 2em !important;
            border-radius: 45px !important;
            max-width: 300px !important;
            margin: 0 auto !important;
            cursor: pointer !important;
            outline: none !important;
            border: 1px solid #2189ff !important;
            white-space: nowrap !important;
            font-weight: bold;
            font-size: 12px !important;
        }
        ${ recommender } {
            /* width: 40% !important; OPT-139263 */
            display: inline-block;
        }
        ${ imageWrapper } img {
            overflow: hidden;
            width: 100% !important;
            display: flex !important;
            align-items: inherit;
            flex-grow: inherit;
            justify-content: center;
            object-fit: contain;
            ${ isMobile ? 'height: 25vh;' : '' }
        }F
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
        const { recommender, wrapper, productWrapper, imageWrapper, header, mainWrapper,
            productTitle, price, selectedButtonArea, buttonText, arrowWrapper, plusText } = classes;

        const { currentProductPrice, previewWrapper, recommenderPrice,
            recommender: recommenderSelector, wrapper: wrapperSelector, mainWrapper: mainWrapperSelector } = selectors;

        const currentProductHtml =
        `<div class="${ wrapper }">
            <div class="${ productWrapper }">
                    <div>
                        <a class="${ imageWrapper }">
                            <img src="${ getCurrentProduct.img }">
                        </a>
                        <a class="${ productTitle }">
                            <div>${ decodeURIComponent(getCurrentProduct.name) }</div>
                        </a>
                        <div class="${ price }">${ Insider.dom(currentProductPrice).text() }</div>
                        <div class="${ selectedButtonArea }" style="border-radius: 45px !important;">
                            <a class="${ buttonText }">
                                    <div style="font-size:12px;">Adicionado</div>
                            </a>
                        </div>
                    </div>
                </div>
        </div>`;

        const mainHtml = `<div class="${ mainWrapper }"></div>`; /* OPT-139255 */
        const headerTitle = 'Comprados juntos com frequencia';
        const headerHtml = `<div class="${ header }">${ headerTitle }</div>`;

        self.changeRecommenderPrices();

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

        Insider.dom(recommenderPrice).accessNodes((node) => {
            const recommenderProductPrice = Insider.dom(node).text().replace(/(\d+(\.\d{1,2})?)\s*CLF/, '$ $1'); /* OPT-139263 */

            const cleanedString = recommenderProductPrice.replace(',', '.');
            const parsedPrice = cleanedString.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

            Insider.dom(node).text(parsedPrice);
        });

        setTimeout(() => {
            self.addToCartButtonToRecommender();
            !isMobile && self.setBundleSizes();
        }, 500);
    };

    self.changeRecommenderPrices = () => {
        Insider.dom(selectors.recommenderPrice).accessNodes((node) => {
            let text = Insider.dom(node).text();

            text = text.replace('CLF', ''); /* OPT-139263 */
            text = `$ ${ text.trim() }`; /* OPT-139263 */
            Insider.dom(node).text(text);
        });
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
                      <p class="${ miniProductPrice }">${ productPrice }</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class=${ totalPriceHeader }>
                <div class="${ totalPriceDescription }">${ summaryConfig.total }</div>
                <div class="${ totalPriceWrapper }">
                    <span>${ productPrice }</span>
                </div>
                <button type="button" class="${ addToCartButton }">${ summaryConfig.addToCart }</button>
            </div>
        </div>`;

        Insider.dom(`${ recommender }:first`).after(summaryHtml);

        !isMobile && Insider.dom(recommenderBody).css('width', 440);

        setTimeout(() => {
            !isMobile && self.setBundleSizes();
        }, 500);
    };

    self.setEvents = () => {
        const { buttonArea, selectedButtonArea, addToCartButton } = selectors;
        const { buttonArea: defaultButtonArea, selectedButtonArea: selectedButton } = classes;

        Insider.eventManager.once(`resize.a3ction:element:${ variationId }`, window, Insider.fns.debounce(() => {
            self.setBundleSizes();
        }, 250));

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

    self.setBundleSizes = () => {
        const { recommenderItem, productWrapper, arrowWrapper,
            imageWrapper, summaryWrapper, recommenderBody } = selectors;
        const recommenderHeight = Insider.dom(recommenderItem).height();

        if (!isMobile) {
            Insider.dom(productWrapper).css({
                width: Insider.dom(recommenderItem).width(),
                height: recommenderHeight + 5
            });

            Insider.dom(arrowWrapper).css('height', recommenderHeight);

            Insider.dom(`${ imageWrapper } img`)
                .css('height', Insider.dom(`${ recommenderItem } img`).height());

            Insider.dom(summaryWrapper).css('height', recommenderHeight);
        } else {
            Insider.dom(recommenderBody).css('width', Insider.dom(productWrapper).width());
        }

    };

    self.addToCartButtonToRecommender = () => {
        const { recommenderHideElement } = selectors;
        const { buttonArea } = classes;

        const recommenderAddToCartHtml = `
            <div style="border-radius: 45px !important;" class="${ buttonArea }">adicionar</div>`;

        Insider.dom(recommenderHideElement).before(recommenderAddToCartHtml);
    };

    self.addProductToSummaryBundle = (target) => {
        const { miniProductWrapper, miniProductImage, image, miniDescriptionWrapper,
            miniDescription, miniProductPriceWrapper, miniProductPrice } = classes;

        const { recommenderBox, recommenderImage, recommenderText, recommenderPrice,
            recommenderAddToCart, recommenderProductId, wrapper, summaryMiniProduct } = selectors;

        const productId = Insider.dom(target).next().find(recommenderAddToCart).attr(recommenderProductId) ||
            (Insider.dom(target).closest(wrapper).exists()
                ? getCurrentProduct.id : '');

        let config = {};

        if (productId === getCurrentProduct.id) {
            config = {
                img: getCurrentProduct.img,
                desc: decodeURIComponent(getCurrentProduct.name),
                price: productPrice
            };
        } else {
            config = {
                img: Insider.dom(target).closest(recommenderBox).find(recommenderImage).attr('src'),
                desc: Insider.dom(target).closest(recommenderBox).find(recommenderText).text(),
                price: Insider.dom(target).closest(recommenderBox).find(recommenderPrice).text()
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

        Insider.dom(`${ totalPriceWrapper } span`).text(`$ ${ formatPrice(result) }`); /* OPT-139263 */

        result = 0;
    };

    self.init();
})({});

true;
/* OPT-130713 END */