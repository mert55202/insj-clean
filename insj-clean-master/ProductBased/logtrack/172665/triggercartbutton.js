/* SRTR-23512 START */
const documentTrigger = () => {
    setTimeout(() => {
      Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
  };
  
  const compareProductListAndEventTrigger = (newList, oldList) => {
    const dispatchEvent = (data, bool) => {
      Insider.eventManager.dispatch('cart:count:update', {
        product: data,
        isAddedToCart: bool
      });
  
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
  
  if (!(Insider.__external.isApiInitedSrtr23512 || false)) {
    Insider.__external.isApiInitedSrtr23512 = true;
  
    Insider.utils.opt.ajaxListener((url) => {
      if (url.indexOf('api/offer') !== -1 || url.indexOf('/Form') !== -1) {
        /* SRTR-25126 */
        setStorage(1, 1, [{
          id: Insider.utils.generateProductId(window.location.pathname.toLowerCase()
                                              .replace(/[^a-z]/g, '') || 'Pronet'),
          name: encodeURIComponent('Pronet'),
          price: 1,
          originalPrice: 1,
          img: 'https://www.pronet.com.tr/_assets/images/logo.png',
          /* SRTR-25126 */
          url: window.location.protocol + '//' + window.location.host + window.location.pathname,
          cats: (((Insider.utils.getDataFromIO('basket', 'line_items', [])[0] || {}).product || {})
                 .taxonomy || []).filter(Boolean),
          quantity: 1,
          time: Insider.dateHelper.now()
        }]);
      }
    });
  }
  
  if (Insider.storage.localStorage.get('ins-was-previous-after') || false) {
    setTimeout(() => {
      setStorage(0, 0, []);
    }, 500);
  
    Insider.storage.remove('ins-was-previous-after');
  }
  
  if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.storage.localStorage.set({
      name: 'ins-was-previous-after',
      value: true,
    });
  
    Insider.eventManager.once('visibilitychange.ins:refresh:after:payment', document, function () {
      if (document.visibilityState === 'hidden') {
        Insider.storage.set({
          name: 'ins-after-payment-refresh-control',
          value: true
        });
      } else {
        Insider.storage.remove('ins-after-payment-refresh-control');
      }
    });
  } else if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' &&
             (Insider.storage.localStorage.get('ins-after-payment-refresh-control') || false)) {
    Insider.storage.remove('ins-after-payment-refresh-control');
  }
  /* SRTR-23512 END */