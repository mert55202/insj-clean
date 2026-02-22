Insider.__external.setSmartRecommenderWishlist47352 = function (builderId) {
    var self = {};
    var wishlistedProductsStorageName = 'ins-wishlisted-products-47352';
    var wishlistClass = 'ins-wishlist-button';
    var currency = 'RM';
    var language = Insider.systemRules.call('getLang').split('_')[0] || 'en';
    var userTokenStorage = (((Insider.storage.get('spartacus-local-data', 'localStorage', true) || {}).auth || {}).
        userToken || {}).token || {};
    var accessToken = userTokenStorage.access_token || '';
    var tokenType = userTokenStorage.token_type || '';
    var requestUrlPrefix = 'https://api.watsons.com.my/api/v2/wtcmy/wishlist';
    var wishlistedProducts = Insider.storage.localStorage.get(wishlistedProductsStorageName) || [];
    var requestHeader = {
        'Content-Type': 'application/json; charset=UTF-8',
        'Authorization': tokenType + ' ' + accessToken,
    };
    var recommenderBoxClass = '.ins-' + (Insider.browser.isMobile() ? 'mobile-' : '') +
        'web-smart-recommender-box-item';
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var productSelector = '.ins-preview-wrapper-' + variationId + ' ' + recommenderBoxClass;

    self.init = function () {
        self.reset();

        Insider.fns.onElementLoaded(productSelector + ':visible', function () {
            setTimeout(function () {
                self.setWishlistButton();
                self.setEvents();
            }, 1000);
        }).listen();
    };

    self.reset = function () {
        Insider.dom('.' + wishlistClass).remove();
    };

    self.setWishlistButton = function () {
        var wishlistHtml = '<e2-add-to-wishlist class="' + wishlistClass +
            '"><a autoclose="outside" triggers="manual" class="btn-wishlist"><i class="icon-add-wishlist"></i></a></e2-add-to-wishlist>';

        Insider.dom(productSelector + ' .ins-image-box').prepend(wishlistHtml);

        Insider.dom('.' + wishlistClass).nodes.forEach(function (element) {
            var productID = (Insider.dom(element).parents(recommenderBoxClass).find('[ins-product-id]').
                attr('ins-product-id') || '').split('_')[1];

            if (wishlistedProducts.indexOf(productID) > -1) {
                self.changeWishlistClass(element);
            }
        });
    };

    self.changeWishlistClass = function (element) {
        Insider.dom(element).find('i').removeClass('icon-add-whislist').addClass('icon-added-wishlist');
    };

    self.setEvents = function () {
        typeof Insider.__external.ajaxListener === 'function' &&
            Insider.__external.ajaxListener(function (url, response, method) {
                if (url.indexOf('wishlists?lang=en&curr=MYR') > -1 && method === 'GET' &&
                        !Insider.dom('p.ng-star-inserted:contains("Sorry, we couldn\'t find any results matching")').
                            exists()) {
                    var parsedResponse = JSON.parse(response);
                    var wishlistedProductList = [];

                    (parsedResponse.wishlists || []).forEach(function (wishlist) {
                        (wishlist.entries || []).forEach(function (entry) {
                            var productId = (entry.product || {}).code;

                            if (productId && wishlistedProductList.indexOf(productId) === -1) {
                                wishlistedProductList.push(productId);
                            }
                        });
                    });

                    Insider.storage.localStorage.set({
                        name: wishlistedProductsStorageName,
                        value: wishlistedProductList
                    });
                }
            });

        Insider.eventManager.once('click.wishlist:button:' + variationId, '.' + wishlistClass, function (element) {
            Insider.__external.sendCustomGoal(builderId, 56, true); /* OPT-48180 START-END */

            if (!Insider.systemRules.call('isUserLoggedIn')) {
                window.location.href = 'https://www.watsons.com.my/login';
            } else {
                var productId = (Insider.dom(element.target).parents(recommenderBoxClass).
                    find('[ins-product-id]').attr('ins-product-id') || '').split('_')[1];

                if (productId) {
                    Insider.request.get({
                        url: requestUrlPrefix + '/wishlists?lang=' + language + '&curr=' + currency,
                        headers: requestHeader,
                        data: {},
                        success: function (response) {
                            var wishListResponse = (JSON.parse(response.body || {}).wishlists || [])[0] || {};
                            var listCode = wishListResponse.code;

                            if (!listCode) {
                                var listName = 'Liked Products';

                                Insider.request.post({
                                    url: requestUrlPrefix + '?wishlistName=' + listName + '&lang=' +
                                                 language + '&curr=' + currency,
                                    headers: requestHeader,
                                    data: {},
                                    success: function (postResponse) {
                                        listCode = JSON.parse(postResponse.body || {}).code;

                                        self.addToWishlist(listCode, element.target, productId);
                                    },
                                });
                            } else {
                                self.addToWishlist(listCode, element.target, productId);
                            }
                        },
                    });
                }
            }
        });
    };

    self.addToWishlist = function (listCode, clickedElement, productId) {
        Insider.request.post({
            url: requestUrlPrefix + '/' + listCode + '/entries/' + productId + '?lang=' + language +
                '&curr=' + currency,
            headers: requestHeader,
            data: {},
            success: function () {
                self.changeWishlistClass(clickedElement);

                if (productId && wishlistedProducts.indexOf(productId) === -1) {
                    wishlistedProducts.push(productId);

                    Insider.storage.localStorage.set({
                        name: wishlistedProductsStorageName,
                        value: wishlistedProducts
                    });
                }
            },
        });
    };

    self.init();
};

true;