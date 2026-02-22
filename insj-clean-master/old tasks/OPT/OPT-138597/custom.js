/* OPT-137216 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 1287 : 1289;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isOnProductPage = Insider.systemRules.call('isOnProductPage');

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
        filteredPageMobile: 'h1 > .p-heading-02:eq(1)',
        parentElement: '.gc11v3-generictext.component-base.section',
        productPage: '.p-inner-wrapper'
    });

    var ribbonText = 'Dołącz do klubu Mój Philips i odbierz 10% rabatu na ten produkt';
    var filteredProductIdArray = [
        'BRI973/00', 'BRI977/00', 'HX9911/09', 'HX9911/27', 'HX9911/84', 'HX9911/88', 'HX9911/94', 'HX9917/88',
        'HX9917/89', 'HX9992/11', 'HX9992/12', 'HX9992/31', 'HX9992/42', 'S7882/55', 'S7885/50', 'S7886/55', 'S7886/58',
        'S9982/55', 'S9986/59', 'S9987/59', 'SC1994/00', 'SC1997/00', 'SC1998/00', 'SCD835/52', 'SCD845/52',
        'SCD923/26', 'SCF870/20', 'SCF870/22', 'SCF885/01', 'SP9872/15', 'SP9883/35', 'SP9883/36', 'BRI957/00',
        'S9980/59', 'S9975/55', 'HX9914/57', 'BRI921/00', 'HX6851/34', 'HX3911/40'
    ];
    var filteredPageParameterArray = ['/BHD829_00', '/pe/sonicarepl'];

    self.init = function () {
        if (variationId && (self.checkProductPage() || self.checkPageUrl())) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }

            return true;
        }
    };

    self.checkProductPage = function () {
        if (isOnProductPage) {
            return filteredProductIdArray.some(function (filteredProductId) {
                return filteredProductId === (Insider.systemRules.call('getCurrentProduct').id || '')
                    .replace('%2F', '/');
            });
        }
    };

    self.checkPageUrl = function () {
        return filteredPageParameterArray.some(function (parameter) {
            return Insider.fns.hasParameter(parameter);
        });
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
            containerMobileWidth: '',
            containerMaxWidth: '',
            textFontSize: '',
            textFontWeight: '',
        };

        if (Insider.fns.hasParameter(filteredPageParameterArray[0])) {
            pageStyle = {
                containerMobileWidth: (!isDesktop && '89%;'),
                containerMaxWidth: (isDesktop ? '60%;' : 'unset'),
                textFontSize: (isDesktop ? '21px;' : '19px;'),
                textFontWeight: '500;',
                marginInline: (isDesktop ? 'unset;' : 'auto;')
            };
        } else if (Insider.fns.hasParameter(filteredPageParameterArray[1])) {
            pageStyle = {
                containerMobileWidth: (!isDesktop && ''),
                containerMaxWidth: (isDesktop ? '80%;' : '85vw;'),
                textFontSize: (isDesktop ? '21px;' : '19px;'),
                textFontWeight: '300;',
                marginInline: 'auto;',
            };
        } else if (isOnProductPage) {
            pageStyle = {
                containerMobileWidth: (!isDesktop && '89%;'),
                containerMaxWidth: '450px;',
                textFontSize: '15px;',
                textFontWeight: '300;',
                marginInline: 'auto;'
            };
        }

        return pageStyle;
    };

    self.buildHTML = function () {
        var outerHTML =
        '<div class="' + classes.wrapper + '">' +
            '<div class="' + classes.container + '">' +
                '<div class="' + classes.text + '">' + ribbonText + '</div>' +
            '</div>' +
        '</div>';

        Insider.dom(self.getAppendLocation()).before(outerHTML);
    };

    self.getAppendLocation = function () {
        var appendLocation;

        if (Insider.fns.hasParameter(filteredPageParameterArray[0])) {
            appendLocation = Insider.dom(selectors.filteredPage).closest(selectors.parentElement);
        } else if (Insider.fns.hasParameter(filteredPageParameterArray[1])) {
            appendLocation = window.innerWidth > window.innerHeight ?
                Insider.dom(selectors.filteredPage).closest(selectors.parentElement) :
                Insider.dom(selectors.filteredPageMobile).closest(selectors.parentElement);
        } else if (isOnProductPage) {
            appendLocation = Insider.dom(selectors.productPage);
        }

        return appendLocation;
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