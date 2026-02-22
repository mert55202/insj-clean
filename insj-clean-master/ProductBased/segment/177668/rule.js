/* OPT-177668 START */
const builderId = 689;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (Insider.campaign.segmentRuleValid(Insider.campaign.get(variationId))) {
    if (Insider.fns.isObject(Insider.__external.cp)) {
        Insider.__external.cp.sendRequest();

        setTimeout(() => {
            if (Insider.__external.cp.getAttribute('c_team') === 'SoloPro') {
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
                Insider.campaign.info.show(variationId);
            }
        }, 999);
    } else {
        Insider.logger.log('[Error][OPT-177668] Contact Profile: not defined');
    }
}
/* OPT-177668 END */
