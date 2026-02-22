Insider.dom('.products__no-result').exists(); /* OPT-117733 */


/* OPT-101065 START */
if (typeof Insider.__external.sendCustomGoal === 'function') {
    var isOnMainPage = Insider.systemRules.call('isOnMainPage');
    var isOnProductPage = Insider.systemRules.call('isOnProductPage');

    if (isOnMainPage || isOnProductPage) {
        var backToTopButtonSelector = '#btn-back-to-top';
        var builderId = Insider.browser.isMobile() ? 1315 : 1314;
        var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
        var eventName = isOnMainPage ? 'main:page' : 'article:page';
        var goalId = isOnMainPage ? 123 : 124;

        Insider.eventManager.once('click.back:to:top:' + eventName + ':' + variationId,
            backToTopButtonSelector, function () {
                Insider.__external.sendCustomGoal(builderId, goalId, true);
            });
    }

    true;
} else {
    Insider.logger.log('sendCustomGoal is not a function');
}
/* OPT-101065 END */