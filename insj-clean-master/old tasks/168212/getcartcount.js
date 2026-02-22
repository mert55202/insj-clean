var count = 0;

if (Insider.systemRules.call('isOnCartPage')) {
    Insider.dom(Insider.systemRules.call('getPaidProducts')).each(function (key, product) {
        count += product.quantity;
    });
} else {
    count = (Insider.storageAccessor.cartProductList() || {}).totalQuantity || 0;
}

return count;