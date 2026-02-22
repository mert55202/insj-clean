// /* eslint-disable strict */
// var builderId = 165;
// var variationId = Insider.campaign.userSegment.segments[builderId];
// var selectedElement = 'default';
// var insertAction = '';
// var selectors = {
//     purchaseTrigger: '#ins-purchase-trigger',
//     inStory: '.ins-instory'
// };

// var getSelectedElement = function (element) {
//     return '.' + (Insider.dom(element).parents('.ins-preview-wrapper').first().selector.classList || [])[1];
// };

// setTimeout(function () {
//     if (Insider.dom(selectors.purchaseTrigger).exists()) {
//         selectedElement = getSelectedElement(selectors.purchaseTrigger);
//         insertAction = 'after';
//     } else if (Insider.dom(selectors.inStory).exists()) {
//         selectedElement = getSelectedElement(selectors.inStory);
//         insertAction = 'after';
//     }

//     if (insertAction !== '') {
//         Insider.__external.changeLocationConfig({
//             builderId: builderId,
//             selectedElement: selectedElement,
//             insertAction: insertAction
//         });
//     }

//     Insider.campaign.info.show(variationId);
// }, 5000);

// false;

/* OPT-85315 START */
var selector = '.news-article__heading h1';

Insider.fns.onElementLoaded(selector, function () {
    var builderId = 18;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    if (Insider.fns.isFunction(Insider.__external.changeLocationConfig) && variationId) {
        Insider.__external.changeLocationConfig({
            builderId: builderId,
            selectedElement: selector,
            insertAction: 'after'
        });

        Insider.campaign.info.show(variationId);
    }
}).listen();

false;
/* OPT-85315 END */
