function setProductStorage(product, flag) {
    Insider.utils.cart.storeCartProductInformation(product, {
        count: parseInt(product.quantity),
        increase: flag
    });

    var total = Insider.storageAccessor.totalCartAmount();

    total += product.price * product.quantity;

    Insider.storage.localStorage.set({
        name: 'total-cart-amount',
        value: parseFloat(total.toFixed(2)) || 0
    });

    var storageProduct = Insider.utils.cart.getCartProductStorage();

    Insider.storage.localStorage.set({
        name: 'paid-products',
        value: storageProduct
    });

    Insider.storage.localStorage.set({
        name: 'ins-temp-product-list',
        value: storageProduct
    });

    Insider.eventManager.dispatch('cart:amount:update');
}

Insider.eventManager.once('click.add:to:cart:click', '#addToCartButton', function () {
    Insider.utils.product.setCategory();
    (Insider.targetingModules.setCartTargetingRules || Insider.fns.noop)();
});

return {
    addToBasket: function (productId, callback, payload) {
        if (productId === Insider.systemRules.call('getCurrentProduct').id &&
            Insider.systemRules.call('isOnProductPage')) {
            Insider.dom('#addToCartButton').click();
        } else {
            if (typeof (payload || {}).product === 'undefined') {
                Insider.logger.log('Payload parameter required!');
            } else {
                payload = payload.product;

                var currency = Insider.systemRules.call('getCurrency');
                var price = (payload.price || {})[currency] || payload.price || 0;
                var product = {
                    id: payload.id || payload.item_id || '',
                    img: payload.img || payload.image_url || '',
                    name: payload.name || '',
                    originalPrice: (payload.original_price || {})[currency] || payload.originalPrice || price,
                    price: price,
                    quantity: payload.quantity || payload.in_stock || 1,
                    url: payload.url,
                    time: Insider.dateHelper.now()
                };

                Insider.request.post({
                    url: '/sepet/add?insTrigger=true',
                    data: {
                        qty: 1,
                        productCodePost: (payload.product_attributes || {}).offer_code || '',
                        warrantySku: '',
                        CSRFToken: ((window.ACC || {}).config || {}).CSRFToken || '',
                    },
                    success: function (responseObject) {
                        var response = JSON.parse(responseObject.body || '{}') || {};
                        var popup = response.addToCartLayer || '<div></div>';

                        if (!Insider.dom('.cart_popup_error_msg:has(.alert)', popup).exists()) {
                            if (Insider.systemRules.call('isOnCartPage')) {
                                window.location.reload();
                            } else if (Insider.fns.hasParameter('/teslimat-odeme')) {
                                window.location.replace('https://www.teknosa.com/sepet');
                            } else {
                                Insider.dom('body').append(popup);
                                var eventName = Insider.browser.isMobile() ? 'touchstart' : 'mousedown';

                                Insider.dom('.mini-cart-count').text(parseInt((Insider.dom('.mini-cart-count' +
                                    ':first').text()) || 0) + 1);
                                Insider.eventManager.once(eventName + '.insClick',
                                    '.mnp-close, .link-inline:contains(Devam Et)',
                                    function () {
                                        Insider.dom('#addToCartLayer').remove();
                                    });

                                setProductStorage(product, true);
                            }
                        }
                    }
                });
            }
        }

        (callback || Insider.fns.noop)();
    }
};