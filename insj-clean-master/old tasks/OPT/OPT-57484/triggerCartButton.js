/* OPT-57484 START */
if (typeof Insider.__external.ajaxListener !== 'function') {
    Insider.__external.ajaxListener = function (callback) {
        'use strict';

        var oldOpen = XMLHttpRequest.prototype.open;

        XMLHttpRequest.prototype.open = function (method, url) {
            this.addEventListener('readystatechange', function () {
                if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob'
                    && this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                    callback(url, this.response, method);
                }
            });

            oldOpen.apply(this, arguments);
        };
    };
}

function documentTrigger() {
    setTimeout(function () {
        Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
}

function autoUpdateCookie() {
    setTimeout(function () {
        Insider.storage.localStorage.set({
            name: 'total-cart-amount',
            value: Insider.systemRules.call('getTotalCartAmount')
        });

        documentTrigger();
    }, 250);
}

autoUpdateCookie();

function setProductStorage(product, flag) {
    Insider.utils.cart.storeCartProductInformation(product, {
        count: parseInt(product.quantity),
        increase: flag
    });

    autoUpdateCookie();
}

function updateStoragedPrice() {
    var updatedPrice = Insider.systemRules.call('getTotalCartAmount');
    var storage = Insider.storage.localStorage.get('ins-cart-product-list') || {
        totalQuantity: 0,
        productList: []
    };

    (storage.productList[0] || {}).price = updatedPrice;
    (storage.productList[0] || {}).originalPrice = updatedPrice;

    Insider.storage.localStorage.set({
        name: 'ins-cart-product-list',
        value: storage
    });

    Insider.storage.localStorage.set({
        name: 'paid-products',
        value: Insider.utils.cart.getCartProductStorage()
    });

    autoUpdateCookie();
}

function autoRemoveStorage() {
    var currentCartProductList = {
        totalQuantity: 0,
        productList: []
    };

    Insider.utils.cart.storeCartProductStorage(currentCartProductList);

    Insider.storage.localStorage.set({
        name: 'total-cart-amount',
        value: 0
    });
}

if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    window.addEventListener('beforeunload', function () {
        autoRemoveStorage();
    });
} else if (Insider.systemRules.call('isOnMainPage') || Insider.systemRules.call('isOnProductPage')) {
    autoRemoveStorage();
} else if (Insider.systemRules.call('isOnCartPage')) {
    updateStoragedPrice();
}

Insider.__external.ajaxListener(function (url, response, method) {
    if (url.indexOf('/Summary') > -1) {
        setTimeout(function () {
            autoRemoveStorage();

            var currentProduct = Insider.systemRules.call('getCurrentProduct');

            delete currentProduct.cats;

            currentProduct.time = Insider.dateHelper.getTime();
            currentProduct.price = Insider.systemRules.call('getTotalCartAmount');
            currentProduct.originalPrice = currentProduct.price;

            setProductStorage(currentProduct, true);
        }, 1000);
    }
});
/* OPT-57484 END */