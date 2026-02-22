if (typeof window.insCustomInit === 'undefined' && typeof spApi.setApiInitConditions !== 'undefined') {
    window.insCustomInit = true;
    spApi.setApiInitConditions([{
        urlChange: {
            selectorString: false
        }
    }]);
}
spApi.setCustomCookie = function (name, value) {
    /* OPT-109184 START */
    Insider.storage.localStorage.set({
        name: name,
        value: value,
        expires: 365
    });
    /* OPT-109184 END */
};
sQuery(document).off('click.insCustomClick', '#searchButton')
    .on('click.insCustomClick', '#searchButton', function () {
        var flightFrom = Insider.dom('#originStationSelected > span:eq(0)').text().trim() || '';
        var flightTo = Insider.dom('.control_field_button:eq(1) > span > span:eq(0)').text().trim() || '';
        var flightPassengers = Insider.dom('.paxtype_group > li').text().trim() || '';
        var flightType = '';
        var departureDate = Insider.dom('.date-control .control_fields > div:eq(0) > div > button').text().trim() || '';
        var returningDate = Insider.dom('.date-control .control_fields > div:eq(1) > div > button').text().trim() || '';
        Insider.dom('.date-control .control_fields > div').length === 2 ? flightType = 'return' : flightType = 'oneway';
        flightFrom !== '' && spApi.setCustomCookie('ins-flight-from', flightFrom);
        flightTo !== '' && spApi.setCustomCookie('ins-flight-to', flightTo);
        flightPassengers !== 0 && spApi.setCustomCookie('ins-flight-passengers-count', flightPassengers);
        flightType !== '' && spApi.setCustomCookie('ins-flight-type', flightType);
        departureDate !== '' && spApi.setCustomCookie('ins-departure-date', departureDate);
        returningDate !== '' && spApi.setCustomCookie('ins-returning-date', returningDate);
        var flightDetails = {
            originCode: Insider.dom('#originStationSelected > span:eq(1)').text().trim(),
            destinationCode: Insider.dom('.control_field_button:eq(1) > span > span:eq(1)').text().trim(),
            adult: Number(Insider.dom('.paxtype_group > li:eq(0)').text().trim().split(' ').shift()) || 0,
            children: Number(Insider.dom('.paxtype_group > li:eq(1)').text().trim().split(' ').shift()) || 0,
            infant: Number(Insider.dom('.paxtype_group > li:eq(2)').text().trim().split(' ').shift()) || 0,
            departureDate: departureDate,
            arriveDate: returningDate
        };
        spApi.setCustomCookie('ins-search-details', JSON.stringify(flightDetails));
    });

sQuery(document).off('click.insCustomClick2', '.button.btn-action.ng-star-inserted')
    .on('click.insCustomClick2', '.button.btn-action.ng-star-inserted', function () {
        if (spApi.isOnProductPage()) {
            var thisYear = (new Date()).getFullYear();
            var departureDate = Insider.dom('.searchresult_date_description_departure').text().trim() + ' ' + thisYear;
            var returningDate = Insider.dom('.searchresult_date_description_return').text().trim() + ' ' + thisYear;
            var departureFare = parseFloat(Insider.dom('.price:eq(1)').text() || 0);
            var returningFare = parseFloat(Insider.dom('.price:last').text() || 0);
            departureDate !== '' && spApi.setCustomCookie('ins-departure-date', departureDate);
            returningDate !== '' && spApi.setCustomCookie('ins-returning-date', returningDate);
            var totalPrice = parseFloat(Insider.dom('.price:first').text().replace(',', '') || 0);
            totalPrice > 0 && spApi.setCustomCookie('ins-total-price', totalPrice);
            departureFare !== '' && spApi.setCustomCookie('ins-departure-fare', departureFare);
            returningFare !== '' && spApi.setCustomCookie('ins-returning-fare', returningFare);
        }
    });
setTimeout(function () {
    if (spApi.isOnProductPage()) {
        spApi.setCustomCookie('ins-flight-from-to', spApi.getCurrentProduct().name);
    }
}, 2000);
setTimeout(function () {
    if (spApi.isOnAfterPaymentPage()) {
        Insider.storage.localStorage.get('ins-flight-from-to', null); /* OPT-109184 */
    }
}, 2000);
var trackingCampId = 'c17';
sQuery(document).on('click', '.ar-SA[href*="/ar/"], .en-GB[href*="/en/"]', function (e) {
    var className = e.currentTarget.className;

    if (className == 'en-GB') {
        spApi.localStorageSet('ins-user-selected-lang', 'en-GB');
    } else if (className == 'ar-SA') {
        spApi.localStorageSet('ins-user-selected-lang', 'ar-SA');
    }
});
var insUserSelectedLang = spApi.localStorageGet('ins-user-selected-lang') || false;
if (insUserSelectedLang) {
    if (insUserSelectedLang == 'en-GB' && !spApi.hasParameter('en')) {
        redirectUserToLang('en');
        activateDummyCampForTracking(trackingCampId);
    } else if (insUserSelectedLang == 'ar-SA' && !spApi.hasParameter('ar')) {
        redirectUserToLang('ar');
        activateDummyCampForTracking(trackingCampId);
    }
}
function activateDummyCampForTracking(campId) {
    var CAMP_ID = campId;

    if (typeof spApi.getCamp(CAMP_ID) === 'undefined') {
        return spApi.conLog(CAMP_ID + ' not active for tracking');
    }
    spApi.conLog(CAMP_ID + ' activated for tracking');
    spApi.showCustomCamp(spApi.getCamp(CAMP_ID).camp);
}
function redirectUserToLang(lang) {
    var delay = 500;
    setTimeout(function () {
        window.location = 'https://www.flyadeal.com/' + lang + '/';
    }, delay);
}
if (typeof spApi.reInited === 'undefined' && spApi.hasParameter('book.flyadeal.com')) {
    spApi.reInited = true;
    var interval = setInterval(function () {
        if (spApi.isOnCartPage()) {
            spApi.isWebPushInitialized = false;
            spApi.reInitOnChange();
            clearInterval(interval);
        }
    }, 1000);
}
var dynamicUrl = 'https://book.flyadeal.com/#/booking/search-redirect?';
var getLanguage = function () {
    if (spApi.getLang() === 'en_US') {
        return 'en-GB';
    } else if (spApi.getLang() === 'ar_AR') {
        return 'ar-SA';
    }
};
var transformDateFormat = function (date) {
    if (typeof date !== 'undefined') {
        var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'July', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        var dateString = (/[a-zA-Z]+/g.exec(date) || [])[0];
        var dateIndex = months.indexOf(dateString) + 1;
        var dateArray = date.split(dateString);
        dateArray.splice(1, 0, dateIndex);
        return dateArray.reverse().join('-');
    }
    return 'null';
};
if (spApi.hasParameter('booking') && sQuery('.summary-outcon').exists() && !spApi.isOnAfterPaymentPage()) {
    /* OPT-109184 START */
    var searchDetails = Insider.fns.parse(Insider.storage.localStorage.get('ins-search-details') || '{}');
    var flightMode = Insider.storage.localStorage.get('ins-flight-type') || '';
    var passengers = Insider.storage.localStorage.get('ins-flight-passengers-count') || '';
    /* OPT-109184 END */
    if (flightMode === 'return') {
        flightMode = 'round';
    } else {
        flightMode = 'oneway';
        searchDetails.arriveDate = undefined;
    }
    dynamicUrl += 'culture=' + getLanguage() + '&flightType=' + flightMode + '&originCode=' +
        searchDetails.originCode + '&destinationCode=' + searchDetails.destinationCode + '&adults=' +
        (passengers[0] || 0) + '&children=' + (passengers[1] || 0) + '&infants=' +
        (passengers[2] || 0) + '&departureDate=' + transformDateFormat(searchDetails.departureDate) +
        '&arriveDate=' + transformDateFormat(searchDetails.arriveDate);
    spApi.localStorageSet('ins-last-searched-url', encodeURI(dynamicUrl));
}
spApi.customGoal = function (builderId, goalId) {
    var goalOfCamp = ((spApi.personalizationCamps[builderId] || '')['goalBuilderList'] || '')[goalId] || '';
    spApi.conLog(goalOfCamp);
    if (typeof goalOfCamp === 'undefined' || goalOfCamp === '') {
        return false;
    }
    if (goalOfCamp.type === 'rules') {
        goalOfCamp.goalList[0]['selectorString'] = 'true';
        spApi.addGoalTracking(true);
    }
};
spApi.ajaxListener = function (callback) {
    var originalOpenFunction = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
        originalOpenFunction.apply(this, arguments);
        this.addEventListener('readystatechange', function () {
            if (this.readyState === 4 && this.status === 200) {
                if (typeof callback === 'function') {
                    try {
                        callback(url, this.responseText, method);
                    } catch (error) {
                        spApi.conLog('Something is crashed, Event:' + error);
                    }
                }
            }
        });
    };
};
spApi.sendCustomGoalAlternative = function (builderId, goalId) {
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
    Insider.dom('.' + goalClass).trigger('click').remove();
};
if (spApi.hasParameter('https://book.flyadeal.com/#/booking/flights')) {
    var trackingElementSelector = '.flight-incon .title-con h2';
    sQuery(trackingElementSelector).elementLoadComplete(function () {
        if (typeof (spApi.apiReinitObserver || {}).disconnect === 'function') {
            spApi.apiReinitObserver.disconnect();
        }
        spApi.apiReinitObserver = new MutationObserver(function (mutations) {
            spApi.conLog('OPT-23336 Custom Reinit API');
            clearTimeout(spApi.customReinitInterval);
            spApi.customReinitInterval = setTimeout(function () {
                spApi.reInitOnChange();
            }, 1000);
        });
        spApi.apiReinitObserver.observe(document.querySelector(trackingElementSelector), {
            characterData: true,
            subtree: true
        });
    });
}
(function (self) {
    var isOnProductPage = spApi.isOnProductPage();
    var isOnCartPage = spApi.isOnCartPage();
    var taskId = 'opt25069';
    self.init = function () {
        self.getFlightAttributes();
    };
    self.getFlightAttributes = function () {
        var flightContainer = sQuery(self.getFlightContainerSelector());
        var departFlightContaier = flightContainer.first();
        var flightPassengers = self.getPassengers();
        var oldFlightAttributes = Insider.fns.parse(
            Insider.storage.localStorage.get('ins-flight-attributes-opt25069') || '{}'); /* OPT-72165 */
        var selectors = {};
        if (isOnProductPage) {
            selectors.departureCity = '.journey-schedule_station_city:first';
            selectors.destinationCity = '.journey-schedule_station_city:eq(1)';
        } else {
            selectors.departureCity = '.summary_airport-city:first';
            selectors.destinationCity = '.summary_airport-city:last';
        }
        var flightAttributes = {
            flight_number_1: departFlightContaier
                .find('.flight-number_caption').text().trim() || undefined,
            deparutrure_city_1: departFlightContaier.find(selectors.departureCity).text().trim() || undefined,
            destination_city_1: departFlightContaier.find(selectors.destinationCity).text().trim() || undefined,
            departureDate: self.formatDate(Insider.dom(isOnCartPage ?
                '.summary_date:first' : '.date-format:first').text())
        };
        if (flightContainer.length === 2) {
            var returnFlightContainer = flightContainer.last();
            flightAttributes.flight_number_2 = returnFlightContainer
                .find('.flight-number_caption').text().trim() || undefined;
            flightAttributes.deparutrure_city_2 = returnFlightContainer.find(selectors.departureCity).text().trim() ||
                undefined;
            flightAttributes.destination_city_2 = returnFlightContainer.find(selectors.destinationCity).text().trim() ||
                undefined;
            flightAttributes.returnDate = self.formatDate(Insider.dom(isOnCartPage ?
                '.summary_date:last' : '.date-format:last').text());
        }
        flightAttributes.adults = flightPassengers[0] || 1;
        flightAttributes.children = flightPassengers[1] || 0;
        flightAttributes.infants = flightPassengers[2] || 0;
        if (isOnProductPage) {
            flightAttributes.last_search_url = window.location.href;
        } else if (isOnCartPage) {
            var departureVat = parseFloat(Insider.dom('.price-resume_record_price:eq(3)').text().substring(3));
            var returnVat = parseFloat(Insider.dom('.price-resume_record_price:eq(7)').text().substring(3));

            flightAttributes.flightVat = departureVat + returnVat;
            flightAttributes.last_search_url = oldFlightAttributes.last_search_url;
        }
        spApi.storageData('ins-flight-attributes-' + taskId, JSON.stringify(flightAttributes));
    };
    self.getFlightContainerSelector = function () {
        if (isOnProductPage) {
            return '.journey-select_container';
        } else if (isOnCartPage) {
            return '.summary_journey';
        }
    };
    self.getPassengers = function () {
        if (isOnProductPage) {
            return sQuery('#ipt-pass b').text().split('');
        } else if (isOnCartPage) {
            var storedAttributes = JSON.parse(spApi.storageData('ins-flight-attributes-' + taskId) || '{}');
            var cartPagePassengers = [
                storedAttributes.adults,
                storedAttributes.children,
                storedAttributes.infants
            ];
            return cartPagePassengers;
        }
    };
    self.formatDate = function (dateString) {
        var match = dateString.match(/\d.*/);
        dateString = match ? match[0] : '';
        var date = new Date(dateString);
        var monthCurrent = date.getMonth() + 1;
        var dayCurrent = date.getDate();
        date = date.getFullYear() + '-' + (monthCurrent < 10 ? '0' + monthCurrent : monthCurrent) +
            '-' + (dayCurrent < 10 ? '0' + dayCurrent : dayCurrent);
        return date;
    };
    if (isOnProductPage || isOnCartPage) {
        self.init();
    }
    var isOnTargetPage = Insider.fns.hasParameter('booking/flights');
    if (isOnTargetPage) {
        Insider.fns.onElementLoaded('.slick-slide.slick-active', function () {
            Insider.eventManager.once('click.api:init:flight:date:click', '.slick-slide.slick-active', function () {
                this.classList.value.indexOf('current') === -1 &&
                    setTimeout(function () {
                        isOnProductPage = spApi.isOnProductPage();
                        isOnCartPage = spApi.isOnCartPage();
                        taskId = 'opt25069';
                        if (isOnProductPage || isOnCartPage) {
                            Insider.logger.log('The user changed flight date storage will change!!!');
                            self.init();
                        }
                    }, 500);
            });
        }).listen();
    }
})({});
spApi.getFlightAttribute = function (attribute) {
    return JSON.parse(spApi.storageData('ins-flight-attributes-opt25069') || '{}')[attribute];
};
(function () {
    var flightDestination = [];

    if (spApi.isOnProductPage()) {
        sQuery('[name="form-field-name"]').elementLoadComplete(function () {
            sQuery('[name="form-field-name"]').each(function (index, element) {
                flightDestination.push(sQuery(element).val());

                spApi.localStorageSet('ins-flight-destination-opt-27517', flightDestination.sort().join('_'));
            });
        });
    }
})();
(function (self) {
    var bannerImages = [{
        origin: 'Dammam',
        destination: 'Abha',
        url: 'https://image.useinsider.com/flyadeal/c166/BYqr8uPkxv9Z8e0NYL4k1558516709.jpg'
    },
    {
        origin: 'Dammam',
        destination: 'Jazan',
        url: 'https://image.useinsider.com/flyadeal/c166/P36fYRRRL7cxWrkA09dW1558517582.jpg'
    },
    {
        origin: 'Jeddah',
        destination: 'Dammam',
        url: 'https://image.useinsider.com/flyadeal/c166/WkgHaxFJF8lw5oUBWygg1558517722.jpg'
    },
    {
        origin: 'Jeddah',
        destination: 'Qassim',
        url: 'https://image.useinsider.com/flyadeal/c166/H0WzvuSx0jFDZ2QNwGex1558518667.jpg'
    },
    {
        origin: 'Jeddah',
        destination: 'Riyadh',
        url: 'https://image.useinsider.com/flyadeal/c166/V499ShUKu4NMFzUZWsh01558519668.jpg'
    },
    {
        origin: 'Jeddah',
        destination: 'Tabuk',
        url: 'https://image.useinsider.com/flyadeal/c166/wFM8Ml1GbbgrgqWF4c6i1558519713.jpg'
    },
    {
        origin: 'Riyadh',
        destination: 'Madinah',
        url: 'https://image.useinsider.com/flyadeal/c166/rQfcTD8PnfRiZxBFnMlR1558520063.jpg'
    }];
    var objectForAbandoners = JSON.parse(spApi.storageData('ins-visited-data-27441')) || {
        booking_abandoner: false,
        cart_abandoner: false,
        booking_visited: false,
        cart_visited: false,
        last_searched_flight_date: undefined,
        url_according_to_destination: undefined
    };

    self.init = function () {
        self.setAbandonersVisitInformation();
        self.setAbandonersLeaveInformation();
        self.setFlightDate();
        self.setImageForDestination();
        self.resetData();
    };

    self.setAbandonersVisitInformation = function () {
        if (spApi.hasParameter('booking/seats')) {
            objectForAbandoners.booking_visited = true;
            objectForAbandoners.cart_visited = false;

            self.saveData();
        } else if (spApi.hasParameter('booking/payment')) {
            objectForAbandoners.cart_visited = true;
            objectForAbandoners.booking_visited = false;

            self.saveData();
        }
    };

    self.setAbandonersLeaveInformation = function () {
        if (objectForAbandoners.cart_visited) {
            objectForAbandoners.cart_abandoner = true;
            objectForAbandoners.booking_abandoner = false;

            self.saveData();
        } else if (objectForAbandoners.booking_visited) {
            objectForAbandoners.booking_abandoner = true;
            objectForAbandoners.cart_abandoner = false;

            self.saveData();
        }
    };

    self.setFlightDate = function () {
        spApi.ajaxListener(function (url, response) {
            if (url.indexOf('availabilityRequests') > -1) {
                var parsedResponse = JSON.parse(response);
                var departureDate = (((parsedResponse.schedules[0] || {})[0] || {}).departureDate || '');
                var departureDateInMilliseconds = (new Date(departureDate)).getTime();

                objectForAbandoners.last_searched_flight_date = departureDateInMilliseconds;

                self.saveData();
            }
        });
    };

    self.setImageForDestination = function () {
        if (spApi.hasParameter('/booking/flights')) {
            var destinationString = sQuery.trim(sQuery('.sticky-padtop .flight-incon .txt-con h2 b:eq(1)').text());
            var destinationImage = undefined;

            sQuery.each(bannerImages, function () {
                if (this.destination === destinationString) {
                    destinationImage = this.url;

                    return;
                }
            });

            objectForAbandoners.url_according_to_destination = destinationImage;

            self.saveData();
        }
    };

    self.resetData = function () {
        var currentDate = (new Date()).getTime();
        var lastFlightSearchDate = objectForAbandoners.last_searched_flight_date;

        if (spApi.isOnAfterPaymentPage() || currentDate > lastFlightSearchDate) {
            var resetObjectForAbandoners = {
                booking_abandoner: false,
                cart_abandoner: false,
                booking_visited: false,
                cart_visited: false,
                last_searched_flight_date: undefined,
                url_according_to_destination: undefined
            };

            spApi.storageData('ins-visited-data-27441', resetObjectForAbandoners);
        }
    };

    self.saveData = function () {
        spApi.storageData('ins-visited-data-27441', objectForAbandoners);
    };

    self.init();
})({});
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
Insider.__external.listenAjaxRequestsNew = function (callback) {
    'use strict';

    var oldSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.send = function (sendData) {
        this.addEventListener('readystatechange', function () {
            if (this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(this.responseURL, this.responseText, sendData);
            }
        });
        oldSend.apply(this, arguments);
    };
};
Insider.__external.ajaxListener = function (callback) {
    'use strict';

    var oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob' &&
                this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(url, this.response, method);
            }
        });
        oldOpen.apply(this, arguments);
    };
};

Insider.__external.recommendSeat = function (params) {
    var self = {};
    var builderId = params.builderId;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var freeSeats = [];
    var currentTab = 0;
    var seatMapSelector = '.seatmap_wrap';
    var localStorageName = 'ins-seat-selected-' + variationId;
    var selectedFlightSeats = {
        0: {},
        1: {}
    };

    self.init = function () {
        Insider.fns.onElementLoaded(seatMapSelector + ' button.selected.current', function () {
            var desiredSeatsExist = Insider.dom('button.' + params.selectFrom[0] + ':not(.unavailable), ' +
                'button.' + params.selectFrom[1] + ':not(.unavailable)').length > 0;
            var isEligibleToShow = Insider.fns.isNull(Insider.campaign.getCampaignStorage(variationId)) ||
                Object.keys(Insider.campaign.shownCampaigns).indexOf(variationId) > -1;
            var isNumberOfPassengersOne = Number(Insider.dom('.paxtype_total .paxtype_total_value').text()) === 1;

            if (desiredSeatsExist && isNumberOfPassengersOne && isEligibleToShow) {
                Insider.campaign.custom.show(variationId);

                selectedFlightSeats = Insider.storage.get(localStorageName) || selectedFlightSeats;

                self.generateFreeSeats();
                self.listenEvents();
                self.handlePartnerSelection();

                if (params.initialCall) {
                    self.handleSelection();
                    self.handleTabChange();
                    params.initialCall = null;
                }

                if (!isControlGroup && Object.keys(selectedFlightSeats[currentTab]).length === 0) {
                    self.selectSeat();
                }

            } else if (isNumberOfPassengersOne) {
                self.handleSelection();
                self.handleTabChange();
            }
        }).listen();
    };

    self.getSeatType = function ($element) {
        return ($element.attr('class')).split(' ').filter(function (className) {
            return className.indexOf('seat_') > -1;
        }).join('');
    };

    self.generateFreeSeats = function () {
        freeSeats = [];

        Insider.dom(seatMapSelector + ' .hide-visually').nodes.forEach(function ($element) {
            var $seatElement = Insider.dom($element).parent();

            if (Insider.dom($element).find('.price').length === 0 && $seatElement.hasClass('unavailable') === false) {
                var seatType = self.getSeatType($seatElement);

                if (freeSeats.indexOf(seatType) === -1) {
                    freeSeats.push(seatType);
                }
            }
        });
    };

    self.listenEvents = function () {
        var continueButtonSelector = 'button.amount-summary_button-action, ' +
            'button:contains("Skip step"), button:contains("Continue")';

        Insider.eventManager.once('click.ins:seat:continue' + variationId, continueButtonSelector, function () {
            selectedFlightSeats = Insider.storage.get(localStorageName) || selectedFlightSeats;

            var firstTrip = selectedFlightSeats[0] || {};
            var secondTrip = selectedFlightSeats[1] || {};

            if (firstTrip.free === true || secondTrip.free === true) {
                Insider.__external.sendCustomGoal(builderId, params.freeSeatGoalId, true);
            }

            if (firstTrip.upgraded === true || secondTrip.upgraded === true) {
                Insider.__external.sendCustomGoal(builderId, params.upgradedSeatGoalId, true);
            }
        });
    };

    self.setSeatStorage = function (seatType) {
        var isFree = freeSeats.some(function (className) {
            return seatType === className;
        });
        var isUpgraded = params.standardSeats.every(function (className) {
            return seatType !== className;
        });

        selectedFlightSeats[currentTab]['seatType'] = seatType;
        selectedFlightSeats[currentTab]['free'] = isFree;
        selectedFlightSeats[currentTab]['upgraded'] = isUpgraded;

        Insider.storage.set({
            name: localStorageName,
            value: selectedFlightSeats,
        });
    };

    self.handlePartnerSelection = function () {
        var $selectedSeatElement = Insider.dom(seatMapSelector + ' button.selected.current');
        var partnerSelectionType = self.getSeatType($selectedSeatElement);

        if (isControlGroup) {
            self.setSeatStorage(partnerSelectionType);
        } else {
            params.selectFrom.every(function (segment) {
                return segment !== partnerSelectionType;
            }) ? false : self.setSeatStorage(partnerSelectionType);
        }
    };

    self.handleSelection = function () {
        Insider.__external.ajaxListener(function (url, response, method) {
            if (url.indexOf('/service/seat') > -1 && method === 'PATCH') {
                setTimeout(function () {
                    var $seatSelected = Insider.dom(seatMapSelector + ' button.selected.current');
                    var selectedSeatClass = self.getSeatType($seatSelected);

                    self.setSeatStorage(selectedSeatClass);
                }, 500);
            }
        });
    };

    self.findAvailableSeats = function () {
        var $availableSeatsPriorityFirst = Insider.dom('button.' + params.selectFrom[0] + ':not(.unavailable)');
        var $availableSeatsPrioritySecond = Insider.dom('button.' + params.selectFrom[1] + ':not(.unavailable)');

        if ($availableSeatsPriorityFirst.length > 0) {
            return $availableSeatsPriorityFirst;
        } else if ($availableSeatsPrioritySecond.length > 0) {
            return $availableSeatsPrioritySecond;
        }
    };

    self.handleTabChange = function () {
        Insider.eventManager.once('click.ins-change-tab' + variationId, 'button[name="segmentSelectorTab"]',
            function () {
                var $seatMapElement = document.querySelector(seatMapSelector);

                Insider.observer.observe($seatMapElement, function () {
                    Insider.observer.disconnect($seatMapElement);

                    currentTab = Insider.dom('button[name="segmentSelectorTab"].active').index();
                    self.init();
                });
            });
    };

    self.selectSeat = function () {
        var $availableSeat = self.findAvailableSeats().first();
        var selectSeatModalSelector = '.seat_details_wrap button.seat_actions_button-primary';

        $availableSeat.click();

        Insider.fns.onElementLoaded($availableSeat.parent().find(selectSeatModalSelector), function ($element) {
            $element.click();
        }).listen();
    };

    self.init();
};
(function (self) {
    self.init = function () {
        self.setEvent();
    };

    self.setEvent = function () {
        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            Insider.fns.onElementLoaded('.summary_journeys', function () {
                var $outboundFlightInfo = Insider.dom('.summmary_journeys_item-departure');
                var $returnFlightInfo = Insider.dom('.summmary_journeys_item-return');

                var outboundFlightDate = {
                    flightDay: $outboundFlightInfo.find('.summary_date_day').text(),
                    flightMonth: $outboundFlightInfo.find('.summary_date_month').text(),
                    flightYear: $outboundFlightInfo.find('.summary_date_year').text(),
                    flightTime: $outboundFlightInfo.find('.summary_time').text().split(' ')[0],
                };
                var returnFlightDate = {
                    flightDay: $returnFlightInfo.find('.summary_date_day').text(),
                    flightMonth: $returnFlightInfo.find('.summary_date_month').text(),
                    flightYear: $returnFlightInfo.find('.summary_date_year').text(),
                    flightTime: $returnFlightInfo.find('.summary_time').text().split(' ')[0],
                };

                var exactOutboundFlightDateTime = Object.values(outboundFlightDate).join(' ');
                var exactReturnFlightDateTime = Object.values(returnFlightDate).join(' ');

                var fourHoursBeforeOutboundFlight =
                    Insider.dateHelper.addMinutesToGivenTime(exactOutboundFlightDateTime, -240).toISOString();
                var fourHoursBeforeReturnFlight =
                    Insider.dateHelper.addMinutesToGivenTime(exactReturnFlightDateTime, -240).toISOString();

                Insider.track('events', [{
                    event_name: 'flight_departure',
                    event_params: {
                        four_hour_before_departure: fourHoursBeforeOutboundFlight,
                        four_hour_before_return_departure: fourHoursBeforeReturnFlight,
                    }
                }]);
            }).listen();
        }
    };

    self.init();
})({});
(function (self) {
    var isMobile = Insider.browser.isMobile();
    var contactListIds = [64];

    self.init = function () {
        self.setEvent();
    };

    self.setEvent = function () {
        if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
            Insider.__external.ajaxListener(function (url, response, method) {
                if (method === 'POST' && url.indexOf('/accounts/api/v1/subscriber') > -1 && response &&
                (Insider.fns.parse(response) || {}).success) {
                    var email = Insider.dom('#newsletterInput').val();

                    Insider.fns.validateEmail(email) && self.sendEmailToCRM(email);
                }
            });
        } else {
            Insider.logger.log('Insider.__external.ajaxListener is not a function');
        }
    };

    self.sendEmailToCRM = function (email) {
        Insider.request.post({
            url: 'https://unification.useinsider.com/api/attribute/v2/update',
            data: Insider.fns.stringify({
                partner: Insider.partner.name,
                source: (isMobile ? 'mobile' : 'web'),
                immediate: true,
                users: [{
                    identifiers: {
                        em: email
                    },
                    attributes: {
                        lid: contactListIds,
                        eo: true,
                        la: Insider.systemRules.call('getLang')
                    },
                    append: true
                }]
            }),
            headers: {
                'Content-Type': 'application/json'
            },
            success: function () {
                Insider.logger.log('Submission to CRM is successful.');
            },
            error: function () {
                Insider.logger.log('Submission to CRM failed please check the request.');
            }
        });
    };

    self.init();
})({});
Insider.__external.tenerHandler = function (sendData, callback) {
    if (this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
        callback(this.responseURL, this.response, sendData);
    }
};

Insider.__external. = function (callback) {
    var oldSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.send = function (sendData) {
        this.removeEventListener('readystatechange',
            Insider.__external.xhrListenerHandler.bind(this, sendData, callback));
        this.addEventListener('readystatechange',
            Insider.__external.xhrListenerHandler.bind(this, sendData, callback));
        oldSend.apply(this, arguments);
    };
};
(function () {
    if (Insider.fns.hasParameter('booking/select')) {
        var searchedFlightsStorageName = 'ins-searched-flights-91431';
        /* OPT-92307 START */
        var lastFlight = {};
        var lastSearchedFlight = Insider.dom('.journey-selector-outbound .route_text:last').text();
        var lastSearchedFlightURL = Insider.fns.parseURL().rawHref;

        if (lastSearchedFlight) {
            lastFlight = {
                flightTo: lastSearchedFlight,
                lastSearchedFlightURL: lastSearchedFlightURL
            };
        }
        /* OPT-92307 END */
        Insider.storage.localStorage.set({
            name: searchedFlightsStorageName,
            value: lastFlight, /* OPT-92307 */
            expires: 365
        });
    }
})();
/* OPT-91431 END */
/* OPT-119549 START */
(function (self) {
    'use strict';

    self.init = function () {
        if (Insider.fns.hasParameter('/booking')) {
            self.setEvents();
        }
    };

    self.setEvents = function () {
        Insider.fns.onElementLoaded('.journey-selector_selected-date', function (event) {
            self.getDates(event);
        }).listen();

        Insider.fns.onElementLoaded('.journey-selector_selected-date:eq(1)', function (event) {
            self.getDates(event);
        }).listen();
    };

    self.getDates = function (event) {
        var storageName = 'ins-departure-return-dates-116628';

        var dateSelectors = {
            day: '.day',
            month: '.month',
            year: '.year',
            time: '.journey-schedule_time-departure',
        };

        var months = (Insider.systemRules.call('getLang') === 'ar_AR') ? {
            يناير: '01',
            فبراير: '02',
            مارس: '03',
            أبريل: '04',
            مايو: '05',
            يونيو: '06',
            يوليو: '07',
            أغسطس: '08',
            سبتمبر: '09',
            أكتوبر: '10',
            نوفمبر: '11',
            ديسمبر: '12',
        } : {
            january: '01',
            february: '02',
            march: '03',
            april: '04',
            may: '05',
            june: '06',
            july: '07',
            august: '08',
            september: '09',
            october: '10',
            november: '11',
            december: '12',
        };

        var isReturnExist = Insider.dom('.label_text').text().indexOf('Return') > -1 ||
            Insider.dom('.label_text').text().indexOf('العودة') > -1;
        var departureDate = '';
        var returnDate = '';

        var currentAttributes = Insider.storage.localStorage.get(storageName) || {};
        var isDeparture = Insider.dom(event).parent().find('header').text().indexOf('Departure') > -1 ||
            Insider.dom(event).parent().find('header').text().indexOf('المغادرة') > -1;

        if (isDeparture) {
            departureDate = Insider.dom(event).find(dateSelectors.year).text() + '-' +
                    months[Insider.dom(event).find(dateSelectors.month).text().toLowerCase()] + '-' +
                    Insider.dom(event).find(dateSelectors.day).text() + 'T00:00:00Z';

            if (departureDate.indexOf('undefined') < 0) {
                currentAttributes.departure = {
                    date: departureDate,
                    time: departureDate.replace('00:00:00', Insider.dom(event).parent()
                        .find(dateSelectors.time).text().split(' ')[1] + ':00')
                };
            }
        } else {
            returnDate = isReturnExist ? Insider.dom(event).find(dateSelectors.year).text() + '-' +
                    months[Insider.dom(event).find(dateSelectors.month).text().toLowerCase()] + '-' +
                    Insider.dom(event).find(dateSelectors.day).text() + 'T00:00:00Z' : '';

            if (isReturnExist) {
                currentAttributes.return = {
                    date: returnDate,
                    time: returnDate.replace('00:00:00', Insider.dom(event).parent()
                        .find(dateSelectors.time).text().split(' ')[1] + ':00')
                };
            }
        }

        Insider.storage.localStorage.set({
            name: storageName,
            value: currentAttributes,
            expires: 30
        });
    };

    self.init();
})({});
/* OPT-119549 END */
/* OPT-124882 START */
(function (self) {
    'use strict';

    self.init = function () {
        if (Insider.fns.hasParameter('/booking/select')) {
            self.parseQuery();
        }
    };

    self.parseQuery = function () {
        var queries = Insider.fns.parse('{"' + decodeURI(Insider.fns.parseURL().search.substring(1).replace(/&/g, '","')
            .replace(/=/g, '":"')) + '"}');

        Insider.storage.localStorage.set({
            name: 'ins-parse-queries-124882',
            value: queries,
            expires: 60
        });
    };

    self.init();
})({});
/* OPT-124882 END */
/* OPT-127577 START */
(function () {
    Insider.dom('.ins-custom-hide-127577').remove();

    if (Insider.fns.hasParameter('booking-confirmation')) {
        var customStyle = '.ins-ghost{ display: none }';

        Insider.dom('<style>').addClass('ins-custom-hide-127577').html(customStyle).appendTo('head');
    }
})();
/* OPT-127577 END */
/* OPT-133169 START */
function setStorageForMeal(storageName) {
    if (Insider.dom('.services-card.is-selected').exists()) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: true,
            expires: 14
        });
    } else {
        Insider.storage.localStorage.remove(storageName);
    }
}

if (Insider.fns.hasParameter('/seatmap')) {
    if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
        Insider.__external.ajaxListener(function (url, response, method) {
            if (method === 'GET' && url.indexOf('https://www.flyadeal.com/booking/api/v1/booking/session') > -1) {
                var dataForm = response && JSON.parse(response);
                var seatData = dataForm && (((dataForm.booking || {}).pax[0] || {}).segmentsInfo || {});
                var firstSeat = (seatData[0] || {}).seat;
                var secondSeat = (seatData[1] || {}).seat;

                secondSeat = secondSeat === undefined ? 'oneway' : secondSeat;

                seatData && Insider.storage.localStorage.set({
                    name: 'ins-is-selected-seat-133169',
                    value: firstSeat !== '' && secondSeat !== '',
                    expires: 14
                });
            }
        });
    } else {
        Insider.logger.log('Insider.__external.ajaxListener is not a function.');
    }
} else if (Insider.fns.hasParameter('/meals')) {
    var storageNameForMeal = 'ins-is-selected-meal-133169';
    var roundTrip = '.amount-summary_button-action';
    var oneWay = '.ui-num-ud_button';

    Insider.eventManager.once('click.remove:meal:133169', roundTrip + ', ' + oneWay, function (event) {
        var $targetElement = Insider.dom(event['_originalTarget']);
        var selector = $targetElement.hasClass('amount-summary_button-action') ? roundTrip : 'div.loading';

        setTimeout(function () {
            if (!Insider.dom(selector).exists()) {
                setStorageForMeal(storageNameForMeal);
            }
        }, 2000);
    });
}
/* OPT-133169 END */
/* OPT-135096 START */
Insider.__external.listenFetchRequest = function (callback) {
    var originalFetchFunction = window.fetch;

    window.fetch = function (url, options) {
        var response = originalFetchFunction.apply(this, arguments);

        try {
            callback(url, response, options);
        } catch (error) {
            Insider.errorBag.add({
                className: '',
                methodName: 'listenFetchRequest:freeJS',
                stack: error,
            });
        }

        return response;
    };
};
/* OPT-135096 END */
/* OPT-147081 START */
((self) => {
    'use strict';

    const storageNames = {
        baggageStatus: 'ins-baggage-status-147081',
        mealStatus: 'ins-meal-status-147081',
        journeyInformation: 'ins-journey-information-147081'
    };

    const selectors = {
        addOnsContinueButton: '[data-target*=#exampleModal]',
        baggageCount: '.baggages_count_numbers',
        mealsContainer: '.key-value-list.summary_card_passenger.not-check-in.ng-star-inserted > div[class*=passenger-baggages]:even',
        increaseButton: '.increase_button',
        journeyWrapper: '.journey-selector_header_route:visible',
        routeText: '.route_text',
        flightDate: 'span.journey-info-label.city_code_label:visible', /* OPT-147606 */
        flightNumber: '.flight_number:visible',
        departureTime: '.origin_wrap > .journey-schedule_time:visible',
        destinationTime: '.destination_wrap > .journey-schedule_time:visible'
    };

    self.init = () => {
        if (Insider.systemRules.call('isOnCategoryPage')) {
            self.trackBaggageStatus();
            self.listenMealSelection();
        } else if (Insider.systemRules.call('isOnCartPage')) {
            self.setJourneyInformation();
        }
    };

    self.trackBaggageStatus = () => {
        Insider.utils.opt.ajaxListener((url) => {
            if (Insider.fns.has(url, 'hit.api.useinsider.com/hit') &&
                Insider.fns.parseURL().rawHref === 'https://flyadeal.com/en/add-ons') {
                const hasBaggage =
                    Insider.dom(selectors.baggageCount).nodes?.some(($node) => Number($node.innerText.trim()) > 0);

                self.setStorage(storageNames.baggageStatus, hasBaggage);
            }
        });
    };

    self.setStorage = (storageName, data) => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: data,
            expires: 365
        });
    };

    self.listenMealSelection = () => {
        const { mealsContainer, increaseButton } = selectors;

        Insider.fns.onElementLoaded(mealsContainer, () => {
            const hasMeal = Insider.dom(mealsContainer).nodes?.some(($node) => $node.innerText.trim() !== '');

            self.setStorage(storageNames.mealStatus, hasMeal);
        }).listen();

        Insider.fns.onElementLoaded(increaseButton, () => {
            Insider.eventManager.once('click.check:meal:status:147081', increaseButton, () => {
                setTimeout(() => {
                    self.listenMealSelection();
                }, 3000);
            });
        }).listen();
    };

    self.setJourneyInformation = () => {
        const { journeyWrapper, routeText, flightDate, flightNumber, departureTime, destinationTime } = selectors;
        const { journeyInformation: journeyInformationStorageName } = storageNames;
        const journeyInformation = {};

        Insider.fns.onElementLoaded(journeyWrapper, () => {
            if (Insider.fns.hasParameter('/payment-details')) {
                Insider.storage.localStorage.remove(journeyInformationStorageName);
            }

            Insider.dom(journeyWrapper).accessNodes(($node, index) => {
                const $cities = Insider.dom($node).find(routeText);
                const dateText = Insider.dom(flightDate).getNode(index)?.innerText;
                const departureTimeText = Insider.dom(departureTime).getNode(index)?.innerText;
                const destinationTimeText = Insider.dom(destinationTime).getNode(index)?.innerText;

                journeyInformation[`departure_${ index + 1 }`] = $cities.getNode(0)?.innerText;
                journeyInformation[`destination_${ index + 1 }`] = $cities.getNode(1)?.innerText;
                journeyInformation[`departure_${ index + 1 }_date`] = self.formatDate(dateText, departureTimeText);
                journeyInformation[`destination_${ index + 1 }_date`] = self.formatDate(dateText, destinationTimeText);
                /* OPT-147606 START */
                journeyInformation[`departure_${ index + 1 }_time`] = departureTimeText;
                journeyInformation[`destination_${ index + 1 }_time`] = destinationTimeText;
                journeyInformation['flight_io'] = Insider.utils.getDataFromIO('basket', 'line_items') ?? [];
                /* OPT-147606 END */
                journeyInformation[`flight_number_${ index + 1 }`] =
                    Insider.dom(flightNumber).getNode(index)?.innerText;
            });
        }).listen();

        self.setStorage(journeyInformationStorageName, journeyInformation);
    };

    self.formatDate = (dateString = '', time = '') => {
        const date = new Date(dateString);
        const day = date.getDate();
        const month = date.getMonth() + 1;
        const year = date.getFullYear();
        let outputString = '';

        /* OPT-147610 START */
        outputString=Insider.systemRules.call('getLang')!=='ar_AR'?`${ day < 10 ? '0' : '' }${ day }.${ month < 10 ? '0' : '' }${ month }.${ year } ${ time.trim()
            .replace(':', '.') }`:`${ dateString } ${ time.trim().replace(':', '.') }`
        return outputString
        /* OPT-147610 END */
    };

    self.init();
})({});
/* OPT-147081 END */
/* OPT-147606 START */
(()=>{if(Insider.systemRules.call('isOnAfterPaymentPage')){const lastPurchase=Insider.storage.localStorage.get('ins-journey-information-147081')??{};lastPurchase.flight_io?.forEach((item)=>{const itemInfo=item.product?.custom??{};if(itemInfo.journey_type==='Departure'&&itemInfo.destination){lastPurchase.departure_1_date=itemInfo.flight_date?.split('-').reverse().join('.')??''}else if(itemInfo.journey_type==='Return'&&itemInfo.destination){lastPurchase.departure_2_date=itemInfo.flight_date?.split('-').reverse().join('.')??''}});lastPurchase.passengerCount=Insider.storageAccessor.customAttributes().flight_passenger_count_number??0;Insider.storage.localStorage.set({name:'ins-last-purchase-information-147606',value:lastPurchase,expires:Insider.dateHelper.addDay(365)});}})({});
/* OPT-147606 END */
/* OPT-147610 START */
((self) => {'use strict';const storageName = 'ins-page-reached-147610';const storageValue = Insider.storage.localStorage.get(storageName) || { payment: false, afterPayment: false };const abandonedPurchase = Insider.storage.localStorage.get('ins-journey-information-147081') ?? {}; /* OPT-147607 */self.init = () => {if (Insider.fns.hasParameter('payment-details')) {storageValue.payment = true;self.setStorage(storageName, storageValue);}
if (Insider.systemRules.call('isOnAfterPaymentPage') && storageValue.payment) {storageValue.payment = false;storageValue.afterPayment = true;self.setStorage(storageName, storageValue);}
if (Insider.systemRules.call('isOnMainPage') && storageValue.payment && !storageValue.afterPayment) {/* OPT-147607 START */abandonedPurchase.passengerCount = Insider.storageAccessor.customAttributes().flight_passenger_count_number ?? 0;abandonedPurchase.cartAbandoner = true;self.setStorage('ins-cart-abandoner-147607', abandonedPurchase);/* OPT-147607 END */self.setStorage('ins-search-abandoner-147610', true);}};self.setStorage = (name, value) => {Insider.storage.localStorage.set({name,value,expires: Insider.dateHelper.ONE_MONTH_AS_DAYS,});};self.init();})({});/* OPT-147610 END */
