/* OPT-111289 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 9864 : 9771;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var introductionDoneStorageName = 'ins-introduction-done-opt-111289';
    var filteredCategoriesCountersStorageName = 'ins-filter-counters-opt-111289';
    var filteredCategoriesCountersStorageData = Insider.storage.localStorage.get(filteredCategoriesCountersStorageName)
        || [];
    var numberOfAppliedFilters = 0;
    var introductionCloseTime = 4000;
    var indexOfCategory = -1;
    var isOnTagOrSearchPage = Insider.fns.hasParameter('arama?q=') || Insider.fns.hasParameter('/etiket/');
    var filtersForTagAndSearchPages = [];
    var newAppliedFilters = [];
    var filterTitle = '';
    var filterValue = '';

    var classes = {
        container: 'ins-personal-filter-container-' + variationId,
        header: 'ins-header-' + variationId,
        body: 'ins-body-' + variationId,
        filter: 'ins-filter-' + variationId,
        selectedFilter: 'ins-selected-filter-' + variationId,
        overlay: 'ins-overlay-' + variationId,
        focusOnOverlay: 'ins-focus-on-overlay-' + variationId,
        tooltipContainer: 'ins-tooltip-container-' + variationId,
        tooltipHeader: 'ins-tooltip-header-' + variationId,
        tooltipBody: 'ins-tooltip-body-' + variationId,
        filterValue: 'ins-filter-value-' + variationId,
        clonedArea: 'ins-cloned-filter-area-' + variationId,
        cloneItemLabel: 'ins-cloned-filter-item-label-' + variationId,
        cloneCloseButton: 'ins-cloned-close-button-' + variationId,
        join: 'sp-custom-' + variationId,
        style: 'ins-custom-style-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    var partnerSelectors = {
        mobileSelectedFilters: '.filter-menu-item__selected-items',
        desktopSelectedFilters: '.applied-filters__applied-filter',
        desktopSelectedFilterTitle: '.applied-filters__filter',
        desktopSelectedFilterValue: '.applied-filters__value',
        /* OPT-116243 START */
        combinedFilter: '.quick-filters__item--combined',
        oversizeFilter: '.quick-filters__item--oversize',
        switchFilter: '.switch-filter',
        switchButton: '.switch-button', /* OPT-118253 */
        selectedCombinedFilter: '.quick-filters__item--combined-selected',
        selectedOversizeFilter: '.quick-filters__item--oversize-selected',
        switchOnFilter: '.switch-button--switch-on',
        /* OPT-116243 END */
        colorFilterValueText: '.color-filter-option__text',
        filterValueText: '.filter-option__text',
        productListContentArea: '.product-list__content-area',
        mobileFilterArea: '.mobile-filter-area',
        mobileFilterBackButton: '.mobile-filter-container__close-button'
    };

    /* OPT-116243 START */
    var selectorOfAllFilter = partnerSelectors.filterValueText + ', ' +
        partnerSelectors.colorFilterValueText + ', ' + partnerSelectors.combinedFilter + ', ' +
        partnerSelectors.oversizeFilter + ', ' + partnerSelectors.switchFilter;
    /* OPT-116243 END */

    /* OPT-118253 START */
    var selectedQuickFiltersSelector = partnerSelectors.selectedCombinedFilter + ', ' +
        partnerSelectors.selectedOversizeFilter + ', ' + partnerSelectors.switchOnFilter;
    var switchButtonClassName = 'switch-button';
    /* OPT-118253 END */

    self.init = function () {
        self.controlThePage();
        isMobile && self.listenMobileToCreate();
    };

    self.controlThePage = function () {
        var getCategories = Insider.systemRules.call('getCategories');
        var currentMainCategory = '';
        var currentSubCategory = '';

        if (isOnTagOrSearchPage || getCategories[0] === 'Outlet Ürünler') { /* OPT-116243 */
            var oldAppliedCategories = [];
            var appliedCategories = [];

            filtersForTagAndSearchPages = [];

            self.getProductTypeAndGender(appliedCategories);
            self.detectOldAppliedCategories(appliedCategories, oldAppliedCategories);
            self.getFiltersOfOldAppliedCategories(oldAppliedCategories);

            numberOfAppliedFilters = filtersForTagAndSearchPages.length;

            self.sortFiltersByCounters(filtersForTagAndSearchPages);
            self.getCurrentAppliedFilters();
            self.createFavoriteFilters();
        } else if (Insider.systemRules.call('isOnCategoryPage') && getCategories.length === 2) {
            currentMainCategory = getCategories[0];
            currentSubCategory = getCategories[1];

            self.setAppliedFilterToStorage(currentMainCategory, currentSubCategory);
            self.createFavoriteFilters();
        /* OPT-116243 START */
        } else if ((getCategories[0] || '') === 'Outlet') {
            currentMainCategory = getCategories[1] || '';
            currentSubCategory = getCategories[2] || '';

            self.setAppliedFilterToStorage(currentMainCategory, currentSubCategory);
            self.createFavoriteFilters();
        }
        /* OPT-116243 END */
    };

    self.getProductTypeAndGender = function (categoriesToPush) {
        if (isMobile) {
            Insider.dom(partnerSelectors.mobileSelectedFilters).each(function (index, element) {
                filterTitle = Insider.dom(element).parent().text().split(' (')[0];

                if (filterTitle === 'Cinsiyet' || filterTitle === 'Ürün Tip') {
                    var filterValues = Insider.dom(element).text().split(', ');

                    filterValues.forEach(function (currentValue) {
                        categoriesToPush.push(currentValue);
                    });
                }
            });
        } else {
            Insider.dom(partnerSelectors.desktopSelectedFilters).each(function (index, element) {
                filterTitle = Insider.dom(element).children(partnerSelectors.desktopSelectedFilterTitle).text();
                filterValue = Insider.dom(element).children(partnerSelectors.desktopSelectedFilterValue).text();

                if (filterTitle === 'Ürün Tip' || filterTitle === 'Cinsiyet') {
                    categoriesToPush.push(filterValue);
                }
            });
        }
    };

    self.detectOldAppliedCategories = function (currentCategories, oldCategories) {
        (filteredCategoriesCountersStorageData || []).forEach(function (counter) {
            var temporaryMainCategory = '';
            var temporarySubCategory = '';

            currentCategories.forEach(function (appliedCategory) {
                if (counter.mainCategory === appliedCategory) {
                    temporaryMainCategory = counter.mainCategory;
                } else if (counter.subCategory === appliedCategory) {
                    temporarySubCategory = counter.subCategory;
                }
            });

            if (temporaryMainCategory !== '' && temporarySubCategory !== '') {
                oldCategories.push([temporaryMainCategory, temporarySubCategory]);
            }
        });
    };

    self.getFiltersOfOldAppliedCategories = function (oldCategories) {
        if (!filtersForTagAndSearchPages.length) {
            oldCategories.forEach(function (oldAppliedCategory) {
                filteredCategoriesCountersStorageData.some(function (filterCounters) {
                    if (filterCounters.mainCategory === oldAppliedCategory[0]
                        && filterCounters.subCategory === oldAppliedCategory[1]) {
                        (filterCounters.filters || []).forEach(function (filter) {
                            filtersForTagAndSearchPages.indexOf(filter) === -1
                                && filtersForTagAndSearchPages.push(filter);
                        });

                        return true;
                    }
                });
            });
        }
    };

    self.sortFiltersByCounters = function (filters) {
        filters.sort(function (a, b) {
            return b.counter - a.counter;
        });
    };

    self.getCurrentAppliedFilters = function () {
        if (isMobile) {
            if (Insider.dom('.range-filter').exists()) {
                filterTitle = 'Fiyat';
            } else {
                filterTitle = (Insider.dom('.filter-option-search-box input').attr('placeholder') || '').split(' ')[0];
            }

            if (filterTitle === 'Renk') {
                Insider.dom('.color-filter-option--selected').each(function (index, element) {
                    filterValue = Insider.dom(element).children(partnerSelectors.colorFilterValueText).text();

                    self.pushTheFilters(newAppliedFilters, filterTitle, filterValue);
                });
            } else {
                Insider.dom('.lcw-checkbox__checkbox--checked').each(function (index, element) {
                    filterValue = Insider.dom(element).parents('.lcw-checkbox')
                        .siblings(partnerSelectors.filterValueText).text();

                    self.pushTheFilters(newAppliedFilters, filterTitle, filterValue);
                });
            }

            /* OPT-118253 START */
            Insider.dom(selectedQuickFiltersSelector).each(function (index, element) {
                var elementsClassName = Insider.dom(element).nodes[0].className || '';

                if (elementsClassName.indexOf('quick-filters__item') > -1) {
                    filterTitle = 'Hızlı Filtre';
                    filterValue = Insider.dom(element).text();
                } else if (elementsClassName.indexOf(switchButtonClassName) > -1) {
                    filterTitle = 'Hızlı Filtre';
                    filterValue = 'Sadece İndirimdekiler';
                }

                self.pushTheFilters(newAppliedFilters, filterTitle, filterValue);
            });
            /* OPT-118253 END */
        } else {
            /* OPT-116243 START */
            Insider.dom(partnerSelectors.desktopSelectedFilters + ', ' + selectedQuickFiltersSelector) /* OPT-118253 */
                .each(function (index, element) {
                    var elementsClassName = Insider.dom(element).nodes[0].className || '';

                    if (elementsClassName.indexOf('applied-filters__applied-filter') > -1) {
                        filterTitle = Insider.dom(element).children(partnerSelectors.desktopSelectedFilterTitle).text();
                        filterValue = Insider.dom(element).children(partnerSelectors.desktopSelectedFilterValue).text();
                    } else if (elementsClassName.indexOf('quick-filters__item') > -1) {
                        filterTitle = 'Hızlı Filtre';
                        filterValue = Insider.dom(element).text();
                    } else if (elementsClassName.indexOf(switchButtonClassName) > -1) {
                        filterTitle = 'Hızlı Filtre';
                        filterValue = 'Sadece İndirimdekiler';
                    }

                    self.pushTheFilters(newAppliedFilters, filterTitle, filterValue);
                });
            /* OPT-116243 END */
        }
    };

    self.pushTheFilters = function (filterArray, title, value) {
        filterArray.push({
            title: title,
            value: value,
            counter: 1
        });
    };

    self.createFavoriteFilters = function () {
        if (numberOfAppliedFilters > 0) {
            if (variationId && !Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildHTML();
                self.setCSS();
                self.closeControlForOverlay();
                self.setEvents();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.setAppliedFilterToStorage = function (currentMainCategory, currentSubCategory) {
        var previouslyAppliedFiltersStorageName = 'ins-previously-applied-filters-opt-111289';
        var previouslyAppliedFiltersStorageData = Insider.storage.localStorage.get(previouslyAppliedFiltersStorageName)
            || [];

        previouslyAppliedFiltersStorageData =
            self.clearArrayIfStillNotInSameCategory(previouslyAppliedFiltersStorageData, currentMainCategory,
                currentSubCategory);

        self.getCurrentAppliedFilters();

        var newAddedFilter = newAppliedFilters.filter(function (newAppliedFilter) {
            return !((previouslyAppliedFiltersStorageData[0] || {}).filters.some(function (previouslyAppliedFilters) {
                return (previouslyAppliedFilters || {}).value === (newAppliedFilter || {}).value;
            }));
        });

        var isCategoryExistInPastCategories =
            self.isCategoryExistInPastCategories(currentMainCategory, currentSubCategory);

        var isFilterExistInPastFilters = isCategoryExistInPastCategories
            && self.isFilterExistInPastFilters(newAddedFilter);

        (previouslyAppliedFiltersStorageData[0] || {}).filters = newAppliedFilters;

        self.setStorage(previouslyAppliedFiltersStorageName, previouslyAppliedFiltersStorageData);

        if (newAddedFilter.length) {
            if (!isCategoryExistInPastCategories) {
                filteredCategoriesCountersStorageData.push(previouslyAppliedFiltersStorageData[0]);

                indexOfCategory = filteredCategoriesCountersStorageData.length - 1;

                self.sortFiltersByCounters((filteredCategoriesCountersStorageData[indexOfCategory] || {}).filters);
                self.replaceFiltersIfNecessary(newAddedFilter, filteredCategoriesCountersStorageData);
                self.setStorage(filteredCategoriesCountersStorageName, filteredCategoriesCountersStorageData);
            } else if (isCategoryExistInPastCategories && !isFilterExistInPastFilters) {
                self.pushTheFilters((filteredCategoriesCountersStorageData[indexOfCategory] || {}).filters,
                    newAddedFilter[0].title, newAddedFilter[0].value);

                self.sortFiltersByCounters((filteredCategoriesCountersStorageData[indexOfCategory] || {}).filters);
                self.replaceFiltersIfNecessary(newAddedFilter, filteredCategoriesCountersStorageData);
                self.setStorage(filteredCategoriesCountersStorageName, filteredCategoriesCountersStorageData);
            } else if (isFilterExistInPastFilters) {
                self.sortFiltersByCounters((filteredCategoriesCountersStorageData[indexOfCategory] || {}).filters);
                self.replaceFiltersIfNecessary(newAddedFilter, filteredCategoriesCountersStorageData);
                self.setStorage(filteredCategoriesCountersStorageName, filteredCategoriesCountersStorageData);
            }
        }

        numberOfAppliedFilters = ((filteredCategoriesCountersStorageData[indexOfCategory] || {}).filters || []).length;
    };

    self.listenMobileToCreate = function () {
        var observer = new MutationObserver(Insider.fns.debounce(function (mutations) {
            mutations.forEach(function (mutation) {
                var addNodesClassName = ((mutation.addedNodes || [])[0] || {}).className;
                var removedNodesClassName = ((mutation.removedNodes || [])[0] || {}).className;

                if (addNodesClassName === 'mobile-filter-area' || removedNodesClassName === 'filter'
                    || removedNodesClassName === 'color-filter' || removedNodesClassName === 'range-filter') {
                    isOnTagOrSearchPage ? self.controlThePage() : self.createFavoriteFilters();
                }
            });
        }, 200));

        if (Insider.dom(partnerSelectors.productListContentArea).exists()) {
            observer.observe(Insider.dom(partnerSelectors.productListContentArea).nodes[0],
                {
                    attributes: false,
                    childList: true,
                    characterData: false,
                    subtree: true
                });
        } else {
            Insider.logger.log(partnerSelectors.productListContentArea + ' not exists.');
        }
    };

    self.clearArrayIfStillNotInSameCategory = function (previouslyCategories, currentMainCategory, currentSubCategory) {
        var isStillInTheSameCategory = (previouslyCategories[0] || {}).mainCategory === currentMainCategory
            && (previouslyCategories[0] || {}).subCategory === currentSubCategory;

        if (!isStillInTheSameCategory) {
            previouslyCategories = [];

            previouslyCategories.push({
                mainCategory: currentMainCategory,
                subCategory: currentSubCategory,
                filters: []
            });
        }

        return previouslyCategories;
    };

    self.isCategoryExistInPastCategories = function (currentMainCategory, currentSubCategory) {
        return filteredCategoriesCountersStorageData.some(function (filterCounters, categoryIndex) {
            if (filterCounters.mainCategory === currentMainCategory
                && filterCounters.subCategory === currentSubCategory) {
                indexOfCategory = categoryIndex;

                return true;
            }
        });
    };

    self.isFilterExistInPastFilters = function (newAddedFilter) {
        return (filteredCategoriesCountersStorageData[indexOfCategory] || {}).filters.some(function (filterData) {
            if (filterData.value === (newAddedFilter[0] || {}).value) {
                filterData.counter++;

                return true;
            }
        });
    };

    self.replaceFiltersIfNecessary = function (newAddedFilter, countersOfFilters) {
        var allAppliedFilter = countersOfFilters[indexOfCategory].filters;
        var newAddedFilterIndex = 0;
        var newAddedFilterCounter = 0;

        allAppliedFilter.some(function (appliedFilter, index) {
            if (appliedFilter.value === newAddedFilter[0].value) {
                newAddedFilterIndex = index;
                newAddedFilterCounter = appliedFilter.counter;

                return true;
            }
        });

        if ((allAppliedFilter[3] || {}).counter === newAddedFilterCounter) {
            allAppliedFilter.splice(3, 0, allAppliedFilter[newAddedFilterIndex]);
            allAppliedFilter.splice((newAddedFilterIndex + 1), 1); /* OPT-116243 */
        }
    };

    self.setStorage = function (storageName, storageData) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: storageData,
            expires: Insider.dateHelper.addDay(365)
        });
    };

    self.reset = function () {
        Insider.dom(selectors.container + ', ' + selectors.overlay + ', ' + selectors.style).remove();
    };

    self.setCSS = function () {
        var styleText =
        selectors.container + ' {' +
            'max-height: 135px;' +
            'position: relative;' +
        '}' +
        selectors.header + ' {' +
            'height: 31px;' +
            'background-color: white;' +
            'border-top-left-radius: 5px;' +
            'border-top-right-radius: 5px;' +
            'display: flex;' +
            'align-items: center;' +
            'font-weight: 600;' +
            'color: #555;' +
        '}' +
        selectors.header + ' span {' +
            'margin-left: 5px;' +
        '}' +
        selectors.body + ' {' +
            'background-color: white;' +
            'border-radius: 5px;' +
            'font-weight: 600;' +
            'color: #555555;' +
        '}' +
        selectors.filter + ' {' +
            'font-family: "Open Sans", sans-serif;' +
            'font-size: 12px;' +
            'border-radius: 50px;' +
            'border: 1px solid #555555;' +
            'padding: 4px 10px 3px 10px;' +
            'cursor: pointer;' +
            'width: fit-content;' +
            'max-width: 115px;' +
            'height: fit-content;' +
            'position: relative;' +
        '}' +
        selectors.filter + ' img {' +
            'display: none;' +
        '}' +
        selectors.filter + ' div {' +
            'max-width: 115px;' +
            'overflow: hidden;' +
            'line-height: 1.8;' +
            'text-overflow: ellipsis;' +
            'white-space: nowrap;' +
        '}' +
        selectors.selectedFilter + ' {' +
            'border: 2px solid #193db0;' +
            'cursor: default;' +
        '}' +
        selectors.selectedFilter + ' img {' +
            'display: block !important;' +
            'position: absolute;' +
            'top: -6px;' +
            'right: -1px;' +
            'width: 17px;' +
            'height: 17px;' +
            'cursor: pointer;' +
        '}' +
        selectors.overlay + ' {' +
            'background-color: rgba(0,0,0,0.5);' +
            'width: 100%;' +
            'height: 100%;' +
            'z-index: 9999999;' +
            'top: 0px;' +
            'left: 0px;' +
            'position: fixed;' +
        '}' +
        selectors.focusOnOverlay + ' {' +
            'z-index: 99999999;' +
            'position: relative;' +
            'border-radius: 5px;' +
        '}' +
        selectors.tooltipContainer + ' {' +
            'background-color: white;' +
            'height: 93px;' +
            'text-align: center;' +
            'font-family: "Open Sans", sans-serif;' +
            'border-radius: 5px;' +
            'position: absolute;' +
            'z-index: 99999999;' +
            'top: 150%;' +
            'left: 8%;' +
            'padding: 17px 10px;' +
        '}' +
        selectors.tooltipContainer + '::after {' +
            'content: "";' +
            'position: absolute;' +
            'bottom: 100%;' +
            'left: 18%;' +
            'margin-left: -5px;' +
            'border-width: 8px;' +
            'border-style: solid;' +
            'border-color: transparent transparent white transparent;' +
        '}' +
        selectors.tooltipHeader + ' {' +
            'font-size: 12px;' +
            'font-weight: bold;' +
            'color: #193db0;' +
            'margin-bottom: 9px;' +
        '}' +
        selectors.tooltipBody + ' {' +
            'font-size: 11px;' +
            'font-weight: normal;' +
            'color: #555555;' +
            'line-height: 1.5;' +
        '}';

        if (isMobile) {
            styleText +=
            selectors.container + ' {' +
                'width: 100%;' +
                'border-bottom: solid 1px #efefef;' +
            '}' +
            selectors.header + ' {' +
                'margin-top: 16px;' +
                'font-size: 16px;' +
            '}' +
            selectors.body + ' {' +
                'display: flex;' +
                'padding: 15px 9vw 18px 6.5vw;' +
                'height: 64px;' +
                'flex-wrap: nowrap;' +
                'gap: 16px;' +
                'position: relative;' +
                'width: 100vw;' +
                'left: -6.5vw;' +
                'overflow: scroll;' +
                '-ms-overflow-style: none;' +
                'scrollbar-width: none;' +
            '}' +
            selectors.tooltipContainer + ' {' +
                'width: 170px;' +
                'top: 160%;' +
                'left: 12%;' +
            '}' +
            selectors.body + '::-webkit-scrollbar {' +
                'display: none;' +
            '}' +
            selectors.focusOnOverlay + ' {' +
                'padding-left: 5px;' +
                'width: 65%;' +
            '}' +
            selectors.overlay + ' {' +
                'padding: 60px 20px;' +
            '}' +
            selectors.clonedArea + ' {' +
                'position: fixed;' +
                'left: 0;' +
                'right: 0;' +
                'top: 0;' +
                'bottom: 0;' +
                'background-color: #fff;' +
                'z-index: 99999;' +
            '}' +
            selectors.cloneItemLabel + ' {' +
                'display: flex;' +
                'flex-direction: column;' +
                'max-width: 90%;' +
            '}' +
            selectors.cloneCloseButton + ' {' +
                'flex: 1;' +
            '}';
        } else {
            styleText +=
            selectors.container + ' {' +
                'margin-bottom: 35px;' +
            '}' +
            selectors.header + ' {' +
                'padding: 0 10px;' +
                'font-size: 14px;' +
            '}' +
            selectors.tooltipContainer + ' {' +
                'width: 168px;' +
            '}' +
            selectors.body + ' {' +
                'display: inline-flex;' +
                'padding: 10px 10px 18px 10px;' +
                'max-height: 100px;' +
                'box-shadow: inset 0px 5px 6px -2px rgb(0 0 0 / 4%);' +
                'flex-wrap: wrap;' +
                'gap: 10px;' +
                'width: 260.1px;' +
            '}';
        }

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = function () {
        var numberOfFilterLimit = 3; /* OPT-116243 */
        var filterCountersForHtml = Insider.storage.localStorage.get(filteredCategoriesCountersStorageName) || [];
        var config = {
            titleIconUrl: 'https://image.useinsider.com/lcwaikiki/19925/Dwj1De41t89GUP7VttHK1673604336.png',
            filterCloseIconUrl: 'https://image.useinsider.com/lcwaikiki/19930/0S3ppejX0Z6Q7U8UOp4h1673613780.png',
            tooltipTitle: 'SANA ÖZEL FİLTRELERİN!',
            tooltipDescription: 'En çok tercih ettiğin filtreleri senin için derledik!',
            personalFilterTitle: 'Sana Özel Filtrelerin'
        };

        var personalFilterHeaderHtml =
        '<div class="' + classes.header + ' ' + classes.focusOnOverlay + '">' +
            '<img src="' + config.titleIconUrl + '">' +
            '<span>' + config.personalFilterTitle + '</span>' +
            '<div class="' + classes.tooltipContainer + '">' +
                '<div class="' + classes.tooltipHeader + '">' + config.tooltipTitle + '</div>' +
                '<div class="' + classes.tooltipBody + '">' + config.tooltipDescription + '</div>' +
            '</div>' +
        '</div>';

        var overlayHtml =
        '<div class="' + classes.overlay + '">' + (isMobile ? personalFilterHeaderHtml : '') + '</div>';

        var appliedFilterHtml = '';
        var filtersToHtml = [];

        if (Insider.systemRules.call('isOnCategoryPage') || Insider.systemRules.call('getCategories')[0] === 'Outlet') { /* OPT-116243 */
            filtersToHtml = ((filterCountersForHtml[indexOfCategory] || {}).filters || []);
        } else {
            filtersToHtml = filtersForTagAndSearchPages || [];
        }

        filtersToHtml.every(function (appliedFilter, filterIndex) {
            var isFilterOnPage = false; /* OPT-116243 */
            var isFilterCurrentlySelected = false;

            if (filterIndex > numberOfFilterLimit) { /* OPT-116243 */
                return false;
            }

            /* OPT-118253 START */
            ((((window.catalogModel || {}).CatalogList || {}).FilterList || {}).Filters || [])
                .some(function (partnersFilterObject) {
                    if (partnersFilterObject.FilterTitle === appliedFilter.title) {
                        var isFilterValueMatched = ((partnersFilterObject.Filter || {}).Items || [])
                            .some(function (partnersFilterValue) {
                                if (partnersFilterValue.Text === appliedFilter.value) {
                                    isFilterOnPage = true;

                                    return true;
                                }

                                return false;
                            });

                        return isFilterValueMatched;
                    }
                });

            Insider.dom(selectorOfAllFilter).each(function (index, element) {
                if (Insider.dom(element).text() === appliedFilter.value) {
                    isFilterOnPage = true;
                }
            });

            if (isMobile) {
                Insider.dom(partnerSelectors.mobileSelectedFilters + ', ' + selectedQuickFiltersSelector)
                    .each(function (index, element) {
                        var elementsClassName = Insider.dom(element).nodes[0].className || '';
                        var filterValues = [];

                        if (elementsClassName.indexOf('filter-menu-item') > -1) {
                            filterValues = Insider.dom(element).text().split(/, | arasında/);
                        } else if (elementsClassName.indexOf('quick-filters__item') > -1) {
                            filterValues.push(Insider.dom(element).text());
                        } else if (elementsClassName.indexOf(switchButtonClassName) > -1) {
                            filterValues = ['Sadece İndirimdekiler'];
                        }
                        /* OPT-118253 END */

                        filterValues.some(function (value) {
                            if (value === appliedFilter.value) {
                                isFilterCurrentlySelected = true;

                                return true;
                            }
                        });
                    });
            } else {
                isFilterCurrentlySelected = newAppliedFilters.some(function (activeFilter) {
                    return activeFilter.value === appliedFilter.value;
                });
            }

            /* OPT-118253 START */
            if (!isFilterOnPage) {
                numberOfFilterLimit++;

                return true;
            }
            /* OPT-118253 END */

            appliedFilterHtml +=
            '<div class="' + classes.filter + ' ' + (isFilterCurrentlySelected ? classes.selectedFilter : '') + '">' +
                '<div class="' + classes.filterValue + '" filter-category="' + appliedFilter.title + '">' + appliedFilter.value + '</div>' +
                '<img class="' + classes.closeIcon + '" src="' + config.filterCloseIconUrl + '">' +
            '</div>';

            return true;
        });

        var personalFiltersHtml =
        '<div class="' + classes.container + ' ' + classes.join + '">' +
            personalFilterHeaderHtml +
            '<div class="' + classes.body + '">' +
                appliedFilterHtml +
            '</div>' +
        '</div>';

        Insider.dom(isMobile ? '.filter-menu-item:first' : '.desktop-filter-area__content > div:first-child')
            .before(personalFiltersHtml);
        Insider.dom('body').append(overlayHtml);
    };

    self.closeControlForOverlay = function () {
        if ((Insider.storage.localStorage.get(introductionDoneStorageName) || false)
            || (isMobile && Insider.dom('.mobile-filter-container__heading').text() !== 'FİLTRE')) {
            self.removeIntroduction();
        } else {
            setTimeout(function () {
                self.removeIntroduction();
                self.setStorage(introductionDoneStorageName, true);
            }, introductionCloseTime);
        }
    };

    self.removeIntroduction = function () {
        Insider.dom(selectors.overlay + ', ' + selectors.tooltipContainer).remove();
        Insider.dom(selectors.header).removeClass(classes.focusOnOverlay);
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.click:to:filter:' + variationId, selectors.filterValue, function (event) {
            var $clickedElement = Insider.dom(event.target);
            var textOfClickedElement = $clickedElement.text(); /* OPT-116243 */

            if (!$clickedElement.parents(selectors.filter).hasClass(classes.selectedFilter)) {
                if (isMobile) {
                    var filterCategoryToChoose = $clickedElement.attr('filter-category');

                    $clickedElement.parents(selectors.filter).addClass(classes.selectedFilter);

                    /* OPT-118253 START */
                    if (textOfClickedElement === 'Sadece İndirimdekiler') {
                        Insider.dom(partnerSelectors.switchButton).click();
                    } else if (textOfClickedElement === 'Kombinli Ürünler') {
                        Insider.dom(partnerSelectors.combinedFilter).click();
                    } else if (textOfClickedElement === 'Büyük Beden') {
                        Insider.dom(partnerSelectors.oversizeFilter).click();
                    } else {
                        self.cloneTheFilterArea();
                        self.applyTheFilterOnMobile(filterCategoryToChoose, textOfClickedElement); /* OPT-116243 */
                    }
                    /* OPT-118253 END */
                } else {
                    Insider.dom(selectorOfAllFilter).each(function (index, element) { /* OPT-116243 */
                        if (Insider.dom(element).text() === textOfClickedElement) {
                            Insider.dom(element).click();

                            $clickedElement.parents(selectors.filter).addClass(classes.selectedFilter);
                        }
                    });

                    /* OPT-116243 START */
                    if (textOfClickedElement === 'Sadece İndirimdekiler') {
                        Insider.dom(partnerSelectors.switchButton).click(); /* OPT-118253 */

                        $clickedElement.parents(selectors.filter).addClass(classes.selectedFilter);
                    }
                    /* OPT-116243 END */
                }
            }
        });

        Insider.eventManager.once('click.click:to:filter:close:' + variationId, selectors.filter + ' img',
            function (event) {
                var $clickedElement = Insider.dom(event.target);
                var textOfClickedElement = $clickedElement.siblings(selectors.filterValue).text(); /* OPT-116243 */

                $clickedElement.parents(selectors.filter).removeClass(classes.selectedFilter);

                if (isMobile) {
                    var filterCategoryToChoose = $clickedElement.siblings(selectors.filterValue)
                        .attr('filter-category');

                    /* OPT-118253 START */
                    if (textOfClickedElement === 'Sadece İndirimdekiler') {
                        Insider.dom(partnerSelectors.switchButton).click();
                    } else if (textOfClickedElement === 'Kombinli Ürünler') {
                        Insider.dom(partnerSelectors.combinedFilter).click();
                    } else if (textOfClickedElement === 'Büyük Beden') {
                        Insider.dom(partnerSelectors.oversizeFilter).click();
                    } else {
                        self.cloneTheFilterArea();
                        self.applyTheFilterOnMobile(filterCategoryToChoose, textOfClickedElement); /* OPT-116243 */
                    }
                    /* OPT-118253 END */
                } else {
                    Insider.dom(selectorOfAllFilter).each(function (index, element) { /* OPT-116243 */
                        if (Insider.dom(element).text() === textOfClickedElement) {
                            Insider.dom(element).click();
                        }
                    });

                    /* OPT-116243 START */
                    if (textOfClickedElement === 'Sadece İndirimdekiler') {
                        Insider.dom('.switch-button').click();
                    }
                    /* OPT-116243 END */
                }
            });

        Insider.eventManager.once('click.click:to:overlay:' + variationId, selectors.overlay, function () {
            self.removeIntroduction();
            self.setStorage(introductionDoneStorageName, true);
        });
    };

    self.cloneTheFilterArea = function () {
        var cloneFilterArea = Insider.dom(partnerSelectors.mobileFilterArea).clone();
        var loadingElementHtml =
        '<div class="load-animation">' +
            '<svg class="load-animation__logo" version="1.0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2511 397">' +
                '<g transform="translate(0.000000,397.000000) scale(0.100000,-0.100000)">' +
                    '<path d="M4010 3649 c-662 -74 -1165 -461 -1360 -1046 -77 -234 -106 -450 -97 -743 14 -498 156 -861 451 -1155 258 -258 573 -400 1006 -457 121 -15 469 -15 580 1 355 50 609 157 850 357 180 149 308 317 381 499 31 78 79 237 79 262 0 15 -399 18 -657 6 -141 -6 -142 -6 -148 -32 -20 -77 -88 -192 -160 -269 -166 -177 -345 -245 -640 -245 -128 0 -164 4 -246 26 -287 76 -498 268 -599 546 -59 160 -80 304 -80 534 1 397 92 683 283 883 111 117 212 182 350 224 264 79 631 38 829 -93 85 -57 169 -152 218 -249 l44 -85 275 -6 c363 -9 541 -9 541 1 0 4 -9 47 -20 96 -37 166 -164 371 -330 530 -244 233 -548 362 -970 410 -145 17 -451 20 -580 5z"></path>' +
                    '<path d="M12885 3644 c-242 -33 -530 -106 -719 -183 -55 -23 -101 -42 -102 -44 -2 -1 -44 -158 -94 -347 -50 -190 -97 -366 -105 -392 l-14 -47 62 41 c85 54 321 169 440 213 124 45 305 97 444 127 93 19 137 23 313 23 182 0 214 -3 288 -23 209 -57 327 -165 386 -352 22 -70 46 -225 46 -300 l0 -30 -352 0 c-465 0 -664 -18 -908 -80 -466 -119 -733 -362 -832 -757 -19 -74 -22 -117 -23 -268 0 -158 3 -190 23 -258 92 -319 321 -544 673 -661 433 -144 895 -60 1217 221 l62 55 0 310 0 311 -51 -66 c-100 -129 -236 -217 -398 -258 -73 -18 -105 -21 -225 -16 -160 5 -244 26 -331 82 -116 74 -168 173 -167 320 1 301 203 478 615 540 58 8 194 17 303 20 110 3 259 7 332 10 l132 5 0 -588 c0 -323 3 -665 7 -760 l6 -172 384 0 384 0 -5 43 c-7 49 -40 354 -56 507 -7 58 -15 456 -20 885 -10 873 -13 923 -86 1158 -135 437 -443 663 -994 733 -143 18 -497 17 -635 -2z"></path>' +
                    '<path d="M230 1945 l0 -1635 1135 0 1135 0 0 375 0 375 -705 0 -705 0 0 1260 0 1260 -430 0 -430 0 0 -1635z"></path>' +
                    '<path d="M6720 3578 c0 -2 231 -734 513 -1628 l513 -1625 458 0 459 0 332 1248 c183 686 334 1249 336 1251 2 3 148 -537 323 -1197 176 -661 326 -1226 334 -1254 l15 -53 498 0 498 0 16 53 c27 89 903 3150 910 3180 l7 27 -407 -2 -408 -3 -312 -1170 c-171 -643 -315 -1183 -319 -1199 -4 -15 -9 -26 -12 -23 -4 3 -153 543 -333 1199 l-327 1193 -475 3 -475 2 -309 -1192 c-169 -656 -311 -1196 -315 -1201 -7 -8 -50 146 -457 1610 l-218 783 -422 0 c-233 0 -423 -1 -423 -2z"></path>' +
                    '<path d="M14970 1950 l0 -1630 425 0 425 0 0 1630 0 1630 -425 0 -425 0 0 -1630z"></path>' +
                    '<path d="M16240 1950 l0 -1630 425 0 425 0 1 543 c1 298 4 649 8 780 l6 238 531 -778 532 -778 541 -3 541 -2 -347 461 c-192 253 -495 656 -675 894 l-327 434 591 713 c325 392 600 723 611 736 l20 22 -504 -1 -504 0 -510 -654 -510 -655 -3 655 -2 655 -425 0 -425 0 0 -1630z"></path>' +
                    '<path d="M19410 1950 l0 -1630 425 0 425 0 0 1630 0 1630 -425 0 -425 0 0 -1630z"></path>' +
                    '<path d="M20640 1950 l0 -1630 424 0 424 0 6 23 c3 12 6 285 7 607 1 322 4 662 8 757 l6 172 531 -777 531 -777 542 -3 542 -2 -139 182 c-76 101 -380 503 -675 895 l-537 712 467 563 c257 310 531 641 610 736 l143 172 -502 0 -503 -1 -510 -654 c-280 -360 -513 -655 -517 -655 -5 0 -8 295 -8 655 l0 655 -425 0 -425 0 0 -1630z"></path>' +
                    '<path d="M23860 1950 l0 -1630 425 0 425 0 0 1630 0 1630 -425 0 -425 0 0 -1630z"></path>' +
                '</g>' +
            '</svg>' +
            '<div class="logo-dots">' +
                '<div class="dot dot-1"></div>' +
                '<div class="dot dot-2"></div>' +
                '<div class="dot dot-3"></div>' +
                '<div class="dot dot-4"></div>' +
            '</div>' +
        '</div>';

        cloneFilterArea.removeClass('mobile-filter-area').addClass(classes.clonedArea);
        Insider.dom(partnerSelectors.productListContentArea).append(cloneFilterArea);
        Insider.dom(selectors.clonedArea + ' .filter-menu-item__label').removeClass('filter-menu-item__label')
            .addClass(classes.cloneItemLabel);
        Insider.dom(selectors.clonedArea + ' ' + partnerSelectors.mobileFilterBackButton)
            .removeClass('mobile-filter-container__close-button').addClass(classes.cloneCloseButton);
        Insider.dom(selectors.clonedArea + ' .mobile-filter-area__dimmer')
            .addClass('mobile-filter-area__dimmer--fetching');
        Insider.dom(selectors.clonedArea).append(loadingElementHtml);
    };

    self.applyTheFilterOnMobile = function (filterCategory, filter) {
        var observer = new MutationObserver(Insider.fns.debounce(function (mutations) {
            mutations.forEach(function (mutation) {
                var addedNodes = (mutation.addedNodes || [])[0] || {};
                var removedNodes = (mutation.removedNodes || [])[0] || {};

                if (addedNodes.className === 'filter' || addedNodes.className === 'range-filter') {
                    var didFilterFound = false;

                    Insider.dom(partnerSelectors.filterValueText).each(function (index, element) {
                        if (filter === Insider.dom(element).text()) {
                            didFilterFound = true;

                            Insider.dom(element).click();
                        }
                    });

                    if (!didFilterFound) {
                        setTimeout(function () {
                            Insider.dom(partnerSelectors.mobileFilterBackButton).click();

                            observer.disconnect();

                            Insider.dom(selectors.clonedArea).remove();
                        }, 2100);
                    }
                } else if (removedNodes.className === 'load-animation') {
                    setTimeout(function () {
                        Insider.dom(partnerSelectors.mobileFilterBackButton).click();

                        observer.disconnect();

                        Insider.dom(selectors.clonedArea).remove();
                    }, 2100);
                }
            });
        }, 200));

        if (Insider.dom(partnerSelectors.mobileFilterArea).exists()) {
            observer.observe(Insider.dom(partnerSelectors.mobileFilterArea).nodes[0],
                {
                    attributes: false,
                    childList: true,
                    characterData: false,
                    subtree: true
                });
        } else {
            Insider.logger.log(partnerSelectors.mobileFilterArea + ' not exists.');
        }

        self.goToTitleOfAppliedFilter(filterCategory, filter);
    };

    self.goToTitleOfAppliedFilter = function (filterCategory, filter) {
        Insider.dom('.filter-menu-item__label').each(function (index, element) {
            if (filterCategory === Insider.dom(element).text().split(' ')[0]) {
                Insider.dom(element).click();
            }
        });

        self.clickToFilterIfTitleOfAppliedFilterIsColor(filter);
    };

    self.clickToFilterIfTitleOfAppliedFilterIsColor = function (filter) {
        Insider.fns.onElementLoaded('.color-filter', function () {
            Insider.dom(partnerSelectors.colorFilterValueText).each(function (index, element) {
                if (filter === Insider.dom(element).text()) {
                    Insider.dom(element).click();
                }
            });
        }).listen();
    };

    self.init();
})({});

false;
/* OPT-111289 END */