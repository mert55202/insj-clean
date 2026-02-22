/* OPT-180425 START */
((self) => {
    'use strict';

    const builderId = 489;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'ins-survey-answers-180425';
    const previewWrapper = `.ins-preview-wrapper-${ variationId }`;

    const selectors = {
        firstQuestion: `${ previewWrapper } #ins-question-7406741596772 [name="ins-option"]:checked`,
        secondQuestion: `${ previewWrapper } #ins-question-1429644171732 [name="ins-option"]:checked`,
        thirdQuestion: `${ previewWrapper } #ins-email-2816042873494`,
        submitButton: `${ previewWrapper } #link-button-2816042873494`,
        nextButton: `${ previewWrapper } #link-button-7406741596772`,
        secondNextButton: `${ previewWrapper } #link-button-1429644171732`,
    };

    self.init = () => {
        if (variationId && (Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            self.setEvents();

            return true;
        }
    };

    self.setEvents = () => {
        const { submitButton, firstQuestion, secondQuestion, nextButton, thirdQuestion, secondNextButton } = selectors;

        Insider.eventManager.once(`touchend.submit:button:${ variationId }`,
            `${ submitButton }, ${ nextButton }, ${ secondNextButton }`, () => {
                const oldValue = Insider.storage.localStorage.get(storageName);
                const firstAnswer = Insider.dom(firstQuestion).val();
                const secondAnswer = Insider.dom(secondQuestion).val();
                const thirdAnswer = Insider.dom(thirdQuestion).val();
                const isEmailValid = Insider.fns.validateEmail(thirdAnswer);

                if (firstAnswer || secondAnswer || (thirdAnswer && isEmailValid)) {
                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: {
                            firstAnswer: firstAnswer ?? oldValue?.firstAnswer,
                            secondAnswer: secondAnswer ?? oldValue?.secondAnswer,
                        }
                    });

                    if (thirdAnswer ?? oldValue?.thirdAnswer) {
                        if (isEmailValid) {
                            window.insider_object.user.email = thirdAnswer ?? oldValue?.thirdAnswer;

                            setTimeout(() => {
                                Insider.campaign.info.storeCloseLog(variationId);

                                Insider.eventManager.dispatch('init-manager:re-initialize');
                            }, 1000);
                        }
                    }

                    self.updateAttributes();
                }
            });
    };

    self.updateAttributes = () => {
        const storageValue = Insider.storage.localStorage.get(storageName);

        const payload = {
            partner: Insider.partner.name,
            source: Insider.browser.getPlatform(),
            users: [{
                insider_id: Insider.getUserId(),
                attributes: {
                    c_skin_type: storageValue?.firstAnswer,
                    c_skin_need: storageValue?.secondAnswer
                }
            }]
        };

        Insider.request.post({
            url: 'https://unification.useinsider.com/api/attribute/v2/update',
            data: Insider.fns.stringify(payload),
            success: () => {
                Insider.logger.log('Attributes are updated!');
            },
            error: () => {
                Insider.logger.log('There was an error updating the attributes');
            },
        });
    };

    return self.init();
})({});
/* OPT-180425 END */