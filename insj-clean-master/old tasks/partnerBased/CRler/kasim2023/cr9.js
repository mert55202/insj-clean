var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';
/* OPT-138016 START */
const categorySelector = '.ccl-categories-link';
const activeCategorySelector = `${ categorySelector }.active`;
/* OPT-138016 END */

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none'
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: mainWrapper + ' .ins-web-smart-recommender-body',
        productWrapper: mainWrapper + ' .ins-web-smart-recommender-box-item',
        innerProductWrapper: mainWrapper + ' .ins-web-smart-recommender-inner-box',
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: mainWrapper + ' .ins-add-to-cart-wrapper, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToCartContent: mainWrapper + ' .ins-product-add-to-cart',
        goToProductWrapper: mainWrapper + ' .ins-go-to-product-button',
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-138016 START */
    hooks: {
        fillGeneralProductContent: {
            after(item) {
                const { brand } = item;
                /* OPT-139218 START */
                const review_rating = item.rating;
                const { review_count } = item.product_attributes;
                /* OPT-139218 END */
                const $productName = this.global.itemContainer.find('.ins-product-name');
                const productNames = $productName.text().split(brand);
                const $pdpArea = this.global.itemContainer.find('.ins-pdp-rating-area');

                if (review_count && review_rating) {
                    $pdpArea.find('.calculate-rating').attr('data-rating', review_rating);
                    $pdpArea.find('.readstars').text(review_rating.toFixed(1));

                    const ratingCountText = `(${ review_count } Değerlendirme )`;

                    $pdpArea.find('a').text(ratingCountText);
                    $pdpArea.find('.ins-smart-recommender-rating').css('display', 'flex', 'important');
                } else {
                    $pdpArea.find('.ins-smart-recommender-rating').css('display', 'none', 'important');
                }

                if (productNames[1]) {
                    const productNameHtml = `<strong>${ brand }</strong>${ productNames[1] }`;

                    $productName.html(productNameHtml);
                }
            }
        },
        getEndpoint: {
            self() {
                if (Insider.dom(activeCategorySelector).exists()
                    && Insider.dom(activeCategorySelector).text() !== 'Çok Satanlar') {
                    let activeCategory =  Insider.dom(activeCategorySelector).text();

                    /* QH-142005 START */
                    let filterOperator = '=';

                    switch (activeCategory) {
                        case 'Küçük Ev Aletleri':
                            activeCategory = 'Ev Aletleri';
                            filterOperator = '~';
                            break;

                        case 'Telefon':
                            activeCategory = 'Cep Telefonu';
                            break;

                        case 'Bilgisayar':
                            activeCategory = 'Laptop, Notebook';
                            break;

                        case 'Televizyon':
                            activeCategory = 'Televizyon';
                            break;

                        default:
                            filterOperator = '~';
                            break;
                    }

                    return `${ this.getEndpoint() }&filter=([category][${ filterOperator }][${ activeCategory }])&`;
                    /* QH-142005 END */
                }

                return this.getEndpoint();
            }
        }
    }
    /* OPT-138016 END */
};

var setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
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
            /* OPT-138016 START */
            nextActiveArrow: `${ mainWrapper } .ins-slider-next svg:not(.ins-passive-arrow)`,
            nextPassiveArrow: `${ mainWrapper } .ins-slider-next svg.ins-passive-arrow`,
            backActiveArrow: `${ mainWrapper } .ins-slider-prev svg:not(.ins-passive-arrow)`,
            backPassiveArrow: `${ mainWrapper } .ins-slider-prev svg.ins-passive-arrow`,
            /* OPT-138016 START */
        },
        settings: {
            betweenItemMargin: Number('#{{Product Margin}}') * 2,
            eachItemWidth: Number('#{{Product Area.Width}}') || 180,
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount: Number('#{{Display Product Number}}'),
            numberOfRows: Number('#{{Number of Rows}}'),
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            sizeWidth: '#{{Size.Width}}',
            imageAreaHeight: '#{{Image Area.Height}}' || '200px',
            addToCartButtonWidth: '#{{Add to Cart Size.Width}}',
            addToCartButtonHeight: '#{{Add to Cart Size.Height}}' || '32px',
            goToProductButtonHeight: '#{{Go to Product.Height}}' || '32px',
            productNameWidth: '#{{Product Name Area.Width}}px' || '100%',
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
var sliderInit = function (callback) {
    setSliderConfig();

    var settings = templateConfig.sliderConfig.settings;
    var elements = templateConfig.sliderConfig.elements;
    var smartRecommenderSlider = smartRecommender.sliderManager();

    smartRecommenderSlider.setDimensions = function () {
        var recommenderWrapperWidth = Number(settings.sizeWidth) || Insider.dom(elements.contentWrapper).width();
        var windowItemCount = settings.isResponsiveMode ?
            settings.windowItemCount :
            (recommenderWrapperWidth / (settings.eachItemWidth + settings.betweenItemMargin));
        var eachItemWidth = (recommenderWrapperWidth / windowItemCount) - settings.betweenItemMargin;

        smartRecommenderSlider.setSetting('windowItemCount', windowItemCount);
        smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

        Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
        /* OPT-138016 START */
        setTimeout(() => {
            Insider.dom(elements.productImageBox).height( Insider.dom(elements.productImageBox).width());
        }, 500);
        /* OPT-138016 END */
        // Shows up images in here to prevent multiple image request on network
        Insider.dom(elements.productImageBox).css('display', 'flex');
        Insider.dom(templateConfig.selectors.productWrapper).width(eachItemWidth);
        Insider.dom(elements.ul).width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount);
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
        var isAddToCartButtonVisible = Insider.dom(elements.addToCart).visible().length > 0;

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

    /* OPT-138016 START */
    smartRecommenderSlider.checkArrowButtons = () => {
        const currentItem = Number(Insider.dom(elements.ul).attr('data-current'));

        if (currentItem < settings.itemCount - settings.windowItemCount) {
            Insider.dom(elements.nextActiveArrow).show();
            Insider.dom(elements.nextPassiveArrow).hide();
        } else if (!settings.isLoopActive) {
            Insider.dom(elements.nextActiveArrow).hide();
            Insider.dom(elements.nextPassiveArrow).show();
        }

        if (currentItem > 0) {
            Insider.dom(elements.backActiveArrow).show();
            Insider.dom(elements.backPassiveArrow).hide();
        } else if (!settings.isLoopActive) {
            Insider.dom(elements.backActiveArrow).hide();
            Insider.dom(elements.backPassiveArrow).show();
        }
    };
    /* OPT-138016 END */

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
    setSliderConfig: setSliderConfig
};

var templateInit = function () {
    smartRecommender = new Insider.campaign.smartRecommender();

    smartRecommender.init(templateConfig);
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

/* OPT-138016 START */
Insider.eventManager.once(`click.categories:link:${ camp.id }`, categorySelector, () => {
    setTimeout(() => {
        templateInit();

        Insider.eventManager.on(`framelessInited${ camp.id }`);
    }, 500);
});
/* OPT-138016 END */














