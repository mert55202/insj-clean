/* OPT-103256 START */
(function (self) {
    'use strict';

    var builderId = 589;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var classes = {
        badge: 'ins-badge-' + variationId,
        style: 'ins-custom-style-' + variationId,
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.setCSS();
            self.buildHTML();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.badge + ', ' + selectors.accumulatePointsText + ', ' + selectors.style).remove();
    };

    self.calculateAccumulatePoints = function () {
        var productPrice = Insider.systemRules.getCurrentProduct().price;
        var accumulatePoints = parseInt(productPrice * 2);

        return accumulatePoints;
    };

    self.setCSS = function () {
        var styleText =
        selectors.badge + ' {' +
            'width: 50px;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = function () {
        var imageLink = 'https://image.useinsider.com/leroymerlinbr/1096/QDIrhmCtJvcNPiyU6uum1666055302.png';
        var accumulatePoints = self.calculateAccumulatePoints();
        var badgeHtml = '<img class="' + classes.badge + '" src="' + imageLink + '">';
        var accumulatePointsTextHtml =
        '<p class="' + classes.accumulatePointsText + '">' +
            'Acumule ' + accumulatePoints + ' pontos' +
        '</p>';

        Insider.dom('.badges-wrapper').append(badgeHtml);
        accumulatePoints !== 0 && Insider.dom('.payment-method').after(accumulatePointsTextHtml);
    };

    self.init();
})({});

true;
/* OPT-103256 END */