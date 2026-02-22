/* OPT-101847 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 83 : 81;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var productData = Insider.systemRules.getCurrentProduct();
    var productCategories = productData.cats;
    var wantedCategory = 'Grands Crus';
    var isWantedCategory = productCategories.indexOf(wantedCategory) > -1;
    var isInStock = productData.quantity > 0;

    var classes = {
        style: 'ins-custom-style-' + variationId,
        addMarginBottom: 'ins-margin-bottom-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        if (!Insider.campaign.isControlGroup(Number(variationId))) {
            self.reset();
            self.setCSS();
            self.manipulateElements();
        }

        Insider.campaign.info.show(variationId);
    };

    self.reset = function () {
        Insider.dom(selectors.style).remove();
    };

    self.setCSS = function () {
        var styleText =
        selectors.addMarginBottom + ' {' +
            'margin-bottom: ' + (isMobile ? '25px' : '15px') + ' !important;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.manipulateElements = function () {
        if (isWantedCategory && isInStock) {
            Insider.dom('.product-info-price, .field.qty .control').addClass(classes.addMarginBottom);
        }
    };

    isWantedCategory && isInStock && self.init();
})({});

false;
/* OPT-101847 END */