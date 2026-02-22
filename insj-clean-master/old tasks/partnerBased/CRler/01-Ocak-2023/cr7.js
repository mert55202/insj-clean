/* OPT-147575 START */
const builderId = Insider.browser.isDesktop() ? 1783 : 1784;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (!Insider.storage.localStorage.get('ins-survey-submission-147575')) {
    Insider.request.post({
        url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
        headers: {
            'Content-Type': 'application/json'
        },
        data: Insider.fns.stringify(
            {
                partner_name: Insider.partner.name,
                insider_id: Insider.getUserId(),
                events: {
                    lead_collected: {
                        params: ['campaign_id']
                    }
                }
            }
        ),
        parse: true,
        success: (response) => {
            if (!(response.data?.events?.lead_collected.some((item) =>
                item?.campaign_id === 3328 || item?.campaign_id === 3088))) {
                Insider.campaign.info.show(variationId);
            }
        },
        error: (response) => {
            Insider.logger.log(response);
        }
    });
}
/* OPT-147575 END */