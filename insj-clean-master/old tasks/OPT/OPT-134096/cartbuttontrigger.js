function documentTrigger() {
    setTimeout(function () {
        Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
}

function currentTime() {
    return Insider.dateHelper.now();
}

function rule(rules) {
    return Insider.systemRules.call(rules);
}

function setStorage(name, value) {
    Insider.storage.localStorage.set({
        name: name,
        value: value
    });
}

function autoRemoveStorage() {
    Insider.utils.cart.storeCartProductStorage({
        totalQuantity: 0,
        productList: []
    });

    setStorage('total-cart-amount', 0);
    setStorage('paid-products', []);
    setStorage('ins-temp-product-list', []);

    documentTrigger();
}

function setProductStorage(product, flag) {
    Insider.utils.cart.storeCartProductInformation(product, {
        count: parseInt(product.quantity),
        increase: flag
    });

    setStorage('total-cart-amount', parseFloat((Insider.storageAccessor.totalCartAmount() +
        product.price * product.quantity).toFixed(2)) || 0);

    var storageProduct = Insider.utils.cart.getCartProductStorage();

    setStorage('paid-products', storageProduct);
    setStorage('ins-temp-product-list', storageProduct);

    documentTrigger();
}

Insider.__external.ajaxComplete = function (callback) {
    var originalOpenFunction = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.send = function (data) {
        originalOpenFunction.apply(this, arguments);
        this.addEventListener('readystatechange', function () {
            if (Number(this.readyState) === 4 && Number(this.status) === 200 && typeof callback === 'function' &&
                this.responseType !== 'arraybuffer' && this.responseType !== 'blob' && this.responseType !== 'json') {
                callback(this.responseURL, data, this.responseText);
            }
        });
    };
};

Insider.__external.ajaxComplete(function (url, requestData, response) {
    if ((url.indexOf('cart.php?action=getCartData') !== -1 &&
        ((JSON.parse(response || '{}') || {}).success || false) &&
        rule('isOnCartPage')) || Insider.fns.hasParameter('/cart') &&
        !(Insider.fns.hasParameter('/confirmation') || Insider.fns.hasParameter('/accepted'))) {
        setTimeout(function () {
            Insider.utils.cart.updateCartCount();
            Insider.utils.cart.updateCartCookies();
            documentTrigger();
        }, 1000);
    } else if (url.indexOf('cart.php?action=getCartData') !== -1 &&
        ((JSON.parse(response || '{}') || {}).success || false) && !(Insider.fns.hasParameter('/confirmation') ||
            Insider.fns.hasParameter('/accepted') && !rule('isOnAfterPaymentPage')) &&
        (((JSON.parse(response || '{}') || {}).cart || {}).price || 0) === 0 &&
        window.location.hostname === 'shop.invitro.ru') {
        autoRemoveStorage();
    } else if (url.indexOf('local/ajax/catalog.element.php') !== -1 &&
        (requestData || '').indexOf('action=addToCart') !== -1 &&
        (JSON.parse(response || '{}') || {}).success === true && rule('isOnProductPage') &&
        rule('getCurrentProduct').id === (requestData || '').split('PRODUCT_ID=')
            .slice(-1)[0].split('&')[0]) {
        var currentProduct = rule('getCurrentProduct');

        delete currentProduct.cats;
        currentProduct.time = currentTime();
        setProductStorage(currentProduct, true);
    } else if (url.indexOf('local/ajax/cart.php') !== -1 && (requestData || '')
        .indexOf('action=addItem') !== -1 && (JSON.parse(response || '{}') || {}).success === true) {
        var addedProductId = (requestData || '').split('item%5BPRODUCT_ID%5D=').slice(-1)[0].split('&')[0];

        setTimeout(function () {
            var lastAddedProduct = Insider.__external.lastClickedProduct || {};

            if (lastAddedProduct.id === addedProductId) {
                (lastAddedProduct.price || 0) > 0 && setProductStorage(lastAddedProduct, true);
                setTimeout(function () {
                    Insider.__external.lastClickedProduct = {};
                }, 500);
            }
        }, 1000);
    } else if (url.indexOf('add.php') !== -1) {
        var productAdded = Insider.__external.productAdded || {};

        (productAdded.price || 0) > 0 && setProductStorage(productAdded, true);
        setTimeout(function () {
            Insider.__external.productAdded = {};
        }, 500);
    }
});

if (window.location.hostname !== 'shop.invitro.ru') {
    if (rule('isOnCategoryPage')) {
        Insider.eventManager.on('click.insClick', '.btn-cart', function () {
            var name = Insider.dom('.result-item__title a', Insider.dom(this).closest('.result-item.show-block'));
            var price = parseFloat(Insider.dom(this).attr('data-product-price')) || 0;

            if (price > 0) {
                Insider.__external.productAdded = {
                    id: Insider.dom(this).attr('data-product-article') || '',
                    name: encodeURIComponent(name.text().trim()),
                    price: price,
                    originalPrice: price,
                    img: '',
                    url: name.prop('href') || '',
                    quantity: 1,
                    time: currentTime()
                };
            }
        });
    } else if (rule('isOnProductPage')) {
        Insider.eventManager.on('click.insClick', '.btn-cart, .info-block__section--total .ripple',
            function () {
                var currentProduct = rule('getCurrentProduct');

                delete currentProduct.product_attributes;
                delete currentProduct.cats;
                currentProduct.time = currentTime();
                Insider.__external.productAdded = currentProduct;
            });
    }

    if (Insider.dom('[data-after-init*=mainRecommendAfterInit] [class*=ds_b_2x]').exists()) {
        Insider.eventManager.on('click.insClick', '[data-after-init*=mainRecommendAfterInit] [class*=ds_b_2x]',
            function () {
                var name = Insider.dom('.ds-slider__slide-name', Insider.dom(this).closest('.ds-card'));
                var price = parseFloat(Insider.dom(this).attr('data-product-price')) || 0;

                if (price > 0) {
                    Insider.__external.productAdded = {
                        id: Insider.dom(this).attr('data-product-article') || '',
                        name: encodeURIComponent(name.text().trim()),
                        price: price,
                        originalPrice: price,
                        img: '',
                        url: name.prop('href') || '',
                        quantity: 1,
                        time: currentTime()
                    };
                }
            });
    }

    if (Insider.dom('div[class*=ds_b_2x]').exists()) {
        Insider.eventManager.on('click.insClick', 'div[class*=ds_b_2x]',
            function () {
                var price = parseFloat(Insider.dom(this).attr('data-product-price')) || 0;

                if (price > 0) {
                    Insider.__external.productAdded = {
                        id: Insider.dom(this).attr('data-product-article') || '',
                        name: encodeURIComponent(Insider.dom(this).attr('data-product-name') || ''),
                        price: price,
                        originalPrice: price,
                        img: '',
                        url: Insider.dom('.ds-test-cards_item-header a', Insider.dom(this).closest('.test-cards_item'))
                            .prop('href') || '',
                        quantity: 1,
                        time: currentTime()
                    };
                }
            });
    }

    var eventName = Insider.browser.isMobile() ? 'touchstart' : 'mousedown';

    if (rule('getLang') !== Insider.storage.localStorage.get('ins-last-language-status')) {
        Insider.eventManager.off(eventName + '.insClick').once(eventName +
            '.insClick', '.language-select__menu > div > div',
        function () {
            setTimeout(function () {
                Insider.eventManager.dispatch('init-manager:re-initialize');
            }, 1500);
        });
    }
} else {
    if ((rule('isOnCategoryPage') || rule('isOnMainPage'))) {
        Insider.eventManager.on('click.insClick', '.js-ecommerce-add-to-basket', function () {
            var closestElement = Insider.dom(this).closest('.product-item');
            var name = Insider.dom('.product-item__link', closestElement);
            var price = parseFloat(Insider.dom('.product-item__price .product-item__real:first', closestElement)
                .text().replace(/[^0-9.,]/g, '').replace(/[^0-9.]/g, '')) || 0;

            if (price > 0) {
                Insider.__external.lastClickedProduct = {
                    id: Insider.dom(closestElement).attr('data-product-id') || '',
                    name: encodeURIComponent(name.text().trim()),
                    price: price,
                    originalPrice: price,
                    img: Insider.dom('.product-item__icon:first', closestElement).prop('src') || '',
                    url: name.prop('href') || '',
                    quantity: 1,
                    time: currentTime()
                };
            }
        });
    }
}
Insider.eventManager.on('click.insClick', 'button:contains(Вийти), button:contains(Выйти), button:contains(Logout)',
    function () {
        setStorage('ins-last-logged-in', false);
    });

if (Insider.dom('[class*=Button_button__][class*=HeaderTop_buttonLink__]').exists()) {
    setStorage('ins-last-logged-in', true);
}

if (rule('isOnAfterPaymentPage')) {
    window.addEventListener('beforeunload', function () {
        autoRemoveStorage();
        setStorage('isAfterPaymentPage', true);
    });
}

if (Insider.utils.getDataFromIO('page', 'type').toLowerCase() !== 'confirmation' &&
    (Insider.storage.localStorage.get('isAfterPaymentPage') || false)) {
    setStorage('isAfterPaymentPage', false);
}