/* OPT-98732 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var siteLanguage = Insider.systemRules.call('getLang');
    var targetSelector = '.xs-payment-method';

    var builderId = {
        en_US: isMobile ? 36 : 29,
        ru_RU: isMobile ? 38 : 31
    }[siteLanguage];

    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var classes = {
        wrapper: 'ins-payment-message-wrapper-' + variationId,
        content: 'ins-message-content-' + variationId,
        mailLink: 'ins-mail-link-' + variationId,
        closeButton: 'ins-close-button-' + variationId,
        phoneNumber: 'ins-phone-number-' + variationId,
        style: 'ins-custom-style-' + variationId,
        join: 'sp-custom-' + variationId + '-1'
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    var htmlContent = {
        en_US: 'Credit or debit cards issued in Russia are not accepted. Please contact our call center at <span class="' + classes.phoneNumber + '">+7 495 1390329</span> or send an email to <a href="mailto:FlyArna.Russia@connect-pro.ru" class="' + classes.mailLink + ' ' + classes.join + '">FlyArna.Russia@connect-pro.ru</a> to assist with your booking.',
        ru_RU: 'Пассажирам, желающим сделать бронирование с помощью кредитной или дебетовой карты, выпущенной в России, необходимо связаться с нашим колл-центром по телефону <span class="' + classes.phoneNumber + '">+7 495 1390329</span> или отправить электронное письмо по адресу <a href="mailto:FlyArna.Russia@connect-pro.ru" class="' + classes.mailLink + ' ' + classes.join + '">FlyArna.Russia@connect-pro.ru</a>, чтобы получить помощь по бронированию. Использование банковских карт, выпущенных в России, на нашем сайте недоступно.'
    }[siteLanguage];

    self.init = function () {
        self.reset();
        self.buildHTML();
        self.setCSS();
        self.setEvents();
    };

    self.reset = function () {
        Insider.dom(selectors.wrapper + ', ' + selectors.style).remove();
    };

    self.buildHTML = function () {
        var htmlText =
        '<div class="' + classes.wrapper + '">' +
            '<div class="' + classes.closeButton + '">x</div>' +
            '<p class="' + classes.content + '">' + htmlContent + '</p>' +
        '</div>';

        Insider.dom(targetSelector).prepend(htmlText);
    };

    self.setCSS = function () {
        var styleText =
        selectors.wrapper + ' {' +
            'margin-top: 20px;' +
            'background-color: #EFDAA3;' +
            'position: relative;' +
            'overflow: auto;' +
        '}' +
        selectors.content + ' {' +
            'margin: ' + (isMobile ? '40px 20px;' : '30px;') +
        '}' +
        selectors.phoneNumber + ' {' +
            'white-space: nowrap;' +
        '}' +
        selectors.mailLink + ' {' +
            'color: #42bcf5 !important;' +
        '}' +
        selectors.closeButton + ' {' +
            'position: absolute;' +
            'right: 20px;' +
            'top: 5px;' +
            'font-weight: 600;' +
            'font-size: 1.5em;' +
            'cursor: pointer;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.setEvents = function () {
        var eventToListen = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once(eventToListen + '.close:button:click' + variationId, selectors.closeButton,
            function () {
                Insider.dom(selectors.wrapper).remove();
            });
    };

    self.init();
})({});

true;
/* OPT-98732 END */