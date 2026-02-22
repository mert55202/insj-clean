/* OPT-51165 START */
Insider.storage.set({
    name: 'ins-A-Group-OPT-51165',
    value: true,
    expires: 360
});

Insider.storage.set({
    name: 'ins-B-Group-OPT-51165',
    value: false,
    expires: 360
});
/* OPT-51165 END */

/* OPT-51165 START */
Insider.storage.set({
    name: 'ins-B-Group-OPT-51165',
    value: true,
    expires: 360
});

Insider.storage.set({
    name: 'ins-A-Group-OPT-51165',
    value: false,
    expires: 360
});
/* OPT-51165 END */

var storageName = 'ins-a-group-opt-51165';

if ((Insider.storage.localStorage.get('insUserPermissionGranted') || {}).state) {
    if ((Insider.browser.isDesktop() && Insider.storage.localStorage.get('sp-camp-c160')) ||
        (Insider.browser.isMobile() && Insider.storage.localStorage.get('sp-camp-c163'))) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: true,
            expires: 365
        });
    }
}

!!Insider.storage.localStorage.get(storageName);

var storageName = 'ins-b-group-opt-51165';

if ((Insider.storage.localStorage.get('insUserPermissionGranted') || {}).state) {
    if ((Insider.browser.isDesktop() && Insider.storage.localStorage.get('sp-camp-c161')) ||
        (Insider.browser.isMobile() && Insider.storage.localStorage.get('sp-camp-c164'))) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: true,
            expires: 365
        });
    }
}

!!Insider.storage.localStorage.get(storageName);

Insider.browser.isDesktop() ?
    Insider.campaign.userSegment.getActiveVariationByBuilderId(650) === 'c160' :
    Insider.campaign.userSegment.getActiveVariationByBuilderId(651) === 'c163';