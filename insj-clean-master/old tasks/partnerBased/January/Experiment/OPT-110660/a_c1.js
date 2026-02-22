/* OPT-49632 Start */
if (typeof Insider.__external.sendGoalsForSelectedFares49632 !== 'function') {
    Insider.__external.sendGoalsForSelectedFares49632 = function (builderId, goalIds) {
        var variationId = Insider.campaign.userSegment.segments[builderId];
        var storageName = 'ins-fare-selections-' + variationId;
        var storageData = Insider.storage.get(storageName) || {};
        var isMobile = Insider.browser.isMobile();
        var eventName = isMobile ? 'touchstart' : 'click';
        var fareWrapperSelector = 'div.fare-and-services-wrapper';
        var fareTypeSelector = isMobile ? 'span.bodySmall' : '.fare-and-services-header-row span.ng-binding';
        var isSuccessPage = Insider.systemRules.call('isOnAfterPaymentPage'); /* OPT-67684 */
        var self = {};

        self.init = function () {
            if (Insider.systemRules.call('isOnCategoryPage')) { /* OPT-97500 */
                self.setEvents();
            }

            /* OPT-67684 Start */
            if (Insider.dom('h1[translate*=lbl_passenger_enterDetails]').exists() || isSuccessPage) {
                self.sendCustomGoals();
            }

            if (Insider.storage.localStorage.get('sp-camp-' + variationId) !== null &&
                Insider.dom('.travel-modify-search').exists()) {
                (Insider.__external.sendCustomGoal || Insider.fns.noop)(builderId, 474, true);
            }
            /* OPT-67684 End */
        };

        self.setEvents = function () {
            Insider.eventManager.once(eventName + '.departure:fare:' + variationId,
                '.flight-options:eq(0) ' + fareWrapperSelector,
                function (event) {
                    self.updateStorage(event, 'departure', this);
                });

            Insider.eventManager.once(eventName + '.return:fare:' + variationId,
                '.flight-options:eq(1) ' + fareWrapperSelector,
                function (event) {
                    self.updateStorage(event, 'returning', this);
                });
        };

        /* OPT-67684 Start */
        self.updateStorage = function (event, flightType, wrapperReference) {
            var $fareWrapper = Insider.dom(wrapperReference);
            var $fareType = $fareWrapper.find(fareTypeSelector);

            if (event.target !== $fareWrapper.find('small').getNode(0)) {
                storageData[flightType] = self.translateFareType($fareType.text().toLowerCase().split(' ')[0]);

                Insider.storage.set({
                    name: storageName,
                    value: storageData
                });
            }
        };
        /* OPT-67684 End */

        self.translateFareType = function (fareType) {
            var language = Insider.systemRules.call('getLang');

            var dictionary = {
                en_US: {
                    basic: 'basic',
                    value: 'value',
                    extra: 'extra'
                },
                fr_FR: {
                    basique: 'basic',
                    val: 'value',
                    extra: 'extra'
                },
                ar_AR: {
                    اساسي: 'basic',
                    توفيري: 'value',
                    اكسترا: 'extra'
                },
                /* OPT-67684 Start */
                de_DE: {
                    basic: 'basic',
                    val: 'value',
                    extra: 'extra'
                },
                it_IT: {
                    tariffa: 'basic',
                    val: 'value',
                    extra: 'extra'
                },
                ru_RU: {
                    промо: 'basic',
                    value: 'value',
                    extra: 'extra'
                },
                es_ES: {
                    tarifa: 'basic',
                    val: 'value',
                    extra: 'extra'
                },
                tr_TR: {
                    promosyon: 'basic',
                    val: 'value',
                    extra: 'extra'
                },
                zh_cn: {
                    特价: 'basic',
                    val: 'value',
                    extra: 'extra'
                },
                fa_FA: {
                    basic: 'basic',
                    val: 'value',
                    extra: 'extra'
                },
                /* OPT-67684 End */
            };

            return dictionary[language][fareType];
        };

        self.sendCustomGoals = function () {
            /* OPT-67684 Start */
            var pageType = isSuccessPage ? 'successPage' : 'resultsPage';
            var pageGoalIds = goalIds[pageType];

            storageData = Insider.storage.get(storageName) || {};

            var departureGoalId = pageGoalIds.departure[storageData.departure];
            var returningGoalId = pageGoalIds.returning[storageData.returning];
            /* OPT-67684 End */

            (Insider.__external.sendCustomGoal || Insider.fns.noop)(builderId, departureGoalId, true);

            if (returningGoalId) {
                (Insider.__external.sendCustomGoal || Insider.fns.noop)(builderId, returningGoalId, true);
            }
        };

        self.init();
    };
}

true;
/* OPT-49632 End */