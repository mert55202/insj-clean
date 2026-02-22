function documentTrigger() {
    setTimeout(function () {
        Insider.eventManager.dispatch("cart:amount:update");
    }, 250);
}
function parsePrice(stringPrice) {
    var price = 0;
    stringPrice = (stringPrice || "").toString();
    price = stringPrice.replace(/[^0-9.,]/g, "");
    if (price.slice(-3).indexOf(",") !== -1) {
        price = parseFloat(stringPrice.replace(/[^0-9,]/g, "").replace(",", ".")) || 0;
    } else if (price.slice(-3).indexOf(".") !== -1) {
        price = parseFloat(stringPrice.replace(/[^0-9.]/g, "")) || 0;
    } else {
        price = parseFloat(stringPrice.replace(/[^0-9]/g, "")) || 0;
    }
    return price;
}
function compareProductListAndEventTrigger(newList, oldList) {
    var dispatchEvent = function (data, bool) {
        Insider.eventManager.dispatch("cart:count:update", { product: data, isAddedToCart: bool });
        Insider.storage.localStorage.set({ name: "ins-temp-product-list", value: Insider.utils.cart.getCartProductStorage() });
    };
    var removedProducts = oldList.filter(function (oldProduct) {
        return (
            newList.filter(function (newProductControl) {
                return oldProduct.id === newProductControl.id;
            }).length === 0
        );
    });
    /* SRTR-24162 START */
    if (Insider.__external.loginSrtr24162 === true) {
        delete Insider.__external.loginSrtr24162;
        Insider.storage.localStorage.set({
            name: 'ins-temp-product-list',
            value: []
        }); /* SRTR-24162 END */
    } else if (Insider.utils.cart.getCartProductStorage().length > 0) {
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
function dataLayerListener(callback) {
    var originalDataLayerPush = (window.dataLayer || []).push;
    window.dataLayer.push = function () {
        originalDataLayerPush.apply(this, arguments);
        callback(arguments[0]);
    };
}
/* SRTR-21746 START */ function setStorage(totalQuantity, totalAmount, productList) {
    var oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
    Insider.utils.cart.storeCartProductStorage({ totalQuantity: totalQuantity, productList: productList });
    Insider.storage.localStorage.set({ name: "paid-products", value: productList });
    Insider.storage.localStorage.set({ name: "total-cart-amount", value: parseFloat(totalAmount.toFixed(2)) || 0 });
    documentTrigger();
    compareProductListAndEventTrigger(productList, oldProductList);
}
function updateOnCart() {
    setTimeout(function () {
        if (Insider.systemRules.call("isOnCartPage")) {
            var oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
            Insider.utils.cart.updateCartCount();
            Insider.utils.cart.updateCartCookies();
            compareProductListAndEventTrigger(Insider.systemRules.call("getPaidProducts"), oldProductList);
            documentTrigger();
            /* SRTR-24162 START */
            if (Insider.__external.loginSrtr24162 !== true) {
                compareProductListAndEventTrigger(productList, oldProductList);
            } else if (Insider.__external.loginSrtr24162 === true) {
                Insider.storage.localStorage.set({
                    name: 'ins-temp-product-list',
                    value: productList
                });
                delete Insider.__external.loginSrtr24162;
            } /* SRTR-24162 END */
        }
    }, 1000);
}
function checkLoginState() {
    if (Insider.systemRules.call('isUserLoggedIn') !== Insider.storage.localStorage.get('ins-last-logged')) {
        if (!Insider.systemRules.call('isUserLoggedIn') && Insider.storage.localStorage.get('ins-last-logged') !== null && !Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage')) {
            setTimeout(function() {
                setStorage(0, 0, []);
            }, 250); /* SRTR-24162 START */
        } else if (Insider.systemRules.call('isUserLoggedIn')) {
            Insider.request.get({
                url: '/on/demandware.store/Sites-Micromania-Site/default/Cart-Get'
            });
        }
        if (Insider.storage.localStorage.get('ins-last-logged') !== null) {
            Insider.__external.loginSrtr24162 = true;
        } /* SRTR-24162 END */
        Insider.storage.localStorage.set({
            name: 'ins-last-logged',
            value: Insider.systemRules.call('isUserLoggedIn')
        });
    }
}
if (!(Insider.__external.ajaxListenerSrtr14545 || false)) {
    Insider.__external.ajaxListenerSrtr14545 = function (callback) {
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
    Insider.__external.ajaxListenerSrtr14545(function (url, method, response) {
        /* SRTR-21746 START */ if (
            url.indexOf("/users/") !== -1 &&
            url.indexOf("/carts") !== -1 &&
            url.indexOf("delivery") === -1 &&
            method === "GET" &&
            (((JSON.parse(response || "{}") || {}).type || "").indexOf("cart") !== -1 || typeof ((JSON.parse(response || "{}") || {}).carts || [])[0] !== "undefined") &&
            !Insider.systemRules.call("isOnAfterPaymentPage")
        ) {
            setTimeout(function () {
                if (Insider.systemRules.call("isOnCartPage")) {
                    updateOnCart();
                } else {
                    var productList = [];
                    var totalQuantity = 0;
                    var totalAmount = 0;
                    var parsedRes = JSON.parse(response || "{}") || {};
                    var cartRes = typeof (parsedRes.carts || [])[0] !== "undefined" ? (parsedRes.carts || [])[0] || {} : parsedRes;
                    var totalPaid = parsePrice((cartRes.totalPriceWithoutDelivery || {}).formattedValue);
                    (cartRes.entries || []).map(function (item) {
                        var productInfo = item.product || {};
                        var totalPrice = parsePrice((item.totalPrice || {}).formattedValue);
                        var quantity = (totalPrice > 0 && parseInt(item.quantity)) || 1;
                        var price = parsePrice((productInfo.price || {}).value);
                        var name = document.createElement("div");
                        var image = (((productInfo.images || [])[0] || {}).url || "").split("?")[0];
                        var productUrl = (productInfo.url || "").split("?")[0];
                        var cats = [];
                        name.innerHTML = (productInfo.name || "").toString().replace(/\s+/g, " ").trim();
                        (productInfo.categoryNameHierarchy || "")
                            .toString()
                            .split("/")
                            .map(function (category) {
                                var cateText = (category || "").toString().trim();
                                cateText !== "" && cateText !== "undefined" && cats.indexOf(cateText) === -1 && cats.push(cateText);
                            });
                        if (price > 0 && totalPrice > 0) {
                            productList.push({
                                id: (productInfo.code || "").toString().trim().replace("BP_", ""),
                                name: encodeURIComponent(Insider.dom(name).text().trim()),
                                price: price,
                                originalPrice: parsePrice((productInfo.price || {}).oldValue) || price,
                                img: image !== "" && image.indexOf(window.location.origin) ? window.location.origin + image : image,
                                url: productUrl !== "" && productUrl.indexOf(window.location.origin) ? window.location.origin + productUrl : productUrl,
                                cats: cats,
                                quantity: quantity,
                                time: Insider.dateHelper.now(),
                            });
                            totalAmount += price * quantity;
                            totalQuantity += quantity;
                        }
                    });
                    setStorage(totalQuantity, totalPaid || totalAmount, productList);
                }
            }, 1000);
        } else if (url.indexOf("/token") !== -1 && Insider.systemRules.call("isOnCartPage") && !Insider.systemRules.call("isOnAfterPaymentPage")) {
            updateOnCart();
        } else if (url.indexOf("/authorizationserver/oauth/revoke") !== -1) {
            checkLoginState();
        } /* SRTR-21746 END */
    });
    dataLayerListener(function (newData) {
        /* SRTR-21746 START */ if ((newData.eventLabel || "").toString().toLowerCase() === "account creation" && (newData.eventLabel || "").toString().toLowerCase() === "complete") {
            /* SRTR-21746 END */ Insider.__external.isOnRegSuccessPageSrtr14545 = true;
        }
    });
}
/* SRTR-21746 START */ function reInit() {
    Insider.__external.isOnCartPageSrtr21746 = true;
    Insider.eventManager.dispatch("init-manager:re-initialize");
}
if (window.location.pathname.toLowerCase().replace(/\//g, "") === "cart") {
    Insider.__external.isOnCartPageSrtr21746 = Insider.systemRules.call("isOnCartPage");
    var count = 0;
    var reinitFunction = function () {
        setTimeout(function () {
            if (!Insider.dom(".cart-item__actions .loading-spinner").exists()) {
                if (Insider.dom(".cartPageMain e2-quantity-selector").exists()) {
                    reInit();
                } else if (Insider.dom(".e2-cart-page .EmptyCartSlot").exists()) {
                    setTimeout(function () {
                        reInit();
                    }, 1500);
                } else if (count < 8) {
                    count += 1;
                    reinitFunction();
                }
            }
        }, 1500);
    };
    !(Insider.__external.isOnCartPageSrtr21746 || false) && reinitFunction();
}
setTimeout(function () {
    checkLoginState();
}, 1000);
if (Insider.systemRules.call("isOnCartPage")) {
    setTimeout(function () {
        updateOnCart();
    }, 1000);
}
/* SRTR-21746 END */ setTimeout(function () {
    if (Insider.systemRules.call("isOnMainPage") && !Insider.systemRules.call("isUserLoggedIn") && Insider.dom(".MiniCartSlot .count").exists() && (parseInt(Insider.dom(".MiniCartSlot .count:first").text()) || 1) === 0) {
        setTimeout(function () {
            setStorage(0, 0, []); /* SRTR-21746 */
        }, 1000);
    }
}, 3000);
if (Insider.systemRules.call("isOnAfterPaymentPage")) {
    Insider.eventManager.once("visibilitychange.ins:refresh:after:payment", document, function () {
        if (document.visibilityState === "hidden") {
            Insider.storage.set({ name: "ins-after-payment-refresh-control", value: true });
            setStorage(0, 0, []); /* SRTR-21746 */
        } else {
            Insider.storage.remove("ins-after-payment-refresh-control");
        }
    });
} else if (Insider.utils.getDataFromIO("page", "type").toLowerCase() !== "confirmation" && (Insider.storage.localStorage.get("ins-after-payment-refresh-control") || false)) {
    Insider.storage.remove("ins-after-payment-refresh-control");
}
