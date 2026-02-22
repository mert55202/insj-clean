var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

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
    /* OPT-101295 START */
    hooks: {
        fillGeneralProductContent: {
            after: function (product) {
                var that = this;
                var prices = {
                    priceBeforeComma: ((product.price || {}).EUR || 0).toLocaleString().split('.')[0] || '',
                    priceAfterComma: ((product.price || {}).EUR || 0).toLocaleString().split('.')[1] || '-',
                    originalPriceBeforeComma: ((product.original_price || {}).EUR || 0).toLocaleString()
                        .split('.')[0] || '',
                    originalPriceAfterComma: ((product.original_price || {}).EUR || 0).toLocaleString()
                        .split('.')[1] || '-'
                };

                var productAttributes = {
                    productBrand: (product.product_attributes || {}).brand_name || '',
                    productID: (product.product_attributes || {}).brand_id || '',
                    taxDelivery: (product.product_attributes || {}).tax_shipping_delivery || '',
                    reviewCount: (product.product_attributes || {}).review_count || '',
                    starRating: (product.product_attributes || {}).star_rating || '',
                    badges: {
                        hasBestSellerBadge: (product.product_attributes || {}).best_seller || false,
                        hasStockSaleBadge: (product.product_attributes || {}).stock_sale || false,
                        hasPromoBadge: (product.product_attributes || {}).promo || false,
                    }
                };

                var bestSellerHTML =
                '<div class="ins-badge-wrapper">' +
                    '<div class="ins-badge bestseller">BESTSELLER</div>' +
                    '<div class="ins-badge promo">PROMO</div>' +
                    '<div class="ins-badge stocksale">STOCKSALE</div>' +
                '</div>';

                this.global.itemContainer.find('.ins-brand-name').text(productAttributes.productBrand);
                this.global.itemContainer.find('.ins-product-id').text(productAttributes.productID);
                this.global.itemContainer.find('.ins-tax-delivery').text(productAttributes.taxDelivery);
                this.global.itemContainer.find('.ins-price-before-comma').text(prices.priceBeforeComma + ',');
                this.global.itemContainer.find('.ins-price-after-comma').text(prices.priceAfterComma);
                this.global.itemContainer.find('.ins-discount-before-comma')
                    .text('€' + prices.originalPriceBeforeComma + ',');
                this.global.itemContainer.find('.ins-discount-after-comma').text(prices.originalPriceAfterComma);
                this.global.itemContainer.find('.ins-product-price, .ins-product-discount, .ins-badge-wrapper')
                    .remove();
                this.global.itemContainer.find('.ins-badge-container').append(bestSellerHTML);

                !productAttributes.badges.hasBestSellerBadge &&
                    this.global.itemContainer.find('.ins-badge.bestseller').remove();
                !productAttributes.badges.hasStockSaleBadge &&
                    this.global.itemContainer.find('.ins-badge.stocksale').remove();
                !productAttributes.badges.hasPromoBadge &&
                    this.global.itemContainer.find('.ins-badge.promo').remove();

                var stars = [];
                var starCount = Number(productAttributes.starRating) || 0;
                var starsSources = {
                    fullStar: '<img class="ins-full-star" src="https://image.useinsider.com/brouwland/defaultImageLibrary/fullStar-1664815328.png"></img>',
                    emptyStar: '<img class="ins-empty-star" src="https://image.useinsider.com/brouwland/defaultImageLibrary/emptyStar-1664815348.png"></img>',
                };

                this.global.itemContainer.find('.ins-full-star, .ins-empty-star').remove();

                if (starCount > 0) {
                    for (var i = 0; i <= 4; i++) {
                        if (starCount >= 1) {
                            stars.push(starsSources.fullStar);
                        } else {
                            stars.push(starsSources.emptyStar);
                        }

                        starCount -= 1;
                    }

                    stars.forEach(function (element) {
                        that.global.itemContainer.find('.ins-star-ratings').append(element);
                    });
                }

                this.global.itemContainer.find('.ins-review-count').text('').text(productAttributes.reviewCount);
            }
        }
    }
    /* OPT-101295 END */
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
            productNameWrapper: mainWrapper + ' .ins-product-name-container'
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
        Insider.dom(elements.productImageBox).height(settings.imageAreaHeight);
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

Insider.dom('.owl_outside').hide(); /* OPT-101295 */

Insider.eventManager.on('framelessInited' + camp.id, templateInit);

























