/* OPT-100482 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 4045 : 4086;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var fareStorageName = 'ins-selected-fares-opt-100482';
    var isOnCategoryPage = Insider.systemRules.call('isOnCategoryPage');
    var isOnExtrasPage = Insider.fns.hasParameter('extras');
    var isOnMealsPage = isOnExtrasPage && Insider.fns.hasParameter('meals');
    var goalClass = 'sp-custom-' + variationId + '-1';
    var isControlGroup = Insider.campaign.isControlGroup(variationId); /* OPT-103137 */

    self.init = function () {
        self.reset();
        self.setEvents();

        if (isOnMealsPage) {
            self.setElementLoad(isDesktop ? '.meals-search-box + .selected-cat.hidden-xs' : '.panel-group',
                self.selectDefaultMeal);
        } else if (isOnExtrasPage) {
            self.checkIsMealSelected();
        } else if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            !isControlGroup && self.sendCustomGoal(); /* OPT-103137 */
        }
    };

    self.reset = function () {
        Insider.dom('.' + goalClass).removeClass(goalClass);
    };

    self.setEvents = function () {
        var eventType = isDesktop ? 'click' : 'touchend';
        var mealsPageFlightSelector = isDesktop ? '.radio.ng-scope' : '.panel .accordion-toggle > span > div'; /* OPT-103137 */

        if (isOnCategoryPage) {
            Insider.eventManager.once(eventType + '.select:fare:' + variationId, '.fare-and-services-container',
                function () {
                    self.setElementLoad('#travelfare-flight-info-block', self.storeFares);
                });
        }

        if (!isDesktop && isOnMealsPage) {
            Insider.eventManager.once(eventType + '.send:join:' + variationId, '.meal-select-caption', function () {
                Insider.campaign.custom.storeJoinLog(variationId);
                Insider.campaign.custom.updateCampaignCookie({
                    joined: true
                }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
            });
        }

        /* OPT-103137 START */
        if (isOnMealsPage) {
            Insider.eventManager.once(eventType + '.change:flight:type' + variationId,
                mealsPageFlightSelector, function () {
                    self.selectDefaultMeal();
                });
        }
        /* OPT-103137 END */
    };

    self.setElementLoad = function (selector, callback) {
        /* OPT-103137 START */
        Insider.fns.onElementLoaded(selector, function () {
            !isDesktop && !isControlGroup && Insider.dom('.panel:first .accordion-toggle > span > div').click();

            callback();
        }).listen();
        /* OPT-103137 END */
    };

    self.storeFares = function () {
        var selectedFares = {};

        Insider.dom('#travelfare-flight-info-block .sector-details').accessNodes(function (flight, index) {
            var fareType = Insider.dom(flight).find('.fare-type').text().replace(/[()]/g, '').toLowerCase();
            var flightType = index === 0 ? 'departure' : 'returning';

            selectedFares[flightType] = fareType;
        });

        Insider.storage.localStorage.set({
            name: fareStorageName,
            value: selectedFares,
        });
    };

    self.selectDefaultMeal = function () {
        var selectedFares = Insider.storage.localStorage.get(fareStorageName) || {};
        /* OPT-104696 START */
        var isFareExtra = !Object.keys(selectedFares).some(function (key) {
            return selectedFares[key] !== 'extra';
        });

        /* OPT-101737 START */
        var clickText = isFareExtra ? 'Hot Meals' : 'Sandwich';
        /* OPT-104696 END */

        setTimeout(function () {
            /* OPT-103137 START */
            if (isDesktop) {
                Insider.dom('.cat-button.xssm-selectmeal-type:contains(' + clickText + ')').exists() &&
                    Insider.campaign.custom.show(variationId) && !isControlGroup &&
                    Insider.dom('.cat-button.xssm-selectmeal-type:contains(' + clickText + ')').click();
            } else {
                Insider.dom('.panel.panel-open .cat-button:contains(' + clickText + ')').exists() &&
                    Insider.campaign.custom.show(variationId) && !isControlGroup &&
                    Insider.dom('.panel.panel-open .cat-button:contains(' + clickText + ')').click();
            }
            /* OPT-103137 END */
        }, 500);
        /* OPT-101737 END */

        Insider.dom('.add-meal-pref, .meal-select-caption').addClass(goalClass);
    };

    self.checkIsMealSelected = function () {
        var lastExtrasEvent = (window.dataLayer || []).filter(function (data) {
            return data.event === 'extras';
        }).slice(-1)[0] || {};
        var isMealSelected = !!(((lastExtrasEvent.transactionProducts || [])[2] || {}).selectedAnci || {}).meal;

        Insider.storage.localStorage.set({
            name: 'ins-is-meal-selected-opt-100482',
            value: isMealSelected
        });
    };

    self.sendCustomGoal = function () {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            if (Insider.storage.localStorage.get('ins-is-meal-selected-opt-100482')) {
                Insider.__external.sendCustomGoal(builderId, 457, true);
            }
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
        }
    };

    self.init();
})({});
/* OPT-100482 END */