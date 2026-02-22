/* OPT-100342 START */
(function (self) {
    var builderId = 306;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var thresholdAmount = 100;
    var cartAmount = 0;
    var isFirstVariation =
        (variationId === Insider.campaign.userSegment.getFirstVariationByBuilderId(builderId).vi); /* OPT-101106 */

    var classes = {
        style: 'ins-custom-style-' + variationId,
        progressBarWrapper: 'ins-progress-bar-wrapper-' + variationId,
        sliderWrapper: 'ins-slider-wrapper-' + variationId,
        firstPageWrapper: 'ins-first-page-wrapper-' + variationId,
        remainingText: 'ins-remaining-text-' + variationId,
        remainingBarWrapper: 'ins-remaining-bar-' + variationId,
        remainingBarFill: 'ins-remaining-bar-fill-' + variationId,
        secondPageWrapper: 'ins-second-page-wrapper-' + variationId,
        successText: 'ins-success-text-' + variationId,
        successBar: 'ins-success-bar-' + variationId,
        truckWrapper: 'ins-truck-wrapper-' + variationId,
        truckIcon: 'ins-truck-icon-' + variationId,
        displayNone: 'ins-display-none-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (previousObject, key) {
        previousObject[key] = '.' + classes[key];

        return previousObject;
    }, {
        partnerAppendElement: isFirstVariation ? '#addedToCartView .modal-body > .row:first:visible' :
            '#addedToCartView .modal-content > .modal-header', /* OPT-101106 */
        partnerHiddenElement: '#addedToCartView .modal-body > .col-sm-12:first'
    });

    self.init = function () {
        self.reset();

        if (!Insider.campaign.isControlGroup(variationId)) {
            self.buildCSS();
            self.buildHTML();
            self.setEvents();
            self.hidePartnerHorizontalLineElement();
            self.readjustElements();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.progressBarWrapper).remove();

        Insider.dom(selectors.displayNone).removeClass(classes.displayNone);
    };

    self.buildCSS = function () {
        var backgroundColor = isFirstVariation ? '#fff' : '#DAEFFF'; /* OPT-101106 */
        var styleHTML =
        selectors.progressBarWrapper + ' {' +
            'background: ' + backgroundColor + ';' +
            'width: 100%;' +
            'height: 58px;' +
            'font-size: 15px;' +
            'font-weight: bold;' +
            'color: #121212;' +
            'cursor: pointer;' +
            'overflow: hidden;' +
        '}' +
        selectors.sliderWrapper + ' {' +
            'width: 200%;' +
            'height: 100%;' +
            'display: flex;' +
            'transform: translateX(0);' +
        '}' +
        selectors.firstPageWrapper + ',' +
        selectors.secondPageWrapper + ' {' +
            'width: 100%;' +
            'height: 100%;' +
            'display: flex;' +
            'align-items: center;' +
            'justify-content: center;' +
            'flex-direction: column;' +
            'margin: ' + (isFirstVariation ? '0;' : '0 1% 0 1%;') + /* OPT-101877 */
        '}' +
        selectors.remainingBarWrapper + ' {' +
            'width: 100%;' +
            'height: 4px;' +
            'border-radius: 5px;' +
            'background-color: #a4a4a4;' +
        '}' +
        selectors.remainingBarFill + ' {' +
            'height: 100%;' +
            'width: 0;' +
            'background-color: #1581d1;' +
            'transition: width 1s ease-out;' +
            'border-radius: 5px;' +
        '}' +
        selectors.remainingText + ' {' +
            'align-self: flex-end;' +
            'color: #428bca;' +
            'font-size: 14px;' +
            'font-weight: 600;' +
        '}' +
        selectors.successBar + ' {' +
            'width: 100%;' +
            'height: 4px;' +
            'border-radius: 5px;' +
            'background-color: #449c2d;' +
        '}' +
        selectors.successText + ' {' +
            'align-self: flex-end;' +
            'color: #07a403;' +
            'font-size: 14px;' +
            'font-weight: 600;' +
        '}' +
        selectors.truckWrapper + ' {' +
            'width: 100%;' +
            'position: relative;' +
            'overflow: hidden;' +
        '}' +
        selectors.truckIcon + ' {' +
            'width: 30px;' +
            'height: 30px;' +
            'position: relative;' +
            'transform: translateX(-100%);' +
            'transition: left 1s ease-out;' +
        '}' +
        selectors.displayNone + ' {' +
            'display: none !important;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleHTML).appendTo('head');

    };

    self.buildHTML = function () {
        var truckSVG = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 512 512" style="enable-background:new 0 0 512 512;" xml:space="preserve"> <g> <g> <path d="M386.689,304.403c-35.587,0-64.538,28.951-64.538,64.538s28.951,64.538,64.538,64.538    c35.593,0,64.538-28.951,64.538-64.538S422.276,304.403,386.689,304.403z M386.689,401.21c-17.796,0-32.269-14.473-32.269-32.269    c0-17.796,14.473-32.269,32.269-32.269c17.796,0,32.269,14.473,32.269,32.269C418.958,386.738,404.485,401.21,386.689,401.21z"/> </g> </g> <g> <g> <path d="M166.185,304.403c-35.587,0-64.538,28.951-64.538,64.538s28.951,64.538,64.538,64.538s64.538-28.951,64.538-64.538    S201.772,304.403,166.185,304.403z M166.185,401.21c-17.796,0-32.269-14.473-32.269-32.269c0-17.796,14.473-32.269,32.269-32.269    c17.791,0,32.269,14.473,32.269,32.269C198.454,386.738,183.981,401.21,166.185,401.21z"/>' +
        ' </g> </g> <g> <g> <path d="M430.15,119.675c-2.743-5.448-8.32-8.885-14.419-8.885h-84.975v32.269h75.025l43.934,87.384l28.838-14.5L430.15,119.675z"/> </g> </g> <g> <g> <rect x="216.202" y="353.345" width="122.084" height="32.269"/> </g> </g> <g> <g> <path d="M117.781,353.345H61.849c-8.912,0-16.134,7.223-16.134,16.134c0,8.912,7.223,16.134,16.134,16.134h55.933    c8.912,0,16.134-7.223,16.134-16.134C133.916,360.567,126.693,353.345,117.781,353.345z"/> </g> </g> <g> <g> <path d="M508.612,254.709l-31.736-40.874c-3.049-3.937-7.755-6.239-12.741-6.239H346.891V94.655    c0-8.912-7.223-16.134-16.134-16.134H61.849c-8.912,0-16.134,7.223-16.134,16.134s7.223,16.134,16.134,16.134h252.773v112.941    c0,8.912,7.223,16.134,16.134,16.134h125.478l23.497,30.268v83.211h-44.639c-8.912,0-16.134,7.223-16.134,16.134    c0,8.912,7.223,16.134,16.134,16.134h60.773c8.912,0,16.134-7.223,16.135-16.134V264.605    C512,261.023,510.806,257.538,508.612,254.709z"/> </g> </g> <g> <g> <path d="M116.706,271.597H42.487c-8.912,0-16.134,7.223-16.134,16.134c0,8.912,7.223,16.134,16.134,16.134h74.218    c8.912,0,16.134-7.223,16.134-16.134C132.84,278.82,125.617,271.597,116.706,271.597z"/> </g> </g> <g> <g> <path d="M153.815,208.134H16.134C7.223,208.134,0,215.357,0,224.269s7.223,16.134,16.134,16.134h137.681    c8.912,0,16.134-7.223,16.134-16.134S162.727,208.134,153.815,208.134z"/> </g> </g> <g> <g> <path d="M180.168,144.672H42.487c-8.912,0-16.134,7.223-16.134,16.134c0,8.912,7.223,16.134,16.134,16.134h137.681    c8.912,0,16.134-7.223,16.134-16.134C196.303,151.895,189.08,144.672,180.168,144.672z"/> </g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> </svg>';
        var truckHTML =
        '<div class="' + classes.truckWrapper + '">' +
            '<div class="' + classes.truckIcon + '">' + truckSVG + '</div>' +
        '</div>';
        var html =
        '<div class="' + classes.progressBarWrapper + '">' +
            '<div class="' + classes.sliderWrapper + '">' +
                '<div class="' + classes.firstPageWrapper + '">' +
                    truckHTML +
                    '<div class="' + classes.remainingBarWrapper + '">' +
                        '<div class="' + classes.remainingBarFill + '"></div>' +
                    '</div>' +
                    '<div class="' + classes.remainingText + '">' + self.getRemainingText() + '</div>' +
                '</div>' +
                '<div class="' + classes.secondPageWrapper + '">' +
                    truckHTML +
                    '<div class="' + classes.successBar + '"></div>' +
                    '<div class="' + classes.successText + '">Je bestelling wordt gratis geleverd</div>' +
                '</div>' +
            '</div>' +
        '</div>';

        Insider.dom(selectors.partnerAppendElement).after(html);

        Insider.dom('.ins-remaining-text-c213').css('margin-right', '1%');
        Insider.dom('.ins-truck-icon-c213').css('margin-left', '-1%');
    };

    self.getRemainingText = function () {
        var remainingAmountWithDot = (thresholdAmount - cartAmount).toFixed(2);
        var remainingAmount = remainingAmountWithDot.replace('.', ',');
        var currencySymbol = '€';

        if (remainingAmount < 0) {
            remainingAmount = 0;
        }

        var remainingText = 'Nog ' + currencySymbol + ' ' + remainingAmount + ' tot gratis leveringa';

        return remainingText;
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.progress:bar:' + variationId,
            selectors.progressBarWrapper,
            function () {
                Insider.campaign.custom.storeJoinLog(variationId);

                Insider.campaign.custom.updateCampaignCookie({
                    joined: true
                }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
            });
    };

    self.hidePartnerHorizontalLineElement = function () {
        Insider.dom(selectors.partnerHiddenElement).addClass(classes.displayNone);
    };

    self.readjustElements = function () {
        self.adjustRemainingText();
        self.adjustProgressBarFillWidth();
        self.adjustSlidePosition();
        self.adjustTruckColor();
    };

    self.adjustRemainingText = function () {
        Insider.dom(selectors.remainingText).text(self.getRemainingText());
    };

    self.adjustProgressBarFillWidth = function () {
        var fillPercent = self.getFillPercent();

        Insider.dom(selectors.remainingBarFill).css('width', fillPercent + '%');
        Insider.dom(selectors.truckIcon).css('left', fillPercent + '%');
    };

    self.getFillPercent = function () {
        var fillPercent = (cartAmount / thresholdAmount) * 100;

        if (fillPercent >= 100) {
            return 100;
        }

        return fillPercent;
    };

    self.adjustSlidePosition = function () {
        Insider.dom(selectors.sliderWrapper)
            .css('transform', 'translateX(-' + (self.getFillPercent() === 100 ? 50 : 0) + '%)');
    };

    self.adjustTruckColor = function () {
        Insider.dom(selectors.truckIcon + ' > svg').css('fill', self.getFillPercent() < 100 ? '#428bca' : '#07a403');
    };

    Insider.eventManager.on('cart:amount:update.adjust:progress:bar:' + variationId, function () { /* OPT-101877 */
        cartAmount = Insider.systemRules.call('getTotalCartAmount');

        if (Insider.dom(selectors.progressBarWrapper).exists()) {
            self.readjustElements();
        } else {
            Insider.fns.onElementLoaded(selectors.partnerAppendElement, function () {
                if (cartAmount > 50) {
                    self.init();

                    Insider.campaign.custom.show(variationId);
                }
            }).listen();
        }
    });

    return false;
})({});
/* OPT-100342 END */