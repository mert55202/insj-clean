/* OPT-48090 START */
var largestSize = (Insider.storage.get('ins-largest-size-OPT-48090') || {}).size;
/* OPT-61233 START */
var storageName = 'ins-old-time-OPT-61233';
var storageData = Insider.storage.localStorage.get(storageName) || new Date().toISOString();
/* OPT-61233 END */

if (largestSize > -1) {
    /* OPT-58940 START */
    var oldTime = new Date(
        new Date().getFullYear(),
        new Date().getMonth() - largestSize,
        new Date().getDate(),
        new Date().getHours()
    ).toISOString();
    /* OPT-58940 END */

    /* OPT-61233 START */
    if (oldTime < storageData) {
        Insider.storage.set({
            name: storageName,
            value: oldTime,
            expires: 365
        });
    }
    /* OPT-61233 END */
}

Insider.storage.localStorage.get(storageName); /* OPT-61233 START-END */
/* OPT-48090 END */