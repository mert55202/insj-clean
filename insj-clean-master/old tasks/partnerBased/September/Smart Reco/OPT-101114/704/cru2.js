var builderId = 91;
var variationId = Insider.campaign.userSegment.segments[builderId];
var campaign = Insider.campaign.get(variationId);
var appendingElementSelector = '.news';

Insider.fns.onElementLoaded(appendingElementSelector, function () {
    campaign.pageSettings.locationConfig.insertAction = 'after';
    campaign.pageSettings.locationConfig.selectedElement = appendingElementSelector;
}).listen();

true;