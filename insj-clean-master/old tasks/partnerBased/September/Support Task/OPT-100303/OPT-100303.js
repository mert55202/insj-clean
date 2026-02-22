var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-mobile-web-smart-recommender-main-wrapper';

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
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-92292 START */
    hooks: {
        fillPriceRelatedContent: {
            after: function (item) {
                if (!item.price || !item.original_price) {
                    return false;
                }

                var currency = Insider.systemRules.call('getCurrency');
                var originalPrice = item.original_price[currency];
                var price = item.price[currency];
                var $price = this.global.itemContainer.find('.ins-product-price');
                var $originalPrice = this.global.itemContainer.find('.ins-product-discount');

                if (price === originalPrice) {
                    $price.text($price.text().replace(' ', '').trim() + ' ' + currency);
                    $price.css('color', '#101010', 'important');
                    $originalPrice.css('display', 'none');
                } else {
                    $price.text($price.text().replace(' ', '').trim() + ' ' + currency);
                    $originalPrice.text($originalPrice.text().replace(' ', '').trim()).css('display', 'block');
                    $price.css('color', '#ff0000', 'important');
                    $originalPrice.css('color', '#7f7f7f', 'important');
                }
            }
        }
    }
    /* OPT-92292 END */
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
            windowItemCount: Number('#{{Display Product Number}}'),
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
        Insider.dom(elements.productImageBox).height(eachItemWidth * 1.33); /* OPT-91593 */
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
        smartRecommenderSlider.bindMobileEvents();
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

/* OPT-91593 START */
(function (self) {
    var $previewSelector = '.ins-preview-wrapper-' + camp.id;
    var $element = Insider.dom($previewSelector + ' .ins-web-smart-recommender-body');
    var xDown;
    var yDown;
    var touchEvents = {
        touchstart: function (event) {
            var touch = Insider.browser.isDesktop() ? event.originalEvent : event.originalEvent.touches[0];

            xDown = touch.clientX;
            yDown = touch.clientY;
        },
        touchmove: function (event) {
            var touch = Insider.browser.isDesktop() ? event.originalEvent : event.originalEvent.touches[0];
            var xUp = touch.clientX;
            var yUp = touch.clientY;
            var xDiff = xDown - xUp;
            var yDiff = yDown - yUp;

            if (!xDown || !yDown) {
                return;
            }

            if (Math.abs(xDiff) > Math.abs(yDiff) && Math.abs(yDiff) < 10) {
                event.preventDefault();

                if (xDiff > 0) {
                    Insider.dom($previewSelector + ' .ins-slider-next').click();
                } else {
                    Insider.dom($previewSelector + ' .ins-slider-prev').click();
                }
            }

            xDown = null;
            yDown = null;
        }
    };

    var events = touchEvents;

    self.init = function () {
        self.bindEvents();
    };

    self.bindEvents = function () {
        Insider.eventManager.once('mousedown.ins:web:slide' + camp.id, $element, events.touchstart);
        Insider.eventManager.once('mousemove.ins:web:slide' + camp.id, $element, events.touchmove);
    };

    self.init();
})({});
/* OPT-91593 END */
/* OPT-100094 START */
var authorizationKey = (JSON.parse(Insider.storage.localStorage.get('KEY_SESSION_TOKENS') || '{}').access_token || '');
var username = ((JSON.parse(Insider.storage.localStorage.get('KEY_SESSION_TOKENS') || '{}').username || '') + '/') || '';
var wishlistUrl = 'https://api.cw9yok5fjv-walmartin2-p1-public.model-t.cc.commerce.ondemand.com/occ/v2/game/channel/web/zone/undefined/users/' + username;

return {
    /**
     * @param {object} payload
     * @param {function} callback
     */
    add: function (payload, callback) {
        var callbackPayload = { status: false };
        var productCode = ((payload.product || {}).product_attributes || {}).product_full_id || '';
        var isOnPayloadProductPage = Insider.systemRules.call('isOnProductPage')
            && ((Insider.systemRules.call('getCurrentProduct')
                .product_attributes || {}).product_full_id || '') === productCode;
        var $wishlistElement = isOnPayloadProductPage
            ? Insider.dom('[data-testid="pdpFavorite"]')
            : Insider.dom('a[href*="' + productCode + '"]').parent().find('[aria-label="Wishlist"]');
        var isProductAddedToWishList = $wishlistElement.find('path:eq(1)').attr('fill') === '#63A357';

        if ($wishlistElement.find('path:eq(1)').exists() && !isProductAddedToWishList) {
            $wishlistElement.click();
        } else {
            Insider.request.post({
                url: wishlistUrl + 'addproducttowishlist?pageLabelOrId=wishlist&fields=FULL',
                data: JSON.stringify({ productCode: productCode }),
                headers: { 'Content-Type': 'application/json', 'authorization': 'bearer ' + authorizationKey },
                success: function (response) {
                    if (response.status === 200 && !(JSON.parse(response.body || '{}').errorMsg)
                        && Insider.systemRules.call('isUserLoggedIn')) {
                        callbackPayload.status = true;
                    } else if (!Insider.systemRules.call('isUserLoggedIn')) {
                        window.location.href = 'https://www.game.co.za/account/login';
                    }

                    (callback || function () {}).call(callbackPayload);
                },
                error: function () {
                    window.location.href = 'https://www.game.co.za/account/login';
                }
            });
        }
    },
    /**
     * @param {object} payload
     * @param {function} callback
     */
    remove: function (payload, callback) {
        var callbackPayload = { status: false };
        var productCode = ((payload.product || {}).product_attributes || {}).product_full_id || '';
        var isOnPayloadProductPage = Insider.systemRules.call('isOnProductPage')
            && ((Insider.systemRules.call('getCurrentProduct')
                .product_attributes || {}).product_full_id || '') === productCode;
        var $wishlistElement = isOnPayloadProductPage
            ? Insider.dom('[data-testid="pdpFavorite"]')
            : Insider.dom('a[href*="' + productCode + '"]').parent().find('[aria-label="Wishlist"]');
        var isProductAddedToWishList = $wishlistElement.find('path:eq(1)').attr('fill') === '#63A357';

        if ($wishlistElement.find('path:eq(1)').exists() && isProductAddedToWishList) {
            $wishlistElement.click();
        } else {
            Insider.request.post({
                url: wishlistUrl + 'removeproductfromwishlist?pageLabelOrId=wishlist&fields=FULL',
                data: JSON.stringify({ productCode: productCode }),
                headers: { 'Content-Type': 'application/json', 'authorization': 'bearer ' + authorizationKey },
                success: function (response) {
                    if (response.status === 200 && Insider.systemRules.call('isUserLoggedIn')) {
                        callbackPayload.status = true;
                    } else if (!Insider.systemRules.call('isUserLoggedIn')) {
                        window.location.href = 'https://www.game.co.za/account/login';
                    }

                    (callback || function () {}).call(callbackPayload);
                },
                error: function () {
                    window.location.href = 'https://www.game.co.za/account/login';
                }
            });
        }
    },
    /**
     * @param {function} callback
     * @return {array<object>}
     */
    get: function (callback) {
        var callbackPayload = { productIds: []};
        var pageIndex = 0;

        var getRequest = function (index) {
            Insider.request.get({
                url: wishlistUrl + 'getwishlist?fields=FULL&currentPage=' + index,
                headers: { 'Content-Type': 'application/json', 'authorization': 'bearer ' + authorizationKey },
                success: function (response) {
                    if (response.status === 200 && Insider.systemRules.call('isUserLoggedIn')) {
                        callbackPayload.status = true;
                        (JSON.parse(response.body || '{}').products || []).forEach(function (item) {
                            callbackPayload.productIds.push(Insider.utils.generateProductId(item.code));
                        });

                        if (callbackPayload.productIds.length !== 0
                            && Number.isInteger(callbackPayload.productIds.length / 5)) {
                            pageIndex++;

                            getRequest(pageIndex);
                        }

                        Insider.logger.log(callbackPayload.productIds); // For testing (It can be deleted).
                    } else if (!Insider.systemRules.call('isUserLoggedIn')) {
                        window.location.href = 'https://www.game.co.za/account/login';
                    }

                    (callback || function () {}).call(callbackPayload);
                },
                error: function () {
                    if (!Insider.systemRules.call('isUserLoggedIn')) {
                        window.location.href = 'https://www.game.co.za/account/login';
                    }

                    (callback || function () {}).call(callbackPayload);
                }
            });
        };

        getRequest(pageIndex);

    }
};
/* OPT-100094 END */