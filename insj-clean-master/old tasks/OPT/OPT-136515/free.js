/* OPT-103650 START */
Insider.__external.changeLocationConfig = function (options) {
    var activeVariationId = Insider.campaign.userSegment.segments[options.builderId];

    if (!activeVariationId) {
        return false;
    }

    function changeLocation(variationId) {
        var camp = Insider.campaign.get(variationId) || {};
        var ps = camp.pageSettings || camp.ps || {};
        var locationConfig = ps.locationConfig || {};

        if (options.selectedElement) {
            locationConfig.selectedElement = options.selectedElement;
        }

        if (options.insertAction) {
            locationConfig.insertAction = options.insertAction;
        }
    }

    Insider.campaign.isControlGroup(activeVariationId)
        ? changeLocation(Insider.campaign.getFirstVariationByBuilderId(options.builderId).vi)
        : changeLocation(activeVariationId);

    return true;
};
/* OPT-103650 END */

/* OPT-107502 START */
(function (self) {
    'use strict';

    var keywordsStorageName = 'ins-keywords-opt-107502';
    var keywordsStorage = {};

    self.init = function () {
        keywordsStorage = self.getStorageData();

        if (keywordsStorage.topSearches.length === 0) {
            self.getSearchedKeywords();
        }

        if (window.location.pathname === '/search') {
            var searchedKeyword = new URLSearchParams(window.location.search).get('q') || '';

            if (!keywordsStorage.userSearches[searchedKeyword]) {
                self.setSearchedKeyword(searchedKeyword);
            }
        }
    };

    self.getStorageData = function () {
        return Insider.storage.localStorage.get(keywordsStorageName) || {
            userSearches: {},
            topSearches: [],
        };
    };

    self.getSearchedKeywords = function () {
        Insider.request.get({
            url: 'https://cronus.useinsider.com/api/boynernew/get-searched-key-words',
            success: function (xhr) {
                var response = JSON.parse(xhr.response || '{ success: false, data: [] }');

                if (response.success) {
                    keywordsStorage.topSearches = response.data;

                    self.setStorageData();
                }
            },
        });
    };

    self.setStorageData = function () {
        Insider.storage.localStorage.set({
            name: keywordsStorageName,
            value: Insider.fns.assign(self.getStorageData(), keywordsStorage),
            expires: Insider.dateHelper.addMinutes(15),
        });
    };

    self.setSearchedKeyword = function (keyword) {
        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/boynernew/set-searched-key-word',
            data: {
                keyword: keyword,
            },
            success: function (xhr) {
                var success = JSON.parse(xhr.response || '{ success: false }').success;

                if (success) {
                    keywordsStorage.userSearches[keyword] = true;

                    self.setStorageData();
                }
            },
        });
    };

    self.init();
})({});
/* OPT-107502 END */

/* OPT-120435 START */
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
/* OPT-120435 END */

[
    {
        ID: 22570,
        ValueText: 'Bel Çantası',
    },
    {
        ID: 27824,
        ValueText: 'Çanta İçi Düzenleyici',
    },
    {
        ID: 38338,
        ValueText: 'Çapraz Çanta',
    },
    {
        ID: 21117,
        ValueText: 'Cüzdan',
    },
    {
        ID: 19784,
        ValueText: 'El Çantası',
    },
    {
        ID: 20904,
        ValueText: 'Evrak Çantası',
    },
    {
        ID: 21152,
        ValueText: 'Kartlık',
    },
    {
        ID: 21257,
        ValueText: 'Laptop Çantası',
    },
    {
        ID: 26483,
        ValueText: 'Omuz Çantası',
    },
    {
        ID: 26122,
        ValueText: 'Pasaportluk',
    },
    {
        ID: 21918,
        ValueText: 'Plaj Çantası',
    },
    {
        ID: 21514,
        ValueText: 'Portföy',
    },
    {
        ID: 21591,
        ValueText: 'Portföy Çanta',
    },
    {
        ID: 22319,
        ValueText: 'Postacı Çantası',
    },
    {
        ID: 19825,
        ValueText: 'Sırt Çantası',
    },
    {
        ID: 362065,
        ValueText: 'Telefon Çantası',
    },
    {
        ID: 38322,
        ValueText: 'Telefon Kılıfı',
    },
    {
        ID: 22832,
        ValueText: 'Torba Çanta',
    },
    {
        ID: 22144,
        ValueText: 'Tote Çanta',
    }
]