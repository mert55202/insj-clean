/* OPT-177662 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1918 : 1920;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'ins-survey-answers-177662';

    const selectors = {
        firstQuestion: `.ins-preview-wrapper-${ variationId } input[name="ins-linear-radio"]:checked`,
        secondQuestion: `.ins-preview-wrapper-${ variationId } ${ isMobile ? 'input[name="ins-option"]:checked' : 'input[name="ins-option-page-3777922346215"]:checked' }`,
        submitButton: `.ins-preview-wrapper-${ variationId } ${ isMobile ? '#link-button-0182707342962' : '#link-button-3777922346215' }`,
        nextButton: `.ins-preview-wrapper-${ variationId } ${ isMobile ? '#link-button-9341227793812' : '#link-button-1226700391814' }`,
    };

    self.init = () => {
        if (Insider.campaign.segmentRuleValid(Insider.campaign.get(variationId))) {
            self.setEvents();

            return true;
        }
    };

    self.setEvents = () => {
        const { submitButton, firstQuestion, secondQuestion, nextButton } = selectors;

        Insider.eventManager.once(`${ isMobile ? 'touchend' : 'click' }.submit:button:${ variationId }`,
            `${ submitButton }, ${ nextButton }`, () => {
                const firstAnswer = Insider.dom(firstQuestion).val();
                const secondAnswer = Insider.dom(secondQuestion).val();

                if (secondAnswer || firstAnswer) {
                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: {
                            firstSurvey: {
                                firstAnswer,
                                secondAnswer: secondAnswer ?? ''
                            }
                        }
                    });
                }
            });
    };

    return self.init();
})({});
/* OPT-177662 END */