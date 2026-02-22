var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        /* OPT-190372 START */
        sliderContainer: 'ins-slider-contianer',
        customSliderContainer: 'ins-custom-slider-container',
        customSlider: 'ins-custom-slider',
        customSliderWrapper: 'ins-custom-slider-wrapper',
        sliderTrack: 'ins-slider-track',
        /* OPT-190372 END */
        /* OPT-173998 START */
        removeBackground: 'ins-remove-background',
        elementLink: 'ins-element-link',
        /* OPT-173998 END */
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: mainWrapper + ' .ins-web-smart-recommender-body',
        productWrapper: mainWrapper + ' .ins-web-smart-recommender-body .ins-web-smart-recommender-box-item',
        productItem: mainWrapper + ' .ins-web-smart-recommender-box-item .ins-product-content',
        innerProductWrapper: mainWrapper + ' .ins-web-smart-recommender-inner-box',
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: mainWrapper + ' .ins-add-to-cart-wrapper, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToWishlistWrapper: mainWrapper + ' .ins-add-to-wishlist, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToCartContent: mainWrapper + ' .ins-product-add-to-cart',
        goToProductWrapper: mainWrapper + ' .ins-go-to-product-button',
        productImageIconButtonMouseEventTarget: mainWrapper + ' .ins-product-image-button .ins-mouse-event-target',
        dropdownContainer: mainWrapper + ' .ins-product-dropdown-container',
        productCardDesigner: mainWrapper + ' .ins-product-card-designer',
        productCardDesignerItem: mainWrapper + ' .ins-product-card-designer > .ins-web-smart-recommender-box-item',
        /* OPT-173998 START */
        productImageBox: '.ins-image-box',
        productBox: '.ins-product-box',
        productImageArea: '.ins-image-area',
        productRedirectLink: '.ins-product-link.ins-dynamic-text-product-link',
        sliderArrows: `${ mainWrapper } .ins-slider-arrow-element`,
        /* OPT-173998 END */
        /* OPT-190372 START */
        imageNextArrow: '.ins-slider-button-left',
        imagePrevArrow: '.ins-slider-button-right',
        /* OPT-190372 END */
    },
    settings: {
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
        newTab: '#{{Open In New Tab}}',
    },
    /* OPT-173998 START */
    hooks: {
        fillGeneralProductContent: {
            after(product) {
                const { item_id, image_url, url } = product;
                const { itemContainer } = this.global;
                const { product_images } = product?.product_attributes ?? {};
                const { selectors: { productImageBox, productImageArea, productBox, productRedirectLink },
                    classes: { sliderWrapper, removeBackground, customSliderWrapper }} = templateConfig; /* OPT-190372 */

                itemContainer.find(`${ productImageBox } .${ sliderWrapper }, ${ productImageArea }`).remove();
                itemContainer.find(productImageBox).addClass(removeBackground);
                /* OPT-190372 START */
                itemContainer.find(`${ productBox } .${ customSliderWrapper }`).remove();
                itemContainer.find(productBox).attr('href', '');
                /* OPT-190372 END */
                itemContainer.find(productImageBox)
                    .append(createSliderContainer([image_url, ...product_images], item_id)); /* OPT-177478 */
                itemContainer.find(productRedirectLink).attr('href', url);

                itemContainer.find(productRedirectLink).attr('target', '#{{Open In New Tab}}'); /* OPT-192767 */
            }
        },
        /* OPT-184463 START */
        getEndpoint: {
            self() {
                const lastCategory = Insider.systemRules.call('getCategories').at(-1);

                return `${ this.getEndpoint() }&filter=([category][=][${ lastCategory.replace('&', '%26') }])`;
            }
        }
        /* OPT-184463 END */
    }
    /* OPT-173998 END */
};

/* OPT-173998 START */
const createSliderContainer = (productImages) => {
    let outerHTML = '';

    /* OPT-190372 START */
    const { customSliderContainer, customSlider, customSliderWrapper, elementLink, sliderContainer, sliderTrack } =
        templateConfig.classes;

    productImages.forEach((productImage) => {
        outerHTML +=
        `<div class="${ sliderContainer }"> <!-- OPT-189464 START -->
            <div class="${ customSlider }">
                <img src="${ productImage }">
            </div>
            <!-- OPT-189464 END -->
        </div>`;

        Insider.logger.log('[TEST] - Manipulation of productImages');
    });

    return `<div class="cursor-pointer ${ customSliderWrapper } ${ elementLink }"> <!-- OPT-189464 START -->
                <div class="${ customSliderContainer }">
                    <div class=" ${ sliderTrack }">
                        ${ outerHTML }
                    </div>
                    <button class="ins-slider-button-right ins-slider-button ins-element-link">
                        <i class="flex pz-icon-chevron-start text-sm"></i>
                    </button>
                    <button class="ins-slider-button-left ins-slider-button ins-element-link">
                        <i class="flex pz-icon-chevron-end text-sm"></i>
                    </button>
                </div> <!-- OPT-189464 END -->
            </div>`;
    /* OPT-190372 END */
};

/* const createSliderButtons = (id) => {
    const { sliderButtonRight, sliderButtonLeft, sliderButton, elementLink } = templateConfig.classes;

    return `<button id="ins-product-item-prev-${ id }"
                class="${ sliderButtonRight } ${ sliderButton } ${ elementLink }"
                tabindex="0" aria-label="Previous slide" aria-controls="swiper-wrapper-${ id }">
                    <i class="flex pz-icon-chevron-start text-sm"></i>
            </button>
            <button id="ins-product-item-next-${ id }"
                class="${ sliderButtonLeft } ${ sliderButton } ${ elementLink }"
                tabindex="0" aria-label="Next slide" aria-controls="swiper-wrapper-${ id }">
                    <i class="flex pz-icon-chevron-end text-sm"></i>
            </button>`;
};
/* OPT-173998 END OPT-190372 */

var setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            previewWrapper: '.ins-preview-wrapper-' + camp.id,
            singleProduct: 'ins-single-product',
            wrapper: mainWrapper + ' .ins-web-smart-recommender-body-wrapper',
            ul: mainWrapper + ' .ins-web-smart-recommender-body',
            arrowWrapper: mainWrapper + ' .ins-slider-arrow-wrapper',
            next: mainWrapper + ' .ins-slider-next',
            prev: mainWrapper + ' .ins-slider-prev',
            contentWrapper: '.ins-content-wrapper-' + camp.id,
            productImageBox: mainWrapper + ' .ins-product-box .ins-image-box',
            addToCartText: mainWrapper + ' .add-to-cart-text',
            addToCartIcon: mainWrapper + ' .ins-add-to-cart-icon',
            addToCart: mainWrapper + ' .ins-add-product-to-cart-button',
            productAttributesAndAddToCartWrapper: mainWrapper + ' .wrap-product-attributes-and-add-to-cart',
            innerProductWrapper: mainWrapper + ' .ins-web-smart-recommender-inner-box',
            productNameWrapper: mainWrapper + ' .ins-product-name-container',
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
var sliderInit = function (callback) {
    setSliderConfig();

    var settings = templateConfig.sliderConfig.settings;
    var elements = templateConfig.sliderConfig.elements;
    var smartRecommenderSlider = smartRecommender.sliderManager();

    smartRecommenderSlider.setDimensions = function () {
        var recommenderWrapperWidth = Insider.dom(elements.contentWrapper).width();
        var customItemCount = settings.isResponsiveMode
            ? settings.windowItemCount
            : ((recommenderWrapperWidth - 2 * settings.padding) /
                (settings.eachItemWidth + settings.betweenItemMargin));
        var itemCount = (Math.abs(customItemCount) > settings.feedSize
            ? settings.feedSize
            : customItemCount).toString();
        var eachItemWidth = settings.isResponsiveMode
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
                .attr('style', 'width:' + settings.productNameWidth + ' !important');
        }

        if (smartRecommenderSlider.isMultipleRow()) {
            Insider.dom(elements.ul).width('100%').addClass(settings.multipleRowClass);
            Insider.dom(elements.arrowWrapper).remove();
            var maxVisibleProductCount = Math.floor(settings.windowItemCount) *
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

    /* OPT-190372 START */
    smartRecommenderSlider.setCustomImageSliderEvents = () => {
        const { customSliderContainer, sliderTrack, sliderContainer } = templateConfig.classes;
        const { productWrapper, imageNextArrow, imagePrevArrow, productRedirectLink, productItem } =
            templateConfig.selectors;

        Insider.dom(`.${ customSliderContainer }`).each((index, containerElement) => {
            const $container = Insider.dom(containerElement);
            const $track = $container.find(`.${ sliderTrack }`);
            const $slides = $track.find(`.${ sliderContainer }`);
            const $sliderWrapper = $container.closest(productWrapper);
            const $nextElement = $sliderWrapper.find(imageNextArrow);
            const $prevElement = $sliderWrapper.find(imagePrevArrow);

            if (!$track.length || !$slides.length) {
                return;
            }

            let isDragging = false;
            let isMoved = false;
            let startX = 0;
            let currentTranslate = 0;
            let prevTranslate = 0;
            let animationID = 0;
            let currentIndex = 0;

            const campScoped = `${ index }:${ camp.id }`;
            const getX = (e) => e.pageX;

            const setSliderPosition = () => {
                $track.css('transform', `translateX(${ currentTranslate }px)`);
            };

            const animate = () => {
                setSliderPosition();

                if (isDragging) {
                    animationID = requestAnimationFrame(animate);
                }
            };

            const finishDrag = () => {
                cancelAnimationFrame(animationID);
                isDragging = false;

                const movedBy = currentTranslate - prevTranslate;

                if (movedBy < -20 && currentIndex < $slides.length - 1) {
                    currentIndex++;
                } else if (movedBy > 20 && currentIndex > 0) {
                    currentIndex--;
                }

                currentTranslate = -currentIndex * $container.width();
                prevTranslate = currentTranslate;

                $track.css({
                    transition: 'transform 0.4s ease',
                    transform: `translateX(${ currentTranslate - (currentIndex * 0.5) }px)`
                });
            };

            const updatePosition = () => {
                cancelAnimationFrame(animationID);
                isDragging = false;

                currentTranslate = -currentIndex * $container.width();
                prevTranslate = currentTranslate;

                $track.css({
                    transition: 'transform 0.4s ease',
                    transform: `translateX(${ currentTranslate - (currentIndex * 0.5) }px)`
                });
            };

            currentTranslate = -currentIndex * $container.width();
            prevTranslate = currentTranslate;
            setSliderPosition();

            Insider.eventManager.off(`mousedown.slider:${ campScoped }`, containerElement).
                on(`mousedown.slider:${ campScoped }`, containerElement, (e) => {
                    const isArrowClicked = Insider.dom(e.target).closest(imageNextArrow).length > 0 ||
                           Insider.dom(e.target).closest(imagePrevArrow).length > 0;

                    if (isArrowClicked) {
                        return;
                    }

                    isDragging = true;
                    isMoved = false;
                    startX = getX(e);
                    animationID = requestAnimationFrame(animate);
                    $track.css('transition', 'none');
                    e.preventDefault();
                });

            Insider.eventManager.off(`mousemove.slider:${ campScoped }`, document).
                on(`mousemove.slider:${ campScoped }`, document, (event) => {
                    if (!isDragging) {
                        return;
                    }

                    const currentX = getX(event);
                    const delta = currentX - startX;

                    if (Math.abs(delta) > 5) {
                        isMoved = true;
                    }

                    currentTranslate = prevTranslate + delta;
                });

            Insider.eventManager.off(`mouseup.slider:${ campScoped }`, document).
                on(`mouseup.slider:${ campScoped }`, document, () => {
                    if (!isDragging) {
                        return;
                    }

                    finishDrag();
                });

            Insider.eventManager.off(`click.slider:${ campScoped }`, $container).
                on(`click.slider:${ campScoped }`, $container, (event) => {
                    const isArrowClicked = Insider.dom(event.target).closest('i').length > 0;

                    if (!isMoved && !isArrowClicked) {
                        Insider.dom(event.target).closest(productItem).find(productRedirectLink).click();
                    }
                });

            Insider.eventManager.off(`click.next:arrow:${ campScoped }`, $nextElement)
                .on(`click.next:arrow:${ campScoped }`, $nextElement, () => {
                    if (currentIndex < $slides.length - 1) {
                        currentIndex++;

                        updatePosition();
                    }
                });

            Insider.eventManager.off(`click.prev:arrow:${ campScoped }`, $prevElement)
                .on(`click.prev:arrow:${ campScoped }`, $prevElement, () => {
                    if (currentIndex > 0) {
                        currentIndex--;

                        updatePosition();
                    }
                });
        });
    };
    /* OPT-190372 END */

    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindWebEvents();
        smartRecommenderSlider.checkRtlStatus();
        smartRecommenderSlider.setCustomImageSliderEvents(); /* OPT-190372 */

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.construct();

    if (callback instanceof Function) {
        callback(smartRecommenderSlider);
    }

    return smartRecommenderSlider;
};

templateConfig.functions = {
    sliderInit: sliderInit,
    cloneProductDivJs: new Function(''),
    setSliderConfig: setSliderConfig,
};

var templateInit = function () {
    smartRecommender = new Insider.campaign.smartRecommender();

    smartRecommender.init(templateConfig);
    
    const { productWrapper, sliderArrows, submitCartWrapper } = templateConfig.selectors;
    
    /*arrow*/
    Insider.fns.onElementLoaded(`${ productWrapper }:visible`, () => {
        const displayType = Insider.dom(productWrapper).length <= 4 ? 'none' : 'block';

        Insider.dom(sliderArrows).css('display', displayType, 'important');
    }).listen(100); /* arrow */
};

if (typeof Insider.campaign.smartRecommender === 'undefined') {
    Insider.request.script({
        charset: 'UTF-8',
        src: Insider.__external.EITRI_URL + 'ins-smart-recommender.js',
        success: templateInit,
    });
} else {
    templateInit();
}

Insider.eventManager.on('framelessInited' + camp.id, templateInit);

/* OPT-173998 START */
const { productItem, productBox } = templateConfig.selectors;

Insider.eventManager.once(`click.redirect:product:${ camp.id }`,
    `${ productItem } ${ productBox }`, (event) => {
        Insider.dom(event.currentTarget).click();
    });

Insider.eventManager.once(`resize.listen:change:${ camp.id }`, window, Insider.fns.throttle(() => {
    Insider.eventManager.dispatch(`framelessInited${ camp.id }`);
}, 330));
/* OPT-173998 END */