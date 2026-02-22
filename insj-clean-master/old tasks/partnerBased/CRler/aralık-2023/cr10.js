/* OPT-58140 Start */
(function (self) {
    self.init = function () {
        if (Insider.systemRules.call('isOnProductPage')) {
            self.changeProductUrl();
        }
    };

    self.changeProductUrl = function () {
        setTimeout(function () {
            var versusData = (Insider.storage.localStorage.get('insiderVersusData') || {});

            (versusData['ru_RU'] || []).forEach(function (product) {
                if (product.id === Insider.systemRules.call('getCurrentProduct').id) {
                    product.url = window.location.href;
                }
            });

            self.updateVersusStorage(versusData);
        }, 1000);
    };

    self.updateVersusStorage = function (versusData) {
        Insider.storage.set({
            name: 'insiderVersusData',
            value: versusData,
            expires: Insider.dateHelper.addDay(365)
        }, 'localStorage', true);
    };

    self.init();
})({});
/* OPT-58140 End */

/* OPT-65780 Start */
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
/* OPT-65780 End */

/* OPT-65722 Start */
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
/* OPT-65722 End */

/* OPT-143789 START */
((self) => {
    'use strict';

    const visitedHotelsStorage = Insider.storage.localStorage.get('ins-visited-hotels-143789') || {
        visitedHotels: [],
        eliteHotelAmount: 0
    };
    const visitedHotelList = visitedHotelsStorage.visitedHotels;
    const hotelId = Insider.utils.getDataFromIO('product', 'id');

    self.init = () => {
        if (Insider.systemRules.call('isOnProductPage') && !Insider.fns.has(visitedHotelList, hotelId)) {
            self.updateVisitedHotels();
            self.hotelCheck();
        }
    };

    self.updateVisitedHotels = () => {
        visitedHotelList.length >= 10 && visitedHotelList.splice(0, visitedHotelList.length - 9); /* OPT-146099 */
        visitedHotelsStorage.visitedHotels = [...visitedHotelList, hotelId];

        self.setStorage();
    };

    self.setStorage = () => {
        Insider.storage.localStorage.set({
            name: 'ins-visited-hotels-143789',
            value: visitedHotelsStorage,
            expires: Insider.dateHelper.addDay(365) /* OPT--146099 */
        });
    };

    self.hotelCheck = () => {
        const requestData = {
            partnerName: Insider.partner.name,
            lists: {
                otelList_OPT143789: [hotelId]
            }
        };

        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/inone/product-list/check',
            data: requestData,
            success(response) {
                if (!Insider.fns.isEmptyArray(response.data['otelList_OPT143789'])) {
                    visitedHotelsStorage.eliteHotelAmount++;

                    self.setStorage();
                }
            },
            error(err) {
                Insider.logger.log(err.response);
            },
            parse: true
        });
    };

    self.init();
})({});
/* OPT-143789 END */