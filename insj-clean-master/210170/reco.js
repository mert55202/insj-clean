let smartRecommender;

const selectedPlatform = Insider.fns.isUndefined(camp.selectedPlatform)
    ? Insider.browser.getPlatform()
    : camp.selectedPlatform;
const mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper .ins-responsive-banner-layout-container[data-platform="' + selectedPlatform + '"]';
const currency = Insider.systemRules.call('getCurrency'); /* OPT-210170 */

const templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: `${mainWrapper} .ins-web-smart-recommender-body`,
        productWrapper: `${mainWrapper} .ins-web-smart-recommender-body .ins-web-smart-recommender-box-item`,
        productItem: `${mainWrapper} .ins-web-smart-recommender-box-item .ins-product-content`,
        innerProductWrapper: `${mainWrapper} .ins-web-smart-recommender-inner-box`,
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: `${mainWrapper} .ins-add-to-cart-wrapper, ${mainWrapper} .ins-clone-product-div-button`,
        addToWishlistWrapper: `${mainWrapper} .ins-add-to-wishlist, ${mainWrapper} .ins-clone-product-div-button`,
        addToCartContent: `${mainWrapper} .ins-product-add-to-cart`,
        goToProductWrapper: `${mainWrapper} .ins-go-to-product-button`,
        productImageIconButtonMouseEventTarget: `${mainWrapper} .ins-product-image-button .ins-mouse-event-target`,
        dropdownContainer: `${mainWrapper} .ins-product-dropdown-container`,
        productCardDesigner: `${mainWrapper} .ins-product-card-designer`,
        productCardDesignerItem: `${mainWrapper} .ins-product-card-designer > .ins-web-smart-recommender-box-item`,
        /* OPT-210170 START */
        promotionText: '.ins-promotion-text',
        memberPriceText: '.ins-custom-member-price span',
        promotionCountWrapper: '.ins-promotion-count',
        promotionCount: '.ins-promotion-count-text',
        promotionWrapper: '.ins-promotion-wrapper',
        ratingOn: '.ins-rating-on',
        reviewCount: '.ins-review-count',
        memberPrice: '.ins-member-price-wrapper',
        productPrice: '#price-1750928181019000 .ins-product-price',
        reviewWrapper: '.ins-review-wrapper',
        salePriceWrapper: '[data-element-name="Original Price"]',
        /* OPT-210170 END */
    },
    settings: {
        supportLayout: true,
        crossPlatform: true,
        newTab: '#{{Open In New Tab}}',
    },
    /* OPT-210170 START */
    hooks: {
        fillGeneralProductContent: {
            after(product) {
                const { promotions, member_price, star_rating, review_count } = product.product_attributes;
                const { price, original_price } = product;
                const { promotionText, memberPriceText, promotionCount, promotionWrapper, ratingOn,
                    reviewCount, memberPrice, productPrice, promotionCountWrapper,
                    reviewWrapper, salePriceWrapper } = templateConfig.selectors;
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
                    $itemContainer.find(reviewWrapper).css('visibility', 'hidden', 'important');
                } else {
                    $itemContainer.find(reviewWrapper).css('visibility', 'visible', 'important');
                }

                if (original_price[currency] === price[currency]) {
                    $itemContainer.find(salePriceWrapper).css('display', 'none', 'important');
                } else {
                    $itemContainer.find(salePriceWrapper).css('display', 'flex', 'important');
                }
            }
        }
    }
    /* OPT-210170 END */
};

const setSliderConfig = () => {
    templateConfig.sliderConfig = {
        elements: {
            previewWrapper: `.ins-preview-wrapper-${camp.id}`,
            singleProduct: 'ins-single-product',
            wrapper: `${mainWrapper} .ins-web-smart-recommender-body-wrapper`,
            ul: `${mainWrapper} .ins-web-smart-recommender-body`,
            arrowWrapper: `${mainWrapper} .ins-slider-arrow-wrapper`,
            next: `${mainWrapper} .ins-slider-next`,
            prev: `${mainWrapper} .ins-slider-prev`,
            contentWrapper: `.ins-content-wrapper-${camp.id}`,
            productImageBox: `${mainWrapper} .ins-product-box .ins-image-box`,
            addToCartText: `${mainWrapper} .add-to-cart-text`,
            addToCartIcon: `${mainWrapper} .ins-add-to-cart-icon`,
            addToCart: `${mainWrapper} .ins-add-product-to-cart-button`,
            productAttributesAndAddToCartWrapper: `${mainWrapper} .wrap-product-attributes-and-add-to-cart`,
            innerProductWrapper: `${mainWrapper} .ins-web-smart-recommender-inner-box`,
            productNameWrapper: `${mainWrapper} .ins-product-name-container`,
        },
        settings: {
            betweenItemMargin: Number('#{{Card Spacing}}'),
            eachItemWidth: Number('#{{Card Width}}'),
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount:
                Number('#{{Display Product Number}}')
                || Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
            padding: Number('#{{Padding}}'),
            numberOfRows: '1',
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            isArrowEnabled: '#{{Navigation Arrows}}' === 'true',
            showLastCardPartially: '#{{Show Last Card Partially}}' === 'true',
            widgetSize: '#{{Widget Size}}',
            productCardDimensions: '#{{Product Dimensions}}',
            imageAreaHeight: '200px',
            productNameWidth: '100%',
            isArrowImage:
                Insider.dom(`${mainWrapper} .ins-slider-arrow-wrapper`).attr('data-arrow-image') === 'true',
            multipleRowClass: 'multiple-row',
            textActive: 'ins-add-to-cart-text-button-active',
            iconActive: 'ins-add-to-cart-icon-button-active',
            addToCartWithImageClass: 'ins-add-to-cart-button-with-image',
            responsiveModeActiveClass: 'ins-responsive-mode-active',
            arrowWrapperClass: 'ins-arrow-with-border',
            arrowWithBackgroundClass: 'ins-arrow-with-background',
            platforms: {
                web: {
                    betweenItemMargin: Number('#{{webCard Spacing}}'),
                    eachItemWidth: Number('#{{webCard Width}}'),
                    windowItemCount: Number('#{{webDisplay Product Number}}') || Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
                    padding: Number('#{{webPadding}}'),
                    isResponsiveMode: '#{{webResponsive Design}}' === 'true',
                    isArrowEnabled: '#{{webNavigation Arrows}}' === 'true',
                    showLastCardPartially: '#{{webShow Last Card Partially}}' === 'true',
                    slidingItemCount: Number('#{{webSliding Number}}') || 1,
                    isLoopActive: '#{{webSlider Loop}}' === 'true',
                },
                tablet: {
                    betweenItemMargin: {
                        portrait: Number('#{{tabletCard Spacing.portrait}}'),
                        landscape: Number('#{{tabletCard Spacing.landscape}}'),
                    },
                    eachItemWidth: {
                        portrait: Number('#{{tabletCard Width.portrait}}'),
                        landscape: Number('#{{tabletCard Width.landscape}}'),
                    },
                    windowItemCount: {
                        portrait: '#{{tabletDisplay Product Number.portrait}}' || Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
                        landscape: '#{{tabletDisplay Product Number.landscape}}' || Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
                    },
                    padding: {
                        portrait: Number('#{{tabletPadding.portrait}}'),
                        landscape: Number('#{{tabletPadding.landscape}}'),
                    },
                    isResponsiveMode: {
                        portrait: '#{{tabletResponsive Design.portrait}}' === 'true',
                        landscape: '#{{tabletResponsive Design.landscape}}' === 'true',
                    },
                    isArrowEnabled: {
                        portrait: '#{{tabletNavigation Arrows.portrait}}' === 'true',
                        landscape: '#{{tabletNavigation Arrows.landscape}}' === 'true',
                    },
                    showLastCardPartially: {
                        portrait: '#{{tabletShow Last Card Partially.portrait}}' === 'true',
                        landscape: '#{{tabletShow Last Card Partially.landscape}}' === 'true',
                    },
                    slidingItemCount: {
                        portrait: Number('#{{tabletSliding Number.portrait}}') || 1,
                        landscape: Number('#{{tabletSliding Number.landscape}}') || 1,
                    },
                    isLoopActive: {
                        portrait: '#{{tabletSlider Loop.portrait}}' === 'true',
                        landscape: '#{{tabletSlider Loop.landscape}}' === 'true',
                    },
                },
                mobile: {
                    betweenItemMargin: {
                        portrait: Number('#{{mobileCard Spacing.portrait}}'),
                        landscape: Number('#{{mobileCard Spacing.landscape}}'),
                    },
                    eachItemWidth: {
                        portrait: Number('#{{mobileCard Width.portrait}}'),
                        landscape: Number('#{{mobileCard Width.landscape}}'),
                    },
                    windowItemCount: {
                        portrait: '#{{mobileDisplay Product Number.portrait}}' || Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
                        landscape: '#{{mobileDisplay Product Number.landscape}}' || Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
                    },
                    padding: {
                        portrait: Number('#{{mobilePadding.portrait}}'),
                        landscape: Number('#{{mobilePadding.landscape}}'),
                    },
                    isResponsiveMode: {
                        portrait: '#{{mobileResponsive Design.portrait}}' === 'true',
                        landscape: '#{{mobileResponsive Design.landscape}}' === 'true',
                    },
                    isArrowEnabled: {
                        portrait: '#{{mobileNavigation Arrows.portrait}}' === 'true',
                        landscape: '#{{mobileNavigation Arrows.landscape}}' === 'true',
                    },
                    showLastCardPartially: {
                        portrait: '#{{mobileShow Last Card Partially.portrait}}' === 'true',
                        landscape: '#{{mobileShow Last Card Partially.landscape}}' === 'true',
                    },
                    slidingItemCount: {
                        portrait: Number('#{{mobileSliding Number.portrait}}') || 1,
                        landscape: Number('#{{mobileSliding Number.landscape}}') || 1,
                    },
                    isLoopActive: {
                        portrait: '#{{mobileSlider Loop.portrait}}' === 'true',
                        landscape: '#{{mobileSlider Loop.landscape}}' === 'true',
                    },
                },
            },
            supportLayout: true,
            crossPlatform: true,
            feedSize: Number(templateConfig.campaign.predictiveFeedSettings.feedSize),
        },
    };

    const smartRecommenderSlider = smartRecommender.sliderManager();

    templateConfig.sliderConfig = smartRecommenderSlider.setSliderConfigByPlatform();
};

const sliderInit = (callback) => {
    setSliderConfig();

    const smartRecommenderSlider = smartRecommender.sliderManager();

    smartRecommenderSlider.construct();

    if (callback instanceof Function) {
        callback(smartRecommenderSlider);
    }

    /* OPT-210170 START */
    const { slidingItemCount, windowItemCount } = templateConfig.sliderConfig.settings;

    Insider.dom(`${ templateConfig.sliderConfig.elements.previewWrapper } .ins-slider-dot-box`).remove();

    const configuration = {
        autoSlide: false,
        dotSlidingItemCount: slidingItemCount,
        variationId: camp.id,
        isLoopActive: '#{{Slider Loop}}',
        windowItemCount,
    };

    if (Insider.fns.isFunction(Insider.__external.AddSliderNavigation210170)) {
        new Insider.__external.AddSliderNavigation210170(configuration).init();
    } else {
        Insider.logger.log('Insider.__external.AddSliderNavigation210170 is not a function');
    }
    /* OPT-210170 END */

    return smartRecommenderSlider;
};

templateConfig.functions = {
    sliderInit,
    // eslint-disable-next-line no-new-func
    cloneProductDivJs: new Function(''),
    setSliderConfig,
};

const templateInit = () => {
    // eslint-disable-next-line new-cap
    smartRecommender = new Insider.campaign.smartRecommender();
    smartRecommender.init(templateConfig);
    smartRecommender.setOrientation();
};

const prepareTemplate = () => {
    if (typeof Insider.campaign.smartRecommender === 'undefined') {
        Insider.request.script({
            charset: 'UTF-8',
            src: `${Insider.__external.EITRI_URL}ins-smart-recommender.js`,
            success: templateInit,
        });
    } else {
        templateInit();
    }
};

prepareTemplate();
Insider.eventManager.on(`framelessInited${camp.id}`, prepareTemplate);














































