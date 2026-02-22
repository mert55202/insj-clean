var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';
const currency = Insider.systemRules.call('getCurrency'); /* OPT-210170 */


const templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        zoomAdjustmentClass: 'ins-zoom-adjustment',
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
        /* OPT-210270 START */
        promotionText: '.ins-promotion-text',
        memberPriceText: '.ins-custom-member-price span',
        promotionCountWrapper: '.ins-promotion-count',
        promotionCount: '.ins-promotion-count-text',
        promotionWrapper: '.ins-promotion-wrapper',
        ratingOn: '.ins-rating-on',
        reviewCount: '.ins-review-count',
        memberPrice: '.ins-member-price-wrapper',
        productPrice: '#price-1750928181019000 .ins-product-price',
        reviewWrapper: '.ins-review-wrapper'
        /* OPT-210270 END */
    },
    settings: {
        badgeStatus: '#{{Discount Badge}}' === 'block',
        supportLayout: true,
        newTab: '#{{Open In New Tab}}',
    },
    /* OPT-210270 START */
    hooks: {
        fillGeneralProductContent: {
            after(product) {
                const { promotions, member_price, star_rating, review_count } = product.product_attributes;
                const { promotionText, memberPriceText, promotionCount, promotionWrapper, ratingOn,
                    reviewCount, memberPrice, productPrice, promotionCountWrapper, reviewWrapper } = templateConfig.selectors;
                const { discount, url } = product;
                const $itemContainer = this.global.itemContainer;
                const promotionsCount = promotions.length;

                const normalizeReviewCount = (value) => (
                    /^\(\d+\)$/.test(value.trim()) ? value.trim() : `(${ value.replace(/[^\d]/g, '') })`);

                const normalizedReview = normalizeReviewCount(review_count);

                $itemContainer.find(ratingOn).css('width', `${ ((star_rating / 5) * 100 ?? 0) }%`);
                $itemContainer.find(reviewCount).text(`${ normalizedReview ?? 0 }`);
                $itemContainer.find(promotionText).text(promotions[0] ?? '');

                if (member_price) {
                    $itemContainer.find(memberPriceText).text(member_price);
                    $itemContainer.find(memberPrice).css('display', 'flex', 'important');
                } else {
                    $itemContainer.find(memberPrice).css('display', 'none', 'important');
                }

                if (discount[currency] > 0) {
                    $itemContainer.find(productPrice).css('color', '#C43338', 'important');
                } else {
                    $itemContainer.find(productPrice).css('color', '#141414', 'important');
                }

                $itemContainer.find(promotionCount)?.text(promotionsCount > 1 ? `+${ promotionsCount - 1 }` : '')
                    .attr('promotions', promotions).attr('url', url);

                if (promotionsCount < 1) {
                    $itemContainer.find(promotionWrapper).css('display', 'none', 'important');
                } else if (promotionsCount === 1) {
                    $itemContainer.find(promotionWrapper).css('display', 'flex', 'important');
                    $itemContainer.find(promotionCountWrapper).css('display', 'none', 'important');
                    $itemContainer.find(promotionText).css('width', '200px', 'important');
                } else {
                    $itemContainer.find(promotionWrapper).css('display', 'flex', 'important');
                    $itemContainer.find(promotionCountWrapper).css('display', 'flex', 'important');
                    $itemContainer.find(promotionText).css('width', '150px', 'important');
                }

                if (review_count === '') {
                    $itemContainer.find(reviewWrapper).css('display', 'none', 'important');
                } else {
                    $itemContainer.find(reviewWrapper).css('display', 'flex', 'important');
                }
            }
        }
    }
    /* OPT-210270 END */
};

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
            ? ((recommenderWrapperWidth - (2 * settings.padding) - ((itemCount - 1) * settings.betweenItemMargin)) /
            itemCount)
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

        /* OPT-198587 START */
        Insider.dom(`${ elements.previewWrapper } .ins-slider-dot-box`).remove();

        const configuration = {
            autoSlide: false,
            dotSlidingItemCount: settings.slidingItemCount,
            variationId: camp.id,
            isLoopActive: '#{{Slider Loop}}',
            windowItemCount: settings.windowItemCount,
        };

        if (Insider.fns.isFunction(Insider.__external.AddSliderNavigation198587)) {
            new Insider.__external.AddSliderNavigation198587(configuration).init();
        } else {
            Insider.logger.log('Insider.__external.AddSliderNavigation198587 is not a function');
        }
        /* OPT-198587 END */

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

    // /* OPT-198587 START */
    // smartRecommenderSlider.slideTo = function (newCurrentItem) {
    //     let newPosition = newCurrentItem * (settings.eachItemWidth + settings.betweenItemMargin);
    //     if (settings.supportLayout) {
    //         if (!settings.isResponsiveMode && newCurrentItem === settings.itemCount - settings.windowItemCount) {
    //             newPosition = newPosition + 2 * settings.padding - settings.betweenItemMargin;
    //         }

    //         if (newCurrentItem <= 0) {
    //             newCurrentItem = 0;
    //             newPosition = 0;
    //         }
    //     }

    //     let additonalTranslate;

    //     if (Insider.dom(elements.ul).attr('data-current') - newCurrentItem < 0) {
    //         additonalTranslate = 10;
    //     } else if (newCurrentItem === 0) {
    //         additonalTranslate = 0;
    //     } else {
    //         additonalTranslate = 20;
    //     }

    //     Insider.dom(elements.ul).attr('data-current', newCurrentItem);
    //     Insider.dom(elements.ul).css('transform', `translateX(-${ newPosition + additonalTranslate }px)`);

    //     smartRecommenderSlider.checkArrowButtons();

    //     return true;
    // };
    // /* OPT-198587 END */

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
    sliderInit: sliderInit,
    cloneProductDivJs: new Function(''),
    setSliderConfig: setSliderConfig,
};

var templateInit = function () {
    smartRecommender = new Insider.campaign.smartRecommender();

    smartRecommender.init(templateConfig);
};

var prepareTemplate = function () {
    if (typeof Insider.campaign.smartRecommender === 'undefined') {
        Insider.request.script({
            charset: 'UTF-8',
            src: Insider.__external.EITRI_URL + 'ins-smart-recommender.js',
            success: templateInit,
        });
    } else {
        templateInit();
    }
};

prepareTemplate();

Insider.eventManager.on('framelessInited' + camp.id, prepareTemplate);

/* OPT-210270 START */
const { promotionText } = templateConfig.selectors;
const { zoomAdjustmentClass } = templateConfig.classes;

Insider.eventManager.once(`resize.promotion:adjustment:${ camp.id }`, window, Insider.fns.debounce(() => {
    if (window.devicePixelRatio < 0.75) {
        if (!Insider.dom(promotionText).hasClass(zoomAdjustmentClass)) {
            Insider.dom(promotionText).addClass(zoomAdjustmentClass);
        }
    } else {
        Insider.dom(promotionText).removeClass(zoomAdjustmentClass);
    }
}, 250));

Insider.eventManager.dispatch('resize');
/* OPT-210270 END */
