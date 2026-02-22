const salesLog = {
    name: 'ins-sales-log-tracking',
    campId: 0,
    logType: 'c',
    expireTime: 33,
    track(id, data) {
        this.storageData = this.getLocalStorage();
        this.idIndex = this.storageData.findIndex((item) => item.id === id);

        if (this.idIndex > -1) {
            this.storageData[this.idIndex].data.push(data);
        } else {
            this.storageData.push({
                id,
                data: [data]
            });
        }

        Insider.storage.localStorage.set({
            name: this.name,
            value: this.storageData,
            expires: this.expireTime
        });
    },
    getLocalStorage() {
        return Insider.storage.localStorage.get(this.name) || [];
    }
};

function documentTrigger() {
    setTimeout(function () {
        Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
}

function compareProductListAndEventTrigger(newList, oldList) {
    var dispatchEvent = function (data, bool) {
        Insider.eventManager.dispatch('cart:count:update', {
            product: data,
            isAddedToCart: bool
        });

        Insider.storage.localStorage.set({
            name: 'ins-temp-product-list',
            value: Insider.utils.cart.getCartProductStorage()
        });
    };

    var removedProducts = oldList.filter(function (oldProduct) {
        return newList.filter(function (newProductControl) {
            return oldProduct.id === newProductControl.id;
        }).length === 0;
    });

    removedProducts.map(function (removedProduct) {
        dispatchEvent(removedProduct, false);
    });

    newList.map(function (newProduct) {
        var isOldListContainsNewProduct = oldList.filter(function (oldProduct) {
            return oldProduct.id === newProduct.id;
        }).length > 0;

        if (isOldListContainsNewProduct) {
            var quantityUpdatedProduct = oldList.filter(function (oldProduct) {
                return oldProduct.id === newProduct.id && oldProduct.quantity !== newProduct.quantity;
            })[0] || {};

            if (quantityUpdatedProduct.id) {
                if (quantityUpdatedProduct.quantity > newProduct.quantity) {
                    newProduct.quantity = quantityUpdatedProduct.quantity - newProduct.quantity;

                    dispatchEvent(newProduct, false);
                } else {
                    newProduct.quantity = newProduct.quantity - quantityUpdatedProduct.quantity;

                    dispatchEvent(newProduct, true);
                }
            }
        } else {
            dispatchEvent(newProduct, true);
        }
    });
}

if (Insider.systemRules.call('isOnCartPage')) {
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();

    documentTrigger();

    setTimeout(function () {
        var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];

        salesLog.track('isOnCartPage', {
            path: window.location.pathname,
            quantity: Insider.systemRules.call('getPaidProducts').length || 0,
            productList: Insider.systemRules.call('getPaidProducts'),
            oldProductList
        });

        compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
    }, 500);
}

var eventName = Insider.browser.isMobile() ? 'touchstart' : 'mousedown';

if (Insider.systemRules.call('isOnCartPage')) {
    Insider.eventManager.on(eventName, '#donation_form_btn_continue_with_isbankasi', function () {
        Insider.utils.cart.updateCartCount();
        Insider.utils.cart.updateCartCookies();

        documentTrigger();

        setTimeout(function () {
            var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];

            salesLog.track('isOnCartPage', {
                path: window.location.pathname,
                quantity: Insider.systemRules.call('getPaidProducts').length || 0,
                productList: Insider.systemRules.call('getPaidProducts'),
                oldProductList
            });

            compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
        }, 500);
    });
}

if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.eventManager.once('visibilitychange.ins:refresh:after:payment', document, function () {
        if (document.visibilityState === 'hidden') {
            Insider.storage.set({
                name: 'ins-after-payment-refresh-control',
                value: true
            });

            Insider.utils.cart.storeCartProductStorage({
                totalQuantity: 0,
                productList: []
            });

            Insider.storage.localStorage.set({
                name: 'total-cart-amount',
                value: 0
            });

            Insider.storage.localStorage.set({
                name: 'paid-products',
                value: []
            });

            Insider.storage.localStorage.set({
                name: 'ins-temp-product-list',
                value: []
            });

            documentTrigger();
        } else {
            Insider.storage.remove('ins-after-payment-refresh-control');
        }
    });
} else if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' &&
    (Insider.storage.localStorage.get('ins-after-payment-refresh-control') || false)) {
    Insider.storage.remove('ins-after-payment-refresh-control');
}