/* OPT-102666 START */
(function (self) {
    'use strict';

    var lang = Insider.systemRules.getLang();
    var builderId = lang === 'en_US' ? 656 : 655;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var toolTipSelector = '.FeatureImage_FeatureImage_Text__3QB-T';
    var isCarOrMotorPage = Insider.fns.hasParameter('cars') || Insider.fns.hasParameter('motors');
    var isProductPage = Insider.systemRules.call('isOnProductPage');

    var classes = {
        style: 'ins-custom-style-' + variationId,
        display: 'ins-display-' + variationId,
        padding: 'ins-padding-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            self.manipulateToolTipHTML();
            self.setEvent();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.padding).remove();
    };

    self.buildCSS = function () {
        var descriptionStyle =
        selectors.display + ' {' +
            'display: contents !important;' +
        '}' +
        selectors.padding + ' {' +
            (lang === 'ar_AR' ? 'padding-right: 15px;' : '') +
            'padding-top: 20px;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(descriptionStyle).appendTo('head');
    };

    self.manipulateToolTipHTML = function () {
        var description = Insider.dom(toolTipSelector).parent().clone();

        Insider.dom('.FeatureImage_primaryImage__3yac2').after(description);

        description.find(toolTipSelector).addClass(classes.display);
        description.addClass(classes.padding);

        Insider.dom(toolTipSelector + ':not(' + selectors.padding + ')').hide();
    };

    self.setEvent = function () {
        Insider.eventManager.once('click.tabs:' + variationId, '.AfgTabs_tabContainer__1GWEJ', function () {
            self.init();
        });
    };

    isProductPage && isCarOrMotorPage && self.init();
})({});

false;
/* OPT-102666 END */