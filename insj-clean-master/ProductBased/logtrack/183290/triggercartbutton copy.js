/* OPT-183290 START */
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
/* OPT-183290 END */

/* SRTR-24551 START */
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
  
  const setStorage = (totalQuantity, totalAmount, productList, id) => {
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
    /* OPT-183561 START */
    salesLog.track(id, {
      'total-Quantity': totalQuantity,
      'cart-amount': parseFloat(totalAmount.toFixed(2)) || 0,
      'product-list': productList.length
    });
    /* OPT-183561 END */
  };
  
  const updateFromIO = () => {
    const productList = [];
    let totalQuantity = 0;
    const totalCartAmount = parseFloat(((parseFloat(Insider.utils.getDataFromIO('basket', 'total')) || 0) -
                                        (parseFloat(Insider.utils.getDataFromIO('basket', 'shipping_cost')) || 0)).toFixed(2)) || 0;
  
    if (Insider.utils.getDataFromIO('basket', 'line_items') !== '' &&
        (Insider.utils.getDataFromIO('basket', 'line_items', []).length > 0 ||
         (!Insider.fns.hasParameter('login?forced') && !Insider.fns.hasParameter('checkout')))) {
      Insider.utils.getDataFromIO('basket', 'line_items', []).map((productRow) => {
        const productObject = productRow.product || {};
        let price = parseFloat(productObject.unit_sale_price) ||
            parseFloat(productObject.unit_price) || 0;
        let originalPrice = parseFloat(productObject.unit_price) || price;
        let quantity = parseInt(productRow.quantity) || 1;
        const productName = document.createElement('div');
        const customAttributes = productObject.custom || {};
        let url = (productObject.url || '').split('?')[0];
        let image = productObject.product_image_url || '';
  
        if (customAttributes.unit === 'gram') {
          quantity /= customAttributes.default_quantity;
          price *= customAttributes.default_quantity;
          originalPrice *= customAttributes.default_quantity;
  
          quantity = Math.ceil(quantity);
        }
  
        price = parseFloat(price.toFixed(2)) || 0;
        originalPrice = parseFloat(originalPrice.toFixed(2)) || 0;
  
        if (url.indexOf('http') !== 0) {
          url = window.location.origin + url;
        }
  
        if (image.indexOf('http') !== 0) {
          image = window.location.protocol + image;
        }
  
        productName.innerHTML = (productObject.name || '').toString().replace(/\s+/g, ' ').trim();
  
        if (price > 0) {
          productList.push({
            id: (productObject.id || '').toString().trim(),
            name: encodeURIComponent(Insider.dom(productName).text().trim()),
            price: price,
            originalPrice: originalPrice < price ? price : originalPrice,
            img: image,
            url: url,
            cats: (productObject.taxonomy || []).map((category) => {
              return (category || '').toString().trim();
            }).filter(Boolean).reduce((previous, current) => {
              if (previous.indexOf(current) === -1) {
                previous.push(current);
              }
  
              return previous;
            }, []),
            quantity: quantity,
            time: Insider.dateHelper.now()
          });
  
          totalQuantity += quantity;
        }
      });
  
      setStorage(totalQuantity, totalCartAmount, productList, 'updatefromio');
    }
  };
  
  if (!(Insider.__external.isApiInitedSrtr24551 || false)) {
    Insider.__external.isApiInitedSrtr24551 = true;
  
    Insider.utils.opt.ajaxListener((url) => {
      if (url.includes('/users/') && url.includes('/carts/') &&
          !Insider.systemRules.call('isOnAfterPaymentPage')) {
        setTimeout(() => {
          if (Insider.fns.hasParameter('cart') && Insider.systemRules.call('isOnCartPage')) {
            const oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
  
            Insider.utils.cart.updateCartCount();
            Insider.utils.cart.updateCartCookies();
              /* OPT-183561 START */
          salesLog.track('isApiInitedSrtr24551', {
            'oldproductlist': oldProductList.length,
            'product-list': Insider.systemRules.call('getPaidProducts').length
          });
          /* OPT-183561 END */
  
            documentTrigger();
            compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'),
                                              oldProductList);
          } else if (!Insider.fns.hasParameter('cart')) {
            if (Insider.utils.getDataFromIO('basket', 'line_items', []).length > 0 ||
                (!Insider.fns.hasParameter('login?forced') && !Insider.fns.hasParameter('checkout'))) {
              updateFromIO();
            }
          }
        }, 1000);
      }
    });
  }
  
  setTimeout(() => {
    if (Insider.systemRules.call('isOnCartPage')) {
      Insider.utils.cart.updateCartCount();
      Insider.utils.cart.updateCartCookies();
     
  
      documentTrigger();
  
      setTimeout(() => {
        const oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
         /* OPT-183561 START */
        salesLog.track('settimeoutcartpage', {
          'oldproductlist': oldProductList.length,
          'product-list': Insider.systemRules.call('getPaidProducts').length
        });
         /* OPT-183561 END */
        compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
      }, 500);
    } else if (!Insider.fns.hasParameter('cart') && !Insider.fns.hasParameter('login?forced') &&
               !Insider.fns.hasParameter('checkout') && !Insider.systemRules.call('isOnAfterPaymentPage')) {
      setTimeout(() => {
        updateFromIO();
      }, 1000);
    }
  }, 1000);
  
  if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.eventManager.once('visibilitychange.ins:refresh:after:payment', document, function () {
      if (document.visibilityState === 'hidden') {
        Insider.storage.set({
          name: 'ins-after-payment-refresh-control',
          value: true
        });
  
        setStorage(0, 0, [],'insonafterpaymentpage');
        salesLog.track("script-count", Insider.dom('script[src*="ins.js"]').length);
      } else {
        Insider.storage.remove('ins-after-payment-refresh-control');
      }
    });
  } else if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' &&
             (Insider.storage.localStorage.get('ins-after-payment-refresh-control') || false)) {
    Insider.storage.remove('ins-after-payment-refresh-control');
  }
  /* SRTR-24551 END */