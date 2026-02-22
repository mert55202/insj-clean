let smartRecommender;
const mainWrapper = `.ins-preview-wrapper-${ camp.id } .ins-web-smart-recommender-main-wrapper`;
const templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        /* OPT-190797 START */
        insHide: 'ins-hide',
        insCustomAddToCart: 'ins-custom-add-to-cart',
        insCustomImageGalleryArrowLeft: 'ins-custom-image-gallery-arrow-left',
        insCustomImageArea: 'ins-custom-image-area',
        insAvailable: 'ins-available', /* OPT-193622 */
        /* OPT-190797 END */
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
        /* OPT-190797 START */
        leftTopTag: '.ins-custom-left-top-tag',
        leftBottomTag: '.ins-custom-left-bottom-tag',
        colorPallet: '.ins-custom-color-pallet',
        colorPalletWrapper: '.ins-custom-color-pallet-wrapper',
        colorCount: '.ins-custom-color-count',
        discountBadge: '.ins-custom-discount-badge',
        addToCart: '.ins-custom-add-to-cart',
        customAddToCartWrapper: '.ins-custom-add-to-cart-wrapper',
        productLink: '.ins-element-link',
        discountBadgeWrapper: '.ins-custom-discount-wrapper', /* OPT-193622 */
        insCustomImageGallery: '.ins-custom-image-gallery',
        insCustomImageGalleryArrows: '.ins-custom-image-gallery-arrows',
        insCustomImageGalleryArrowLeft: '.ins-custom-image-gallery-arrow-left',
        insCustomImageGalleryArrowRight: '.ins-custom-image-gallery-arrow-right',
        insCustomImageArea: '.ins-custom-image-area',
        boxItem: '.ins-web-smart-recommender-box-item',
        /* OPT-190797 END */
    },
    settings: {
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
        newTab: '#{{Open In New Tab}}',
    },
    /* OPT-190797 START */
    hooks: {
        fillGeneralProductContent: {
            after(item) {
                const $container = this.global.itemContainer;
                const { color_pallets, left_top_tag, right_bottom_tag, stock_variants_v2,
                    basket_price, product_image_links } = item.product_attributes; /* OPT-193622 */
                const { insHide, insCustomAddToCart, insCustomImageArea, insAvailable } = templateConfig.classes; /* OPT-193622 */
                const { leftTopTag, leftBottomTag, colorPalletWrapper, colorCount, discountBadge,
                    customAddToCartWrapper, colorPallet: colorPalletSelector,
                    discountBadgeWrapper, insCustomImageGallery } = templateConfig.selectors;
                const additionalImageLinks = product_image_links ?? [];
                const stockVariantsV2 = Insider.fns.parse(stock_variants_v2);
                const $leftTopTag = $container.find(leftTopTag);
                const $leftBottomTag = $container.find(leftBottomTag);
                const $colorPalletWrapper = $container.find(colorPalletWrapper);
                const $colorCount = $container.find(colorCount);
                const $discountBadge = $container.find(discountBadge);
                const $discountBadgeWrapper = $container.find(discountBadgeWrapper);

                if (additionalImageLinks.length > 0) {
                    const imageElements = additionalImageLinks.map((imageUrl) =>
                        `<img class="${ insCustomImageArea } ${ insHide }" src="${ imageUrl }">`).join('');

                    $container.find(insCustomImageGallery).html('').append(imageElements);
                }

                if (left_top_tag) {
                    $leftTopTag.text(left_top_tag);
                } else {
                    $leftTopTag.addClass(insHide);
                }

                if (right_bottom_tag) {
                    $leftBottomTag.text(right_bottom_tag);
                } else {
                    $leftBottomTag.addClass(insHide);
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

                /* OPT-193622 START */
                const sizeButtonsHtml = Insider.fns.keys(stockVariantsV2).map((size) => {
                    const isAvailable = stockVariantsV2[size].available;
                    const isAvailableClass = isAvailable ? '' : insAvailable;

                    return `
                    <div class="${ insCustomAddToCart } ${ isAvailableClass }" data-variant-id="${ stockVariantsV2[size].id }"> 
                        ${ size }
                    </div>`;
                }).join('');
                /* OPT-193622 END */

                $container.find(customAddToCartWrapper).html(sizeButtonsHtml);

                if (basket_price) {
                    $discountBadgeWrapper.removeClass(insHide);

                    $discountBadge.html(`SEPETTE ${ basket_price }`);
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

    /* OPT-190797 START */
    setEvents();

    const isBindWebEvents = Insider.fns.keys(Insider.eventManager.namespaces).some((item) =>
        Insider.fns.has(item, `click.ins-slider-prev-${ camp.id }`));

    if (!isBindWebEvents) {
        smartRecommenderSlider.bindMobileEvents();
    }
    /* OPT-190797 END */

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
    const { productWrapper, colorPalletWrapper, addToCart, productLink, customAddToCartWrapper,
        insCustomImageGallery, insCustomImageGalleryArrows, insCustomImageGalleryArrowLeft,
        insCustomImageGalleryArrowRight, insCustomImageArea, boxItem } = templateConfig.selectors;
    const { insHide, insCustomImageGalleryArrowLeft: leftArrow } = templateConfig.classes;

    Insider.eventManager.once(`click.color:pallet:${ camp.id }`, colorPalletWrapper, (event) => {
        Insider.dom(event.currentTarget).closest('li').find(productLink).click();
    });

    Insider.eventManager.once(`click.custom:image:arrow:${ camp.id }`,
        `${ insCustomImageGalleryArrowLeft }, ${ insCustomImageGalleryArrowRight }`, (event) => {
            const currentTarget = Insider.dom(event.currentTarget);
            const galleryWrapper = currentTarget.closest(boxItem).find(insCustomImageGallery);
            const images = galleryWrapper.find(insCustomImageArea);
            const currentImage = galleryWrapper.find(`${ insCustomImageArea }:not(.ins-hide)`);
            let nextImage;

            if (currentTarget.hasClass(leftArrow)) {
                nextImage = currentImage.prev(insCustomImageArea);

                if (nextImage.length === 0) {
                    nextImage = images.last();
                }
            } else {
                nextImage = currentImage.next(insCustomImageArea);

                if (nextImage.length === 0) {
                    nextImage = images.first();
                }
            }

            currentImage.addClass(insHide);
            nextImage.removeClass(insHide);
        });

    Insider.eventManager.once(`mouseover.show:custom:size:select:${ camp.id }`, productWrapper, (event) => {
        const $currentTarget = Insider.dom(event.currentTarget);

        $currentTarget.closest('li').find(customAddToCartWrapper).removeClass(insHide);

        if ($currentTarget.find(insCustomImageArea).length > 0) {
            $currentTarget.find(insCustomImageGallery).removeClass(insHide);
            $currentTarget.find(insCustomImageArea).first().removeClass(insHide);

            if ($currentTarget.find(insCustomImageArea).length > 1) {
                $currentTarget.find(insCustomImageGalleryArrows).removeClass(insHide);
            }
        }
    });

    Insider.eventManager.once(`mouseout.show:custom:size:select:${ camp.id }`, productWrapper, (event) => {
        const $currentTarget = Insider.dom(event.currentTarget);

        $currentTarget.find(insCustomImageArea).addClass(insHide);
        $currentTarget.closest('li').find(customAddToCartWrapper).addClass(insHide);
        $currentTarget.find(insCustomImageGallery).addClass(insHide);
        $currentTarget.find(insCustomImageGalleryArrows).addClass(insHide);
    });

    Insider.eventManager.once(`click.add:to:cart:${ camp.id }`, addToCart, (event) => {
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

/* OPT-190797 START */
((self) => {
    const $previewSelector = `.ins-preview-wrapper-${ camp.id }`;
    const $element = Insider.dom(`${ $previewSelector } .ins-web-smart-recommender-body`);
    let xDown;
    let yDown;

    const touchEvents = {
        touchstart: (event) => {
            const touch = Insider.browser.isDesktop() ? event.originalEvent : event.originalEvent.touches[0];

            xDown = touch.clientX;
            yDown = touch.clientY;
        },
        touchmove: (event) => {
            const touch = Insider.browser.isDesktop() ? event.originalEvent : event.originalEvent.touches[0];
            const xUp = touch.clientX;
            const yUp = touch.clientY;
            const xDiff = xDown - xUp;
            const yDiff = yDown - yUp;

            if (!xDown || !yDown) {
                return;
            }

            if (Math.abs(xDiff) > Math.abs(yDiff) && Math.abs(yDiff) < 10) {
                event.preventDefault();

                if (xDiff > 0) {
                    Insider.dom(`${ $previewSelector } .ins-slider-next`).click();
                } else {
                    Insider.dom(`${ $previewSelector } .ins-slider-prev`).click();
                }
            }

            xDown = null;
            yDown = null;
        }
    };

    const events = touchEvents;

    self.init = () => {
        self.bindEvents();
    };

    self.bindEvents = () => {
        Insider.eventManager.once(`mousedown.ins:web:slide${ camp.id }`, $element, events.touchstart);
        Insider.eventManager.once(`mousemove.ins:web:slide${ camp.id }`, $element, events.touchmove);
    };

    self.init();
})({});
/* OPT-190797 END */




























