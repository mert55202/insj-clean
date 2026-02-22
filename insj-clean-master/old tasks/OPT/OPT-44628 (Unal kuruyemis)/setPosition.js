/* eslint-disable strict */
Insider.__external.setPositionAfterInStory = function (builderId) {
    var parentSelector = '.ins-preview-wrapper';
    var inStorySelector = '.ins-instory';
    var purchaseTriggerSelector = '#ins-purchase-trigger';
    var childSelector = '';
    var isSecondCampaign = false;
    var variationId = Insider.campaign.userSegment.segments[builderId];
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var locationConfig = ((Insider.campaign.get(variationId) || {}).pageSettings || {}).locationConfig;

    if (!isControlGroup) {
        Insider.fns.onElementLoaded(purchaseTriggerSelector, function () {
            isSecondCampaign = true;
            setLocationConfig(purchaseTriggerSelector);
        }).listen();

        setTimeout(function () {
            if (!isSecondCampaign) {
                Insider.fns.onElementLoaded(inStorySelector, function () {
                    setLocationConfig(inStorySelector);
                }).listen();
            }
        }, 1500);
        setTimeout(function () {
            Insider.campaign.info.show(variationId);
        }, 2500);
    }

    var setLocationConfig = function (selector) {
        locationConfig.selectedElement = '.' + (Insider.dom(selector).parents(parentSelector)
            .first().selector.classList || [])[1];
        locationConfig.insertAction = 'after';
    };

    return isControlGroup;
};

true;