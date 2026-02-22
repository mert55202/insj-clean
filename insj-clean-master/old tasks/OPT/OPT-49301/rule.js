/* eslint-disable strict */
/* OPT-49301 START */
var builderId = 4859;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (variationId && Insider.systemRules.call('isOnMainPage')) {
    var lastPurchasedCategory = Insider.storage.get('ins-last-purchased-category-name-OPT-49301') || '';
    var firstElement = Insider.dom('#moduleItem_0 a').nodes[0] || {};
    var isChanged = false;

    switch (lastPurchasedCategory) {
        case 'çocuk': lastPurchasedCategory = 'cocuk';
            break;
        case 'kadın': lastPurchasedCategory = 'kadin';
            break;
    }

    if (lastPurchasedCategory && (firstElement.href || '').indexOf(lastPurchasedCategory) === -1) {
        Insider.dom('.home__categories .home__categories-item a').accessNodes(function (homeCategoryNode, index) {
            if (!isChanged && homeCategoryNode.href.indexOf(lastPurchasedCategory) > -1) {
                if (lastPurchasedCategory === 'erkek') {
                    Insider.__external.sendCustomGoal(builderId, 502, true);
                } else if (lastPurchasedCategory === 'kadin') {
                    Insider.__external.sendCustomGoal(builderId, 503, true);
                } else if (lastPurchasedCategory === 'cocuk') {
                    Insider.__external.sendCustomGoal(builderId, 504, true);
                }

                Insider.dom('#moduleItem_' + index).prepend(firstElement);
                Insider.dom('#moduleItem_0').prepend(homeCategoryNode);

                isChanged = true;
            }
        });
    }
}

true;
/* OPT-49301 END */