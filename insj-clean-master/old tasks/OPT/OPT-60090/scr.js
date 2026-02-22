/* OPT-60090 START */
(function (self) {
    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 7706 : 7622; /* OPT-60689 START-END */
    var variationId = Insider.campaign.userSegment.segments[builderId];
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isOnProductPage = Insider.systemRules.call('isOnProductPage');
    var barWrapperSelector = isMobile ? '.sc-bdVaJa.bDWFJH' : '.sc-bdVaJa.CleyF';
    var barSelector = '[data-automation-id="homepage:breaking_news"]';
    var storageName = 'ins-homepage-news-' + variationId;
    var storageData = Insider.storage.localStorage.get(storageName);
    var styleClass = 'ins-style-wrapper-' + variationId;
    var insBarWrapperClass = 'ins-bar-wrapper-' + variationId;

    self.init = function () {
        self.reset();

        if (!isControlGroup) {
            if (Insider.systemRules.call('isOnMainPage')) {
                Insider.fns.onElementLoaded(barSelector, function () { /* OPT-60689 START-END */
                    self.setStorage();
                }).listen();
            } else if (isOnProductPage && !Insider.fns.isFalsy(storageData)) {
                self.setCss();
                self.buildHtml();
            }
        }

        return isOnProductPage && !Insider.fns.isFalsy(storageData);
    };

    self.reset = function () {
        Insider.dom('.' + styleClass).remove();
        Insider.dom('.' + insBarWrapperClass).remove();
    };

    self.setCss = function () {
        var style =
            '.' + insBarWrapperClass + ' .gsQJvL {' +
            '    text-decoration: none;' +
            '    color: inherit;' +
            '    display: flex;' +
            '    flex-direction: row;' +
            '}' +
            '' +
            '.' + insBarWrapperClass + ' .css-152ob8o {' +
            '    background-color: transparent;' +
            '    font-family: Arimo, Roboto, "Open Sans", sans-serif, monospace;' +
            '    margin: 0px;' +
            '    width: 100%;' +
            '    padding-bottom: 4px;' +
            '}';

        if (isMobile) {
            style +=
                '@media (max-width: 600px){' +
                '    .' + insBarWrapperClass + ' .css-1jlq6tk {' +
                '        font: bold 20px / 26px Arimo, Roboto, "Open Sans", sans-serif, monospace !important;' +
                '    }' +
                '}' +
                '' +
                '.' + insBarWrapperClass + ' .css-1jlq6tk {' +
                '    font-style: normal;' +
                '    font-variant: normal;' +
                '    font-weight: bold;' +
                '    font-stretch: normal;' +
                '    font-family: Arimo, Roboto, "Open Sans", sans-serif, monospace;' +
                '    color: rgb(255, 255, 255);' +
                '    -webkit-box-flex: 1;' +
                '    flex-grow: 1;' +
                '    margin: 0px !important;' +
                '    font-size: 14px !important;' +
                '    line-height: 20px !important;' +
                '}';
        } else {
            style +=
                '.' + insBarWrapperClass + ' .css-u4tywa {' +
                '    font-style: normal;' +
                '    font-variant: normal;' +
                '    font-weight: bold;' +
                '    font-stretch: normal;' +
                '    font-family: Arimo, Roboto, "Open Sans", sans-serif, monospace;' +
                '    color: rgb(255, 255, 255);' +
                '    -webkit-box-flex: 1;' +
                '    flex-grow: 1;' +
                '    margin: 0px !important;' +
                '    font-size: 16px !important;' +
                '    line-height: 22px !important;' +
                '}';
        }

        Insider.dom('<style>').addClass(styleClass).html(style).appendTo('head');
    };

    self.setStorage = function () {
        var $barWrapper = Insider.dom(barSelector).closest(barWrapperSelector);

        Insider.storage.set({
            name: storageName,
            value: Insider.fns.encode($barWrapper.getNode(0).outerHTML),
            expires: 45
        });
    };

    self.buildHtml = function () {
        Insider.dom('.styledComponents__ArticleContainer-sc-1ym9iti-14')
            .before('<div class="' + insBarWrapperClass + '"></div>');
        Insider.dom('.' + insBarWrapperClass)
            .append(Insider.fns.decode(Insider.storage.localStorage.get(storageName)));
    };

    return self.init();
})({});
/* OPT-60090 END */