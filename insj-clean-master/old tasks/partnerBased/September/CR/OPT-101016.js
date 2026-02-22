/* OPT-101016 START*/
(function () {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 1388 : 1386;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var flagImageLinks = {
        Sk: 'https://image.useinsider.com/fitanu/defaultImageLibrary/thumbnail_flagi_SK-1664447908.png',
        Cz: 'https://image.useinsider.com/fitanu/defaultImageLibrary/thumbnail_flagi_cz-1664448187.png',
        Ro: 'https://image.useinsider.com/fitanu/defaultImageLibrary/thumbnail_flagi_RO-1664448222.png',
        Hu: 'https://image.useinsider.com/fitanu/defaultImageLibrary/thumbnail_blobid0-1664448260.png'
    };

    var classes = {
        style: 'ins-custom-style-' + variationId,
        flagContainer: 'ins-flag-image-container-' + variationId,
        flagLinks: 'ins-flag-links-' + variationId,
        flagImages: 'ins-flag-images-' + variationId,
        joinClass: 'sp-custom-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        self.reset();
        self.setCSS();
        self.buildHtml();
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.flagContainer).remove();
    };

    self.setCSS = function () {
        var flagStyle =
        selectors.flagContainer + '{' +
            'width: ' + (isMobile ? '100%;' : '23%;') +
            'display: flex;' +
            'justify-content: space-evenly;' +
        '}' +
        selectors.flagImages + '{' +
            'width: 60px;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(flagStyle).appendTo('head');
    };

    self.buildHtml = function () {
        var flagsHTML =
        '<div class ="' + classes.flagContainer + '">' +
            '<a class="' + classes.flagLinks + ' ' + classes.joinClass + '" href="https://fitanu.com/sk/">' +
                '<img class="' + classes.flagImages + '" src="' + flagImageLinks.Sk + '"></img>' +
            '</a>' +
            '<a class="' + classes.flagLinks + ' ' + classes.joinClass + '" href="https://fitanu.com/cz/">' +
                '<img class="' + classes.flagImages +  '" src="' + flagImageLinks.Cz + '"></img>' +
            '</a>' +
            '<a class="' + classes.flagLinks + ' ' + classes.joinClass + '" href="https://fitanu.com/ro/">' +
                '<img class="' + classes.flagImages +  '" src="' + flagImageLinks.Ro + '"></img>' +
            '</a>' +
            '<a class="' + classes.flagLinks + ' ' + classes.joinClass + '" href="https://fitanu.com/hu/">' +
                '<img class="' + classes.flagImages +  '" src="' + flagImageLinks.Hu + '"></img>' +
            '</a>' +
        '</div>';

        Insider.dom('.footer-copyright').before(flagsHTML);
    };

    !Insider.campaign.isControlGroup(variationId) && self.init();
})({});

true;
/* OPT-101016 END */