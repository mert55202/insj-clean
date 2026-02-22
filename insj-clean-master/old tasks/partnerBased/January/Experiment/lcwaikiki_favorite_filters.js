/* OPT-111289 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 9772 : 9771;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var introductionDoneStorageName = 'ins-introduction-done-opt-111289';
    var introductionCloseTime = 4000;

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
        join: 'sp-custom-' + variationId,
        style: 'ins-custom-style-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.setAppliedFilterToStorage = function () {
        var previouslyAppliedFiltersStorageName = 'ins-previously-applied-filters-opt-111289';
        var previouslyAppliedFiltersStorageData = Insider.storage.localStorage.get(previouslyAppliedFiltersStorageName)
            || [];
        var newAppliedFilters = [];
        var filteredCategoriesCountersStorageName = 'ins-filter-counters-opt-111289';
        var filteredCategoriesCountersStorageData =
            Insider.storage.localStorage.get(filteredCategoriesCountersStorageName) || [];
        var getCategories = Insider.systemRules.call('getCategories');

        if (Insider.systemRules.call('isOnCategoryPage') && getCategories.length === 2) {
            var currentMainCategory = getCategories[0].toLowerCase().replace(' ', '-');
            var currentSubCategory = getCategories[1].toLowerCase().replace(' ', '-');

            // var didThisCategoryExist = filteredCategoriesCountersStorageData.some(function (appliedCategory) {
            //     return (appliedCategory || {}).mainCategory === currentMainCategory
            //         && (appliedCategory || {}).subCategory === currentSubCategory;
            // });

            var isStillInTheSameCategory = previouslyAppliedFiltersStorageData[0].mainCategory === currentMainCategory
                && previouslyAppliedFiltersStorageData[0].subCategory === currentSubCategory;

            if (!isStillInTheSameCategory) {
                previouslyAppliedFiltersStorageData.push({
                    mainCategory: currentMainCategory,
                    subCategory: currentSubCategory,
                    filters: []
                });
            }

            Insider.dom('.applied-filters__applied-filter').each(function (index, element) {
                var filterTitle = Insider.dom(element).children('.applied-filters__filter').text();
                var filterValue = Insider.dom(element).children('.applied-filters__value').text();

                newAppliedFilters.push({
                    title: filterTitle,
                    value: filterValue,
                    counter: 1
                });
            });

            var newAddedFilter = newAppliedFilters.filter(function (newAppliedFilter) {
                return !(previouslyAppliedFiltersStorageData[0].filters.some(function (previouslyAppliedFilters) {
                    return previouslyAppliedFilters.value === newAppliedFilter.value;
                }));
            });

            var isThereInCounters = filteredCategoriesCountersStorageData.some(function (filterCounters) {
                if (filterCounters.mainCategory === currentMainCategory
                    && filterCounters.subCategory === currentSubCategory) {
                    return filteredCategoriesCountersStorageData.filters.some(function (filterData) {
                        if (filterData.value === (newAddedFilter[0] || {}).value) {
                            filterData.counter++;

                            return true;
                        }
                    });
                }
            });

            if (!isThereInCounters && newAddedFilter.length !== 0) {
                filteredCategoriesCountersStorageData.some(function (filterCounters, categoryIndex) {
                    if (filterCounters.mainCategory === currentMainCategory
                        && filterCounters.subCategory === currentSubCategory) {
                        filteredCategoriesCountersStorageData[categoryIndex].filters.push({
                            title: newAddedFilter[0].title,
                            value: newAddedFilter[0].value,
                            counter: 1
                        });

                Insider.storage.localStorage.set({
                    name: filteredCategoriesCountersStorageName,
                    value: filteredCategoriesCountersStorageData
                });
            } else if (isThereInCounters && newAddedFilter.length !== 0) {
                Insider.storage.localStorage.set({
                    name: filteredCategoriesCountersStorageName,
                    value: filteredCategoriesCountersStorageData
                });
            }

            previouslyAppliedFiltersStorageData[0].filters.push(newAppliedFilters);

            Insider.storage.localStorage.set({
                name: previouslyAppliedFiltersStorageName,
                value: previouslyAppliedFiltersStorageData
            });
        }
    };

    self.setStorage = function (storageName, storageData) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: storageData,
            expires: Insider.dateHelper.addDay(365)
        });
    };

    self.init = function () {
        self.reset();
        self.buildHTML();
        self.setCSS();
        self.closeControlForOverlay();
        self.setEvents();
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
            'width: 168px;' +
            'height: 93px;' +
            'text-align: center;' +
            'font-family: "Open Sans", sans-serif;' +
            'border-radius: 5px;' +
            'position: absolute;' +
            'z-index: 99999999;' +
            'top: 150%;' +
            'left: 8%;' +
            'padding: 17px 12px;' +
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
            '}' +
            selectors.header + ' {' +
                'margin-top: 26px;' +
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
                'width: 58%;' +
            '}' +
            selectors.overlay + ' {' +
                'padding: 60px 20px;' +
            '}';
        } else {
            styleText +=
            selectors.container + ' {' +
                'margin-bottom: 35px;' +
                'width: 260.1px;' +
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
                'height: 100px;' +
                'box-shadow: inset 0px 5px 6px -2px rgb(0 0 0 / 4%);' +
                'flex-wrap: wrap;' +
                'gap: 10px;' +
            '}';
        }

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = function () {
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
        '<div class="' + classes.overlay + '">' + (isMobile && personalFilterHeaderHtml ) + '</div>';

        var personalFiltersHtml =
        '<div class="' + classes.container + ' ' + classes.join + '">' +
            personalFilterHeaderHtml +
            '<div class="' + classes.body + '">' +
                '<div class="' + classes.filter + '">' +
                    '<div>Jean Bluz</div>' +
                    '<img class="' + classes.closeIcon + '" src="' + config.filterCloseIconUrl + '">' +
                '</div>' +
                '<div class="' + classes.filter + '">' +
                    '<div>M Beden</div>' +
                    '<img class="' + classes.closeIcon + '" src="' + config.filterCloseIconUrl + '">' +
                '</div>' +
                '<div class="' + classes.filter + '">' +
                    '<div>Jean Bluz Falaan</div>' +
                    '<img class="' + classes.closeIcon + '" src="' + config.filterCloseIconUrl + '">' +
                '</div>' +
                '<div class="' + classes.filter + '">' +
                    '<div>Deri Görünümlü Bileme</div>' +
                    '<img class="' + classes.closeIcon + '" src="' + config.filterCloseIconUrl + '">' +
                '</div>' +
            '</div>' +
        '</div>';

        Insider.dom(isMobile ? '.filter-menu-item:first' : '.desktop-filter-area__content > div:first-child')
            .before(personalFiltersHtml);
        Insider.dom('body').append(overlayHtml);
    };

    self.closeControlForOverlay = function () {
        if (Insider.storage.localStorage.get('ins-introduction-done-opt-111289') || false) {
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
        Insider.eventManager.once('click.click:to:filter:' + variationId, selectors.filter, function (event) {
            if (!Insider.dom(event.target).parents(selectors.filter).hasClass(selectors.selectedFilter)) {
                Insider.dom(event.target).parents(selectors.filter).addClass(classes.selectedFilter);
            }
        });

        Insider.eventManager.once('click.click:to:filter:close:' + variationId, selectors.filter + ' img',
            function (event) {
                Insider.dom(event.target).parents(selectors.filter).removeClass(classes.selectedFilter);
            });

        Insider.eventManager.once('click.click:to:overlay:' + variationId, selectors.overlay, function () {
            self.removeIntroduction();
            self.setStorage(introductionDoneStorageName, true);
        });

        if (isMobile) {
            Insider.eventManager.once('click.mobile:click:to:filter:button:' + variationId,
                '.mobile-list-options-bar__button--filter', function () {
                    Insider.dom('body').append(overlayHtml);
            });
        }
    };

    self.init();
})({});

true;
/* OPT-111289 END */