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

/* SRTR-20109 START */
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
  
  function mergeDuplicateProducts(productList) {
    var duplicates = {};
  
    return productList.map(function (productObject) {
      if (duplicates[productObject.id]) {
        duplicates[productObject.id] += productObject.quantity;
      } else {
        duplicates[productObject.id] = productObject.quantity;
  
        return productObject;
      }
    }).filter(Boolean).map(function (product) {
      product.quantity = (duplicates[product.id] || product.quantity);
  
      return product;
    });
  }
  
  function compareProductListAndEventTrigger(newList, oldList) {
    var dispatchEvent = function (data, bool) {
      if (!(Insider.systemRules.call('isOnCartPage') &&
            Insider.utils.cart.getCartProductStorage().length === 0 &&
            (Insider.__external.isCartRefreshSrtr20109 || false))) {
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
  
    productList = mergeDuplicateProducts(productList);
    console.log('setstorage',productList);
    console.log('setstorage',oldProductList);
    Insider.utils.cart.storeCartProductStorage({
      totalQuantity: totalQuantity,
      productList: productList
    });

    debugger;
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
  
  function updateFromMageStorage() {
    var mageStorage = JSON.parse(Insider.storage.localStorage.get('mage-cache-storage') || '{}') || {};
    var productList = [];
    var totalQuantity = 0;
    var totalCartAmount = 0;
    var alternativeTotalAmount = parseFloat((parsePrice(Insider.dom('.grand.totals .price:first').text()) -
                                             parsePrice(Insider.dom('.totals.shipping .price:first').text()) -
                                             parsePrice(Insider.dom('.totals.ExtraShipping: td:last').text())).toFixed(2)) || 0;
  
    if (typeof mageStorage.cart !== 'undefined' ||
        Insider.storage.localStorage.get('mage-cache-storage') === '{}') {
      ((mageStorage.cart || {}).items || []).map(function (cartItem, key) {
        var quantity = parseInt(cartItem.qty) || 1;
        var price = parsePrice((cartItem.product_price || '').split('<span').slice(-1)[0]);
        var productId = cartItem.product_sku || ''; /* SRTR-20728 */
        var cats = (((Insider.utils.getDataFromIO('basket', 'line_items', [])[key] || {}).product || {})
                    .taxonomy || []).filter(Boolean);
        var imgURL = ((cartItem.product_image || {}).src || '').split('?')[0];
        var element = document.createElement('div');
  
        element.innerHTML = (cartItem.product_name || '').trim().replace(/\s+/g, ' ');
  
        if (price > 0) {
          productList.push({
            id: cartItem.product_type !== 'giftcard' ? productId : productId + '_' + price,
            /* SRTR-20728 */
            name: encodeURIComponent(Insider.dom(element).text().trim()),
            price: price,
            originalPrice: parsePrice(cartItem.regular_price) || price,
            img: imgURL.indexOf('placeholder') !== -1 ? imgURL : imgURL.split('cache/')[0] +
            imgURL.split('cache/').slice(-1)[0].split('/').slice(1).join('/'),
            url: (cartItem.product_url || '').split('?')[0],
            cats: cats.length === 0 ? ((((Insider.utils.getDataFromDataLayer('cart') || {})
                                         .items || [])[key] || {}).categories || []).filter(Boolean).filter(function (data) {
              return data !== 'SG' && data !== 'MY' && data !== 'KR' && data !== 'HK' &&
                data !== 'TW';
            }) : cats,
            quantity: quantity,
            time: Insider.dateHelper.now()
          });
  
          totalQuantity += quantity;
          totalCartAmount += price * quantity;
        }
      });
      console.log()
      setStorage(totalQuantity, (alternativeTotalAmount || totalCartAmount), productList, 'updateFromStorage');
    }
  }
  
  if (!(Insider.__external.ajaxListenerSrtr20109 || false)) {
    Insider.__external.ajaxListenerSrtr20109 = function (callback) {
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
  
    Insider.__external.ajaxListenerSrtr20109(function (url) {
      if (url.indexOf('customer/section/load') !== -1 && !Insider.systemRules.call('isOnCartPage') &&
          !Insider.systemRules.call('isOnAfterPaymentPage') && !Insider.fns.hasParameter('checkout') &&
          !Insider.fns.hasParameter('gateway')) {
        setTimeout(function () {
          updateFromMageStorage();
        }, 500);
      }
    });
  }
  
  if (Insider.systemRules.call('isOnCartPage')) {
    Insider.__external.isCartRefreshSrtr20109 = true;
  
    
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();
  
    documentTrigger();
  
    setTimeout(function () {
      var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];

      salesLog.track('cartpage', {
        'oldproduct-list': oldProductList.length,
    });
    
    console.log('paidproducts',Insider.systemRules.call('getPaidProducts'));
    console.log('cartpage',oldProductList);
    debugger;
      compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
    }, 500);
  }
  
  setTimeout(function () {
    if (!Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage') &&
        !Insider.fns.hasParameter('gateway')) {
      updateFromMageStorage();
    }
  }, 3500);
  
  if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.eventManager.once('visibilitychange.ins:refresh:after:payment', document, function () {
      if (document.visibilityState === 'hidden') {
        Insider.storage.set({
          name: 'ins-after-payment-refresh-control',
          value: true
        });
      
        setStorage(0, 0, [], 'afterpaymetnpage');
      } else {
        Insider.storage.remove('ins-after-payment-refresh-control');
      }
    });
  } else if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' &&
             (Insider.storage.localStorage.get('ins-after-payment-refresh-control') || false)) {
    Insider.storage.remove('ins-after-payment-refresh-control');
  }
  /* SRTR-20109 END */