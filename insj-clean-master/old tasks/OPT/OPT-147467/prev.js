/* OPT-134140 START */
((self) => {
    'use strict';

    const builderId = 3268;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        wrapper: `ins-preview-wrapper-${ variationId }`,
        inputErrorText: 'ins-input-error-text',
        emailInput: 'ins-dynamic-input[type="email"]',
        activeSliderPage: 'ins-slider-page[data-insider-slide="1"].ins-active-slide'
    };

    const selectors = Object.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes.wrapper } .${ classes[key] }`;

        return accumulator;
    }, {
        submitButton: '.ins-adaptive-button-container'
    });

    const config = {
        emailExistsErrorMessage: 'This email already exists.'
    };

    self.init = () => {
        const { submitButton } = selectors;

        Insider.fns.onElementLoaded(submitButton, () => {
            self.setFormAction('false');
            self.listenSubmitButton(submitButton);
            self.listenPageSlide();
        }).listen();

        return true;
    };

    self.setFormAction = (action) => {
        const { submitButton } = selectors;

        Insider.dom(submitButton).attr('data-button-action', action);
    };

    self.listenSubmitButton = (submitButton) => {
        const { emailInput } = selectors;

        Insider.eventManager.once(`click.submit:button:${ variationId }`, submitButton, () => {
            const userEmail = (Insider.dom(emailInput).val() || '').trim();

            if (Insider.fns.validateEmail(userEmail)) {
                self.sendRequestToUserEmailService('check-user-email', userEmail, (isEmailExists) => {
                    if (isEmailExists) {
                        self.showErrorMessage();
                    } else {
                        self.clickSubmitButton(false);
                    }
                });
            } else {
                self.clickSubmitButton(true);
            }
        });
    };

    self.sendRequestToUserEmailService = (routeUrl, email, callback) => {
        Insider.request.post({
            url: `https://cronus.useinsider.com/api/${ Insider.partner.name }/${ routeUrl }`,
            headers: {
                'Content-Type': 'application/json'
            },
            data: JSON.stringify({ email }),
            success: (response) => {
                callback(Insider.fns.parse(response.body || '{}').data || false);
            },
            error: (xhr) => {
                Insider.logger.log(xhr.response);
            }
        });
    };

    self.showErrorMessage = () => {
        const { emailExistsErrorMessage } = config;
        const { inputErrorText: inputErrorTextClass } = classes;
        const { emailInput, inputErrorText } = selectors;

        Insider.dom(inputErrorText).remove();

        Insider.dom(emailInput).before(`<div class="${ inputErrorTextClass }">${ emailExistsErrorMessage }</div>`);
    };

    self.clickSubmitButton = (isListenAgain) => {
        const { submitButton } = selectors;

        self.setFormAction('submitAndSlide');

        Insider.eventManager.off(`click.submit:button:${ variationId }`, submitButton);

        setTimeout(() => {
            Insider.dom(`${ submitButton } .ins-element-link`).click();

            if (isListenAgain) {
                self.setFormAction('false');
                self.listenSubmitButton(submitButton);
            }
        }, 333);
    };

    self.listenPageSlide = () => {
        const { emailInput, activeSliderPage } = selectors;

        Insider.fns.onElementLoaded(activeSliderPage, () => {
            const userEmail = (Insider.dom(emailInput).val() || '').trim();

            self.sendRequestToUserEmailService('send-user-email', userEmail, (isEmailExists) => {
                if (isEmailExists) {
                    self.showErrorMessage();
                }
            });
        }).listen();
    };

    return self.init();
})({});
/* OPT-134140 END */