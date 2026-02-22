/* OPT-121127 START */
var builderId = 1361;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

Insider.eventManager.once('change.action:search:' + variationId, '[name="search"]', function (event) {
    if (event.target.value === 'bravecto') {
        Insider.campaign.info.show(variationId);
    }
});

false;
/* OPT-121127 END */