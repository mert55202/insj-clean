var smartRecommender;
var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

/* OPT-127407 START */
var setLoadMoreButton = function () {
    var self = {};
    var classes = {
        loadMoreButtonClass: 'ins-load-more-button-' + camp.id,
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    self.init = function () {
        self.reset();
        self.setCss();
        self.buildHtml();
    };

    self.reset = function () {
        Insider.dom(selectors.loadMoreButtonClass, mainWrapper).remove();
    };

    self.setCss = function () {
        var style =
        selectors.loadMoreButtonClass + ' {' +
            'display: flex !important;' +
            'align-items: center;' +
            'justify-content: center;' +
        '}' +
        selectors.loadMoreButtonClass + ' > a' + ' {' +
            'display: flex;' +
            'align-items: center;' +
            'width: auto;' +
            'padding: 0 23px;' +
            'border-radius: 4px !important;' +
            'color: #009AA9;' +
            'height: 38px;' +
            'border: 1px solid #009AA9;' +
        '}' +
        selectors.loadMoreButtonClass + '-link' + ' i' + ' {' +
            'padding-left: 10px;' +
        '}';

        Insider.dom('<style>').addClass(classes.loadMoreButtonClass).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        var redirectHref = '#';

        var loadMoreButton =
        '<div class="' + classes.loadMoreButtonClass + '">' +
            '<a href="' + redirectHref + '" class="' + classes.loadMoreButtonClass + '-link">Load More' +
                '<i class="icon-arrow-right"></i>' +
            '</a>' +
        '</div>';

        Insider.dom(mainWrapper).append(loadMoreButton);
    };

    self.init();
};
/* OPT-127407 END */

/* OPT-55409 START */
var wishlistedProductsStorageName = 'ins-wishlisted-products-47352';
var wishlistClass = 'ins-wishlist-button';
var wishlistSelector = '.' + wishlistClass;
var currency = Insider.systemRules.call('getCurrency') || 'RM';
var language = (Insider.systemRules.call('getLang') || '').split('_')[0] || 'en';
var userTokenStorage = (((Insider.storage.get('spartacus-local-data', 'localStorage', true) || {}).auth || {}).userToken || {}).token || {};
var accessToken = userTokenStorage.access_token || '';
var tokenType = userTokenStorage.token_type || '';
var requestUrlPrefix = 'https://api.watsons.com.my/api/v2/wtcmy/wishlist';
var wishlistedProducts = Insider.storage.localStorage.get(wishlistedProductsStorageName) || [];
var requestHeader = {
    'Content-Type': 'application/json; charset=UTF-8',
    'Authorization': tokenType + ' ' + accessToken,
};
/* OPT-55409 END */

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
    /* OPT-55409 START */
    hooks: {
        fillGeneralProductContent: {
            after: function (item) {
                var wishlistHtml = '<e2-add-to-wishlist class="' + wishlistClass +
                    '"><a autoclose="outside" triggers="manual" class="btn-wishlist">' +
                    '<i class="icon-add-wishlist"></i></a></e2-add-to-wishlist>';
                var productId = item.item_id.split('_')[1];

                this.global.itemContainer.find(wishlistSelector).remove();

                this.global.itemContainer.find('.ins-web-smart-recommender-inner-box').prepend(wishlistHtml);

                if (productId && wishlistedProducts.indexOf(productId) > -1) {
                    this.global.itemContainer.find(wishlistSelector).find('i')
                        .removeClass('icon-add-whislist').addClass('icon-added-wishlist');
                }
            }
        },
    }
    /* OPT-55409 END */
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

    /* OPT-55409 START */
    smartRecommenderSlider.setCustomEvents = function () {
        if (typeof Insider.__external.ajaxListener === 'function' &&
            !Insider.__external['campaign:ajax:listener:set:' + camp.id]) {
            Insider.__external['campaign:ajax:listener:set:' + camp.id] = true;

            Insider.__external.ajaxListener(function (url, response, method) {
                if (url.indexOf('wishlists?lang=en&curr=MYR') > -1 && method === 'GET' &&
                    !Insider.dom('p.ng-star-inserted:contains("Sorry, we couldn\'t find any results matching")').exists()) {
                    var parsedResponse = Insider.fns.parse(response || '{}');
                    var wishlistedProductList = [];

                    (parsedResponse.wishlists || []).forEach(function (wishlist) {
                        (wishlist.entries || []).forEach(function (entry) {
                            var productId = (entry.product || {}).code;

                            if (productId && wishlistedProductList.indexOf(productId) === -1) {
                                wishlistedProductList.push(productId);
                            }
                        });
                    });

                    if (wishlistedProductList.length > 0) {
                        Insider.storage.localStorage.set({
                            name: wishlistedProductsStorageName,
                            value: wishlistedProductList
                        });
                    }
                }
            });
        }

        Insider.eventManager.once('click.add:to:wishlist:button:' + camp.id, wishlistSelector, function (element) {
            if (typeof Insider.__external.sendCustomGoal === 'function') {
                Insider.__external.sendCustomGoal(1080, 56, true); /* OPT-60964 */
            }

            if (!Insider.systemRules.call('isUserLoggedIn')) {
                window.location.href = 'https://www.watsons.com.my/login';
            } else {
                var productId = (Insider.dom(element.target).parents('.ins-web-smart-recommender-inner-box')
                    .find('[ins-product-id]').attr('ins-product-id') || '').split('_')[1];

                if (productId) {
                    Insider.request.get({
                        url: requestUrlPrefix + '/wishlists?lang=' + language + '&curr=' + currency,
                        headers: requestHeader,
                        data: {},

                        success: function (response) {
                            var wishListResponse = (Insider.fns.parse((response || {}).body || '{}')
                                .wishlists || [])[0] || {};
                            var listCode = wishListResponse.code;

                            if (!listCode) {
                                var listName = 'Liked Products';

                                Insider.request.post({
                                    url: requestUrlPrefix + '?wishlistName=' + listName + '&lang=' +
                                        language + '&curr=' + currency,
                                    headers: requestHeader,
                                    data: {},

                                    success: function (postResponse) {
                                        listCode = Insider.fns.parse(postResponse.body || '{}').code;

                                        smartRecommenderSlider.addToWishlist(listCode, element.target, productId);
                                    },
                                });
                            } else {
                                smartRecommenderSlider.addToWishlist(listCode, element.target, productId);
                            }
                        },
                    });
                }
            }
        });
    };

    smartRecommenderSlider.addToWishlist = function (listCode, clickedElement, productId) {
        Insider.request.post({
            url: requestUrlPrefix + '/' + listCode + '/entries/' + productId + '?lang=' + language +
                '&curr=' + currency,
            headers: requestHeader,
            data: {},

            success: function () {
                Insider.dom(clickedElement).find('i').removeClass('icon-add-whislist').addClass('icon-added-wishlist');

                if (wishlistedProducts.indexOf(productId) === -1) {
                    wishlistedProducts.push(productId);

                    Insider.storage.localStorage.set({
                        name: wishlistedProductsStorageName,
                        value: wishlistedProducts
                    });
                }
            },
        });
    };
    /* OPT-55409 END */

    /* OPT-114758 START */
    smartRecommenderSlider.setEvents = function () {
        Insider.eventManager.once('click.smart:recommender:add:to:cart:button:' + camp.id,
            templateConfig.selectors.productWrapper + ' .ins-add-product-to-cart-button',
            function (event) {
                var $clickedButton = Insider.dom(event.currentTarget).find('.ins-add-to-cart-icon-image');
                var $currentAppendItem = Insider.dom(event.currentTarget).parent().parent();

                var classes = {
                    popupWrapper: 'ins-popup-wrapper-' + camp.id,
                    popupArrow: 'ins-popup-arrow-' + camp.id,
                    popupTextWrapper: 'ins-popup-text-wrapper-' + camp.id,
                    popupProductCount: 'ins-popup-product-count-' + camp.id,
                    popupText: 'ins-popup-text-' + camp.id,
                    popupCheckoutLink: 'ins-checkout-link-' + camp.id,
                    popupCheckoutLinkText: 'ins-checkout-link-text-' + camp.id,
                    animatedLoading: 'ins-animated-loading-' + camp.id,
                    customStyle: 'ins-custom-style-' + camp.id,
                    buttonIcon: 'ins-add-to-cart-icon-image',
                    buttonWrapper: 'ins-add-to-cart-button',
                    buttonActiveWrapper: 'ins-add-to-cart-icon-button-active',
                };

                var htmlContent = {
                    count: '1',
                    messageText: 'Item(s) added to your cart',
                    actionText: 'Checkout',
                    actionLink: '/checkoutstepone'
                };

                var selectors = Object.keys(classes).reduce(function (createdSelectors, key) {
                    createdSelectors[key] = '.' + classes[key];

                    return createdSelectors;
                }, {});

                var cartInformationHtml =
                '<div class="' + classes.popupWrapper + '">' +
                    '<div class="' + classes.popupArrow + '"></div>' +
                    '<div class="' + classes.popupTextWrapper + '">' +
                        '<div class="' + classes.popupProductCount + '">' + htmlContent.count + '</div>' +
                        '<div class="' + classes.popupText + '">' + htmlContent.messageText + '</div>' +
                    '</div>' +
                    '<div class="' + classes.popupCheckoutLink + '">' +
                        '<a class="' + classes.popupCheckoutLinkText + '" href="' + htmlContent.actionLink + '">' +
                            htmlContent.actionText +
                        '</a>' +
                    '</div>' +
                '</div>';

                Insider.dom(selectors.popupWrapper + ',' + selectors.customStyle).remove();

                $clickedButton
                    .attr('src', 'https://image.useinsider.com/watsonsmy/defaultImageLibrary/ins-loading-1677852542.png')
                    .addClass(classes.animatedLoading);

                setTimeout(function () {
                    $clickedButton.attr('src', 'https://image.useinsider.com/watsonsmy/defaultImageLibrary/ins-shopping-bag-1677852145.png');
                    $clickedButton.removeClass(classes.animatedLoading);

                    $currentAppendItem.prepend(cartInformationHtml);

                    Insider.dom(selectors.popupProductCount).attr('style', 'border-radius: 50% !important;');

                    setTimeout(function () {
                        Insider.dom(selectors.popupWrapper).remove();
                    }, 2000);
                }, 1000);
            });
    };
    /* OPT-114758 END */

    smartRecommenderSlider.construct = function () {
        Insider.dom(smartRecommenderSlider.elements.wrapper)
            .toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

        Insider.dom(elements.ul).attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindWebEvents();
        smartRecommenderSlider.checkRtlStatus();
        smartRecommenderSlider.setCustomEvents(); /* OPT-55409 */
        smartRecommenderSlider.setEvents(); /* OPT-114758 */

        return smartRecommenderSlider;
    };

    /* OPT-48180 START */
    var productSelector = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-box-item';
    var starCountSelector = '[data-element-name="@product_stars"]';
    var promotionTextSelector = '[data-element-name="@product_promotion"]';
    var onlyInWatsonsImageSelector = '[data-element-name="@only_watsons_image"]';
    var productReviewCountSelector = '[data-element-name="@product_number_of_review"]';

    Insider.dom(starCountSelector + ', ' + promotionTextSelector + ', ' + onlyInWatsonsImageSelector + ', ' +
        productReviewCountSelector).attr('style', 'display: none !important;');

    Insider.eventManager.once('click.smart:recommender:add:to:cart:' + camp.id,
        productSelector + ' .ins-add-product-to-cart-button',
        function () {
            typeof Insider.__external.sendCustomGoal === 'function' &&
                Insider.__external.sendCustomGoal(1080, 50, true);
        });

    Insider.dom(productSelector).nodes.forEach(function (element) {
        var starCount = Number(Insider.dom(starCountSelector, element).text());
        var productReviewCount = Number(Insider.dom(productReviewCountSelector, element).text());
        var promotionText = Insider.dom(promotionTextSelector, element).text();
        var onlyInWatsonsImage = Insider.dom(onlyInWatsonsImageSelector, element).text();
        var $starContainer = Insider.dom('.ins-product-star-container', element);
        var $promotionElement = Insider.dom('.ins-product-promotion', element);

        Insider.dom('div', $starContainer).remove();
        Insider.dom('.ins-review-count', $starContainer).remove();

        if (starCount) {
            for (var starNumber = 0; starNumber < 5; starNumber++) {
                if (starNumber < starCount) {
                    $starContainer.append('<div class="ins-product-star"></div>');
                } else {
                    $starContainer.append('<div class="ins-product-empty-star"></div>');
                }
            }

            if (productReviewCount) {
                $starContainer.append('<span class="ins-review-count"> (' + productReviewCount + ')</span>');
            }
        }

        if (promotionText.length) {
            $promotionElement.text(promotionText);
        } else {
            $promotionElement.css('visibility', 'hidden');
        }

        if (onlyInWatsonsImage) {
            Insider.dom('.ins-only-in-watsons', element).css({
                'background': 'url(' + onlyInWatsonsImage + ')',
                'background-size': '35px'
            });
        }
    });
    /* OPT-48180 END */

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

    setLoadMoreButton(); /* OPT-127407 */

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

