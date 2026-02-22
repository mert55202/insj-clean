/* OPT-98945 START */
Insider.__external.wishlistButton98945 = function () {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 380 : 363;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var eventToListen = isMobile ? 'touchend' : 'click';
    var mainWrapper = '.ins-preview-wrapper-' + variationId +
        (isMobile ? ' .ins-mobile-web-smart-recommender-main-wrapper' : ' .ins-web-smart-recommender-main-wrapper');
    var prevLength = 0;

    var classes = {
        hide: 'ins-hide',
        favButtonFilled: 'fav-button-filled',
        getFavButton: 'ins-get-favorite-button'
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    var getWishListProducts = function (wishlistProducts) {
        var wishlistLength = wishlistProducts.length || 0;

        setTimeout(function () {
            if (wishlistLength !== 0 && Number.isInteger(wishlistLength / 5) && prevLength !== wishlistLength) {
                prevLength = wishlistLength;

                getWishListProducts(wishlistProducts);
            } else {
                Insider.dom(mainWrapper +
                    (isMobile ? ' .ins-mobile-web-smart-recommender-box-item' : ' .ins-web-smart-recommender-box-item'))
                    .each(function (index, item) {
                        var productItemId = Insider.dom(item).find('.ins-add-to-cart-wrapper').attr('ins-product-id');

                        if (wishlistProducts.indexOf(productItemId) > -1) {
                            Insider.dom(item).find(selectors.getFavButton).addClass(classes.favButtonFilled);
                            Insider.dom(item).find('.fav-active').removeClass(classes.hide);
                            Insider.dom(item).find('.fav-passive').addClass(classes.hide);
                        }
                    });
            }
        }, 600);
    };

    Insider.fns.onElementLoaded(mainWrapper + ':visible', function () {
        if (Insider.systemRules.call('isUserLoggedIn')) {
            var wishlistProducts = [];

            Insider.systemRules.wishListActions().get(function () {
                wishlistProducts = this.productIds;
            });

            setTimeout(function () {
                getWishListProducts(wishlistProducts);
            }, 700);
        }
    }).listen();

    Insider.eventManager.once(eventToListen + '.wishlist:button:' + variationId,
        mainWrapper + ' .ins-get-favorite-button-icon', function (event) {
            var payload = {
                product: {
                    product_attributes: {
                        product_full_id: Insider.dom(event.target).parent().attr('product-id') || ''
                    }
                }
            };

            if (Insider.dom(event.target).parents(selectors.favButtonFilled).length === 0) {
                Insider.systemRules.wishListActions().add(payload, null);

                Insider.dom(event.target).parents(selectors.getFavButton).addClass(classes.favButtonFilled);
                Insider.dom(event.target).parent().siblings().removeClass(classes.hide);
                Insider.dom(event.target).parent().addClass(classes.hide);
            } else {
                Insider.systemRules.wishListActions().remove(payload, null);

                Insider.dom(event.target).parents(selectors.getFavButton).removeClass(classes.favButtonFilled);
                Insider.dom(event.target).parent().siblings().removeClass(classes.hide);
                Insider.dom(event.target).parent().addClass(classes.hide);
            }
        });
};

true;
/* OPT-98945 END */