/* OPT-78138 Start */
var isOnCartPage = Insider.systemRules.call('isOnCartPage');
var isMobile = Insider.browser.isMobile(); /* OPT-83069 */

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

function documentTrigger() {
    setTimeout(function () {
        Insider.eventManager.dispatch('cart:amount:update');
    }, 250);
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

function updateCartInStorage(newCartItems) {
    var updatedProductList = {
        totalQuantity: 0,
        productList: []
    };

    var total = 0;
    var totalPrice = 0;

    newCartItems.forEach(function (product) {
        total += product.quantity;
        totalPrice += product.quantity * product.price;
    });

    updatedProductList.productList = newCartItems;
    updatedProductList.totalQuantity = total;

    Insider.utils.cart.storeCartProductStorage(updatedProductList);

    Insider.storage.localStorage.set({
        name: 'total-cart-amount',
        value: parsePrice(totalPrice.toFixed(2))
    });

    Insider.storage.localStorage.set({
        /* OPT-70232 */
        name: 'paid-products',
        value: newCartItems
    });

    Insider.utils.cart.storeCartProductStorage({
        totalQuantity: updatedProductList.totalQuantity,
        productList: updatedProductList.productList
    });

    documentTrigger();
}

function autoRemoveStorage() {
    var currentCartProductList = {
        totalQuantity: 0,
        productList: []
    };

    Insider.utils.cart.storeCartProductStorage(currentCartProductList);

    Insider.storage.localStorage.set({
        name: 'total-cart-amount',
        value: 0
    });

    Insider.storage.localStorage.set({
        name: 'paid-products',
        value: []
    });
}

function updateProductsOnCartPage() {
    var productList = [];
    var basketSelector = isMobile ? '.basket-card.grouped' : '.product-list li'; /* OPT-83069 */

    Insider.dom(basketSelector).nodes.forEach(function (element) {
        var id = ((((Insider.dom(element).find('a').attr('href') || '')
            .split('-p-') || [])[1] || '').split('?') || [])[0] || '';
        var image = Insider.dom(element).find('img').attr('src') || '';
        var name = Insider.dom(element).find('img').attr('alt') || '';
        var productUrl = window.location.origin + Insider.dom(element).find('.wrapper > a').attr('href') || '';
        var price = parsePrice(Insider.dom(element).find('.sale-price').text());
        var originalPrice = parsePrice(Insider.dom(element).find('.market-price').text()) || parsePrice(price);
        var quantity = Number(isMobile ? Insider.dom(element).find('.select select').val() :
            Insider.dom(element).find('.quantity-text').text());

        productList.push({
            id: id,
            name: encodeURIComponent(name),
            price: parseFloat(price / quantity) || 0,
            originalPrice: parseFloat(originalPrice / quantity) || 0,
            img: image,
            url: productUrl,
            quantity: quantity,
            time: Insider.dateHelper.now(),
        });
    });

    updateCartInStorage(mergeDuplicateProducts(productList));
}

if (!isOnCartPage) {
    Insider.storage.session.set({
        name: 'ins-temp-cart-list',
        value: true,
        expires: 90
    });

    Insider.request.get({
        url: window.location.origin + '/' + Insider.dom('html[lang]').attr('lang').split('-')[0] +
            '/gw/checkout/api/basket/preview', /* OPT-83069 */
        success: function (data) {
            var productList = [];

            data.items.forEach(function (element) {
                productList.push({
                    id: (element.id || '').split('-')[0] || '',
                    name: encodeURIComponent(element.name) || '', /* OPT-83069 */
                    price: element.price.sellingPrice || 0,
                    orginalPrice: element.price.originalPrice || 0,
                    img: element.images[0] || '',
                    url: '',
                    quantity: element.quantity || 0,
                    time: Insider.dateHelper.now(),
                });
                updateCartInStorage(mergeDuplicateProducts(productList));
            });
        },
        parse: true
    });
}

if (isOnCartPage) {
    /* OPT-83069 START */
    var eventSelectors = {
        quantity: isMobile ? '.select' : '.quantity-select button',
        remove: isMobile ? '.icon-close.remove' : '.delete',
        stepRemove: isMobile ? '.q-primary.q-button-medium' : '.remove'
    };
    /* OPT-83069 END */

    Insider.eventManager.once('click.ins:change:quantity:73639', eventSelectors.quantity, function () {
        setTimeout(function () {
            updateProductsOnCartPage();
        }, 2000);
    });

    Insider.eventManager.once('click.ins:remove:item:73639', eventSelectors.remove, function () {
        setTimeout(function () {
            updateProductsOnCartPage();
        }, 2000);
    });

    Insider.fns.onElementLoaded(eventSelectors.stepRemove, function () {
        Insider.eventManager.once('click.ins:remove:item:step:73639', eventSelectors.stepRemove, function () {
            setTimeout(function () {
                updateProductsOnCartPage();
            }, 2000);
        });
    }).listen();
}

Insider.__external.afterVisibility = false;

if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    setTimeout(function () {
        autoRemoveStorage();
    }, 2000);
}
/* OPT-78138 End */