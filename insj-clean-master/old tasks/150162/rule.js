/* OPT-150162 START */
const builderId = 772;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const storageName = `ins-survey-submitted-${ variationId }`;

Insider.utils.opt.ajaxListener((url, response, method) => {
    if (method === 'POST' && Insider.fns.has(url,
        'https://carrier.useinsider.com/v2/form/save-questionnaire/stratco')) {

        Insider.storage.localStorage.set({
            name: storageName,
            value: true,
            expires: 3
        });

        setTimeout(() => {
            Insider.campaign.info.removeCampaign(variationId);

            Insider.utils.opt.sendCustomGoal(builderId, 40, false);
            Insider.storage.localStorage.remove(`sp-camp-${ variationId }`);
        }, 2000);
    }
});

!Insider.storage.localStorage.get(storageName);
/* OPT-150162 END */