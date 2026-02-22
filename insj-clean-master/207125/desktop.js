let smartRecommender;
const mainWrapper = `.ins-preview-wrapper-${ camp.id } .ins-web-smart-recommender-main-wrapper`;
const currency = Insider.systemRules.call('getCurrency'); /* OPT-207125 */

const templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        /* OPT-207125 START */
        visibilityHidden: 'ins-visibilty-hidden',
        sliderNavigation: 'ins-slider-navigation',
        sliderBullet: 'ins-slider-bullet',
        sliderImage: 'ins-slider-image',
        activeSliderBullet: 'ins-slider-active',
        /* OPT-207125 END */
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
        /* OPT-207125 START */
        sliderWrapper: '.ins-slider-images-wrapper',
        mouseSlider: '.ins-mouse-position-slider',
        sliderNavigation: '.ins-slider-navigation',
        sliderBullet: '.ins-slider-bullet',
        activeSliderBullet: 'ins-slider-active',
        layoutBlockWrapper: '#ins-layout-block-wrapper-175993946715700',
        price: '#price-1759939467157110',
        sliderImage: '.ins-slider-image',
        nativeRecommender: '#swiper-product-carousel:eq(1)',
        productImageBox: `${ mainWrapper } .ins-product-box .ins-image-box`,
        wishlistButton: `${ mainWrapper } .ins-product-image-wishlist`,
        displayNone: `${ mainWrapper } .ins-display-none`
        /* OPT-207125 END */
    },
    settings: {
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
        newTab: '#{{Open In New Tab}}',
    },
    /* OPT-207125 START */
    hooks: {
        fillGeneralProductContent: {
            after(product) {
                const $itemContainer = this.global.itemContainer;

                const { hideRecommenderClass, visibilityHidden, sliderBullet, activeSliderBullet,
                    sliderImage } = templateConfig.classes;
                const { layoutBlockWrapper, price: priceSelector, sliderWrapper, mouseSlider,
                    sliderNavigation } = templateConfig.selectors;
                const { product_attributes, price, original_price } = product;

                const productImagesString = product_attributes?.product_images[0];
                const productImagesJson = productImagesString ?
                    Insider.fns.parse(productImagesString.replace(/'/g, '"')) : {};
                const productImages =  Insider.fns.objectValues(productImagesJson).slice(0, 4);
                const $sliderWrapper = $itemContainer.find(sliderWrapper);
                const $mouseSlider = $itemContainer.find(mouseSlider);

                if (productImages.length > 0) {
                    $itemContainer.find(sliderWrapper).html('');

                    const imageCount = productImages.length;
                    const wrapperWidth = imageCount * 100;
                    const imageWidth = 100 / imageCount;

                    $sliderWrapper.css('width', `${ wrapperWidth }%`);

                    productImages.forEach((imageUrl, index) => {
                        const img = `<img class="${ sliderImage }" src="${ imageUrl }" data-index="${ index }" style="flex: 0 0 ${ imageWidth }%; width: ${ imageWidth }%;">`;

                        $sliderWrapper.append(img);
                    });

                    let $navContainer = $mouseSlider.find(sliderNavigation);

                    if ($navContainer.length === 0) {
                        const navigation = `<div class="${ sliderNavigation }"></div>`;

                        $mouseSlider.append(navigation);
                        $navContainer = $mouseSlider.find(sliderNavigation);
                    }

                    $navContainer.html('');

                    const bulletWidth = (100 / imageCount) - 1;

                    productImages.forEach((imageUrl, index) => {
                        const bullet = `<div class="${ sliderBullet } ${ index === 0 ? activeSliderBullet : '' }" data-index="${ index }" style="width: ${ bulletWidth }%;"></div>`;

                        $navContainer.append(bullet);
                    });
                }

                if (price[currency] === original_price[currency]) {
                    $itemContainer.find(layoutBlockWrapper).removeClass(hideRecommenderClass);
                    $itemContainer.find(priceSelector).removeClass(visibilityHidden);
                    $itemContainer.find(layoutBlockWrapper).addClass(hideRecommenderClass);
                    $itemContainer.find(priceSelector).addClass(visibilityHidden);
                } else {
                    $itemContainer.find(layoutBlockWrapper).removeClass(hideRecommenderClass);
                    $itemContainer.find(priceSelector).removeClass(visibilityHidden);
                }
            }
        },
    }
    /* OPT-207125 END */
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

/* OPT-207125 START */
const initMousePositionSlider =  () => {
    const { sliderImage, mouseSlider, sliderWrapper, sliderBullet, nativeRecommender,
        productImageBox, wishlistButton, displayNone } = templateConfig.selectors;
    const { activeSliderBullet, hideRecommenderClass } = templateConfig.classes;

    let currentActiveIndex = 0;

    Insider.eventManager.once(`mousemove.slider:image:${ camp.id }`, mouseSlider, Insider.fns.throttle((element) => {
        const { clientX, currentTarget } = element;

        const rect = currentTarget.getBoundingClientRect();
        const mouseX = clientX - rect.left;
        const sliderWidth = rect.width;

        const imageCount = Insider.dom(currentTarget).find(sliderImage).length;

        if (imageCount !== 0) {
            const pixelPerImage = sliderWidth / imageCount;

            let newIndex = Math.floor(mouseX / pixelPerImage);

            newIndex = Math.max(0, Math.min(imageCount - 1, newIndex));

            if (newIndex !== currentActiveIndex) {
                currentActiveIndex = newIndex;

                const $wrapper = Insider.dom(currentTarget).find(sliderWrapper);
                const translatePercentage = 100 / imageCount;
                const translateX = -(newIndex * translatePercentage);

                $wrapper.css('transform', `translateX(${ translateX }%)`);

                const $bullets = Insider.dom(currentTarget).find(sliderBullet);

                $bullets.removeClass(activeSliderBullet);
                $bullets.eq(newIndex).addClass(activeSliderBullet);
            }
        }
    }, 100));

    Insider.eventManager.once(`mouseout.slider:image:${ camp.id }`, productImageBox, Insider.fns.throttle((event) => {
        const { currentTarget, relatedTarget } = event;

        const isInsideParent = relatedTarget && (relatedTarget === currentTarget ||
            Insider.dom(currentTarget).find(relatedTarget).length > 0);

        if (!isInsideParent) {
            const $wrapper = Insider.dom(currentTarget).find(sliderWrapper);

            $wrapper.css('transform', 'translateX(0%)');

            const $bullets = Insider.dom(currentTarget).find(sliderBullet);

            $bullets.removeClass(activeSliderBullet);
            $bullets.eq(0).addClass(activeSliderBullet);

            currentActiveIndex = 0;
        }
    }, 100));

    Insider.fns.onElementLoaded(nativeRecommender, ($nativeRecommender) => {
        $nativeRecommender.addClass(hideRecommenderClass);
    }).listen();

    Insider.eventManager.once(`click.wishlist:fill:${ camp.id }`, wishlistButton, ({ currentTarget }) => {
        const $path = Insider.dom(currentTarget).find('svg').find('path');
        const currentFill = $path.attr('fill');

        if (currentFill === 'black') {
            $path.attr('fill', 'none');
        } else {
            $path.attr('fill', 'black');
        }
    });

    Insider.dom(displayNone).attr('style', 'display: none !important');
};
/* OPT-207125 END */

const templateInit = function () {
    smartRecommender = new Insider.campaign.smartRecommender();

    smartRecommender.init(templateConfig);

    initMousePositionSlider(); /* OPT-207125 */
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


