var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-mobile-web-smart-recommender-main-wrapper';
var currentCurrency = Insider.systemRules.call('getCurrency'); /* OPT-75190 */
/* OPT-78424 START */
var shippingFreePriceParts = Insider.dom('.cart-top-band').text().trim().match(/[0-9]+/g);
var shippingFreePrice = 0;

if (shippingFreePriceParts) {
    shippingFreePrice = Number(shippingFreePriceParts[0]) + Number('0.' + shippingFreePriceParts[1]);
}
/* OPT-78424 END */

var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none'
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: mainWrapper + ' .ins-mobile-web-smart-recommender-body',
        productWrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-box-item',
        innerProductWrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-inner-box',
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: mainWrapper + ' .ins-add-to-cart-wrapper, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToCartContent: mainWrapper + ' .ins-product-add-to-cart',
        goToProductWrapper: mainWrapper + ' .ins-go-to-product-button',
        /* OPT-75190 START */
        productPrice: '.ins-product-price',
        discountBadgeWrapper: '#wrap-discount-badge-1454703450634',
        productDiscountContainer: '.ins-product-discount-container',
        discountInCart: '.ins-discount-in-cart',
        discountInCartBadge: '.ins-image-box .ins-discount-in-cart-badge',
        discountedPrice: '.ins-discounted-price'
        /* OPT-75190 END */
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-75190 START */
    hooks: {
        /* OPT-95332 START */
        getEndpoint: {
            self: function () {
                var cartAmount = Number(Insider.systemRules.call('getTotalCartAmount') || 0);
                var freeShipmentDifference = Number(350 - cartAmount);
                var filterText = ''; /* OPT-99625 */
                var categoryFilter = []; /* OPT-103056 */

                var endpoint = this.getEndpoint().replace('[price.TRY][>][1]',
                    '[price.TRY][>][' + freeShipmentDifference + ']');

                /* OPT-103056 START */
                (((window.insider_object || {}).basket || {}).line_items || []).forEach(function (product) {
                    var category = (((product || {}).product || {}).taxonomy || [])[1] || '';

                    if (category && !(categoryFilter.indexOf(category) > -1)) {
                        categoryFilter.push(category);
                    }
                });

                if (categoryFilter.length > 0) {
                    filterText += '&filter=[product_attributes.taxonomy][=][' + categoryFilter.join('||') + ']';
                }

                return endpoint + filterText;
                /* OPT-103056 END */
            }
        },
        /* OPT-95332 END */
        fillGeneralProductContent: {
            after: function (item) {
                var $productPrice = this.global.itemContainer.find(templateConfig.selectors.productPrice);
                var $discountBadgeWrapper =
                    this.global.itemContainer.find(templateConfig.selectors.discountBadgeWrapper);
                var $productDiscountContainer =
                    this.global.itemContainer.find(templateConfig.selectors.productDiscountContainer);
                var $discountInCartAndCartBadge = this.global.itemContainer
                    .find(templateConfig.selectors.discountInCart + ',' + templateConfig.selectors.discountInCartBadge);
                var $discountInCartBadge = this.global.itemContainer.find(templateConfig.selectors.discountInCartBadge);
                var $discountedPrice = this.global.itemContainer.find(templateConfig.selectors.discountedPrice);

                $productPrice.attr('style', 'margin-top: unset !important;');

                if ((item.product_attributes || {}).discount_in_cart ||
                    (item.product_attributes || {}).discount_in_cart_badge) {
                    $discountBadgeWrapper.attr('style', 'display: none !important;');
                    $productDiscountContainer.attr('style', 'opacity: 0 !important;');
                    $productPrice.attr('style', 'color: black !important;');
                    $discountInCartAndCartBadge.attr('style', 'display: block !important;');
                    $discountInCartBadge.attr('style', 'background-image: url(' +
                        (item.product_attributes || {}).discount_in_cart_badge + ')');

                    $discountedPrice.text((item.product_attributes || {}).discount_in_cart);
                    $productPrice.text(item.original_price[currentCurrency] + ' TL');
                } else {
                    $productPrice.attr('style', 'color: #193db0 !important;');
                    $discountInCartAndCartBadge.attr('style', 'display: none !important;');

                    $productPrice.text(item.price[currentCurrency] + ' TL');

                    if (item.discount[currentCurrency]) {
                        $productDiscountContainer.attr('style', 'opacity: 1 !important;');
                        $discountBadgeWrapper.attr('style', 'display: block !important;');
                    } else {
                        $productDiscountContainer.attr('style', 'opacity: 0 !important;');
                        $discountBadgeWrapper.attr('style', 'display: none !important;');
                        $productPrice.attr('style', 'margin-top: 7px !important;');
                    }
                }
            }
        },
        /* OPT-78424 START */
        generateTemplate: {
            self: function (endpoint) {
                this.changeOverlayVisibility(false);

                if (shippingFreePrice) {
                    endpoint += '&filter=[price.TRY][%3E][' + shippingFreePrice + ']';
                }

                Insider.request.get({
                    url: endpoint,
                    success: function (response) {
                        if (this.insufficientProductCount(response)) {
                            return false;
                        }

                        this.hideByState(false);
                        this.changeOverlayVisibility(true);

                        this.global.proxy.call(this, 'predictiveFeed', 'buildTemplateForProducts', response.data);
                    }.bind(this),
                    parse: true,
                });
            }
        },
        prepareProducts: {
            before: function (data) {
                if (shippingFreePrice) {
                    for (var index = data.length - 1; index >= 0; index--) {
                        var discountInCartText = data[index].product_attributes.discount_in_cart;

                        if (discountInCartText) {
                            var priceInCartParts = discountInCartText.match(/[0-9]+/g);

                            if (priceInCartParts) {
                                var priceInCartNumber = Number(priceInCartParts[0]) +
                                    Number('0.' + priceInCartParts[1]);

                                if (priceInCartNumber && (priceInCartNumber < shippingFreePrice)) {
                                    data.splice(index, 1);
                                }
                            }
                        }
                    }
                }

                return data.splice(10, data.length);
            }
        }
        /* OPT-78424 END */
    }
    /* OPT-75190 END */
};

var setSliderConfig = function () {
    templateConfig.sliderConfig = {
        elements: {
            wrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-body-wrapper',
            ul: mainWrapper + ' .ins-mobile-web-smart-recommender-body',
            arrowWrapper: mainWrapper + ' .ins-slider-arrow-wrapper',
            next: mainWrapper + ' .ins-slider-next',
            prev: mainWrapper + ' .ins-slider-prev',
            contentWrapper: '.ins-content-wrapper-' + camp.id,
            productImageBox: mainWrapper + ' .ins-product-box .ins-image-box',
            addToCartText: mainWrapper + ' .add-to-cart-text',
            addToCartIcon: mainWrapper + ' .ins-add-to-cart-icon',
            addToCart: mainWrapper + ' .ins-add-product-to-cart-button',
            productAttributesAndAddToCartWrapper: mainWrapper + ' .wrap-product-attributes-and-add-to-cart',
            innerProductWrapper: mainWrapper + ' .ins-mobile-web-smart-recommender-inner-box',
            productNameWrapper: mainWrapper + ' .ins-product-name-container'
        },
        settings: {
            betweenItemMargin: Number('#{{Product Margin}}') * 2,
            eachItemWidth: Number('#{{Product Area.Width}}') || 180,
            itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
            windowItemCount: Number('#{{Display Product Number}}') + 0.2, /* OPT-75190 */
            numberOfRows: Number('#{{Number of Rows}}'),
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            productNameWidth: '#{{Product Name Area.Width}}px' || '100%',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true',
            sizeWidth: '#{{Size.Width}}',
            imageAreaHeight: '#{{Image Area.Height}}' || '200px',
            addToCartButtonWidth: '#{{Add to Cart Size.Width}}',
            addToCartButtonHeight: '#{{Add to Cart Size.Height}}' || '32px',
            goToProductButtonHeight: '#{{Go to Product.Height}}' || '32px',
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
    /* OPT-75190 START */
    smartRecommenderSlider.setWishlist = function () {
        if (Insider.fns.isFunction(Insider.__external.addToWishlist54983)) {
            Insider.__external.addToWishlist54983(camp.id);
        }
    };

    smartRecommenderSlider.setEvents = function () {
        Insider.fns.onElementLoaded(mainWrapper + ' .ins-mobile-web-smart-recommender-body', function () {
            /* OPT-78424 START */
            var $recommenderBody = Insider.dom(mainWrapper + ' .ins-mobile-web-smart-recommender-body');

            if ($recommenderBody.exists()) {
                $recommenderBody.nodes[0].style.setProperty('transform', 'translateX(1px)', 'important');
            }
            /* OPT-78424 END */
        }).listen();
    };
    /* OPT-75190 END */
    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindMobileEvents();
        smartRecommenderSlider.checkRtlStatus();
        /* OPT-75190 START */
        smartRecommenderSlider.setWishlist();
        smartRecommenderSlider.setEvents();
        /* OPT-75190 END */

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
        src: Insider.__external.EITRI_URL + 'ins-smart-recommender.js',
        success: templateInit
    });
} else {
    templateInit();
}

Insider.eventManager.on('framelessInited' + camp.id, templateInit);
