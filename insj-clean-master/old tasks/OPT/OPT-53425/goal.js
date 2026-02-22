/* OPT-53425 Start */
Insider.__external.sendCustomGoal = function (builderId, goalId, checkGoalExistence) {
	var goalOfCamp = Insider.goalBuilder.getGoalBuildersByBuilderId(builderId)[goalId];
	var variationId = Insider.campaign.userSegment.get()[builderId];
	var storageNameOfGoal = 'sp-goal-' + variationId + '-' + goalId;

	if (typeof goalOfCamp === 'undefined' ||
		(checkGoalExistence && Insider.storage.get(storageNameOfGoal, 'localStorage', true) !== null)) {
		return false;
	}

	goalOfCamp.goalList[0]['selectorString'] = 'true';
	Insider.goalBuilder.addGoalTracking();
};
/* OPT-53425 End */

/* OPT-53425 Start */
Insider.__external.sendCustomGoalforOPT53425 = function (builderId) {
	'use strict';

	var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
	var categoryPageViewGoal = 34;
	var pdpViewGoal = 35;
	var addToCartGoal = 36;

	if (Insider.systemRules.call('isOnCategoryPage')) {
		Insider.__external.sendCustomGoal(builderId, categoryPageViewGoal, true);
	} else if (Insider.systemRules.call('isOnProductPage')) {
		Insider.__external.sendCustomGoal(builderId, pdpViewGoal, true);
	}

	Insider.eventManager.once('click.add:to:cart:' + variationId, '.CPSubcatProduct-cta, .PDPHeaderCommonCTA-btn:first',
		function () {
			Insider.__external.sendCustomGoal(builderId, addToCartGoal, true);
		});

	return true;
};

true;
/* OPT-53425 End */

new Insider.__external.sendCustomGoalforOPT53425(); /* OPT-53425 */