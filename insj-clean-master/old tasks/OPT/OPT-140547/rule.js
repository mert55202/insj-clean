/* OPT-140547 START */
var conflictedCampaignIds = [
    2548,
    2549,
    2566,
    2569,
    2556,
    2557,
    2558,
    2559
];
var shownCampaigns = Insider.campaign.shownCampaigns;

var isConflictedCampaignExists = conflictedCampaignIds.some(function (id) {
    return Insider.fns.keys(shownCampaigns).some(function (shownId) {
        return (Insider.campaign.userSegment.getActiveVariationByBuilderId(id) || 0) === shownCampaigns[shownId].id;
    });
});

!isConflictedCampaignExists;
/* OPT-140547 END */

/* OPT-140547 START */
var shownCampaigns = Insider.campaign.shownCampaigns;

var isThereAnyOnpageTrigger = Insider.fns.keys(shownCampaigns).some(function (campaign) {
    return (shownCampaigns[campaign].pa === 'shopping-trigger' || shownCampaigns[campaign].pa === 'purchase-trigger') &&
        shownCampaigns[campaign]['_onPage'];
});

!isThereAnyOnpageTrigger;
/* OPT-140547 END */


/* OPT-140547 START */
var conflictKeyword = 'onpageTriggerConflict';
var isConflictedCampaignExist = !!Insider.__external[conflictKeyword];

Insider.__external[conflictKeyword] = true;

!isConflictedCampaignExist;
/* OPT-140547 END */

/* OPT-140547 START */
var shownCampaigns = Insider.campaign.all;
var filtered = [];

Insider.fns.keys(shownCampaigns).forEach(function (campaign) {
    if ((shownCampaigns[campaign].pa === 'shopping-trigger' || shownCampaigns[campaign].pa === 'purchase-trigger') && shownCampaigns[campaign]['_onPage']) {
        //console.log(Insider.campaign.getBuilderIdByVariationId(campaign.id))
        console.log(1)
        filtered.push(shownCampaigns[campaign])
    }
});
/* OPT-140547 END */

var keyword = 'blabla'

Insider.__external[keyword]



/* OPT-140547 START */
var conflictKeyword = 'onpageTriggerConflict';
var isConflictedCampaignExist = !!Insider.__external[conflictKeyword];

Insider.__external[conflictKeyword] = true;

!isConflictedCampaignExist;
/* OPT-140547 END */