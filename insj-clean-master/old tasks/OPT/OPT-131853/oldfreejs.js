// OPT-1693 start
(function (self) {
    var expireTime = 365;
    var storageName = 'ins-user-behaviors'; /* OPT-57031 */
    var userBehaviorsInfo = Insider.fns.parse(Insider.storage.localStorage.get(storageName) || '{}'); /* OPT-57031 */  

    self.init = function () {  
        if (spApi.hasParameter('reservation.html#/fare/') || spApi.isOnProductPage()) {
            self.getInfoFromDatalayer('fare');
        } else if (spApi.hasParameter('reservation.html#/passenger/')) {
            self.getInfoFromDatalayer('passenger');
        } else if (spApi.hasParameter('reservation.html#/extras/')) {
            self.getInfoFromDatalayer('extras');
        } else if (spApi.hasParameter('reservation.html#/payment/')) {
            self.getInfoFromDatalayer('payment');
        } else if (spApi.hasParameter('reservation.html#/confirmReservation/')) {
            self.getInfoFromDatalayer('confirmReservation');
            self.setBookingDate(); 
        }

        self.checkLoyaltyPoints();
        self.setCustomCookie(expireTime, JSON.stringify(userBehaviorsInfo));
    };

    self.getInfoFromDatalayer = function (pageType) {
        var dataLayerObject = self.getDatalayerObject(pageType);

        self.setInfo(dataLayerObject);
    };

    self.getDatalayerObject = function (pageType) {
        var infoObject;

        sQuery(dataLayer).each(function (index, element) {
            if (typeof element.event !== 'undefined') {
                if (element.event === pageType) {
                    infoObject = this;
                }
            }
        });

        return infoObject;
    };

    self.setInfo = function (dataLayerObject) {
        if (dataLayerObject) {
            var transactionInfo = typeof dataLayerObject.transactionProducts !== 'undefined' ?
                dataLayerObject.transactionProducts : '';

            userBehaviorsInfo.currency = transactionInfo[1].searchCriteria.currency ||
                userBehaviorsInfo.currency || '';
            userBehaviorsInfo.origin = transactionInfo[1].searchCriteria.origin ||
                userBehaviorsInfo.origin || '';
            userBehaviorsInfo.destination = transactionInfo[1].searchCriteria.destination ||
                userBehaviorsInfo.destination || '';
            userBehaviorsInfo.hub = dataLayerObject.ecommerce.transaction.affiliation ||
                userBehaviorsInfo.hub || '';
            userBehaviorsInfo.departureDate = transactionInfo[1].searchCriteria.depDate ||
                userBehaviorsInfo.departureDate || '';
            userBehaviorsInfo.arrivalDate = transactionInfo[1].searchCriteria.retDate ||
                userBehaviorsInfo.arrivalDate || '';
            userBehaviorsInfo.adultsNumber = Number(transactionInfo[1].searchCriteria.adultCount) || 0;
            userBehaviorsInfo.childerNumber = Number(transactionInfo[1].searchCriteria.childCount) || 0;
            userBehaviorsInfo.infantNumber = Number(transactionInfo[1].searchCriteria.infantCount) || 0;
            userBehaviorsInfo.passengersNumber = (Number(userBehaviorsInfo.adultsNumber || 0) +
                Number(userBehaviorsInfo.childerNumber || 0) + Number(userBehaviorsInfo.infantNumber || 0)) ||
                userBehaviorsInfo.passengersNumber || 0;
            userBehaviorsInfo.inboundFareSelected = dataLayerObject.inboundFare ||
                userBehaviorsInfo.inboundFareSelected || '';
            userBehaviorsInfo.outboundFareSelected = dataLayerObject.outboundFare ||
                userBehaviorsInfo.outboundFareSelected || '';
            userBehaviorsInfo.transactionAmount = dataLayerObject.revenue ||
                userBehaviorsInfo.transactionAmount || '';
            userBehaviorsInfo.mode = spApi.isUserLoggedIn();
            userBehaviorsInfo.isBaggageSelected = transactionInfo[2].selectedAnci.baggage ||
                userBehaviorsInfo.isBaggageSelected || false;
            userBehaviorsInfo.isFlexibilitySelected = transactionInfo[2].selectedAnci.flexibility ||
                userBehaviorsInfo.isFlexibilitySelected || false;
            userBehaviorsInfo.isInsuranceSelected = transactionInfo[2].selectedAnci.insurance ||
                userBehaviorsInfo.isInsuranceSelected || false;
            userBehaviorsInfo.isMealSelected = transactionInfo[2].selectedAnci.meal ||
                userBehaviorsInfo.isMealSelected || false;
            userBehaviorsInfo.isSeatSelected = transactionInfo[2].selectedAnci.seat ||
                userBehaviorsInfo.isSeatSelected || false;
            userBehaviorsInfo.isSsrAirportSelected = transactionInfo[2].selectedAnci.ssrAirport ||
                userBehaviorsInfo.isSsrAirportSelected || false;
            userBehaviorsInfo.isSsrInFlightSelected = transactionInfo[2].selectedAnci.ssrInFlight ||
                userBehaviorsInfo.isSsrInFlightSelected || false;
            userBehaviorsInfo.availableLoyaltyPoints = userBehaviorsInfo.availableLoyaltyPoints || '';
        }
    };

    self.checkLoyaltyPoints = function () {
        if (spApi.isUserLoggedIn()) {
            userBehaviorsInfo.availableLoyaltyPoints = sQuery('.user-details .other-details span:first').text();
        }
    };

    self.setBookingDate = function () {
        userBehaviorsInfo.bookingDate = self.modifyCurrentDateFormat(new Date());
    };

    self.modifyCurrentDateFormat = function (date) {
        var monthsNaming = {
            Jan: '01',
            Feb: '02',
            Mar: '03',
            Apr: '04',
            May: '05',
            Jun: '06',
            Jul: '07',
            Aug: '08',
            Sep: '09',
            Oct: '10',
            Nov: '11',
            Dec: '12'
        };
        var dateArray = date.toString().split(' ');
        var numeralMonth = monthsNaming[dateArray[1]];

        return (dateArray[2] || '00') + '-' + (numeralMonth || '00') + '-' + (dateArray[3]);
    };

    self.setCustomCookie = function (expireTime, data) {
        /* OPT-57031 START */
        Insider.storage.localStorage.set({
            name: storageName,
            value: data,
            expires: expireTime
        });
        /* OPT-57031 END */
    };

    self.init();
})({});

spApi.getUserBehaviors = function (key, fallback) {
    var userBehavior = Insider.fns.parse(Insider.storage.localStorage.get('ins-user-behaviors') || '{}'); /* OPT-98472 */
    var data = userBehavior[key];

    if (typeof data === 'undefined' && typeof fallback !== 'undefined') {
        return fallback;
    }

    return data || '';
};
// OPT-1693 end

// OPT-2150 start
spApi.getHoursTimeDifference = function (desiredDateUnixDate, desiredHoursValue) {
    return ((desiredDateUnixDate - new Date()) / 1000 / 60 / 60) > desiredHoursValue;
};
// OPT-2150 end

/* Moved in OPT-9192 */
spApi.filterLastSearchUrl = function (flightData, type) {
    if (typeof flightData === 'undefined') {
        return '';
    }

    var getUrlFilteredByDate = function () {
        var url = flightData;

        if (type === 'storage') {
            var dates = url.match(/[\d]+-[\d]+-[\d]+/g);

            url = (
                (flightData.url || '').replace(
                    dates[0],
                    flightData.departureDate
                ) || ''
            ).replace(
                dates[1],
                flightData.returnDate || 'N'
            ) || '';
        }

        return url || '';
    };

    var getUrlFilteredByCurrency = function (url) {
        var currency = spApi.getCurrency();

        if (url.indexOf(currency) === -1) {
            spApi.conLog('# Change in currency needed.');

            var splittedUrl = url.split('/');
            var index = splittedUrl.indexOf('fare') + 2;

            splittedUrl[index] = currency;

            url = splittedUrl.join('/');
        }

        return url || '';
    };

    return getUrlFilteredByCurrency(getUrlFilteredByDate()).split('?')[0] || 'https://www.airarabia.com';
};

/* OPT-57031 START */
Insider.__external.ajaxListener = function (callback) {
    'use strict';

    var oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob'
                && this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(url, this.response, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};

spApi.listenAjaxCalls = function (callback) {
    return Insider.__external.ajaxListener(callback);
};

/* OPT-10768 START */
spApi.listenAjaxCalls(function (url, response) {
    var data;

    if (url.indexOf('/service-app/controller/customer/login') > -1) {
        data = JSON.parse(response);

        if (data.success) {
            spApi.storageData('ins-logged-in', true, {
                expires: 14
            });
        }
    } else if (url.indexOf('/service-app/controller/customer/signOut') > -1) {
        data = JSON.parse(response);

        if (data.success) {
            spApi.storageData('ins-logged-in', null);
        }
    }
});
/* OPT-10768 END */

/* OPT-20044 START */
spApi.newSendCustomGoal = function (builderId, goalId) {
    var variationId = spApi.userSegments[builderId];
    var goalClass = spApi.generateGoalClass({
        builderId: builderId,
        variationId: variationId,
        goalId: goalId,
        subId: Insider.dateHelper.now()
    });

    sQuery('body').append(sQuery('<button>', {
        class: goalClass,
        style: 'display:none'
    }));
    sQuery('.' + goalClass).trigger('click').remove();
};
/* OPT-20044 END */

// OPT - 5120 - START
spApi.customConversionPushTriggerRule = function (pushType) {
    var setCustomSelectorPrice = function (type) {
        var language = spApi.getLang().split('_')[0];
        var insType = spApi.localStorageGet('ins-' + type);
        var isOnExtrasPage = spApi.hasParameter('/extras/' + language + '/');
        var priceText = '';
        var seatsIndex = 2;
        var mealsIndex = 3;
        var selectorIndex = '';
        var isMobileBrowser = spApi.isMobileBrowser(); /* OPT-11146 */

        spApi.conLog('isOnExtrasPage = ', isOnExtrasPage);

        if (controlForTheExtrasPageDesign()) {
            seatsIndex = 1;
            mealsIndex = 2;
        }

        if (type === 'seats') {
            selectorIndex = seatsIndex;
        } else if (type === 'meals') {
            selectorIndex = mealsIndex;
        }

        if (insType === null && isOnExtrasPage) {
            spApi.localStorageSet(('ins-' + type), 0);
        }

        if (insType !== null && isOnExtrasPage) {
            /* OPT-10487 start-end */
            priceText = sQuery('.options:visible:eq(' + selectorIndex + ') .price').text();

            if (spApi.deviceDetect('Mobil') &&
                sQuery('.extras-main-item:visible:eq(' + selectorIndex + ') .xs-options-price.summery-panel-content:first').exists()) {
                priceText = 1;
            }
            /* OPT-10487 end */

            spApi.conLog('Extras Page Push :', type + ' ' + priceText);

            if (type === 'seats') {
                /* OPT-11146 start */
                if (!isMobileBrowser) {
                    var seatsRow = sQuery('div.seat-image').parents('div.extras-main-item');
                    var price = parseFloat(sQuery('.price:visible', seatsRow).text() || 0);

                    spApi.localStorageSet('ins-seats', price);
                }
                /* OPT-11146 end */

                controlForCustomGoal(373, 66, priceText, type);
            } else if (type === 'meals') {
                /* OPT-10487 start */
                if (spApi.deviceDetect('Mobil')) {
                    var seatPrice = sQuery('.extras-main-item:visible:eq(' + (selectorIndex - 1) + ') .price:visible')
                        .text();

                    spApi.localStorageSet('ins-seats', seatPrice);
                }
                /* OPT-10487 end */

                controlForCustomGoal(376, 67, priceText, type);
            }

            if (insType !== priceText) {
                if (spApi.deviceDetect('Mobil') && priceText === '') {
                    spApi.localStorageSet(('ins-' + type), 0);
                } else {
                    spApi.localStorageSet(('ins-' + type), priceText);
                }
            }
        }
    };

    var controlForTheExtrasPageDesign = function () {
        var extrasCount = sQuery('.extras-main-item').length;

        return (extrasCount === 6 && spApi.deviceDetect('Mobil')) || extrasCount === 5; /* OPT-10487 start-end */
    };

    var controlForCustomGoal = function (builderId, goalId, priceText, type) {
        var language = spApi.getLang().split('_')[0];
        var isOnExtrasPage = spApi.hasParameter('/extras/' + language + '/');

        if (spApi.hasParameter('insider' + type + 'push') && isOnExtrasPage && priceText !== '0') {
            Insider.__external.sendCustomGoal(builderId, goalId, true); /* OPT-57031 */
        }
    };

    var getFlightTime = function () {
        var timeDifference = 0;

        if (spApi.hasParameter('confirmReservation')) {
            var departureDateArray = sQuery('.flight[ng-repeat="flight in confirm.itinerary"] .departure:first span')
                .text().split(' ');
            var departureDate = (departureDateArray[0] || '').split('-');
            var departureUnixDate = new Date(
                (departureDate[1] + '/' + departureDate[0] + '/' + departureDate[2] + ' ' + departureDateArray[1]) || 0
            );

            timeDifference = (departureUnixDate - new Date()) / 1000 / 60 / 60;
        }

        return timeDifference;
    };

    setCustomSelectorPrice(pushType);

    return getFlightTime();
};
// OPT - 5120 - END

/* OPT-20506 start */
spApi.sendGALog = function (builderId) {
    var dataLayerObject = {
        event: spApi.gaDataLayerSettings['eventName']
    };

    dataLayerObject[spApi.gaDataLayerSettings['eventName']] = 'INSIDER';
    dataLayerObject[spApi.gaDataLayerSettings['eventCategory']] = 'INSIDER';
    dataLayerObject[spApi.gaDataLayerSettings['eventAction']] = spApi.decryptCampName(spApi
        .getCamp(spApi.userSegments[builderId]).camp.campName);
    dataLayerObject[spApi.gaDataLayerSettings['eventLabel']] = '(builder ID: ' + builderId + ')';

    window.dataLayer = window.dataLayer || [];
    dataLayer.push(dataLayerObject);
};
/* OPT-20506 end */

/* OPT-21387 Start */
(function () {
    if (spApi.isMobileBrowser()) {
        return;
    }

    var lastUrl = location.href;
    var eventLabel = 'hashchange.ins21387';

    sQuery(window).off(eventLabel).on(eventLabel, function () {
        if (lastUrl.indexOf('#/passenger/') > -1 && location.href.indexOf('#/fare/') > -1) {
            sQuery('#flight-options').elementLoadComplete(function () {
                setTimeout(spApi.reInitOnChange, 5e2);
            });
        }
    });
})();
/* OPT-21387 End */

/* OPT-42964 Start */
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
/* OPT-42964 End */

/* OPT-57031 START */
spApi.sendCustomGoal = function (builderId, goalId) {
    return Insider.__external.sendCustomGoal(builderId, goalId, true);
};
/* OPT-57031 END */

/* OPT-74252 START */
Insider.__external.customFadeEffect = function (fadeType, selector) {
    var $campaignWrapper = Insider.dom(selector);
    var opacity = Number($campaignWrapper.css('opacity')) || 0;
    var intervalId = 0;
    var self = {};

    self.fadeIn = function () {
        setInterval(function () {
            if (opacity < 1) {
                opacity = opacity + 0.1;

                $campaignWrapper.css('opacity', opacity);
            } else {
                clearInterval(intervalId);
            }
        }, 50);
    };

    self.fadeOut = function () {
        setInterval(function () {
            if (opacity <= 0) {
                clearInterval(intervalId);
            } else {
                opacity = opacity - 0.1;

                $campaignWrapper.css('opacity', opacity);
            }
        }, 50);
    };

    self[fadeType]();
};
/* OPT-74252 END */

/* OPT-73771 start */
(function () {
    if (Insider.fns.hasParameter('fare')) {
        var id = ((window.location.href.match(/([A-Z]{3})\/([A-Z]{3})(?=\/\d)/g) || [])[0] || '').replace('/', '-');

        Insider.storage.localStorage.set({
            name: 'ins-last-searched-flight-73771',
            value: id,
            expires: 30
        });
    }
})();
/* OPT-73771 end */

/* OPT-63490 START */
(function (self) {
    var isMobile = Insider.browser.isMobile();
    var attributes = {
        origin_city_1: '',
        origin_city_2: '',
        arrival_city_1: '',
        arrival_city_2: '',
        origin_time_1: '',
        origin_time_2: '',
        arrival_time_1: '',
        arrival_time_2: '',
        origin_date_1: '',
        origin_date_2: '',
        arrival_date_1: '',
        arrival_date_2: '',
        total_price: '',
    };
    var storageName = 'ins-flight-details-opt63490';
    var storageData = Insider.storage.localStorage.get(storageName) || attributes;
    var elementsToReset = {
        origin_city_2: '',
        arrival_city_2: '',
        origin_time_2: '',
        arrival_time_2: '',
        origin_date_2: '',
        arrival_date_2: '',
    };

    self.init = function () {
        /* OPT-82705 START */
        self.trackSelectedFlight();
        self.setEvents();
        /* OPT-82705 END */
    };

    self.reset = function () {
        Object.keys(elementsToReset).forEach(function (attribute) {
            if (storageData[attribute] !== '') {
                storageData[attribute] = ' ';
            }
        });
    };

    self.getDate = function (day, month) {
        var date = '';

        switch (month) {
            case '01':
                date = day + ' ' + 'JAN';
                break;
            case '02':
                date = day + ' ' + 'FEB';
                break;
            case '03':
                date = day + ' ' + 'MAR';
                break;
            case '04':
                date = day + ' ' + 'APR';
                break;
            case '05':
                date = day + ' ' + 'MAY';
                break;
            case '06':
                date = day + ' ' + 'JUN';
                break;
            case '07':
                date = day + ' ' + 'JUL';
                break;
            case '08':
                date = day + ' ' + 'AUG';
                break;
            case '09':
                date = day + ' ' + 'SEP';
                break;
            case '10':
                date = day + ' ' + 'OCT';
                break;
            case '11':
                date = day + ' ' + 'NOV';
                break;
            default:
                date = day + ' ' + 'DEC';
        }

        return date;
    };

    self.selectNode = function (numberOfFlight, selector) {
        var $node = numberOfFlight === '1.' ? Insider.dom(Insider.dom(selector).nodes[0]) :
            Insider.dom(Insider.dom(selector).nodes[1]);

        return $node;
    };

    self.setStorage = function () {
        setTimeout(function () {
            Insider.fns.onElementLoaded('.drawer-desc.fadeIn.ng-scope', function () {
                var originDateSelector = '.div-info.col-md-10.col-sm-10.col-xs-9.pd-rt-10 > div.flight-time > span > label:nth-child(1) > i.ng-binding';
                var arrivalDateSelector = '.flight-block.row.ng-scope > div.div-info.col-md-10.col-sm-10.col-xs-8 > div.flight-time > span > label:nth-child(2) > i.ng-binding';

                /* OPT-64226 START */
                if (!Insider.dom(arrivalDateSelector).exists()) {
                    arrivalDateSelector = 'div.div-info.col-md-10.col-sm-10.col-xs-9.pd-rt-10 > div.flight-time > span > label:nth-child(2) > i.ng-binding';
                }
                /* OPT-64226 END */

                var priceSelector = '.currency-value.fare-value.price.font-weight-bold.xssm-curval.amount-right.ng-isolate-scope';
                var originCitySelector = '#md-page-title > span > span:nth-child(3)';
                var arrivalCitySelector = '#md-page-title > span > span:nth-child(5)';
                var currency = Insider.dom('.currency-text.currency.currency-left:last').text();
                var price = Insider.dom(priceSelector).text().split('.')[0];
                var totalPrice = currency + ' ' + price;

                /* OPT-64226 START */
                if (!Insider.systemRules.call('isOnCartPage')) {
                    storageData.total_price = totalPrice;
                }
                /* OPT-64226 END */

                Insider.dom('#md-page-title > span > span.thin.sm-number.ng-binding')
                    .nodes.forEach(function (element) {
                        var $flight = Insider.dom(element);
                        var flightNumber = $flight.text().trim();
                        var $originDate = self.selectNode(flightNumber, originDateSelector).text()
                            .substring(0, 5);
                        var $arrivalDate = self.selectNode(flightNumber, arrivalDateSelector).text()
                            .substring(0, 5);
                        var originDay = $originDate.split('-')[0];
                        var originMonth = $originDate.split('-')[1];
                        var arrivalDay = $arrivalDate.split('-')[0];
                        var arrivalMonth = $arrivalDate.split('-')[1];

                        if (flightNumber === '1.') {
                            storageData.origin_city_1 = self.selectNode(flightNumber, originCitySelector)
                                .text().trim();
                            storageData.arrival_city_1 = self.selectNode(flightNumber, arrivalCitySelector)
                                .text().trim();
                            storageData.origin_time_1 = self.selectNode(flightNumber, originDateSelector)
                                .text().substring(11, 16);
                            storageData.arrival_time_1 = self.selectNode(flightNumber, arrivalDateSelector)
                                .text().substring(11, 16);
                            storageData.origin_date_1 = self.getDate(originDay, originMonth);
                            storageData.arrival_date_1 = self.getDate(arrivalDay, arrivalMonth);

                            self.reset();
                        } else if (flightNumber === '2.') {
                            $originDate = self.selectNode(flightNumber, originDateSelector).text()
                                .substring(0, 5);
                            $arrivalDate = self.selectNode(flightNumber, arrivalDateSelector).text()
                                .substring(0, 5);
                            originDay = $originDate.split('-')[0];
                            originMonth = $originDate.split('-')[1];
                            arrivalDay = $arrivalDate.split('-')[0];
                            arrivalMonth = $arrivalDate.split('-')[1];
                            storageData.origin_city_2 = self.selectNode(flightNumber, originCitySelector)
                                .text().trim();
                            storageData.arrival_city_2 = self.selectNode(flightNumber, arrivalCitySelector)
                                .text().trim();
                            storageData.origin_time_2 = self.selectNode(flightNumber, originDateSelector)
                                .text().substring(11, 16);
                            storageData.arrival_time_2 = self.selectNode(flightNumber, arrivalDateSelector)
                                .text().substring(11, 16);
                            storageData.origin_date_2 = self.getDate(originDay, originMonth);
                            storageData.arrival_date_2 = self.getDate(arrivalDay, arrivalMonth);
                        }

                        Insider.storage.localStorage.set({
                            name: storageName,
                            value: storageData,
                            expires: 60
                        });
                    });
            }).listen();
        }, 1800); /* OPT-84561 */
    };

    self.trackSelectedFlight = function () {
        /* OPT-82705 */
        (Insider.__external.ajaxListener || Insider.fns.noop)(function (url, response, method) {
            if (method === 'POST' && (url.indexOf('pricing/minimum') > -1)) {
                self.setStorage(); /* OPT-82705 */
            }
        });
    };

    /* OPT-82705 START */
    self.setEvents = function () {
        Insider.eventManager.once((isMobile ? 'touchend' : 'click') + '.ins:currency:item:82705',
            '.currency-item.ng-scope', function () {
                self.setStorage();
            });
    };
    /* OPT-82705 END */

    self.init();
})({});
/* OPT-63490 END */

/* OPT-66999 START */
Insider.__external.GetCouponCode = function (config) {
    var self = {};

    self.construct = function () {
        self.getCouponAuthKey(Insider.dateHelper.getTime(Insider.dateHelper.addDay(7)));
    };

    self.getCouponAuthKey = function (expireDate) {
        var authFromStorage = self.getAuthKeyFromStorage();

        if (authFromStorage.t) {
            self.fetchCouponCode({
                campaignId: config.campaignId, /* OPT-94955 */
                authKey: authFromStorage.t,
                expireDate: authFromStorage.et,
                listId: config.listId /* OPT-94955 */
            });

            return true;
        }

        var payload = {
            partner: config.partnerName,
            user_id: Insider.getUserId(),
            campaigns: [{
                id: config.campaignId, /* OPT-94955 */
                et: expireDate,
            }],
        };

        Insider.request.post({
            url: 'https://carrier.useinsider.com/y/v1/z',
            headers: {
                'Content-Type': 'application/json',
                'partner': config.partnerName /* OPT-94955 */
            },
            data: Insider.fns.stringify(payload),
            success: function (data) {
                var authKey = (Insider.fns.parse(data.body || '[]')[0] || {}).t;

                self.fetchCouponCode({
                    campaignId: config.campaignId, /* OPT-94955 */
                    authKey: authKey,
                    expireDate: expireDate,
                    listId: config.listId /* OPT-94955 */
                });
            },
        });
    };

    self.getAuthKeyFromStorage = function () {
        var authKeys = Insider.fns.parse(Insider.fns.decode(Insider.storage.get('ins-z')) || '[]');

        var campaignAuthKey = authKeys.filter(function (key) {
            return config.campaignId === key.c; /* OPT-94955 */
        })[0] || {};

        return campaignAuthKey;
    };

    self.fetchCouponCode = function (options) {
        var couponUrl = 'https://carrier.useinsider.com/v1/coupon/info';
        var payload = {
            partner: config.partnerName, /* OPT-94955 */
            user_id: Insider.getUserId(),
            campaign_id: options.campaignId,
            list_id: options.listId, /* OPT-94955 */
            et: options.expireDate
        };

        Insider.request.post({
            url: couponUrl,
            headers: Insider.fns.assign({
                'x-ins-auth-key': options.authKey
            }, {
                'Content-Type': 'application/json',
                'partner': config.partnerName /* OPT-94955 */
            }),

            data: Insider.fns.stringify(payload),
            success: function (data) {
                var responseBody = Insider.fns.parse(data.body);
                var couponCode = responseBody ? responseBody.value : '';

                if (couponCode !== '') {
                    new Insider.log('c', {
                        type: 'notify-coupon',
                        campId: options.campaignId,
                        referer: couponCode
                    }).send();

                    Insider.storage.set({
                        name: 'sp-info-c-' + options.campaignId,
                        value: couponCode,
                        expires: 7,
                    }, null, true);
                }
            },
        });
    };

    self.construct();
};
/* OPT-66999 END */

/* OPT-103807 START */
(function (self) {
    'use strict';

    var storageName = 'ins-flight-information-OPT103807';
    var storageData = Insider.storage.localStorage.get(storageName) || {
        isReturnFlight: false,
        flightType: '',
    };

    self.init = function () {
        if (Insider.fns.hasParameter('/service-app/ibe/reservation.html#/fare/')) {
            Insider.fns.onElementLoaded('.flight-result-block', function () {
                if (Insider.dom('.flight-result-block').length === 2) {
                    storageData.isReturnFlight = true;
                    storageData.flightType = 'RETURN';
                } else if (Insider.dom('.flight-result-block').length === 1) {
                    storageData.isReturnFlight = false;
                    storageData.flightType = 'ONEWAY';
                }

                Insider.storage.localStorage.set({
                    name: storageName,
                    value: storageData,
                    expires: 30
                });
            }).listen();
        }
    };

    self.init();
})({});
/* OPT-103807 END */