/* OPT-130146 START */
const builderId = 200;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const storageName = `ins-article-last-seen-time-${ variationId }`;
const timeLimitMinute = 15;
const currentTime = Insider.dateHelper.getTime();
const condition = currentTime - (Insider.storage.localStorage.get(storageName) || currentTime)
    > (timeLimitMinute * 60 * 1000);

if (Insider.systemRules.call('isOnProductPage') && (Insider.systemRules.call('getCurrentProduct').cats || [])
    .includes('Nasional')) {
    Insider.storage.localStorage.set({
        name: storageName,
        value: currentTime,
        expires: 60
    });
}

condition && Insider.storage.localStorage.remove(storageName);

condition;
/* OPT-130146 END */

/* OPT-130146 START */
const builderId = 201;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const storageName = `ins-article-last-seen-time-${ variationId }`;
const timeLimitMinute = 15;
const currentTime = Insider.dateHelper.getTime();
const condition = currentTime - (Insider.storage.localStorage.get(storageName) || currentTime)
    > (timeLimitMinute * 60 * 1000);

if (Insider.systemRules.call('isOnProductPage') && (Insider.systemRules.call('getCurrentProduct').cats || [])
    .includes('Mahkamah')) {
    Insider.storage.localStorage.set({
        name: storageName,
        value: currentTime,
        expires: 60
    });
}

condition && Insider.storage.localStorage.remove(storageName);

condition;
/* OPT-130146 END */

/* OPT-130146 START */
const builderId = 202;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const storageName = `ins-article-last-seen-time-${ variationId }`;
const timeLimitMinute = 15;
const currentTime = Insider.dateHelper.getTime();
const condition = currentTime - (Insider.storage.localStorage.get(storageName) || currentTime)
    > (timeLimitMinute * 60 * 1000);

if (Insider.systemRules.call('isOnProductPage') && (Insider.systemRules.call('getCurrentProduct').cats || [])
    .includes('Politik')) {
    Insider.storage.localStorage.set({
        name: storageName,
        value: currentTime,
        expires: 60
    });
}

condition && Insider.storage.localStorage.remove(storageName);

condition;
/* OPT-130146 END */

/* OPT-130146 START */
const builderId = 203;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const storageName = `ins-article-last-seen-time-${ variationId }`;
const timeLimitMinute = 15;
const currentTime = Insider.dateHelper.getTime();
const condition = currentTime - (Insider.storage.localStorage.get(storageName) || currentTime)
    > (timeLimitMinute * 60 * 1000);

if (Insider.systemRules.call('isOnProductPage') && (Insider.systemRules.call('getCurrentProduct').cats || [])
    .includes('Jenayah')) {
    Insider.storage.localStorage.set({
        name: storageName,
        value: currentTime,
        expires: 60
    });
}

condition && Insider.storage.localStorage.remove(storageName);

condition;
/* OPT-130146 END */

/* OPT-130146 START */
const builderId = 204;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const storageName = `ins-article-last-seen-time-${ variationId }`;
const timeLimitMinute = 15;
const currentTime = Insider.dateHelper.getTime();
const condition = currentTime - (Insider.storage.localStorage.get(storageName) || currentTime)
    > (timeLimitMinute * 60 * 1000);

if (Insider.systemRules.call('isOnProductPage') && (Insider.systemRules.call('getCurrentProduct').cats || [])
    .includes('Sukan')) {
    Insider.storage.localStorage.set({
        name: storageName,
        value: currentTime,
        expires: 60
    });
}

condition && Insider.storage.localStorage.remove(storageName);

condition;
/* OPT-130146 END */

/* OPT-130146 START */
const builderId = 205;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const storageName = `ins-article-last-seen-time-${ variationId }`;
const timeLimitMinute = 15;
const currentTime = Insider.dateHelper.getTime();
const condition = currentTime - (Insider.storage.localStorage.get(storageName) || currentTime)
    > (timeLimitMinute * 60 * 1000);

if (Insider.systemRules.call('isOnProductPage') && (Insider.systemRules.call('getCurrentProduct').cats || [])
    .includes('Dunia')) {
    Insider.storage.localStorage.set({
        name: storageName,
        value: currentTime,
        expires: 60
    });
}

condition && Insider.storage.localStorage.remove(storageName);

condition;
/* OPT-130146 END */

/* OPT-130146 START */
const builderId = 206;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const storageName = `ins-article-last-seen-time-${ variationId }`;
const timeLimitMinute = 15;
const currentTime = Insider.dateHelper.getTime();
const condition = currentTime - (Insider.storage.localStorage.get(storageName) || currentTime)
    > (timeLimitMinute * 60 * 1000);

if (Insider.systemRules.call('isOnProductPage') && (Insider.systemRules.call('getCurrentProduct').cats || [])
    .includes('Detik Niaga')) {
    Insider.storage.localStorage.set({
        name: storageName,
        value: currentTime,
        expires: 60
    });
}

condition && Insider.storage.localStorage.remove(storageName);

condition;
/* OPT-130146 END */