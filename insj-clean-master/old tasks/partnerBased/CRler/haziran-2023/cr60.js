/* OPT-126263 START */
(function (self) {
    'use strict';

    var userDateVLength = Insider.storage.localStorage.get('ins-userDateV').length;
    var builderId = userDateVLength > 1 ? 1164 : 1163;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var storageName = 'ins-hold-first-page-url-126263';
    var storageData = Insider.storage.localStorage.get(storageName) || {};
    var currentPage =  Insider.fns.parseURL().rawHref;
    var visitedPageNumber = 1;

    self.init = function () {
        if (variationId && !isControlGroup) {
            self.setStorage();
            self.setVisitedPageNumber();
            self.checkUserOnSecondPage();
        }
    };

    self.setStorage = function (value) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: value,
            expires: 30
        });
    };

    self.setVisitedPageNumber = function () {
        if (storageData.firstPage && storageData.firstPage !== currentPage) {
            storageData['visitedPageNumber'] = storageData['visitedPageNumber'] + 1;

            self.setStorage(storageData);
        } else {
            storageData['visitedPageNumber'] = visitedPageNumber;
            storageData['firstPage'] = currentPage;

            self.setStorage(storageData);
        }
    };

    self.checkUserOnSecondPage = function () {
        if (storageData.visitedPageNumber === 2) {
            Insider.campaign.info.show(variationId);
            storageData['firstPage'] = 'empty';

            self.setStorage(storageData);
        }
    };

    self.init();
})({});
/* OPT-126263 END */