/* OPT-99570 START */
var builderId = 16;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

Insider.fns.onElementLoaded('.ins-preview-wrapper-' + variationId + ':visible', function () {
    var $dailyView = Insider.dom('[data-dynamic-attribute="@dailyView"]');

    isNaN(Number($dailyView.text())) ? $dailyView.text(30) : $dailyView.text(Number($dailyView.text()) * 30);
}).listen();

true;
/* OPT-99570 END */