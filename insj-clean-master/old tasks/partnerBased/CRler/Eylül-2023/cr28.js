/* OPT-137812 START */
((self) => {
    'use strict';

    const config = {
        imageSource: 'https://storage.googleapis.com/material_image_bucket/materials_image_approved/1020640_1_SMALL.jpg',
        brandName: 'Colgate',
        productName: ' Yüz Temizleme Yağı 400 ml ',
        originalPrice: '359,90',
        discountedPrice: '250,30',
        titleText: 'Sepetinize özel indirimli ürün fırsatı!',
        buttonText: 'HEMEN EKLE',
        productId: '53214',
    };

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 2653 : 2654;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);

    const classes = {
        bannerWrapper: `ins-discount-banner-wrapper-${ variationId }`,
        title: `ins-discount-banner-title-${ variationId }`,
        bannerContent: `ins-discount-banner-content-${ variationId }`,
        image: `ins-discount-banner-image-${ variationId }`,
        nameWrapper: `ins-discount-banner-name-wrapper-${ variationId }`,
        brand: `ins-discount-banner-brand-${ variationId }`,
        name: `ins-discount-banner-name-${ variationId }`,
        priceWrapper: `ins-discount-banner-price-wrapper-${ variationId }`,
        discountPriceWrapper: `ins-discount-banner-discount-price-${ variationId }`,
        discountPriceValue: `ins-discount-price-value-${ variationId }`,
        originalPriceWrapper: `ins-discount-banner-original-price-${ variationId }`,
        originalPriceValue: `ins-original-price-value-${ variationId }`,
        addToCartButton: `ins-discount-banner-cart-button-${ variationId }`,
        style: `ins-cart-discount-banner-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.init = () => {
        self.reset();

        if (!isControlGroup) {
            self.addCss();
            self.addHtml();
            self.addEvents();
        }
    };

    self.reset = () => {
        const { bannerWrapper, style } = selectors;

        Insider.dom(`${ bannerWrapper }, ${ style }`).remove();
    };

    self.addCss = () => {
        const { bannerWrapper, title, bannerContent, image, nameWrapper, brand, name, priceWrapper,
            discountPriceWrapper, discountPriceValue, originalPriceWrapper, originalPriceValue,
            addToCartButton } = selectors;

        const style =
            `${ bannerWrapper } {
                border: 2px solid #E81F76 !important;
                margin-top: 10px;                
            }
            ${ title } {
                background-color: #E81F76;
                color: white;
                padding: 11px 19px;
                font-weight: bold;
            }
            ${ bannerContent } {
                display: flex;
                padding-right: ${ isDesktop ? 'unset;' : '5px;' }
            }
            ${ image } {
                height: ${ isDesktop ? '120px;' : '90px;' }
                width: ${ isDesktop ? '120px;' : '90px;' }
                margin: ${ isDesktop ? '10px;' : '5px;' }
            }
            ${ nameWrapper } {
                margin: ${ isDesktop ? '0px 20px;' : '2px 3px;' }
                align-self: center;
                font-size: ${ isDesktop ? '18px;' : '14px;' }
                width: 65%;
                line-height: ${ isDesktop ? 'unset;' : '20px;' };
            }
            ${ brand } {
                color: #43484D;
            }
            ${ name } {
                font-weight: 600;
            }
            ${ priceWrapper } {
                font-size: ${ isDesktop ? '18px;' : '14px;' }
                align-self: center;
                text-align-last: right;
            }
            ${ discountPriceWrapper } {
                font-weight: 600;
            }
            ${ discountPriceValue } {
            }
            ${ originalPriceWrapper } {
                color: gray;
            }
            ${ originalPriceValue } {
                text-decoration: line-through;
            }
            ${ addToCartButton } {
                border: 1px solid black !important;
                padding: ${ isDesktop ? '5px 40px;' : '2px 5px;' }
                font-weight: 600;
                text-wrap: nowrap;
                margin-top: 5px;
                cursor: pointer;
            }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.addHtml = () => {
        const { bannerWrapper, title, bannerContent, image, nameWrapper, brand, name, priceWrapper,
            discountPriceWrapper, discountPriceValue, originalPriceWrapper, originalPriceValue, addToCartButton,
            goal } = classes;

        const { imageSource, brandName, productName, originalPrice, discountedPrice, titleText,
            buttonText, } = config;

        const bannerHtml =
                `<div class="${ bannerWrapper }">
                <div class="${ title }">${ titleText }</div>
                <div class="${ bannerContent }">
                    <img class="${ image }" src="${ imageSource }"></img>
                    <div class="${ nameWrapper }">
                        <div class="${ brand }">${ brandName }</div>
                        <div class="${ name }">${ productName }</div>
                    </div>
                    <div class="${ priceWrapper }">
                        <div class="${ discountPriceWrapper }"> ₺ <span class="${ discountPriceValue }">${ discountedPrice }</span></div>
                        <div class="${ originalPriceWrapper }"> ₺ <span class="${ originalPriceValue }">${ originalPrice }</span></div>
                        <div class="${ addToCartButton } ${ goal }">${ buttonText }</div>
                    </div>
                </div>
                </div>`;

        Insider.dom(bannerHtml).insertAfter('.shopping-cart');
    };

    self.addEvents = () => {
        Insider.eventManager.once(`mousedown.add:to:cart:button:${ variationId }`,
            `${ selectors.addToCartButton }`, () => {
                Insider.systemRules.call('spAddToCart').addToBasket(config.productId, undefined, {
                    product: true
                });
            });
    };

    self.init();
})({});

true;
/* OPT-137812 END */