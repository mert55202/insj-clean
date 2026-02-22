var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none',
        addWishlist: 'icon-add-wishlist',
        /* OPT-105431 Start */
        addedWishlist: 'icon-added-wishlist' /* OPT-105431 End */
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
    /* OPT-105431 START */
    hooks: {
        fillGeneralProductContent: {
            after: function (product) {
                var productAttributes = product.product_attributes || {};

                this.global.itemContainer.find('.ins-product-name').html(
                    '<span class="ins-product-brand">' +
                    (productAttributes.product_brand || '') + ' ' + product.name +
                    '</span>'
                );

                this.global.itemContainer.find('.ins-first-icon').addClass('ins-hide').attr('src', '');
                this.global.itemContainer.find('.ins-second-icon').addClass('ins-hide').attr('src', '');
                this.global.itemContainer.find('.ins-product-highlight').addClass('ins-hidden-class');

                if (productAttributes.product_highlight) {
                    this.global.itemContainer.find('.ins-product-highlight').removeClass('ins-hidden-class')
                        .text(productAttributes.product_highlight || '');
                }

                /* if (productAttributes.has_2x_point_badge) {
                    this.global.itemContainer.find('.ins-first-icon').removeClass('ins-hide').attr('src',
                        'https://api.watsons.co.id/medias/Badge-OP-Point-2x.png?context=bWFzdGVyfHJvb3R8MjUyMnxpbWFnZS9wbmd8aDVkL2gwNC85MTI4NzIyMzAwOTU4LnBuZ3xlYTYzZmUxMGFlMzQ1YWI5NGM4YjgyNDYwMWYwODY0MmY0M2M1ODVlYjY4YTkzOGNlNDY1MTA4YmJkODgyMzFj'
                    );
                } OPT-125155 */

                if (productAttributes.has_only_watsons_badge) {
                    this.global.itemContainer.find(productAttributes.has_2x_point_badge ?
                        '.ins-second-icon' : '.ins-first-icon').removeClass('ins-hide').attr('src',
                        'https://api.watsons.co.id/medias/exclusive-badge.png?context=bWFzdGVyfHd0Y2lkL2ltYWdlc3w4NjA0fGltYWdlL3BuZ3xhRGt5TDJnMVppOHhNVFk1TWpZeE1EVXhPVEEzTUM5bGVHTnNkWE5wZG1WZlltRmtaMlV1Y0c1bnw3ZmYxZTExYmE2YjU5NmMwYzFhNzFiMWY0YWFmMjBhZGNjZTcyNTg3NTliNTg3MGJkNzBhOTA1NzI3OGQyOTg3'); /* OPT-125155 */
                }

                if (productAttributes.has_sustainable_badge) {
                    this.global.itemContainer.find(
                        (productAttributes.has_2x_point_badge || productAttributes.has_only_watsons_badge) ?
                        '.ins-second-icon' : '.ins-first-icon').removeClass('ins-hide').attr('src',
                        'https://api.watsons.co.id/medias/sustainable-badge.png?context=bWFzdGVyfHd0Y2lkL2ltYWdlc3w0MDAyMXxpbWFnZS9wbmd8YURkbUwyZ3daQzh4TVRZNU1qWXhNVFl3TURReE5DOXpkWE4wWVdsdVlXSnNaVjlpWVdSblpTNXdibWN8NmQ1Y2IwNjA0NWYyNTIwNDQ5Njg2NDRiNGU3MzUzMjVmNzllYWU2ODIwNjRlMzIwYzgxOTUxNDkxNGMzOTAzZg'); /* OPT-125155 */
                }

                this.global.itemContainer.find('.icon-star01').addClass('icon-star02').removeClass('icon-star01');

                this.global.itemContainer.find('.ins-star-count')
                    .text('(' + (productAttributes.product_number_of_review || 0) + ')');

                if (Math.round(productAttributes.product_stars || 0) > 0) {
                    for (var index = 0; index < Math.round(productAttributes.product_stars); index++) {
                        this.global.itemContainer.find('i[class*=icon-star]').eq(index)
                            .addClass('icon-star01').removeClass('icon-star02');
                    }
                }
            }
        }
    }
    /* OPT-105431 END */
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

    /* OPT-105431 Start */
    smartRecommenderSlider.setWishlistEvents = function () {
        Insider.eventManager.once('click.add:wishlist:' + camp.id, '.' + templateConfig.classes.addWishlist,
            function () {
                var itemContainer = Insider.dom(this).parents('li');
                var productId = Insider.dom(templateConfig.selectors.addToCartWrapper, itemContainer)
                    .attr('ins-product-id') || '';

                var payload = {
                    product: {
                        id: productId
                    }
                };

                Insider.systemRules.call('wishListActions').add(payload, null);

                Insider.dom(this).addClass(templateConfig.classes.addedWishlist)
                    .removeClass(templateConfig.classes.addWishlist);
            });

        if (Insider.systemRules.call('isUserLoggedIn')) {
            Insider.systemRules.call('wishListActions').get();

            Insider.dom(templateConfig.selectors.productWrapper).accessNodes(
                function (node) {
                    setTimeout(function () {
                        var productId = Insider.dom(templateConfig.selectors.addToCartWrapper, node)
                            .attr('ins-product-id') || '';

                        if (Insider.__external.wishListProducts.indexOf(productId) > -1) {
                            Insider.dom('.' + templateConfig.classes.addWishlist, node)
                                .addClass(templateConfig.classes.addedWishlist)
                                .removeClass(templateConfig.classes.addWishlist);
                        }
                    }, 1000);
                }
            );
        }
    };
    /* OPT-105431 End */

    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindWebEvents();
        smartRecommenderSlider.checkRtlStatus();
        smartRecommenderSlider.setWishlistEvents(); /* OPT-105431 */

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





















