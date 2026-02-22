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
        /* OPT-102239 START */
        iconContainer: 'ins-icon-container-' + variationId,
        icon: 'ins-tooltip-icon-' + variationId,
        /* OPT-102239 END */
        visibility: 'ins-visible-element-' + variationId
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
            self.setEvents();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.tooltipWrapper + ', ' + selectors.iconContainer).remove(); /* OPT-102239 */
    };

    self.buildCSS = function () {
        var badgeStyle =
        selectors.tooltipWrapper + ' {' +
            'position: absolute;' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            'text-align: left;' +
            'padding: 10px;' +
            'top: ' + (adminFeeTopPosition - 80) + 'px;' +
            'right: 21.5%;' + /* OPT-102239 */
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
        '}' +
        /* OPT-102239 START */
        selectors.iconContainer + ' {' +
            'position: relative;' +
            'display: inline !important;' +
            'padding-left: 5px;' +
        '}' +
        selectors.icon + ' {' +
            'padding-bottom: 2px;' +
            'width: 14px;' +
        '}';
        /* OPT-102239 END */

        Insider.dom('<style>').addClass(classes.style).html(badgeStyle).appendTo('head');
    };

    self.buildHtml = function () {
        var toolTipHTML =
        '<div class="' + classes.tooltipWrapper + '">' +
            '<p class="' + classes.tooltip + '">' + tooltipText + '<p/>' +
        '</div>';
        /* OPT-102239 START */
        var iconHTML =
        '<div class="' + classes.iconContainer + '">' +
            '<image class="' + classes.icon + '" src="https://image.useinsider.com/airarabia/defaultImageLibrary/iconairarabia-1665664816.png">' +
        '</div>';

        Insider.dom(adminFeeSelector).after(iconHTML);
        /* OPT-102239 END */
        Insider.dom('.payments').append(toolTipHTML);
    };

    self.setEvents = function () {
        Insider.eventManager.once('mouseover.hover:admin:text:' + variationId,
            adminFeeSelector + ', ' + selectors.iconContainer, function () { /* OPT-102239 */
                Insider.dom(selectors.tooltipWrapper).addClass(classes.visibility);
            });

        Insider.eventManager.once('mouseout.hover:admin:text:' + variationId,
            adminFeeSelector + ', ' + selectors.iconContainer, function () { /* OPT-102239 */
                Insider.dom(selectors.tooltipWrapper).removeClass(classes.visibility);
            });
    };

    Insider.dom(adminFeeSelector).exists() && isOnCartPage && isSpecificRoute && self.init();
})({});
/* OPT-101857 END */