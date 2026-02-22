/* OPT-116180 START */
var builderId = 3266;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var storageName = 'ins-campaign-is-visible-' + variationId;
var storageData = Insider.storage.cookie.get(storageName);

Insider.fns.onElementLoaded('.ins-preview-wrapper-' + variationId, function () {
    if (!storageData) {
        Insider.storage.cookie.set({
            name: storageName,
            value: true,
            path: '/',
            domain: window.partner_site.host,
            expires: Insider.dateHelper.addDay(90)
        });
    }
}).listen();

!storageData;
/* OPT-116180 END */




Insider.storage.cookie.set({
    name: 'MV_CART_GUEST_ID',
    value: '1e57a8ca-78c2-11ee-b962-0242ac120002',
    path: '/ae/',
    domain: window.partner_site.host,
    expires: Insider.dateHelper.addDay(90)
});

siteye giriş yapıldıgında da aynı isimle mi id oluyo, expire session