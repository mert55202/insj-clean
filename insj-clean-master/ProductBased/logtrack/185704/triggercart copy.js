/* OPT-185704 START */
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
/* OPT-185050 END */

/* SRTR-26568 START */
 const documentTrigger = () => {
    setTimeout(() => {
        Insider.eventManager.dispatch("cart:amount:update");
    }, 250);
};
const compareProductListAndEventTrigger = (newList, oldList) => {
    const dispatchEvent = (data, bool) => {
        Insider.eventManager.dispatch("cart:count:update", { product: data, isAddedToCart: bool });
        Insider.storage.localStorage.set({ name: "ins-temp-product-list", value: Insider.utils.cart.getCartProductStorage() });
    };
    const removedProducts = oldList.filter((oldProduct) => {
        return (
            newList.filter((newProductControl) => {
                return oldProduct.id === newProductControl.id;
            }).length === 0
        );
    });
    if (Insider.utils.cart.getCartProductStorage().length > 0) {
        removedProducts.map((removedProduct) => {
            dispatchEvent(removedProduct, false);
        });
    } else if (removedProducts.length > 0) {
        dispatchEvent(removedProducts[0], false);
    }
    newList.map((newProduct) => {
        const isOldListContainsNewProduct =
            oldList.filter((oldProduct) => {
                return oldProduct.id === newProduct.id;
            }).length > 0;
        if (isOldListContainsNewProduct) {
            const quantityUpdatedProduct =
                oldList.filter((oldProduct) => {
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
};
const setStorage = (totalQuantity, totalAmount, productList, id) => {
    const oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
    Insider.utils.cart.storeCartProductStorage({ totalQuantity: totalQuantity, productList: productList });
    Insider.storage.localStorage.set({ name: "paid-products", value: productList });
    Insider.storage.localStorage.set({ name: "total-cart-amount", value: parseFloat(totalAmount.toFixed(2)) || 0 });
    documentTrigger();

     /* OPT-185704 START */
     salesLog.track(id, {
        'total-Quantity': totalQuantity,
        'cart-amount': parseFloat(totalAmount.toFixed(2)) || 0,
        'product-list': productList.length
      });
      /* OPT-185704 END */
    compareProductListAndEventTrigger(productList, oldProductList);
};
if (!(Insider.__external.isApiInitedSrtr26568 || false)) {
    Insider.__external.isApiInitedSrtr26568 = true;
    Insider.utils.opt.ajaxListener((url) => {
        if (url.indexOf("/step1deleteitem") !== -1 || url.indexOf("/step1addquantity") !== -1 || url.indexOf("/AddToBasket") !== -1 || url.indexOf("/step1updateite") !== -1) {
            setTimeout(() => {
                if (Insider.systemRules.call("isOnCartPage") && Insider.fns.hasParameter("/cart") && !Insider.systemRules.call("isOnAfterPaymentPage")) {
                    setTimeout(() => {
                        const oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
                        Insider.utils.cart.updateCartCount();
                        Insider.utils.cart.updateCartCookies();

                         /* OPT-185704 START */
                        salesLog.track('ajaxlistener', {
                            'total-Quantity': totalQuantity,
                            'old-prodcut-list': oldProductList.length,
                            'product-list': Insider.systemRules.call("getPaidProducts").length
                        });
                        documentTrigger();
                        compareProductListAndEventTrigger(Insider.systemRules.call("getPaidProducts"), oldProductList);
                    }, 500);
                } else if (!Insider.systemRules.call("isOnCartPage") && !Insider.systemRules.call("isOnAfterPaymentPage") && !Insider.fns.hasParameter("/checkout")) {
                    setTimeout(() => {
                        const productList = [];
                        let totalQuantity = 0;
                        let totalAmount = 0;
                        Insider.dom(".lines-container:not(.deleted) article").accessNodes((paidItem, key) => {
                            const quantity = parseInt(Insider.dom('[name="quantity"]', paidItem).val()) || 1;
                            const price = Insider.utils.opt.parsePrice(Insider.dom(".price-after span:" + "first", paidItem).text(), ",");
                            productList.push({
                                id: (Insider.dom(paidItem).attr("data-itemreference") || "").replace(/[^0-9]/g, "").replace("MKP", ""),
                                name: encodeURIComponent(Insider.dom(".title:first", paidItem).clone().children().remove().end().text().trim()),
                                price: price,
                                originalPrice: Insider.utils.opt.parsePrice(Insider.dom(".price-before:" + "first", paidItem).text(), ",") || price,
                                img: Insider.dom(".product-image img", paidItem).prop("src") || "",
                                url: Insider.dom(".title", paidItem).prop("href") || "",
                                cats: (((Insider.utils.getDataFromIO("basket", "line_items", [])[key] || {}).product || {}).taxonomy || []).filter(Boolean),
                                quantity: quantity,
                                time: Insider.dateHelper.getTime(),
                            });
                            totalQuantity += quantity;
                            totalAmount += price * quantity;
                        });
                        setStorage(totalQuantity, totalAmount, productList,'apiinitidsrtr26568');
                    }, 1200);
                }
            }, 1000);
        }
    });
}
if (
    !Insider.systemRules.call("isOnCartPage") &&
    !Insider.systemRules.call("isOnAfterPaymentPage") &&
    (Insider.fns.hasParameter("/checkout/shipping") || Insider.fns.hasParameter("/shoppingcart/paymentg" + "ateway")) &&
    Insider.dom(".content .lines").exists()
) {
    setTimeout(() => {
        Insider.fns
            .onElementLoaded(".lines article .product-image", () => {
                setTimeout(() => {
                    const productList = [];
                    let totalQuantity = 0;
                    let totalCartAmount = 0;
                    const alternativeTotal =
                        Insider.dom(".totals-container .price-shipping span:visible").nodes.length > 1
                            ? parseFloat(
                                  (
                                      Insider.utils.opt.parsePrice(Insider.dom(".totals-" + "container .total span:first").text(), ",") -
                                      Insider.utils.opt.parsePrice(Insider.dom(".totals-container .price-shipping span:first").text(), ",") -
                                      Insider.utils.opt.parsePrice(Insider.dom(".totals-container .price-shipping:vis" + "ible span:last").text(), ",")
                                  ).toFixed(2)
                              ) || 0
                            : parseFloat(
                                  (
                                      Insider.utils.opt.parsePrice(Insider.dom(".totals-container .total span:first").text(), ",") - Insider.utils.opt.parsePrice(Insider.dom(".totals-container .price-shipping span:first").text(), ",")
                                  ).toFixed(2)
                              ) || 0;
                    Insider.dom(".lines article").accessNodes((productRow, key) => {
                        const quantity = parseInt(Insider.dom(productRow).attr("data-quantity") || 1);
                        const price = parseFloat((Insider.utils.opt.parsePrice(Insider.dom(".price-after:first", productRow).text(), ",") / quantity).toFixed(2)) || 0;
                        if (price > 0) {
                            productList.push({
                                id: (Insider.dom(productRow).attr("data-itemreference") || "").toString().trim().replace("MKP", ""),
                                name: encodeURIComponent(Insider.dom(".name:first", productRow).text().trim()),
                                price: price,
                                originalPrice: parseFloat((Insider.utils.opt.parsePrice(Insider.dom(".price-befo" + "re span:first", productRow).text(), ",") / quantity).toFixed(2)) || price,
                                img: Insider.dom(".product-image img").prop("src") || "",
                                url: Insider.dom(".name:first", productRow).attr("href") || "",
                                cats: (((Insider.utils.getDataFromIO("basket", "line_items", [])[key] || {}).product || {}).taxonomy || []).filter(Boolean),
                                quantity: quantity,
                                time: Insider.dateHelper.now(),
                            });
                            totalQuantity += quantity;
                            totalCartAmount += price * quantity;
                        }
                    });
                    productList.length > 0 && setStorage(totalQuantity, alternativeTotal || totalCartAmount, productList,'onelementloaded');
                }, 500);
            })
            .listen();
    }, 1500);
}
if (Insider.systemRules.call("isOnCartPage")) {
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();
    documentTrigger();
    setTimeout(() => {
        const oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
        compareProductListAndEventTrigger(Insider.systemRules.call("getPaidProducts"), oldProductList);
    }, 500);
}
setTimeout(() => {
    if (Insider.systemRules.call("isUserLoggedIn") !== Insider.storage.localStorage.get("ins-last-logged-in-status")) {
        if (!Insider.systemRules.call("isUserLoggedIn") && Insider.storage.localStorage.get("ins-last-logged-in-status") !== null && !Insider.systemRules.call("isOnCartPage") && !Insider.systemRules.call("isOnAfterPaymentPage")) {
            setStorage(0, 0, [], 'isuserloggedin');
        }
        Insider.storage.localStorage.set({ name: "ins-last-logged-in-status", value: Insider.systemRules.call("isUserLoggedIn") });
    }
}, 1000);
if (Insider.systemRules.call("isOnAfterPaymentPage")) {
    Insider.eventManager.once("visibilitychange.ins:refresh:after:payment", document, function () {
        if (document.visibilityState === "hidden") {
            Insider.storage.set({ name: "ins-after-payment-refresh-control", value: true });
            setStorage(0, 0, [], 'isuserloggedin');
        } else {
            Insider.storage.remove("ins-after-payment-refresh-control");
        }
    });
} else if (Insider.utils.getDataFromIO("page", "type").toLowerCase() !== "confirmation" && (Insider.storage.localStorage.get("ins-after-payment-refresh-control") || false)) {
    Insider.storage.remove("ins-after-payment-refresh-control");
} /* SRTR-26568 END */
