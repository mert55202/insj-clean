/* OPT-79103 Start */
Insider.__external.HelloBarStickyOptimizeOpt79433 = function (builderId) {
    'use strict';

    var variationId = Insider.campaign.userSegment.segments[builderId];
    var that = this;
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var $helloBar;
    var helloBarHeight;
    var classes = {
        helloBarHolder: 'ins-hello-bar-holder-' + variationId,
        style: 'ins-hello-bar-style-' + variationId,
        header: 'ins-hello-bar-style-header-' + variationId,
    };

    var selectors = {
        main: '.ins-preview-wrapper-' + variationId,
        append: '#side header',
        appendHolder: '#viewport', /* OPT-79433 */
        activeAppCampaign: '.ins-preview-wrapper-881',
    };

    that.init = function () {
        that.reset();

        if (!isControlGroup) {
            Insider.fns.onElementLoaded(selectors.main, function () {
                $helloBar = Insider.dom(selectors.main);
                helloBarHeight = ($helloBar.height() || 50);

                /* OPT-79433 Start */
                if (!Insider.dom(selectors.activeAppCampaign).exists()) {
                    that.buildHtml();
                    that.addStyle();
                }
                /* OPT-79433 End */
            }).listen();
        }
    };

    that.reset = function () {
        Insider.dom('.' + classes.helloBarHolder + ', .' + classes.style).remove();
    };

    that.buildHtml = function () {
        $helloBar.css('position', 'fixed');

        Insider.dom(selectors.appendHolder).before('<div class="' + classes.helloBarHolder +
            '" style="width: 100%; height: ' + helloBarHeight + 'px"> </div>');
    };

    that.addStyle = function () {
        Insider.dom(selectors.appendHolder).addClass(classes.header);

        Insider.dom('<style>').addClass(classes.style).html(
            '.' + classes.header + ':before {' +
            '    top: ' + helloBarHeight + 'px;' +
            '}' +
            selectors.main + ' {' +
            '    z-index: 9 !important;' +
            '}'
        ).appendTo('head');
    };

    that.init();
};
/* OPT-79103 End */

true;
