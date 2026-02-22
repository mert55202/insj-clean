/* OPT-113401 START */
if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
    Insider.__external.ajaxListener((url, response, method) => { /* OPT-117951 */
        if (method === 'POST' && url.includes('/form/save-questionnaire/tylko')) {
            /* OPT-117951 START */
            const builderId = 1144; /* OPT-128387 */
            /* OPT-117951 END */
            const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
            const $leadCollection = Insider.dom(`.ins-preview-wrapper-${ variationId }`);
            const inputSelector = 'input.ins-dynamic-input';
            const email = $leadCollection.find(`${ inputSelector }[type="email"]`).val();
            const phoneNumber = $leadCollection.find(`${ inputSelector }[type="tel"]`).val();
            const language = (window.cstm_i18n || {}).language || '';
            const currency = (window.cstm_i18n || {}).currency || '';
            const country = ((window.cstm_i18n || {}).locale || '').split('_')[1];
            const region = (window.cstm_i18n || {}).region_name || '';
            /* OPT-117947 START */
            const userId = Insider.utils.getDataFromDataLayer('userId').split('-').slice(-1)[0];

            const brazePayload = {
                email,
                userId,
                region,
                braze: {
                    attributes: [{
                        email,
                        language,
                        phoneNumber, /* OPT-120615 */
                        country,
                        currency_code: currency,
                        email_subscribe: 'opted_in',
                        subscription_source: 'popup_insider',
                        registration_source: 'web',
                        region,
                        userId
                    }]
                }
            };
            /* OPT-117947 END */

            ($leadCollection.find('#ins-slide-page-1 input[type="checkbox"]').getNode(0) || {}).checked = true;

            if (phoneNumber && phoneNumber !== '') {
                brazePayload.braze.attributes[0].phone =
                    `${ $leadCollection.find('.ins-phone-country-code i').text() }${ phoneNumber }`;
                brazePayload.braze.attributes[0].sms_subscription_source = 'sms_popup_insider';
            }

            if (variationId && email) {
                fetch('https://cronus.useinsider.com/api/tylko/braze-send-user', {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    referrerPolicy: 'strict-origin-when-cross-origin',
                    body: Insider.fns.stringify(brazePayload),
                    method: 'POST',
                });
            }
        }
    });
} else {
    Insider.logger.log('Insider.__external.ajaxListener is not defined');
}

true;
/* OPT-113401 END */