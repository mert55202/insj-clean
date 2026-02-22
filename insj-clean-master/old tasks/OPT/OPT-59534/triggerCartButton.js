/* OPT-49458 Start */
var documentTrigger = function () {
    setTimeout(function () {
        Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
};
/* OPT-49458 End */

/* OPT-40475 START */
var resetTotalCartAmount = function () {
    Insider.storage.localStorage.set({
        name: 'total-cart-amount',
        value: 0,
        expires: 14
    });
};

var resetStorages = function () {
    Insider.storage.localStorage.set({
        name: 'ins-cart-product-list',
        value: {
            productList: [],
            totalQuantity: 0
        },
        expires: 14
    });

    /* OPT-49458 Start */
    Insider.storage.localStorage.set({
        name: 'paid-products',
        value: []
    });

    documentTrigger();
    /* OPT-49458 End */

    resetTotalCartAmount();
};

/* OPT-59534 START */
var dispatchEvent = function (productData, isAddedToCart) {
    Insider.eventManager.dispatch('cart:count:update', {
        product: productData,
        isAddedToCart: isAddedToCart
    });
};

function compareProductListAndEventTrigger(newProductList, oldList) {
    var checkProductAddedOrRemoved = function (_productList, _tempList, itemAdded) {
        if (!itemAdded) {
            var temp = _productList;

            _productList = _tempList;
            _tempList = temp;
        }

        var editedItem = (_productList.filter(function (productObject) {
            return JSON.stringify(_tempList).indexOf(productObject.id) === -1;
        }) || [])[0] || {};

        ((editedItem || {}).id || '') !== '' && dispatchEvent(editedItem, itemAdded);
    };

    if (oldList.length < newProductList.length) {
        checkProductAddedOrRemoved(newProductList, oldList, true);
    } else if (oldList.length > newProductList.length) {
        checkProductAddedOrRemoved(newProductList, oldList, false);
    } else {
        var differenceProduct = oldList.map(function (oldProduct) {
            var newProduct = newProductList.filter(function (_newProduct) {
                return _newProduct.id === oldProduct.id && _newProduct.quantity !== oldProduct.quantity;
            })[0] || {};

            if (newProduct.quantity > oldProduct.quantity) {
                var addedQuantity = newProduct.quantity - oldProduct.quantity;

                newProduct.quantity = addedQuantity;

                return {
                    isAddedToCart: true,
                    productData: newProduct
                };
            } else if (newProduct.quantity < oldProduct.quantity) {
                var deletedQuantity = oldProduct.quantity - newProduct.quantity;

                newProduct.quantity = deletedQuantity;

                return {
                    isAddedToCart: false,
                    productData: newProduct
                };
            }
        }).filter(Boolean)[0] || {};

        typeof differenceProduct.isAddedToCart !== 'undefined' && typeof differenceProduct.productData !== 'undefined' &&
            dispatchEvent(differenceProduct.productData, differenceProduct.isAddedToCart);
    }
}
/* OPT-59534 END */

if (Insider.systemRules.call('isOnCartPage')) {
    /* OPT-59534 START-END */
    Insider.eventManager.once('click.ins:remove:item:opt59534',
        '#removeProductAndAddToFavBtn, #removeProductFromCartBtn', function () {
            var productCode = (Insider.dom('.basePCode').val() || '').replace('-', '');

            Insider.storageAccessor.paidProducts().forEach(function (product) {
                if (product.id.indexOf(productCode) > -1) {
                    dispatchEvent(product, false);
                }
            });
        });
    /* OPT-59534 END */
}
/* OPT-40475 END */

/* OPT-59534 START */
if (!(Insider.__external.ajaxListenerInitedOpt59534 || false)) {
    Insider.__external.ajaxListenerInitedOpt59534 = true;

    Insider.__external.ajaxListener = function (callback) {
        'use strict';

        var oldOpen = XMLHttpRequest.prototype.open;

        XMLHttpRequest.prototype.open = function (method, url) {
            this.addEventListener('readystatechange', function () {
                if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob'
                    && this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                    callback(url, this.response, method);
                }
            });

            oldOpen.apply(this, arguments);
        };
    };

    Insider.__external.ajaxListener(function (url, response, method) {
        /* OPT-59534 END */
        if (url.indexOf('/cart/rollover/MiniCart') > -1 && method === 'GET') {
            var cartItemElement;
            var productInformation;
            var productPrice;
            var productQuantity;
            var totalQuantity = 0;
            var totalCartAmount = 0; /* OPT-59534 START-END */
            var oldProductList = Insider.storageAccessor.paidProducts(); /* OPT-59534 START-END */
            var productList = []; /* OPT-49458 */
            var products = Insider.dom('.itemCon ul li', '<div>' + response + '</div>').nodes;

            products.forEach(function (node) {
                cartItemElement = Insider.dom(node);

                productPrice = parseFloat(cartItemElement.find('.basket-desc .item-price').html()
                    .replace(/<.*>[\s\S]*<\/.*>/g, '').replace(/[^0-9,]/g, '').replace(',', '.')) || 0;
                productQuantity = parseInt(cartItemElement.find('.basket-desc .item-size span:first').text()
                    .split(':').pop()) || 1;

                totalQuantity += productQuantity;
                totalCartAmount += productPrice;/* OPT-59534 START-END */

                productInformation = {
                    id: cartItemElement.find('.GTMProductID').text() || '',
                    name: encodeURIComponent(cartItemElement.find('.basket-desc .item-name').text() || ''),
                    img: cartItemElement.find('.basket-image img').prop('src') || '',
                    url: cartItemElement.find('a').prop('href') || '',
                    originalPrice: parseFloat(cartItemElement.find('.basket-desc .item-price del').text()
                        .replace(/[^0-9,]/g, '').replace(',', '.')) || productPrice,
                    price: productPrice,
                    quantity: productQuantity,
                    time: Insider.dateHelper.now()
                };

                productList.push(productInformation); /* OPT-49458 */
            });

            resetStorages();

            Insider.storage.localStorage.set({
                name: 'total-cart-amount',
                value: totalCartAmount, /* OPT-59534 START-END */
                expires: 14
            });

            /* OPT-49458 Start */
            Insider.storage.localStorage.set({
                name: 'paid-products',
                value: productList
            });

            /* OPT-59534 START */
            Insider.storage.localStorage.set({
                name: 'ins-cart-product-list',
                value: {
                    productList: productList,
                    totalQuantity: totalQuantity
                },
                expires: 14
            });
            /* OPT-59534 END */

            documentTrigger();

            compareProductListAndEventTrigger(productList, oldProductList); /* OPT-59534 START-END */
        }
    });
}

/* OPT-49988 Start */
if (!Insider.fns.hasParameter('checkout/single')) {
    Insider.request.get({
        url: 'https://www.mavi.com/cart/rollover/MiniCart'
    });
}
/* OPT-49988 End */

/* OPT-48543 Start */
if (Insider.fns.hasParameter('checkout')) {
    var productInfo;
    var paidProducts = [];
    var cartProductList = ((Insider.storage.localStorage.get('ins-cart-product-list') || {}).productList) || [];

    cartProductList.forEach(function (current, productOnCart) {
        var currentProduct = cartProductList.reverse()[productOnCart];

        productInfo = {
            id: currentProduct.id,
            name: currentProduct.name, /* OPT-51400 */
            img: currentProduct.img,
            url: currentProduct.url,
            time: spApi.getTime(),
            price: currentProduct.price,
            originalPrice: currentProduct.originalPrice,
            quantity: currentProduct.quantity
        };

        paidProducts.push(productInfo);
    });

    Insider.storage.localStorage.set({
        name: 'paid-products',
        value: paidProducts,
        expires: 14
    });
}

if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    setTimeout(function () {
        Insider.storage.localStorage.remove('paid-products');
    }, 3000); /* OPT-34595 */
}
/* OPT-48543 End */