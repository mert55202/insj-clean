/* OPT-172336 START */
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
/* OPT-172336 END */

function documentTrigger() {
    setTimeout(function () {
        Insider.eventManager.dispatch("cart:amount:update");
    }, 250);
}
function mergeDuplicateProducts(t) {
    var e = {};
    return t
        .map(function (t) {
            if (!e[t.id]) return (e[t.id] = t.quantity), t;
            e[t.id] += t.quantity;
        })
        .filter(Boolean)
        .map(function (t) {
            return (t.quantity = e[t.id] || t.quantity), t;
        });
}
function compareProductListAndEventTrigger(t, e) {
    var r = function (t, e) {
            Insider.eventManager.dispatch("cart:count:update", { product: t, isAddedToCart: e }), Insider.storage.localStorage.set({ name: "ins-temp-product-list", value: Insider.utils.cart.getCartProductStorage() });
        },
        a = e.filter(function (e) {
            return (
                0 ===
                t.filter(function (t) {
                    return e.id === t.id;
                }).length
            );
        });
    Insider.utils.cart.getCartProductStorage().length > 0
        ? a.map(function (t) {
              r(t, !1);
          })
        : a.length > 0 && r(a[0], !1),
        t.map(function (t) {
            if (
                e.filter(function (e) {
                    return e.id === t.id;
                }).length > 0
            ) {
                var a =
                    e.filter(function (e) {
                        return e.id === t.id && e.quantity !== t.quantity;
                    })[0] || {};
                a.id && (a.quantity > t.quantity ? ((t.quantity = a.quantity - t.quantity), r(t, !1)) : ((t.quantity = t.quantity - a.quantity), r(t, !0)));
            } else r(t, !0);
        });
}
function setStorage(t, e, r, id) {
    var a = Insider.storage.localStorage.get("ins-temp-product-list") || [];
    (r = mergeDuplicateProducts(r)),
        Insider.utils.cart.storeCartProductStorage({ totalQuantity: t, productList: r }),
        Insider.storage.localStorage.set({ name: "paid-products", value: r }),
        Insider.storage.localStorage.set({ name: "total-cart-amount", value: parseFloat(e.toFixed(2)) || 0 }),
        documentTrigger(),
        compareProductListAndEventTrigger(r, a);

        salesLog.track(id, {
            'oldproduct-list': a.length,
            'product-list': r.length,
            'totalcartamount': parseFloat(e.toFixed(2)) || 0
        });
}
function updateFromStorage() {
    setTimeout(function () {
        var t = Insider.systemRules.call("getCurrency"),
            e = Insider.currencyService.to,
            r = [],
            a = 0,
            i = 0,
            n = ((JSON.parse(Insider.storage.localStorage.get("customerLoad") || "{}") || {}).value || {}).cart || {},
            o = n.items,
            s = parseFloat((parseFloat(n.subtotal_amount) || 0).toFixed(2)) || 0;
        void 0 !== o &&
            ((o || []).map(function (n, o) {
                var s = n.price || {},
                    c = n.product_info || {},
                    u = parseInt(n.qty) || 1,
                    l = parseFloat((parseFloat(s.price) || 0).toFixed(2)) || 0,
                    g = ((n.thumbnail || {}).src || "").replace("/300x300/", "/800x800/").split("?")[0];
                if (l > 0) {
                    var d = {
                        id: (c.spu || "").toString().trim(),
                        name: encodeURIComponent((c.title || "").trim()),
                        notConvertedPrice: l,
                        price: l,
                        originalPrice: parseFloat((parseFloat(s.market_price) || 0).toFixed(2)) || l,
                        img: 0 === g.indexOf("product") ? "https://res2022.jeulia.com/" + g : g,
                        url: window.location.origin + "/" + (c.url || "").split("?")[0],
                        cats: (((Insider.utils.getDataFromIO("basket", "line_items", [])[o] || {}).product || {}).taxonomy || []).filter(Boolean),
                        quantity: u,
                        exchange: "from " + t + " to " + e,
                        time: Insider.dateHelper.now(),
                    };
                    Insider.currencyService.getConvertedPrice(t, e, d, "price"), (d.price = parseFloat(d.price.toFixed(2)) || 0), r.push(d), (a += u), (i += d.price * u);
                }
            }),
            setStorage(a, s || i, r, 'updatefromstorage'));
    }, 1e3);
}
function updateRequest() {
    Insider.request.get({
        url: "/rest/v1/customer/load",
        headers: { Authorization: "Bearer " + Insider.storage.cookie.get("token") },
        success: function (t) {
            var e = (JSON.parse(t.body || "{}") || {}).data,
                r = JSON.parse(Insider.storage.localStorage.get("customerLoad") || "{}") || {};
            void 0 !== e && ((r.value = e), window.localStorage.setItem("customerLoad", JSON.stringify(r)));
        },
    });
}
Insider.__external.ajaxListenerSrtr20693 ||
    ((Insider.__external.ajaxListenerSrtr20693 = function (t) {
        "use strict";
        var e = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function (r, a) {
            this.addEventListener("readystatechange", function () {
                "arraybuffer" !== this.responseType && "blob" !== this.responseType && 4 === this.readyState && 200 === this.status && "function" == typeof t && t(a, r, this.response);
            }),
                e.apply(this, arguments);
        };
    }),
    Insider.__external.ajaxListenerSrtr20693(function (t) {
        -1 !== t.indexOf("/cart/totals") && Insider.systemRules.call("isOnCartPage")
            ? setTimeout(function () {
                  var t = Insider.storage.localStorage.get("ins-temp-product-list") || [];
                  Insider.utils.cart.updateCartCount(), Insider.utils.cart.updateCartCookies(), documentTrigger(), compareProductListAndEventTrigger(Insider.systemRules.call("getPaidProducts"), t);
              }, 500)
            : (-1 !== t.indexOf("/cart/item/gift") || -1 !== t.indexOf("/cart/prime")) && Insider.systemRules.call("isOnCartPage")
            ? updateRequest()
            : -1 === t.indexOf("/customer/load") || Insider.systemRules.call("isOnCartPage") || Insider.systemRules.call("isOnAfterPaymentPage") || updateFromStorage();
    })),
    Insider.systemRules.call("isOnCartPage") || Insider.systemRules.call("isOnAfterPaymentPage") || updateFromStorage(),
    Insider.systemRules.call("isOnCartPage") &&
        (Insider.utils.cart.updateCartCount(),
        Insider.utils.cart.updateCartCookies(),
        documentTrigger(),
        setTimeout(function () {
            var t = Insider.storage.localStorage.get("ins-temp-product-list") || [];
            compareProductListAndEventTrigger(Insider.systemRules.call("getPaidProducts"), t);

            salesLog.track('isoncartpage', {
                'oldproduct-list': t.length,
                'product-list': Insider.systemRules.call("getPaidProducts").length,
            });
        }, 500));
var cartPageCondition = "checkoutcart" === window.location.pathname.replace(/\//g, ""),
    productPageCondition = Insider.fns.hasParameter("/product-");
if (cartPageCondition || productPageCondition) {
    Insider.__external.isOnPageSrtr20693 = cartPageCondition ? Insider.systemRules.call("isOnCartPage") : Insider.systemRules.call("isOnProductPage");
    var t = 0,
        e = function () {
            setTimeout(function () {
                (void 0 !== (((JSON.parse(Insider.storage.localStorage.get("customerLoad") || "{}") || {}).value || {}).cart || {}).items && cartPageCondition) ||
                (void 0 !== (((window.__NEXT_DATA__ || {}).props || {}).pageProps || {}).product && productPageCondition)
                    ? ((Insider.__external.isOnPageSrtr20693 = !0), Insider.eventManager.dispatch("init-manager:re-initialize"))
                    : t < 10
                    ? ((t += 1), e())
                    : ((Insider.__external.isOnPageSrtr20693 = !0), Insider.eventManager.dispatch("init-manager:re-initialize"));
            }, 500);
        };
    Insider.__external.isOnPageSrtr20693 || e();
} else Insider.__external.isOnPageSrtr20693 = !1;
Insider.systemRules.call("isOnAfterPaymentPage")
    ? Insider.eventManager.once("visibilitychange.ins:refresh:after:payment", document, function () {
          "hidden" === document.visibilityState ? (Insider.storage.set({ name: "ins-after-payment-refresh-control", value: !0 }), setStorage(0, 0, [], 'afterpayment')) : Insider.storage.remove("ins-after-payment-refresh-control");
      })
    : "confirmation" !== Insider.utils.getDataFromIO("page", "type").toLowerCase() && Insider.storage.localStorage.get("ins-after-payment-refresh-control") && Insider.storage.remove("ins-after-payment-refresh-control");
