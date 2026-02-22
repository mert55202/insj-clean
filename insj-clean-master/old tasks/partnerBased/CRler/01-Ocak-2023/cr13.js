/* SRTR-22720 START */
const documentTrigger = () => {
    setTimeout(() => {
        Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
};

const compareProductListAndEventTrigger = (newList, oldList) => {
    const dispatchEvent = (data, bool) => {
        if (!(Insider.systemRules.call('isOnCartPage') &&
            Insider.utils.cart.getCartProductStorage().length === 0 &&
            (Insider.__external.isCartRefreshSrtr22720 || false))) {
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

    const removedProducts = oldList.filter((oldProduct) => newList.filter((newProductControl) => oldProduct.id === newProductControl.id).length === 0);

    if (Insider.utils.cart.getCartProductStorage().length > 0) {
        removedProducts.map((removedProduct) => {
            dispatchEvent(removedProduct, false);
        });
    } else if (removedProducts.length > 0) {
        dispatchEvent(removedProducts[0], false);
    }

    newList.map((newProduct) => {
        const isOldListContainsNewProduct = oldList.filter((oldProduct) => oldProduct.id === newProduct.id).length > 0;

        if (isOldListContainsNewProduct) {
            const quantityUpdatedProduct = oldList.filter((oldProduct) => oldProduct.id === newProduct.id && oldProduct.quantity !== newProduct.quantity)[0] || {};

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

/* SRTR-23023 START */
const mergeVariants = (productList) => {
    const duplicates = {};

    return productList.map((productObject) => {
        if (duplicates[productObject.id]) {
            duplicates[productObject.id].quantity += productObject.quantity;
            duplicates[productObject.id].price += parseFloat((productObject.price *
                                                          productObject.quantity).toFixed(2)) || 0;
        } else {
            duplicates[productObject.id] = {
                quantity: productObject.quantity,
                price: parseFloat((productObject.price * productObject.quantity).toFixed(2)) || 0,
            };

            return productObject;
        }
    }).filter(Boolean).map((product) => {
        product.quantity = 1;
        product.price = (duplicates[product.id].price || parseFloat((product.price *
                                                                   product.quantity).toFixed(2)) || 0);
        product.originalPrice = product.price;

        return product;
    });
};
/* SRTR-23023 END */

const setStorage = (totalQuantity, totalAmount, productList) => {
    const oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];

    productList = mergeVariants(productList); /* SRTR-23023 */

    Insider.utils.cart.storeCartProductStorage({
        totalQuantity,
        productList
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

const updateFromMageStorage = () => {
    setTimeout(() => {
        const productList = [];
        let totalQuantity = 0;
        let totalAmount = 0;
        const alternativeTotal = parseFloat((Insider.utils.opt.parsePrice(Insider.dom('.grand.totals .price:' +
                                                                                    'first').text(), '.') - Insider.utils.opt.parsePrice(Insider.dom('.totals.shipping .price:first')
            .text(), '.') - Insider.utils.opt.parsePrice(Insider.dom('.totals.ExtraShipping: td:last')
            .text(), '.')).toFixed(2)) || 0;
        const mageStorage = JSON.parse(Insider.storage.localStorage.get('mage-cache-storage') || '{}') || {};

        if (typeof mageStorage.cart !== 'undefined') {
            ((mageStorage.cart || {}).items || []).map((item, key) => {
                const quantity = parseInt(item.qty) || 1;
                const price = Insider.utils.opt.parsePrice((item.product_price || '').split('<span')
                    .slice(-1)[0], '.');
                const id = (item.product_id || '').toString().trim();
                const element = document.createElement('div');
                const image = ((item.product_image || {}).src || '').split('?')[0]; /* SRTR-23023 */

                element.innerHTML = (item.product_name || '').toString().replace(/\s+/g, ' ').trim();

                if (price > 0) {
                    productList.push({
                        id: (item.product_type || '').toString().trim() !== 'giftcard' ? id : `${ id }_${ price }`,
                        name: encodeURIComponent(Insider.dom(element).text().trim()),
                        price,
                        originalPrice: price,
                        /* SRTR-23023 START */
                        img: image.split('cache/')[0] + image.split('cache/').slice(-1)[0].split('/').slice(1)
                            .join('/'),
                        /* SRTR-23023 END */
                        url: (item.product_url || '').split('?')[0],
                        cats: (((Insider.utils.getDataFromIO('basket', 'line_items', [])[key] || {})
                            .product || {}).taxonomy || []).filter(Boolean),
                        quantity,
                        time: Insider.dateHelper.now()
                    });

                    totalQuantity += quantity;
                    totalAmount += price * quantity;
                }
            });

            setStorage(totalQuantity, (alternativeTotal || totalAmount), productList);
        }
    }, 1000);
};

if (!(Insider.__external.isApiInitedSrtr22720 || false)) {
    Insider.__external.isApiInitedSrtr22720 = true;

    Insider.utils.opt.ajaxListener((url) => {
        if (url.indexOf('/customer/section/load') !== -1 && !Insider.systemRules.call('isOnCartPage') &&
          !Insider.systemRules.call('isOnAfterPaymentPage') && !Insider.fns.hasParameter('checkout') &&
          !Insider.fns.hasParameter('gateway')) {
            updateFromMageStorage();
        }
    });
}

const reinit = () => {
    Insider.__external.isOnProductPageSrtr22720 = true;
    Insider.eventManager.dispatch('init-manager:re-initialize');
};

if (Insider.dom('body.catalog-product-view').exists()) {
    Insider.__external.isOnProductPageSrtr22720 = Insider.systemRules.call('isOnProductPage');

    let count = 0;
    const reinitFunction = () => {
        setTimeout(() => {
            if (Insider.dom('.product-info-main .price-final_price [id*=product-price-] .price:visible')
                .exists()) {
                reinit();
            } else if (count < 3) {
                count += 1;
                reinitFunction();
            } else {
                reinit();
            }
        }, 1000);
    };

    !(Insider.__external.isOnProductPageSrtr22720 || false) && reinitFunction();
}

setTimeout(() => {
    if (!Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage') &&
        !Insider.fns.hasParameter('gateway') && !Insider.fns.hasParameter('logout')) {
        updateFromMageStorage();
    }
}, 1000);

if (Insider.systemRules.call('isOnCartPage')) {
    Insider.__external.isCartRefreshSrtr22720 = true;

    Insider.utils.cart.updateCartCount();
    Insider.utils.cart.updateCartCookies();

    documentTrigger();

    setTimeout(() => {
        const oldProductList = Insider.storage.localStorage.get('ins-temp-product-list') || [];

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
/* SRTR-22720 END */