/* OPT-148165 START */
const builderId = Insider.browser.isDesktop() ? 3061 : 3060;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const goalIds = [95, 97, 99];
let getGoalStatus = (Insider.storage.localStorage.get(`sp-goal-${ variationId }-${ goalIds[0] }`))?.goalType === 'join';

if (variationId) {
    if (!Insider.campaign.isControlGroup(variationId)) {
        Insider.eventManager.once(`click.send:goal:${ variationId }`, '.robotimg', () => {
            Insider.utils.opt.sendCustomGoal(builderId, goalIds[0], true);

            getGoalStatus = (Insider.storage.localStorage.get(`sp-goal-${ variationId }-${ goalIds[0] }`))
                ?.goalType === 'join';
        });

        if (Insider.systemRules.call('isOnAfterPaymentPage') && getGoalStatus) {
            Insider.utils.opt.sendCustomGoal(builderId, goalIds[2], true);
        }

        Insider.eventManager.once(`click.send:cart:goal:${ variationId }`, '#addToCartButton', () => {
            if (getGoalStatus) {
                Insider.utils.opt.sendCustomGoal(builderId, goalIds[1], true);
            }
        });
    }

    true;
}
/* OPT-148165 END */