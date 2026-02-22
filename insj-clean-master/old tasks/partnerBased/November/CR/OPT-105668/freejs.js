/* OPT-88672 START */
Insider.__external.ajaxListener = function (callback) {
    'use strict';

    var oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob'
                && this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(url, this.responseText, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};

Insider.__external.setProductStorageInformation = function (product, quantityConfig) {
    var cartProducts = Insider.storageAccessor.cartProductList({ totalQuantity: 0, productList: []});

    if (!cartProducts.productList.some(function (cartProduct, productIndex) {
        if (cartProduct.id === product.id) {
            cartProducts.productList[productIndex].quantity += quantityConfig;
            cartProducts.totalQuantity += quantityConfig;

            return true;
        }
    })) {
        cartProducts.productList.push(product);
        cartProducts.totalQuantity += product.quantity;
    }

    Insider.utils.cart.storeCartProductStorage({
        totalQuantity: cartProducts.totalQuantity,
        productList: cartProducts.productList
    });

    Insider.storage.localStorage.set({
        name: 'paid-products',
        value: cartProducts.productList
    });
};

Insider.__external.updateProductDataFromCategoryPage = function (callback) {
    var productBuyPopupWrapperSelector = '.sc-iwjdpV.fLGXhw'; /* OPT-105668 */
    var price = callback(Insider.dom('.sc-gsDKAQ.jRsoen', productBuyPopupWrapperSelector).text());
    var img = 'https:' + (Insider.dom('img', productBuyPopupWrapperSelector).attr('src'));
    var id = Number((img.match(/SalePage\/\d+/) || [''])[0].split('/').pop());

    this.selectedProduct = {
        cats: Insider.systemRules.call('getCategories'),
        id: id,
        name: encodeURIComponent(Insider.dom('.sc-iCfMLu.daQWIt', productBuyPopupWrapperSelector).text().trim()),
        price: price,
        originalPrice: price,
        img: img,
        url: 'https://www.timberland.com.tw/SalePage/Index/6214639' + id,
        quantity: Number(Insider.dom('[name="qtyInput"]', productBuyPopupWrapperSelector).val()),
        time: Insider.dateHelper.now()
    };
};
/* OPT-88672 END */

/* OPT-105490 START */
if (Insider.systemRules.call('isOnMainPage') || Insider.systemRules.call('isOnAfterPaymentPage')) {
    fetch('https://www.timberland.com.tw/webapi/Auth/IsLogin?shopId=1257&lang=zh-TW', {
        headers: {
            'accept': '*/*',
            'accept-language': 'en',
            'content-type': 'application/json',
            'sec-ch-ua': '\'Chromium\';v=\'106\', \'Google Chrome\';v=\'106\', \'Not;A=Brand\';v=\'99\'',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '\'macOS\'',
            'sec-fetch-dest': 'empty',
            'sec-fetch-mode': 'cors',
            'sec-fetch-site': 'same-origin'
        },
        referrer: 'https://www.timberland.com.tw/',
        referrerPolicy: 'strict-origin-when-cross-origin',
        body: '{\'shopId\':1257}',
        method: 'POST',
        mode: 'cors',
        credentials: 'include'
    }).then(function (response) {
        return response.json();
    }).then(function (response) {
        Insider.storage.localStorage.set({ name: 'insIsUserLoggedIn', value: response });
    });
}
/* OPT-105490 END */