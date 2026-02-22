/* OPT-121115 START */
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
/* OPT-121115 END */

/* OPT-129214 START */
if (Insider.systemRules.call('isOnAfterPaymentPage')) {
    const transactionData = (Insider.utils.getDataFromIO('transaction', 'line_items', [])[0] || {}).custom || {};

    setTimeout(function () {
        Insider.track('events', [{
            'event_name': 'custom_purchase',
            "event_params": {
                'custom': {
                    'dollor_cost_averaging': transactionData.dollor_cost_averaging || false,
                    'lump_sum': transactionData.lump_sum || false,
                    'src': window.location.host
                }
            }
        }]);
    }, 500);
}
/* OPT-129214 END */