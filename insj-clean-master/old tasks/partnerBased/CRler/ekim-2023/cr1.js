const storageName = 'ins-custom-last-visited-product-img-136948';
let productImgUrl = '';
let resizeImgUrl = '';

if (Insider.browser.isMobile()) {
    productImgUrl = Insider.dom('.product__top .sm-gallery-mobile img[data-selenium="image"]').attr('src') || '';
    resizeImgUrl = productImgUrl.replace(/(\d+)_(\d+)_(\d+)/, `${ 400 }_${ 600 }_$3`);
} else {
    productImgUrl = Insider.systemRules.getCurrentProduct().img || '';
    resizeImgUrl = productImgUrl.replace(/(\d+)_(\d+)_(\d+)/, `${ 400 }_${ 600 }_$3`);
}

if (Insider.systemRules.call('isOnProductPage')) {
    Insider.storage.localStorage.set({
        name: storageName,
        value: resizeImgUrl,
        expires: 356
    });
}

Insider.storage.localStorage.get(storageName);