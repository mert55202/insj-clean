/* OPT-79307 Start */
var isWebView = /(Version\/\d+.*\/\d+.0.0.0 Mobile|; ?wv|(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari))/i
    .test(navigator.userAgent);

if (isWebView) {
    window.insider_object = {};
    window.insider_object.user = {
        gdpr_optin: false
    };
    Insider.systemRules.resetCallCounts();
    Insider.campaign.info.removeAll();
    Insider.campaign.webInfo.removeOnPageCampaigns();
    Insider.campaign.custom.restore();
    Insider.campaign.shownCampaigns = {};
    Insider.fns.onElementLoaded().reset();
    Insider.eventManager.dispatch('inspector:reset');
}
/* OPT-79307 End */

/* OPT-30035 Start */
Insider.__external.recommenderShowTogether = function (config) {
    var variationId = Insider.campaign.userSegment.segments[config.builderId];

    if (!variationId) {
        return false;
    }

    var campaign = Insider.campaign.get(variationId);
    var mainSelector = '.ins-main-page-recommenders-wrapper .ins-recommender-location-' + config.recommenderRow;

    ((campaign.pageSettings || {}).locationConfig || {}).selectedElement = mainSelector;
    ((campaign.pageSettings || {}).locationConfig || {}).insertAction = 'after';

    Insider.fns.onElementLoaded(mainSelector, function () {
        if (Insider.campaign.get(variationId).lang.indexOf('tr_TR') > -1) { /* OPT-44629 */
            setTimeout(function () {
                if (Insider.campaign.isControlGroup(variationId)) {
                    Insider.campaign.webInfo.show(variationId);
                } else {
                    Insider.campaign.info.show(variationId);
                }
            }, 250);
        }
    }).listen();
};
/* OPT-30035 End */

/* OPT-30775 START */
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
/* OPT-30775 END */

/* OPT-32719 START */
Insider.__external.isSpecificProductAddedNotPurchased = function (productName) {
    var paidProductsStorage = Insider.storage.localStorage.get('paid-products');
    var isSpecificProductAdded = false;

    if (paidProductsStorage !== null && Insider.storage.localStorage.get('paid-products').length > 0 &&
        !Insider.systemRules.call('isOnAfterPaymentPage')) {
        paidProductsStorage.forEach(function (item) {
            if (item.name.toLowerCase().indexOf(productName) > -1) {
                isSpecificProductAdded = true;

                return true;
            }
        });
    }

    return isSpecificProductAdded && !Insider.systemRules.call('isOnAfterPaymentPage');
};
/* OPT-32719 END */

/* OPT-70101 START */
Insider.eventManager.once('log:sent.ins:adobe:log:tracker', function (event) {
    var isAdobeIntegrated = typeof (s || {}).t === 'function' && typeof (s || {}).clearVars === 'function';
    var variationId = (event.detail || {}).campId;
    var eventType = (event.detail || {}).type;

    if (isAdobeIntegrated && variationId && eventType) {
        var campaign = Insider.campaign.get(variationId);
        var builderId = Insider.campaign.getBuilderIdByVariationId(variationId);
        var variationRatio = ((Insider.campaign.getVariationsByBuilderId(builderId) || []).filter(function (camp) {
            return camp.variationId === variationId;
        })[0] || {}).ratio || '';
        var eventAction = '(' + variationRatio + '%) ' + Insider.campaign.decryptCampaignName(campaign.cn) +
            '-' + eventType + '-' + campaign.productAlias;
        var eventLabel = '(Builder ID: ' + builderId + ' - Variation Ratio: ' + variationRatio + '%)';

        s.clearVars();

        s.events = 'event116:INSIDER';
        s.eVar116 = 'INSIDER';
        s.eVar117 = eventAction;
        s.eVar118 = eventLabel;
        s.eVar119 = 'Variation ID: ' + variationId;

        s.t();
    }
});
/* OPT-70101 END */

/* OPT-83353 START */
Insider.__external.changeLocationConfig = function (options) {
    var activeVariationId = Insider.campaign.userSegment.segments[options.builderId];

    if (!activeVariationId) {
        return false;
    }

    function changeLocation(variationId) {
        var camp = Insider.campaign.get(variationId) || {};
        var ps = camp.pageSettings || camp.ps || {};
        var locationConfig = ps.locationConfig || {};

        if (options.selectedElement) {
            locationConfig.selectedElement = options.selectedElement;
        }

        if (options.insertAction) {
            locationConfig.insertAction = options.insertAction;
        }
    }

    Insider.campaign.isControlGroup(activeVariationId) ?
        changeLocation(Insider.campaign.getFirstVariationByBuilderId(options.builderId).vi) :
        changeLocation(activeVariationId);

    return true;
};
/* OPT-83353 END */

/* OPT-111317 START */
(function () {
    var isThankYouPage = Insider.fns.hasParameter('/thank-you/');
    var isFormPage =  Insider.fns.hasParameter('/tr/unpacked/');
    var isFormPageStorageName = 'ins-is-form-page-opt-111317';
    var isThankYouPageStorageName =  'ins-is-thank-you-page-opt-111317';
    var isFormPageStorageData = Insider.storage.localStorage.get(isFormPageStorageName) || false;

    if (isFormPage) {
        Insider.storage.localStorage.set({
            name: isFormPageStorageName,
            value: true,
            expires: Insider.dateHelper.addDay(90)
        });
    } else if (isThankYouPage && isFormPageStorageData) {
        Insider.storage.localStorage.set({
            name: isThankYouPageStorageName,
            value: true,
            expires: Insider.dateHelper.addDay(90)
        });
    }
})({});
/* OPT-111317 END */