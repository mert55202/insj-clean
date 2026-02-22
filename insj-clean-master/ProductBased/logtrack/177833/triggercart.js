/* OPT-177833 START */
const salesLog = {
    name: 'ins-sales-log-tracking',
    expireTime: 3,
    track(id, data) {
        this.storageData = this.getLocalStorage();
        this.lastLog = (this.storageData[this.storageData.length - 1] || {});
        this.lastData = (this.lastLog.data || [])[0] || '{}';
        this.log = {
            id,
            path: window.location.pathname,
            cas: Insider.storageAccessor.totalCartAmount(),
            pps: (Insider.storageAccessor.paidProducts() || []).length,
            ca: Insider.systemRules.call('getTotalCartAmount'),
            pp: (Insider.systemRules.call('getPaidProducts') || []).length
        };

        if (!Insider.fns.isUndefined(data)) {
            this.log.data = [data];
        }

        if (this.isSameLastLog(id, data)) {
            this.log.lc = this.lastLog.lc + 1 || 2;
            this.storageData[this.storageData.length - 1] = this.log;
        } else {
            this.storageData.push(this.log);
        }

        Insider.storage.localStorage.set({
            name: this.name,
            value: this.storageData,
            expires: this.expireTime
        });
    },
    getLocalStorage() {
        return Insider.storage.localStorage.get(this.name) || [];
    },
    isSameLastLog(id, data) {
        this.isSameId = this.lastLog.id === id;
        this.isSameCAS = this.lastLog.cas === Insider.storageAccessor.totalCartAmount();
        this.isSamePPS = this.lastLog.pps === (Insider.storageAccessor.paidProducts() || []).length;
        this.isSameCA = this.lastLog.ca === Insider.systemRules.call('getTotalCartAmount');
        this.isSamePP = this.lastLog.pp === (Insider.systemRules.call('getPaidProducts') || []).length;
        this.isSameData = Insider.fns.stringify((this.lastLog.data || [])[0]) === Insider.fns.stringify(data);

        return this.isSameId && this.isSameData && this.isSameCAS && this.isSamePPS && this.isSameCA && this.isSamePP;
    }
};
/* OPT-177833 END */

function dT() {
    setTimeout(function () {
        Insider.eventManager.dispatch("cart:amount:update");
    }, 250);
}
function pP(str) {
    str = (str || "").toString();
    var price = 0;
    price = str.replace(/[^0-9.,]/g, "");
    if (price.slice(-3).indexOf(",") !== -1) {
        price = parseFloat(str.replace(/[^0-9,]/g, "").replace(",", ".")) || 0;
    } else if (price.slice(-3).indexOf(".") !== -1) {
        price = parseFloat(str.replace(/[^0-9.]/g, "")) || 0;
    } else {
        price = parseFloat(str.replace(/[^0-9]/g, "")) || 0;
    }
    return price;
}
function removeStorage() {
    var oneProduct = (Insider.storage.localStorage.get("ins-temp-product-list") || [])[0] || {};
    if (oneProduct.price > 0) {
        setTimeout(function () {
            Insider.eventManager.dispatch("cart:count:update", { product: oneProduct, isAddedToCart: false });
        }, 500);
        Insider.utils.cart.storeCartProductStorage({ totalQuantity: 0, productList: [] });
        Insider.storage.localStorage.set({ name: "total-cart-amount", value: 0 });
        Insider.storage.localStorage.set({ name: "paid-products", value: [] });
        Insider.storage.localStorage.set({ name: "ins-temp-product-list", value: [] });
        dT();
    }
}
function compare(newList, oldList) {
    var dispatchEvent = function (data, bool) {
        if (!(Insider.systemRules.call("isOnCartPage") && Insider.utils.cart.getCartProductStorage().length === 0 && (Insider.__external.isCartRefreshSrtr18528 || false))) {
            Insider.eventManager.dispatch("cart:count:update", { product: data, isAddedToCart: bool });
        }
        Insider.storage.localStorage.set({ name: "ins-temp-product-list", value: Insider.utils.cart.getCartProductStorage() });
    };
    var removedProducts = oldList.filter(function (oldProduct) {
        return (
            newList.filter(function (newProductControl) {
                return oldProduct.id === newProductControl.id;
            }).length === 0
        );
    });
    if (Insider.utils.cart.getCartProductStorage().length > 0) {
        removedProducts.map(function (removedProduct) {
            dispatchEvent(removedProduct, false);
        });
    } else if (removedProducts.length > 0) {
        dispatchEvent(removedProducts[0], false);
    }
    newList.map(function (newProduct) {
        var isOldListContainsNewProduct =
            oldList.filter(function (oldProduct) {
                return oldProduct.id === newProduct.id;
            }).length > 0;
        if (isOldListContainsNewProduct) {
            var quantityUpdatedProduct =
                oldList.filter(function (oldProduct) {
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
function set(product,id) {
    var oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
    var insCartProductList = Insider.storageAccessor.cartProductList();
    var total = Insider.storageAccessor.totalCartAmount();
    var productList = insCartProductList.productList || [];
    var totalQty = insCartProductList.totalQuantity || 0;
    var dup = {};
    productList.push(product);
    total += product.price * product.quantity;
    totalQty += product.quantity;
    var newList = productList
        .map(function (p) {
            if (dup[p.id]) {
                dup[p.id] += p.quantity;
            } else {
                dup[p.id] = p.quantity;
                return p;
            }
        })
        .filter(Boolean)
        .map(function (single) {
            single.quantity = dup[single.id] || single.quantity;
            return single;
        });
    Insider.utils.cart.storeCartProductStorage({ totalQuantity: totalQty, productList: newList });
    Insider.storage.localStorage.set({ name: "paid-products", value: newList });
    Insider.storage.localStorage.set({ name: "total-cart-amount", value: parseFloat(total.toFixed(2)) || 0 });
    dT();
    compare(newList, oldProductList);
    salesLog.track(id, {
        'total-Quantity': totalQuantity,
        'cart-amount': parseFloat(totalAmount.toFixed(2)) || 0,
        'product-list': productList.length
    });
}
var eventName = Insider.browser.isMobile() ? "touchstart" : "mousedown";
Insider.eventManager.off(eventName, ".multiple-products .product-list .buy:not(.notAvailable)").on(eventName, ".multiple-products .product-list .buy:not(.notAvailable)", function () {
    var element = Insider.dom(this).closest(".product-list");
    var price = pP(Insider.dom(".promotion-price:first", element).text());
    price > 0 &&
        set({
            id: (Insider.dom("div:first", element).attr("class") || "").trim(),
            name: encodeURIComponent(Insider.dom(".name:first", element).text().trim()),
            price: price,
            originalPrice: pP(Insider.dom(".promotion .price:first", element).text()) || price,
            img: (Insider.dom(".img-one", element).prop("src") || "").split("?")[0],
            url: (Insider.dom("a", element).prop("href") || "").split("?")[0],
            quantity: 1,
            time: Insider.dateHelper.now(),
        },'.multiple-products .product-list .buy:not(.notAvailable)');
});
Insider.eventManager.off(eventName, ".wishlist-product .button.primary").on(eventName, ".wishlist-product .button.primary", function () {
    var element = Insider.dom(this).closest(".wishlist__item.base-list__item");
    var price = pP(Insider.dom(".wishlist-product-price__main:first", element).text());
    price > 0 &&
        set({
            id: (Insider.dom(".wishlist-product", element).attr("data-modelcode") || "").trim(),
            name: encodeURIComponent(Insider.dom(".wishlist-product__name:first", element).text().trim()),
            price: price,
            originalPrice: price,
            img: (Insider.dom(".wishlist-product__image", element).prop("src") || "").split("?")[0],
            url: window.location.href,
            quantity: 1,
            time: Insider.dateHelper.now(),
        },'.wishlist__item.base-list__item');
});
Insider.eventManager.off(eventName, ".product-content-wrapper .btn-add-to-basket:not(.outOfStock)").on(eventName, ".product-content-wrapper .btn-add-to-basket:not(.outOfStock)", function () {
    var element = Insider.dom(this).closest(".product-item");
    var price = pP(Insider.dom(".price .ng-binding:last", element).text());
    price > 0 &&
        set({
            id: (Insider.dom(element).attr("data-modelcode") || "").trim(),
            name: encodeURIComponent(Insider.dom(".product-title:first", element).text().trim()),
            price: price,
            originalPrice: pP(Insider.dom(".product-promo del:last", element).text()) || price,
            img: (Insider.dom(".primary-image", element).prop("src") || "").split("?")[0],
            url: (Insider.dom("a", element).prop("href") || "").split("?")[0],
            quantity: 1,
            time: Insider.dateHelper.now(),
        },'product-content-wrapper .btn-add-to-basket:not(.outOfStock)');
});
if (!(Insider.__external.ajaxListenerSrtr18528 || false)) {
    Insider.__external.ajaxListenerSrtr18528 = function (callback) {
        "use strict";
        var oldOpen = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function (method, url) {
            this.addEventListener("readystatechange", function () {
                if (this.responseType !== "arraybuffer" && this.responseType !== "blob" && this.readyState === 4 && this.status === 200 && typeof callback === "function") {
                    callback(url, method, this.response);
                }
            });
            oldOpen.apply(this, arguments);
        };
    };
    Insider.__external.ajaxListenerSrtr18528(function (url, method, response) {
        if (url.indexOf("/cart") !== -1 && Insider.systemRules.call("isOnCartPage")) {
            salesLog.track('ajaxlisteneroutofsettimeout', {
                'product-list': Insider.systemRules.call("getPaidProducts").length,
                'old-product-list': oldProductList.length,
                'page_type': Insider.systemRules.call("isOnCartPage")
            });
            setTimeout(function () {
                var oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
                Insider.utils.cart.updateCartCount();
                Insider.utils.cart.updateCartCookies();
                dT();
                compare(Insider.systemRules.call("getPaidProducts"), oldProductList);

                salesLog.track('ajaxlistener', {
                    'product-list': Insider.systemRules.call("getPaidProducts").length,
                    'old-product-list': oldProductList.length,
                    'page_type': Insider.systemRules.call("isOnCartPage")
                });
            }, 1000);
        } else if (url.indexOf("/addToCart") !== -1) {
            var cartData = JSON.parse(response || "{}") || {};
            if ((cartData.resultMessage || "") === "SUCCESS") {
                if (Insider.systemRules.call("isOnProductPage")) {
                    var currentProduct = Insider.systemRules.call("getCurrentProduct");
                    delete currentProduct.cats;
                    currentProduct.time = Insider.dateHelper.now();
                    set(currentProduct, true);
                }
            }
        }
    });
}
setTimeout(function () {
    if (Insider.systemRules.call("isUserLoggedIn") !== Insider.storage.localStorage.get("ins-last-logged-status") && !Insider.systemRules.call("isOnCartPage") && !Insider.systemRules.call("isOnAfterPaymentPage")) {
        if (!Insider.systemRules.call("isUserLoggedIn") && Insider.storage.localStorage.get("ins-last-logged-status") !== null) {
            removeStorage();
        }
        Insider.storage.localStorage.set({ name: "ins-last-logged-status", value: Insider.systemRules.call("isUserLoggedIn") });
    }
}, 1000);
if (Insider.systemRules.call("isOnCartPage")) {
    Insider.__external.isCartRefreshSrtr18528 = true;
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();
    dT();
    setTimeout(function () {
        var oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
        compare(Insider.systemRules.call("getPaidProducts"), oldProductList);
        salesLog.track('isoncartpage', {
            'product-list': Insider.systemRules.call("getPaidProducts").length,
            'old-product-list': oldProductList.length
        });
    }, 1000);
}
if (Insider.systemRules.call("isOnAfterPaymentPage")) {
    Insider.eventManager.once("visibilitychange.ins:refresh:after:payment", document, function () {
        if (document.visibilityState === "hidden") {
            Insider.storage.set({ name: "ins-after-payment-refresh-control", value: true });
            removeStorage();
        } else {
            Insider.storage.remove("ins-after-payment-refresh-control");
        }
    });
} else if (Insider.utils.getDataFromIO("page", "type").toLowerCase() !== "confirmation" && (Insider.storage.localStorage.get("ins-after-payment-refresh-control") || false)) {
    Insider.storage.remove("ins-after-payment-refresh-control");
}
