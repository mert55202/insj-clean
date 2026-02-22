/* OPT-170503 START */
const builderId = 487;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

const payload = {
    partner_name: Insider.partner.name,
    insider_id: Insider.getUserId(),
    events: {
        autopage_visit: {
            params: [
                'channel', 'screen_id', 'src', 'url'
            ],
        },
    }
};

Insider.request.post({
    url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
    headers: {
        'Content-Type': 'application/json'
    },
    data: Insider.fns.stringify(payload),
    parse: true,
    success: (response) => {
        if (variationId && Insider.fns.has(variationId && response?.data?.events?.autopage_visit[0]?.url,
            'nwcafn_ne')) {
            Insider.campaign.custom.show(variationId);
        }
    },
    error: (error) => {
        Insider.logger.log(error);
    }
});
/* OPT-170503 END */