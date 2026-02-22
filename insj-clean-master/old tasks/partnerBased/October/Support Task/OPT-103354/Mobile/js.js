/* OPT-98937 START */
var previewWrapperSelector = '.ins-preview-wrapper-' + camp.id;
var cloneInputClassName = 'ins-clone-input';
var thirdPageSelector = '.ins-slider-page[data-element-name=Page 3]';
var lastPageQuestionSelector = '.ins-slider-page[data-element-name=Page 4] .ins-element-question';
var $lastPageQuestion = Insider.dom(lastPageQuestionSelector).hide().clone();
var pageButtonSelector = '.ins-slider-page .ins-adaptive-button-container div';
var surveyPageSelector = '.ins-slider-page.ins-element-wrap.ins-survey-page';

Insider.fns.isFunction(Insider.__external.setSurveyOPT68813) && Insider.__external.setSurveyOPT68813();
Insider.dom(previewWrapperSelector + ' .ins-footer-image , .' + cloneInputClassName).remove();
Insider.dom($lastPageQuestion.addClass(cloneInputClassName))
    .insertAfter(Insider.dom(thirdPageSelector + ' .ins-element-question'));
Insider.dom(previewWrapperSelector + ' .ins-slider-page[data-element-name=Page 4], ' + thirdPageSelector)
    .find('.ins-survey-holder').attr('style', 'min-height:unset !important;');
Insider.dom(previewWrapperSelector + ' #ins-survey-questionnaire')
    .after('<div class="ins-footer-image" style="border-radius: 0px 0px 10px 10px !important;"></div>');

$lastPageQuestion.show();

Insider.eventManager.once('input.ins:question:' + camp.id, '.' + cloneInputClassName, function () {
    Insider.dom(lastPageQuestionSelector + ' input')
        .val(Insider.dom('.' + cloneInputClassName).find('input').val());
});

Insider.eventManager.once('click.ins:submit:' + camp.id, pageButtonSelector,
    function () {
        Insider.eventManager.off('click.ins:submit:' + camp.id, pageButtonSelector);

        var pageIndex = 0;

        Insider.__external.intervalControlOPT68813 = setInterval(function () {
            if (pageIndex > 3) {
                clearInterval(Insider.__external.intervalControlOPT68813);
            }

            Insider.dom(surveyPageSelector).removeClass('ins-active-slide');
            Insider.dom(surveyPageSelector + ':eq(' + pageIndex + ')').addClass('ins-active-slide');
            Insider.dom('.ins-adaptive-button-container div:eq(' + pageIndex + ')').click();

            pageIndex++;
        }, 2000);

        Insider.dom('.ins-preview-wrapper-' + camp.id + ' , #ins-frameless-overlay[data-camp-id=' + camp.id + ']')
            .hide();
    });
/* OPT-98937 END */