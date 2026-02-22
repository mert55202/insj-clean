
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
  
  function setProductStorage(product) {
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

     salesLog.track(id, {
        'total-Quantity': totalQuantity,
        'cart-amount': parseFloat(totalAmount.toFixed(2)) || 0,
        'product-list': productList.length
    });
  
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
  
          product.price > 0 && setProductStorage(product);
        });
      } else if (url.indexOf('cart/update_cart') !== -1 && Insider.systemRules.call('isOnCartPage')) {
        setTimeout(function () {
          var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
          Insider.utils.cart.updateCartCount();
          Insider.utils.cart.updateCartCookies();
  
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
    }, 500);
  
    Insider.eventManager.off('DOMSubtreeModified', '.totalAmount').on('DOMSubtreeModified', '.totalAmount',
                                                                      function () {
      setTimeout(function () {
        var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
        Insider.utils.cart.updateCartCount();
        Insider.utils.cart.updateCartCookies();
  
        Insider.systemRules.call('getCartCount') === 0 && removeStorage();
  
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