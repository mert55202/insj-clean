/* OPT-176119 START */
((self) => {
    'use strict';

    const builderId = 128;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const storageName = 'ins-submitted-forms-1761194';

    const selectors = {
        subscribeSubmitButton: '#mc4wp-form-1502247626198-0 input[type="submit"]',
        subscribeEmailInput: '#mc4wp-form-1502247626198-0 input[type="email"]',
        signUpEmailInput: '#register_side #reg_emailreg',
        signUpPasswordInput: '#register_side #reg_passwordreg',
        signUpBirthDayInput: '#register_side #reg_birthdayreg',
        signUpSubmitButton: '#register_side input[type="submit"]',
        leadCollectionSubmitButton: `.ins-preview-wrapper-${ variationId } .ins-element-link.ins-sample-element-children`,
        leadInputs: `.ins-preview-wrapper-${ variationId } input:visible`
    };

    self.init = () => {
        if (variationId && self.checkUserData()) {
            self.setEvents();
        }

        return true;
    };

    self.checkUserData = () => {
        let email = false;
        let phoneNumber = false;

        if (Insider.fns.isObject(Insider.__external.cp)) {
            email = Insider.__external.cp.getAttribute('em');
            phoneNumber = Insider.__external.cp.getAttribute('pn');
        } else {
            Insider.logger.log('[Error][OPT-XXX] Contact Profile: not defined');
        }

        return !email && !phoneNumber;
    };

    self.setEvents = () => {
        const { subscribeSubmitButton, subscribeEmailInput, signUpSubmitButton, signUpEmailInput,
            signUpPasswordInput, signUpBirthDayInput, leadCollectionSubmitButton } =  selectors;

        Insider.eventManager.once(`click.subscribe:button:${ variationId }`,
            `${ subscribeSubmitButton }, ${ signUpSubmitButton }, ${ leadCollectionSubmitButton }`, (event) => {
                if (Insider.dom(event.currentTarget).attr('id') === subscribeSubmitButton.substring(1)) {
                    if (emailRegex.test(Insider.dom(subscribeEmailInput).val().trim())) {
                        self.setStorage();
                    }
                } else if (Insider.dom(event.currentTarget).attr('id') === signUpSubmitButton.substring(1)) {
                    if (emailRegex.test(Insider.dom(signUpEmailInput).val().trim()) &&
                    Insider.dom(signUpPasswordInput).val() && Insider.dom(signUpBirthDayInput).val()) {
                        self.setStorage();
                    }
                } else {
                    let allValid = true;

                    Insider.dom(selectors.leadInputs).each(function () {
                        const $input = $(this);

                        if ($input.prop('required')) {
                            const value = $input.val().trim();

                            if (!value) {
                                allValid = false;
                            }

                            if ($input.attr('type') === 'email' && !emailRegex.test(value)) {
                                allValid = false;
                            }
                        }
                    });

                    if (allValid) {
                        self.setStorage();
                    }
                }
            });
    };

    self.setStorage = () => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: true
        });
    };

    return self.init();
})({});
/* OPT-176119 END */