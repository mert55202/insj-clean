/* SRTR-20510 START */ function documentTrigger() {
    setTimeout(function () {
        Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
} function compareProductListAndEventTrigger(newList, oldList) {
    var dispatchEvent = function (data, bool) {
        Insider.eventManager.dispatch('cart:count:update', { product: data, isAddedToCart: bool }); Insider.storage.localStorage.set({ name: 'ins-temp-product-list', value: Insider.utils.cart.getCartProductStorage() });
    }; var removedProducts = oldList.filter(function (oldProduct) {
        return newList.filter(function (newProductControl) {
            return oldProduct.id === newProductControl.id;
        }).length === 0;
    }); if (Insider.utils.cart.getCartProductStorage().length > 0) {
        removedProducts.map(function (removedProduct) {
            dispatchEvent(removedProduct, false);
        });
    } else if (removedProducts.length > 0) {
        dispatchEvent(removedProducts[0], false);
    } newList.map(function (nP) {
        var oldListContains = oldList.filter(function (oldProduct) {
            return oldProduct.id === nP.id;
        }).length > 0; if (oldListContains) {
            var uP = oldList.filter(function (oldProduct) {
                return oldProduct.id === nP.id && oldProduct.quantity !== nP.quantity;
            })[0] || {}; if (uP.id) {
                if (uP.quantity > nP.quantity) {
                    nP.quantity = uP.quantity - nP.quantity; dispatchEvent(nP, false);
                } else {
                    nP.quantity = nP.quantity - uP.quantity; dispatchEvent(nP, true);
                }
            }
        } else {
            dispatchEvent(nP, true);
        }
    });
} function setStorage(tQ, tA, pL) {
    var oldList = Insider.storage.localStorage.get('ins-temp-product-list') || []; Insider.utils.cart.storeCartProductStorage({ totalQuantity: tQ, productList: pL }); Insider.storage.localStorage.set({ name: 'paid-products', value: pL }); Insider.storage.localStorage.set({ name: 'total-cart-amount', value: parseFloat(tA.toFixed(2)) || 0 }); documentTrigger(); compareProductListAndEventTrigger(pL, oldList);
} function checkLoginState() {
    if (Insider.systemRules.call('isUserLoggedIn') !== Insider.storage.localStorage.get('ins-last-logged-in-status') && !Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage')) {
        if (!Insider.systemRules.call('isUserLoggedIn') && Insider.storage.localStorage.get('ins-last-logged-in-status') !== null) {
            setStorage(0, 0, []); /* SRTR-21214 START */
        } else if (((JSON.parse(Insider.storage.localStorage.get('spartacus⚿⚿auth') || '{}') || {}).userId || '').toLowerCase() === 'current') {
 /* SRTR-21214 END */ var locale = (Insider.storage.localStorage.get('spartacus⚿⚿language') || '').indexOf('en_GB') === -1 ? 'tpsie' : 'tpsgb'; var cartId = (JSON.parse(Insider.storage.localStorage.get('spartacus⚿' + locale + '⚿cart') || '{}') || {}).active || ''; var cartUrl = 'https://api.theperfumeshop.com/api/v2/' + locale + '/users/current/carts/' + cartId + '?' + 'fields=FULL&stocks=true'; Insider.request.get({ url: cartUrl, headers: { Authorization: 'Bearer ' + ((JSON.parse(Insider.storage.localStorage.get('spartacus⚿⚿auth') || '{}') || {}).token || {}).access_token || '' } });
        } Insider.storage.localStorage.set({ name: 'ins-last-logged-in-status', value: Insider.systemRules.call('isUserLoggedIn') });
    }
} function updateOnCartPage() {
    setTimeout(function () {
 /* SRTR-21214 START */ if (Insider.dom('.cartPageMain').exists() && !Insider.dom('.cart-item__actions .loading-spinner').exists()) {
 /* SRTR-21214 END */ var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || []; Insider.utils.cart.updateCartCount(); Insider.utils.cart.updateCartCookies(); documentTrigger(); compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
        }
    }, 1000);
} if (!(Insider.__external.ajaxListenerSrtr20510 || false)) {
    Insider.__external.lastPathnameSrtr20510 = window.location.pathname; Insider.systemRules.call('getPaidProducts'); Insider.__external.ajaxListenerSrtr20510 = function (callback) {
        'use strict'; var oldOpen = XMLHttpRequest.prototype.open; XMLHttpRequest.prototype.open = function (method, url) {
            this.addEventListener('readystatechange', function () {
                if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob' && this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                    callback(url, method, this.response);
                }
            }); oldOpen.apply(this, arguments);
        };
    }; Insider.__external.ajaxListenerSrtr20510(function (url, method, response) {
        if (url.indexOf('/users/') !== -1 && url.indexOf('/carts/') !== -1 && Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage')) {
            updateOnCartPage();
        } else if (url.indexOf('/users/') !== -1 && url.indexOf('/carts/') !== -1 && !Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage')) {
            var responseCart = JSON.parse(response || '{}') || {}; var cartItems = responseCart.entries; var paidProducts = []; var totalAmount = 0; var totalQuantity = 0; var alternativeTotal = Insider.__external.parsePriceSrtr20510((responseCart.totalPriceWithoutDelivery || {}).formattedValue); var currency = Insider.systemRules.call('getCurrency'); var preferredCurrency = Insider.currencyService.to; if (Insider.fns.isArray(cartItems)) {
                cartItems.map(function (cartItem) {
                    var pI = cartItem.product || {}; var productId = (pI.code || '').split('?')[0]; var name = document.createElement('div'); var price = Insider.__external.parsePriceSrtr20510((pI.price || {}).formattedValue) || Insider.__external.parsePriceSrtr20510((cartItem.displayPrice || {}).formattedValue); var productUrl = (pI.url || '').split('?')[0] + '?varSel=' + productId; var imageHost = 'https://media.theperfumeshop.com/'; var quantity = parseInt(cartItem.quantity) || 1; name.innerHTML = (pI.rangeName || '').toString().trim(); if (price > 0 && pI.charity !== true) {
 /* SRTR-21214 */ var product = {
                            id: productId, name: encodeURIComponent(Insider.dom(name).text().trim()), notConvertedPrice: price, price: price, originalPrice: Insider.__external.parsePriceSrtr20510((pI.price || {}).formattedOldValue) || price, img: imageHost + (((pI.images || [])[0] || {}).url || ''), url: productUrl.indexOf('http') === -1 ? window.location.origin + productUrl : productUrl, cats: (pI.categoryNameHierarchy || '').split('/').map(function (data) {
                                return (data || '').replace('undefined', '').trim();
                            }).filter(Boolean).reduce(function (previous, current) {
                                if (previous.indexOf(current) === -1) {
                                    previous.push(current);
                                } return previous;
                            }, []), quantity: quantity, exchange: 'from ' + currency + ' to ' + preferredCurrency, time: Insider.dateHelper.now()
                        }; Insider.currencyService.getConvertedPrice(currency, preferredCurrency, product, 'price'); product.price = parseFloat(product.price.toFixed(2)) || 0; totalAmount += product.price * quantity; totalQuantity += quantity; paidProducts.push(product);
                    }
                }); alternativeTotal = parseFloat(Insider.currencyService.getConvertedPrice(currency, preferredCurrency, alternativeTotal).toFixed(2)) || 0; setStorage(totalQuantity, alternativeTotal || totalAmount, paidProducts);
            }
        } else if (url.indexOf('/breadcrumbs?') !== -1 && url.indexOf('pageId=productDetails') === -1 && window.location.pathname !== Insider.__external.lastPathnameSrtr20510 && Insider.fns.getParameterFromUrl(url, 'code') === (window.location.pathname.split('/').filter(Boolean).slice(-1)[0] || '')) {
            Insider.__external.lastPathnameSrtr20510 = window.location.pathname; setTimeout(function () {
                if (Insider.dom('.ProductGridPageTemplate, ' + '.ExtendedCategoryLandingPageTemplate, cx-storefront.productDetails').exists()) {
                    Insider.eventManager.dispatch('init-manager:re-initialize');
                }
            }, 500);
        } else if (url.indexOf('/authorizationserver/oauth/revoke') !== -1) {
            setTimeout(function () {
                checkLoginState();
            }, 2000);
        }
    }); Insider.fns.onElementLoaded('cx-storefront', function () {
        var renderElement = document.getElementsByTagName('cx-storefront')[0]; var lastUrl = window.location.href; if (Insider.dom(renderElement).length > 0) {
            var observer = new MutationObserver(function () {
                if (window.location.href !== lastUrl && !Insider.dom(renderElement).hasClass('start-navigating')) {
                    if (Insider.dom('cx-storefront.productDetails').exists()) {
                        Insider.dom(renderElement).removeAttr('ins-init-condition');
                    } setTimeout(function () {
                        if (Insider.dom('.ProductGridPageTemplate, .ExtendedCategoryLandingPageTemplate,' + ' cx-storefront.productDetails').exists() && !Insider.dom('e2-breadcrumb:first .breadcrumb-item:not(:first)').exists()) {
                            setTimeout(function () {
                                Insider.eventManager.dispatch('init-manager:re-initialize');
                            }, 1000);
                        }
                    }, 2000);
                }
            }); observer.observe(renderElement, { attributes: true, attributeFilter: ['class'], });
        }
    }).listen();
} if (Insider.fns.hasParameter('login')) {
    var eventName = Insider.browser.isMobile() ? 'touchstart' : 'mousedown'; Insider.eventManager.on(eventName + '.insClick', '.account-form--registrationForm button[type=submit]', function () {
        Insider.storage.localStorage.set({ name: 'ins-register-attempt', value: true }); Insider.storage.localStorage.remove('ins-user-registered-refresh'); Insider.eventManager.off('init-manager:re-initialize.srtr20510');
    });
} if (!Insider.fns.hasParameter('/my-account')) {
    Insider.storage.localStorage.remove('ins-register-attempt');
} if (Insider.systemRules.call('isOnCartPage')) {
    updateOnCartPage();
} setTimeout(function () {
    checkLoginState();
}, 500); if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.eventManager.once('visibilitychange.ins:refresh:after:payment', document, function () {
        if (document.visibilityState === 'hidden') {
            Insider.storage.set({ name: 'ins-after-payment-refresh-control', value: true }); setStorage(0, 0, []);
        } else {
            Insider.storage.remove('ins-after-payment-refresh-control');
        }
    });
} else if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' && (Insider.storage.localStorage.get('ins-after-payment-refresh-control') || false)) {
    Insider.storage.remove('ins-after-payment-refresh-control');
} /* SRTR-20510 END */