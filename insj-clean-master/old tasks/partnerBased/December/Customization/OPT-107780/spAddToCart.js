Insider.eventManager.once('click.add:to:cart:click', '[type=submit]:contains(Add)', function () {
    Insider.utils.product.setCategory();
    (Insider.targetingModules.setCartTargetingRules || Insider.fns.noop)();
});

return {
    addToBasket: function (productid, callback, payload) {
        if (typeof window.$nuxt.$store.dispatch === 'function' && !Insider.fns.hasParameter('/checkout/')) {
            var productAttributes = ((payload || {}).product || {}).product_attributes || {};
            var variants = JSON.parse(productAttributes.variants || '[]') || [];
            var qtyValues = variants.map(function (variant) {
                return variant.qty;
            }) || [];
            var qtyMax = Math.max.apply(Math, qtyValues);
            var maxQtyObject = variants.filter(function (variant) {
                return variant.qty === qtyMax;
            })[0] || {};
            var variantId = maxQtyObject.id || '';
            var addedProductQuantity = (Insider.utils.cart.getCartProductStorage()
                .filter(function (cartProduct) {
                    return cartProduct.id === productid;
                })[0] || {}).quantity || 0;

            if (qtyMax !== addedProductQuantity) {
                window.$nuxt.$store.dispatch('cart/addItem', {
                    origin: 'other',
                    productId: (productAttributes.objectId || '').replace(/"/g, ''),
                    variantId: variantId
                }).then(function () {
                    if (Insider.systemRules.call('isOnCartPage')) {
                        setTimeout(function () {
                            window.location.reload();
                        }, 2000);
                    } else {
                        window.$nuxt.$store.dispatch('cart/openOverlay');
                    }
                });
            }
        }

        (callback || Insider.fns.noop)();
    }
};