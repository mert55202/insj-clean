/* OPT-61319 START */
(function (self) {
    var builderId = Insider.browser.isMobile() ? 1463 : 1467;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isZeroSearch = Insider.dom('.product-list-no-result').exists();
    var classes = {
        insStyleWrapper: 'ins-style-wrapper-' + variationId,
        insButton: 'ins-button-' + variationId,
        insrRedirectionButtonWrapper: 'ins-redirection-button-wrapper-' + variationId,
        insHome: 'ins-home-' + variationId,
        insWomen: 'ins-women-' + variationId,
        insMan: 'ins-man-' + variationId
    };
    var goals = {
        homeGoalId: 196,
        womenGoalId: 204,
        manGoalId: 199
    };

    self.init = function () {
        self.reset();

        if (!isControlGroup && isZeroSearch) {
            self.setCSS();
            self.buildHTML();
            self.setEvents();
        }

        return isZeroSearch;
    };

    self.reset = function () {
        Insider.dom('.' + classes.insrRedirectionButtonWrapper +
            ', .' + classes.insStyleWrapper).remove();
    };

    self.setCSS = function () {
        var style = '';

        if (Insider.browser.isMobile()) {
            style =
                '.' + classes.insrRedirectionButtonWrapper + '{' +
                '    display: inline-flex;' +
                '    flex-direction: column;' +
                '    justify-content: center;' +
                '    align-items: center;' +
                '    width: 100%;' +
                '    margin: 10px 0 15px 0 !important;' +
                '}' +
                '.' + classes.insButton + ' {' +
                '    margin-bottom: 10px;' +
                '    width: 80%;' +
                '}';
        } else {
            style =
                '.' + classes.insrRedirectionButtonWrapper + '{' +
                '    display: inline-flex;' +
                '    gap: 15px;' +
                '    justify-content: center;' +
                '    width: 100%;' +
                '    margin-bottom: 15px !important;' +
                '}' +
                '.' + classes.insButton + ' {' +
                '    width: 130px;' +
                '}';

        }

        Insider.dom('<style>').addClass(classes.insStyleWrapper).html(style).appendTo('head');
    };

    self.buildHTML = function () {
        Insider.dom('.title-under').after(
            '<div class="' + classes.insrRedirectionButtonWrapper + '">' +
            '        <a class="' + classes.insButton + ' ' + classes.insHome +
            ' btn btn-black btn-add-to-cart" href="https://www.hotic.com.tr/">ANASAYFA</a>' +
            '        <a class="' + classes.insButton + ' ' + classes.insWomen +
            ' btn btn-black btn-add-to-cart" href="https://www.hotic.com.tr/c/kadin-ayakkabi-1006">KADIN</a>' +
            '        <a class="' + classes.insButton + ' ' + classes.insMan +
            ' btn btn-black btn-add-to-cart" href="https://www.hotic.com.tr/c/erkek-ayakkabi-1031">ERKEK</a>' +
            '</div>'
        );
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.ins:click:redirection:buttons:' + variationId,
            '.' + classes.insrRedirectionButtonWrapper, function (event) {
                if (Insider.dom(event.target).hasClass(classes.insHome)) {
                    Insider.__external.sendCustomGoal(builderId, goals.homeGoalId, false);
                } else if (Insider.dom(event.target).hasClass(classes.insWomen)) {
                    Insider.__external.sendCustomGoal(builderId, goals.womenGoalId, false);
                } else if (Insider.dom(event.target).hasClass(classes.insMan)) {
                    Insider.__external.sendCustomGoal(builderId, goals.manGoalId, false);
                }
            });
    };

    return self.init();
})({});
/* OPT-61319 END */