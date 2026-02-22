/* OPT-131656 START */
((self) => {
    'use strict';

    const getAttributesPayload = {
        partner_name: Insider.partner.name,
        insider_id: Insider.getUserId(),
        attributes: ['c_utm_campaign_first_touch']
    };

    const attributesStorageName = 'ins-user-utm-campaign-first-touch-131656';

    self.init = () => {
        if (Insider.fns.isNull(Insider.storage.localStorage.get(attributesStorageName))) {
            self.sendRequest();
        }
    };

    self.sendRequest = () => {
        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
            headers: {
                'Content-Type': 'application/json'
            },
            data: Insider.fns.stringify(getAttributesPayload),
            parse: true,
            success: (response) => {
                self.setAttributes((((response || {}).data || {}).attributes || {}));
            },
            error: (response) => {
                Insider.logger.log(response);
            }
        });
    };

    self.setAttributes = (attributes) => {
        const utmCampaignFirstTouch = attributes.c_utm_campaign_first_touch || '';

        Insider.storage.localStorage.set({
            name: attributesStorageName,
            value: utmCampaignFirstTouch,
            expires: 14
        });
    };

    self.init();
})({});
/* OPT-131656 END */

/* OPT-131656 START */
const isLanguageEnglish = Insider.systemRules.call('getLang') === 'en_US';
const builderId = {
    mobile: isLanguageEnglish ? 514 : 515,
    web: isLanguageEnglish ? 451 : 453
}[Insider.browser.getPlatform()];

const configRetirement = {
    builderId: builderId,
    utmParameter: 'retire',
    questionText: isLanguageEnglish ? 'Enjoy a luxurious and financially independent retirement by exploring the right investment strategy for you'
        : 'استمتعوا باستقلالية مالية وتقاعد مترف عبر إيجاد الاستراتيجية الاستثمارية المناسبة لكم',
    rightButtonText: isLanguageEnglish ? 'Later' : 'لاحقاً',
    leftButtonText: isLanguageEnglish ? 'Use Retirement Calculator' : 'استخدموا حاسبتنا المالية',
    leftButtonLink: isLanguageEnglish ? 'https://tfoco.com/en/what-we-offer' : 'https://tfoco.com/ar/what-we-offer',
};

setTimeout(() => {
    if (Insider.fns.isFunction(Insider.__external.CreateUtmCampaignOpt131654)) {
        Insider.__external.CreateUtmCampaignOpt131654(configRetirement);
    } else {
        Insider.logger.log('Insider.__external.CreateUtmCampaignOpt131654 is not a function');
    }    
}, 2000);

false;
/* OPT-131656 END */