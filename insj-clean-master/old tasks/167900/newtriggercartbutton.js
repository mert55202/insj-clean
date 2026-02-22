/* OPT-167900 START */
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
/* OPT-167900 END */

/* SRTR-22087 START */
function documentTrigger() {
    setTimeout(function () {
      Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
  }
  
  function parsePrice(stringPrice) {
    var price = 0;
  
    stringPrice = (stringPrice || '').toString();
    price = stringPrice.replace(/[^0-9.,]/g, '');
  
    if (price.slice(-3).indexOf(',') !== -1) {
      price = parseFloat(stringPrice.replace(/[^0-9,]/g, '').replace(',', '.')) || 0;
    } else if (price.slice(-3).indexOf('.') !== -1) {
      price = parseFloat(stringPrice.replace(/[^0-9.]/g, '')) || 0;
    } else {
      price = parseFloat(stringPrice.replace(/[^0-9]/g, '')) || 0;
    }
  
    return price;
  }
  
  function compareProductListAndEventTrigger(newList, oldList) {
    var dispatchEvent = function (data, bool) {
      if (!(Insider.systemRules.call('isOnCartPage') &&
            Insider.utils.cart.getCartProductStorage().length === 0 &&
            (Insider.__external.isCartRefreshSrtr22087 || false))) {
        Insider.eventManager.dispatch('cart:count:update', {
          product: data,
          isAddedToCart: bool
        });
      }
  
      Insider.storage.localStorage.set({
        name: 'ins-temp-product-list',
        value: Insider.utils.cart.getCartProductStorage()
      });
    };
  
    var removedProducts = oldList.filter(function (oldProduct) {
      return newList.filter(function (newProductControl) {
        return oldProduct.id === newProductControl.id;
      }).length === 0;
    });
  
    if (Insider.utils.cart.getCartProductStorage().length > 0) {
      removedProducts.map(function (removedProduct) {
        dispatchEvent(removedProduct, false);
      });
    } else if (removedProducts.length > 0) {
      dispatchEvent(removedProducts[0], false);
    }
  
    newList.map(function (newProduct) {
      var isOldListContainsNewProduct = oldList.filter(function (oldProduct) {
        return oldProduct.id === newProduct.id;
      }).length > 0;
  
      if (isOldListContainsNewProduct) {
        var quantityUpdatedProduct = oldList.filter(function (oldProduct) {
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
    var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
    Insider.utils.cart.storeCartProductStorage({
      totalQuantity: totalQuantity,
      productList: productList
    });
  
    Insider.storage.localStorage.set({
      name: 'paid-products',
      value: productList
    });
  
    Insider.storage.localStorage.set({
      name: 'total-cart-amount',
      value: parseFloat(totalAmount.toFixed(2)) || 0
    });
  
    documentTrigger();
    compareProductListAndEventTrigger(productList, oldProductList);

    salesLog.track(id, {
      'oldproduct-list': oldProductList.length,
      'product-list': productList.length,
      'totalcartamount': parseFloat(totalAmount.toFixed(2)) || 0
    });
  }
  
  if (!(Insider.__external.ajaxListenerSrtr22087 || false)) {
    Insider.__external.ajaxListenerSrtr22087 = function (callback) {
      'use strict';
  
      var oldOpen = XMLHttpRequest.prototype.open;
  
      XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
          if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob' &&
              this.readyState === 4 && (this.status === 200 || this.status === 301) &&
              typeof callback === 'function') {
            callback(url, method, this.response);
          }
        });
  
        oldOpen.apply(this, arguments);
      };
    };
  
    Insider.__external.ajaxListenerSrtr22087(function (url, method, response) {
      if (url.indexOf('index.php?route=api/user/info') !== -1 && !Insider.systemRules.call('isOnCartPage') &&
          !Insider.systemRules.call('isOnAfterPaymentPage')) {
        var jsonResponse = ((JSON.parse(response || '{}') || {}).data || {}).cart;
        var productList = [];
        var totalQuantity = 0;
        var totalCartAmount = 0;
  
        if (Insider.fns.isArray(jsonResponse)) {
          jsonResponse.map(function (cartItem) {
            var quantity = parseInt(cartItem.quantity) || 1;
            var price = parseFloat((parsePrice(cartItem.price) / quantity).toFixed(2)) || 0;
            var productImg = (cartItem.thumb || '').split('?')[0];
            var productId = (cartItem.key || '').toString();
            var element = document.createElement('div');
  
            element.innerHTML = (cartItem.name || '').trim().replace(/\s+/g, ' ');
  
            if (price > 0) {
              productList.push({
                id: (cartItem.key || '').toString(),
                name: encodeURIComponent(Insider.dom(element).text().trim()),
                price: price,
                originalPrice: price,
                img: productImg.split('/rcman/')[0] + '/image/' +
                productImg.split('/image/').slice(-1)[0],
                url: (cartItem.href || '').split('?')[0],
                cats: (((Insider.utils.getDataFromIO('basket', 'line_items', []).filter(
                  function (data) {
                    return ((data.product || {}).id || '').toString() === productId;
                  })[0] || {}).product || {}).taxonomy || []).filter(Boolean),
                quantity: quantity,
                time: Insider.dateHelper.now()
              });
  
              totalQuantity += quantity;
              totalCartAmount += price * quantity;
            }
          });
  
          setStorage(totalQuantity, totalCartAmount, productList, 'ajaxlistenersrt');
        }
      }
    });
  }
  
  if (Insider.dom('li:not([hidden]) a[href*="logout"]').exists() ||
      Insider.dom('.basket .account a[href*="my-account/profile-dashboard"]').exists()) {
    Insider.storage.localStorage.set({
      name: 'ins-last-login-control',
      value: true
    });
  } else if (Insider.dom('a[href*=login]').exists()) {
    Insider.storage.localStorage.set({
      name: 'ins-last-login-control',
      value: false
    });
  }
  
  setTimeout(function () {
    if (Insider.systemRules.call('isUserLoggedIn') !==
        Insider.storage.localStorage.get('ins-last-logged-in-status')) {
      if (Insider.storage.localStorage.get('ins-last-logged-in-status') !== null &&
          !Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage')) {
        Insider.request.post({
          url: '/index.php?route=api/user/info',
          data: {
            path: ''
          },
        });
      }
  
      Insider.storage.localStorage.set({
        name: 'ins-last-logged-in-status',
        value: Insider.systemRules.call('isUserLoggedIn')
      });
    }
  }, 2000);
  
  if (Insider.dom('#total[data-total]').exists() && Insider.fns.hasParameter('checkout') &&
      !Insider.systemRules.call('isOnCartPage')) {
    Insider.storage.localStorage.set({
      name: 'total-cart-amount',
      value: parseFloat(((parsePrice(Insider.dom('.totalPrice #cart-total:last').text().trim()) ||
                          (parseFloat(Insider.dom('#total[data-total]').attr('data-total')) || 0)) -
                         (parseFloat(Insider.dom('#shipping[data-shipping]').attr('data-shipping')) || 0)).toFixed(2)) ||
      Insider.storageAccessor.totalCartAmount()
    });
  
    documentTrigger();
  }
  
  if (Insider.systemRules.call('isOnCartPage')) {
    Insider.__external.isCartRefreshSrtr22087 = true;
  
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();
    documentTrigger();
  
    setTimeout(function () {
      var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
      compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
    }, 500);
  }
  
  if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.eventManager.once('visibilitychange.ins:refresh:after:payment', document, function () {
      if (document.visibilityState === 'hidden') {
        Insider.storage.set({
          name: 'ins-after-payment-refresh-control',
          value: true
        });
  
        setStorage(0, 0, [], 'afterpayment');
      } else {
        Insider.storage.remove('ins-after-payment-refresh-control');
      }
    });
  } else if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' &&
             (Insider.storage.localStorage.get('ins-after-payment-refresh-control') || false)) {
    Insider.storage.remove('ins-after-payment-refresh-control');
  }
  /* SRTR-22087 END */