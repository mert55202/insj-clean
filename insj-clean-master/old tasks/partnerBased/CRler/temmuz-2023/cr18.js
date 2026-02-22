/* OPT-126100 START */
var builderId = 268;
var variationId = Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId));
/* OPT-129886 Start */
var storageName = 'ins-shown-campaign-' + variationId;
var isCampaignShown = Insider.storage.localStorage.get(storageName) || false;
/* OPT-129886 End */

Insider.request.post({
    url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
    headers: {
        'Content-Type': 'application/json'
    },
    data: Insider.fns.stringify({
        insider_id: Insider.getUserId(),
        partner_name: window.partnerName,
        attributes: ['eo']
    }),
    success: function (data) {
        var emailOptin = ((Insider.fns.parse(data.response || '{}').data || {}).attributes || {}).eo || false;

        if (variationId && !emailOptin && !isCampaignShown) { /* OPT-129886 */
            setTimeout(function () {
                Insider.campaign.info.show(variationId);

                /* OPT-129886 Start */
                Insider.storage.localStorage.set({
                    name: storageName,
                    value: true,
                    expires: 365
                });
                /* OPT-129886 End */
            }, 750);
        }
    }
});

false;
/* OPT-126100 END */