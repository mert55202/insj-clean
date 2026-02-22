
/* SRTR-23171 START */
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
  
  /* SRTR-23873 START */
  const updateFromIO = () => {
    setTimeout(() => {
      if (typeof ((window.insider_object || []).basket || {}).line_items !== 'undefined') {
        const productList = [];
        let totalQuantity = 0;
        let totalAmount = 0;
  
        Insider.utils.getDataFromIO('basket', 'line_items', []).map((cartItem) => {
          const productObject = cartItem.product || {};
          const quantity = parseInt(cartItem.quantity) || 1;
          const price = parseFloat((parseFloat(productObject.unit_sale_price) ||
                                    parseFloat(productObject.unit_price) || 0).toFixed(2)) || 0;
          const originalPrice = parseFloat((parseFloat(productObject.unit_price) || 0).toFixed(2)) ||
                price;
          const productName = document.createElement('div');
  
          productName.innerHTML = (productObject.name || '').toString().replace(/\s+/g, ' ').trim();
  
          if (price > 0) {
            productList.push({
              id: (productObject.id || '').toString().trim(),
              name: encodeURIComponent(Insider.dom(productName).text().trim()),
              price: price,
              originalPrice: originalPrice < price ? price : originalPrice,
              img: (productObject.product_image_url || '').split('?')[0],
              url: (productObject.url || '').split('?')[0],
              cats: (productObject.taxonomy || []).filter(Boolean).reduce((previous, current) => {
                if (previous.indexOf(current) === -1) {
                  previous.push(current);
                }
  
                return previous;
              }, []),
              quantity: quantity,
              time: Insider.dateHelper.now()
            });
  
            totalQuantity += quantity;
            totalAmount += quantity * price;
          }
        });
  
        setStorage(totalQuantity, totalAmount, productList);
      }
    }, 500);
  };
  /* SRTR-23873 END */
  
  if (!(Insider.__external.isApiInitedSrtr23171 || false)) {
    Insider.__external.isApiInitedSrtr23171 = true;
  
    Insider.utils.opt.ajaxListener((url) => {
      if (url.indexOf('GetCartTotalsModules') !== -1 && Insider.systemRules.call('isOnCartPage')) {
        setTimeout(() => {
          const oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
          Insider.utils.cart.updateCartCount();
          Insider.utils.cart.updateCartCookies();
  
          documentTrigger();
          compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
        }, 1500);
      } else if (url.indexOf('getShoppingCartItemsCount') !== -1 &&
                 Insider.systemRules.call('isOnProductPage')) {
        setTimeout(() => {
          updateFromIO(); /* SRTR-23873 */
        }, 2000);
      }
    });
  }
  
  if (Insider.systemRules.call('isOnCartPage')) {
    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();
  
    documentTrigger();
  
    setTimeout(() => {
      const oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
      compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
    }, 500);
  }
  
  setTimeout(() => {
    if (Insider.dom('.cartQuantity').text().trim() === '000' && Insider.systemRules.call('isOnMainPage')) {
      setStorage(0, 0, []);
    }
  }, 1500);
  
  if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.eventManager.once('beforeunload.ins:refresh:after:payment', window, function () {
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
  /* SRTR-23171 END */