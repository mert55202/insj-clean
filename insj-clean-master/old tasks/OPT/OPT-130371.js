((Insider.storageAccessor.userPurchased()[0] || {}).img || '').replace('thumbnail', 'square_medium'); /* OPT-130371 */

/* OPT-130371 START */
var storageName = 'ins-last-purchased-product-image-130375';

if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.storage.set({
        name: storageName,
        value: ((Insider.storageAccessor.userPurchased()[0] || {}).img || '').replace('thumbnail', 'square_medium'),
        expires: 365
    });
}

Insider.storage.localStorage.get(storageName) || '';
/* OPT-130371 END */


/* OPT-130375 START */
const storageName = 'ins-last-purchased-product-image-130375';

if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    Insider.storage.set({
        name: storageName,
        value: ((Insider.storageAccessor.userPurchased()[0] || {}).img || '').replace('thumbnail', 'square_medium'),
        expires: 365
    });
}

Insider.storage.localStorage.get(storageName) || '';
/* OPT-130375 END */