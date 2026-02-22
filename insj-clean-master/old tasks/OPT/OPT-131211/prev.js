/* OPT-131140 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 621 : 603;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const selectors = {
        wrapper: `.ins-preview-wrapper-${ variationId }`,
        nextButtonQuestionFour: isMobile ? '#editable-button-4241786875944' : '#editable-button-9719752176398',
        buttonWrapperQuestionFour: '#link-button-9719752176398',
        nextButtonQuestionSeven: isMobile ? '#editable-button-9866178433505' : '#editable-button-2089786195150',
        buttonWrapperQuestionSeven: '#link-button-2089786195150',
        answers: '.ins-survey-selection-row',
        answerClass: 'ins-survey-selection-checked'
    };

    self.init = () => {
        if (variationId) {
            Insider.eventManager.once( `click.click:question:answer-${ variationId }`, selectors.wrapper, (element) => {
                const { nextButtonQuestionFour, buttonWrapper, answers, nextButtonQuestionSeven,
                    buttonWrapperQuestionSeven } = selectors;

                if ((element.target === Insider.dom(nextButtonQuestionFour).nodes[0] ||
                    element.target === Insider.dom(buttonWrapper).nodes[0]) &&
                        Insider.dom(Insider.dom(answers).nodes[12]).hasClass(selectors.answerClass)) {
                    self.setLocalStorage('fourth');
                } else if ((element.target === Insider.dom(nextButtonQuestionSeven).nodes[0] ||
                    element.target === Insider.dom(buttonWrapperQuestionSeven).nodes[0]) &&
                        Insider.dom(Insider.dom(answers).nodes[24]).hasClass(selectors.answerClass)) {
                    self.setLocalStorage('seventh');
                }
            });
        }
    };

    self.setLocalStorage = (questionNumber) => {
        Insider.storage.localStorage.set({
            name: `ins-${ questionNumber }-question-131140`,
            value: true,
            expires: 365
        });
    };

    self.init();
})({});

true;
/* OPT-131140 END */