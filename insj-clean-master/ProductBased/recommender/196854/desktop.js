let smartRecommender;
const mainWrapper = `.ins-preview-wrapper-${ camp.id } .ins-web-smart-recommender-main-wrapper`;
const currency = Insider.systemRules.call('getCurrency');

const templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        /* OPT-196854 START */
        hide: 'ins-custom-hide',
        discountPrice: 'ins-discount-price',
        previousPrice: 'ins-previous-price',
        slideInClass: 'ins-slide-in',
        slideOutClass: 'ins-slide-out',
        /* OPT-196854 END */
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: `${ mainWrapper } .ins-web-smart-recommender-body`,
        productWrapper: `${ mainWrapper } .ins-web-smart-recommender-body .ins-web-smart-recommender-box-item`,
        productItem: `${ mainWrapper } .ins-web-smart-recommender-box-item .ins-product-content`,
        innerProductWrapper: `${ mainWrapper } .ins-web-smart-recommender-inner-box`,
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: `${ mainWrapper } .ins-add-to-cart-wrapper, ${ mainWrapper } .ins-clone-product-div-button`,
        addToWishlistWrapper: `${ mainWrapper } .ins-add-to-wishlist, ${ mainWrapper } .ins-clone-product-div-button`,
        addToCartContent: `${ mainWrapper } .ins-product-add-to-cart`,
        goToProductWrapper: `${ mainWrapper } .ins-go-to-product-button`,
        productImageIconButtonMouseEventTarget: `${ mainWrapper } .ins-product-image-button .ins-mouse-event-target`,
        dropdownContainer: `${ mainWrapper } .ins-product-dropdown-container`,
        productCardDesigner: `${ mainWrapper } .ins-product-card-designer`,
        productCardDesignerItem: `${ mainWrapper } .ins-product-card-designer > .ins-web-smart-recommender-box-item`,
        /* OPT-196854 START*/
        customStar: '.ins-custom-star',
        reviewLayout: '#layout-wrapper-17518926420080',
        dynamicMixedContent: '#ins-dynamic-mixed-content-17518960618940 p',
        shippingBadge: '#product-image-badge-1751889383069',
        productPrice: '.ins-product-price',
        previousPrice: '.ins-previous-price',
        addToCartText: '.add-to-cart-text',
        addToCartButton: '#ins-wrap-block-1751892707746010 *',
        /* OPT-196854 END*/
    },
    settings: {
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
        newTab: '#{{Open In New Tab}}',
    },
    /* OPT-196854 START */
    hooks: {
        fillGeneralProductContent: {
            after(product) {
                const { original_price, price } = product;
                const { is_star, reviews_number, free_shipping_italy, previous_price } = product.product_attributes;
                const { hideRecommenderClass, hide, discountPrice: discountPriceClass,
                    previousPrice: previousPriceClass } = templateConfig.classes;
                const { customStar, reviewLayout, shippingBadge, productPrice,
                    previousPrice } = templateConfig.selectors;

                if (!is_star) {
                    this.global.itemContainer.find(customStar).addClass(hideRecommenderClass);
                } else {
                    this.global.itemContainer.find(customStar).removeClass(hideRecommenderClass);
                }

                if (reviews_number === 0) {
                    this.global.itemContainer.find(reviewLayout).addClass(hide);
                } else {
                    this.global.itemContainer.find(reviewLayout).removeClass(hide);
                }

                if (!free_shipping_italy) {
                    this.global.itemContainer.find(shippingBadge).addClass(hideRecommenderClass);
                } else {
                    this.global.itemContainer.find(shippingBadge).removeClass(hideRecommenderClass);
                }

                if (original_price[currency] === price[currency]) {
                    this.global.itemContainer.find(productPrice).html(`€${ price[currency].toFixed(2) } `);
                } else {
                    const discountPrice = `€${ price[currency].toFixed(2) }<span class="${ discountPriceClass }">€ ${ original_price[currency].toFixed(2) } </span>`;
                    const previousPrices = `<div class="${ previousPriceClass }">Previous price: €${ previous_price }</div>`;

                    this.global.itemContainer.find(productPrice).html(discountPrice);
                    this.global.itemContainer.find(previousPrice).remove();
                    this.global.itemContainer.find(productPrice).after(previousPrices);
                }
            }
        }
    }
    /* OPT-196854 END */
};

const setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            previewWrapper: `.ins-preview-wrapper-${ camp.id }`,
            singleProduct: 'ins-single-product',
            wrapper: `${ mainWrapper } .ins-web-smart-recommender-body-wrapper`,
            ul: `${ mainWrapper } .ins-web-smart-recommender-body`,
            arrowWrapper: `${ mainWrapper } .ins-slider-arrow-wrapper`,
            next: `${ mainWrapper } .ins-slider-next`,
            prev: `${ mainWrapper } .ins-slider-prev`,
            contentWrapper: `.ins-content-wrapper-${ camp.id }`,
            productImageBox: `${ mainWrapper } .ins-product-box .ins-image-box`,
            addToCartText: `${ mainWrapper } .add-to-cart-text`,
            addToCartIcon: `${ mainWrapper } .ins-add-to-cart-icon`,
            addToCart: `${ mainWrapper } .ins-add-product-to-cart-button`,
            productAttributesAndAddToCartWrapper: `${ mainWrapper } .wrap-product-attributes-and-add-to-cart`,
            innerProductWrapper: `${ mainWrapper } .ins-web-smart-recommender-inner-box`,
            productNameWrapper: `${ mainWrapper } .ins-product-name-container`,
        },
        settings: {
            betweenItemMargin: Number('#{{Card Spacing}}'),
            eachItemWidth: Number('#{{Card Width}}'),
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount: Number('#{{Display Product Number}}') || Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
            padding: Number('#{{Padding}}'),
            numberOfRows: '1',
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            widgetSize: '#{{Widget Size}}',
            productCardDimensions: '#{{Product Dimensions}}',
            imageAreaHeight: '200px',
            productNameWidth: '100%',
            isArrowImage: '#{{Arrow Image Checkbox}}' === 'true',
            multipleRowClass: 'multiple-row',
            textActive: 'ins-add-to-cart-text-button-active',
            iconActive: 'ins-add-to-cart-icon-button-active',
            addToCartWithImageClass: 'ins-add-to-cart-button-with-image',
            responsiveModeActiveClass: 'ins-responsive-mode-active',
            arrowWrapperClass: 'ins-arrow-with-border',
            arrowWithBackgroundClass: 'ins-arrow-with-background',
            supportLayout: true,
            feedSize: Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
        },
    };
};

// Override slider module for this template
const sliderInit = function (callback) {
    setSliderConfig();

    const { settings } = templateConfig.sliderConfig;
    const { elements } = templateConfig.sliderConfig;
    const smartRecommenderSlider = smartRecommender.sliderManager();

    smartRecommenderSlider.setDimensions = function () {
        const recommenderWrapperWidth = Insider.dom(elements.contentWrapper).width();
        const customItemCount = settings.isResponsiveMode
            ? settings.windowItemCount
            : ((recommenderWrapperWidth - 2 * settings.padding) /
                (settings.eachItemWidth + settings.betweenItemMargin));
        const itemCount = (Math.abs(customItemCount) > settings.feedSize
            ? settings.feedSize
            : customItemCount).toString();
        const eachItemWidth = settings.isResponsiveMode
            ? (recommenderWrapperWidth - (2 * settings.padding) - ((itemCount - 1) * settings.betweenItemMargin)) /
                itemCount
            : settings.eachItemWidth;

        smartRecommenderSlider.setSetting('windowItemCount', itemCount);
        smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

        Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
        Insider.dom(templateConfig.selectors.productItem).width(eachItemWidth);

        Insider.dom(elements.productImageBox).height(settings.imageAreaHeight);
        // Shows up images in here to prevent multiple image request on network
        Insider.dom(elements.productImageBox).css('display', 'flex');
        Insider.dom(templateConfig.selectors.productWrapper).width(eachItemWidth);
        Insider.dom(elements.ul)
            .width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount + 2 * settings.padding);
        Insider.dom(templateConfig.selectors.goToProductWrapper).height(settings.goToProductButtonHeight);

        smartRecommenderSlider.setAddToCartDimensions();

        if (settings.isResponsiveMode) {
            Insider.dom(templateConfig.sliderConfig.elements.productNameWrapper)
                .attr('style', `width:${ settings.productNameWidth } !important`);
        }

        if (smartRecommenderSlider.isMultipleRow()) {
            Insider.dom(elements.ul).width('100%').addClass(settings.multipleRowClass);
            Insider.dom(elements.arrowWrapper).remove();
            const maxVisibleProductCount = Math.floor(settings.windowItemCount) *
                smartRecommenderSlider.settings.numberOfRows;

            Insider.dom(templateConfig.selectors.productWrapper).each(function (index, element) {
                if (index >= maxVisibleProductCount) {
                    Insider.dom(element).attr('style', 'display: none !important');
                }
            });
        }

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.setAddToCartDimensions = function () {
        if (!settings.isAddToCartTextButtonActive) {
            Insider.dom(elements.innerProductWrapper)
                .removeClass(settings.textActive)
                .addClass(settings.iconActive);
        } else {
            Insider.dom(elements.innerProductWrapper)
                .removeClass(settings.iconActive)
                .addClass(settings.textActive);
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
        smartRecommenderSlider.bindWebEvents();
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
    setSliderConfig,
};

const templateInit = function () {
    smartRecommender = new Insider.campaign.smartRecommender();

    smartRecommender.init(templateConfig);

    /* OPT-196854 START */
    const { addToCartText: addToCartTextSelector, addToCartButton } = templateConfig.selectors;

    const { hideRecommenderClass, slideInClass, slideOutClass } = templateConfig.classes;

    Insider.eventManager.once(`mouseenter.add:to:cart:button${ camp.id }`, addToCartButton, ({ currentTarget }) => {
        const $addToCartText = Insider.dom(currentTarget).find(addToCartTextSelector);

        $addToCartText.removeClass(hideRecommenderClass).removeClass(slideOutClass).addClass(slideInClass);
    });

    Insider.eventManager.once(`mouseleave.add:to:cart:button${ camp.id }`, addToCartButton, ({ currentTarget }) => {
        const $addToCartText = Insider.dom(currentTarget).find(addToCartTextSelector);

        $addToCartText.removeClass(slideInClass).addClass(slideOutClass);

        setTimeout(() => {
            $addToCartText.addClass(hideRecommenderClass);
        }, 300);
    });
    /* OPT-196854 END */
};

const prepareTemplate = function () {
    if (typeof Insider.campaign.smartRecommender === 'undefined') {
        Insider.request.script({
            charset: 'UTF-8',
            src: `${ Insider.__external.EITRI_URL }ins-smart-recommender.js`,
            success: templateInit,
        });
    } else {
        templateInit();
    }
};

prepareTemplate();

Insider.eventManager.on(`framelessInited${ camp.id }`, prepareTemplate);
