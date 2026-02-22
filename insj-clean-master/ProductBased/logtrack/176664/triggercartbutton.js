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
            (Insider.__external.isCartRefreshSrtr19813 || false))) {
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
  
  function setStorage(totalQuantity, totalAmount, productList) {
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
  }
  
  function updateFromMiniCart() {
    if (Insider.dom('#mini-cart').exists()) {
      var productList = [];
      var totalQuantity = 0;
      var totalCartAmount = 0;
  
      Insider.dom('.mini-cart-products .mini-cart-product').accessNodes(function (productRow) {
        var quantity = parseInt(parseInt(Insider.dom('.mini-cart-pricing .value:first', productRow)
                                         .text())) || 1;
        var price = parseFloat((parsePrice(Insider.dom('.mini-cart-price:first', productRow).text()) /
                                quantity).toFixed(2)) || 0;
        var img = (Insider.dom('.mini-cart-image img', productRow).prop('src') || '').split('?')[0];
  
        if (price > 0) {
          productList.push({
            id: Insider.dom(productRow).attr('data-product-id') || '',
            name: encodeURIComponent(Insider.dom('.mini-cart-name a:first', productRow).text().trim() ||
                                     (img.indexOf('noimage') !== -1 ? 'Test Product' : '')),
            price: price,
            originalPrice: price,
            img: img,
            url: (Insider.dom('.mini-cart-name a', productRow).prop('href') || '').split('?')[0],
            quantity: quantity,
            time: Insider.dateHelper.now()
          });
  
          totalQuantity += quantity;
          totalCartAmount += price * quantity;
        }
      });
  
      setStorage(totalQuantity, totalCartAmount, productList);
    }
  }
  
  if (!(Insider.__external.ajaxListenerSrtr19813 || false)) {
    Insider.__external.ajaxListenerSrtr19813 = function (callback) {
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
  
    Insider.__external.ajaxListenerSrtr19813(function (url) {
      if ((url.indexOf('Cart-AddProduct') !== -1 || url.indexOf('Cart-UpdateLineItemQty') !== -1 ||
           url.indexOf('Cart-RemoveProduct') || url.indexOf('Cart-AddToWishlist') !== -1) &&
          !Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage')) {
        setTimeout(function () {
          updateFromMiniCart();
        }, 1000);
      }
    });
  }
  
  setTimeout(function () {
    if (!Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage')) {
      updateFromMiniCart();
    }
  }, 2000);
  
  if (Insider.systemRules.call('isOnCartPage')) {
    Insider.__external.isCartRefreshSrtr19813 = true;
  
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
  
        setStorage(0, 0, []);
      } else {
        Insider.storage.remove('ins-after-payment-refresh-control');
      }
    });
  } else if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' &&
             (Insider.storage.localStorage.get('ins-after-payment-refresh-control') || false)) {
    Insider.storage.remove('ins-after-payment-refresh-control');
  }