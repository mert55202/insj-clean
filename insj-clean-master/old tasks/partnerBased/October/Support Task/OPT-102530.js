/* OPT-102530 START */
var builderId = 428;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var surveyCampaignVariationId = 741;

Insider.eventManager.once('click.next:button:' + variationId, '#button-7406741596772', function () {
    var checkedOption = Insider.dom('.ins-survey-selection-checked');

    if (checkedOption.exists() && checkedOption.children('input').nodes[0].value === 'Bulamadım') {
        Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
        Insider.campaign.info.show(variationId);

        Insider.dom('.ins-preview-wrapper-' + surveyCampaignVariationId).remove();
    }
});

false;
/* OPT-102530 END */