let smartRecommender;
const mainWrapper = `.ins-preview-wrapper-${ camp.id } .ins-web-smart-recommender-main-wrapper`;
/* OPT-201193 START */
const clubPriceText = 'Club Price';
const currency = Insider.systemRules.call('getCurrency');
/* OPT-201193 END */

const templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        /* OPT-201193 START */
        discountColor: 'ins-discount-color',
        clubPrice: 'ins-club-price',
        /* OPT-201193 END */
        customHideClass: 'ins-custom-hide', /* OPT-204057 */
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
        /* OPT-201193 START */
        discountPrice: '[data-element-name="Sale Price"] .ins-product-price',
        originalPrice: '[data-element-name="Original Price"] .ins-product-price',
        /* OPT-201193 END */
        /* OPT-204057 START */
        starRatingWrapper: '.ins-custom-star-rating-wrapper',
        customFilledStars: '.ins-custom-filled-stars',
        reviewCount: '.ins-custom-review-count',
        customProductBadge: '.ins-custom-product-badge',
        /* OPT-204057 END */
        /* OPT-205974 START */
        addToCartButtonContainer: '#ins-layout-block-wrapper-175059319530810',
        goToProductButtonContainer: '#ins-layout-block-wrapper-17591273673490',
        elementWrap: '#ins-wrap-block-1755188016463010', /* OPT-208295 */
        /* OPT-205974 END */
        /* OPT-210240 START */
        clubPriceWrapper: '#ins-dynamic-text-1755188016463100',
        discountPriceWrapper: '#ins-wrap-block-1755188016463000',
        priceWrapper: '#price-1755188016463010',
        /* OPT-210240 END */
    },
    settings: {
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
        newTab: '#{{Open In New Tab}}',
    },
    /* OPT-201193 START */
    hooks: {
        /* OPT-205974 START */
        getEndpoint: {
            self() {
                return `${ this.getEndpoint() }&getGroupProducts=true`;
            }
        },
        /* OPT-205974 END */
        fillGeneralProductContent: {
            after(product) {
                /* OPT-205974 START */
                const {
                    price: salePrice, group_products,
                    product_attributes: { club_price: clubPrice, review_count, stars, badges_v2,
                        regular_price: price } /* OPT-208295 */
                } = product;
                const {
                    selectors: { discountPrice, originalPrice, clubPriceWrapper, starRatingWrapper, reviewCount,
                        customFilledStars, customProductBadge, goToProductButtonContainer,
                        elementWrap, discountPriceWrapper, priceWrapper },
                    classes: { clubPrice: clubPriceClass, discountColor, customHideClass } /* OPT-210240 */
                } = templateConfig;
                /* OPT-205974 END */

                const $itemContainer = this.global.itemContainer;
                const $discount = $itemContainer.find(discountPrice);
                const $price = $itemContainer.find(originalPrice);
                const $clubPrice = $itemContainer.find(clubPriceWrapper);
                const $priceParent = $price.parents(elementWrap); /* OPT-208295 */

                $discount.text($discount.text().replace(/\s/g, ''));
                $price.text(price); /* OPT-208295 */

                if (clubPrice) {
                    const clubPriceHTML = `<span class="${ clubPriceClass }">${ clubPriceText }</span>`;

                    $clubPrice.find('p').append(clubPriceHTML);
                    $itemContainer.find(priceWrapper).css('display', 'none', 'important'); /* OPT-210240 */
                } else {
                    $clubPrice.find(`.${ clubPriceClass }`).remove();

                    if (salePrice[currency] !== Number(price.replace('$', '')) && price !== '') { /* OPT-208295 */
                        const supHTML = '<sup>^</sup>';

                        $discount.append(supHTML).addClass(discountColor);
                        $priceParent.css('display', 'flex', 'important'); /* OPT-208295 */
                    } else {
                        $discount.removeClass(discountColor).find('sup').remove();
                        $priceParent.css('display', 'none', 'important'); /* OPT-208295 */
                        $itemContainer.find(discountPriceWrapper).css('display', 'none', 'important');
                    }

                    $itemContainer.find(discountPriceWrapper).css('display', 'block', 'important');
                    $itemContainer.find(priceWrapper).css('display', 'block', 'important'); /* OPT-210240 */
                }

                /* OPT-204057 START */
                const starRatingCount = Number(stars?.split('@star-attribute')?.[0]);

                if (starRatingCount) {
                    const starPercentage = starRatingCount.toFixed(2);

                    $itemContainer.find(starRatingWrapper).removeClass(customHideClass);
                    $itemContainer.find(customFilledStars).css('width', `${ starPercentage }%`);
                    $itemContainer.find(reviewCount).text(`(${ review_count })`);
                } else {
                    $itemContainer.find(starRatingWrapper).addClass(customHideClass);
                }

                const $badgeElement = $itemContainer.find(customProductBadge);

                const badgeFiller = (text, textColor, backgroundColor) => {
                    $badgeElement.removeClass(customHideClass).text(text)
                        .css({
                            'color': textColor,
                            'background-color': backgroundColor,
                        });
                };

                if (!Insider.fns.isEmptyArray(badges_v2)) {
                    const exclusiveBadge = badges_v2.find((badge) =>
                        Insider.fns.has(Insider.fns.parse(badge).text, 'Online Exclusive'));
                    const percentageBadge = badges_v2.find((badge) =>
                        Insider.fns.has(Insider.fns.parse(badge).text, '%'));
                    const otherBadge = badges_v2[0];

                    if (exclusiveBadge) {
                        const { text, textColor, backgroundColor } = Insider.fns.parse(exclusiveBadge);

                        badgeFiller(text.replaceAll('- Delivery Only', '').trim(), textColor, backgroundColor);
                    } else if (percentageBadge) {
                        const { text, textColor, backgroundColor } = Insider.fns.parse(percentageBadge);

                        badgeFiller(text, textColor, backgroundColor);
                    } else if (otherBadge) {
                        const { text, textColor, backgroundColor } = Insider.fns.parse(otherBadge);

                        badgeFiller(text, textColor, backgroundColor);
                    } else {
                        $badgeElement.addClass(customHideClass).text('');
                    }
                } else {
                    $badgeElement.addClass(customHideClass).text('');
                }
                /* OPT-204057 END */

                /* OPT-205974 START */
                const $goToProductButtonContainer = $itemContainer.find(goToProductButtonContainer);

                if (Insider.fns.isArray(group_products) && group_products.length === 1) {
                    $goToProductButtonContainer.addClass(customHideClass);
                } else {
                    $goToProductButtonContainer.removeClass(customHideClass);
                }
                /* OPT-205974 END */
            }
        },
    },
    /* OPT-201193 END */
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
        const recommenderWrapperWidth = Insider.dom(elements.contentWrapper).width() - 30; /* OPT-201193 */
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

        Insider.dom(elements.productImageBox).height(eachItemWidth); /* OPT-201193 */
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

        /* OPT-204057 START */
        const dotConfig = {
            variationId: camp.id,
            windowItemCount: settings.windowItemCount,
            dotSlidingItemCount: settings.slidingItemCount,
            dotWidth: '58px',
            dotHeight: '6px',
            dotBorderRadius: '30px',
            dotMargin: '0',
            dotBackgroundColor: '#f7951d',
            dotActiveBackgroundColor: '#369be0',
            dotHoverBackgroundColor: '#f16722',
            dotOpacity: '1',
            dotHoverOpacity: '1',
            dotBorder: 'none',
            dotActiveBorder: 'none',
            dotTransition: 'all 0.3s ease',
            containerTextAlign: 'center',
            containerPadding: '10px 0',
            containerMargin: '10px auto 15px',
            containerBackgroundColor: 'transparent',
            enableTouch: true,
            touchThreshold: 50,
            autoSlide: false,
            autoSlideInterval: 2000,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            pauseOnHover: true,
            defaultItemWidth: 200,
            resizeDebounceDelay: 100,
            minimumMobileDotSize: 12,
            mobileSizeIncrease: 2,
            isAutoFit: '#{{Responsive Design}}' === 'true'
        };

        if (Insider.__external.SmartRecommenderDotNavigation) {
            Insider.__external.SmartRecommenderDotNavigation(dotConfig);
        } else {
            Insider.logger.log('Insider.__external.SmartRecommenderDotNavigation is not available');
        }
        /* OPT-204057 END */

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