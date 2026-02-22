/* OPT-67656 Start */
(function (self) {
    var isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 1277 : 1278; /* OPT-115878 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isProductPage = Insider.systemRules.call('isOnProductPage');
    /* OPT-77273 START */
    var imageUrl = 'https://image.useinsider.com/evidea/defaultImageLibrary/Untitled-4-1649340447.png';
    const partnerAppendingElementSelector = '.header__container .header__right'; /* OPT-115878 */
    var topPositioningVariationSpecificCSSValues = {};
    var isTopPositionedVariation = true;
    var bottomPositionedCSSValue = '';
    /* OPT-77273 END */
    var newsNotificationClasses = {
        icon: 'ins-news-icon-' + variationId,
        count: 'ins-news-count-' + variationId,
        menuWrapper: 'ins-news-menu-wrapper-' + variationId,
        wrapperShow: 'ins-show-' + variationId,
        closeButton: 'ins-news-close-button-' + variationId,
        listTitle: 'ins-news-list-title-' + variationId,
        listContainer: 'ins-list-container-' + variationId,
        listItem: 'ins-list-item-' + variationId,
        text: 'ins-news-text-' + variationId,
        style: 'ins-news-style-' + variationId
    };

    var newsNotificationSelectors = Object.keys(newsNotificationClasses).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + newsNotificationClasses[key];

        return createdSelector;
    }, {});

    /* OPT-77273 START */
    topPositioningVariationSpecificCSSValues[newsNotificationClasses.icon + '-img'] =
        'width: 40px !important; height: 42px;';

    topPositioningVariationSpecificCSSValues['media-query'] =
        '@media only screen and (min-width: 400px) {' +
        newsNotificationSelectors.icon + ' img{' + 'margin-right: 27px !important;}' +
        newsNotificationSelectors.count + '{' + 'right: 25px !important;}' +
        '}' +
        '@media only screen and (max-width: 399px) {' +
        newsNotificationSelectors.icon + ' img{' +
        'margin-right: 10px !important;}' +
        '}';
    /* OPT-77273 END */

    var newsItems = [
        {
            redirectLink: '/hediyem-evideadan',
            image: 'https://img.euromsg.net/DB2F5039FA7744269A9FA5231885E845/images/evidea_club_icon_19-03-2021_cekilis.png',
            text: 'Sevdikleriniz için aradığınız hediyeler Evidea\'da!',
            goalId: 11,
        },
        {
            redirectLink: '/magazalarimiz',
            image: 'https://img.euromsg.net/DB2F5039FA7744269A9FA5231885E845/images/bildirim_ikonu_12-02-2021_01.jpg',
            text: 'Size En Yakın <span style="color: #f60">Mağaza</span>',
            goalId: 12,
        },
        {
            redirectLink: '/evidea-ankara-taurus-avm',
            image: 'https://image.useinsider.com/evidea/defaultImageLibrary/icon-1644233755.jpeg',
            text: 'Evidea, Ankara Taurus AVM\'de Açıldı!',
            goalId: 23 /* OPT-69575 */
        },
        {
            redirectLink: '/evidea-ankara-kuzu-effect-avm',
            image: 'https://image.useinsider.com/evidea/defaultImageLibrary/kuzu-ankara-1643019670.png',
            text: 'Evidea, Ankara Kuzu Effect AVM\'de Açıldı!',
            goalId: 54 /* OPT-69575 */
        },
        {
            redirectLink: '/kampanyalar/tum-nuvomon-pikelerde-10-indirim/',
            image: 'https://image.useinsider.com/evidea/defaultImageLibrary/ikon-1650979548.jpeg',
            text: 'Haftanın Fırsatı',
            goalId: 15
        }
    ];

    self.init = function () {
        Insider.campaign.custom.show(variationId);

        if (!Insider.campaign.custom.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            self.buildOuterHTML();
            self.buildInnerHTML();
            self.setClickEvents();
        }
    };

    self.reset = function () {
        Insider.dom(newsNotificationSelectors.icon + ',' +
            newsNotificationSelectors.menuWrapper + ',' + newsNotificationSelectors.style).remove();
    };

    self.buildOuterHTML = function () {
        var outerHTML =
            '<div class="' + newsNotificationClasses.icon + ' sp-custom-' + variationId + '-1">' +
            '<span>' +
            '<img src="' + imageUrl + '">' + /* OPT-77273 */
            '</span>' +
            '<span class="' + newsNotificationClasses.count + '">5</span>' +
            '</div>' +
            '<div class="' + newsNotificationClasses.menuWrapper + '">' +
            '<div class="' + newsNotificationClasses.listTitle + '">HABERLER</div>' +
            '<div class="' + newsNotificationClasses.closeButton + '">X</div>' +
            '<div class="' + newsNotificationClasses.listContainer + '"></div>' +
            '</div>';

        Insider.dom(partnerAppendingElementSelector).prepend(outerHTML); /* OPT-77273 */
    };

    self.buildInnerHTML = function () {
        var innerHTML = '';

        newsItems.forEach(function (item) {
            innerHTML +=
                '<div class="' + newsNotificationClasses.listItem + '">' +
                '<a href="' + item.redirectLink + '">' +
                '<img src="' + item.image + '">' +
                '<div class="' + newsNotificationClasses.text + '">' +
                '<div>' + item.text + '</div>' +
                '</div>' +
                '</a>' +
                '</div>';
        });

        Insider.dom(newsNotificationSelectors.listContainer).append(innerHTML);
    };

    self.buildCSS = function () {
        var newsNotificationStyle =
            '<style class"' + newsNotificationClasses.style + '">' +
            newsNotificationSelectors.menuWrapper + ' {' +
            '   transform: rotate(90deg);' +
            '   -moz-box-shadow: 0px -1px 18px 0px rgba(50, 50, 50, 0.5);' +
            '   box-shadow: 0px -1px 18px 0px rgb(50 50 50 / 50%);' +
            '   width: 300px;' +
            '   height: 320px;' +
            '   position: absolute;' +
            '   z-index: 99999999999999999999;' +
            '   left: -360px;' +
            '   transition: 1s all;' +
            '   bottom: 20px;' +
            '   opacity: 0;' +
            '   visibility: hidden;' + /* OPT-78535 */
            '   background-color: white;' +
            '}' +
            newsNotificationSelectors.wrapperShow + ' {' +
            '   visibility: visible;' + /* OPT-78535 */
            '   transform: rotate(0deg);' +
            '   opacity: 1;' +
            '   left: 70px;' +
            '   cursor: pointer;' +
            '   bottom: ' + ((!isDesktop && isProductPage) ? '145px;' : '1%;') +
            '}' +
            newsNotificationSelectors.count + ' {' +
            (isTopPositionedVariation ? 'display: none;' : '') + /* OPT-77273 */
            '   background-color: #f60;' +
            '   color: #fff;' +
            '   position: absolute;' +
            (variationId !== 'c219' ? 'right: 0;' : 'right: 6px;') + /* OPT-77273 */
            '   border-radius: 50%;' +
            '   top: 0px;' +
            '   font-size: 12px;' +
            '   font-weight: bold;' +
            '   width: 15px;' +
            '   height: 15px;' +
            '   text-align: center;' +
            '   line-height: 15px;' +
            '}' +
            newsNotificationSelectors.listContainer + ' {' +
            '   height: 275px;' +
            '   padding: 3px;' +
            '   overflow-y: scroll;' +
            '   background-color: white;' +
            '}' +
            newsNotificationSelectors.listTitle + ' {' +
            '   padding: 10px;' +
            '   text-align: left;' +
            '   color: #395482;' +
            '   font-weight: 700;' +
            '}' +
            newsNotificationSelectors.closeButton + ' {' +
            '   color: #395482;' +
            '   font-weight: 700;' +
            '   position: absolute;' +
            '   top: 8px;' +
            '   right: 8px;' +
            '   cursor: pointer;' +
            '}' +
            newsNotificationSelectors.listItem + ' {' +
            '   width: 100%;' +
            '   height: 60px;' +
            '   padding: 5px;' +
            '   margin: 5px 1px;' +
            '}' +
            newsNotificationSelectors.listItem + ' img {' +
            '   float: left;' +
            '   height: 50px;' +
            '}' +
            newsNotificationSelectors.text + ' {' +
            '   float: left;' +
            '   width: 210px;' +
            '   height: 100%;' +
            '   margin-left: 7px;' +
            '   font-weight: 500;' +
            '   font-size: 14px;' +
            '   position: relative;' +
            '}' +
            newsNotificationSelectors.text + ' div {' +
            '   position: absolute;' +
            '   transform: translate(-50%, -50%);' +
            '   top: 50%;' +
            '   left: 50%;' +
            '   width: 90%;' +
            '   text-align: left;' +
            '}' +
            /* OPT-77273 START */
            newsNotificationSelectors.icon + ' {' +
            (!isTopPositionedVariation ? '   position: fixed;' +
                '   bottom: ' + ((!isDesktop && isProductPage) ? '145px;' : '1%;') +
                '   left: 1%;' +
                '   cursor: pointer;' : topPositioningVariationSpecificCSSValues[newsNotificationClasses.icon]) +
            '}' +
            (isTopPositionedVariation ? newsNotificationSelectors.icon + ' img {' +
                topPositioningVariationSpecificCSSValues[newsNotificationClasses.icon + '-img'] +
                '}' : '') +
            /* OPT-77273 END */
            newsNotificationSelectors.listContainer + '::-webkit-scrollbar {' +
            '   width: 6px;' +
            '}' +
            newsNotificationSelectors.listContainer + '::-webkit-scrollbar-track {' +
            '   background: #e4e4e400;' +
            '   box-shadow: inset 0 0 5px grey;' +
            '}' +
            newsNotificationSelectors.listContainer + '::-webkit-scrollbar-thumb {' +
            '   background: #395482;' +
            '}' +
            newsNotificationSelectors.listContainer + '::-webkit-scrollbar-thumb:hover {' +
            '   background: #555;' +
            '}' +
            '@media only screen and (max-width: 450px) {' +
            newsNotificationSelectors.text + ' {' +
            '   width: 165px;' +
            '   font-size: 12px;' +
            '}' +
            newsNotificationSelectors.menuWrapper + ' {' +
            '   width: 245px;' +
            '} }' +
            (!isTopPositionedVariation ? bottomPositionedCSSValue : topPositioningVariationSpecificCSSValues['media-query']) + /* OPT-77273 */
            '</style>';

        Insider.dom('head').append(newsNotificationStyle);
    };

    self.setClickEvents = function () {
        Insider.eventManager.once('click.news:icon:' + variationId, newsNotificationSelectors.icon, function () {
            Insider.dom(newsNotificationSelectors.wrapperShow).exists() ?
                Insider.dom(newsNotificationSelectors.menuWrapper).removeClass(newsNotificationClasses.wrapperShow) :
                Insider.dom(newsNotificationSelectors.menuWrapper).addClass(newsNotificationClasses.wrapperShow);
        });

        newsItems.forEach(function (item, index) {
            Insider.eventManager.once('click.news:texts:' + index + ':' + variationId, /* OPT-68575 */
                newsNotificationSelectors.listItem + ':eq(' + index + ')',
                function () {
                    Insider.fns.isFunction(Insider.__external.sendCustomGoal) &&
                        Insider.__external.sendCustomGoal(builderId, item.goalId, true);
                });
        });

        Insider.eventManager.once('click.close:button:' + variationId, newsNotificationSelectors.closeButton,
            function () {
                Insider.fns.isFunction(Insider.__external.sendCustomGoal) &&
                    Insider.__external.sendCustomGoal(builderId, 16, true);

                Insider.dom(newsNotificationSelectors.menuWrapper).removeClass(newsNotificationClasses.wrapperShow);
            });

    };

    self.init();
})({});

false;
/* OPT-67656 End */