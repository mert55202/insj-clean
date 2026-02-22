/* OPT-166096 START */
Insider.__external.SendLeadData166096 = (campaignBuilderId, leadCollectionBuilderId) => {
    'use strict';

    const campaignVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(campaignBuilderId);
    const leadCollectionVariationId = Insider.campaign.userSegment
        .getActiveVariationByBuilderId(leadCollectionBuilderId);
    const campaignStorage = Insider.storage.localStorage.get(`sp-camp-${ campaignVariationId }`);
    const leadCollectionInputIds = {
        uuid: '15454057406531',
        campaignSeen: '17222058778571',
        campaignClicked: '17222058876491',
        gdpr: '17222062481661'
    };

    const sendLeadData = () => {
        const { uuid, campaignSeen, campaignClicked, gdpr } = leadCollectionInputIds;

        const partnerName = Insider.partner.name;
        const isControlGroup = Insider.campaign.isControlGroup(campaignVariationId);

        const formData = [
            {
                type: 'text',
                id: uuid,
                text: '',
                options: [
                    {
                        id: uuid,
                        text: Insider.utils.getDataFromIO('user', 'uuid'),
                        type: 'text',
                        inputType: 'text'
                    }
                ],
                questionId: uuid,
                required_question: 'true'
            },
            {
                type: 'text',
                id: campaignSeen,
                text: '',
                options: [
                    {
                        id: campaignSeen,
                        text: !isControlGroup && campaignStorage?.['step1-displayed'] ? 'Evet' : 'Hayır',
                        type: 'text',
                        inputType: 'text'
                    }
                ],
                questionId: campaignSeen,
                required_question: 'true'
            },
            {
                type: 'text',
                id: campaignClicked,
                text: '',
                options: [
                    {
                        id: campaignClicked,
                        text: !isControlGroup && campaignStorage?.['joined'] ? 'Evet' : 'Hayır',
                        type: 'text',
                        inputType: 'text'
                    }
                ],
                questionId: campaignClicked,
                required_question: 'true'
            },
            {
                type: 'text',
                id: gdpr,
                text: '',
                options: [
                    {
                        id: gdpr,
                        text: 'By submitting this form, you are giving consent for your e-mail to be used and disclosed.',
                        type: 'checkbox',
                        inputType: 'gdpr-opt-in'
                    }
                ],
                questionId: gdpr,
                required_question: 'true'
            }
        ];

        const requestPayload = {
            is_frameless: true,
            form_data: formData,
            uid: Insider.getUserId(),
            campaign_id: leadCollectionVariationId,
            coupon_action: {
                type: 'none',
                email: '',
                coupon_code: ''
            },
            source: Insider.fns.parseURL().rawHref,
            platform: Insider.browser.getPlatform()
        };

        Insider.request.post({
            url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ partnerName }`,
            headers: {
                'Content-Type': 'application/json',
                'partner': partnerName
            },
            data: Insider.fns.stringify(requestPayload),
            success: () => {
                Insider.eventManager.dispatch('leadCollection:userData:sent', {
                    campaignId: leadCollectionVariationId,
                    formData,
                    email: '',
                });
            },
            error: (error) => {
                Insider.logger.log(`Error:${ error }, vid: ${ campaignVariationId }`);
            }
        });
    };

    if (campaignVariationId && leadCollectionVariationId) {
        setTimeout(() => {
            if (campaignStorage) {
                sendLeadData();
            }
        }, 1000);
    }
};

true;
/* OPT-166096 END */