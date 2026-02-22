/* eslint-disable strict */
/* OPT-44603 Start */
var builderId = 927;
var variationId = Insider.campaign.userSegment.segments[builderId];
var campaignSelector = '.ins-preview-wrapper-' + variationId;
var headerSelector = '.cart-container';

Insider.fns.onElementLoaded(campaignSelector, function () {
    var locationConfig = ((Insider.campaign.get(variationId) || {}).pageSettings || {}).locationConfig;

    locationConfig.selectedElement = headerSelector;
    locationConfig.insertAction = 'before';

    Insider.campaign.info.show(variationId);
}).listen();

false;
/* OPT-44603 End */

/* OPT-44603 Start */
Insider.__external.SetPositionCardReminder = function (builderId) {
    var variationId = Insider.campaign.userSegment.segments[builderId];
    var campaignSelector = '.ins-preview-wrapper-' + variationId;
    var headerSelector = '.cart-container';

    Insider.fns.onElementLoaded(campaignSelector, function () {
        var locationConfig = ((Insider.campaign.get(variationId) || {}).pageSettings || {}).locationConfig;

        locationConfig.selectedElement = headerSelector;
        locationConfig.insertAction = 'before';

        Insider.campaign.info.show(variationId);
    }).listen();

    setTimeout(function () {
        Insider.campaign.info.show(variationId);
    }, 3000);
};

false;
/* OPT-44603 End */