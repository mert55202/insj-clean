/* OPT-96800 START */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 1355 : 1354;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var parameters = ['nieuws', 'nouvelles', 'news'];

/* OPT-103672 START */
var showCampaign = function () {
    Insider.campaign.custom.show(variationId);
};
/* OPT-103672 END */

var sendCustomGoal = function (goalId) {
    if (!Insider.campaign.isControlGroup(variationId)) { /* OPT-103672 */
        if (typeof Insider.__external.sendCustomGoal === 'function') {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    }
};

if (Insider.fns.hasParameter('client-advice')) {
    Insider.eventManager.once('click.advice:button:' + variationId, '.btn-send', function () {
        showCampaign(); /* OPT-103672 */
        sendCustomGoal(55);
    });
}

if (Insider.fns.hasParameter('ronde-tafel-het-angstige-brein')) {
    Insider.eventManager.once('click.signUp:button' + variationId, '.field.text-long .button:first', function () {
        showCampaign(); /* OPT-103672 */
        sendCustomGoal(56);
    });
}

parameters.forEach(function (parameter) {
    Insider.fns.hasParameter(parameter) && showCampaign() && sendCustomGoal(57); /* OPT-103672 */
});

Insider.utils.getDataFromDataLayer('type') === 'professional' && showCampaign() && sendCustomGoal(58); /* OPT-103672 */

false; /* OPT-103672 */
/* OPT-96800 END */