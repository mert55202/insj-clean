/* SRTR-21566 START */
function documentTrigger() {
    setTimeout(function () {
      Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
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
            (Insider.__external.isCartRefreshSrtr21566 || false))) {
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
  
    productList = mergeDuplicateProducts(productList);
  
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
  
  function updateRequest() {
    if (!(Insider.__external.updateRequestSentSrtr21566 || false)) {
      var shopId = (window.nineyi || {}).shopId || 1257;
  
      Insider.request.post({
        url: '/webapi/ShoppingCartV3/GetShoppingCartPreview?v=0&shopId=' + shopId +
        '&lang=' + (Insider.storage.cookie.get('lang') || 'zh-TW').trim(),
        headers: {
          'Accept': 'application/json, text/plain, */*',
          'Content-Type': 'application/json;charset=UTF-8',
        },
        data: JSON.stringify({
          shopId: shopId,
        }),
      });
    }
  }
  
  if (!(Insider.__external.ajaxListenerSrtr21566 || false)) {
    Insider.__external.ajaxListenerSrtr21566 = function (callback) {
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
  
    Insider.__external.ajaxListenerSrtr21566(function (url, method, response) {
      if (url.indexOf('/shopping/api/carts/') !== -1 && ((JSON.parse(response || '{}') || {}).code || '')
          .toString().toLowerCase().trim() === 'success' && Insider.systemRules.call('isOnCartPage') &&
          !Insider.systemRules.call('isOnAfterPaymentPage')) {
        setTimeout(function () {
          var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
          Insider.utils.cart.updateCartCount();
          Insider.utils.cart.updateCartCookies();
  
          documentTrigger();
          compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
        }, 1000);
      } else if (url.indexOf('/GetShoppingCartPreview') !== -1 &&
                 ((JSON.parse(response || '{}') || {}).ReturnCode || '').toString().trim() === 'API0001' &&
                 !Insider.fns.hasParameter('/ShoppingCart/') && !Insider.systemRules.call('isOnCartPage') &&
                 !Insider.systemRules.call('isOnAfterPaymentPage')) {
        Insider.__external.updateRequestSentSrtr21566 = true;
  
        setTimeout(function () {
          var productList = [];
          var totalQuantity = 0;
          var totalCartAmount = 0;
          var shopList = (((JSON.parse(response || '{}') || {}).Data || {}).ShopList || [])[0] || {};
          var totalPaid = parseFloat((parseFloat(shopList.ShoppingCartTotalPrice) || 0).toFixed(2)) || 0;
  
          (shopList.SalePageList || []).map(function (item, key) {
            var quantity = parseInt(item.Qty) || 1;
            var price = parseFloat((parseFloat((item.PointsPayPair || {}).OriginPairsPrice) ||
                                    parseFloat(item.Price) || 0).toFixed(2)) || 0;
            var id = (item.SalePageId || '').toString().trim();
            var name = document.createElement('div');
            var image = (item.PicUrl || '').split('?')[0];
  
            name.innerHTML = (item.Title || '').toString().replace(/\s+/g, ' ').trim();
  
            if (price > 0) {
              productList.push({
                id: id,
                name: encodeURIComponent(Insider.dom(name).text().trim()),
                price: price,
                originalPrice: price,
                img: image !== '' && image.indexOf(window.location.protocol) === -1 ?
                window.location.protocol + image : image,
                url: id !== '' ? window.location.origin + '/SalePage/Index/' +
                id : window.location.origin,
                cats: (((Insider.utils.getDataFromIO('basket', 'line_items', [])[key] || {})
                        .product || {}).taxonomy || []).filter(Boolean),
                quantity: quantity,
                time: Insider.dateHelper.now()
              });
  
              totalQuantity += quantity;
              totalCartAmount += price * quantity;
            }
          });
  
          setStorage(totalQuantity, totalPaid || totalCartAmount, productList);
        }, 500);
      } else if (url.indexOf('/InsertItem') !== -1 && ((JSON.parse(response || '{}') || {}).ReturnCode || '')
                 .toString().trim() === 'API5101' && !Insider.fns.hasParameter('/ShoppingCart/') &&
                 !Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage')) {
        Insider.__external.updateRequestSentSrtr21566 = false;
  
        updateRequest();
      } else if (url.indexOf('/AuthV3/LoginNineYiMember') !== -1) {
        Insider.storage.localStorage.set({
          name: 'ins-login-control',
          value: true
        });
      } else if (url.indexOf('/Auth/Logout') !== -1) {
        Insider.storage.localStorage.set({
          name: 'ins-login-control',
          value: false
        });
      }
    });
  }
  
  setTimeout(function () {
    if (!Insider.fns.hasParameter('/ShoppingCart/') && !Insider.systemRules.call('isOnCartPage') &&
        !Insider.systemRules.call('isOnAfterPaymentPage')) {
      updateRequest();
    }
  }, 500);
  
  if (Insider.systemRules.call('isOnCartPage')) {
    Insider.__external.isCartRefreshSrtr21566 = true;
  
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
  /* SRTR-21566 END */