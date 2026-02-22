/* OPT-120812 START */
(function (self) {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1010 : 1009;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const wrapperSelector = `.ins-preview-wrapper-${ variationId }`;
    const partnerName = Insider.partner.name;
    let userId = Insider.getUserId();
    const leadCampaignData = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        couponCode: '',
        couponType: '',
    };

    self.init = function () {
        if (!isControlGroup) {
            self.setEvents();
        }

        return true;
    };

    self.setEvents = function () {
        Insider.eventManager.once(`click.ins:spin:submit:button:${ variationId }`,
            `${ wrapperSelector } .ins-ghost-button`,
            function () {
                leadCampaignData.firstName = Insider.dom(`${ wrapperSelector } input[type="text"]:eq(0)`).val();
                leadCampaignData.lastName = Insider.dom(`${ wrapperSelector } input[type="text"]:eq(1)`).val();
                leadCampaignData.email = Insider.dom(`${ wrapperSelector } input[input-type="email"]`).val();
                leadCampaignData.phone = Insider.dom(`${ wrapperSelector } input[type="tel"]`).val();

                const formValid = self.validateInputs(leadCampaignData);

                if (formValid.isValid && userId) {
                    const payloadForGetUserId = {
                        partner: partnerName,
                        identifiers: {
                            em: leadCampaignData.email
                        }
                    };

                    Insider.request.post({
                        url: 'https://unification.useinsider.com/api/identity/v1/get',
                        data: JSON.stringify(payloadForGetUserId),
                        success(result) {
                            userId = result.response;

                            self.getUserCoupon(userId);
                        },
                        error(error) {
                            Insider.logger.log(`Throw error while sent get user id request! Variation: ${ variationId }.
                                        Error Message: ${ error }`);
                        }
                    });
                } else {
                    Insider.dom(`${ wrapperSelector } .ins-spin-button .ins-element-link`).click();
                }

                setTimeout(() => {
                    Insider.dom(`${ wrapperSelector } input`).prop('disabled', false);
                }, 500);
            }
        );
    };

    self.validateInputs = function (inputs) {
        const isValid = inputs.firstName && inputs.lastName &&
        Insider.fns.validateEmail(inputs.email) && (inputs.phone || '').length > 5;
        const validInputs = {
            firstName: (inputs.firstName || '').length > 0,
            lastName: (inputs.lastName || '').length > 0,
            email: Insider.fns.validateEmail(inputs.email),
            tel: (inputs.phone || '').length > 5,
            isValid
        };

        return validInputs;
    };

    self.getUserCoupon = function () {
        const payload = {
            insider_id: userId,
            event_name: 'ins_coupon_received',
            event_params: ['na'],
            start_date: 1543676100,
            end_date: 2072423508
        };

        Insider.request.post({
            url: `https://cronus.useinsider.com/api/${ partnerName }/get-user-coupon`,
            data: {
                payload: btoa(JSON.stringify(payload)),
            },
            success(resultForGetUserCoupon) {
                const response = JSON.parse(resultForGetUserCoupon.response);

                if (response.success && (response.data[0] || {}).crea) {
                    const errorHtml = '<div classname="ins-input-error-text" class="ins-input-error-text ins-new-error" innerhtml="Email already joined the game" style="color: rgb(255, 0, 0);">Email already joined the game</div>';

                    Insider.dom(`${ wrapperSelector } .ins-input-error-text`).remove();
                    Insider.dom(`${ wrapperSelector } input`).removeClass('ins-validation-error').css('border-color', '');
                    Insider.dom(`${ wrapperSelector } input[input-type="email"]`).addClass('ins-validation-error')
                        .after(errorHtml);
                } else {
                    Insider.dom(`${ wrapperSelector } .ins-spin-button .ins-element-link`).click();

                    setTimeout(() => {
                        self.setCustomEventsToUCD();
                        self.sendLeadData();
                        self.sendDataToCRM();
                    }, 1500);

                }
            },
            error(error) {
                Insider.logger.log(`Throw error while sent get user coupon request! 
                            Variation: ${ variationId }. Error Message: ${ error }`);
            },
        });
    };

    self.setCustomEventsToUCD = function () {
        const couponCode = Insider.storage.localStorage.get(`sp-info-c-${ variationId }`) || '';

        if (couponCode) {
            leadCampaignData.couponCode = couponCode;
            leadCampaignData.couponType = 'ABC';

            self.sendRequestToUCD('ins_coupon_received', {
                coupon_code: couponCode,
                coupon_type: leadCampaignData.couponType,
                campaign_id: variationId,
            });
        }

        self.sendRequestToUCD('ins_register_to_crm', { campaign_id: variationId });
    };

    self.sendRequestToUCD = function (name, params) {
        const payloadForCouponEvent = {
            partner: partnerName,
            source: 'web',
            insider_id: userId,
            events: [
                {
                    event_name: name,
                    timestamp: Insider.dateHelper.now(),
                    event_params: params
                }
            ],
            lane: 2
        };

        Insider.request.post({
            url: 'https://unification.useinsider.com/api/event/v1/insert',
            data: JSON.stringify(payloadForCouponEvent),
            success(result) {
                Insider.logger.log(`Send ${ name } event to UCD! Variation: ${ variationId }.
                            Response: ${ result.response }`);
            },
            error(error) {
                Insider.logger.log(`Throw error while sent insert event request! 
                            Variation: ${ variationId }. Error Message: ${ error }`);
            }
        });
    };

    self.sendLeadData = () => {
        const payload = {
            is_frameless: true,
            form_data: [
                {
                    type: 'text',
                    id: '1545222171109',
                    text: '',
                    options: [
                        {
                            id: '1545222171109',
                            text: leadCampaignData.firstName,
                            type: 'text',
                            inputType: 'text'
                        }
                    ],
                    questionId: '1545222171109',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '1545222181559',
                    text: '',
                    options: [
                        {
                            id: '1545222181559',
                            text: leadCampaignData.lastName,
                            type: 'text',
                            inputType: 'text'
                        }
                    ],
                    questionId: '1545222181559',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '1680076558074',
                    text: '',
                    options: [
                        {
                            id: '1680076558074',
                            text: leadCampaignData.email,
                            type: 'text',
                            inputType: 'text'
                        }
                    ],
                    questionId: '1680076558074',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '1680076560191',
                    text: '',
                    options: [
                        {
                            id: '1680076560191',
                            text: leadCampaignData.phone,
                            type: 'text',
                            inputType: 'text'
                        }
                    ],
                    questionId: '1680076560191',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '1680076579286',
                    text: '',
                    options: [
                        {
                            id: '1680076579286',
                            text: leadCampaignData.couponCode,
                            type: 'text',
                            inputType: 'text'
                        }
                    ],
                    questionId: '1680076579286',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '1680076596055',
                    text: '',
                    options: [
                        {
                            id: '1680076596055',
                            text: leadCampaignData.couponType,
                            type: 'text',
                            inputType: 'text'
                        }
                    ],
                    questionId: '1680076596055',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '1555415354531',
                    text: '',
                    options: [
                        {
                            id: '1555415354531',
                            text: 'By submitting this form, you are giving consent for your e-mail to be used and disclosed.',
                            type: 'checkbox',
                            inputType: 'email-opt-in'
                        }
                    ],
                    questionId: '1555415354531',
                    required_question: 'true'
                }
            ],
            uid: userId,
            campaign_id: 1280,
            source: window.location.href,
            platform: 'web',
            coupon_action: {
                type: 'none',
                email: '',
                coupon_code: ''
            },
            partner_doie: false,
            personalization_idoie: false
        };

        Insider.request.post({
            url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ partnerName }`,
            headers: {
                'Content-Type': 'application/json',
                'partner': partnerName,
            },
            parse: true,
            data: Insider.fns.stringify(payload),
            success: (xhr) => {
                Insider.logger.log(xhr.response);
            },
            error: (xhr) => {
                Insider.logger.log(xhr.response);
            },
        });
    };

    self.sendDataToCRM = function () {
        const payload = {
            campaignCode: 'GRANDWORLD2023EST',
            voucherQuantity: 1,
            reason: 'Insider - Test tích hợp tính năng phát code tự động',
            customer: {
                email: leadCampaignData.email,
                firstName: leadCampaignData.firstName,
                lastName: leadCampaignData.lastName,
                membershipTags: 'Insider',
                preferredLanguage: 'vi',
                gender: 'M'
            },
            source: 'Insider'
        };

        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/vinpearlvn/send-user-coupon',
            data: JSON.stringify(payload),
            success(result) {
                Insider.logger.log(' send user coupon response 2', result.response);
            },
            error(error) {
                Insider.logger.log(`Throw error while sent send user coupon 2 request! 
                            Variation: ${ variationId }. Error Message: ${ error }`);
            }
        });
    };

    return variationId & self.init();
})({});
/* OPT-120812 END */