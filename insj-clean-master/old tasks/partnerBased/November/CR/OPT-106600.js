/* OPT-106600 START */
var storageName = 'ins-purchase-count-106600';
var purchaseCount = Insider.storage.localStorage.get(storageName) || 0;
var isOnAfterPayment = Insider.systemRules.call('isOnAfterPaymentPage');

if (isOnAfterPayment) {
    Insider.storage.localStorage.set({
        name: storageName,
        value: purchaseCount + 1
    });
}

purchaseCount === 0;
/* OPT-106600 END */