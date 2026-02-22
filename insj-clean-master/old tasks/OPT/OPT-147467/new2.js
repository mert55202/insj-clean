/* OPT-147467 START */
((self) => {
    'use strict';

    const builderId = 3268;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    let hasSubmitForm = false;

    const classes = {
        wrapper: `ins-preview-wrapper-${ variationId }`,
        inputErrorText: 'ins-input-error-text',
        emailInput: 'ins-dynamic-input[type="email"]',
        phoneInput: 'ins-dynamic-input[type="tel"]',
        checkbox: 'ins-checkbox-default',
        submitButton: 'ins-adaptive-button-container'
    };

    const selectors = Insider.fns.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes.wrapper } .${ classes[key] }`;

        return accumulator;
    }, {});

    const config = {
        emailExistsErrorMessage: 'The email already exists.',
        phoneExistsErrorMessage: 'The phone number already exists.'
    };

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                Insider.fns.onElementLoaded(selectors.submitButton, () => {
                    self.setFormAction('false');
                    self.listenSubmitButton();
                }).listen();
            }

            return true;
        }
    };

    self.setFormAction = (action) => {
        Insider.dom(selectors.submitButton).attr('data-button-action', action);
    };

    self.listenSubmitButton = () => {
        const { emailInput, phoneInput, submitButton, inputErrorText, checkbox } = selectors;

        Insider.eventManager.once(`click.submit:button:${ variationId }`,
            `${ submitButton }[data-button-action="false"]`, () => {
                const userEmail = (Insider.dom(emailInput).val() || '').trim();
                const $phoneInput = Insider.dom(phoneInput);
                const phoneNumber = ($phoneInput.val() || '').trim().replaceAll(' ', '');
                const userPhone = `+${ $phoneInput.attr('data-dial-code') }${ phoneNumber }`;

                Insider.dom(inputErrorText).remove();

                hasSubmitForm = false;

                if (Insider.fns.validateEmail(userEmail) && phoneNumber.length >= 6
                    && Insider.dom(checkbox).is(':checked')) {
                    self.getUserData({ email: userEmail, phone_number: userPhone });
                } else {
                    self.setFormAction('submitAndSlide');
                    self.clickSubmitButton();
                }
            });
    };

    self.getUserData = async (userInfo) => {
        for (const info of Insider.fns.keys(userInfo)) {
            const payload = {
                partner_name: Insider.partner.name,
                attributes: [
                    'pn',
                    'em'
                ],
                events: {
                    lead_collected: {
                        params: ['campaign_id']
                    }
                }
            };

            payload[info] = userInfo[info];

            await self.sendUserContactRequest(payload, userInfo);
        }
    };

    self.sendUserContactRequest = async (payload, userInfo) => new Promise((resolve, reject) => {
        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
            headers: {
                'Content-Type': 'application/json',
            },
            data: Insider.fns.stringify(payload),
            parse: true,
            success(response) {
                const hasFilledTheForm = (response?.data?.events?.lead_collected ?? [])
                    .find((event) => event.campaign_id === Number(variationId));

                if (hasFilledTheForm) {
                    if (response?.data?.attributes?.em === userInfo.email) {
                        self.showErrorMessage('email');
                    }

                    if (userInfo.phone_number[0] === '0') {
                        userInfo.phone_number = (userInfo.phone_number.slice(1));
                    }

                    if (response?.data?.attributes?.pn === userInfo.phone_number) {
                        self.showErrorMessage('phone');
                    }

                    hasSubmitForm = true;
                } else if (payload['phone_number'] && !hasSubmitForm) {
                    self.setFormAction('submitAndSlide');

                    const $phoneInput = Insider.dom(selectors.phoneInput);
                    const phone = $phoneInput.val().trim();

                    if (phone[0] === '0') {
                        $phoneInput.val(phone.slice(1));
                    }

                    self.clickSubmitButton();
                }

                resolve(response);
            },
            error(err) {
                Insider.logger.log(err);

                reject(err);
            }
        });
    });

    self.clickSubmitButton = () => {
        Insider.dom(`${ selectors.submitButton } .ins-element-link`).click();

        setTimeout(() => {
            self.setFormAction('false');
        }, 200);
    };

    self.showErrorMessage = (errorType) => {
        const { emailExistsErrorMessage, phoneExistsErrorMessage } = config;
        const { inputErrorText: inputErrorTextClass } = classes;
        const { emailInput, phoneInput, inputErrorText } = selectors;

        const errorConfig = {
            email: {
                location: emailInput,
                message: emailExistsErrorMessage
            },
            phone: {
                location: phoneInput,
                message: phoneExistsErrorMessage
            }
        }[errorType];

        const errorLocation = errorConfig.location;
        const errorMessage = errorConfig.message;

        Insider.dom(`${ inputErrorText }:contains(${ errorMessage })`).remove();
        Insider.dom(errorLocation).before(`<div class="${ inputErrorTextClass }">${ errorMessage }</div>`);
    };

    return self.init();
})({});
/* OPT-147467 END */