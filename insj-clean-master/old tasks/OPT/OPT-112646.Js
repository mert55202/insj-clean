spApi.setAjaxListener = function (callback) {
    var listenHTTPRequest = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        listenHTTPRequest.apply(this, arguments);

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


// SD-39958 start

if (Insider.storage.localStorage.get('insClientEmail') !== null && spApi.hasParameter('https://tr.benetton.com/Uye')) { /* OPT-109184 */
    sQuery('#Register_Email').val(Insider.storage.localStorage.get('insClientEmail')); /* OPT-109184 */
    
    /* OPT-109184 START */
    Insider.storage.localStorage.set({
        name: 'insClientEmail',
        value: null
    });
    /* OPT-109184 END */
}

// SD-39958 end

//SD-41144 start
(function (self) {
    var genders = {
        man: ['erkek', 'bay'],
        woman: ['kadin', 'kadın', 'bayan'],
        child: ['cocuk', 'çocuk'],
    };
    var defaultData = {
        man: 0,
        woman: 0,
        child: 0,
        expiresDate: ''
    };

    self.init = function () {
        self.defineWishlistEvent();
        self.defineGenderStorage();
    };

    self.defineGenderStorage = function () {
        if (Insider.systemRules.call('isOnProductPage')) {
            var categories = Insider.systemRules.call('getProductCategories').join(' ').toLowerCase();
            var expiresDate = new Date();

            expiresDate.setMonth(expiresDate.getMonth() + 1);
            defaultData.expiresDate = expiresDate;

            var storageName = 'product-gender-count';
            var allGenderStorageData = Insider.storage.get(storageName) || defaultData;

            allGenderStorageData = new Date(allGenderStorageData.expiresDate) <= new Date() ? defaultData :
                allGenderStorageData;

            if (self.isInThis(genders.child, categories)) {
                allGenderStorageData['child'] += 1;
            } else if (self.isInThis(genders.woman, categories)) {
                allGenderStorageData['woman'] += 1;
            } else if (self.isInThis(genders.man, categories)) {
                allGenderStorageData['man'] += 1;
            }

            Insider.storage.set({
                name: storageName,
                value: allGenderStorageData,
                expires: 30
            });
        }
    };

    self.isInThis = function (genderKey, categories) {
        return genderKey.some(function (item) {
            return categories.indexOf(item) > -1;
        });
    };

    self.defineWishlistEvent = function () {
        var favoriCookieName = 'wish-list-added';
        var favoriteButtonSelector = '.p-favorite,.btn-favorite';

        Insider.eventManager.off('click.insFavorite', favoriteButtonSelector)
            .on('click.insFavorite', favoriteButtonSelector, function () {
                Insider.storage.set({
                    name: favoriCookieName,
                    value: (Insider.storage.get(favoriCookieName) || 0) + 1,
                    expires: 30
                });
            });

        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            Insider.storage.set({
                name: favoriCookieName,
                value: 0,
                expires: 30
            });
        }
    };

    self.init();
})({});
//SD-41144 end

if (spApi.isOnProductPage()) {
    /* OPT-109184 START */
    Insider.storage.localStorage.set({
        name: 'ins-last-visited-product',
        value: Insider.systemRules.call('getCurrentProduct').name.replace(/\s+/g, ' '),
        expires: 365
    });
    /* OPT-109184 END */
}

/* OPT-13887 Start */
if (spApi.isOnProductPage()) {
    var breadCrumbInformations = spApi.getProductCategories(); /* OPT-25502 */

    spApi.updateHowMuchCategoryVisited = function (categoryName) {
        var storageName = 'ins-' + categoryName + '-category-visited-count';
        var visitedNumber = parseInt(spApi.storageData(storageName) || 0);

        spApi.storageData(storageName, visitedNumber + 1);
    };

    Array.prototype.insIsContain = function (query) {
        return this.filter(function (value) {
            return value === query;
        }).length > 0;
    };

    Array.prototype.insIsContainAll = function (args) {
        return this.filter(function (value) {
            return args.insIsContain(value);
        }).length === args.length;
    };

    if (breadCrumbInformations.insIsContainAll(['Erkek Çocuk'])) {
        spApi.updateHowMuchCategoryVisited('erkek-cocuk');
    }

    if (breadCrumbInformations.insIsContainAll(['Kız Çocuk'])) {
        spApi.updateHowMuchCategoryVisited('kiz-cocuk');
    }

    if (breadCrumbInformations.insIsContainAll(['Kadın', 'Kazak & Hırka'])) {
        spApi.updateHowMuchCategoryVisited('kadin-triko');
    }

    if (breadCrumbInformations.insIsContainAll(['Kız Çocuk', 'Kapüşonlu Mont'])) {
        spApi.updateHowMuchCategoryVisited('kiz-cocuk-mont');
    }
}

spApi.isSpecifiedCategoryVisitedMoreThan = function (categoryName, frequency) {
    return parseInt(spApi.storageData(categoryName) || 0) >= frequency;
};
/* OPT-13887 End */

/* OPT-14848 start */
spApi.sendCustomGoal = function (builderId, goalId) {
    var goalOfCamp = spApi.personalizationCamps[builderId]['goalBuilderList'][goalId];

    if (typeof goalOfCamp === 'undefined') {
        return false;
    }

    goalOfCamp.goalList[0]['selectorString'] = 'true;';
    spApi.addGoalTracking();
};
/* OPT-14848 end */

/* OPT-42504 Start */
(function (self) {
    var storageName = 'ins-visitors-buyers-new-season-OPT-42505';
    var storageData = Insider.storage.localStorage.get(storageName) || {
        mainCategoryOnCart: [],
        newSeasonVisit: false,
        mainCategory: [],
        purchased: false
    };

    self.init = function () {
        if (Insider.systemRules.call('isOnProductPage')) {
            self.setInfoOnProductPage();
        } else if (Insider.systemRules.call('isOnCategoryPage') &&
            Insider.systemRules.call('getCategories').indexOf('Yeni Sezon') > -1) {
            self.setInfoOnCategoryPage();
        } else if (Insider.systemRules.call('isOnCartPage') || Insider.fns.hasParameter('Siparis') /* OPT-42505 */ ) {
            self.setInfoOnCartPage();
        }

        /* OPT-42505 Start */
        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            storageData.purchased = true;
        }
        /* OPT-42505 End */

        self.updateStorage();
    };

    self.setInfoOnProductPage = function () {
        var newProductIds = ['31203', '31204', '32203', '32204'];
        var initialId = (Insider.dom('.pro-detail .p-alternate:visible').attr('data-code') || '').slice(0, 5);

        storageData.newSeasonVisit = newProductIds.indexOf(initialId) > -1;

        self.getCategory(Insider.systemRules.call('getCurrentProduct').cats[0]);
    };

    self.setInfoOnCategoryPage = function () {
        storageData.newSeasonVisit = true;

        self.getCategory(Insider.systemRules.call('getCategories')[0]);
    };

    self.setInfoOnCartPage = function () {
        ((Insider.storage.localStorage.get('ins-cart-product-list') || {}).productList || []).forEach(
            function (product) {
                if (product.url.indexOf('cocuk') > -1) {
                    !(storageData.mainCategoryOnCart.indexOf('Çocuk') > -1) &&
                    storageData.mainCategoryOnCart.push('Çocuk');
                } else if (product.url.indexOf('erkek') > -1) {
                    !(storageData.mainCategoryOnCart.indexOf('Erkek') > -1) &&
                    storageData.mainCategoryOnCart.push('Erkek');
                } else if (product.url.indexOf('kadin') > -1) {
                    !(storageData.mainCategoryOnCart.indexOf('Kadın') > -1) &&
                    storageData.mainCategoryOnCart.push('Kadın');
                }
            });
        self.updateStorage();
    };

    self.getCategory = function (category) {
        (window.location.href.indexOf('cocuk') > -1 || category.indexOf('ebek') > -1) && (category = 'Çocuk');

        !(storageData.mainCategory.indexOf(category) > -1) && storageData.mainCategory.push(category);

        self.updateStorage();
    };

    self.updateStorage = function () {
        Insider.storage.localStorage.set({
            name: storageName,
            value: storageData,
            expires: 30
        });
    };

    Insider.__external.visitersAndBuyersNewSeasonOPT42505 = function () {
        return Insider.storage.localStorage.get(storageName) || {};
    };

    self.init();
})({});
/* OPT-42504 End */

/* OPT-52304 START */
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
/* OPT-52304 END */

/* OPT-57255 START */
Insider.eventManager.once('click.user:dropdown:logout', '.user-dropdown ul li:last', function () {
    Insider.storage.localStorage.set({
        name: 'ins-cart-product-list',
        value: {
            totalQuantity: 0,
            productList: []
        }
    });
});
/* OPT-57255 END */

/* OPT-68099 Start */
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
        ? changeLocation(Insider.campaign.getFirstVariationByBuilderId(options.builderId).variationId)
        : changeLocation(activeVariationId);

    return true;
};
/* OPT-68099 End */

/* OPT-112646 START */
(function (self) {
    'use strict';

    var isOnCategoryPage = Insider.systemRules.call('isOnCategoryPage');
    var isOnProductPage = Insider.systemRules.call('isOnProductPage');
    var categoryName = Insider.systemRules.call('getCategories').toString() || '';
    var categories = Insider.storage.localStorage.get('ins-visited-categories-opt-112646') ||
        {
            named: {
                'Kadin': false,
                'KADIN,Üst Giyim,Kazak & Hırka': false,
                'KADIN,Üst Giyim,Sweatshirt': false,
                'KADIN,Dış Giyim': false,
                'KADIN,Alt Giyim,Pantolon & Etek': false,
                'KADIN,Elbise & Tulum': false,
                'Erkek': false,
                'ERKEK,Sweatshirt': false,
                'ERKEK,Üst Giyim,Gömlek & T Shirt,Polo T Shirt': false,
                'ERKEK,Dış Giyim': false,
                'ERKEK,Kazak & Hırka': false,
                'DİĞER (MART 2023 ÖNCESİ),Valiz & Bavul': false,
                'Erkek Çocuk Giyim   Tüm Ürünler | Benetton': false,
                'ERKEK ÇOCUK ( 6 – 14 YAŞ),Üst Giyim,Sweatshirt': false,
                'ERKEK ÇOCUK ( 6 – 14 YAŞ),Eşofman Altı & Takımı': false,
                'ERKEK ÇOCUK ( 6 – 14 YAŞ),Mont & Kaban': false,
                'ERKEK BEBEK ( 1 – 6 YAŞ)': false,
                'ERKEK BEBEK ( 1 – 6 YAŞ),Sweatshirt': false,
                'ERKEK BEBEK ( 1 – 6 YAŞ),Eşofman Altı & Takımı': false,
                'Kız Çocuk Giyim   Tüm Ürünler | Benetton': false,
                'KIZ ÇOCUK ( 6– 14 YAŞ),Üst Giyim,Sweatshirt': false,
                'KIZ ÇOCUK ( 6– 14 YAŞ),Mont & Kaban': false,
                'KIZ ÇOCUK ( 6– 14 YAŞ),Pantolon & Tayt': false,
                'KIZ BEBEK ( 1 – 6 YAŞ)': false,
                'KIZ BEBEK ( 1 – 6 YAŞ),Sweatshirt': false,
                'KIZ BEBEK ( 1 – 6 YAŞ),Mont & Kaban': false,
                'KIZ BEBEK ( 1 – 6 YAŞ),Pantolon & Tayt': false,
                'BEBEK': false,
                'BEBEK,Takım & Body': false,
                'BEBEK,Salopet & Tulum': false,
                'BEBEK,Alt Giyim,Eşofman Altı Ve Takımı': false,
            },
            unNamed: {
                'https://tr.benetton.com/tum-urunler?t=12871': false,
                'https://tr.benetton.com/tum-urunler?t=12863': false,
                'https://tr.benetton.com/tum-urunler?t=8837': false
            },
            productVisitedOnes: {
                'KADIN': 0,
                'ERKEK': 0,
                'ERKEK ÇOCUK ( 6 – 14 YAŞ)': 0,
                'KIZ ÇOCUK ( 6– 14 YAŞ)': 0,
                'BEBEK': 0
            },
            lastVisitedProducts: []
        };

    self.init = function () {
        if (isOnCategoryPage) {
            if (categoryName !== 'TÜM ÜRÜNLER' && self.checkCategoryExistence()) {
                categories.named[categoryName] = true;
            } else if (categoryName === 'TÜM ÜRÜNLER' && self.checkUrlCategoryExistence()) {
                categories.unNamed[window.location.href] = true;
            }

            self.saveToStorage();
        } else if (isOnProductPage && self.checkProductCategory()) {
            var isProductExist = categories.lastVisitedProducts.some(function (productUrl) {
                return productUrl === Insider.systemRules.call('getCurrentProduct').url || '';
            });

            if (!isProductExist && categories.productVisitedOnes[self.checkProductCategory()] < 3) {
                categories.lastVisitedProducts.push(Insider.systemRules.call('getCurrentProduct').url);
                categories.productVisitedOnes[self.checkProductCategory()] += 1;

                self.saveToStorage();
            }
        }
    };

    self.checkCategoryExistence = function () {
        var isExist = Object.keys(categories.named).some(function (element) {
            return element === categoryName;
        });

        return isExist;
    };

    self.checkUrlCategoryExistence = function () {
        var isExist = Object.keys(categories.unNamed).some(function (element) {
            return element === window.location.href;
        });

        return isExist;
    };

    self.checkProductCategory = function () {
        var category = Object.keys(categories.productVisitedOnes).filter(function (element) {
            return Insider.systemRules.getProductCategories().indexOf(element) !== -1;
        });

        return category[0];
    };

    self.saveToStorage = function () {
        Insider.storage.localStorage.set({
            name: 'ins-visited-categories-opt-112646',
            value: categories,
            expires: Insider.dateHelper.addDay(365)
        });
    };

    self.init();
})({});
/* OPT-112646 END */