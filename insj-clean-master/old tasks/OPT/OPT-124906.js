/* OPT-124906 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 2140 : 2139;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var classes = {
        customWrapper: 'ins-custom-wrapper-' + variationId,
        topWrapper: 'ins-top-wrapper-' + variationId,
        price: 'ins-price-' + variationId,
        campaignText: 'ins-campaign-text-' + variationId,
        boldText: 'ins-bold-text-' + variationId,
        promotionRules: 'ins-promotion-rules-' + variationId,
        hideElement: 'ins-hide-element-' + variationId,
        style: 'ins-custom-style-' + variationId,
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        campaignBadge: '.product-show-gallery img[src*="club_days_110_za_1000/126415_Club_Days_-_emblematy_graficzne_150x150_2.png"]',
        campaignLabel: '.marketing-benefits span:contains("RABAT 110 zł za każde wydane 1000 zł")',
        appendLocation: '.product-show-price .price-tabs'
    });

    var config = {
        campaignText: 'dla Członków',
        boldText: 'klubu MediaMarkt!',
        promotionRules: 'Regulamin promocji',
    };

    self.checkCampaignVisibility = function () {
        Insider.fns.onElementLoaded(selectors.campaignBadge + ', ' + selectors.campaignLabel, self.init).listen();
    };

    self.init = function () {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.setCSS();
            self.buildHTML();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = function () {
        Insider.dom(selectors.customWrapper + ', ' + selectors.style).remove();
    };

    self.setCSS = function () {
        var style =
        selectors.customWrapper + ' {' +
            'border: 1px solid #e9e9e9;' +
            'display: flex;' +
            'flex-direction: column;' +
            'align-items: center;' +
            'font-size: 11px;' +
            (isMobile ?
                'width: 100%;' +
                'padding: 20px;' +
                'margin: 20px 0 5px 0;' :
                'width: 105%;' +
                'padding: 7px;' +
                'margin: 0 0 5px -7px;'
            ) +
        '}' +
        selectors.topWrapper + ' {' +
            'display: flex;' +
            'align-items: center;' +
        '}' +
        selectors.price + ' {' +
            'color: #df0000;' +
            'font: 28px/28px mmtext-bold;' +
            'margin-right: 5px;' +
        '}' +
        selectors.campaignText + ' {' +
            'display: flex;' +
            'white-space: nowrap;' +
            'font-family: roboto;' +
            'margin-right: 2px;' +
        '}' +
        selectors.boldText + ' {' +
            'font-weight: bold;' +
            'white-space: nowrap;' +
            'font-family: roboto;' +
        '}' +
        selectors.promotionRules + ' {' +
            'color: #757575;' +
            'text-decoration: underline;' +
            'font-size: 9px;' +
            'cursor: pointer;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = function () {
        var HTML =
        '<div class="' + classes.customWrapper + '">' +
            '<div class="' + classes.topWrapper + '">' +
                '<div class="' + classes.price + '">' + self.calculatePrice() + ',-</div>' +
                '<div class="' + classes.campaignText + '">' + config.campaignText + '</div>' +
                '<div class="' + classes.boldText + '">' + config.boldText + '</div>' +
            '</div>' +
            '<a class="' + classes.promotionRules + '">' + config.promotionRules + '</a>' +
        '</div>';

        Insider.dom('.product-show-price.sidebox .is-hidden').addClass(classes.hideElement).hide();
        Insider.dom(selectors.appendLocation).after(HTML);
    };

    self.calculatePrice = function () {
        var price = Insider.systemRules.getCurrentProduct().price || 0;

        price = price - (Math.floor(price / 1000) * 110);

        return price;
    };

    self.checkCampaignVisibility();
})({});

false;
/* OPT-124906 END */