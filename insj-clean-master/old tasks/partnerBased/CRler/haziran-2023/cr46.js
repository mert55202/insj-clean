function documentTrigger() {
    setTimeout(function () {
        Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
}

function parsePrice(stringPrice) {
    var price = 0;

    stringPrice = (stringPrice || '').toString();
    price = stringPrice.replace(/[^0-9.,]/g, '');

    if (price.slice(-3).indexOf(',') !== -1) {
        price = parseFloat(stringPrice.replace(/[^0-9,]/g, '').replace(',', '.')) || 0;
    } else if (price.slice(-3).indexOf('.') !== -1) {
        price = parseFloat(stringPrice.replace(/[^0-9.]/g, '')) || 0;
    } else {
        price = parseFloat(stringPrice.replace(/[^0-9]/g, '')) || 0;
    }

    return price;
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

    if (Insider.utils.cart.getCartProductStorage().length > 0) {
        removedProducts.map(function (removedProduct) {
            dispatchEvent(removedProduct, false);
        });
    } else if (removedProducts.length > 0) {
        dispatchEvent(removedProducts[0], false);
    }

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

function setStorage(totalQuantity, totalAmount, productList) {
    var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];

    Insider.utils.cart.storeCartProductStorage({
        totalQuantity: totalQuantity,
        productList: productList
    });

    Insider.storage.localStorage.set({
        name: 'paid-products',
        value: productList
    });

    Insider.storage.localStorage.set({
        name: 'total-cart-amount',
        value: parseFloat(totalAmount.toFixed(2)) || 0
    });

    documentTrigger();
    compareProductListAndEventTrigger(productList, oldProductList);
}

function updateFromCartPage() {
    var tokens = JSON.parse(Insider.storage.localStorage.get('KEY_SESSION_TOKENS') || '{}');
    var cartKey = Insider.storage.localStorage.get('KEY_CART_CODE');
    var zoneCode = Insider.storage.localStorage.get('KEY_ZONE_CODE'); /* OPT-125761 */

    Insider.request.get({
        url: !Insider.systemRules.call('isUserLoggedIn') ?
            'https://api-beta-game.walmart.com/occ/v2/game/channel/web/zone/' + zoneCode + '/users/' + /* OPT-125761 */
      'anonymous/carts/' + cartKey + '?fields=DEFAULT&calculationRequired=true' : 'https://api-beta' +
      '-game.walmart.com/occ/v2/game/channel/web/zone/' + zoneCode + '/users/' + (tokens.username || '') + /* OPT-125761 */
      '/carts/' + cartKey + '?fields=DEFAULT&calculationRequired=true',
        headers: {
            authorization: 'bearer ' + (tokens.access_token || ''),
            Accept: 'application/json, text/plain, */*'
        },
        success: function (cartResponse) {
            var productList = [];
            var totalQuantity = 0;
            var cartData = JSON.parse(cartResponse.response || '{}') || {};
            var totalCartAmount = parsePrice((cartData.totalPrice || {}).formattedValue);

            (cartData.entries || []).map(function (productRow) {
                var data = productRow.product || {};
                var quantity = parseInt(productRow.quantity) || 1;
                var price = parseFloat(((parseFloat((productRow.totalPrice || {}).value) || 0) / quantity)
                    .toFixed(2)) || 0;
                var url = data.url || '';
                var element = document.createElement('div');

                element.innerHTML = data.name || '';

                if (price > 0) {
                    productList.push({
                        id: Insider.utils.generateProductId((data.code || '').toString().trim()),
                        name: encodeURIComponent(Insider.dom(element).text().trim()),
                        price: price,
                        originalPrice: price,
                        img: (data.image || {}).url || '',
                        url: window.location.origin + url.split('?')[0],
                        quantity: quantity,
                        time: Insider.dateHelper.now()
                    });

                    totalQuantity += quantity;
                }
            });

            setStorage(totalQuantity, totalCartAmount, productList);
        }
    });
}

if (!(Insider.__external.ajaxListenerSrtr14993 || false)) {
    Insider.__external.ajaxListenerSrtr14993 = function (callback) {
        'use strict';

        var oldOpen = XMLHttpRequest.prototype.open;

        XMLHttpRequest.prototype.open = function (method, url) {
            this.addEventListener('readystatechange', function () {
                if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob' &&
              this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                    callback(url, method, this.response);
                }
            });

            oldOpen.apply(this, arguments);
        };
    };

    Insider.__external.ajaxListenerSrtr14993(function (url) {
        if ((url.indexOf('carts/addtocart') !== -1 || url.indexOf('occ/v2/game/channel/web/zone') !== -1 ||
           url.indexOf('carts') !== -1) && Insider.systemRules.call('isOnCartPage')) {
            setTimeout(function () {
                var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];

                Insider.utils.cart.updateCartCount();
                Insider.utils.cart.updateCartCookies();

                documentTrigger();
                compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
            }, 2000);
        } else if (url.indexOf('carts/addtocart') !== -1) {
            setTimeout(function () {
                updateFromCartPage();
            }, 2000);
        }
    });
}

if (Insider.systemRules.call('isUserLoggedIn') !== Insider.storage.localStorage.get('ins-last-logged-status')) {
    if (Insider.storage.localStorage.get('ins-last-logged-status') !== null &&
        !Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage')) {
        setTimeout(function () {
            updateFromCartPage();
        }, 1000);
    }

    Insider.storage.localStorage.set({
        name: 'ins-last-logged-status',
        value: Insider.systemRules.call('isUserLoggedIn')
    });
}

if (((window.location.pathname.indexOf('orderconfirmation') !== -1 &&
        Insider.fns.getParameter('status') === 'Failed') ||
       window.location.pathname.replace(/\//g, '') === 'orderhistoryneworders') &&
      !Insider.systemRules.call('isOnCartPage') &&
      Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' &&
      Insider.systemRules.call('getCartCount') > 0) {
    setTimeout(function () {
        updateFromCartPage();
    }, 1000);
}

if (Insider.systemRules.call('isOnCartPage')) {
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();

    documentTrigger();

    setTimeout(function () {
        var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];

        compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
    }, 500);
}

if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.eventManager.once('visibilitychange.ins:refresh:after:payment', document, function () {
        if (document.visibilityState === 'hidden') {
            Insider.storage.set({
                name: 'ins-after-payment-refresh-control',
                value: true
            });

            setStorage(0, 0, []);
        } else {
            Insider.storage.remove('ins-after-payment-refresh-control');
        }
    });
} else if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' &&
             (Insider.storage.localStorage.get('ins-after-payment-refresh-control') || false)) {
    Insider.storage.remove('ins-after-payment-refresh-control');
}