/* OPT-96800 START */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 1377 : 1377;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var parameters = ['nieuws', 'nouvelles', 'news'];

var sendCustomGoal = function (goalId) {
    if (typeof Insider.__external.sendCustomGoal === 'function') {
        Insider.__external.sendCustomGoal(builderId, goalId, true);
    } else {
        Insider.logger.log('sendCustomGoal is not a function');
    }
};

if (Insider.fns.hasParameter('client-advice')) {
    Insider.eventManager.once('click.advice:button:' + variationId, '.btn-send', function () {
        sendCustomGoal(55);
    });
}

if (Insider.fns.hasParameter('ronde-tafel-het-angstige-brein')) {
    Insider.eventManager.once('click.signUp:button' + variationId, '.field.text-long .button:first', function () {
        sendCustomGoal(56);
    });
}

parameters.forEach(function (parameter) {
    Insider.fns.hasParameter(parameter) && sendCustomGoal(57);
});
/* OPT-96800 END */

/* QH-111701 START */
if (Insider.storage.localStorage.get('sp-camp-' + variationId) || false) {
    Insider.utils.getDataFromDataLayer('type') === 'professional' && sendCustomGoal(58);
}

false;
/* QH-111701 END */