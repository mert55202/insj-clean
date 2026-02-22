/* OPT-147467 START */
((self) => {
    'use strict';

    const builderId = 3268;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        wrapper: `ins-preview-wrapper-${ variationId }`,
        inputErrorText: 'ins-input-error-text',
        emailInput: 'ins-dynamic-input[type="email"]',
        phoneInput: 'ins-dynamic-input[type="tel"]',
        activeSliderPage: 'ins-slider-page[data-insider-slide="1"].ins-active-slide'
    };

    const selectors = Insider.fns.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes.wrapper } .${ classes[key] }`;

        return accumulator;
    }, {
        submitButton: '.ins-adaptive-button-container'
    });

    const config = {
        emailExistsErrorMessage: 'The email already exists.',
        phoneExistsErrorMessage: 'The phone number already exists.'
    };

    self.init = () => {
        const { submitButton } = selectors;

        Insider.fns.onElementLoaded(submitButton, () => {
            self.setFormAction('false');
            self.listenSubmitButton();
        }).listen();

        return true;
    };

    self.setFormAction = (action) => {
        const { submitButton } = selectors;

        Insider.dom(submitButton).attr('data-button-action', action);
    };

    self.listenSubmitButton = () => {
        const { emailInput, phoneInput, submitButton } = selectors;

        Insider.eventManager.once(`click.submit:button:2:${ variationId }`, submitButton, () => {
            const userEmail = (Insider.dom(emailInput).val() || '').trim();
            const $phoneInput = Insider.dom(phoneInput);
            const phoneNumber = ($phoneInput.val() || '').trim().replaceAll(' ', '');
            const userPhone = `+${ $phoneInput.attr('data-dial-code') }${ phoneNumber }`;

            debugger;

            if (Insider.fns.validateEmail(userEmail) && phoneNumber.length >= 6) {
                self.getUserData(userEmail, userPhone);
            } else {
                self.setFormAction('submitAndSlide');
                Insider.dom(`${ selectors.submitButton } .ins-element-link`).click();
            }
        });
    };

    self.getUserData = (email, phone) => {
        debugger;
        const payload = {
            partner: Insider.partner.name,
            sources: [
                'last'
            ],
            identifiers: {
                em: email,
                pn: phone
            },
            attributes: [
                '*'
            ],
            events: {
                start_date: 1,
                end_date: 1704724441532,
                wanted: [
                    {
                        event_name: 'lead_collected',
                        params: [
                            'campaign_id'
                        ]
                    }
                ]
            }
        };

        Insider.request.post({
            url: 'https://atrium.useinsider.com/api/contact/v1/profile',
            headers: {
                'Content-Type': 'application/json',
                'x-ins-namespace': 'infra-3631'
            },
            data: Insider.fns.stringify(payload),
            parse: true,
            success(response) {
                const hasFilledTheForm = (((response || {}).events || {}).lead_collected || [])
                    .find((event) => event.campaign_id === variationId);

                if (hasFilledTheForm) {
                    if (((response || {}).attributes || {}).em === email) {
                        self.showErrorMessage('email');
                    }

                    if (((response || {}).attributes || {}).pn === phone) {
                        self.showErrorMessage('phone');
                    }
                } else {
                    self.setFormAction('submitAndSlide');
                    Insider.dom(`${ selectors.submitButton } .ins-element-link`).click();
                }

                console.log(response.data)
            },
            error(err) {
                Insider.logger.log(err);
            }
        });
    };

    self.showErrorMessage = (errorType) => {
        const { emailExistsErrorMessage, phoneExistsErrorMessage } = config;
        const { inputErrorText: inputErrorTextClass } = classes;
        const { emailInput, phoneInput, inputErrorText } = selectors;
        let errorLocation;
        let errorMessage;

        if (errorType === 'email') {
            errorLocation = emailInput;
            errorMessage = emailExistsErrorMessage;
        } else {
            errorLocation = phoneInput;
            errorMessage = phoneExistsErrorMessage;
        }

        Insider.dom(inputErrorText).remove();

        Insider.dom(errorLocation).before(`<div class="${ inputErrorTextClass }">${ errorMessage }</div>`);
    };

    return self.init();
})({});
/* OPT-147467 END */