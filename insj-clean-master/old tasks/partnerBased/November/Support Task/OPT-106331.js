/* OPT-106331 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 377 : 376;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var classes = {
        style: 'ins-custom-style-' + variationId,
        helloBarWrapper: 'ins-custom-hello-bar-wrapper-' + variationId,
        firstMarqueeContent: 'ins-first-marquee-content-' + variationId,
        secondMarqueeContent: 'ins-second-marquee-content-' + variationId,
        helloBarText: 'ins-hello-bar-text-' + variationId,
        helloBarBullet: 'ins-hello-bar-bullet-' + variationId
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
        Insider.dom(selectors.marqueeWrapper + ', ' + selectors.style).remove();
    };

    self.setCSS = function () {
        var styleText =
        selectors.helloBarWrapper + ' {' +
            'background-color: #ff007f;' +
            'height: 40px;' +
            'width: 100%;' +
            'color: #ffffff;' +
            'font-family: "Helvetica", sans-serif;' +
            'font-weight: bold;' +
            'padding-top: 9px;' +
            'z-index: 9999;' +
            'overflow: hidden;' +
            'white-space: nowrap;' +
            'display: flex;' +
            'position: fixed;' +
            'bottom: 0;' +
        '}' +
        selectors.helloBarWrapper + ' > ul {' +
            'display: flex;' +
        '}' +
        selectors.helloBarWrapper + ' > ul > li {' +
            'margin: 0 8px;' +
        '}' +
        selectors.helloBarText + ' {' +
            'font-size: .8125rem;' +
        '}' +
        selectors.helloBarBullet + ' {' +
            'font-size: 22px;' +
            'line-height: 22px;' +
            'padding-top: 0;' +
        '}' +
        selectors.firstMarqueeContent + ' {' +
            'animation: insFirstMarquee 28s linear infinite;' +
        '}' +
        selectors.secondMarqueeContent + ' {' +
            'position: absolute;' +
            'animation: insSecondMarquee 28s linear infinite;' +
        '}' +
        '@keyframes insFirstMarquee {' +
            'from {' +
                'transform: translateX(0%);' +
            '} to {' +
                'transform: translateX(-100%);' +
            '}' +
        '}' +
        '@keyframes insSecondMarquee {' +
            'from {' +
                'transform: translateX(100%);' +
            '} to {' +
                'transform: translateX(0%);' +
            '}' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = function () {
        var marqueeText = '750,00 TL üstü alışverişlerde ücretsiz kargo';
        var liContents =
        '<li class="' + classes.helloBarText + '">' + marqueeText + '</li>' +
        '<li class="' + classes.helloBarBullet + '">•</li>';
        var htmlText =
        '<article class="' + classes.helloBarWrapper + '">' +
            '<ul class="' + classes.firstMarqueeContent + '">' +
                liContents.repeat(6) +
            '</ul>' +
            '<ul class="' + classes.secondMarqueeContent + '">' +
                liContents.repeat(6) +
            '</ul>' +
        '</article>';

        Insider.dom('body').append(htmlText);
    };

    self.init();
})({});

true;
/* OPT-106331 END */