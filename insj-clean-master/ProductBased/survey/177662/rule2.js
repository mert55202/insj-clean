/* OPT-177662 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1919 : 1921;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'ins-survey-answers-177662';
    const isFirstVariation = Insider.campaign.getFirstVariationByBuilderId(builderId).vi === Number(variationId);
    let selectors = {};

    if (isFirstVariation) {
        selectors = {
            firstQuestion: `.ins-preview-wrapper-${ variationId } input[name="ins-linear-radio"]:checked`,
            secondQuestion: `.ins-preview-wrapper-${ variationId } [data-insider-slide="1"] input:checked`,
            thirdQuestion: `.ins-preview-wrapper-${ variationId } ${ isMobile ? '#ins-question-1059359077733 input[name="ins-option"]:checked' : 'input[name="ins-option-page-8434786421170"]:checked' }`,
            submitButton: `.ins-preview-wrapper-${ variationId } ${ isMobile ? '#link-button-1059359077733' : '#link-button-8434786421170' }`,
            nextButton: `.ins-preview-wrapper-${ variationId } ${ isMobile ? '#link-button-7406741596772' : '#link-button-8785672077119' }`,
            secondNextButton: `.ins-preview-wrapper-${ variationId } ${ isMobile ? '#link-button-5170733970694' : '#link-button-9770979721168' }`,
        };
    } else {
        selectors = {
            firstQuestion: `.ins-preview-wrapper-${ variationId } input[name="ins-linear-radio"]:checked`,
            secondQuestion: `.ins-preview-wrapper-${ variationId }  ${ isMobile ? 'input[name="ins-option"]:checked' : 'input[name="ins-option-page-3777922346215"]:checked' }`,
            thirdQuestion: `.ins-preview-wrapper-${ variationId } ${ isMobile ? '[data-insider-slide="0"] input:checked' : 'input[name="ins-option-page-8434786421170"]:checked' }`,
            submitButton: `.ins-preview-wrapper-${ variationId } ${ isMobile ? '#link-button-1059359077733' : '#link-button-8434786421170' }`,
            nextButton: `.ins-preview-wrapper-${ variationId } ${ isMobile ? '#link-button-9341227793812' : '#link-button-1226700391814' }`,
            secondNextButton: `.ins-preview-wrapper-${ variationId } ${ isMobile ? '#link-button-0182707342962' : '#link-button-3777922346215' }`,
        };
    }

    self.init = () => {
        if (Insider.campaign.segmentRuleValid(Insider.campaign.get(variationId))) {
            self.setEvents();

            return true;
        }
    };

    self.setEvents = () => {
        const { submitButton, firstQuestion, secondQuestion, nextButton, thirdQuestion, secondNextButton } = selectors;

        Insider.eventManager.once(`${ isMobile ? 'touchend' : 'click' }.submit:button:${ variationId }`,
            `${ submitButton }, ${ nextButton }, ${ secondNextButton }`, () => {
                const oldValue = Insider.storage.localStorage.get(storageName);
                const firstAnswer = Insider.dom(firstQuestion).val();
                const secondAnswer = Insider.dom(secondQuestion).val();
                const thirdAnswer = Insider.dom(thirdQuestion).val();

                if (firstAnswer || secondAnswer || thirdAnswer) {
                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: {
                            firstAnswer: firstAnswer ?? oldValue?.firstAnswer,
                            secondAnswer: secondAnswer ?? oldValue?.secondAnswer,
                            thirdAnswer: thirdAnswer ?? oldValue?.thirdAnswer,
                        }
                    });
                }
            });
    };

    return self.init();
})({});
/* OPT-177662 END */