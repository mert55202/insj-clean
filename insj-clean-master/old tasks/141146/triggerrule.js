/* OPT-142274 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1547 : 1546;
    const isOnCategoryPage = Insider.systemRules.call('isOnCategoryPage');
    const currentProduct = Insider.systemRules.call('getCurrentProduct');
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const leftPosition = isMobile ? '0px;' : '25px;';

    const classes = {
        style: `ins-style-${ variationId }`,
        wrapper: `ins-wrapper-${ variationId }`,
        discountPrice: `ins-discount-text-${ variationId }`,
        newPrice: `ins-cart-discount-${ variationId }`,
        priceFlex: `ins-price-text-${ variationId }`,
        discountPercent: `ins-discount-Percent-${ variationId }`,
        campaign: `ins-campaign-${ variationId }`,
        inCartSpan: `ins-incart-span-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`
    };

    const config = {
        currency: 'LEİ',
        percent25: '25%',
        percent30: '30%',
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        categoryProductCheck: '.productbox',
        price: '.product-price, .product-new-price',
        priceAppend: '.product-price-content',
        discountPercentage: '.discount-percentage',
        productDetailedPrice: '.product-detail-price'
    });

    self.init = () => {
        if (variationId) {
            if (!isControlGroup) {
                self.reset();
                self.buildCSS();
                self.listenXhrRequest();

                if (isOnCategoryPage) {
                    self.checkForCategoryPage();
                } else if (Insider.systemRules.call('isOnProductPage')) {
                    self.checkForProductPage();
                }
            }

            return true;
        }

        return false;
    };

    self.reset = () => {
        const { wrapper, style } = selectors;

        Insider.dom(`${ wrapper },${ style }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, discountPrice, newPrice, priceFlex, discountPercent, inCartSpan } = selectors;

        const style =
        `${ wrapper } {
            background-color: #F4F5F7;
            color: #d7262d;
            font-weight: 550;
            font-size:${ isMobile ? '10px' : '14px' };
            margin-left:${ isOnCategoryPage ? leftPosition : '0px' };
            padding: 5px 5px 0px 5px;
            font-family: Montserrat-Regular;
            width: 125px;
            margin:${ isMobile ? '2x 2px' : '-5px 20px' };
            float: right;
            margin-bottom:10px;
        }
        ${ discountPrice } {
            margin-bottom: 0px;
            color: #AFBCD5;
            font-size:${ isMobile ? '10px' : '12px' };
            margin-right: 5px;
        }
        ${ newPrice } {
            margin-bottom: 0px;
            font-size: 16px;
            color: blue;
        }
        ${ priceFlex } {
            display:${ isMobile ? 'block' : 'flex' };
        }
        ${ discountPercent } {
            color: red;
            text-align: right;
        }
        ${ inCartSpan } {
            display: flex;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.listenXhrRequest = () => {
        Insider.utils.opt.ajaxListener((url, response, method) => {
            if (method === 'GET' && url.indexOf('pagenumber=') > -1) {
                self.init();
            }
        });
    };

    self.checkForProductPage = () => {
        const productPrice = currentProduct.price;
        const checkOriginalPrice =  productPrice.toString().split(',')[0].replace(/\D/g, '');
        let productDiscountPrice = 0;
        let configPercent = '';

        if (checkOriginalPrice % 100 === 99) {
            productDiscountPrice = parseFloat(((self.parsePrice(productPrice) * 70) / 100).toFixed(2));
            configPercent = config.percent30;
        } else if (checkOriginalPrice % 100 === 90 || checkOriginalPrice % 100 === 95) {
            productDiscountPrice = parseFloat(((self.parsePrice(productPrice) * 75) / 100).toFixed(2));
            configPercent = config.percent25;
        }

        const htmlText = self.buildHtml(productDiscountPrice, configPercent);
        let appendLocation = '';

        if (Insider.dom(selectors.discountPercentage).length > 0) {
            appendLocation = selectors.discountPercentage;
        } else {
            appendLocation = selectors.productDetailedPrice;
        }

        Insider.dom(appendLocation).after(htmlText);
    };

    self.parsePrice = (stringPrice) => {
        stringPrice = (stringPrice || '').toString();

        let price = stringPrice.replace(/[^0-9.,]/g, '');

        if (price.slice(-3).indexOf(',') !== -1) {
            price = parseFloat(stringPrice.replace(/[^0-9,]/g, '').replace(',', '.')) || 0;
        } else if (price.slice(-3).indexOf('.') !== -1) {
            price = parseFloat(stringPrice.replace(/[^0-9.]/g, '')) || 0;
        } else {
            price = parseFloat(stringPrice.replace(/[^0-9]/g, '')) || 0;
        }

        return price;
    };

    self.checkForCategoryPage = () => {
        const { price, priceAppend, categoryProductCheck } = selectors;

        Insider.dom(categoryProductCheck).accessNodes((element) => {
            const originalPrice = Insider.dom(element).find(price).text();
            const checkOriginalPrice =  originalPrice.split(',')[0].replace(/\D/g, '');
            let productDiscountPrice = 0;
            let configPercent = '';

            if (checkOriginalPrice % 100 === 99) {
                productDiscountPrice = parseFloat(((self.parsePrice(originalPrice) * 70) / 100).toFixed(2));
                configPercent = config.percent30;
            } else if (checkOriginalPrice % 100 === 90 || checkOriginalPrice % 100 === 95) {
                productDiscountPrice = parseFloat(((self.parsePrice(originalPrice) * 75) / 100).toFixed(2));
                configPercent = config.percent25;
            }

            if (productDiscountPrice > 0) {
                const htmlText = self.buildHtml(productDiscountPrice, configPercent);

                Insider.dom(element).find(priceAppend).addClass(classes.priceFlex);
                Insider.dom(element).find(priceAppend).append(htmlText);
            }
        });
    };

    self.buildHtml = (discountPrice, configPercent) => {
        const { wrapper, discountPrice: discountPriceClass, newPrice, discountPercent, goal, inCartSpan } = classes;

        return `<div class="${ wrapper } ${ goal }">
            <div class="${ inCartSpan }">
                <div><span class= "${ discountPriceClass }">In coş</span></div>
            <div><span class="${ discountPercent }">${ configPercent }</span></div></div>
            <p class="${ newPrice }">${ discountPrice } ${ config.currency }</p>
        </div>`;
    };

    return self.init();
})({});
/* OPT-142274 END */