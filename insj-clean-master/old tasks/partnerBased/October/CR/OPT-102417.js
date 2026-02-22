/* OPT-102417 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 144 : 143;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var firstVariationId = isMobile ? 'c57' : 'c55';
    var appendLocation = variationId === firstVariationId ? '.promo-panel:last' : '.promo-panel:first';

    var classes = {
        style: 'ins-custom-style-' + variationId,
        text: 'ins-custom-text-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            self.buildHtml();
            self.setEvent();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.text).remove();
    };

    self.buildCSS = function () {
        var textStyle =
        selectors.text + ' {' +
            'font-weight: bold;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(textStyle).appendTo('head');
    };

    self.buildHtml = function () {
        var textHTML =
        '<p class="' + classes.text + '">Select a Payment Method:<p/>';

        Insider.dom(appendLocation).after(textHTML);
    };

    self.setEvent = function () {
        Insider.eventManager.once('click.countinue:button:' + variationId, '.btn.btn-continue.btn-block', function () {
            Insider.fns.onElementLoaded(appendLocation, function () {
                self.init();
            }).listen();
        });
    };

    Insider.fns.onElementLoaded(appendLocation, function () {
        self.init();
    }).listen();
})({});

false;
/* OPT-102417 END */