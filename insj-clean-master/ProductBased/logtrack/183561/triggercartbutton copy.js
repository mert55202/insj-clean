
/* OPT-183561 START */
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
/* OPT-183561 END */

function documentTrigger() {
    setTimeout(function () {
      Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
  }
  
  function compareProductListAndEventTrigger(newList, oldList) {
    var dispatchEvent = function (data, bool) {
      if (!(Insider.systemRules.call('isOnCartPage') &&
            Insider.utils.cart.getCartProductStorage().length === 0 &&
            (Insider.__external.isCartRefreshSrtr13606 || false))) {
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
  
    removedProducts.map(function (removedProduct) {
      dispatchEvent(removedProduct, false);
    });
  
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
  
  function setProductStorage(product, id) {
    var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
    var insCartProductList = Insider.storageAccessor.cartProductList();
    var totalAmount = Insider.storageAccessor.totalCartAmount();
    var productList = insCartProductList.productList || [];
    var totalQuantity = insCartProductList.totalQuantity || 0;
    var duplicates = {};
  
    productList.push(product);
    totalAmount += product.price * product.quantity;
    totalQuantity += product.quantity;
  
    var newProductList = productList.map(function (productObject) {
      if (duplicates[productObject.id]) {
        duplicates[productObject.id] += productObject.quantity;
      } else {
        duplicates[productObject.id] = productObject.quantity;
  
        return productObject;
      }
    }).filter(Boolean).map(function (singleProduct) {
      singleProduct.quantity = (duplicates[singleProduct.id] || singleProduct.quantity);
  
      return singleProduct;
    });
  
    Insider.utils.cart.storeCartProductStorage({
      totalQuantity: totalQuantity,
      productList: newProductList
    });
  
    Insider.storage.localStorage.set({
      name: 'paid-products',
      value: newProductList
    });
  
    Insider.storage.localStorage.set({
      name: 'total-cart-amount',
      value: parseFloat(totalAmount.toFixed(2)) || 0
    });
    /* OPT-183561 START */
    salesLog.track(id, {
      'total-Quantity': totalQuantity,
      'cart-amount': parseFloat(totalAmount.toFixed(2)) || 0,
      'product-list': productList.length
    });
    /* OPT-183561 END */

    documentTrigger();
    compareProductListAndEventTrigger(newProductList, oldProductList);
  }
  
  function removeStorage() {
    var oneProduct = (Insider.storage.localStorage.get('ins-temp-product-list') || [])[0] || {};
  
    if (oneProduct.price > 0) {
      setTimeout(function () {
        Insider.eventManager.dispatch('cart:count:update', {
          product: oneProduct,
          isAddedToCart: false
        });
      }, 500);
  
      Insider.utils.cart.storeCartProductStorage({
        totalQuantity: 0,
        productList: []
      });
  
      Insider.storage.localStorage.set({
        name: 'total-cart-amount',
        value: 0
      });
  
      Insider.storage.localStorage.set({
        name: 'paid-products',
        value: []
      });
  
      Insider.storage.localStorage.set({
        name: 'ins-temp-product-list',
        value: []
      });
  
      documentTrigger();
    }
  }
  
  if (typeof Insider.__external.ajaxListenerSrtr13606 === 'undefined') {
    Insider.__external.ajaxListenerSrtr13606 = function (callback) {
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
  
    Insider.__external.ajaxListenerSrtr13606(function (url, request, response) {
      if (url.indexOf('/api/v1/cart/add') !== -1) {
        var addResponse = ((JSON.parse(response || '{}') || {}).cartItemList || []) || [];
  
        addResponse.map(function (productData) {
          var price = parseFloat((parseFloat(productData.unitPrice) || 0).toFixed(2)) || 0;
          var product = {
            id: (productData.partNumber || '').split('-[')[0].replace(/\s/g, ''),
            name: encodeURIComponent((productData.productName || '').trim()),
            price: price,
            originalPrice: parseFloat((parseFloat(productData.standardUnitPrice) || 0)
                                      .toFixed(2)) || price,
            img: window.location.protocol + (productData.productImageUrl || ''),
            url: Insider.systemRules.call('isOnProductPage') ? window.location.href.split('#')[0] : '',
            quantity: parseInt(productData.quantity) || 1,
            time: Insider.dateHelper.now()
          };
  
          product.price > 0 && setProductStorage(product, 'ajaxlistener');
        });
      } else if (url.indexOf('cart/update_cart') !== -1 && Insider.systemRules.call('isOnCartPage')) {
        setTimeout(function () {
          var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
          Insider.utils.cart.updateCartCount();
          Insider.utils.cart.updateCartCookies();

          /* OPT-183561 START */
          salesLog.track('ajaxlistenerelse', {
            'oldproductlist': oldProductList.length,
            'product-list': Insider.systemRules.call('getPaidProducts').length
          });
          /* OPT-183561 END */
  
          documentTrigger();
          compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
        }, 1000);
      }
    });
  }
  
  if (Insider.systemRules.call('isOnCartPage')) {
    Insider.__external.isCartRefreshSrtr13606 = true;
  
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();
  
    documentTrigger();
  
    setTimeout(function () {
      var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
      compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
      
      /* OPT-183561 START */
      salesLog.track('isoncartpage', {
        'oldproductlist': oldProductList.length,
        'product-list': Insider.systemRules.call('getPaidProducts').length
      });
      /* OPT-183561 END */
    }, 500);
  
    Insider.eventManager.off('DOMSubtreeModified', '.totalAmount').on('DOMSubtreeModified', '.totalAmount',
                                                                      function () {
      setTimeout(function () {
        var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
        Insider.utils.cart.updateCartCount();
        Insider.utils.cart.updateCartCookies();
  
        Insider.systemRules.call('getCartCount') === 0 && removeStorage();

        /* OPT-183561 START */
        salesLog.track('ajaxlistenerelse', {
          'total-cart-count': Insider.systemRules.call('getCartCount'),
          'oldproductlist': oldProductList.length,
          'product-list': Insider.systemRules.call('getPaidProducts').length
        });
        /* OPT-183561 END */
  
        documentTrigger();
        compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
      }, 1000);
    });
  }
  
  if (Insider.systemRules.call('isUserLoggedIn') !==
      Insider.storage.localStorage.get('ins-last-logged-status') && !Insider.systemRules.call('isOnCartPage') &&
      !Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.storage.localStorage.set({
      name: 'ins-last-logged-status',
      value: Insider.systemRules.call('isUserLoggedIn')
    });
  
    if (!Insider.systemRules.call('isUserLoggedIn')) {
      removeStorage();
    }
  }
  
  if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    window.addEventListener('beforeunload', function () {
      Insider.storage.localStorage.set({
        name: 'isAfterPaymentPage',
        value: true
      });

      salesLog.track("script-count", Insider.dom('script[src*="ins.js"]').length);
      salesLog.track("reinit-check", {
        PurchaseConditions_value: Insider.dom("[class*=Price_standard], [class*=PurchaseConditions_value][class*=price], [class*=ActionsPanel_unitPriceInfo] [class*=text]").exists(),
        PartNumberList: Insider.dom("[class*=PartNumberList] table span:contains(฿):first").exists(),
        Price_standard: !Insider.dom("[class*=Price_standard], [class*=PurchaseConditions_value][class*=price], [class*=ActionsPanel_unitPriceInfo] [class*=text]").exists(),
    })
      removeStorage();
    });
  }
  
  if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' &&
      (Insider.storage.localStorage.get('isAfterPaymentPage') || false)) {
    Insider.storage.localStorage.set({
      name: 'isAfterPaymentPage',
      value: false
    });
  }

