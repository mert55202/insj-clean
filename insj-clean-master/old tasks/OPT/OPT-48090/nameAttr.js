/* OPT-48090 START */
var largestSizeName = 'ins-largest-size-OPT-48090';
var largestSize = Insider.storage.get(largestSizeName) || {
    size: -1,
    name: ''
};
/* OPT-61233 START */
var storageName = 'ins-old-time-OPT-61233';
var largestSizeDate = Insider.storage.localStorage.get(storageName) || new Date().toISOString();
/* OPT-61233 END */

if (largestSize.size > -1) {
    var differenceMonth = Math.floor(Math.abs(new Date().getTime() - new Date(largestSizeDate).getTime())
    / (Insider.dateHelper.ONE_DAY_AS_MILLISECONDS * 30));

    if (differenceMonth > largestSize.size) {
        largestSize = {
            size: differenceMonth,
            name: largestSize.name.indexOf('Yaş') ? Math.floor(differenceMonth / 12) + ' Yaş' : differenceMonth + ' Ay'
        };

        Insider.storage.set({
            name: largestSizeName,
            value: largestSize,
            expires: differenceMonth * 30
        });
    }
}

largestSize.name;
/* OPT-48090 END */