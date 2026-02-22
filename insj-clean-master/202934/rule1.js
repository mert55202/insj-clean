/* OPT-107158 START */
var isDesktop = Insider.browser.isDesktop();
var builderId = isDesktop ? 4959 : 4960;
/* OPT-107158 END */
/* OPT-135221 START */
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const goalIds = {
    secondGoal: 118,
    thirdGoal: 199,
};
const sendCustomGoal = (goalId) => {
    if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
        Insider.__external.sendCustomGoal(builderId, goalId, true);
    } else {
        Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
    }
};

if (Insider.utils.getDataFromIO('order', 'is_soho')) {
    if ((Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {}).joined) {
        sendCustomGoal(goalIds.thirdGoal);
    }

    sendCustomGoal(goalIds.secondGoal);
}

true;
/* OPT-135221 END */