/* OPT-161266 START */
((self) => {
    'use strict';

    const userId = Insider.getUserId();
    const storageName = 'ins-user-events-and-attributes-161266';
    const userData = Insider.storage.localStorage.get(storageName) || {};

    self.init = () => {
        if (!userData[userId]) {
            self.getDataFromUCD();
        }
    };

    self.getDataFromUCD = () => {
        const payload = {
            partner_name: Insider.partner.name,
            insider_id: userId,
            /* OPT-162732 START */
            attributes: ['em', 'na', 'c_potential_listing_count'],
            events: {
                dortmarttest: {
                    params: ['c_engagementtestciro', 'c_engagementtestorder']
                },
                merchant_profiling: {
                    params: ['c_potential_listing_count', 'c_listing_count']
                },
                hepsiads_profiling: {
                    params: ['c_earliest_expire_bonus_date', 'c_earliest_expire_bonus_amount']
                }
            }
            /* OPT-162732 END */
        };

        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
            data: payload,
            parse: true,
            success(response) {
                const attributes = response?.data?.attributes ?? {};
                const events = response?.data?.events ?? {};

                userData[userId] = {
                    events: {},
                    attributes: {}
                };

                Insider.fns.keys(attributes).forEach((key) => {
                    userData[userId].attributes[key] = attributes[key];
                });

                Insider.fns.keys(events).forEach((key) => {
                    userData[userId].events[key] = events[key];
                });

                Insider.storage.localStorage.set({
                    name: storageName,
                    value: userData,
                    expires: Insider.dateHelper.addMinutes(30)
                });

                Insider.initialize(); /* OPT-162732 */
            },
            error(error) {
                Insider.logger.log(`Get contact profile service has an error: ${ error }`);
            },
        });
    };

    self.init();
})({});
/* OPT-161266 END */

/* OPT-166572 START */
Insider.eventManager.once('log:sent.all:log:send:ucd:1566572', (event) => {
    const variantId = event.detail.campId;
    const builderId = Insider.campaign.getBuilderIdByVariationId(variantId);
    const campaignData = Insider.campaign.get(variantId);
    const campaignName = Insider.campaign.decryptCampaignName(campaignData.cn);
    const { journeyId } = campaignData;
    let eventType = '';

    if (event.detail.type === 'join' || event.detail.type === 'engage' || event.detail.type === 'camp-join') {
        eventType = 'onsite_click';
    } else if (event.detail.type === 'camp-step1-close') {
        eventType = 'onsite_close';
    } else if (event.detail.type === 'impression' || event.detail.type === 'camp-step1') {
        eventType = 'onsite_impression';
    }

    if (eventType) {
        
    }
});
/* OPT-166572 END */
