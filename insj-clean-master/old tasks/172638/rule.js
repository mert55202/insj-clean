/* OPT-170562 START */
const versusStorageName = 'insiderVersusData';
const language = Insider.systemRules.getLang();
const versusStorageData = Insider.storage.localStorage.get(versusStorageName)[language];
const newVersusStorageData = {};
const currentURL = Insider.fns.parseURL().rawHref;

if (versusStorageData) {
    if (versusStorageData[0].url.split('.gr')[0] !==  currentURL.split('.gr')[0]) {
        const attributeForURL = Insider.fns.has(currentURL, 'retail') ? 'kretail_url' : 'site_url';

        versusStorageData.forEach((element) => {
            element.url = element?.product_attributes[attributeForURL];
        });

        newVersusStorageData[language] = versusStorageData;

        Insider.storage.localStorage.set({
            name: versusStorageName,
            value: newVersusStorageData,
            expires: 90
        });
    }
}
/* OPT-170562 END */