/* OPT-140702 START */
(function (self) {
    'use strict';

    var discountRate = 0.20;
    var isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1037 : 1036; /* OPT-153174 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isOnCategoryPage = Insider.systemRules.call('isOnCategoryPage');
    var isOnProductPage = Insider.systemRules.call('isOnProductPage');
    var eventType = isMobile ? 'touchend' : 'click';
    var isCampaignShown = false;

    let productList = []; /* OPT-153174 */
    /* OPT-148114 START */
    const excludeProducts = new Set([
        /* OPT-153174 START */
        '6295', '6299', '69818', '6899', '169790', '150376', '150375', '162388', '162409', '162485', '162486', '162489',
        '162495', '162496', '162498', '162467', '150370', '150371', '170790', '170791', '170792', '170793', '170795',
        '170782', '170783', '170784', '170785', '170787', '155134', '170798', '170799', '170800', '170801', '170802',
        '154855', '179551', '179552', '179827', '90061', '90062', '91947', '106305', '95199', '110584', '110866',
        '110867', '110868', '110869', '106948', '114791', '111048', '111049', '111050', '111051', '113331', '111053',
        '111054', '113333', '111057', '111055', '111052', '105433', '105440', '105446', '105430', '105447', '111085',
        '111083', '114792', '121014', '110461', '110463', '114412', '114414', '114415', '114416', '118244', '110496',
        '119060', '116291', '115714', '155658', '116289', '116292', '116290', '126748', '126749', '126751', '126757',
        '126759', '126760', '126766', '118650', '118936', '122788', '121706', '136265', '136266', '129743', '134112',
        '134115', '134116', '134117', '149096', '139842', '139843', '139845', '149097', '123617', '123618', '123619',
        '125322', '148957', '130450', '155329', '141218', '141219', '139838', '144919', '140001', '142114', '142115',
        '155387', '155388', '145169', '145170', '145171', '145172', '145175', '145176', '145178', '62091', '62951',
        '65391', '66727', '66467', '66466', '66468', '66141', '66144', '66145', '69400', '69427', '69428', '72851',
        '79304', '84040', '84042', '89694', '85265', '88852', '98572', '83478', '98571', '145424', '124783', '126115',
        '155407', '132271', '126116', '124784', '155408', '86859', '20719', '51863', '41261', '52425', '52424', '52426',
        '59002', '59001', '59003'
        /* OPT-153174 END */
    ]);
    /* OPT-148114 END */

    var classes = {
        style: 'ins-custom-style-' + variationId,
        oldPDPPrice: 'ins-old-price-' + variationId,
        newPDPPrice: 'ins-new-price-' + variationId,
        oldCategoryPrice: 'ins-old-cat-price-' + variationId,
        newCategoryPrice: 'ins-new-cat-price-' + variationId,
        priceText: 'ins-cat-price-text-' + variationId,
        /* OPT-153174 START */
        goal : `sp-custom-${ variationId }-1`, 
        customPrice: `ins-custom-price-${ variationId }`,
        partnerPriceClassMobil: 'spp-product__price-size js-product-price-size js-price-for-installment',
        partnerBoldPriceMobil: 'product__price--bold',
        partnerProductFullPrice: 'product-full__price-size',
        partnerProductPriceText: 'product-full__price-text',
        partnerproductFullPriceold: 'product-full__price js-product-full__price'
        /* OPT-153174 END */
    };

    var selectors = Insider.fns.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        normalPrice: '.elc-price-formatted-wrapper',
        rangedPrice: '[data-test-id="product_price_range"]',
        discountPrice: '.ins-discount-price-' + variationId,
        pdpPriceContainer: '.elc-price-formatted-wrapper:eq(0)',
        oldPDPPriceContainer: '.elc-product-original-price:eq(0)',
        productCount: '.js-item-quantity-spinner-selector',
        /* OPT-153174 START*/
        oldProductPagePriceContainer: '.product-full__price-size',
        mobileProductPriceContainer: '.js-price-for-installment',
        nonSaleProductPrice: '.product__price--non-sale',
        productFullPrice: '.product-full__price',
        productPriceBold: '.product__price--bold',
        priceSelectDekstop: '.product-full__price-size-select-selectBox-dropdown-menu li',
        priceSelectBoxLabel: '.product-full__price-size-select-container .selectBox-label',
        mobilePriceSelectBax: '.spp-product__price-size-select.selectBox.js-selectBox-label',
        mobileAppendLocation: '.spp-product__detail-link',
        desktopAppendLocation: '.product-full__description-section:first',
        /* OPT-153174 END */
        /* OPT-148114 START */
        productSku: '.sd-product-spp.spp__container.spp-content.js-spp-content',
        productDiscountedPrice: 'p.sc-plVZC.dEsMbM.elc-price-formatted.elc-product-price.js-product-price',
        categoryDiscountedPrice: 'h4.sc-psdaw.dIqfKa.elc-price-formatted.elc-product-original-price.js-product-original-price',
        alreadyFormatted: '.elc-price-formatted.elc-product-price.js-product-price',
        filterElement: 'label.sc-pYbQl.dqXhNs.elc-product-grid--filter-option.js-product-grid--filter-option.elc-filter-option',
        checkBox: '.sc-ptBBy.sc-qPzgd.bFOLDP.elc-empty-box-icon.elc-checkbox-icon.js-checkbox-icon.elc-icon.js-icon',
        mobileOptions: 'select.sc-qYtkq.czxlAM',
        deleteFilter: '[aria-label="Alles verwijderen"]',
        filterOptions: '.sc-pJurq.sc-pRTZB.cQNfl.sc-qXFrf.fBislN button',
        desktopOptions: 'ul#downshift-0-menu li',
        /* OPT-148114 END */
        productPageSKU: isMobile ? '.slick-current img:first' 
            : '[data-component="product-full"] .elc-product-images-wrapper.js-product-images-wrapper img', /* ZEN-137656 */
    });

    self.init = function () {
        if (variationId && isOnCategoryPage || isOnProductPage) {
            self.reset();
            /* OPT-148114 START */
            setTimeout(() => {
                self.checkSkuProducts();
            }, 1000);
            /* OPT-148114 END */

            if (!isControlGroup) {
                self.buildCategoryCss();
                self.setEvents();
            }

            self.listenProductCount();
        }
    };

    self.reset = function () {
        Insider.dom('.' + classes.style + ' , .' + classes.newCategoryPrice + ' , .' + classes.newPDPPrice).remove();
        Insider.dom(selectors.style).remove();
        Insider.dom(selectors.customPrice).remove();
    };

    self.checkSkuProducts = function () {
        if (isOnCategoryPage) {
            Insider.fns.onElementLoaded('.js-product-images-wrapper', function () {
                self.listenCategoryPage();
            }).listen();
        } else if (isOnProductPage) {
            /* OPT-153174 START */
            const { priceSelectBoxLabel, mobilePriceSelectBax } = selectors;

            Insider.fns.onElementLoaded(isMobile ? mobilePriceSelectBax : priceSelectBoxLabel, () => {
                const skuId = Insider.systemRules.call('getCurrentProduct').id;

                if (!excludeProducts.has(skuId)) { /* ZEN-137656 */
                    if (!isControlGroup) {
                        if (isMobile) {
                            const selectedPrice = Insider.dom(mobilePriceSelectBax).val();
                            const selectData = selectedPrice.split('ml');

                            self.buildCustomPrice(selectData[0], selectData[1]);
                        } else {
                            const selectedPrice = Insider.dom(priceSelectBoxLabel).html();
                            const regularExpression = /(\d+ ml)&nbsp;&nbsp;\s*(CHF \d+\.\d+)/;
                            const productData = selectedPrice.match(regularExpression);

                            self.buildCustomPrice(productData[1], productData[2]);
                        }
                    }
                }
            }).listen();
            /* OPT-153174 END */
            Insider.fns.onElementLoaded(isMobile ? selectors.mobileProductPriceContainer :
                selectors.oldProductPagePriceContainer, () => {
                const skuId = Insider.systemRules.call('getCurrentProduct').id;

                if (!excludeProducts.has(skuId)) { /* ZEN-137656 */
                    if (!isControlGroup) {
                        const singlePrice = Insider.dom(isMobile ? selectors.mobileProductPriceContainer :
                            selectors.oldProductPagePriceContainer).text();
                        const regularExpression = /CHF (\d+\.\d+)/;
                        const isPriceMatched = singlePrice.match(regularExpression);

                        if (isPriceMatched) {
                            const singleDiscountPrice = self.calculateDiscount(isPriceMatched[0]);

                            self.buildProductHtml(singleDiscountPrice);
                            self.buildProductCss();
                        }
                    }

                    if (!isCampaignShown) {
                        Insider.campaign.custom.show(variationId);

                        isCampaignShown = true;
                    }
                }
            }).listen();
        }
    };

    self.listenCategoryPage = () => {
        Insider.eventManager.off(`scroll.category:page:${ variationId }`, window);
        Insider.eventManager.once(`scroll.category:page:${ variationId }`, window, () => {
            Insider.fns.onElementLoaded('.js-product-brief[data-sku-base-id]', () => {
                Insider.dom('.js-product-brief[data-sku-base-id]').accessNodes(function (product) {
                    var productSkuId = product.getAttribute('data-sku-base-id') || '';
                    const productId = ((Insider.dom(product).find('.js-product-images-wrapper img').attr('src') || '')
                    .split('sku_')[1] || '').split('_')[0] || ''; /* OPT-148122 */

                    if (!excludeProducts.has(productId) && !productList.includes(productId) && productId !== '') { /* ZEN-137656 */
                        if (!isControlGroup) {
                            var $priceContainer = Insider.dom('[data-sku-base-id*=' + productSkuId + ']');

                            productList.push(productId);

                            Insider.fns.onElementLoaded('.elc-product-original-price', function () {
                                var $singlePrice = $priceContainer.find(selectors.normalPrice);
                                var $singleOldPriceContainer = $singlePrice.find('.elc-product-original-price');
                                var $rangedPrice = $priceContainer.find(selectors.rangedPrice);
                                var $rangeOldPriceContainer = $rangedPrice.find('.elc-product-price-range');
                                /* OPT-140699 START */
                                const $formattedPrice = $priceContainer.find(selectors.alreadyFormatted);

                                if ($rangedPrice.exists()) {
                                    const rangedDiscountPrice = self.calculateRangedDiscount($rangedPrice);

                                    self.buildCategoryHtml(rangedDiscountPrice, $rangeOldPriceContainer, $rangedPrice);
                                } else if ($singlePrice.exists() && !$formattedPrice.exists()) {
                                    const singlePriceText = Insider.dom($singlePrice.getNode(0)).text();

                                    if (!singlePriceText.includes('/')) {
                                        const singleDiscountPrice = self.calculateDiscount(singlePriceText);

                                        self.buildCategoryHtml(singleDiscountPrice, $singleOldPriceContainer,
                                            Insider.dom($singlePrice.getNode(0)));
                                    }
                                }
                                /* OPT-140699 END */
                            }).listen();
                        }
                    }
                });
            }).listen();

            if (!isCampaignShown) {
                Insider.campaign.custom.show(variationId);

                isCampaignShown = true;
            }
        });
    };

    self.calculateRangedDiscount = function ($item) {
        var price = $item.text();
        var firstPrice = price.split('-')[0];
        var lastPrice = price.split('-')[1];

        return self.calculateDiscount(firstPrice) + ' - ' + self.calculateDiscount(lastPrice);
    };

    self.calculateDiscount = function ($price) {
        var productPrice = $price.replace(Insider.systemRules.call('getCurrency'), '').replace(',', '.');
        return (`${ Insider.systemRules.call('getCurrency') }  ${ (productPrice - Number(productPrice * discountRate))
            .toFixed(2).replace('.', '.') }`);
    };

    self.buildCategoryHtml = function (price, $oldPriceContainer, $priceContainer) {
        const { newCategoryPrice, priceText, goal } = classes;

        const newPriceHtml =
        /* OPT-153174 START */
        `<div class="${ newCategoryPrice } ${ goal }">
            <h4 class="${ priceText }">${ price }</h4>
        </div>`;
        /* OPT-153174  END */

        Insider.fns.onElementLoaded(selectors.normalPrice, function () {
            $oldPriceContainer.addClass(classes.oldCategoryPrice);
            $priceContainer.append(newPriceHtml);
        }).listen();
    };

    self.buildCategoryCss = function () {
        const customStyle = `
            ${ selectors.oldCategoryPrice } {
                text-decoration: line-through #000000 !important;
                -webkit-text-decoration: line-through #000000 !important;
            }
            ${ selectors.priceText } {
                color: #ff0000;
                font-size: 15px;
                font-family: AkzidenzGrotesk;
                font-weight: bold; /* OPT-153174 */
            }
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildProductHtml = function (price) {
        /* OPT-153174 START */
        const { mobileProductPriceContainer, productPagePriceContainer, oldProductPagePriceContainer,
            productPriceBold, productFullPrice } = selectors;
        const { newPDPPrice, goal, oldPDPPrice } = classes;
        const newPriceHtml =
        `<div class="${ goal }">
            <h4 class="${ newPDPPrice }">${ price }</h4>
        </div>`;

        if (isMobile) {
            Insider.fns.onElementLoaded(mobileProductPriceContainer, () => {
                if (Insider.dom(productPagePriceContainer).exists()) {
                    Insider.dom(productPagePriceContainer).addClass(oldPDPPrice);
                    Insider.dom(mobileProductPriceContainer).append(newPriceHtml);
                } else {
                    Insider.dom(productPriceBold).addClass(oldPDPPrice);
                    Insider.dom(mobileProductPriceContainer).append(newPriceHtml);
                }
            }).listen();
        } else {
            Insider.fns.onElementLoaded(oldProductPagePriceContainer, () => {
                Insider.dom(`${ productPagePriceContainer }, ${ productPriceBold }, ${ productFullPrice } `)
                    .addClass(oldPDPPrice);
                Insider.dom(oldProductPagePriceContainer).append(newPriceHtml);
            }).listen();
        }
        /* OPT-153174 END */
    };

    self.buildProductCss = function () {
        var customStyle =
        selectors.oldPDPPrice + ' {' +
            'font-size: 16px !important;' +
            'color: grey !important;' +
            'text-decoration: line-through #000000 !important;' +
            '-webkit-text-decoration: line-through #000000 !important;'+
        '}' +
        selectors.newPDPPrice + ' {' +
            'font-size: 20px !important;' +
            'font-family: AkzidenzGrotesk !important;' +
            'text-decoration: none !important;' +
            'color: #ff0000;';
        '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildProductCssSelect = function () {
        var customStyle =
        selectors.oldPDPPrice + ' {' +
            'font-size: 16px !important;' +
            'color: grey !important;' +
            'text-decoration: line-through #000000 !important;' +
            '-webkit-text-decoration: line-through #000000 !important;'+
        '}' +
        selectors.newPDPPrice + ' {' +
            'font-size: 17px !important;' +
            'font-family: AkzidenzGrotesk !important;' +
            'text-decoration: none !important;' +
            'color: #ff0000;';
        '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    /* OPT-153174 START */
    self.buildCustomPrice = (ml, price) => {
        const { customPrice, partnerPriceClassMobil, partnerBoldPriceMobil, partnerProductPriceText,
            partnerProductFullPrice, partnerproductFullPriceold } = classes;
        const { mobileAppendLocation, desktopAppendLocation } = selectors;
        let clonePartnerPriceElement = '';

        if (isMobile) {
            clonePartnerPriceElement =
            `<div class="${ partnerPriceClassMobil } ${ customPrice }">
                ${ ml }ml&nbsp; &nbsp;<span class="${ partnerBoldPriceMobil }">${ price }</span>
            </div>`;
        } else {
            clonePartnerPriceElement =
            `<div class="${ partnerProductFullPrice } ${ customPrice }">
                <div class="${ partnerProductPriceText }">
                ${ ml }&nbsp;&nbsp; <span class="${ partnerproductFullPriceold }">${ price }</span>
                </div>
            </div>`;
        }
        Insider.dom( isMobile ? mobileAppendLocation : desktopAppendLocation).after(clonePartnerPriceElement);

    };
    /* OPT-153174 END */

    self.setEvents = function () {
        const { filterElement, mobileOptions, deleteFilter, filterOptions, desktopOptions, checkBox,
            priceSelect } = selectors; /* OPT-140699 */

        (Insider.__external.ajaxListener || Insider.fns.noop)(function (url, response, method) {
            if (isOnCategoryPage && method === 'POST' && url.indexOf('/rpc/jsonrpc.tmpl?dbgmethod=prodcat') > -1) {
                self.init();
            }
        });

        /* OPT-140697 START */
        Insider.eventManager.once(`pointerup.delete:filter:${ variationId }`,
            `${ desktopOptions }, ${ filterOptions }, ${ deleteFilter }, ${ checkBox }`, (event) => {
                productList = [];
                if (event.isPrimary) {
                    setTimeout(() => {
                        
                        self.init();
                    }, 150);
                }
            });

        Insider.eventManager.once(`${ eventType }.filter:${ variationId }`, filterElement, () => {
            setTimeout(() => {
                self.init();
            }, 250);
        });

        Insider.eventManager.once(`change.open:options:${ variationId }`, mobileOptions, () => {
            setTimeout(() => {
                self.init();
            }, 250);
        });
        /* OPT-140697 END */

        if (isOnProductPage) {
            Insider.eventManager.once(eventType + '.size:' + variationId, '.swatches--single', function () {
                setTimeout(function () {
                    productList = [];
                    self.init();
                }, 150);
            });
        }

        Insider.eventManager.once(eventType + '.options:' + variationId, '.elc-dropdown-option', function () {
            setTimeout(function () {
                self.init();
            }, 150);
        });

        Insider.eventManager.once('orientationchange.resize:' + variationId, window, function () {
            setTimeout(function () {
                productList = [];
                self.init();
            }, 150);
        });

        Insider.eventManager.once(`click.change:price:${ variationId }`, priceSelect, () => {
            setTimeout(function () {
                productList = [];
                self.init();
            }, 150);
        });
    };

    self.listenProductCount = function () {
        var originalPrice = Insider.dom(selectors.pdpPriceContainer).text().trim();

        Insider.eventManager.once(eventType + '.add:' + variationId, '.elc-spinner-selector-button', function () {
            setTimeout(function () {
                if (Insider.dom(selectors.pdpPriceContainer).text() !== originalPrice &&
                    !Insider.dom(selectors.newPDPPrice).exists()) {
                    originalPrice = Insider.dom(selectors.productPrice).text();

                    self.init();
                }
            }, 500);
        });
    };

    self.init();
})({});

false;
/* OPT-140702 END */