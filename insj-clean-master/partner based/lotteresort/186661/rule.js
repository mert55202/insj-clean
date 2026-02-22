/* OPT-186661 START */
(() => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 623 : 622;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const url = 'https://lotteresort.com/main/ko/package-event/eventMgt/detail/sokcho-event-20250317155124?id=8af81e06-8b24-4f65-969a-99a5b195b81b';
    const storageName = `ins-user-visit-url-${ variationId }`;

    if ((variationId &&
        Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) &&
        !Insider.systemRules.call('isUserLoggedIn') && Insider.fns.parseURL().rawHref === url) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: true,
            expires: 30
        });
    }

    return Insider.storage.localStorage.get(storageName);
})();
/* OPT-186661 END */