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
  
      Insider.utils.cart.updateCartCount();
      Insider.utils.cart.updateCartCookies();
  
      documentTrigger();
  
      compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
    }, 2000);
  }