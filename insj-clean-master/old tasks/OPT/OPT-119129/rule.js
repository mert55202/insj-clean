var builderId = isMobile ? 1557 : 1556;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

Insider.fns.onElementLoaded('.ins-counter', function () {
    Insider.dom('.ins-preview-wrapper-' + variationId);
}).listen();