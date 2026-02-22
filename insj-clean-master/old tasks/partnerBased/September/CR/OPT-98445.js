/* OPT-98445 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 942 : 941;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId) || 'c443';
    var ctaText = isMobile ? 'Shop' : 'Jump to';
    var jumpSelectors = {
        vitamins: '.ins-logo-banner-logo-banner-' + variationId,
        cosmetics: '.ins-banner-cosmetics-' + variationId,
        babyAccessories: '.ins-banner-baby-' + variationId
    };

    var classes = {
        wrapper: 'ins-cta-container-wrapper-' + variationId,
        fastDeliveryWrapper: 'ins-fast-delivery-wrapper-' + variationId,
        content: 'ins-cta-container-content-' + variationId,
        header: 'ins-cta-header-' + variationId,
        jumpButton: 'ins-cta-button-' + variationId,
        jumpButtonText: 'ins-cta-button-text-' + variationId,
        style: 'ins-custom-style-' + variationId,
        goalClass: ' sp-custom-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        self.reset();
        self.buildHTML();
        self.setCSS();
        self.setEvent();
    };

    self.reset = function () {
        Insider.dom(selectors.wrapper + ', ' + selectors.style + ', ' + selectors.fastDeliveryWrapper).remove();
    };

    self.buildHTML = function () {
        var imageUrl = isMobile ? 'https://image.useinsider.com/chemistwarehouse/defaultImageLibrary/thumbnail_mobilJump-1662393079.png' :
            'https://image.useinsider.com/chemistwarehouse/defaultImageLibrary/thumbnail_22-09-FootyFinals-FD-Desktop-1661749207.png';

        var htmlText =
        '<div class="' + classes.wrapper + '">' +
            '<div class="' + classes.content + '">' +
                '<div class="' + classes.header + '"> Shop the Footy Finals Sale </div>' +
                '<div class="' + classes.jumpButton + '">' +
                    '<div class="' + classes.jumpButtonText + classes.goalClass + '" data-info="vitamins">' + ctaText + ' Vitamins' +
                        '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">' +
                            '<path d="M8 16L0 8L1.4 6.575L7 12.175V0H9V12.175L14.6 6.575L16 8L8 16Z" fill="#0053A3"/>' +
                        '</svg>' +
                    '</div>' +
                    '<div class="' + classes.jumpButtonText + classes.goalClass + '" data-info="cosmetics">' + ctaText + ' Cosmetics' +
                        '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">' +
                            '<path d="M8 16L0 8L1.4 6.575L7 12.175V0H9V12.175L14.6 6.575L16 8L8 16Z" fill="#0053A3"/>' +
                        '</svg>' +
                    '</div>' +
                    '<div class="' + classes.jumpButtonText + classes.goalClass + '" data-info="babyAccessories">' + ctaText + ' Baby Accessories' +
                        '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">' +
                            '<path d="M8 16L0 8L1.4 6.575L7 12.175V0H9V12.175L14.6 6.575L16 8L8 16Z" fill="#0053A3"/>' +
                        '</svg>' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</div>';

        var bannerHtml =
            '<div class="' + classes.fastDeliveryWrapper + '">' +
                '<img src="' + imageUrl + '"/>' +
            '</div>';

        Insider.dom('.ins-hero-v2-hero-' + variationId).after(htmlText);

        Insider.dom(jumpSelectors.vitamins).after(bannerHtml);
    };

    self.setCSS = function () {
        var styleText =
        selectors.wrapper + ' {' +
            'background-color: #F2F2F2;' +
            'font-size: 14px;' +
            'border-radius: 4px;' +
            'text-align: center;' +
            'z-index: 10;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'font-size: 14px;' +
            'line-height: 150%;' +
            (isMobile ? 'margin: -3px 16px 19px;' : 'margin: 0;') +
        '}' +
        selectors.content + ' {' +
            'padding: 1.5em 6em;' +
            'cursor: default;' +
            'color: #0053A3;' +
            'font-size: 14px;' +
            'font-weight: 700;' +
        '}' +
        selectors.header + ' {' +
            'color: #828282;' +
            'font-size: 16px;' +
            'font-weight: 400;' +
            (isMobile ? 'width: max-content;' : 'width: initial;') +
        '}' +
        selectors.jumpButton + ' {' +
            'display: flex;' +
            (isMobile ? 'flex-direction: column; margin: 11px 0px;' : 'justify-content: space-around;') +
            'align-items: center;' +
            'margin: 18px 0px 5px;' +
        '}' +
        selectors.jumpButton + ' svg {' +
             'margin: -3px 1px -3px 11px;' +
        '}' +
        selectors.jumpButtonText + ' {' +
            'padding: 6px 10px;' +
            'border: 2px solid #0053A3;' +
            'text-transform: uppercase;' +
            'width: max-content;' +
            (isMobile ? 'margin: 10px 0px;' : 'margin: 0;') +
        '}' +
        selectors.jumpButtonText + ':hover {' +
            'cursor: pointer;' +
            'text-decoration: underline;' +
        '}' +
        selectors.fastDeliveryWrapper + ' img {' +
        (isMobile ? 'width: 90%;' +
            'margin: -32px 18px 26px;' :
            'max-width: -webkit-fill-available;' +
            'padding: 0 10px;' +
            'margin: -18px 1px 35px 1px;') +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.setEvent = function () {
        Insider.eventManager.once('click.jump:button:' + variationId, selectors.jumpButtonText, function (event) {
            var dataInfo = Insider.dom(event.target).parents(selectors.jumpButtonText).attr('data-info')
                || Insider.dom(event.target).attr('data-info');

            document.querySelector(jumpSelectors[dataInfo]).scrollIntoView();
        });
    };

    !Insider.campaign.isControlGroup(variationId) && self.init();
})({});

true;
/* OPT-98445 END */