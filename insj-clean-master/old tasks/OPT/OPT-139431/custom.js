/* OPT-139431 START */
const visibilityPercentage = 50;
const randomNumber = Insider.storage.localStorage.get('user-campaign-visibility-139431') || 0;
const goalId = randomNumber <= visibilityPercentage ? 73 : 74;

const builderId = {
    web: 931,
    tablet: 932,
    mobile: 933
}[Insider.browser.getPlatform()];

if (Insider.fns.isFunction(Insider.utils.opt.sendCustomGoal)) {
    Insider.utils.opt.sendCustomGoal(builderId, Number(goalId), true);
} else {
    Insider.logger.log('Insider.utils.opt.sendCustomGoal is not a function');
}

true;
/* OPT-139431 END */

/* OPT-139431 START */
/*var visibilityPercentage = 50;

var randomNumber = Insider.storage.localStorage.get('user-campaign-visibility-139431') || 0;

randomNumber <= visibilityPercentage;*/
/* OPT-139431 END */