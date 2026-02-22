/* OPT-100546 START */
Insider.__external.changeBannerImage100546 = function (config) {
    'use strict';

    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(config.builderId);
    var $targetElement = Insider.dom('.intro .slick-track > div:nth-of-type(5n+2)');
    var classes = {
        customStyle: 'ins-custom-style-' + variationId,
        background: 'ins-custom-background-' + variationId,
        join: 'sp-custom-' + variationId + '-1',
    };
    var selectors = {
        customStyle: '.' + classes.customStyle,
        background: '.' + classes.background
    };

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.appendCss();
            self.addClassToPartnersElement();
            self.manipulateContent();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.customStyle).remove();
    };

    self.appendCss = function () {
        var styleTag = '' +
            selectors.background + ' {' +
                'background-image: url("' + config.image + '") !important;' +
            '}';

        Insider.dom('<style>').addClass(classes.customStyle).html(styleTag).appendTo('head');
    };

    self.addClassToPartnersElement = function () {
        $targetElement.find('.news-primary > a > div').addClass(classes.background);
        $targetElement.find('a').addClass(classes.join);
    };

    self.manipulateContent = function () {
        $targetElement.find('a').attr('href', config.link);
        $targetElement.find('.news-primary h2').text(config.description);
    };

    self.init();
};

true;
/* OPT-100546 END */