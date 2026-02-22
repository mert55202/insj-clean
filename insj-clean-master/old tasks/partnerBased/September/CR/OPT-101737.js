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

    self.init = function () {
        self.reset();
        self.setEvents();

        if (isOnMealsPage) {
            self.setElementLoadInterval(isDesktop ? '.meals-search-box + .selected-cat.hidden-xs' : '.panel-group',
                self.selectDefaultMeal);
        } else if (isOnExtrasPage) {
            self.checkIsMealSelected();
        } else if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            self.sendCustomGoal();
        }
    };

    self.reset = function () {
        Insider.dom('.' + goalClass).removeClass(goalClass);
    };

    self.setEvents = function () {
        var eventType = isDesktop ? 'click' : 'touchend';

        if (isOnCategoryPage) {
            Insider.eventManager.once(eventType + '.select:fare:' + variationId, '.fare-and-services-container',
                function () {
                    self.setElementLoadInterval('#travelfare-flight-info-block', self.storeFares);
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
    };

    self.setElementLoadInterval = function (selector, callback) {
        var intervalCount = 0;
        var elementInterval = setInterval(function () {
            intervalCount++;

            if (Insider.dom(selector).exists() || intervalCount === 10) {
                clearInterval(elementInterval);
                callback();
            }
        }, 1000);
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
        var isFareBasic = !Object.keys(selectedFares).some(function (key) {
            return selectedFares[key] !== 'basic';
        });

        /* OPT-101737 START */
        var clickText = isFareBasic ? 'Hot Meals' : 'Sandwich';

        if (isDesktop) {
            Insider.dom('.cat-button.xssm-selectmeal-type:contains(' + clickText + ')').exists() &&
                Insider.dom('.cat-button.xssm-selectmeal-type:contains(' + clickText + ')').click() &&
                Insider.campaign.custom.show(variationId);
        } else {
            Insider.dom('.panel:first .accordion-toggle > span > div').click();

            setTimeout(function () {
                Insider.dom('.panel:first .cat-button:contains(' + clickText + ')').exists() &&
                    Insider.dom('.panel:first .cat-button:contains(' + clickText + ')').click() &&
                    Insider.campaign.custom.show(variationId);
            }, 1000);
        }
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

    !Insider.campaign.isControlGroup(variationId) && self.init();
})({});
/* OPT-100482 END */