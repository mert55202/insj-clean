/* OPT-129622 START */
(function (self) {
    'use strict';

    var builderId = 1705;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var classes = {
        wrapper: 'ins-popup-wrapper-' + variationId,
        image: 'ins-popup-image-' + variationId,
        closeButton: 'ins-popup-close-button' + variationId,
        style: 'ins-custom-style-' + variationId,
        buttonGoal: 'sp-custom-' + variationId + '-1',
    };
    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    var config = {
        backgroundURL: 'https://image.useinsider.com/claroco/defaultImageLibrary/desktop%20%281%29-1688496527.jpeg',
        directURL: 'https://wa.me/573205000000',
    };

    self.init = function () {
        if (Insider.fns.hasParameter('https://tiendaonline.claro.com.co/armatuplay') ||
            Insider.fns.hasParameter('storeId=10151&langId=-5&catalogId=10001&option=armatuplay')) {
            if (variationId && !Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setCSS();
                self.setHTML();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = function () {
        Insider.dom(classes.style + ', ' + classes.wrapper).remove();
    };

    self.setCSS = function () {
        var style =
        selectors.wrapper + ' {' +
            'position: fixed;' +
            'top: 50%;' +
            'left: 50%;' +
            'transform: translate(-50%, -50%);' +
            'height: 576px;' +
            'width: 768px;' +
            'z-index: 9999;' +
        '}' +
        selectors.closeButton + ' {' +
            'position: absolute;' +
            'top: 5px;' +
            'right: 5px;' +
            'background-color: transparent;' +
            'border: none;' +
            'font-size: 17px;' +
            'font-weight: bold;' +
            'cursor: pointer;' +
        '}' +
        selectors.image + ' {' +
            'background-image: url(' + config.backgroundURL + ');' +
            'width: 100%;' +
            'height: 100%;' +
            'background-size: cover;' +
            'display: block;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.setHTML = function () {
        var outerHTML =
        '<div class="' + classes.wrapper  + ' ' + classes.buttonGoal + '">' +
            '<button class="' + classes.closeButton + '">X</button>' +
            '<a href="' + config.directURL + '" class="' + classes.image + '"></a>' +
        '</div>';

        Insider.fns.onElementLoaded('#__next > div', function (element) {
            Insider.dom(element).append(outerHTML);
        }).listen();
    };

    self.init();
})({});

false;
/* OPT-129622 END */