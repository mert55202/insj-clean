var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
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
        /* OPT-126515 START */
        starsWrapper: '.ins-product-stars-wrapper',
        actionButtonsWrapper: '.ins-action-buttons-wrapper',
        productLink: '.ins-product-promotion',
        productBadges: '.ins-product-badges',
        imageBox: '.ins-image-box'
        /* OPT-126515 END */
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-126515 START */
    hooks: {
        fillGeneralProductContent: {
            after: function (product) {
                var productAttributes = product.product_attributes || {};
                var reviewNumber = productAttributes.product_number_of_review || 0;
                var starRate = productAttributes.product_stars || 0;
                var productPromotion = productAttributes.product_promotion || '';
                var productBadges = Insider.fns.parse(productAttributes.product_badges) || [];
                var starsHTML = '';
                var badges = {
                    6.6: 'https://api.watsons.com.my/medias/6.6-Overlay.png?context=bWFzdGVyfHJvb3R8MTYwNDh8aW1hZ2UvcG5nfGFESmhMMmc1WlM4eE1qQXdORE00TURBME9UUXpPQzgyTGpZdFQzWmxjbXhoZVM1d2JtY3w0YWJhY2MzOGUxZWYzZjA2MTFiZDY2NTJjOTRjOGJlYmNiMzlmMmFhOWM1YTcwYjI1MTAxMTA4YTM1MzRhZjRj',
                    onlyAtWatsons: 'https://api.watsons.com.my/medias/exclusive-badge.png?context=bWFzdGVyfHJvb3R8ODYwNHxpbWFnZS9wbmd8YUdJMUwyaGtNUzh4TURZMU56YzBOemcyTVRVek5DOWxlR05zZFhOcGRtVmZZbUZrWjJVdWNHNW58YzQ5YTgwOTI0NmVhOTVjYjdmNzlkNjU1NzBmYWVmOGNjNzYwNDI2ZDY0M2JkNDk0ZGZjMmVkOTFhNmIwMGRhNA',
                    sustainable: 'https://api.watsons.com.my/medias/sustainable-choices-badge.png?context=bWFzdGVyfHJvb3R8NDAwMjF8aW1hZ2UvcG5nfGFHUTBMMmd3Wmk4eE1EWTFOemMwT1RNd016TXlOaTl6ZFhOMFlXbHVZV0pzWlY5amFHOXBZMlZ6WDJKaFpHZGxMbkJ1Wnd8NWI5MjlmZWFlYTgwNzRjNmFiNGQyYjZjOTdlMmQwMzkzZjYxMmI4MmRlYTgxZDg5ODliNTlhMDY3NmVhNWFmZQ'
                };

                var $price = this.global.itemContainer.find('.ins-product-price');
                var $discount = this.global.itemContainer.find('.ins-product-discount');

                $price.text($price.text().replace(/\s/g, ''));
                $discount.text($discount.text().replace(/\s/g, ''));

                this.global.itemContainer.find(templateConfig.selectors.productBadges).remove();

                var badgeHTML = '<div class="ins-product-badges">';

                productBadges.forEach(function (element, index) {
                    badgeHTML +=
                    '<img class="ins-badge-image ' + (index === 0 ? 'ins-first-badge' : 'ins-second-badge') + '" src="' + badges[element] + '" alt="">';
                });

                badgeHTML += '</div>';

                this.global.itemContainer.find(templateConfig.selectors.imageBox).prepend(badgeHTML);

                this.global.itemContainer.find(templateConfig.selectors.productLink).removeClass('ins-opacity-zero');
                this.global.itemContainer.find(templateConfig.selectors.productLink).text(productPromotion);

                if (productPromotion === '') {
                    this.global.itemContainer.find(templateConfig.selectors.productLink).addClass('ins-opacity-zero');
                }

                this.global.itemContainer.find(templateConfig.selectors.starsWrapper).remove();

                if (reviewNumber > 0) {
                    starsHTML += '<a href="' + product.url + '" class="ins-product-stars-wrapper">';
                    for (var starNumber = 0; starNumber < starRate; starNumber++) {
                        starsHTML += '<div class="ins-product-star"></div>';
                    }

                    for (var emptyStar = 0; emptyStar < 5 - starRate; emptyStar++) {
                        starsHTML += '<div class="ins-product-empty-star"></div>';
                    }
                    starsHTML += '<span class="ins-review-count"> (' + reviewNumber + ')</span></a>';
                }

                this.global.itemContainer.find(templateConfig.selectors.actionButtonsWrapper).prepend(starsHTML);
            }
        },
    }
    /* OPT-126515 END */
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

Insider.eventManager.on('framelessInited' + camp.id, templateInit);