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

        Insider.request.get({
            url: wishlistUrl + 'getwishlist?fields=FULL&currentPage=0',
            headers: { 'Content-Type': 'application/json', 'authorization': 'bearer ' + authorizationKey },
            success: function (response) {
                if (response.status === 200 && Insider.systemRules.call('isUserLoggedIn')) {
                    callbackPayload.status = true;
                    (JSON.parse(response.body || '{}').products || []).forEach(function (item) {
                        callbackPayload.productIds.push(Insider.utils.generateProductId(item.code));
                    });

                    Insider.logger.log(callbackPayload.productIds); // For testing (It can be deleted).
                } else if (!Insider.systemRules.call('isUserLoggedIn')) {
                    window.location.href = 'https://www.game.co.za/account/login';
                }

                (callback || function () {}).call(callbackPayload);
            },
            error: function (response) {
                window.location.href = 'https://www.game.co.za/account/login';
            }
        });
    }
};
/* OPT-100094 END */