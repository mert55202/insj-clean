/* OPT-137216 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 1308 : 1309; /* OPT-138597 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var classes = {
        style: 'ins-custom-style-' + variationId,
        wrapper: 'ins-custom-wrapper-' + variationId,
        container: 'ins-custom-container-' + variationId,
        text: 'ins-text-' + variationId,
    };

    var selectors = Insider.fns.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        filteredPage: '.p-heading-01:eq(0)',
        parentElement: '.gc11v3-generictext.component-base.section',
    });

    var ribbonText = 'Dołącz do klubu Mój Philips i odbierz 10% rabatu na ten produkt';
    var isOnTargetedPage = Insider.fns.hasParameter('/usuwanie-wlosow/lumea-ipl'); /* OPT-138597 */

    self.init = function () {
        if (variationId && isOnTargetedPage) { /* OPT-138597 */
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }

            return true;
        }
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.wrapper).remove();
    };

    self.buildCSS = function () {
        var pageStyle = self.getPageStyle();

        var customStyle =
        selectors.wrapper + ' {' +
            'max-width: 960px;' +
            'width: 100%;' +
            'height: max-content;' +
            'margin-inline:' + pageStyle.marginInline +
            'margin-bottom: 8px;' +
        '}' +
        selectors.container + ' {' +
            'display: flex;' +
            'position: relative;' +
            'width: max-content;' +
            'height: max-content;' +
            'line-height: 27px;' +
            'padding: 3px 3px 3px 8px;' +
            'background: #0066a1;' +
            'cursor: pointer;' +
            'max-width:' + pageStyle.containerMaxWidth +
            'z-index: 5;' +
        '}' +
        selectors.container + '::before {' +
            'content: "";' +
            'position: absolute;' +
            'right: -2em;' +
            'bottom: 0;' +
            'width: 0;' +
            'height: 0;' +
            'border-bottom: 2em solid #0066a1;' +
            'border-right: 2em solid transparent;' +
            'z-index: 1;' +
        '}' +
        selectors.container + '::after {' +
            'content: "";' +
            'position: absolute;' +
            'right: -2em;' +
            'top: 0;' +
            'width: 0;' +
            'height: 0;' +
            'border-top: 2em solid #0066a1;' +
            'border-right: 2em solid transparent;' +
            'z-index: 1;' +
        '}' +
        selectors.text + ' {' +
            'color: #ffffff;' +
            'font-size:' + pageStyle.textFontSize +
            'font-weight:' + pageStyle.textFontWeight +
        '}' +
        '@media screen and (max-width: 1100px) {' +
            selectors.container + ' {' +
                'width:' + pageStyle.containerMobileWidth +
            '}' +
                selectors.container + '::before,' + selectors.container + '::after {' +
                'right: -1.9em;' +
            '}' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.getPageStyle = function () {
        var pageStyle = {
            containerMobileWidth: (!isDesktop && '89%;'),
            containerMaxWidth: (isDesktop ? '60%;' : 'unset'),
            textFontSize: (isDesktop ? '21px;' : '19px;'),
            textFontWeight: '500;',
            marginInline: (isDesktop ? 'unset;' : 'auto;')
        };

        return pageStyle;
    };

    self.buildHTML = function () {
        var outerHTML =
        '<div class="' + classes.wrapper + '">' +
            '<div class="' + classes.container + '">' +
                '<div class="' + classes.text + '">' + ribbonText + '</div>' +
            '</div>' +
        '</div>';

        Insider.dom(selectors.filteredPage).closest(selectors.parentElement).before(outerHTML); /* OPT-138597 */
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.redirect:to:member:page:' + variationId, selectors.container, function () {
            window.location.href = 'https://www.philips.pl/c-e/member.html';

            Insider.campaign.custom.storeJoinLog(variationId);
            Insider.campaign.custom.updateCampaignCookie({
                joined: true
            }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
        });

        Insider.eventManager.once('orientationchange.rotate:device:' + variationId, window, function () {
            setTimeout(function () {
                self.init();
            }, 200);
        });
    };

    return self.init();
})({});
/* OPT-137216 END */