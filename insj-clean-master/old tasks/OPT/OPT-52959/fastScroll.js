function documentTrigger() {
    setTimeout(function () {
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

function setOneProductStorage(product) {
    var oneProduct = (Insider.storage.localStorage.get('ins-temp-product-list') || [])[0] || {};

    if (oneProduct.id !== product.id) {
        Insider.utils.cart.storeCartProductStorage({
            totalQuantity: product.quantity,
            productList: [product]
        });

        Insider.storage.localStorage.set({
            name: 'paid-products',
            value: [product]
        });

        Insider.storage.localStorage.set({
            name: 'total-cart-amount',
            value: parseFloat((product.quantity * product.price).toFixed(2)) || 0
        });

        documentTrigger();

        Insider.eventManager.dispatch('cart:count:update', {
            product: oneProduct,
            isAddedToCart: false
        });

        Insider.eventManager.dispatch('cart:count:update', {
            product: product,
            isAddedToCart: true
        });

        Insider.storage.localStorage.set({
            name: 'ins-temp-product-list',
            value: [product]
        });
    }
}

var eventName = Insider.browser.isMobile() ? 'touchstart' : 'mousedown';
var selector1 = '.vehicle-cta .ePrice, .vehicle-cta .apply-for-financing, .vehicle-cta .value-my-trade, ' +
      '.vehicle-cta .confirm-availability';
var selector2 = Insider.browser.isMobile() ? '.vdp-all-ctas-container button:visible:not(:last), ' +
      '.ctas_payment_calculator a:visible, .used-vdp-cta:not(:last), ' +
      '#finance-table [name=finance-payment]:visible, #lease-table [name=lease-payment]:visible, ' +
      '#lease-table [name=residual-value-popup-input]:visible' : '.vdp-all-ctas-container button:visible, ' +
      '.ctas_payment_calculator a:visible, .used-vdp-cta:not(:last), ' +
      '#finance-table [name=finance-payment]:visible, #lease-table [name=lease-payment]:visible, ' +
      '#lease-table [name=residual-value-popup-input]:visible';

Insider.eventManager.off(eventName, selector1).on(eventName, selector1, function () {
    if (Insider.systemRules.call('isOnCategoryPage')) {
        var closestElement = Insider.dom(this).closest('.vehicle-list-cell');
        var price = parsePrice(Insider.dom('span[itemprop=price]:first', closestElement).text());
        var currentProduct = {
            id: (Insider.dom(closestElement).attr('edid') || '').toString().trim(),
            name: encodeURIComponent(Insider.dom('p[itemprop=name]:first', closestElement).text().trim()),
            price: price,
            originalPrice: price,
            img: (Insider.dom('img[itemprop=image]', closestElement).prop('src') || '').split('?')[0],
            url: Insider.dom('a[itemprop=url]', closestElement).prop('href') || '',
            quantity: 1,
            time: Insider.dateHelper.now()
        };

        if (currentProduct.price > 0) {
            Insider.storage.localStorage.set({
                name: 'ins-is-on-cart-page',
                value: true
            });

            setOneProductStorage(currentProduct);
        } else {
            Insider.storage.localStorage.set({
                name: 'ins-is-on-cart-page',
                value: false
            });
        }
    }
});

Insider.eventManager.off(eventName, selector2).on(eventName, selector2, function () {
    if (Insider.systemRules.call('isOnProductPage')) {
        var currentProduct = Insider.systemRules.call('getCurrentProduct');

        delete currentProduct.cats;
        currentProduct.time = Insider.dateHelper.now();

        if (currentProduct.price > 0) {
            Insider.storage.localStorage.set({
                name: 'ins-is-on-cart-page',
                value: true
            });

            setOneProductStorage(currentProduct);
        } else {
            Insider.storage.localStorage.set({
                name: 'ins-is-on-cart-page',
                value: false
            });
        }
    }
});

setTimeout(function () {
    if (!(Insider.__external.isModalSrtr17321 || false) && (Insider.systemRules.call('isOnProductPage') ||
                                                            Insider.systemRules.call('isOnCategoryPage'))) {
        Insider.__external.isModalSrtr17321 = true;

        var modal1 = Insider.dom('[id*=modal-eprice]');
        var modal2 = Insider.dom('#apply-for-financing-Modal');
        var modal3 = Insider.dom('#get-a-quote-Modal');
        var modal4 = Insider.dom('#residual-value-Modal');
        var fallbackElement = document.createElement('div');
        var observer = new MutationObserver(function (mutations) {
            mutations.forEach(function (mutation) {
                if (mutation.attributeName === 'class') {
                    var attributeValue = Insider.dom(mutation.target).attr(mutation.attributeName) || '';

                    if ((attributeValue === 'modal fade in' || attributeValue === 'modal fade' ||
                 attributeValue === 'modal' || attributeValue === 'modal in') &&
                !Insider.systemRules.call('isOnAfterPaymentPage')) {
                        setTimeout(function () {
                            Insider.eventManager.dispatch('init-manager:re-initialize');
                        }, 1000);
                    }
                }
            });
        });

        observer.observe(modal1.nodes[0] || fallbackElement, {
            attributes: true
        });

        observer.observe(modal2.nodes[0] || fallbackElement, {
            attributes: true
        });

        observer.observe(modal3.nodes[0] || fallbackElement, {
            attributes: true
        });

        observer.observe(modal4.nodes[0] || fallbackElement, {
            attributes: true
        });
    }
}, 1500);