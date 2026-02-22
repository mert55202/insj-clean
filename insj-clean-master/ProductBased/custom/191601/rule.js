/* OPT-191601 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 4734 : 4735;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-survey-answers-${ variationId }`;

    const config = {
        correctAnswers: ['T-shirt', 'Her gün ', 'Her gün', 'Evet ', 'Şekerleme ', 'Yoğurt '],
        triggerBuilderIds: [4736, 4737, 4738, 4739],
    };

    const selectors = {
        nextButton: `.ins-preview-wrapper-${ variationId } .ins-element-link`,
        firstQuestion: isDesktop ? 'input[name="ins-option-page-7406741596772"]:checked' :
            '#ins-wrap-question-7406741596772 [name="ins-option"]:checked',
        secondQuestion: isDesktop ? 'input[name="ins-option-page-1476716121869"]:checked' :
            '#ins-wrap-question-1472654877217 [name="ins-option"]:checked',
        thirdQuestion: isDesktop ? 'input[name="ins-option-page-6441757117361"]:checked' :
            '#ins-wrap-question-2649658177713 [name="ins-option"]:checked',
        fourthQuestion: isDesktop ? 'input[name="ins-option-page-1744617616181"]:checked' :
            '#ins-wrap-question-8661241747017 [name="ins-option"]:checked',
        fifthQuestion: isDesktop ? 'input[name="ins-option-page-1796126171643"]:checked' :
            '#ins-wrap-question-8716756273418 [name="ins-option"]:checked',
    };

    self.init = () => {
        if ((variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            if (!Insider.campaign.isControlGroup(variationId) ) {
                self.setEvents();
            }

            return true;
        }
    };

    self.setEvents = () => {
        const { nextButton, firstQuestion, secondQuestion, thirdQuestion, fourthQuestion, fifthQuestion } = selectors;
        const { triggerBuilderIds, correctAnswers } = config;

        Insider.eventManager.once(`click.next:button:${ variationId }`, nextButton, () => {
            const oldValue = Insider.storage.localStorage.get(storageName);
            const firstAnswer = Insider.dom(firstQuestion).val();
            const secondAnswer = Insider.dom(secondQuestion).val();
            const thirdAnswer = Insider.dom(thirdQuestion).val();
            const fourthAnswer = Insider.dom(fourthQuestion).val();
            const fifthAnswer = Insider.dom(fifthQuestion).val();

            if (firstAnswer || secondAnswer || thirdAnswer || fourthAnswer || fifthAnswer) {
                Insider.storage.localStorage.set({
                    name: storageName,
                    value: {
                        firstAnswer: firstAnswer ?? oldValue?.firstAnswer,
                        secondAnswer: secondAnswer ?? oldValue?.secondAnswer,
                        thirdAnswer: thirdAnswer ?? oldValue?.thirdAnswer,
                        fourthAnswer: fourthAnswer ?? oldValue?.fourthAnswer,
                        fifthAnswer: fifthAnswer ?? oldValue?.fifthAnswer,
                    }
                });
            }

            if (fifthAnswer) {
                const answers = Insider.storage.localStorage.get(storageName);
                const correctCount = Insider.fns.keys(answers).filter((ans) =>
                    Insider.fns.has(correctAnswers, answers[ans])).length;
                let index;

                if (correctCount === 5) {
                    index = 0;
                } else if (correctCount === 4) {
                    index = 1;
                } else if (correctCount === 3) {
                    index = 2;
                } else {
                    index = 3;
                }

                Insider.campaign.webInfo.clearVisibleCampaignsByType('ON-PAGE');
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
                Insider.campaign.info.show(
                    Insider.campaign.userSegment.getActiveVariationByBuilderId(triggerBuilderIds[index])
                );
            }
        });
    };

    return self.init();
})({});
/* OPT-191601 END */