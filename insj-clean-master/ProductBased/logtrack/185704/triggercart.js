/* SRTR-26568 START */ const documentTrigger = () => {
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
const setStorage = (totalQuantity, totalAmount, productList) => {
    const oldProductList = Insider.storage.localStorage.get("ins-temp-product-list") || [];
    Insider.utils.cart.storeCartProductStorage({ totalQuantity: totalQuantity, productList: productList });
    Insider.storage.localStorage.set({ name: "paid-products", value: productList });
    Insider.storage.localStorage.set({ name: "total-cart-amount", value: parseFloat(totalAmount.toFixed(2)) || 0 });
    documentTrigger();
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
                        setStorage(totalQuantity, totalAmount, productList);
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
                    productList.length > 0 && setStorage(totalQuantity, alternativeTotal || totalCartAmount, productList);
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
            /* setStorage(0, 0, []); OPT-185704 */
        }
        Insider.storage.localStorage.set({ name: "ins-last-logged-in-status", value: Insider.systemRules.call("isUserLoggedIn") });
    }
}, 1000);
if (Insider.systemRules.call("isOnAfterPaymentPage")) {
    Insider.eventManager.once("visibilitychange.ins:refresh:after:payment", document, function () {
        if (document.visibilityState === "hidden") {
            Insider.storage.set({ name: "ins-after-payment-refresh-control", value: true });
            setStorage(0, 0, []);
        } else {
            Insider.storage.remove("ins-after-payment-refresh-control");
        }
    });
} else if (Insider.utils.getDataFromIO("page", "type").toLowerCase() !== "confirmation" && (Insider.storage.localStorage.get("ins-after-payment-refresh-control") || false)) {
    Insider.storage.remove("ins-after-payment-refresh-control");
} /* SRTR-26568 END */
