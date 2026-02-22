var storageName = 'ins-userDateV';
var storageUserDateV;
var isThereAPI = false;
if (typeof Insider === 'object') {
    storageUserDateV = spApi.storageData(storageName) || []; isThereAPI = true; 
} else if (typeof spApi === 'object') {
    storageUserDateV = Insider.storage.localStorage.get(storageName) || []; isThereAPI = true;
}
typeof storageUserDateV === 'string' && (storageUserDateV = JSON.parse(storageUserDateV));

if (isThereAPI) {
    if (storageUserDateV !== null) {
        var lastVisitTime = storageUserDateV[storageUserDateV.length - 1];
        lastVisitTime += 9999; storageUserDateV.push(lastVisitTime);
        console.log(storageUserDateV)
        typeof Insider === 'function' ? Insider.storage.localStorage.set({ name: storageName, value: storageUserDateV })
            : spApi.storageData(storageName, storageUserDateV);
        alert("% 27Sayfayı yenile bro : D % 27");
    } else { 
        alert("% 27Local Storage içinde userDateV verisi bulunmamaktadır.% 27");
    } 
} else { 
    alert("% 27Insider API bulunmamaktadır.% 27");
}


Insider.storage.localStorage.set({
    name: storageName,
    value: storageUserDateV
});



const storageName = 'ins-userDateV';
const storageUserDateV = Insider.storage.localStorage.get(storageName) || [];
const lastVisitTime = storageUserDateV.slice(-1);