/* OPT-101857 START */
(function (self) {
    'use strict';

    var builderId = 4142;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isOnCartPage = Insider.systemRules.call('isOnCartPage');
    var flightRoutes = ['G9', '3L', 'E5'];
    var currentFlightRoute = Insider.utils.getDataFromDataLayer('carrierCode');
    var isSpecificRoute = flightRoutes.indexOf(currentFlightRoute) > -1;
    var adminFeeSelector = '.hy-inline-block.pding-l-none.ng-scope:contains(Fee)';
    var adminFeeTopPosition = (Insider.dom(adminFeeSelector).offset() || {}).top || 0;
    var tooltipText = 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.';

    var classes = {
        style: 'ins-custom-style-' + variationId,
        tooltipWrapper: 'ins-tooltip-wrapper-' + variationId,
        tooltip: 'ins-tooltip-' + variationId,
        visibility: 'ins-visible-element-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        self.reset();
        self.buildCSS();
        self.buildHtml();
        self.setEvents();
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.tooltipWrapper).remove();
    };

    self.buildCSS = function () {
        var badgeStyle =
        selectors.tooltipWrapper + ' {' +
            'position: absolute;' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            'text-align: center;' +
            'padding: 10px;' +
            'top: ' + (adminFeeTopPosition + 30) + 'px;'  +
            'right: 31%;' +
            'width: 26%;' +
            'background-color: #808080;' +
            'visibility: hidden;' +
        '}' +
        selectors.tooltipWrapper + ':after {' +
            'position: absolute;' +
            'content: "";' +
            'width: 11px;' +
            'height: 11px;' +
            'top: -6px;' +
            'transform: rotate(45deg);' +
            'background: #808080;' +
        '}' +
        selectors.tooltip + ' {' +
            'font-weight: lighter !important;' +
            'color: #ffffff;' +
            'margin: 0;' +
        '}' +
        selectors.visibility + ' {' +
            'visibility: visible;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(badgeStyle).appendTo('head');
    };

    self.buildHtml = function () {
        var toolTipHTML =
            '<div class="' + classes.tooltipWrapper + '">' +
                '<p class="' + classes.tooltip + '">' + tooltipText + '<p/>' +
            '</div>';

        Insider.dom('body').append(toolTipHTML);
    };

    self.setEvents = function () {
        Insider.eventManager.once('mouseover.admin:fee:' + variationId, adminFeeSelector, function () {
            Insider.dom(selectors.tooltipWrapper).addClass(classes.visibility);
        });

        Insider.eventManager.once('mouseout.admin:fee:' + variationId, adminFeeSelector, function () {
            Insider.dom(selectors.tooltipWrapper).removeClass(classes.visibility);
        });
    };

    !Insider.campaign.isControlGroup(variationId) && self.init();

    return isOnCartPage && isSpecificRoute;
})({});
/* OPT-101857 END */