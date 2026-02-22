/* OPT-167705 START */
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
/* OPT-167705 END */

function dTrigger() {
    setTimeout(function () {
        Insider.eventManager.dispatch("cart:amount:update");
    }, 250);
}
function parsePrice(str) {
    var price = 0;
    str = (str || "").toString();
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
/* SRTR-24167 START */ function compare(newList, oldList) {
    var dispatchEvent = function (data, bool) {
        if (!(Insider.systemRules.call("isOnCartPage") && Insider.utils.cart.getCartProductStorage().length === 0 && (Insider.__external.isCartRefreshSrtr24167 || false))) {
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
function setStorage(totalQuantity, totalAmount, prdLst, id) {
    var old = Insider.storage.localStorage.get("ins-temp-product-list") || [];
    Insider.utils.cart.storeCartProductStorage({ totalQuantity: totalQuantity, productList: prdLst });
    Insider.storage.localStorage.set({ name: "paid-products", value: prdLst });
    Insider.storage.localStorage.set({ name: "total-cart-amount", value: parseFloat(totalAmount.toFixed(2)) || 0 });
    dTrigger();
    compare(prdLst, old);
    salesLog.track('setStorage'+id,{
        prdLst,
        old
    });
}
function set(product) {
    var insCartProductList = Insider.storageAccessor.cartProductList();
    var totalAmount = Insider.storageAccessor.totalCartAmount();
    var productList = insCartProductList.productList || [];
    var totalQuantity = insCartProductList.totalQuantity || 0;
    var dup = {};
    productList.push(product);
    totalAmount += product.price * product.quantity;
    totalQuantity += product.quantity;
    var newProductList = productList
        .map(function (prodObj) {
            if (dup[prodObj.id]) {
                dup[prodObj.id] += prodObj.quantity;
            } else {
                dup[prodObj.id] = prodObj.quantity;
                return prodObj;
            }
        })
        .filter(Boolean)
        .map(function (singleProduct) {
            singleProduct.quantity = dup[singleProduct.id] || singleProduct.quantity;
            return singleProduct;
        });
    setStorage(totalQuantity, totalAmount, newProductList,'set');
}
var event = Insider.browser.isMobile() ? "touchstart" : "mousedown";
var cur = "MYR";
var pref = Insider.currencyService.to;
Insider.eventManager.off(event, ".item .addto-cart").on(event, ".item .addto-cart", function () {
    var element = Insider.dom(this).closest(".item");
    var price = parsePrice(Insider.dom(".product-card__price-main:first", element).text());
    var product = {
        id: (Insider.dom(".addto-cart", element).attr("product-sku") || "").trim(),
        name: encodeURIComponent(Insider.dom(".title_description:first", element).text().trim()),
        notConvertedPrice: price,
        price: price,
        originalPrice: parsePrice(Insider.dom(".product-card__price-origin:first", element).text()) || price,
        img: (Insider.dom("img", element).prop("src") || "").split("?")[0],
        url: (Insider.dom("a", element).prop("href") || "").split("?")[0],
        exchange: "from " + cur + " to " + pref,
        quantity: 1,
        time: Insider.dateHelper.now(),
    };
    Insider.currencyService.getConvertedPrice(cur, pref, product, "price");
    product.price = parseFloat(product.price.toFixed(2)) || 0;
    price > 0 && set(product);
});
Insider.eventManager.off(event, ".wishlist-product .button.primary").on(event, ".wishlist-product .button.primary", function () {
    var element = Insider.dom(this).closest(".wishlist__item.base-list__item");
    var price = parsePrice(Insider.dom(".wishlist-product-price__main:first", element).text());
    var product = {
        id: (Insider.dom(".wishlist-product", element).attr("data-modelcode") || "").toString().trim(),
        name: encodeURIComponent(Insider.dom(".wishlist-product__name:first", element).text().trim()),
        notConvertedPrice: price,
        price: price,
        originalPrice: price,
        img: (Insider.dom(".wishlist-product__image", element).prop("src") || "").split("?")[0],
        url: (Insider.dom("a", element).prop("href") || window.location.origin).split("?")[0],
        exchange: "from " + cur + " to " + pref,
        quantity: 1,
        time: Insider.dateHelper.now(),
    };
    Insider.currencyService.getConvertedPrice(cur, pref, product, "price");
    product.price = parseFloat(product.price.toFixed(2)) || 0;
    price > 0 && set(product);
});
Insider.eventManager
    .off(event, "button[an-ac*=addToCart], .product-item-button.addToCartTheme, " + '#quickViewModal [btn-class="btn-default btn-add-to-basket"] button')
    .on(event, "button[an-ac*=addToCart], .product-item-button.addToCartTheme, #quickViewModal " + '[btn-class="btn-default btn-add-to-basket"] button', function () {
        var element = Insider.dom(this).closest(".pd03-product-card__item, .product-item, #quickViewModal");
        var price = parsePrice(Insider.dom(".pd03-product-card__price-main:first", element).text()) || parsePrice(Insider.dom(element).attr("data-modelrevenue")) || parsePrice(Insider.dom(".price.ng-binding:first", element).text());
        var product = {
            id: (
                Insider.dom(".js-cta-addon", element).attr("data-modelcode") ||
                Insider.dom(".js-pfv2-buy-now", element).attr("data-modelcode") ||
                Insider.dom(element).attr("data-variant-product-sku") ||
                Insider.dom(element).attr("data-modelcode") ||
                Insider.dom(".plp-quickview-main", element).attr("data-modelcode") ||
                ""
            ).trim(),
            name: encodeURIComponent(
                Insider.dom(".pd03-product-card__product-name-text:first", element).text().trim() || Insider.dom(".product-title:first", element).text().trim() || Insider.dom(".product-title:first", element).text().trim()
            ),
            notConvertedPrice: price,
            price: price,
            originalPrice: parsePrice(Insider.dom(".pd03-product-card__price-origin span:first", element).text()) || price,
            img: (Insider.dom(".image__main", element).prop("src") || Insider.dom(".list-item-img img", element).prop("src") || Insider.dom(".primary-image", element).prop("src") || "").split("?")[0],
            url: (Insider.dom(".view-full-details a", element).prop("href") || Insider.dom("a", element).prop("href") || "").split("?")[0],
            exchange: "from " + cur + " to " + pref,
            quantity: 1,
            time: Insider.dateHelper.now(),
        };
        Insider.currencyService.getConvertedPrice(cur, pref, product, "price");
        product.price = parseFloat(product.price.toFixed(2)) || 0;
        price > 0 && Insider.dom(this).attr("data-stock-level") !== "outOfStock" && set(product);
    });
if (!(Insider.__external.ajaxListenerSrtr24167 || false)) {
    Insider.__external.ajaxListenerSrtr24167 = function (callback) {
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
    Insider.__external.ajaxListenerSrtr24167(function (url, method, response) {
        if (url.indexOf("/cart") !== -1 && Insider.systemRules.call("isOnCartPage")) {
            setTimeout(function () {
                var old = Insider.storage.localStorage.get("ins-temp-product-list") || [];
                Insider.utils.cart.updateCartCount();
                Insider.utils.cart.updateCartCookies();
                dTrigger();
                salesLog.track('ajaxlistener',{
                    productList: Insider.systemRules.call("getPaidProducts"),
                    old
                });
                compare(Insider.systemRules.call("getPaidProducts"), old);
            }, 1000);
        } else if (url.indexOf("/addToCart") !== -1 || url.indexOf("/add") !== -1) {
            var cartData = JSON.parse(response || "{}") || {};
            if (((cartData.resultMessage || "") === "SUCCESS" || ((cartData.cartData || {}).statusCode || "") === "success") && Insider.systemRules.call("isOnProductPage") && !Insider.dom(".hubble-addon-page__list").exists()) {
                setTimeout(function () {
                    var product = Insider.systemRules.call("getCurrentProduct");
                    product.time = Insider.dateHelper.now();
                    set(product);
                }, 1500);
            }
        }
    });
}
if (Insider.systemRules.call("isOnCartPage")) {
    Insider.__external.isCartRefreshSrtr24167 = true;
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();
    dTrigger();
    setTimeout(function () {
        var old = Insider.storage.localStorage.get("ins-temp-product-list") || [];
        salesLog.track('isOnCartPage',{
            productList: Insider.systemRules.call("getPaidProducts"),
            old
        });
        compare(Insider.systemRules.call("getPaidProducts"), old);
    }, 1000);
}
/* SRTR-24167 END */ if (Insider.systemRules.call("isOnAfterPaymentPage")) {
    Insider.eventManager.once("visibilitychange.ins:refresh:after:payment", document, function () {
        if (document.visibilityState === "hidden") {
            Insider.storage.set({ name: "ins-after-payment-refresh-control", value: true });
            setStorage(0, 0, [],'isonafterpaymentpage');
        } else {
            Insider.storage.remove("ins-after-payment-refresh-control");
        }
    });
} else if (Insider.utils.getDataFromIO("page", "type").toLowerCase() !== "confirmation" && (Insider.storage.localStorage.get("ins-after-payment-refresh-control") || false)) {
    Insider.storage.localStorage.set({ name: "ins-after-payment-refresh-control", value: false });
}
