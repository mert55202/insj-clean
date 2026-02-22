/* eslint-disable strict */
(function (self) {
    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 263 : 152;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var goalId = isMobile ? 182 : 130;
    var selectors = {
        categoryPriceWrapper: '.product-wrapper__price',
        originalProductPrice: '.product__price--retail.product-thousand-separator',
        discountedProductPrice: '.product__price.product-thousand-separator',
        originalCategoryPrice: '.thousand-separator:eq(0)',
        discountedCategoryPrice: '.thousand-separator:eq(1)'
    };
    var gainDivClass = 'ins-gain-wrapper-' + variationId;

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();

            if (Insider.systemRules.call('isOnCategoryPage')) {
                Insider.dom(selectors.categoryPriceWrapper).accessNodes(function (wrapper) {
                    self.createGainElement(selectors.originalCategoryPrice, selectors.discountedCategoryPrice, wrapper);
                });
            } else if (Insider.systemRules.call('isOnProductPage')) {
                self.createGainElement(selectors.originalProductPrice, selectors.discountedProductPrice);
            }
        }

        if (Insider.systemRules.call('isOnProductPage')) {
            self.setEvents();
        }

        return Insider.campaign.isControlGroup(variationId) || Insider.dom('.' + gainDivClass).exists();
    };

    self.reset = function () {
        Insider.dom('.' + gainDivClass).remove();
    };

    self.createGainElement = function (originalPriceSelector, discountedPriceSelector, wrapper) {
        var originalPrice = self.formatPrice(originalPriceSelector, wrapper);
        var discountedPrice = self.formatPrice(discountedPriceSelector, wrapper);
        var gainPrice = parseFloat((originalPrice - discountedPrice).toFixed(2).replace('.', ','));

        if (gainPrice > 0 && discountedPrice > 0) {
            var parentSelector = selectors.originalProductPrice;

            if (Insider.systemRules.call('isOnCategoryPage')) {
                parentSelector = '.product-wrapper__price .row:first';

                self.addCss(wrapper);
            }

            self.buildHtml(parentSelector, gainPrice, wrapper);
        }
    };

    self.formatPrice = function (priceSelector, wrapper) {
        return parseFloat((wrapper ? Insider.dom(priceSelector, wrapper) : Insider.dom(priceSelector))
            .text().replace(/[\s.]/g, '').replace(',', '.')) || 0;
    };

    self.addCss = function (wrapper) {
        Insider.dom(wrapper).css({ height: '69px' });
    };

    self.buildHtml = function (parentSelector, gainPrice, wrapper) {
        var $parentElement = wrapper ? Insider.dom(parentSelector, wrapper) : Insider.dom(parentSelector);

        $parentElement.after('<div class="' + gainDivClass + '">' +
            'Kazancınız <span>' + gainPrice + ' TL</span></div>');
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.add:to:cart:' + variationId,
            '.pz-button__add-to-cart.js-add-to-cart.pz-button__action', function () {
                Insider.__external.sendCustomGoal(builderId, goalId, true);
            });
    };

    return self.init();
})({});

/* OPT-47271 START */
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

/* OPT-47271 END */