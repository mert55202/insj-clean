/* OPT-147623 START */
const builderIds = [33, 34, 35, 36, 22];
const variationIds = [];
let isJoinedCampaings = false;

builderIds.forEach((builderId) => {
    variationIds.push(Insider.campaign.userSegment.segments[builderId]);
});

variationIds.forEach((variationId) => {
    if (Insider.campaign.getCampaignStorage(variationId)?.joined) {
        isJoinedCampaings = true;
    }
});

isJoinedCampaings;
/* OPT-147623 END */
/* OPT-147623 START */
const builderIds = [33, 34, 35, 36, 22];
const variationIds = [];

builderIds.forEach((builderId) => {
    variationIds.push(Insider.campaign.userSegment.segments[builderId]);
});

variationIds.some((variationId) => Insider.campaign.getCampaignStorage(variationId)?.joined);
/* OPT-147623 END */