/* OPT-103407 START */
(function (self) {
    'use strict';

    var builderId = 79;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var categoryQueueStorageName = 'ins-category-queue-OPT-103407';
    var getCategoryQueueStorage = Insider.storage.localStorage.get(categoryQueueStorageName);
    var visitedCategoryClones = [];
    var sectionSelector = 'section';
    var categoryQueue = getCategoryQueueStorage
        || ['Vacuum Cleaners', 'Dishwashers', 'Laundry', 'Countertop Coffee Systems', 'CareCollection', 'Coffee Beans',
            'Accessories', 'Freestanding Refrigeration', 'Freestanding Ranges'];

    var classes = {
        sectionClone: 'ins-section-clone-' + variationId,
        leftSection: 'ins-left-section-' + variationId,
        style: 'ins-custom-style-' + variationId,
        hide: 'ins-hide-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId) && getCategoryQueueStorage) {
            self.reset();
            self.setCSS();
            self.editLocations();
        }

        self.setEvents();

        getCategoryQueueStorage && Insider.campaign.custom.show(variationId);
    };

    self.reset = function () {
        Insider.dom(selectors.sectionClone + ', ' + selectors.style).remove();
        Insider.dom(selectors.hide).removeClass(classes.hide);
    };

    self.setCSS = function () {
        var styleText =
        selectors.leftSection + ' {' +
            'margin-right: 2.5% !important;' +
            'margin-left: .5% !important;' +
        '}' +
        selectors.hide + ' {' +
            'display: none !important;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.cloneSections = function () {
        categoryQueue.forEach(function (category) {
            Insider.dom(sectionSelector).each(function (index, element) {
                var sectionClone = Insider.dom(element).clone().addClass(classes.sectionClone);

                Insider.dom(element).children('h3').text() === category && visitedCategoryClones.push(sectionClone);
            });
        });
    };

    self.editLocations = function () {
        self.cloneSections();

        Insider.dom(sectionSelector).each(function (index, element) {
            Insider.dom(element).addClass(classes.hide);
            Insider.dom(element).after(visitedCategoryClones[index]);

            index % 2 === 0 && visitedCategoryClones[index].addClass(classes.leftSection);
        });
    };

    self.deleteLastVisitedCategory = function (categoryName) {
        var cleanedCategories = categoryQueue.filter(function (category) {
            return category !== categoryName;
        });

        return cleanedCategories;
    };

    self.setStorage = function (categoryNameQueue) {
        Insider.storage.localStorage.set({
            name: categoryQueueStorageName,
            value: categoryNameQueue,
        });
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.visit:category:from:button:' + variationId,
            '.button, .promotion-image > img, .promotion-image > a', function (event) {
                var eventCategoryName = Insider.dom(event.target).parents(sectionSelector).children('h3').text();
                var currentCategories = ['Countertop Coffee Systems', 'CareCollection', 'Dishwashers', 'Laundry'];

                if (currentCategories.indexOf(eventCategoryName) > -1) {
                    categoryQueue = self.deleteLastVisitedCategory(eventCategoryName);

                    categoryQueue.unshift(eventCategoryName);

                    self.setStorage(categoryQueue);
                }
            });
    };

    self.init();
})({});

false;
/* OPT-103407 END */