/* OPT-177834 START */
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
/* OPT-177834 END */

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
        if (!(Insider.systemRules.call("isOnCartPage") && Insider.utils.cart.getCartProductStorage().length === 0 && (Insider.__external.isCartRefreshSrtr19285 || false))) {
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
function setStorage(totalQuantity, totalAmount, productList, id) {
    var oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
    Insider.utils.cart.storeCartProductStorage({ totalQuantity: totalQuantity, productList: productList });
    Insider.storage.localStorage.set({ name: "paid-products", value: productList });
    Insider.storage.localStorage.set({ name: "total-cart-amount", value: parseFloat(totalAmount.toFixed(2)) || 0 });
    documentTrigger();
    compareProductListAndEventTrigger(productList, oldProductList);
    salesLog.track(id, {
        'total-Quantity': totalQuantity,
        'cart-amount': parseFloat(totalAmount.toFixed(2)) || 0,
        'product-list': productList.length
    });
}
function setProductStorage(product) {
    var insCartProductList = Insider.storageAccessor.cartProductList();
    var totalAmount = Insider.storageAccessor.totalCartAmount();
    var productList = insCartProductList.productList || [];
    var totalQuantity = insCartProductList.totalQuantity || 0;
    var duplicates = {};
    productList.push(product);
    totalAmount += product.price * product.quantity;
    totalQuantity += product.quantity;
    var newProductList = productList
        .map(function (productObject) {
            if (duplicates[productObject.id]) {
                duplicates[productObject.id] += productObject.quantity;
            } else {
                duplicates[productObject.id] = productObject.quantity;
                return productObject;
            }
        })
        .filter(Boolean)
        .map(function (singleProduct) {
            singleProduct.quantity = duplicates[singleProduct.id] || singleProduct.quantity;
            return singleProduct;
        });
    setStorage(totalQuantity, totalAmount, newProductList, 'setproductstorage');
}
var eventName = Insider.browser.isMobile() ? "touchstart" : "mousedown";
var currency = "IDR";
/* SRTR-23714 */ var preferredCurrency = Insider.currencyService.to;
if (Insider.systemRules.call("isOnCategoryPage")) {
    Insider.eventManager.off(eventName, "button[an-ac*=addToCart]").on(eventName, "button[an-ac*=addToCart]", function () {
        var element = Insider.dom(this).closest(".pd03-product-card__item");
        var price = parsePrice(Insider.dom(".pd03-product-card__price-main:first", element).text());
        var product = {
            id: (Insider.dom(".js-cta-addon", element).attr("data-modelcode") || "").trim() || (Insider.dom(".js-pfv2-buy-now", element).attr("data-modelcode") || "").trim(),
            name: encodeURIComponent(Insider.dom(".pd03-product-card__product-name-text:first", element).text().trim()),
            notConvertedPrice: price,
            price: price,
            originalPrice: parsePrice(Insider.dom(".pd03-product-card__price-origin:first", element).text()) || price,
            img: (Insider.dom(".image__main", element).prop("src") || "").split("?")[0],
            url: (Insider.dom("a", element).prop("href") || "").split("?")[0],
            exchange: "from " + currency + " to " + preferredCurrency,
            quantity: 1,
            time: Insider.dateHelper.now(),
        };
        Insider.currencyService.getConvertedPrice(currency, preferredCurrency, product, "price");
        product.price = parseFloat(product.price.toFixed(2)) || 0;
        price > 0 && setProductStorage(product);
    });
}
Insider.eventManager.off(eventName, ".product-item-button.addToCartTheme").on(eventName, ".product-item-button.addToCartTheme", function () {
    var element = Insider.dom(this).closest(".product-item");
    var price = parsePrice(Insider.dom(element).attr("data-modelrevenue"));
    var product = {
        id: (Insider.dom(element).attr("data-variant-product-sku") || "").trim() || (Insider.dom(element).attr("data-modelcode") || "").trim(),
        name: encodeURIComponent(Insider.dom(".product-title:first", element).text().trim()),
        notConvertedPrice: price,
        price: price,
        originalPrice: parsePrice(Insider.dom(element).attr("data-modelprice")) || price,
        img: (Insider.dom(".list-item-img img", element).prop("src") || "").split("?")[0],
        url: (Insider.dom("a", element).prop("href") || "").split("?")[0],
        exchange: "from " + currency + " to " + preferredCurrency,
        quantity: 1,
        time: Insider.dateHelper.now(),
    };
    Insider.currencyService.getConvertedPrice(currency, preferredCurrency, product, "price");
    product.price = parseFloat(product.price.toFixed(2)) || 0;
    price > 0 && Insider.dom(this).attr("data-stock-level") !== "outOfStock" && setProductStorage(product);
});
if (!(Insider.__external.ajaxListenerSrtr19285 || false)) {
    Insider.__external.ajaxListenerSrtr19285 = function (callback) {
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
    Insider.__external.ajaxListenerSrtr19285(function (url, method, response) {
        if (url.indexOf("/minicart") !== -1 && Insider.systemRules.call("isOnCartPage")) {
            /* SRTR-26109 */ setTimeout(function () {
                if (Insider.fns.hasParameter("cart")) {
                    var oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
                    Insider.utils.cart.updateCartCount();
                    Insider.utils.cart.updateCartCookies();
                    documentTrigger();
                    compareProductListAndEventTrigger(Insider.systemRules.call("getPaidProducts"), oldProductList);
                }
            }, 2000);
        } else if (url.indexOf("/addToCart") !== -1) {
            var cartData = (JSON.parse(response || "{}") || {})[0] || {};
            if ((cartData.statusCode || "") === "success" && Insider.systemRules.call("isOnProductPage")) {
                /* SRTR-26109 */ setTimeout(function () {
                    var currentProduct = Insider.systemRules.call("getCurrentProduct");
                    currentProduct.img =
                        (
                            Insider.dom(".hubble-product__visual-item" + ":not(.swiper-slide-duplicate) img.image-v2__main:first").prop("src") ||
                            Insider.dom('.pd-g-product-detail-kv [class="responsive-img"]').prop("src") ||
                            Insider.dom(".image-v2.image-v2--main-loaded:first img").prop("src") ||
                            Insider.dom(".image__main.responsive-img.image--loaded:first").prop("src") ||
                            ""
                        ).split("?")[0] || currentProduct.img;
                    currentProduct.time = Insider.dateHelper.now();
                    setProductStorage(currentProduct);
                }, 2500);
            }
        }
    });
}
if (Insider.dom(".cart .gnb-cart-count:first").text().trim() === "Jumlah Produk : 0" && /* SRTR-26109 */ !Insider.systemRules.call("isOnAfterPaymentPage") && !Insider.systemRules.call("isOnCartPage")) {
    setTimeout(function () {
        setStorage(0, 0, [], '.cart .gnb-cart-count:first');
    }, 1000);
}
if (Insider.systemRules.call("isOnCartPage")) {
    Insider.__external.isCartRefreshSrtr19285 = true;
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();
    documentTrigger();
    setTimeout(function () {
        var oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
        compareProductListAndEventTrigger(Insider.systemRules.call("getPaidProducts"), oldProductList);

        salesLog.track('isOnCartPage', {
            'oldproduct-list': oldProductList.length,
            'product-list': Insider.systemRules.call('getPaidProducts').length
        });
    }, 1000);

    
}
if (Insider.systemRules.call("isOnAfterPaymentPage")) {
    Insider.eventManager.once("visibilitychange.ins:refresh:after:payment", document, function () {
        if (document.visibilityState === "hidden") {
            Insider.storage.set({ name: "ins-after-payment-refresh-control", value: true });
            setStorage(0, 0, [], 'isonafterpayment');
        } else {
            Insider.storage.remove("ins-after-payment-refresh-control");
        }
    });
} else if (Insider.utils.getDataFromIO("page", "type").toLowerCase() !== "confirmation" && (Insider.storage.localStorage.get("ins-after-payment-refresh-control") || false)) {
    Insider.storage.remove("ins-after-payment-refresh-control");
}
