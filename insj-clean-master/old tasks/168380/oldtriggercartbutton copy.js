/* OPT-168380 START */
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
/* OPT-168380 END */

/* SRTR-21417 START */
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
    salesLog.track('compare-list', {
      'newlist': newList.length,
      'oldList': oldList.length
  });
  }
  
  function setStorage(totalQuantity, totalAmount, productList,id) {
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

    salesLog.track('setStorage'+id,{
      prdLst,
      old
  });
  }
  
  function getReactCart(reactObject) {
    if (Insider.fns.isArray(((reactObject.pendingProps || {}).bagStore || {}).items)) {
      Insider.__external.lastCartItemsSrtr21417 = reactObject.pendingProps.bagStore;
    } else if (Insider.fns.isObject(reactObject.return)) {
      getReactCart(reactObject.return);
    }
  }
  
  function updateFromStore() {
    setTimeout(function () {
      var productList = [];
      var totalQuantity = 0;
      var totalCartAmount = 0;
      var reactElement = Insider.dom('#__next > div').nodes[0] || {};
      var reactSelector = Object.keys(reactElement).filter(function (props) {
        return props.indexOf('__reactInternalInstance') !== -1;
      })[0] || '';
  
      getReactCart(reactElement[reactSelector] || {});
  
      var cartData = Insider.__external.lastCartItemsSrtr21417 || {};
      var cartItems = cartData.items;
      var alternativeTotal = ((parseFloat(cartData.subtotal) || 0) / 100) -
          ((parseFloat(((((cartData.discounts || {})['$mobx'] || {}).values || [])[0] || {})
                       .value) || 0) / 100);
  
      if (Insider.fns.isArray(cartItems)) {
        cartItems.map(function (item) {
          var quantity = parseInt(item.amount) || 1;
          var price = parseFloat(((parseFloat((item.price || {}).min) || 0) / 100).toFixed(2)) || 0;
          var name = document.createElement('div');
          var url = item.url || '';
          var image = item.photoStill || '';
  
          if (url !== '' && url.indexOf('http') !== 0) {
            url = window.location.origin + url;
          }
  
          if (image !== '' && image.indexOf('http') !== 0) {
            image = 'https://images-prod.artex.com.br/60x60/' + image.split('.').slice(-1)[0]
              .replace('jpeg', 'jpg') + image;
          }
  
          name.innerHTML = (item.title || '').toString().replace(/\s+/g, ' ').trim();
  
          if (price > 0) {
            productList.push({
              id: (item.sku || '').toString().trim(),
              name: encodeURIComponent(Insider.dom(name).text().trim()),
              price: price,
              originalPrice: parseFloat(((parseFloat((item.price || {}).max) || 0) / 100)
                                        .toFixed(2)) || price,
              img: image.split('?')[0],
              url: url,
              cats: [((item.category || {}).name || '').toString().trim()].filter(Boolean),
              quantity: quantity,
              time: Insider.dateHelper.now()
            });
  
            totalQuantity += quantity;
            totalCartAmount += price * quantity;
          }
        });
  
        setStorage(totalQuantity, (alternativeTotal || totalCartAmount), productList, 'updateformstore');
      }
    }, 1000);
  }
  
  if (!(Insider.__external.ajaxListenerSrtr21417 || false)) {
    Insider.__external.ajaxListenerSrtr21417 = function (callback) {
      'use strict';
  
      var oldOpen = XMLHttpRequest.prototype.open;
  
      XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
          if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob' &&
              this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
            callback(url, method, this.response);
          }
        });
  
        oldOpen.apply(this, arguments);
      };
    };
  
    Insider.__external.ajaxListenerSrtr21417(function (url) {
      if (url.indexOf('/api/bag') !== -1) {
        if (Insider.systemRules.call('isOnCartPage')) {
          setTimeout(function () {
            var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
            Insider.utils.cart.updateCartCount();
            Insider.utils.cart.updateCartCookies();
  
            documentTrigger();
            compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'),
                                              oldProductList);
          }, 1000);
        } else if (!Insider.systemRules.call('isOnAfterPaymentPage')) {
          updateFromStore();
        }
      } else if (url.indexOf('/api/logout') !== -1 && !Insider.systemRules.call('isOnAfterPaymentPage')) {
        setStorage(0, 0, [], 'ajaxlistenersrtr');
      }
    });
  }
  
  if (Insider.systemRules.call('isOnCartPage')) {
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();
  
    documentTrigger();
  
    setTimeout(function () {
      var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
      compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
    }, 500);
  } else if (!Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.systemRules.call('getPaidProducts');
  
    setTimeout(function () {
      updateFromStore();
    }, 2000);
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
  /* SRTR-21417 END */