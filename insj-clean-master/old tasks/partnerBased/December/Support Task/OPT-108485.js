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
var isOnCartPage = Insider.systemRules.call('isOnCartPage'); /* OPT-108485 */

if (isMobile) {
    builderId = isOnProductPage ? 1632 : 1630;
} else {
    builderId = isOnProductPage ? 1626 : 1631;
}

var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

/* OPT-108485 START */
if (isOnCartPage && Insider.systemRules.isUserLoggedIn()) {
    Insider.eventManager.once('click.auto:replenishment:on:' + variationId,
        '.cart-checkout-button-wrapper, .sticky-button-wrapper', function () {
            (Insider.dom('og-offer') || {}).each(function (index, element) {
                if (Insider.dom(element).attr('product') === neededPaidProductId) {
                    Insider.storage.localStorage.set({
                        name: 'ins-check-auto-replenishment-opt-108485',
                        value: (((Insider.dom(element) || {}).nodes[0] || {}).attributes || []).length > 3
                    });
                }
            });
        });
}
/* OPT-108485 END */

if (after30DayDateStorageData && currentDate >= after30DayDateStorageData && !isOnAfterPaymentPage && !isOnCartPage) { /* OPT-108485 */
    Insider.campaign.info.show(variationId);

    Insider.fns.onElementLoaded('.ins-preview-wrapper-' + variationId, function () {
        Insider.storage.remove(storageName);
    }).listen();
}

if (isOnAfterPaymentPage) {
    paidProducts.forEach(function (paidProduct) {
        if (paidProduct.id === neededPaidProductId
                && !(Insider.storage.localStorage.get('ins-check-auto-replenishment-opt-108485') || false)) { /* OPT-108485 */
            Insider.storage.localStorage.set({
                name: storageName,
                value: Insider.dateHelper.addDay(70) /* QH-108467 */
            });
        }
    });
}

false;
/* OPT-105790 END */