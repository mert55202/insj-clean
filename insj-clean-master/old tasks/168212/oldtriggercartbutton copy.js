/* OPT-168212 START */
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
/* OPT-168212 END */

function documentTrigger() {
    setTimeout(function () {
      Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
  }
  
  function compareProductListAndEventTrigger(newList, oldList) {
    var dispatchEvent = function (data, bool) {
      Insider.eventManager.dispatch('cart:count:update', {
        product: data,
        isAddedToCart: bool
      });
  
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

    salesLog.track(id, {
        'oldproduct-list': oldProductList.length,
        'product-list': productList.length,
        'totalcartamount': parseFloat(totalAmount.toFixed(2)) || 0
      });
  
    documentTrigger();
    compareProductListAndEventTrigger(productList, oldProductList);
  }
  
  /* SRTR-21590 START */
  function updateOnCart() {
    setTimeout(function () {
      var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
      Insider.utils.cart.updateCartCount();
      Insider.utils.cart.updateCartCookies();
  
      documentTrigger();
      salesLog.track('updateoncart', {
        'oldproduct-list': oldProductList.length,
        'product-list': Insider.systemRules.call('getPaidProducts').length,
      });
      compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
    }, 500);
  }
  /* SRTR-21590 END */
  
  function fetchListener(callback) {
    var originalFetch = window.fetch;
  
    window.fetch = function () {
      var fetch = originalFetch.apply(this, arguments);
      var url = '';
  
      fetch.then(function (response) {
        response = response.clone();
        url = response.url || '';
  
        return new Response(response.body).text();
      }).then(function (responseBody) {
        callback(url, responseBody);
      });
  
      return fetch;
    };
  }
  
  if (!(Insider.__external.isApiInitedSrtr19762 || false)) {
    Insider.__external.isApiInitedSrtr19762 = true;
  
    fetchListener(function (url, response) {
      if (url.indexOf('/cart.js') !== -1 && !Insider.systemRules.call('isOnAfterPaymentPage') &&
          !Insider.fns.hasParameter('thank_you') && !Insider.fns.hasParameter('/orders/')) {
        /* SRTR-21590 */
        if (Insider.systemRules.call('isOnCartPage')) {
          updateOnCart(); /* SRTR-21590 */
        } else {
          var productList = [];
          var totalQuantity = 0;
          var totalAmount = 0;
  
          /* SRTR-21590 START */
          ((JSON.parse(response || '{}') || {}).items || []).map(function (item) {
            var quantity = parseInt(item.quantity) || 1;
            var price = parseFloat(((parseFloat(item.discounted_price) ||
                                     parseFloat(item.final_price) || 0) / 100).toFixed(2)) || 0;
            var originalPrice = parseFloat(((parseFloat(item.original_price) || 0) / 100)
                                           .toFixed(2)) || price;
            var name = document.createElement('div');
            var image = (item.image || '').split('?')[0];
            var productUrl = item.url || '';
  
            name.innerHTML = (item.product_title || '').toString().trim().replace(/\s+/g, ' ');
  
            if (price > 0) {
              productList.push({
                id: (item.variant_id || '').toString().trim() ||
                (item.id || '').toString().trim(),
                name: encodeURIComponent(Insider.dom(name).text().trim()),
                price: price,
                originalPrice: originalPrice < price ? price : originalPrice,
                img: image !== '' && image.indexOf(window.location.protocol) === -1 ?
                window.location.protocol + image : image,
                url: productUrl !== '' && productUrl.indexOf(window.location.origin) === -1 ?
                window.location.origin + productUrl : productUrl,
                quantity: quantity,
                time: Insider.dateHelper.now()
              });
  
              totalQuantity += quantity;
              totalAmount += price * quantity;
            }
          });
  
          setStorage(totalQuantity, totalAmount, productList, 'isApiInitedSrtr19762');
          /* SRTR-21590 END */
        }
      }
    });
  }
  
  var eventName = Insider.browser.isMobile() ? 'touchstart' : 'mousedown';
  
  if (window.location.pathname.toLowerCase().replace(/\//g, '').trim() === 'accountlogin') {
    /* SRTR-21590 START */
    Insider.eventManager.off(eventName, '#customer_login > button')
      .on(eventName, '#customer_login > button', function () {
      /* SRTR-21590 END */
      Insider.storage.localStorage.set({
        name: 'ins-login-attempt',
        value: true
      });
    });
  } else {
    setTimeout(function () {
      Insider.storage.localStorage.remove('ins-login-attempt');
    }, 3000);
  }
  
  Insider.eventManager.off(eventName, 'a[href*=/account/logout]')
    .on(eventName, 'a[href*=/account/logout]', function () {
    Insider.storage.localStorage.set({
      name: 'ins-login-control',
      value: false
    });
  
    Insider.storage.localStorage.remove('ins-login-attempt');
  });
  
  if (window.location.pathname.toLowerCase().replace(/\//g, '').trim() === 'accountlogin' &&
      Insider.dom('#customer_login .errors').exists()) {
    /* SRTR-21590 */
    Insider.storage.localStorage.set({
      name: 'ins-login-attempt',
      value: false
    });
  }
  
  if ((window.location.pathname.toLowerCase().replace(/\//g, '').trim() === 'account' ||
       Insider.fns.hasParameter('/checkouts/')) &&
      (Insider.storage.localStorage.get('ins-login-attempt') || false)) {
    Insider.storage.localStorage.set({
      name: 'ins-login-control',
      value: true
    });
  }
  
  if (Insider.systemRules.call('isOnCartPage')) {
    updateOnCart(); /* SRTR-21590 */
  }
  
  if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.eventManager.once('visibilitychange.ins:refresh:after:payment', document, function () {
      if (document.visibilityState === 'hidden') {
        Insider.storage.set({
          name: 'ins-after-payment-refresh-control',
          value: true
        });
  
        setStorage(0, 0, [], 'isonafterpaymentpage');
      } else {
        Insider.storage.remove('ins-after-payment-refresh-control');
      }
    });
  } else if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' &&
             (Insider.storage.localStorage.get('ins-after-payment-refresh-control') || false)) {
    Insider.storage.remove('ins-after-payment-refresh-control');
  }