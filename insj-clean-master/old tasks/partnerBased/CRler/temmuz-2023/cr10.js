function documentTrigger() {
    setTimeout(function () {
      Insider.eventManager.dispatch('wishlist:amount:update');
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
      if (!(Insider.systemRules.call('isOnWishlistPage') &&
            ((Insider.storageAccessor.wishlistProductList() || {})
             .productList || []).length === 0 &&
            (Insider.__external.isWishlistRefreshSrtr19869 || false))) {
        Insider.eventManager.dispatch('wishlist:count:update', {
          product: data,
          isAddedToCart: bool,
          operation: bool ? 'added' : 'removed'
        });
      }
  
      Insider.storage.localStorage.set({
        name: 'ins-temp-wishlist-product-list',
        value: (Insider.storageAccessor.wishlistProductList() || {}).productList || []
      });
    };
  
    var removedProducts = oldList.filter(function (oldProduct) {
      return newList.filter(function (newProductControl) {
        return oldProduct.id === newProductControl.id;
      }).length === 0;
    });
  
    if (((Insider.storageAccessor.wishlistProductList() || {}).productList || []).length > 0) {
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
  
  function updateFromWishlistPage() {
    Insider.request.get({
        url: Insider.systemRules.call('isUserLoggedIn') ? '/wishlist&ignoreLastVisited=true' :
            '/guestwishlist&ignoreLastVisited=true', /* OPT-129244 */
      success: function (response) {
        var oldProductList = Insider.storage.localStorage.get('ins-temp-wishlist-product-list') || [];
        var wishlistProducts = [];
        var totalAmount = 0;
        var totalQuantity = 0;
        var wishlistResponse = document.createElement('div');
  
        wishlistResponse.innerHTML = response.body;
  
        Insider.dom('.js-wishlist-item', wishlistResponse).accessNodes(function (productRow) {
          var originalPrice = parsePrice(Insider.dom('.b-product_data-price_standard:first',
                                                     productRow).text()) || parsePrice(Insider.dom('.b-pricing-standard:first',
                                                                                                   productRow).text());
          var price = parsePrice(Insider.dom('.b-product_data-price_sales:first', productRow).text()) ||
              parsePrice(Insider.dom('.b-pricing-sales:first', productRow).text().trim()) ||
              originalPrice;
          var productName = Insider.dom('a.b-product_tile-name_link:first', productRow);
          var productUrl = (productName.prop('href') || '').split('?')[0];
          var id = productUrl.split('.html')[0].split('-').slice(-1)[0];
  
          if (price > 0) {
            wishlistProducts.push({
              id: Insider.dom('select.js-select_field option:not(:first):selected', productRow)
              .exists() ? id.slice(0, -3) : id,
              name: productName.text().trim(),
              price: price,
              originalPrice: originalPrice || price,
              unit_sale_price: price,
              unit_price: originalPrice || price,
              img: (Insider.dom('a.b-product_tile-image_link source:last', productRow)
                    .attr('data-srcset') || '').split('?')[0],
              url: productUrl,
              quantity: 1,
              time: Insider.dateHelper.now()
            });
  
            totalAmount += 1 * price;
            totalQuantity += 1;
          }
        });
  
        wishlistProducts = mergeDuplicateProducts(wishlistProducts);
  
        Insider.utils.wishlist.storeProductStorage({
          totalQuantity: totalQuantity,
          productList: wishlistProducts
        });
  
        Insider.storage.localStorage.set({
          name: 'ins-wishlist-products',
          value: wishlistProducts
        });
  
        Insider.storage.localStorage.set({
          name: 'ins-total-wishlist-amount',
          value: parseFloat(totalAmount.toFixed(2)) || 0
        });
  
        documentTrigger();
        compareProductListAndEventTrigger(wishlistProducts, oldProductList);
      }
    });
  }
  
  function updateWishlist() {
    Insider.utils.wishlist.updateCount();
    Insider.utils.wishlist.updateStorage();
  
    documentTrigger();
  
    setTimeout(function () {
      var oldProductList = Insider.storage.localStorage.get('ins-temp-wishlist-product-list') || [];
  
      compareProductListAndEventTrigger(Insider.systemRules.call('getWishlistProducts'), oldProductList);
    }, 500);
  }
  
  function dataLayerListener(callback) {
    if (Insider.fns.isArray(window.dataLayer)) {
      var originalDataLayerPush = window.dataLayer.push;
  
      window.dataLayer.push = function () {
        callback(arguments[0]);
  
        originalDataLayerPush.apply(this, arguments);
      };
    }
  }
  
  if (!(Insider.__external.ajaxListenerSrtr19869 || false)) {
    Insider.__external.ajaxListenerSrtr19869 = function (callback) {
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
  
    Insider.__external.ajaxListenerSrtr19869(function (url) {
      if (url.indexOf('GuestWishlist-UpdateItem') !== -1 && Insider.systemRules.call('isOnWishlistPage')) {
        setTimeout(function () {
          updateWishlist();
        }, 1000);
      } else if (url.indexOf('on/demandware.store') !== -1 && (url.indexOf('Wishlist-Add') !== -1 ||
                                                               url.indexOf('Page-Show?cid=tile-wishlist-unauthenticated-confirmation') !== -1) &&
                 !Insider.systemRules.call('isOnWishlistPage')) {
        updateFromWishlistPage();
      }
    });
  
    dataLayerListener(function (newData) {
      if (newData.event === 'gtm.click' && (newData['gtm.elementClasses'] || '').replace(/\s/g, '')
          .indexOf('js-product-delete-from-wishlist') !== -1 &&
          Insider.systemRules.call('isOnWishlistPage')) {
        setTimeout(function () {
          updateWishlist();
        }, 1000);
      } else if (newData.event === 'gtm.linkClick' && (newData['gtm.elementClasses'] || '')
                 .replace(/\s/g, '').indexOf('js-product-tile_wishlist_btnm-checked') !== -1) {
        setTimeout(function () {
          updateFromWishlistPage();
        }, 1000);
      }
    });
  }
  
  if (Insider.systemRules.call('isOnWishlistPage')) {
    Insider.__external.isWishlistRefreshSrtr19869 = true;
  
    updateWishlist();
  
    setTimeout(function () {
      Insider.__external.isWishlistRefreshSrtr19869 = false;
    }, 1000);
  } else {
    updateFromWishlistPage();
  }