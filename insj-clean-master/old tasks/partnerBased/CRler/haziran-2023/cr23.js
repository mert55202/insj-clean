/* OPT-118201 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 2240 : 2239;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var storageName = 'ins-products-pax-and-date-opt-118201';
    var currentProductId = Insider.systemRules.call('getCurrentProduct').id || '';
    var monthNumbersAndNames = {
        '01': 'Oca',
        '02': 'Şub',
        '03': 'Mar',
        '04': 'Nis',
        '05': 'May',
        '06': 'Haz',
        '07': 'Tem',
        '08': 'Ağu',
        '09': 'Eyl',
        '10': 'Eki',
        '11': 'Kas',
        '12': 'Ara'
    };

    self.init = function () {
        self.setDefaultData();
        self.setEvents();
    };

    self.setDefaultData = function () {
        var storageData = Insider.storage.localStorage.get(storageName) || [];
        var searchCriteria = {
            productId: currentProductId,
            checkInDay: (Insider.dom('#startDateDetail').val() || '').split('.')[0],
            checkInMonth: monthNumbersAndNames[(Insider.dom('#startDateDetail')() || '').split('.')[1]],
            checkOutDay: (Insider.dom('#endDateDetail').val() || '').split('.')[0],
            checkOutMonth: monthNumbersAndNames[(Insider.dom('#endDateDetail').val() || '').split('.')[1]],
            paxNumber: Insider.dom('#pax-info').val() || ''
        };
        var hasProductVisitedBefore = storageData.some(function (productData) {
            if (productData.productId === currentProductId) {
                return true;
            }
        });

        !hasProductVisitedBefore && storageData.push(searchCriteria);

        self.setStorage(storageData);
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.info:changed:with:update:button:' + variationId, '#detailDateUpdateBtn',
            function () {
                var storageData = Insider.storage.localStorage.get(storageName) || [];
                var searchCriteria = {
                    productId: currentProductId,
                    checkInDay: (Insider.dom('#startDateDetail').val() || '').split('.')[0],
                    checkInMonth: monthNumbersAndNames[(Insider.dom('#startDateDetail').val() || '').split('.')[1]],
                    checkOutDay: (Insider.dom('#endDateDetail').val() || '').split('.')[0],
                    checkOutMonth: monthNumbersAndNames[(Insider.dom('#endDateDetail').val() || '').split('.')[1]],
                    paxNumber: Insider.dom('#pax-info').val() || ''
                };

                var hasProductVisitedBefore = storageData.some(function (productData, index) {
                    if (productData.productId === currentProductId) {
                        storageData[index] = searchCriteria;

                        return true;
                    }
                });

                !hasProductVisitedBefore && storageData.push(searchCriteria);

                self.setStorage(storageData);
            });
    };

    self.setStorage = function (storageValue) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: storageValue,
            expires: 365
        });
    };

    variationId && self.init();
})({});

false;
/* OPT-118201 END */