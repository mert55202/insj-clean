/* OPT-97267 START */
(function (self) {
    'use strict';

    var requiredTimeSpendOnSite = 15;
    var partnerUrl = 'kayra.com';
    var builderId = 98;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var storageName = 'ins-is-time-on-site-opt-97267';
    var navigationType = performance.getEntriesByType('navigation')[0].type;
    var currentTimeSpendOnSite = 0;
    var timer = Insider.fns.noop();

    self.init = function () {
        self.checkSession();
    };

    self.setTimeSpendOnSite = function (initialValue) {
        currentTimeSpendOnSite = initialValue;
        currentTimeSpendOnSite++;

        if (currentTimeSpendOnSite === requiredTimeSpendOnSite) {
            Insider.campaign.info.show(variationId);
            clearInterval(timer);
        }

        self.setStorage(currentTimeSpendOnSite);
    };

    self.setStorage = function (spendTime) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: spendTime
        });
    };

    self.checkSession = function () {
        if (document.referrer.search(partnerUrl) === -1 && navigationType !== 'reload') {
            Insider.storage.remove(storageName);
            self.setTimerInterval();
        } else if (navigationType === 'reload' &&
            Insider.storage.localStorage.get(storageName) !== requiredTimeSpendOnSite) {
            self.setTimerInterval();
        } else if (document.referrer.search(partnerUrl) !== -1 &&
            Insider.storage.localStorage.get(storageName) !== requiredTimeSpendOnSite) {
            self.setTimerInterval();
        }
    };

    self.setTimerInterval = function () {
        timer = setInterval(function () {
            self.setTimeSpendOnSite(Insider.storage.localStorage.get(storageName) || 0);
        }, 1000);
    };

    self.init();
})({});

false;
/* OPT-97267 END */