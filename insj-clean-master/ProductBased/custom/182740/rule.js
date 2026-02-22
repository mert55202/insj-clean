/* OPT-174535 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 1598 : 1599; /* OPT-182740 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    /* OPT-182740 START */
    const bannedSkuIds = ['58646', '2691', '4555', '4556', '4557', '4558', '4559',
        '5106', '43147', '47049', '53755', '58036', '53756', '58037', '59123',
        '61044', '64679', '65904', '194302', '194496', '194574', '194366',
        '194499', '194372', '194781', '194717', '194579', '194649', '179408',
        '179410', '179409', '179411', '187363', '187376', '187369', '187342',
        '187389', '187357', '68456', '75256', '75257', '73681', '73683',
        '194434', '194509', '194520', '193343', '193344', '193346', '194441',
        '194384', '194663', '194522', '194523', '194442', '194443', '194733',
        '194316', '194734', '194664', '194593', '77997', '84108', '84109',
        '89478', '101746', '194318', '194594', '194386', '194447', '194448',
        '194526', '116609', '194449', '194450', '194451', '133974', '170760',
        '180989', '180991', '180987', '193045', '193049', '193048', '180988',
        '180931', '193047', '193044', '180990', '180992', '193050', '193051',
        '189595'];
    /* OPT-182740 END */
    const isOnCategoryPage = Insider.systemRules.call('isOnCategoryPage');
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');
    const isOnMainPage = Insider.systemRules.call('isOnMainPage');
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        priceText: `ins-price-text-${ variationId }`,
        saveBadge: `ins-save-badge-${ variationId }`,
        discountPriceText: `ins-discount-price-${ variationId }`,
        marginforMobile: `ins-margin-for-mobile-${ variationId }`,
        paddingforDesktop: `ins-padding-for-desktop-${ variationId }`,
        cardHeight: `ins-card-height-${ variationId }`,
        cardHeightForMS: `ins-card-height-for-most-seller-${ variationId }`,
        marginBottom50: `ins-margin-bottom-50-${ variationId }`,
        marginBottom60: `ins-margin-bottom-60-${ variationId }`,
        minHeight500: `ins-min-height-500-${ variationId }`,
        bottom80: `ins-bottom-80-${ variationId }`,
        /* OPT-182740 START */
        priceColor: `ins-price-color-${ variationId }`,
        secondDiscountPriceText: `ins-second-discount-price-${ variationId }`,
        /* OPT-182740 END */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        productFooter: '.product__footer',
        productImages: '.product__images',
        innerCard: '.product.js-pr-product',
        cardFooter: '.product_content_fav_mobile',
        productContianer: '.product-full, .js-product-brief, .js-product_teaser',
        addToCartButton: '.product-brief-cta:visible, .product__add-to-bag:visible, .js-product-add-to-bag:visible, <body> > .js-product-add-to-bag, .js-add-to-bag-button',
        price: '.product-price-v1:eq(0), .product__price--standard:eq(0), .js-product-original-price',
        productId: 'data-sku-base-id',
        productData: 'data-product',
        productPageAppendLocation: '.product-full__price-details',
        categoryPageAppendLocation: '.product__price:last, .product-price-v1',
        categoryPageRujGunuAppendLocation: '.product-brief__price-details',
        categoryPageMobileAppendLocation: '.product_header_details, .product-price-v1',
        mainPageAppendLocation: '.js-product-prices-clickable-wrapper, .product_header_details, .product-price-v1',
        mainPageMobileAppendLocation: '.js-product-prices-clickable-wrapper, .product-brief__price-details',
        mainPageRecommendar: '.slick-track',
        mainPageRecommendarArrow: '.js-slider-arrow-wrapper'
    });

    self.getAppendConfig = () => {
        const { productPageAppendLocation, categoryPageAppendLocation, categoryPageRujGunuAppendLocation,
            categoryPageMobileAppendLocation, mainPageAppendLocation, mainPageMobileAppendLocation } = selectors;

        const isLandScapeView = window.innerWidth > window.innerHeight;
        let appendObject = {};

        if (isOnProductPage) {
            appendObject = { appendLocation: productPageAppendLocation, appendFunction: 'append' };
        } else if (isOnCategoryPage) {
            if (Insider.fns.hasParameter('ruj-gunu-indirim')) {
                appendObject = { appendLocation: categoryPageRujGunuAppendLocation, appendFunction: 'after' };
            } else if (!isDesktop && !isLandScapeView) {
                appendObject = { appendLocation: categoryPageMobileAppendLocation, appendFunction: 'after' };
            }

            appendObject = { appendLocation: categoryPageAppendLocation, appendFunction: 'after' };
        } else if (isOnMainPage) {
            if (!isDesktop && !isLandScapeView) {
                appendObject = { appendLocation: mainPageMobileAppendLocation, appendFunction: 'after' };
            }

            appendObject = { appendLocation: mainPageAppendLocation, appendFunction: 'after' };
        }

        return appendObject;
    };

    const config = {
        appendConfig: self.getAppendConfig(),
        currency: 'TL',
        discountRatio: 0.21,
        campaignHeader: 'SEPETTE %21 İNDİRİM',
        saveText: 'Kazancınız:',
        /* OPT-182740 START */
        firstDiscountText: '2 Ürün Alışverişlerinde Sepette %15 İndirim:',
        secondDiscountText: '3 ve Üzeri Ürün Alışverişlerinde Sepette %25 İndirim:',
        firstDiscountRate: 15,
        secondDiscountRate: 25,
        /* OPT-182740 END */
    };

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.setEvent();
            }

            self.checkProducts();
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;
        const { goal, priceText, saveBadge, discountPriceText, marginforMobile, paddingforDesktop, cardHeight,
            cardHeightForMS, marginBottom50, marginBottom60, minHeight500, bottom80 } = classes;

        Insider.dom(`${ style }, ${ wrapper }`).remove();

        const apliedClasses = [
            goal, priceText, saveBadge, discountPriceText, marginforMobile, paddingforDesktop, cardHeight,
            cardHeightForMS, marginBottom50, marginBottom60, minHeight500, bottom80
        ];

        apliedClasses.forEach((className) => {
            Insider.dom(`.${ className }`).removeClass(className);
        });
    };

    self.buildCSS = () => {
        const { wrapper, priceText, discountPriceText, saveBadge, marginforMobile, paddingforDesktop, cardHeight,
            cardHeightForMS, marginBottom50, marginBottom60, minHeight500, bottom80, secondDiscountPriceText,
            priceColor } = selectors;

        const customStyle =
        `${ wrapper } {
            font-family: roboto-condensed-regular,Helvetica,Arial,sans-serif !important;
        }
        ${ priceText } {
            display: flex;
            text-transform: uppercase;
            justify-content: flex-start;
            align-items: center;
            font-size: 12px !important;
            color: #89a7bf !important;
            margin-left: 0px;
            width: 150px !important;
            border-color: #89a7bf !important;
            font-weight: bold !important;            
        }
        ${ discountPriceText },
        ${ secondDiscountPriceText } {
            font-size: 8px;
            color: #cd3338;
            display: inline-block !important;
            background-color: #cbcecc;
            margin-bottom: 5px !important;
            padding: 5px;
            width: 100%;
        }
        ${ priceColor } {
            color: #000000 !important;
        }
        ${ saveBadge } {
            background-color: #89a7bf !important;
            color: #FFFFFF !important;
            display: inline-block !important;
            font-weight: bold !important;
            text-transform: none !important;
            padding: 2px 5px !important;
            margin-bottom: 7px !important;
        }
        ${ marginforMobile } {
            margin-top: 15px !important;
            margin-bottom: 15px !important;
        }
        ${ paddingforDesktop } {
            padding-top: 0px !important;
        }
        ${ cardHeight } {
            max-height: 750px !important;
            height: auto !important;
        }
        ${ cardHeightForMS } {
            max-height: unset !important;
            height: auto !important;
        }
        ${ marginBottom50 } {
            margin-bottom: -50px !important;
        }
        ${ marginBottom60 } {
            margin-bottom: 60px !important;
        }
        ${ minHeight500 } {
            min-height: 500px !important;
        }
        ${ bottom80 } {
            bottom: 80px !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.setEvent = () => {
        const { mainPageRecommendarArrow, mainPageRecommendar } = selectors;

        Insider.eventManager.once(`pointerup.slick:track:recommender:${ variationId }`,
            `${ mainPageRecommendarArrow }, ${ mainPageRecommendar }`, Insider.fns.throttle((event) => {
                if (event.isTrusted) {
                    self.checkProducts();
                }
            }, 1000));
    };

    self.checkProducts = () => {
        const { productContianer, addToCartButton } = selectors;
        let isFoundProduct = false;

        Insider.fns.onElementLoaded(productContianer, ($products) => {
            $products.accessNodes((productNode) => {
                const $productNode = Insider.dom(productNode);
                const $addToCartButton = $productNode.find(addToCartButton);

                const isExcludeSku = Insider.fns.has(bannedSkuIds, self.getProductId($productNode));

                if ((!isOnProductPage || $addToCartButton.exists()) && !isExcludeSku) {
                    isFoundProduct = true;

                    if (!Insider.campaign.isControlGroup(variationId)) {
                        self.buildHTML($productNode, $addToCartButton);
                    }

                }

                if (isOnCategoryPage && !Insider.campaign.isControlGroup(variationId)) {
                    self.addClasses($productNode);
                }
            });

            if (isFoundProduct) {
                Insider.campaign.custom.show(variationId);
            }
        }).listen();
    };

    self.buildHTML = ($productNode, $addToCartButton) => {
        const { goal } = classes;
        const { appendConfig: { appendLocation, appendFunction }} = config;
        const { wrapper } = selectors;

        const price = self.getPrice($productNode);
        const badgeHtml = self.buildBadgeHtml(price);

        if (!($productNode.find(wrapper).exists() || $productNode.siblings(wrapper).exists())) {
            $productNode.find(appendLocation)[appendFunction](badgeHtml);
            $addToCartButton.addClass(goal);
        }
    };

    self.getPrice = ($productNode) => $productNode.find(selectors.price).text().trim();

    self.buildBadgeHtml = (price) => {
        /* OPT-182740 START */
        const { wrapper, secondDiscountPriceText, discountPriceText, goal, priceColor } = classes;
        const { firstDiscountText, secondDiscountText, firstDiscountRate, secondDiscountRate } = config;

        const firstDiscount = self.calculateDiscountValue(price, firstDiscountRate);
        const secondDiscount = self.calculateDiscountValue(price, secondDiscountRate);

        const html =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ discountPriceText }">${ firstDiscountText }
                <span class="${ priceColor }">${ firstDiscount.discountedPrice }</span>
            </div>
            <div class="${ secondDiscountPriceText }">${ secondDiscountText }
                <span class="${ priceColor }">${ secondDiscount.discountedPrice }</span>
            </div>
        </div>`;
        /* OPT-182740 END */

        return html;
    };

    self.calculateDiscountValue = (price, rate) => {/* OPT-182740 */
        const { currency } = config;

        if (Insider.fns.has(price, ' - ')) {
            /* OPT-182740 START */
            return isOnCategoryPage ? self.setRangeDiscount(price, currency, rate) :
                self.setSingleDiscount(price, currency, rate);
        }

        return self.setSingleDiscount(price, currency, rate);
        /* OPT-182740 END */
    };

    self.setRangeDiscount = (priceRange, currency, rate) => { /* OPT-182740 */
        const originalPrices = priceRange.split(' - ').map((price) => Number(price.replace(` ${ currency }`, '')));
        const discountedPrices = originalPrices.map((originalPrice) => self.setDiscount(originalPrice, rate)); /* OPT-182740 */
        const saveAmounts = originalPrices
            .map((originalPrice, index) => (originalPrice - discountedPrices[index]).toFixed(2));

        return {
            discountedPrice: `${ discountedPrices.join(' - ') } ${ currency }`,
            savePrice: `${ saveAmounts.join(' - ') } ${ currency }`
        };
    };

    self.setDiscount = (value, rate) => `${ (value - value * rate / 100).toFixed(2) }`; /* OPT-182740 */

    self.setSingleDiscount = (price, currency, rate) => { /* OPT-182740 */
        const originalPrice = Number(price.replace(` ${ currency }`, ''));
        const discountedPrice = self.setDiscount(originalPrice, rate); /* OPT-182740 */
        const saveAmount = (originalPrice - discountedPrice).toFixed(2);

        return { discountedPrice: `${ discountedPrice } ${ currency }`, savePrice: `${ saveAmount } ${ currency }` };
    };

    self.getProductId = ($productNode) => {
        const { productId: productIdSelector, productData } = selectors;

        const productId = $productNode.attr(productIdSelector)
            ?? Insider.fns.parse($productNode.attr(productData))?.sku?.slice(3) ?? 0;

        return productId;
    };

    self.addClasses = ($productNode) => {
        const { marginforMobile, paddingforDesktop, cardHeight, cardHeightForMS, marginBottom50, marginBottom60,
            minHeight500, bottom80 } = classes;
        const { productImages, innerCard, cardFooter, productFooter } = selectors;

        const $productNodeParent = $productNode.parent();

        $productNodeParent.addClass(marginforMobile);

        if (isDesktop) {
            $productNode.find(productFooter).addClass(paddingforDesktop);
            $productNodeParent.addClass(cardHeight);

            if (Insider.fns.hasParameter('/cok-satanlar')) {
                $productNodeParent.addClass(cardHeightForMS);
            }

            if (Insider.fns.hasParameter('/products/')) {
                $productNode.find(productImages).addClass(bottom80);
                $productNode.closest(innerCard).addClass(minHeight500);
                $productNodeParent.addClass(marginBottom60);
                Insider.dom(cardFooter).addClass(marginBottom50);
            }
        }
    };

    self.init();
})({});
/* OPT-174535 END */