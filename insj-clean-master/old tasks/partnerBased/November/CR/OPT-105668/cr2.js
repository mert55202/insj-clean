/* OPT-88672 START */
var that = Insider.__external;

that.selectedProduct = {};

function updateCartProductStorages(totalQuantity, productList) {
    Insider.utils.cart.storeCartProductStorage({
        totalQuantity: totalQuantity,
        productList: productList
    });

    Insider.storage.localStorage.set({
        name: 'paid-products',
        value: productList
    });
}

function mergeDuplicateProducts(productList) {
    var _duplicates = {};

    return productList.map(function (productObject) {
        if (_duplicates[productObject.id]) {
            _duplicates[productObject.id] += productObject.quantity;
        } else {
            _duplicates[productObject.id] = productObject.quantity;

            return productObject;
        }
    }).filter(Boolean).map(function (product) {
        product.quantity = (_duplicates[product.id] || product.quantity);

        return product;
    });
}

function compareProductListAndEventTrigger(newList, oldList) {
    newList = mergeDuplicateProducts(newList);
    oldList = mergeDuplicateProducts(oldList);

    /* OPT-105668 START */
    oldList.forEach(function (product, index) {
        oldList[index].id = Number(product.id);
    });
    /* OPT-105668 END */

    var dispatchEvent = function (data, bool) {
        Insider.eventManager.dispatch('cart:count:update', {
            product: data,
            isAddedToCart: bool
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

                    Insider.utils.cart.updateTotalCartAmount(newProduct.quantity * newProduct.price, false);
                } else {
                    newProduct.quantity = newProduct.quantity - quantityUpdatedProduct.quantity;

                    dispatchEvent(newProduct, true);

                    Insider.utils.cart.updateTotalCartAmount(newProduct.quantity * newProduct.price, true);
                }
            }
        } else {
            dispatchEvent(newProduct, true);

            Insider.utils.cart.updateTotalCartAmount(newProduct.quantity * newProduct.price, true);
        }
    });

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

function updateStoragesFromCartPage() {
    var oldProductList = Insider.storageAccessor.cartProductList({ totalQuantity: 0, productList: []}); /* OPT-87674 */
    var newProductList = [];
    var totalQuantity = 0;

    Insider.dom('.merchandise').accessNodes(function (productRow) {
        var quantity = parseInt(Insider.dom('.qty', productRow).text());

        that.selectedProduct = {
            cats: Insider.systemRules.call('getCategories'),
            id: Number(Insider.dom('.row.has-hozl-gutter:first', productRow).prop('href').split('/').pop()),
            name: encodeURIComponent(Insider.dom('.merchandise-title', productRow).text().trim()),
            price: parsePrice(Insider.dom('.fee.cms-moneyColor', productRow).text()) / quantity,
            originalPrice: parsePrice(Insider.dom('.fee.cms-moneyColor', productRow).text()) / quantity,
            img: 'https:' + Insider.dom('img', productRow).attr('src') || '',
            url: Insider.dom('.row.has-hozl-gutter', productRow).prop('href'),
            quantity: quantity,
            time: Insider.dateHelper.now()
        };

        newProductList.push(that.selectedProduct);

        totalQuantity += that.selectedProduct.quantity;
    });

    updateCartProductStorages(totalQuantity, newProductList);

    compareProductListAndEventTrigger(newProductList, oldProductList.productList);
}

function updateCartAndSendEvents(oldProductList) {
    that.setProductStorageInformation(that.selectedProduct,
        that.selectedProduct.quantity
    );

    compareProductListAndEventTrigger(
        Insider.storageAccessor.cartProductList().productList, oldProductList.productList
    );
}

that.ajaxListener(function (url, response, method) {
    if (method === 'POST') {
        if (url.indexOf('InsertItem') > -1) {
            if ((JSON.parse(response) || {}).Message !== '已在購物車!' ||
                (JSON.parse(response) || {}).ReturnCode !== 'API5109!') {
                var oldProductList = Insider.storageAccessor.cartProductList({ totalQuantity: 0, productList: []});

                if (Insider.systemRules.call('isOnProductPage')) {
                    that.selectedProduct = Insider.systemRules.call('getCurrentProduct');

                    updateCartAndSendEvents(oldProductList);
                } else if (Insider.systemRules.call('isOnCategoryPage') ||
                    Insider.systemRules.call('isOnMainPage')) {
                    updateCartAndSendEvents(oldProductList);
                }
            }
        } else if ((url.indexOf('UpdateShoppingCartQty') > -1 || url.indexOf('GetShoppingCartPromotionInfo') > -1) &&
            Insider.systemRules.call('isOnCartPage')) {
            setTimeout(function () {
                updateStoragesFromCartPage();
            }, 500); /* OPT-105668 */
        }
    }
});

Insider.eventManager.once((Insider.browser.isMobile() ? 'touchstart' : 'mousedown') +
    '.ins:update:product:from:categoryas', '.sc-bdvvtL.cLKtRb', function () {
    that.updateProductDataFromCategoryPage(parsePrice);
});

/*if (Insider.systemRules.call('isOnCartPage')) {
    Insider.fns.onElementLoaded('.merchandise', function () {
        setTimeout(function () {
            updateStoragesFromCartPage();
        }, 1000);
    }).listen();
} OPT-105668 */

function removeProductFromMinicart(productId) {
    var newCartProductList = Insider.storageAccessor.cartProductList({ totalQuantity: 0, productList: []});

    newCartProductList.productList = newCartProductList.productList.filter(function (cartProduct) {
        if (cartProduct.id === productId) {
            newCartProductList.totalQuantity -= cartProduct.quantity;

            return false;
        }

        return true;
    });

    compareProductListAndEventTrigger(
        newCartProductList.productList, Insider.storageAccessor.cartProductList().productList
    );

    updateCartProductStorages(newCartProductList.totalQuantity, newCartProductList.productList);
}

Insider.eventManager.once('click.ins:remove:item:from:minicart:addsadsa', '.remove-product-link', function (event) {
    setTimeout(function () {
        var productId = Number((Insider.dom(event.target).parents('.nav-shopping-cart-li').find('.nav-shopping-cart-link')
            .attr('href') || '').split('/').pop());

        removeProductFromMinicart(productId);
    }, 2000);
});

function autoRemoveStorage() {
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

    setTimeout(function () {
        Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
}

if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.eventManager.once('visibilitychange.ins:refresh:after:payment', document, function () {
        if (document.visibilityState === 'hidden') {
            Insider.storage.set({
                name: 'ins-after-payment-refresh-control',
                value: true
            });

            Insider.storage.set({
                name: 'ins-last-afterpayment-link',
                value: window.location.href
            });

            autoRemoveStorage();
        } else {
            Insider.storage.remove('ins-after-payment-refresh-control');
        }
    });
} else if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' &&
             (Insider.storage.localStorage.get('ins-after-payment-refresh-control') || false)) {
    Insider.storage.remove('ins-after-payment-refresh-control');
}

if (Insider.systemRules.call('isUserLoggedIn') !==
    (Insider.storage.localStorage.get('ins-is-user-logged-in') || false)) {
    if (!Insider.systemRules.call('isUserLoggedIn')) {
        setTimeout(function () {
            if (!Insider.systemRules.call('isOnAfterPaymentPage')) {
                autoRemoveStorage();
            }
        }, 2000);
    }

    Insider.storage.localStorage.set({
        name: 'ins-is-user-logged-in',
        value: Insider.systemRules.call('isUserLoggedIn')
    });
}
/* OPT-88672 END*/