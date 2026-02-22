Insider.eventManager.once('click.add:to:cart:click',
    '.pdp-container .product-detail-section .showAddtoCart #addToCart',
    function () {
        Insider.utils.product.setCategory();
        (Insider.targetingModules.setCartTargetingRules || Insider.fns.noop)();
    });

return {
    addToBasket: function (productId, callback, payload) {
        if (productId === Insider.systemRules.call('getCurrentProduct').id &&
            Insider.systemRules.call('isOnProductPage')) {
            if (Insider.dom('.pdp-container .product-detail-section .showAddtoCart #addToCart:visible:first')
                .exists()) {
                Insider.dom('.pdp-container .product-detail-section .showAddtoCart #addToCart:visible:first')
                    .click();
            } else if (Insider.dom("#Product-Pop-up-iframe").exists()) {
                window.jQuery("#Product-Pop-up-iframe").contents()
                    .find('.pdp-container .product-detail-section .showAddtoCart #addToCart:visible:first').click();
            }
        } else {
            if (typeof (payload || {}).product === 'undefined') {
                Insider.logger.log('Payload parameter required!');
            } else {
                payload = payload.product;

                var currency = Insider.systemRules.call('getCurrency');
                var price = (payload.price || {})[currency] || payload.price || 0;
                var product = {
                    id: payload.id || '',
                    img: payload.img || '',
                    name: payload.name || '',
                    originalPrice: (payload.original_price || {})[currency] || payload.originalPrice || price,
                    price: price,
                    quantity: payload.quantity || 1,
                    url: payload.url.split('/').slice(-1)[0].indexOf('-') !== -1 ?
                        (payload.product_attributes.product_alternative_url || '') : payload.url,
                    time: Insider.dateHelper.now()
                };

                if (payload.url.indexOf(payload.product_attributes.product_alternative_url) !== -1) {
                    product.url = payload.url.replaceAll(payload.url.split('/').slice(-1)[0],
                        payload.url.split('/').slice(-1)[0].replace(/[^0-9]/g, ''));
                }

                Insider.request.get({
                    url: product.url || '',
                    success: function (responseObject) {
                        var div = document.createElement('div');

                        Insider.dom(div).html(responseObject.body);

                        typeof window.jQuery !== 'undefined' && Insider.request.post({
                            url: '/cart/add',
                            data: window.jQuery('#addToCartForm', div).serialize(),
                            success: function () {
                                if (Insider.systemRules.call('isOnCartPage')) {
                                    window.location.reload();
                                } else {
                                    Insider.dom('.center-header srg-cart-root srg-cart-icon ' +
                                        '.right-nav-cart.white.js-fa-hover').click();
                                }
                            }
                        });
                    }
                });
            }
        }

        (callback || Insider.fns.noop)();
    }
};