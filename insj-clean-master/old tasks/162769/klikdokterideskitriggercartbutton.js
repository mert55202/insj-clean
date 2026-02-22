/* SRTR-21622 START */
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

setTimeout(function () {
  if (!Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage')) {
    var productList = [];
    var totalQuantity = 0;
    var totalCartAmount = 0;

    Insider.utils.getDataFromIO('basket', 'line_items', []).map(function (insiderObject) {
      var productObject = insiderObject.product || {};
      var price = parseFloat((parseFloat(productObject.unit_sale_price) ||
                              parseFloat(productObject.unit_price) || 0).toFixed(2)) || 0;
      var originalPrice = parseFloat((parseFloat(productObject.unit_price) || 0).toFixed(2)) || price;
      var quantity = parseInt(insiderObject.quantity) || 1;
      var productName = document.createElement('div');

      productName.innerHTML = (productObject.name || '').trim().replace(/\s+/g, ' ');

      if (price > 0) {
        productList.push({
          id: (productObject.id || '').toString().trim(),
          name: encodeURIComponent(Insider.dom(productName).text().trim()),
          price: price,
          originalPrice: originalPrice < price ? price : originalPrice,
          img: (productObject.product_image_url || '').split('?')[0],
          url: (productObject.url || '').split('?')[0],
          cats: (productObject.taxonomy || []).filter(Boolean),
          quantity: quantity,
          time: Insider.dateHelper.now()
        });

        totalQuantity += quantity;
        totalCartAmount += price * quantity;
      }
    });

    setStorage(totalQuantity, totalCartAmount, productList);
  }
}, 3000);

if (Insider.systemRules.call('isOnCartPage')) {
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
/* SRTR-21622 END */