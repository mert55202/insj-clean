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
      salesLog.track('compare-list', {
        'newlist': newList.length,
        'oldList': oldList.length
    });
    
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
    
    if (Insider.systemRules.call('isOnCartPage')) {
      setTimeout(function () {
        var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
        salesLog.track('cart-page', {
          'product-list': oldProductList.length
      });
    
        Insider.utils.cart.updateCartCount();
        Insider.utils.cart.updateCartCookies();
    
        documentTrigger();
    
        compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
      }, 3000);
    }