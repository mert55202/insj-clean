/* OPT-124654 START */
const builderId = 119;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const goalID = 11;

Insider.storage.localStorage.get(`sp-goal-${ variationId }-${ goalID }`);

if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
    Insider.__external.sendCustomGoal(builderId, goalID, true);
} else {
    Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
}

true;
/* OPT-124654 END */

/* OPT-124654 START */
if (Insider.systemRules.isUserLoggedIn() && Insider.storage.localStorage.get('sp-goal-303-11') === null) {
    if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
        Insider.__external.sendCustomGoal(119, 11, true);
    } else {
        Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
    }
}

true;
/* OPT-124654 END */