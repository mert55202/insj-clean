let smartRecommender;
const mainWrapper = `.ins-preview-wrapper-${ camp.id } .ins-mobile-web-smart-recommender-main-wrapper`;

const templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        /* OPT-190797 START */
        insHide: 'ins-hide',
        customAddToCart: 'ins-custom-add-to-cart',
        hideVisible: 'ins-hide-visible',
        customBottomTagWrapper: 'ins-custom-bottom-tag-wrapper',
        /* OPT-190797 END */
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: `${ mainWrapper } .ins-mobile-web-smart-recommender-body`,
        productWrapper: `${ mainWrapper } .ins-mobile-web-smart-recommender-body .ins-mobile-web-smart-recommender-box-item`,
        productItem: `${ mainWrapper } .ins-mobile-web-smart-recommender-box-item .ins-product-content`,
        innerProductWrapper: `${ mainWrapper } .ins-mobile-web-smart-recommender-inner-box`,
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: `${ mainWrapper } .ins-add-to-cart-wrapper, ${ mainWrapper } .ins-clone-product-div-button`,
        addToWishlistWrapper: `${ mainWrapper } .ins-add-to-wishlist, ${ mainWrapper } .ins-clone-product-div-button`,
        addToCartContent: `${ mainWrapper } .ins-product-add-to-cart`,
        goToProductWrapper: `${ mainWrapper } .ins-go-to-product-button`,
        productImageIconButtonMouseEventTarget: `${ mainWrapper } .ins-product-image-button .ins-mouse-event-target`,
        dropdownContainer: `${ mainWrapper } .ins-product-dropdown-container`,
        productCardDesigner: `${ mainWrapper } .ins-product-card-designer`,
        productCardDesignerItem: `${ mainWrapper } .ins-product-card-designer > .ins-mobile-web-smart-recommender-box-item`,
        /* OPT-190797 START */
        leftTopTag: '.ins-custom-left-top-tag',
        leftBottomTag: '.ins-custom-left-bottom-tag',
        colorPallet: '.ins-custom-color-pallet',
        colorPalletWrapper: '.ins-custom-color-pallet-wrapper',
        colorCount: '.ins-custom-color-count',
        discountBadge: '.ins-custom-discount-badge',
        discountBadgeWrapper: '.ins-custom-discount-badge-wrapper',
        addToCart: '.ins-custom-add-to-cart',
        customAddToCartWrapper: '.ins-custom-add-to-cart-wrapper',
        productLink: '.ins-element-link',
        customBottomTagWrapper: '.ins-custom-bottom-tag-wrapper'
        /* OPT-190797 END */
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
        newTab: '#{{Open In New Tab}}',
    },
    /* OPT-190797 START */
    hooks: {
        fillGeneralProductContent: {
            after(item) {
                const $container = this.global.itemContainer;
                const { stock_variants, color_pallets, left_top_tag, right_bottom_tag,
                    basket_price } = item.product_attributes;
                const { insHide, customAddToCart, hideVisible: hideVisibleClass } = templateConfig.classes;
                const { leftTopTag, leftBottomTag, colorPalletWrapper, colorCount, discountBadge,
                    customAddToCartWrapper, colorPallet: colorPalletSelector,
                    discountBadgeWrapper } = templateConfig.selectors;
                const stockVariants = Insider.fns.parse(stock_variants);
                const $leftTopTag = $container.find(leftTopTag);
                const $leftBottomTag = $container.find(leftBottomTag);
                const $colorPalletWrapper = $container.find(colorPalletWrapper);
                const $colorCount = $container.find(colorCount);
                const $discountBadge = $container.find(discountBadge);
                const $discountBadgeWrapper = $container.find(discountBadgeWrapper);

                if (left_top_tag) {
                    $leftTopTag.text(left_top_tag);
                } else {
                    $leftTopTag.addClass(insHide);
                }

                if (right_bottom_tag) {
                    $leftBottomTag.text(right_bottom_tag);
                } else {
                    $leftBottomTag.addClass(hideVisibleClass);
                }

                if (color_pallets?.length > 0) {
                    $container.find(colorPalletSelector).attr('src', `https://${ color_pallets[0] }`);
                    $colorPalletWrapper.removeAttr('style');

                    if (color_pallets?.length > 1) {
                        $colorCount.removeClass(insHide);

                        $colorCount.text(` +${ color_pallets.length - 1 }`);
                    } else {
                        $colorCount.addClass(insHide);
                    }
                } else {
                    $colorPalletWrapper.css('display', 'none');
                }

                const sizeButtonsHtml = Insider.fns.keys(stockVariants).map((size) => `<div class="${ customAddToCart }" data-variant-id="${ stockVariants[size] }"> ${ size }</div>`).join('');

                $container.find(customAddToCartWrapper).html(sizeButtonsHtml);

                if (basket_price) {
                    $discountBadgeWrapper.removeClass(insHide);
                    $discountBadge.html(`SEEPETTE ${ basket_price }`);
                } else {
                    $discountBadgeWrapper.addClass(insHide);
                }
            }
        }
    },
    /* OPT-190797 END */
};

const setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            previewWrapper: `.ins-preview-wrapper-${ camp.id }`,
            singleProduct: 'ins-single-product',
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

    Insider.dom('.ins-mobile-web-smart-recommender-body').css('transition-duration', '0.5s');

    setEvents(); /* OPT-190797 */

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

/* OPT-190797 START */
const setEvents = () => {
    const { insHide, customBottomTagWrapper: tagWrapperClass } = templateConfig.classes;
    const { customAddToCartWrapper, colorPalletWrapper, productLink, customBottomTagWrapper,
        addToCart } = templateConfig.selectors;

    Insider.eventManager.once(`click.show:custom:size:select:${ camp.id }`,
        `${ customBottomTagWrapper }, ${ colorPalletWrapper }`, (event) => {
            const $currentTarget = Insider.dom(event.currentTarget);

            if ($currentTarget.hasClass(tagWrapperClass)) {
                $currentTarget.closest('li').find(customAddToCartWrapper).removeClass(insHide);
            } else {
                $currentTarget.closest('li').find(productLink).click();
            }
        });

    Insider.eventManager.once(`touchend.add:to:cart:${ camp.id }`, addToCart, (event) => {
        const variantId = Insider.dom(event.currentTarget).data('variant-id');

        Insider.systemRules.call('spAddToCart').addToBasket(variantId, undefined, { product: {
            product: {
                id: variantId,
            }
        }});
    });
};
/* OPT-190797 END */

prepareTemplate();

Insider.eventManager.on(`framelessInited${ camp.id }`, prepareTemplate);