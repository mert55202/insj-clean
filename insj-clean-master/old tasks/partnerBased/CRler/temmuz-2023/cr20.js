/* OPT-130372 START */
(function () {
    'use strict';

    var browser = Insider.browser.name;
    var builderId = browser === 'Safari' ? 3476 : 3475;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var goalIds = {
        no: 761,
        yes: 762,
    };
    var selectors = {
        safariButton: '.ins-preview-wrapper-' + variationId + ' ul li',
        chromeButton: '.ins-preview-wrapper-' + variationId + ' .ins-adaptive-button'
    };

    Insider.fns.onElementLoaded(selectors.safariButton + ', ' + selectors.chromeButton, function (element) {
        Insider.eventManager.once('click.optin:yes:button:' + variationId, element, function (event) {
            var goalId = Insider.dom(event.target).find(':contains(HAYIR)').exists() ? goalIds.no : goalIds.yes;

            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                Insider.__external.sendCustomGoal(builderId, goalId, true);
            } else {
                Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
            }
        });
    }).listen();
})({});

true;
/* OPT-130372 END */