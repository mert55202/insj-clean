/* OPT-114948 START */
var storageName = 'ins-random-number-114948';
var storageData = Insider.storage.localStorage.get(storageName);

if (storageData === null) {
    var randomNumber = Math.floor(Math.random() * 10);

    Insider.storage.localStorage.set({
        name: storageName,
        value: randomNumber,
        expires: 999
    });
}

(storageData && storageData < 2) || randomNumber < 2;
/* OPT-114948 END */