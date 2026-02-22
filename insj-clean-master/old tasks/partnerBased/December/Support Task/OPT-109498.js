/* OPT-109498 START */
(function (self) {
    'use strict';

    var builderId = 593;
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
        self.reset();
        self.setCSS();
        self.buildHTML();
    };

    self.reset = function () {
        Insider.dom(selectors.badge + ',  ' + selectors.style).remove();
    };

    self.setCSS = function () {
        var styleText =
        selectors.badge + ' {' +
            'width: 35px;' +
            'position: absolute;' +
            'top: 0;' +
            'right: 0;' +
            'z-index: 6;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.getCurrentProductsOnPage = function () {
        var productIdsOnPage = Insider.dom('.css-19qfvzb-new-product-thumb__product-code')
            .text().substr(5).split('Cód. ');
        var currentProductIds = [
            '90323562', '90323576', '90367473', '90367480',
            '90560442', '90560456', '90595540', '90599264',
            '90602764', '90602806', '90660654', '90722471',
            '90722506', '90722520', '90722625', '90722646',
            '90723731', '90723780', '90723976', '90723990',
            '90830215', '90844831', '90956481', '91005810',
            '91005824', '91005831', '91044030', '91044450',
            '91044464', '91044485', '91044492', '91044506',
            '91044513', '91044520', '91044534', '91044541',
            '91044555', '91044562', '91044576', '91044583',
            '91044604', '91047663', '91079142', '91079156',
            '91079163', '91079170', '91710423', '91811573',
            '91811643', '91854294', '91871794'
        ];

        var keysOfCurrentProductIdsOnPage = Object.keys(productIdsOnPage).filter(function (key) {
            return currentProductIds.indexOf(productIdsOnPage[key]) > -1;
        });

        return keysOfCurrentProductIdsOnPage;
    };

    self.buildHTML = function () {
        var keysOfProductIdsOnPage = self.getCurrentProductsOnPage();
        var imageLink = 'https://image.useinsider.com/leroymerlinbr/1096/QDIrhmCtJvcNPiyU6uum1666055302.png';
        var badgeHtml = '<img class="' + classes.badge + '" src="' + imageLink + '">';

        if (keysOfProductIdsOnPage.length !== 0) {
            Insider.campaign.custom.show(variationId);

            if (!Insider.campaign.isControlGroup(variationId)) {
                keysOfProductIdsOnPage.forEach(function (key) {
                    Insider.dom('.e19md6no3').nodes[key].insertAdjacentHTML('beforeend', badgeHtml);
                });
            }
        }
    };

    self.init();
})({});

false;
/* OPT-109498 END */