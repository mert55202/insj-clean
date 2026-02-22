const salesLog = {
    name: 'ins-sales-log-tracking',
    campId: 0,
    logType: 'c',
    expireTime: 33,
    track(id, data) {
        this.storageData = this.getLocalStorage();
        this.idIndex = this.storageData.findIndex((item) => item.id === id);

        if (this.idIndex > -1) {
            this.storageData[this.idIndex].data.push(data);
        } else {
            this.storageData.push({
                id,
                data: [data]
            });
        }

        Insider.storage.localStorage.set({
            name: this.name,
            value: this.storageData,
            expires: this.expireTime
        });
    },
    getLocalStorage() {
        return Insider.storage.localStorage.get(this.name) || [];
    }
};

function compareProductListAndEventTrigger(newList, oldList) {
	var dispatchEvent = function(data, bool) {
		if (!(Insider.systemRules.call('isOnCartPage') && Insider.utils.cart.getCartProductStorage().length === 0 && (Insider.__external.isCartRefreshSrtr18388 || false))) {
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
	var removedProducts = oldList.filter(function(oldProduct) {
		return newList.filter(function(newProductControl) {
			return oldProduct.id === newProductControl.id;
		}).length === 0;
	});
	if (Insider.utils.cart.getCartProductStorage().length > 0) {
		removedProducts.map(function(removedProduct) {
			dispatchEvent(removedProduct, false);
		});
	} else if (removedProducts.length > 0) {
		dispatchEvent(removedProducts[0], false);
	}
	newList.map(function(newProduct) {
		var isOldListContainsNewProduct = oldList.filter(function(oldProduct) {
			return oldProduct.id === newProduct.id;
		}).length > 0;
		if (isOldListContainsNewProduct) {
			var quantityUpdatedProduct = oldList.filter(function(oldProduct) {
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
	Insider.__external.documentTriggerSrtr18388();
	compareProductListAndEventTrigger(productList, oldProductList);
}

function updateFromReact(source) {
	var reactElement = Insider.dom('#cartItems-pop').nodes[0] || {};
	var reactSelector = Object.keys(reactElement).filter(function(props) {
		return props.indexOf('__reactFiber') !== -1;
	})[0] || '';
	var productList = [];
	var totalQuantity = 0;
	var totalCartAmount = 0;
	var cartItems = (((reactElement[reactSelector] || {}).return || {}).memoizedState || {}).cartData;
	if (Insider.fns.isArray(cartItems)) {
		cartItems.map(function(cartItem) {
			var quantity = parseInt(cartItem.quantity) || 1;
			var price = parseFloat((parseFloat(cartItem.price) || 0).toFixed(2)) || 0;
			var element = document.createElement('div');
			var baseUrl = window.location.origin + '/p/';
			var category = (((window.app || {}).categories || {})[cartItem.categoryId || 'insDefault'] || {}).name || '';
			var id = (cartItem.skuNumber || '').toString().trim();
			element.innerHTML = (cartItem.skuName || '').toString().trim();
			var name = Insider.dom(element).text().trim();
			if (category !== '') {
				baseUrl = baseUrl + category.replace(/[' ']/g, '-') + '/' + name.replace(/[' ']/g, '-') + '/' + id;
			}
			if (price > 0) {
				productList.push({
					id: id,
					name: encodeURIComponent(name),
					price: price,
					originalPrice: parseFloat((parseFloat(cartItem.originalPrice) || 0).toFixed(2)) || price,
					img: (cartItem.imageUrl || '').replace('__100x100', '').split('?')[0],
					url: encodeURI(baseUrl),
					cats: [category.toString().trim()].filter(Boolean),
					/* SRTR-22566 */ quantity: quantity,
					time: Insider.dateHelper.now()
				});
				totalCartAmount += price * quantity;
				totalQuantity += quantity;
			}
		});
		productList = Insider.__external.mergeDuplicateProductsSrtr18388(productList);
		Insider.dom('#cartItems-count').text(cartItems.length);

        if (source !== 'settimeout-2000') {
            salesLog.track(source, {
                path: window.location.pathname,
                totalQuantity: totalQuantity,
                totalAmount:  parseFloat(totalCartAmount.toFixed(2)) || 0,
                productList: (productList || []).length,
                cartItems: (cartItems || []).length
            });
        }

		setStorage(totalQuantity, parseFloat(totalCartAmount.toFixed(2)) || 0, productList);
	}
}
if (!(Insider.__external.isFetchListenerInitedSrtr18388 || false)) {
	Insider.__external.isFetchListenerInitedSrtr18388 = true;
	Insider.systemRules.call('getPaidProducts');
	Insider.__external.fetchListenerSrtr18388(function(url) {
		if (((url.indexOf('/order-service/cart-products') !== -1 || url.indexOf('/order-service/cart-price') !== -1 || url.indexOf('/order-service/carts/bulk-update') !== -1) && (Insider.systemRules.call('isOnCartPage')) || ((Insider.fns.hasParameter('order') && Insider.dom('.ckeckout-product-list .item-desc-deails').exists()) && url.indexOf('buyer-intraction') !== -1))) {
			setTimeout(function() {
				var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
				Insider.utils.cart.updateCartCount();
				Insider.utils.cart.updateCartCookies();
				Insider.__external.documentTriggerSrtr18388();

                salesLog.track('fetchListener-if', {
                    path: window.location.pathname,
                    getPaidProductsLength: (Insider.systemRules.call('getPaidProducts') || []).length,
                    oldProductListLength: oldProductList.length
                });

				compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
			}, 1000);
		} else if ((url.indexOf('order-service/cart-products') !== -1 || url.indexOf('order-service/merge-carts') !== -1 || url.indexOf('/order-service/user-cartdetails') !== -1) && url.indexOf('insTrigger=true') === -1 && Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' && window.location.pathname !== '/ct' && !(Insider.fns.hasParameter('order') && Insider.dom('.ckeckout-product-list .item-desc-deails').exists()) && !(Insider.__external.isDirectCheckoutSrtr18388 || false) && !Insider.systemRules.call('isOnCartPage')) {
			/* SRTR-22566 START */
			setTimeout(function() {
				updateFromReact('fetchListener-else-if');
			}, 2000); /* SRTR-22566 END */
		} else if (url.indexOf('/order-service/carts') !== -1 && url.indexOf('insTrigger=true') !== -1 && (((window.app || {}).userAuth || {}).useremail || '') !== '') {
			if (Insider.systemRules.call('isOnCartPage') || window.location.pathname.indexOf('/ck/') === 0) {
				window.location.reload();
			} else {
				var reactElement = Insider.dom('#cartItems-pop').nodes[0] || {};
				var reactSelector = Object.keys(reactElement).filter(function(props) {
					return props.indexOf('__reactFiber') !== -1;
				})[0] || '';
				if (typeof(((reactElement[reactSelector] || {}).return || {}).stateNode || {}).syncUserCart === 'function') {
					reactElement[reactSelector].return.stateNode.syncUserCart();
				}
			}
		}
	});
}
if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' && window.location.pathname !== '/ct' && !(Insider.fns.hasParameter('order') && Insider.dom('.ckeckout-product-list .item-desc-deails').exists()) && !(Insider.__external.isDirectCheckoutSrtr18388 || false) && !Insider.systemRules.call('isOnCartPage')) {
	setTimeout(function() {
		updateFromReact('settimeout-2000');
	}, 2000);
}
var eventName = Insider.browser.isMobile() ? 'touchstart' : 'mousedown';
Insider.eventManager.off(eventName, '#cartItems-checkout-now').on(eventName, '#cartItems-checkout-now', function() {
	Insider.__external.isDirectCheckoutSrtr18388 = true;
});
if (Insider.fns.hasParameter('/ck/') && (Insider.__external.isDirectCheckoutSrtr18388 || false)) {
	Insider.__external.isDirectCheckoutSrtr18388 = false;
}
if ((Insider.fns.hasParameter('order') && Insider.dom('.ckeckout-product-list .item-desc-deails').exists())) {
	setTimeout(function() {
		var oldList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
		Insider.utils.cart.updateCartCount();
		Insider.utils.cart.updateCartCookies();
		Insider.__external.documentTriggerSrtr18388();

        salesLog.track('ckeckout-product-list', {
            path: window.location.pathname,
            getPaidProductsLength: (Insider.systemRules.call('getPaidProducts') || []).length,
            oldProductListLength: oldList.length
        });

		compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldList);
	}, 1000);
}
Insider.__external.lastCategorySrtr18388 = Insider.dom('#product-list-container').text(); /* SRTR-22566 START */
Insider.fns.onElementLoaded('#product-list-container', function() {
	var observer = new MutationObserver(function() {
		/* SRTR-22566 END */
		if (Insider.dom('#product-list-container').text() !== Insider.__external.lastCategorySrtr18388) {
			Insider.__external.lastCategorySrtr18388 = Insider.dom('#product-list-container').text();
			Insider.dom('#product-list-container').removeAttr('ins-init-condition');
			Insider.dom('.breadcrumb-item:not(:first):first').removeAttr('ins-init-condition');
			Insider.dom('#product-list-container .top-section-pl-title').removeAttr('ins-init-condition');
			Insider.dom('#product-list-container div[class*=lising-header-carousel]:first').removeAttr('ins-init-condition');
		}
	}); /* SRTR-22566 START */
	var targetNode = document.querySelector('#product-list-container');
	var config = {
		childList: true,
		subtree: true
	};
	observer.observe(targetNode, config);
}).listen(); /* SRTR-22566 END */
if (Insider.systemRules.call('isOnCartPage')) {
	Insider.__external.isCartRefreshSrtr18388 = true;
	Insider.utils.cart.updateCartCount();
	Insider.utils.cart.updateCartCookies();
	Insider.__external.documentTriggerSrtr18388();
	setTimeout(function() {
		var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];

        salesLog.track('cart-page', {
            path: window.location.pathname,
            getPaidProductsLength: (Insider.systemRules.call('getPaidProducts') || []).length,
            oldProductListLength: oldProductList.length
        });
        
		compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
		Insider.__external.isCartRefreshSrtr18388 = false;
	}, 500);
}
if (Insider.systemRules.call('isOnAfterPaymentPage')) {
	Insider.eventManager.once('visibilitychange.ins:refresh:after:payment', document, function() {
		if (document.visibilityState === 'hidden') {
			Insider.storage.set({
				name: 'ins-after-payment-refresh-control',
				value: true
			});
			setStorage(0, 0, []); /* SRTR-22566 */
		} else {
			Insider.storage.remove('ins-after-payment-refresh-control');
		}
	});
} else if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' && (Insider.storage.localStorage.get('ins-after-payment-refresh-control') || false)) {
	Insider.storage.remove('ins-after-payment-refresh-control');
}