/* OPT-177848 START */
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
/* OPT-177848 END */
/* SRTR-26169 START */
const documentTrigger = () => {
    setTimeout(() => {
        Insider.eventManager.dispatch("cart:amount:update");
    }, 250);
};
const setStorage = (totalQuantity, totalAmount, productList, id) => {
    const oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
    productList = Insider.utils.opt.mergeDuplicateProducts(productList);
    Insider.utils.cart.storeCartProductStorage({ totalQuantity: totalQuantity, productList: productList });
    Insider.storage.localStorage.set({ name: "paid-products", value: productList });
    Insider.storage.localStorage.set({ name: "total-cart-amount", value: parseFloat(totalAmount.toFixed(2)) || 0 });
    documentTrigger();
    salesLog.track(id, {
        'total-Quantity': totalQuantity,
        'cart-amount': parseFloat(totalAmount.toFixed(2)) || 0,
        'product-list': productList.length,
        'old-product-list': oldProductList.length
    });
    Insider.__external.compareProductListAndEventTriggerSrtr26169(productList, oldProductList);
};
const checkAndReinit = (callCount) => {
    if (Insider.dom(".render-provider > div[class*=loadingBarAnimation]:visible").exists() && callCount >= 0) {
        setTimeout(() => {
            callCount--;
            checkAndReinit(callCount);
        }, 1000);
    } else {
        setTimeout(() => {
            Insider.eventManager.dispatch("init-manager:re-initialize");
        }, 2000);
    }
};
const listenLocalStorage = (callback) => {
    if (typeof (window.localStorage || {}).setItem === "function" && typeof (window.Storage.prototype || {}).setItem === "function") {
        const originalSetItem = window.Storage.prototype.setItem;
        const originalLocalSetItem = window.localStorage.setItem;
        window.Storage.prototype.setItem = function () {
            callback(arguments[0]);
            originalSetItem.apply(this, arguments);
        };
        window.localStorage.setItem = function () {
            callback(arguments[0]);
            originalLocalSetItem.apply(this, arguments);
        };
    }
};
const updateFromVtexJS = () => {
    setTimeout(() => {
        const productList = [];
        let totalQuantity = 0;
        let totalAmount = 0;
        const orderForm = ((window.vtexjs || {}).checkout || {}).orderForm || JSON.parse(Insider.storage.localStorage.get("orderform") || "{}") || {};
        const orderFormId = orderForm.orderFormId || orderForm.id || "";
        const orderFormItems = orderForm.items || [];
        if (
            orderFormId !== "default-order-form" &&
            orderFormId !== "" &&
            orderFormId !== "order-form-updated" &&
            !Insider.fns.hasParameter("orderPlaced") &&
            !Insider.fns.hasParameter("/cart") &&
            (Insider.storage.localStorage.get("ins-order-form-updated") !== true || typeof ((window.vtexjs || {}).checkout || {}).orderForm !== "undefined")
        ) {
            orderFormItems.map((product) => {
                const price = parseFloat((parseFloat((parseFloat(product.sellingPrice) || 0) / 100) || parseFloat((parseFloat(product.price) || 0) / 100) || 0).toFixed(2)) || 0;
                const quantity = parseInt(product.quantity) || 1;
                const image = ((product.imageUrls || {}).at1x || "").toString().replace("-96-", "-1000-") || (product.imageUrl || "").toString().replace(/-[0-9]{2}-[0-9]{2}|-[0-9]{3}-[0-9]{3}/g, "") || "";
                if (price > 0 && product.isGift !== true && product.availability !== "withoutStock") {
                    productList.push({
                        id: (product.id || "").toString().trim(),
                        name: encodeURIComponent(
                            Insider.dom(`<p>${(product.name || "").toString().replace(/\s+/g, " ").trim()}</p>`)
                                .text()
                                .trim()
                        ),
                        price: price,
                        originalPrice: parseFloat((parseFloat((parseFloat(product.listPrice) || 0) / 100) || 0).toFixed(2)) || price,
                        img: image !== "" && image.indexOf("http") === -1 ? window.location.protocol + image.split("?")[0] : image.split("?")[0],
                        url: window.location.origin + (product.detailUrl || "").split("?")[0],
                        quantity: parseInt(product.quantity) || 1,
                        cats: Object.keys(product.productCategories || {})
                            .map((categoryKey) => {
                                return (product.productCategories[categoryKey] || "").toString().replace(/\s+/g, " ").trim();
                            })
                            .filter(Boolean)
                            .reduce((previous, current) => {
                                if (previous.indexOf(current) === -1) {
                                    previous.push(current);
                                }
                                return previous;
                            }, []),
                        time: Insider.dateHelper.now(),
                    });
                    totalQuantity += quantity;
                    totalAmount += price * quantity;
                }
            });
            if (
                orderFormItems
                    .map((item) => {
                        return typeof item.additionalInfo !== "undefined" && typeof (item.imageUrls || {}).at1x !== "undefined";
                    })
                    .filter(Boolean).length === orderFormItems.length
            ) {
                setStorage(totalQuantity, totalAmount, productList, 'updatevtexjs');
            }
        }
    }, 1000);
};
if (!(Insider.__external.isApiInitedSrtr26169 || false)) {
    Insider.__external.isApiInitedSrtr26169 = true;
    Insider.systemRules.call("getPaidProducts");
    Insider.utils.opt.ajaxListener((url) => {
        if (url.indexOf("api/checkout/pub/orderForm") !== -1 && Insider.systemRules.call("isOnCartPage")) {
            setTimeout(() => {
                const oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
                Insider.utils.cart.updateCartCount();
                Insider.utils.cart.updateCartCookies();
                salesLog.track('ajaxlistener', {
                    'old-product-list': oldProductList.length,
                    'product-list': Insider.systemRules.call('getPaidProducts').length
                });
                Insider.storage.localStorage.set({ name: "ins-order-form-updated", value: true });
                documentTrigger();
                Insider.__external.compareProductListAndEventTriggerSrtr26169(Insider.systemRules.call("getPaidProducts"), oldProductList);
            }, 1000);
        } else if (url.indexOf("api/checkout/pub/orderForm") !== -1 && Insider.fns.hasParameter("checkout") && !Insider.fns.hasParameter("orderPlaced")) {
            setTimeout(() => {
                updateFromVtexJS();
                Insider.storage.localStorage.set({ name: "ins-order-form-updated", value: true });
            }, 1000);
        }
    });
    listenLocalStorage((name) => {
        if (name === "orderform" && Insider.utils.getDataFromIO("page", "type").toLowerCase() !== "confirmation" && !Insider.fns.hasParameter("checkout")) {
            setTimeout(() => {
                Insider.storage.localStorage.set({ name: "ins-order-form-updated", value: false });
                updateFromVtexJS();
            }, 1000);
        }
    });
    if (!Insider.fns.hasParameter("/checkout")) {
        Insider.fns
            .onElementLoaded(".render-provider", () => {
                const renderElement = document.getElementsByClassName("render-container")[0];
                let lastUrl = window.location.href;
                if (typeof document.getElementsByClassName("render-container")[0] !== "undefined" && !Insider.fns.hasParameter("/checkout")) {
                    const observer = new MutationObserver((mutations) => {
                        const targetElement = Insider.dom(((mutations || [])[0] || {}).target || document.createElement("div"));
                        if (window.location.href !== lastUrl && !targetElement.hasClass("render-route-store-product") && !targetElement.hasClass("render-route-store-account") && !targetElement.is("[class*=render-route-store-search]")) {
                            lastUrl = window.location.href;
                            setTimeout(() => {
                                checkAndReinit(10);
                            }, 500);
                        } else {
                            lastUrl = window.location.href;
                            Insider.dom("[class*=render-route-store-search]").removeAttr("ins-init-condition");
                            Insider.dom(".render-route-store-product").removeAttr("ins-init-condition");
                            setTimeout(() => {
                                if (
                                    ((Insider.dom("[class*=render-route-store-search]").exists() || (!Insider.fns.hasParameter("_q") && Insider.dom("#search-result-anchor").exists())) &&
                                        !Insider.dom("script[type*=application]:contains(Breadcrumb):" + "contains(position)").exists()) ||
                                    Insider.dom(".render-container" + "[class*=render-route-store-custom-department]").exists()
                                ) {
                                    setTimeout(() => {
                                        Insider.__external.isOnCategoryPageSrtr26169 = true;
                                        Insider.eventManager.dispatch("init-manager:re-initialize");
                                    }, 500);
                                }
                            }, 4000);
                        }
                    });
                    observer.observe(renderElement, { attributes: true, attributeFilter: ["class"] });
                }
            })
            .listen();
    }
    setTimeout(() => {
        if (
            (((Insider.dom("[class*=render-route-store-search]").exists() || (!Insider.fns.hasParameter("_q") && Insider.dom("#search-result-anchor").exists())) &&
                !Insider.dom("script[type*=application]:contains(Breadcrumb):contains(position)").exists()) ||
                Insider.dom(".render-container[class*=render-route-store-custom-department]").exists()) &&
            Insider.__external.isOnCategoryPageSrtr26169 !== true
        ) {
            setTimeout(() => {
                Insider.__external.isOnCategoryPageSrtr26169 = true;
                Insider.eventManager.dispatch("init-manager:re-initialize");
            }, 500);
        }
    }, 5000);
}
if (!Insider.systemRules.call("isOnCartPage") && !Insider.systemRules.call("isOnAfterPaymentPage") && !Insider.fns.hasParameter("orderPlaced")) {
    setTimeout(() => {
        updateFromVtexJS();
    }, 2000);
}
if (Insider.fns.hasParameter("checkout") && !Insider.fns.hasParameter("cart")) {
    Insider.dom(".container-main").removeAttr("ins-init-condition");
}
if (Insider.systemRules.call("isOnCartPage")) {
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();
    documentTrigger();
    setTimeout(() => {
        const oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
        Insider.__external.compareProductListAndEventTriggerSrtr26169(Insider.systemRules.call("getPaidProducts"), oldProductList);
    }, 500);
}
if (Insider.systemRules.call("isOnAfterPaymentPage")) {
    Insider.eventManager.once("visibilitychange.ins:refresh:after:payment", document, function () {
        if (document.visibilityState === "hidden") {
            Insider.storage.set({ name: "ins-after-payment-refresh-control", value: true });
            setStorage(0, 0, [], 'afterpayment');
        } else {
            Insider.storage.remove("ins-after-payment-refresh-control");
        }
    });
} else if (Insider.utils.getDataFromIO("page", "type").toLowerCase() !== "confirmation" && (Insider.storage.localStorage.get("ins-after-payment-refresh-control") || false)) {
    Insider.storage.remove("ins-after-payment-refresh-control");
} /* SRTR-26169 END */
