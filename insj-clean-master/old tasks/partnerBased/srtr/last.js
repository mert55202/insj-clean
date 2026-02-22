const salesLog = {
	name: 'ins-sales-log-tracking',
	expireTime: 33,
	track(id, data) {
		this.storageData = this.getLocalStorage();
		this.lastLog = (this.storageData[this.storageData.length - 1] || {});
		this.lastData = (this.lastLog.data || [])[0] || '{}';
		this.log = {
			id,
			path: window.location.pathname,
			cartAmount: Insider.storageAccessor.totalCartAmount() || 0,
			productCount: (Insider.storageAccessor.paidProducts() || []).length || 0,
			data: [data]
		};
		if (Insider.fns.stringify(this.lastData) === Insider.fns.stringify(data) && this.lastLog.id === id) {
			this.log.logCount = this.lastLog.logCount + 1 || 2;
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
	}
};

function documentTrigger() {
	setTimeout(function() {
		Insider.eventManager.dispatch('cart:amount:update');
	}, 250);
}

function compareProductListAndEventTrigger(newList, oldList) {
	var dispatchEvent = function(data, bool) {
		/* SRTR-21883 START */
		Insider.eventManager.dispatch('cart:count:update', {
			product: data,
			isAddedToCart: bool
		}); /* SRTR-21883 END */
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
	documentTrigger();
	compareProductListAndEventTrigger(productList, oldProductList);
} /* SRTR-21883 START */
function checkAndReinitOnCart(count) {
	setTimeout(function() {
		if (Insider.dom('.container > div:first > div > div > div:has(img[alt=trash])').exists()) {
			Insider.__external.isOnCartPageSrtr21883 = true;
			Insider.eventManager.dispatch('init-manager:re-initialize');
		} else if (count > 0) {
			checkAndReinitOnCart(count - 1);
		} else {
			Insider.__external.isOnCartPageSrtr21883 = true;
			Insider.eventManager.dispatch('init-manager:re-initialize');
		}
	}, 500);
}

function checkAndReinitOnProduct(count) {
	setTimeout(function() {
		var reactElement = Insider.dom('#__next > div > div:last .container > div').nodes[0] || {};
		var reactSelector = (Object.keys(reactElement) || []).filter(function(props) {
			return props.indexOf('__reactFiber') !== -1;
		})[0] || '';
		Insider.__external.reactProductSrtr21883 = (((reactElement[reactSelector] || {}).return || {}).pendingProps || {}).data || {};
		var slug = Insider.__external.reactProductSrtr21883.slug || '';
		if (window.location.pathname.indexOf(slug) !== -1 && slug !== '') {
			Insider.__external.isOnProductPageSrtr21883 = true;
			Insider.eventManager.dispatch('init-manager:re-initialize');
		} else if (count > 0) {
			checkAndReinitOnProduct(count - 1);
		} else {
			Insider.eventManager.dispatch('init-manager:re-initialize');
		}
	}, 500);
} /* SRTR-21883 END */
if (!(Insider.__external.ajaxListenerSrtr19768 || false)) {
	Insider.__external.ajaxListenerSrtr19768 = function(callback) {
		'use strict';
		var oldOpen = XMLHttpRequest.prototype.open;
		XMLHttpRequest.prototype.open = function(method, url) {
			this.addEventListener('readystatechange', function() {
				if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob' && this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
					callback(url, method, this.response);
				}
			});
			oldOpen.apply(this, arguments);
		};
	};
	Insider.__external.ajaxListenerSrtr19768(function(url, method, response) {
		/* SRTR-21883 START */
		if (url.indexOf('/api/v1/cart') !== -1 && Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage')) {
			setTimeout(function() {
				if (Insider.systemRules.call('isOnCartPage')) {
					var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
					Insider.utils.cart.updateCartCount();
					Insider.utils.cart.updateCartCookies();
					salesLog.track('ajax-listener', oldProductList.length);
					documentTrigger();
					compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
				}
			}, 1000);
		} else if (url.indexOf('/api/v1/cart') !== -1 && !Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage')) {
			var productList = [];
			var totalQuantity = 0;
			var totalAmount = 0;
			var tempPrice = [];
			var responseJson = (JSON.parse(response || '{}') || {}).data || {};
			var alternativeTotal = parseFloat((parseFloat(responseJson.total) || 0).toFixed(2)) || 0;
			var cartItems = responseJson.cart_items;
			if (Insider.fns.isArray(cartItems)) {
				cartItems.map(function(productInfo, key) {
					var price = parseFloat((parseFloat(productInfo.sale_price) || parseFloat(productInfo.price) || 0).toFixed(2)) || 0;
					tempPrice.push(price);
					var name = document.createElement('div');
					var quantity = parseInt(productInfo.quantity);
					name.innerHTML = (productInfo.name || '').toString().replace(/\s+/g, ' ').trim();
					if (price > 0) {
						productList.push({
							id: (productInfo.id || '').toString().trim(),
							name: encodeURIComponent(Insider.dom(name).text().trim()),
							price: price,
							originalPrice: parseFloat((parseFloat(productInfo.price) || 0).toFixed(2)) || price,
							img: ((productInfo.image || {}).url || '').split('?')[0],
							url: 'https://www.avoskinbeauty.com/product/' + (productInfo.slug || '').split('?')[0],
							cats: (((Insider.utils.getDataFromIO('basket', 'line_items', [])[key] || {}).product || {}).taxonomy || []).filter(Boolean),
							quantity: quantity,
							time: Insider.dateHelper.now()
						});
						totalQuantity += quantity;
						totalAmount += price * quantity;
					}
				});
				salesLog.track('set-storage', {
					totalQuantity: totalQuantity,
					totalAmount: totalAmount,
					alternativeTotal: alternativeTotal,
					productList: productList.length,
					cartItemsLength: ((responseJson || {}).cart_items || []).length,
					tempPrice: tempPrice
				});
				setStorage(totalQuantity, alternativeTotal || totalAmount, productList);
			}
		} else if (url.indexOf('search?query=') !== -1) {
			setTimeout(function() {
				Insider.__external.searchKeywordSrtr21883 = Insider.fns.getParameterFromUrl(url, 'query');
				Insider.eventManager.dispatch('init-manager:re-initialize');
			}, 100);
		} else if (url.indexOf('/v1/auth/logout') !== -1) {
			Insider.__external.loginStateSrtr21883 = false;
			Insider.storage.localStorage.set({
				name: 'ins-login-control',
				value: false
			});
		} else if (url.indexOf('/v1/auth/login') !== -1) {
			Insider.__external.loginStateSrtr21883 = true;
			Insider.storage.localStorage.set({
				name: 'ins-login-control',
				value: true
			});
		} /* SRTR-21883 END */
	});
} /* SRTR-21883 START */
if (Insider.fns.hasParameter('cart') && !(Insider.__external.isOnCartPageSrtr21883 || false)) {
	checkAndReinitOnCart(10);
}
if (Insider.fns.hasParameter('/product/') && !(Insider.__external.isApiInitedOnProductSrtr21883 || false)) {
	Insider.__external.isApiInitedOnProductSrtr21883 = true;
	checkAndReinitOnProduct(10);
}
if (!Insider.fns.hasParameter('/product/')) {
	delete Insider.__external.isOnProductPageSrtr21883;
	Insider.__external.isApiInitedOnProductSrtr21883 = true;
}
setTimeout(function() {
	if (Insider.utils.getDataFromIO('user', 'email') !== '' && Insider.__external.loginStateSrtr21883 !== false) {
		Insider.storage.localStorage.set({
			name: 'ins-login-control',
			value: true
		});
	}
}, 500); /* SRTR-21883 END */
if (Insider.systemRules.call('isOnCartPage')) {
	Insider.utils.cart.updateCartCount();
	Insider.utils.cart.updateCartCookies();
	documentTrigger();
	setTimeout(function() {
		var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
		salesLog.track('is-on-cart-page', oldProductList.length);
		compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
	}, 500);
} else {
	delete Insider.__external.isOnCartPageSrtr21883;
}
if (Insider.systemRules.call('isOnAfterPaymentPage')) {
	Insider.eventManager.once('visibilitychange.ins:refresh:after:payment', document, function() {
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
} else if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' && (Insider.storage.localStorage.get('ins-after-payment-refresh-control') || false)) {
	Insider.storage.remove('ins-after-payment-refresh-control');
}