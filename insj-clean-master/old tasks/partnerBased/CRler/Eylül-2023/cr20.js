/* OPT-102983 START */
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
/* OPT-102983 END */
/* OPT-106894 START */
Insider.__external.hasMembershipOPT106894 = function(membershipType) {
    var storageName = 'ins-membership-106894';
    var membership = 'accountinformation > div > div.col-12.ng-star-inserted > div > .TitleHead:eq(0) ';

    Insider.fns.onElementLoaded(membership, function() {
        Insider.storage.localStorage.set({
            name: storageName,
            value: Insider.dom(membership).text().trim(),
            expires: 30
        });
    }).listen();

    return (Insider.storage.localStorage.get(storageName) || '').indexOf(membershipType) > -1;
};
/* OPT-106894 END */

/* OPT-137293 START */
Insider.fns.onElementLoaded('#insider-worker', () => {
    Insider.dom('#insider-worker').attr('title', 'empty');
}).listen();
/* OPT-137293 END */