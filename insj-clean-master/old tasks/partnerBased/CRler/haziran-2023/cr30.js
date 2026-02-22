let smartRecommender;
const mainWrapper = `.ins-preview-wrapper-${ camp.id } .ins-mobile-web-smart-recommender-main-wrapper`;

const templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none'
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: `${ mainWrapper } .ins-mobile-web-smart-recommender-body`,
        productWrapper: `${ mainWrapper } .ins-mobile-web-smart-recommender-box-item`,
        innerProductWrapper: `${ mainWrapper } .ins-mobile-web-smart-recommender-inner-box`,
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: `${ mainWrapper } .ins-add-to-cart-wrapper, ${ mainWrapper } .ins-clone-product-div-button`,
        addToCartContent: `${ mainWrapper } .ins-product-add-to-cart`,
        goToProductWrapper: `${ mainWrapper } .ins-go-to-product-button`,
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-118989 START */
    hooks: {
        fillGeneralProductContent: {
            after(product) {
                const $itemContainer = this.global.itemContainer;
                const badgeName = ((product || {}).product_attributes || {}).badgeName || 'Ultimas Plazas';

                const configBadgesAndCss = {
                    ida: {
                        color: 'white',
                        backgroundColor: '#008193'
                    },
                    solo: {
                        color: 'white',
                        backgroundColor: '#7fc0c9'
                    },
                    ultimasplazas: {
                        color: '#008193',
                        backgroundColor: '#b8dce1'
                    },
                    limitadas: {
                        color: '#008193',
                        backgroundColor: '#c4d600'
                    },
                    residente: {
                        color: '#008193',
                        backgroundColor: '#e1ea7f'
                    },
                    oferta: {
                        color: 'white',
                        backgroundColor: '#ffa745'
                    },
                    horas: {
                        color: '#008193',
                        backgroundColor: '#ffffff'
                    },
                };

                const productClasses = {
                    productPrice: 'ins-product-price',
                    discountPrice: 'ins-product-discount',
                    originalPriceContainer: 'ins-product-price-container',
                    imageBox: 'ins-image-box',
                    badge: 'ins-custom-badge'
                };

                const productSelectors = Object.keys(productClasses).reduce(function (accumulator, nextItem) {
                    accumulator[nextItem] = `.${ productClasses[nextItem] }`;

                    return accumulator;
                }, {});

                if (badgeName) {
                    $itemContainer.find(`${ productSelectors.imageBox }`)
                        .prepend(`<div class="${ productClasses.badge }">${ badgeName }</div>`);

                    Object.keys(configBadgesAndCss).some((name) => {
                        if (badgeName.replace(/ /g, '').toLowerCase().includes(name)) {
                            $itemContainer.find(`${ productSelectors.badge }`).css(configBadgesAndCss[name]);
                        }
                    });
                }

                const $price = $itemContainer.find(`${ productSelectors.productPrice }`);

                $price.text($price.text().split(' ')[0]);

                if (((product || {}).discount || {}).EUR > 0) {
                    $itemContainer.find(`${ productSelectors.discountPrice }`).text('').
                        text(((product || {}).discount || {}).EUR);

                    $itemContainer.find(`${ productSelectors.originalPriceContainer }`).hide();
                }
            }
        }
    }
    /* OPT-118989 END */
};

const setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            wrapper: `${ mainWrapper } .ins-mobile-web-smart-recommender-body-wrapper`,
            ul: `${ mainWrapper } .ins-mobile-web-smart-recommender-body`,
            arrowWrapper: `${ mainWrapper } .ins-slider-arrow-wrapper`,
            next: `${ mainWrapper } .ins-slider-next`,
            prev: `${ mainWrapper } .ins-slider-prev`,
            contentWrapper: `.ins-content-wrapper-${ camp.id }`,
            productImageBox: `${ mainWrapper } .ins-product-box .ins-image-box`,
            addToCartText: `${ mainWrapper } .add-to-cart-text`,
            addToCartIcon: `${ mainWrapper } .ins-add-to-cart-icon`,
            addToCart: `${ mainWrapper } .ins-add-product-to-cart-button`,
            productAttributesAndAddToCartWrapper: `${ mainWrapper } .wrap-product-attributes-and-add-to-cart`,
            innerProductWrapper: `${ mainWrapper } .ins-mobile-web-smart-recommender-inner-box`,
            productNameWrapper: `${ mainWrapper } .ins-product-name-container`
        },
        settings: {
            betweenItemMargin: Number('#{{Product Margin}}') * 2,
            eachItemWidth: Number('#{{Product Area.Width}}') || 180,
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount: 1.12 || Number('#{{Display Product Number}}'), /*  OPT-118989 */
            numberOfRows: Number('#{{Number of Rows}}'),
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            productNameWidth: '#{{Product Name Area.Width}}px' || '100%',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            sizeWidth: '#{{Size.Width}}',
            imageAreaHeight: '#{{Image Area.Height}}' || '200px',
            addToCartButtonWidth: '#{{Add to Cart Size.Width}}',
            addToCartButtonHeight: '#{{Add to Cart Size.Height}}' || '32px',
            goToProductButtonHeight: '#{{Go to Product.Height}}' || '32px',
            isAddToCartWithImage: '#{{Add To Cart Button Image Checkbox}}' === 'true',
            isArrowImage: '#{{Arrow Image Checkbox}}' === 'true',
            isAddToCartTextButtonActive: '#{{Add to Cart Button Type}}' === 'text_button',
            multipleRowClass: 'multiple-row',
            textActive: 'ins-add-to-cart-text-button-active',
            iconActive: 'ins-add-to-cart-icon-button-active',
            addToCartWithImageClass: 'ins-add-to-cart-button-with-image',
            responsiveModeActiveClass: 'ins-responsive-mode-active',
            arrowWrapperClass: 'ins-arrow-with-border',
            arrowWithBackgroundClass: 'ins-arrow-with-background'
        }
    };
};

// Override slider module for this template
const sliderInit = function (callback) {
    setSliderConfig();

    const { settings } = templateConfig.sliderConfig;
    const { elements } = templateConfig.sliderConfig;
    const smartRecommenderSlider = smartRecommender.sliderManager();

    smartRecommenderSlider.setDimensions = function () {
        const recommenderWrapperWidth = Number(settings.sizeWidth) || Insider.dom(elements.contentWrapper).width();
        const windowItemCount = settings.isResponsiveMode ?
            settings.windowItemCount :
            (recommenderWrapperWidth / (settings.eachItemWidth + settings.betweenItemMargin));
        const eachItemWidth = (recommenderWrapperWidth / windowItemCount) - settings.betweenItemMargin;

        smartRecommenderSlider.setSetting('windowItemCount', windowItemCount);
        smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

        Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
        Insider.dom(elements.productImageBox).height(settings.imageAreaHeight);
        // Shows up images in here to prevent multiple image request on network
        Insider.dom(elements.productImageBox).css('display', 'flex');
        Insider.dom(templateConfig.selectors.productWrapper).width(eachItemWidth);
        Insider.dom(elements.ul).width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount);
        Insider.dom(templateConfig.selectors.goToProductWrapper).height(settings.goToProductButtonHeight);

        smartRecommenderSlider.setAddToCartDimensions();

        if (settings.isResponsiveMode) {
            Insider.dom(templateConfig.sliderConfig.elements.productNameWrapper)
                .attr('style', `width:${ settings.productNameWidth } !important`);
        }

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.setAddToCartDimensions = function () {
        const isAddToCartButtonVisible = Insider.dom(elements.addToCart).visible().length > 0;

        if (!settings.isAddToCartTextButtonActive && isAddToCartButtonVisible) {
            Insider.dom(elements.innerProductWrapper)
                .removeClass(settings.textActive)
                .addClass(settings.iconActive);
        } else {
            Insider.dom(elements.innerProductWrapper)
                .removeClass(settings.iconActive)
                .addClass(settings.textActive);
        }

        if (settings.addToCartButtonHeight) {
            Insider.dom(elements.addToCart).height(settings.addToCartButtonHeight);
        }

        if (settings.addToCartButtonWidth) {
            Insider.dom(elements.addToCart).width(settings.addToCartButtonWidth);
        }

        if (settings.isAddToCartWithImage) {
            Insider.dom(elements.addToCart).addClass(settings.addToCartWithImageClass);
            Insider.dom(elements.addToCartText).parent().remove();
            Insider.dom(elements.addToCartIcon).remove();
        }
    };

    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindMobileEvents();
        smartRecommenderSlider.checkRtlStatus();

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.construct();

    if (callback instanceof Function) {
        callback(smartRecommenderSlider);
    }

    return smartRecommenderSlider;
};

templateConfig.functions = {
    sliderInit,
    cloneProductDivJs: new Function(''),
    setSliderConfig
};

const templateInit = function () {
    smartRecommender = new Insider.campaign.smartRecommender();
    smartRecommender.init(templateConfig);
};

if (typeof Insider.campaign.smartRecommender === 'undefined') {
    Insider.request.script({
        charset: 'UTF-8',
        src: `${ Insider.__external.EITRI_URL }ins-smart-recommender.js`,
        success: templateInit,
    });
} else {
    templateInit();
}

Insider.eventManager.on(`framelessInited${ camp.id }`, templateInit);

/* OPT-118989 START */
((self) => {
    'use strict';

    const classes = {
        partnerWrapper: 'carousel-offers',
        mobileElement: 'mobile',
        desktopElement: 'desktop',
        productGoToButton: 'ins-go-to-product-button',
    };

    const selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        headerPartner: '#p-style'
    });

    const { partnerWrapper, mobileElement, desktopElement, headerPartner, productGoToButton } = selectors;

    self.init = () => {
        self.hideMobileElement();
        self.setEvent();
    };

    self.hideMobileElement = () => {
        Insider.dom(`${ partnerWrapper }${ mobileElement } .carousel-offer-page, ${ headerPartner }`)
            .addClass(`ins-display-none-${ camp.id }`).hide();
    };

    self.setEvent = () => {
        Insider.fns.onElementLoaded(productGoToButton, () => {
            Insider.dom(productGoToButton).css('display', 'flex', 'important');
        }).listen();

        Insider.eventManager.once(`resize.window:mobile:${ 32 }`, window, Insider.fns.debounce(() => {
            console.log('sdfsdfsdf');
        }, 50));
    };

    self.showMobileElement = () => {
        Insider.dom(`${ partnerWrapper }${ mobileElement }`).addClass(`ins-display-block-${ camp.id }`).show();
    };

    self.hideDesktopElement = () => {
        Insider.dom(`${ partnerWrapper }${ desktopElement }, ${ headerPartner }, 
            .carousel-offers-indicators${ desktopElement }`).addClass(`ins-display-none-${ camp.id }`).hide();
    };

    self.init();
})({});
/* OPT-118989 END */

