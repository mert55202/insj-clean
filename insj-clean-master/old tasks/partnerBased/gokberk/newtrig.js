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

/* SRTR-21156 START */
function documentTrigger() {
	setTimeout(function() {
		Insider.eventManager.dispatch('cart:amount:update');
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

function compareProductListAndEventTrigger(newList, oldList) {
	var dispatchEvent = function(data, bool) {
		if (!(Insider.systemRules.call('isOnCartPage') && Insider.utils.cart.getCartProductStorage().length === 0 && (Insider.__external.isCartRefreshSrtr21156 || false))) {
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
	documentTrigger();
	compareProductListAndEventTrigger(productList, oldProductList);
}

function setProductStorage(product) {
	var insCartProductList = Insider.storageAccessor.cartProductList();
	var totalAmount = Insider.storageAccessor.totalCartAmount();
	var productList = insCartProductList.productList || [];
	var totalQuantity = insCartProductList.totalQuantity || 0;
	var duplicates = {};
	productList.push(product);
	totalAmount += product.price * product.quantity;
	totalQuantity += product.quantity;
	var newProductList = productList.map(function(productObject) {
		if (duplicates[productObject.id]) {
			duplicates[productObject.id] += productObject.quantity;
		} else {
			duplicates[productObject.id] = productObject.quantity;
			return productObject;
		}
	}).filter(Boolean).map(function(singleProduct) {
		singleProduct.quantity = (duplicates[singleProduct.id] || singleProduct.quantity);
		return singleProduct;
	});
    salesLog.track('set-storage', {
        totalQuantity: totalQuantity,
        totalAmount: totalAmount,
        productList: productList.length
    });

	setStorage(totalQuantity, totalAmount, newProductList);
}

function checkAndUpdateOnCheckout(count) {
	setTimeout(function() {
		if (((window.dataLayer || []).filter(function(data) {
				return Insider.fns.isArray(((data.ecommerce || '').checkout || {}).products);
			})).length > 0 || Insider.dom('.cart_empty:visible').exists()) {
			setTimeout(function() {
				var newProducts = [];
				(((((window.dataLayer || []).filter(function(data) {
					return Insider.fns.isArray(((data.ecommerce || '').checkout || {}).products);
				}).filter(function(items) {
					return (((items.ecommerce || {}).checkout || {}).products || []).length > 0;
				}).slice(-1)[0] || {}).ecommerce || {}).checkout || {}).products || []).map(function(cartItem) {
					var productId = (cartItem.id || '').toString().trim();
					newProducts.indexOf(productId) === -1 && newProducts.push(productId);
				});
				if (newProducts.length > 0 || Insider.dom('.cart_empty:visible').exists()) {
					var totalQuantity = 0;
					var paidList = Insider.utils.cart.getCartProductStorage().filter(function(product) {
						return newProducts.filter(function(productId) {
							if (productId.indexOf(product.id) !== -1) {
								totalQuantity += product.quantity;
							}
							return productId.indexOf(product.id) !== -1;
						}).length > 0;
					});
					var totalAmount = paidList.reduce(function(sum, product) {
						return parseFloat((product.price * product.quantity + sum).toFixed(2));
					}, 0);

                    salesLog.track('checkAndUpdateOnCheckout', {
                        totalQuantity: totalQuantity,
                        totalAmount: totalAmount,
                        paidList: paidList.length || 0
                    });

					(paidList.length > 0 || Insider.dom('.cart_empty:visible').exists()) && setStorage(totalQuantity, totalAmount, paidList);
				}
			}, 1000);
		} else if (count > 0) {
			count = count - 1;
			checkAndUpdateOnCheckout(count);
		}
	}, 500);
}

function setObserver(target, config, callback) {
	var observer = new MutationObserver(function(mutations, observerObject) {
		setTimeout(function() {
			typeof callback === 'function' && callback(mutations, observerObject);
		}, 100);
	});
	Insider.dom(target).length > 0 && observer.observe(target, config);
}
if (!(Insider.__external.ajaxListenerSrtr21156 || false)) {
	Insider.__external.ajaxListenerSrtr21156 = function(callback) {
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
	Insider.__external.ajaxListenerSrtr21156(function(url) {
		if (url.indexOf('/ShopCartDisplayView') !== -1 && Insider.systemRules.call('isOnCartPage')) {
			setTimeout(function() {
				var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];
				Insider.utils.cart.updateCartCount();
				Insider.utils.cart.updateCartCookies();
                salesLog.track('ajax-listener', oldProductList.length);
				documentTrigger();
				compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
			}, 1000);
		} else if ((url.indexOf('AjaxRESTOrderItemAdd') !== -1 && url.indexOf('insTrigger=true') === -1) && !Insider.systemRules.call('isOnCartPage')) {
			Insider.__external.productAddedSrtr21156 = true;
		}
	});
}
Insider.fns.onElementLoaded('[aria-describedby=MiniShopCartProductAdded]', function() {
	var element = Insider.dom('[aria-describedby=MiniShopCartProductAdded]').nodes[0];
	setObserver(element, {
		subtree: true,
		childList: true,
		attributes: true
	}, function() {
		if (Insider.__external.productAddedSrtr21156 === true) {
			delete Insider.__external.productAddedSrtr21156;
			setTimeout(function() {
				var price = parsePrice(Insider.dom('.product_price:first', element).text());
				var urlElement = Insider.dom('[id*=MiniShopCartAddedProdName]');
				var productImg = (Insider.dom('img[id*=MiniShopCartAddedProdImgSrc]', element).prop('src') || '').split('?')[0];
				var productId = productImg.split('-')[0].split('/').slice(-1)[0];
				var currentProduct = Insider.systemRules.call('getCurrentProduct');
				price > 0 && setProductStorage({
					id: productId,
					name: encodeURIComponent(urlElement.text().trim()),
					price: price,
					originalPrice: productId === currentProduct.id ? currentProduct.originalPrice : price,
					img: productImg,
					url: (urlElement.prop('href') || '').split('?')[0],
					cats: productId === currentProduct.id ? currentProduct.cats : ['Inicio'],
					quantity: parsePrice(Insider.dom('[id*=MiniShopCartAddedProdQty]:first', element).text()) || 1,
					time: Insider.dateHelper.now()
				});
			}, 1000);
		}
	});
}).listen();
if (Insider.fns.hasParameter('OrderShippingBillingView')) {
	checkAndUpdateOnCheckout(20);
}
if (Insider.systemRules.call('isOnCartPage')) {
	Insider.__external.isCartRefreshSrtr21156 = true;
	Insider.utils.cart.updateCartCount();
	Insider.utils.cart.updateCartCookies();
	documentTrigger();
	setTimeout(function() {
		var oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];

        salesLog.track('isOnCartPage', oldProductList.length);
		compareProductListAndEventTrigger(Insider.systemRules.call('getPaidProducts'), oldProductList);
		setTimeout(function() {
			delete Insider.__external.isCartRefreshSrtr21156;
		}, 500);
	}, 500);
}
if (Insider.systemRules.call('isUserLoggedIn') !== Insider.storage.localStorage.get('ins-last-logged-in-status')) {
	if (!Insider.systemRules.call('isUserLoggedIn') && !Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage') && Insider.storage.localStorage.get('ins-last-logged-in-status') !== null) {
		setTimeout(function() {
			setStorage(0, 0, []);
		}, 250);
	}
	Insider.storage.localStorage.set({
		name: 'ins-last-logged-in-status',
		value: Insider.systemRules.call('isUserLoggedIn')
	});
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
} /* SRTR-21156 END */