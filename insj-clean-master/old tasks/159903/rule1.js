/* OPT-159903 START */
(() => {
    const platform = Insider.browser.getPlatform();
    const builderId = {
        web: 89,
        tablet: 91,
        mobile: 90,
    }[platform];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const payload = {
        partner_name: Insider.partner.name,
        insider_id: Insider.getUserId(),
        attributes: ['c_combined_segment' ,'c_frequency_segment']
    };

    Insider.request.post({
        url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
        headers: {
            'Content-Type': 'application/json'
        },
        data: Insider.fns.stringify(payload),
        parse: true,
        success(response) {
            const { c_combined_segment , c_frequency_segment} = response?.data?.attributes;

            const frequencySegments = ['one timers', 'lapsed', 'emerging loyals', 'loyals', 'champions'];

            if (c_combined_segment === 'non shoppers- not new' || Insider.fns.has(frequencySegments, c_frequency_segment)) {
                Insider.campaign.info.show(variationId);
            }
        },
        error(error) {
            Insider.logger.log(`${ error } - OPT-Number: 159903`);
        }
    });
})();
/* OPT-159903 END */