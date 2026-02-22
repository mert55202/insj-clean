/* OPT-61010 START */
var builderId = Insider.browser.isMobile() ? 22 : 21;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

Insider.eventManager.once('click.ins:sign:in:' + variationId, '.ins-sign-in-61010', function () {
    Insider.dom('.navbar__btn.navbar__subscribe-btn').click();
});

Insider.eventManager.once('click.ins:register:' + variationId, '.register-layout .auth__cta', function () {
    setTimeout(function () {
        Insider.fns.onElementLoaded('.user-preferences-modal-content', function () {
            if (Insider.systemRules.call('isOnRegSuccessPage')) {
                Insider.__external.sendCustomGoal(builderId, 7, false);
            }
        }).listen();
    }, 500);
});

true;
/* OPT-61010 END */