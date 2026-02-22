/* OPT-131211 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 621 : 603;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'ins-survey-answers-131211';

    const selectors = {
        previewWrapper: `.ins-preview-wrapper-${ variationId }`,
        nextButton: '.ins-adaptive-button-fixed:contains(Next)',
    };

    const answers = Insider.storage.localStorage.get(storageName) || {
        'Page 4': '',
        'Page 7': ''
    };

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            Insider.fns.onElementLoaded(selectors.previewWrapper, self.setEventListener).listen();
        }
    };

    self.setEventListener = () => {
        const { previewWrapper, nextButton } = selectors;
        const eventType = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once( `${ eventType }.click:next:button-${ variationId }`,
            `${ previewWrapper } ${ nextButton }`, (event) => {
                const $sliderPage = Insider.dom(event.target).closest('.ins-slider-page');
                const sliderPageName = $sliderPage.attr('data-element-name');

                if (sliderPageName === 'Page 4' || sliderPageName === 'Page 7') {
                    answers[sliderPageName] = $sliderPage.find('.ins-survey-selection-checked').index() + 1;

                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: answers,
                        expires: 365
                    });
                }
            });
    };

    self.init();
})({});

true;
/* OPT-131211 END */

((Insider.storage.localStorage.get('ins-survey-answers-131211') || {})['Page 4'] || '') === 1; /* OPT-131211 */
((Insider.storage.localStorage.get('ins-survey-answers-131211') || {})['Page 4'] || '') === 2; /* OPT-131211 */
((Insider.storage.localStorage.get('ins-survey-answers-131211') || {})['Page 4'] || '') === 3; /* OPT-131211 */
((Insider.storage.localStorage.get('ins-survey-answers-131211') || {})['Page 4'] || '') === 4; /* OPT-131211 */
((Insider.storage.localStorage.get('ins-survey-answers-131211') || {})['Page 4'] || '') === 5; /* OPT-131211 */

((Insider.storage.localStorage.get('ins-survey-answers-131211') || {})['Page 7'] || '') === 1; /* OPT-131211 */
((Insider.storage.localStorage.get('ins-survey-answers-131211') || {})['Page 7'] || '') === 2; /* OPT-131211 */
((Insider.storage.localStorage.get('ins-survey-answers-131211') || {})['Page 7'] || '') === 3; /* OPT-131211 */
