/* OPT-105790 START */
var isMobile = Insider.browser.isMobile();
var builderId = 0;
var paidProducts = Insider.storage.localStorage.get('paid-products') || [];
var neededPaidProductId = '80071846';
var storageName = 'ins-product-paid-after-30-day-opt-105790';
var currentDate = Insider.dateHelper.getISODateWithoutUTC();
var after30DayDateStorageData = Insider.storage.localStorage.get(storageName);
var isOnAfterPaymentPage = Insider.systemRules.call('isOnAfterPaymentPage');
var isOnProductPage = Insider.systemRules.call('isOnProductPage');

if (isMobile) {
    builderId = isOnProductPage ? 1632 : 1630;
} else {
    builderId = isOnProductPage ? 1626 : 1631;
}

var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (after30DayDateStorageData && currentDate >= after30DayDateStorageData && !isOnAfterPaymentPage) {
    Insider.campaign.info.show(variationId);

    Insider.fns.onElementLoaded('.ins-preview-wrapper-' + variationId, function () {
        Insider.storage.remove(storageName);
    }).listen();
}

if (isOnAfterPaymentPage) {
    paidProducts.forEach(function (paidProduct) {
        if (paidProduct.id === neededPaidProductId) {
            Insider.storage.localStorage.set({
                name: storageName,
                value: Insider.dateHelper.addDay(70) /* QH-108467 */
            });
        }
    });
}

false;
/* OPT-105790 END */