/* OPT-135206 START */
const productList = (Insider.storageAccessor.cartProductList().productList || []);

if (Insider.systemRules.call('isOnCartPage') && productList.length !== 0) {
    ((productList[0] || {}).notConvertedPrice || 0).toLocaleString();
}
/* OPT-135206 END */