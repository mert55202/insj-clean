/* SRTR-22581 START */
const documentTrigger = () => {
    setTimeout(() => {
      Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
  };
  
  const compareProductListAndEventTrigger = (newList, oldList) => {
    const dispatchEvent = (data, bool) => {
      if (!(Insider.systemRules.call('isOnCartPage') &&
            Insider.utils.cart.getCartProductStorage().length === 0 &&
            (Insider.__external.isCartRefreshSrtr22581 || false))) {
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
  
    const removedProducts = oldList.filter((oldProduct) => {
      return newList.filter((newProductControl) => {
        return oldProduct.id === newProductControl.id;
      }).length === 0;
    });
  
    if (Insider.utils.cart.getCartProductStorage().length > 0) {
      removedProducts.map((removedProduct) => {
        dispatchEvent(removedProduct, false);
      });
    } else if (removedProducts.length > 0) {
      dispatchEvent(removedProducts[0], false);
    }
  
    newList.map((newProduct) => {
      const isOldListContainsNewProduct = oldList.filter((oldProduct) => {
        return oldProduct.id === newProduct.id;
      }).length > 0;
  
      if (isOldListContainsNewProduct) {
        const quantityUpdatedProduct = oldList.filter((oldProduct) => {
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
  };
  
  const setStorage = (totalQuantity, totalAmount, productList) => {
    const oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
    productList = Insider.utils.opt.mergeDuplicateProducts(productList);
  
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
  };
  
  const updateFromMageStorage = () => {
    const mageStorage = JSON.parse(Insider.storage.localStorage.get('mage-cache-storage') || '{}') || {};
    const productList = [];
    let totalQuantity = 0;
    let totalCartAmount = 0;
    const alternativeTotalAmount = parseFloat((Insider.utils.opt.parsePrice(Insider.dom('.grand.totals .price:first')
                                                                            .text()) - Insider.utils.opt.parsePrice(Insider.dom('.totals.shipping .price:first').text()) -
                                               Insider.utils.opt.parsePrice(Insider.dom('.totals.ExtraShipping: td:last').text())).toFixed(2)) || 0;
  
    if (typeof mageStorage.cart !== 'undefined' ||
        Insider.storage.localStorage.get('mage-cache-storage') === '{}') {
      ((mageStorage.cart || {}).items || []).map((cartItem, key) => {
        const quantity = parseInt(cartItem.qty) || 1;
        const price = Insider.utils.opt.parsePrice((cartItem.product_price || '').split('<span')
                                                   .slice(-1)[0]);
        const productId = cartItem.product_id || '';
        const element = document.createElement('div');
  
        element.innerHTML = (cartItem.product_name || '').trim().replace(/\s+/g, ' ');
  
        if (price > 0) {
          productList.push({
            id: cartItem.product_type !== 'giftcard' ? productId : productId + '_' + price,
            name: encodeURIComponent(Insider.dom(element).text().trim()),
            price: price,
            originalPrice: Insider.utils.opt.parsePrice(cartItem.product_regular_price) || price,
            img: ((cartItem.product_image || {}).src || '').split('?')[0],
            url: (cartItem.product_url || '').split('?')[0],
            cats: (((Insider.utils.getDataFromIO('basket', 'line_items', [])[key] || {}).product || {})
                   .taxonomy || []).filter(Boolean).reduce((previous, current) => {
              current = (current || '').toString().trim();
  
              if (previous.indexOf(current) === -1) {
                previous.push(current);
              }
  
              return previous;
            }, []),
            quantity: quantity,
            time: Insider.dateHelper.now()
          });
  
          totalQuantity += quantity;
          totalCartAmount += price * quantity;
        }
      });
  
      setStorage(totalQuantity, (alternativeTotalAmount || totalCartAmount), productList);
    }
  };
  
  Insider.utils.opt.ajaxListener((url) => {
    if (url.indexOf('/customer/section/load') !== -1 && Insider.systemRules.call('isOnCartPage')) {
      setTimeout(() => {
        const oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
        Insider.utils.cart.updateCartCount();
        Insider.utils.cart.updateCartCookies();
  
        documentTrigger();
        compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
      }, 1000);
    } else if (url.indexOf('customer/section/load') !== -1 &&
               !Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage') &&
               (!Insider.fns.hasParameter('checkout') || (Insider.__external.couponAddedSrtr22581 || false)) &&
               !Insider.fns.hasParameter('gateway')) {
      Insider.__external.couponAddedSrtr22581 = false;
  
      setTimeout(() => {
        updateFromMageStorage();
      }, 500);
    } else if (url.indexOf('rest/default') !== -1 && url.indexOf('/coupons') !== -1 &&
               Insider.fns.hasParameter('checkout')) {
      Insider.__external.couponAddedSrtr22581 = true;
  
      Insider.eventManager.dispatch('init-manager:re-initialize');
    }
  });
  
  if (Insider.systemRules.call('isOnCartPage')) {
    Insider.__external.isCartRefreshSrtr22581 = true;
  
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();
  
    documentTrigger();
  
    setTimeout(() => {
      const oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
      compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
    }, 500);
  }
  
  setTimeout(() => {
    if (!Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage') &&
        !Insider.fns.hasParameter('gateway') && !Insider.fns.hasParameter('logout')) {
      if (typeof (JSON.parse(Insider.storage.localStorage.get('mage-cache-storage') || '{}') || {})
          .cart === 'undefined') {
        var customerData = window.require('Magento_Customer/js/customer-data');
  
        if (customerData) {
          customerData.reload(this.response, true);
        }
      }
  
      setTimeout(() => {
        updateFromMageStorage();
      }, 500);
    }
  }, 3500);
  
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
  /* SRTR-22581 END */