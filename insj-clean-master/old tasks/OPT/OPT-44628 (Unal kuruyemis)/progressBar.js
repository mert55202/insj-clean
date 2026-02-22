/* eslint-disable strict */
var builderId = 60;
var variationId = Insider.campaign.userSegment.segments[builderId];
var selectedElement = 'default';
var insertAction = '';
var selectors = {
    countDownContainer: '.ins-countdown-container',
    inStory: '.ins-instory'
};

var getSelectedElement = function (element) {
    return '.' + (Insider.dom(element).parents('.ins-preview-wrapper').first().selector.classList || [])[1];
};

setTimeout(function () {
    if (Insider.dom(selectors.inStory).exists()) {
        selectedElement = getSelectedElement(selectors.inStory);
        insertAction = 'after';
    } else if (Insider.dom(selectors.countDownContainer).exists()) {
        selectedElement = getSelectedElement(selectors.countDownContainer);
        insertAction = 'before';
    }

    if (insertAction !== '') {
        Insider.__external.changeLocationConfig({
            builderId: builderId,
            selectedElement: selectedElement,
            insertAction: insertAction
        });
    }

    Insider.campaign.info.show(variationId);
}, 3500);

false;

