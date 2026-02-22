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
function mergeDuplicateProducts(productList) {
    var duplicates = {};
    return productList
        .map(function (productObject) {
            if (duplicates[productObject.id]) {
                duplicates[productObject.id] += productObject.quantity;
            } else {
                duplicates[productObject.id] = productObject.quantity;
                return productObject;
            }
        })
        .filter(Boolean)
        .map(function (product) {
            product.quantity = duplicates[product.id] || product.quantity;
            return product;
        });
}
function compareProductListAndEventTrigger(newList, oldList) {
    var dispatchEvent = function (data, bool) {
        data.quantity = data.quantity > 100 ? 100 : data.quantity;
        /* OPT-128764 */ if (!(Insider.systemRules.call("isOnCartPage") && Insider.utils.cart.getCartProductStorage().length === 0 && (Insider.__external.isCartRefreshSrtr16667 || false))) {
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
function setStorage(totalQuantity, totalAmount, productList) {
    var oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
    productList = mergeDuplicateProducts(productList);
    Insider.utils.cart.storeCartProductStorage({ totalQuantity: totalQuantity, productList: productList });
    Insider.storage.localStorage.set({ name: "paid-products", value: productList });
    Insider.storage.localStorage.set({ name: "total-cart-amount", value: parseFloat(totalAmount.toFixed(2)) || 0 });
    documentTrigger();
    compareProductListAndEventTrigger(productList, oldProductList);
}
function setProductStorage(product) {
    var insCartProductList = Insider.storageAccessor.cartProductList();
    var totalAmount = Insider.storageAccessor.totalCartAmount();
    var productList = insCartProductList.productList || [];
    var totalQuantity = insCartProductList.totalQuantity || 0;
    productList.push(product);
    totalAmount += product.price * product.quantity;
    totalQuantity += product.quantity;

    salesLog.track('noncart-nonafterpayment', {
        'total-Quantity': totalQuantity,
        'cart-amount': totalCartAmount,
        'product-list': productList.length
    });
    setStorage(totalQuantity, totalAmount, productList);
}
function updateFromMiniCart() {
    if (Insider.dom("#modal-mini-cart").exists()) {
        var productList = [];
        var totalQuantity = 0;
        var totalCartAmount = 0;
        var alterNativeTotal = parsePrice(Insider.dom(".modal-footer .mmc-total .prc-last:first").text());
        Insider.dom(".mmc-rows .mmc-row").accessNodes(function (productRow) {
            var quantity = parsePrice(Insider.dom(".prd-row-qty:first", productRow).text()) || 1;
            var price = parseFloat((parsePrice(Insider.dom(".prc.prc-last:first", productRow).text()) / quantity).toFixed(2)) || 0;
            var url = Insider.dom(".prd-row-title a", productRow);
            var image = (Insider.dom(".prd-row-media img", productRow).prop("src") || "").split("?")[0];
            if (price > 0) {
                productList.push({
                    id: (Insider.dom(".js-product-code", productRow).val() || "").trim(),
                    name: encodeURIComponent(url.text().trim()),
                    price: price,
                    originalPrice: price,
                    img: image.split("/mnresize")[0] + "/productimage/" + image.split("/productimage/").slice(-1)[0],
                    url: (url.prop("href") || "").split("?")[0],
                    quantity: quantity,
                    time: Insider.dateHelper.now(),
                });
                totalCartAmount += price * quantity;
                totalQuantity += quantity;
            }
        });

        salesLog.track('noncart-nonafterpayment', {
            'total-Quantity': totalQuantity,
            'cart-amount': alterNativeTotal || totalCartAmount,
            'product-list': productList.length
        });

        setStorage(totalQuantity, alterNativeTotal || totalCartAmount, productList);
    }
}
Insider.__external.ajaxListenerSrtr16667 = function (callback) {
    "use strict";
    var oldOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener("readystatechange", function () {
            if (url.indexOf("/sepet/add") !== -1 && this.responseType === "blob" && this.readyState === 4 && this.status === 200 && typeof callback === "function") {
                var reader = new FileReader();
                reader.onload = function () {
                    callback(url, method, reader.result);
                };
                reader.readAsText(this.response);
            } else if (this.responseType !== "arraybuffer" && this.responseType !== "blob" && this.readyState === 4 && this.status === 200 && typeof callback === "function") {
                callback(url, method, this.response);
            }
        });
        oldOpen.apply(this, arguments);
    };
};
Insider.__external.ajaxListenerSrtr16667(function (url, method, response) {
    if (url.indexOf("/sepet/add") !== -1 && url.indexOf("insTrigger") === -1 && !Insider.systemRules.call("isOnCartPage") && !Insider.systemRules.call("isOnAfterPaymentPage")) {
        var responseObject = JSON.parse(response || "{}") || {};
        var popup = responseObject.addToCartLayer || "<div></div>";
        if (!Insider.dom(".cart_popup_error_msg:has(.alert)", popup).exists()) {
            var productImage = Insider.dom(".pac-detail .prd-row-media img", popup).prop("src") || "";
            var productId = (Insider.dom("input.warranty[data-main-sku]", popup).attr("data-main-sku") || "").trim() || productImage.split("/productimage/").slice(-1)[0].split("/")[0];
            var currentProduct = Insider.systemRules.call("getCurrentProduct");
            if (productId !== "" && productId === currentProduct.id) {
                delete currentProduct.cats;
                delete currentProduct.product_attributes;
                currentProduct.time = Insider.dateHelper.now();
                currentProduct.price > 0 && currentProduct.quantity > 0 && setProductStorage(currentProduct);
            } else {
                var price = parsePrice(Insider.dom(".prd-prices .prc-last:first", popup).text());
                price > 0 &&
                    setProductStorage({
                        id: productId,
                        name: encodeURIComponent(Insider.dom(".prd-row-title a:first", popup).text().trim()),
                        price: price,
                        originalPrice: price,
                        img: productImage.split("/mnresize")[0] + "/productimage/" + productImage.split("/productimage/").slice(-1)[0],
                        url: (Insider.dom("a[href*=p-][href*=" + productId + "]").prop("href") || Insider.dom(".prd-row-title a", popup).prop("href") || "").split("?")[0],
                        quantity: 1,
                        time: Insider.dateHelper.now(),
                    });
            }
        }
    } else if ((url.indexOf("/updateMiniCart") !== -1 || url.indexOf("cart/rollover/MiniCart") !== -1) && !Insider.systemRules.call("isOnCartPage") && !Insider.systemRules.call("isOnAfterPaymentPage")) {
        setTimeout(function () {
            updateFromMiniCart();
        }, 1000);
    }
});
if (Insider.systemRules.call("isOnCartPage")) {
    salesLog.track('cart-page', {
        'product-list': (Insider.storage.localStorage.get("ins-temp-product-list") || []).length
    });

    Insider.__external.isCartRefreshSrtr16667 = true;
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();
    documentTrigger();
    setTimeout(function () {
        var oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
        compareProductListAndEventTrigger(Insider.systemRules.call("getPaidProducts"), oldProductList);

    }, 500);

}
setTimeout(function () {
    if (Insider.systemRules.call("isUserLoggedIn") !== Insider.storage.localStorage.get("ins-last-logged-in-status")) {
        if (!Insider.systemRules.call("isUserLoggedIn") && Insider.storage.localStorage.get("ins-last-logged-in-status") !== null && !Insider.systemRules.call("isOnCartPage") && !Insider.systemRules.call("isOnAfterPaymentPage")) {
            salesLog.track('user-notloggedin', true);
            setStorage(0, 0, []);
        }
        Insider.storage.localStorage.set({ name: "ins-last-logged-in-status", value: Insider.systemRules.call("isUserLoggedIn") });
    }
}, 2000);
if (Insider.systemRules.call("isOnAfterPaymentPage")) {
    Insider.eventManager.once("visibilitychange.ins:refresh:after:payment", document, function () {
        if (document.visibilityState === "hidden") {
            Insider.storage.set({ name: "ins-after-payment-refresh-control", value: true });
            salesLog.track('afterpaymentpage', true);
            setStorage(0, 0, []);
        } else {
            Insider.storage.remove("ins-after-payment-refresh-control");
        }
    });
} else if (Insider.utils.getDataFromIO("page", "type").toLowerCase() !== "confirmation" && (Insider.storage.localStorage.get("ins-after-payment-refresh-control") || false)) {
    Insider.storage.remove("ins-after-payment-refresh-control");
}