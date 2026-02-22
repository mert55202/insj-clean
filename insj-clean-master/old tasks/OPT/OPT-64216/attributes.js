/* OPT-64216 START */
var storageName = 'ins-laptops-visited-count-OPT64216';
var storage = Insider.storage.localStorage.get(storageName) || {
    count: 0,
    isPurchased: false,
};

if (window.location.href.indexOf('laptop') > -1) {
    storage['count']++;

    Insider.storage.set({
        name: storageName,
        value: storage,
        expires: 45
    });
}

storage['isPurchased'] = storage['isPurchased'] ? true : Insider.systemRules.call('isOnAfterPaymentPage');

storage['count'] >= 3 && !storage['isPurchased'];
/* OPT-64216 END */

/* OPT-64216 START */
var storageName = 'ins-gaming-visited-count-OPT64216';
var storage = Insider.storage.localStorage.get(storageName) || 0;

if (window.location.href.indexOf('gaming') > -1) {
    storage++;

    Insider.storage.set({
        name: storageName,
        value: storage,
        expires: 14
    });
}

storage >= 2;
/* OPT-64216 END */

/* OPT-64216 START */
var storageName = 'ins-ink-toner-visited-count-OPT64216';
var storage = Insider.storage.localStorage.get(storageName) || 0;

if (window.location.href.indexOf('ink') > -1 || window.location.href.indexOf('toner') > -1) {
    storage++;

    Insider.storage.set({
        name: storageName,
        value: storage,
        expires: 30
    });
}

storage >= 2;
/* OPT-64216 END */

/* OPT-64216 START */
var storageName = 'ins-refurbished-visited-count-OPT64216';
var storage = Insider.storage.localStorage.get(storageName) || 0;

if (window.location.href.indexOf('refurbished') > -1) {
    storage++;

    Insider.storage.set({
        name: storageName,
        value: storage,
        expires: 30
    });
}

storage >= 2;
/* OPT-64216 END */