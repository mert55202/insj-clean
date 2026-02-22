/* OPT-191186 START */
(() => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 73 : 68;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-survey-submitted-${ variationId }`;

    const submitButton = isDesktop ? `.ins-preview-wrapper-${ variationId } #link-button-5448747191675` :
        `.ins-preview-wrapper-${ variationId } #link-button-1427474558995`;

    const listenSubmitButton = () => {
        Insider.eventManager.once(`click.submit:survey:${ variationId }`, submitButton, () => {
            Insider.storage.localStorage.set({
                name: storageName,
                value: true
            });
        });
    };

    if ((variationId && Insider.campaign.get(variationId).hus ?
        Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
        if (!Insider.storage.localStorage.get(storageName)) {
            if (!Insider.campaign.isControlGroup(variationId) ) {
                listenSubmitButton();
            }

            Insider.campaign.info.show(variationId);
        }
    }
})();
/* OPT-191186 END */