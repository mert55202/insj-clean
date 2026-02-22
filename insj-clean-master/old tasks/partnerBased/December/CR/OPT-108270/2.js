/* OPT-108270 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var language = Insider.systemRules.call('getLang');
    var builderId = {
        en_US: isMobile ? 3168 : 3165,
        fr_FR: isMobile ? 3169 : 3166,
        ar_AR: isMobile ? 3170 : 3167
    }[language];
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var storageName = 'ins-countdown-timer-108270';
    var config = {
        en_US: {
            text1: 'If you finalize your purchase within',
            spanText: '30 minutes,',
            text2: 'you will have 25% discount on orders over 1000 MAD',
            headerText: 'This is a unique offer',
            buttonText: 'Get 25% Discount',
            closeText: 'Close'
        },
        fr_FR: {
            text1: 'Si vous finalisez votre achat dans les',
            spanText: '30 minutes,',
            text2: 'vous aurez 25% de réduction sur les commandes supérieures a 1000 MAD',
            headerText: 'C\'est une offre unique',
            buttonText: 'Obtenez 25% de réduction',
            closeText: 'Fermer'
        },
        ar_AR: {
            text1: 'إذا أنهيت عملية الشراء في غضون',
            spanText: '30 دقيقة',
            text2: 'فستحصل على تخفيض 25% على الطلبات التي تزيد عن 1000 درهم,',
            headerText: 'هذا عرض فريد',
            buttonText: 'احصل على تخفيض %25',
            closeText: 'إغلق'
        }
    }[language];

    var classes = {
        style: 'ins-custom-style-' + variationId,
        couponCountdown: 'ins-custom-coupon-countdown-' + variationId,
        closeButton: 'ins-custom-close-button-' + variationId,
        couponContent: 'ins-custom-coupon-content-' + variationId,
        couponHeader: 'ins-custom-coupon-header-' + variationId,
        couponText: 'ins-custom-coupon-text-' + variationId,
        couponCode: 'ins-custom-coupon-code-' + variationId,
        copyButton: 'ins-custom-copy-button-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        self.reset();
        self.setStorage();
        self.setCss();
        self.buildHtml();
        self.setCountDownInterval();
        self.setEvents();
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.couponContent).remove();
    };

    self.setStorage = function () {
        if (!Insider.storage.localStorage.get(storageName)) {
            Insider.storage.localStorage.set({
                name: storageName,
                value: Insider.dateHelper.addMinutes(2).getTime()
            });
        }
    };

    self.setCss = function () {
        var popupStyle =
        selectors.couponContent + ' {' +
            'position: fixed;' +
            'width: 302px;' +
            'height: auto;' +
            'top: 40%;' +
            'left: ' + (isMobile ? '12%;' : '47%;') +
            'background: white;' +
            'z-index: 99;' +
            'border: 2px solid #0047ba;' +
            'display: flex;' +
            'border-radius: 5px;' +
            'flex-direction: column;' +
            'align-items: center;' +
            'padding: 0px 8px;' +
        '}' +
        selectors.couponContent + ' div {' +
            'margin: 5px 0;' +
        '}' +
        selectors.couponCountdown + ' {' +
            'color: #0047ba;' +
            'font-size: 36px;' +
            'font-weight: bold;' +
        '}' +
        selectors.couponHeader + ' {' +
            'color: #da1f1f;' +
            'font-weight: 600;' +
        '}' +
        selectors.couponText + ' {' +
            'text-align: center;' +
            'margin: 0;' +
            'font-size: 14px;' +
            'font-weight: 600;' +
        '}' +
        selectors.couponText + ' span {' +
            'color: #da1f1f;' +
        '}' +
        selectors.couponCode + ' {' +
            'font-size: 20px;' +
            'font-weight: bold;' +
            'border: 2px dashed #0047ba;' +
            'width: 210px;' +
            'text-align: center;' +
            'padding: 5px 0px;' +
            'margin-top: 15px !important;' +
        '}' +
        selectors.copyButton + ' {' +
            'background-color: #0047ba;' +
            'color: white;' +
            'width: auto;' +
            'text-align: center;' +
            'font-weight: 600;' +
            'font-size: 14px;' +
            'cursor: grabbing;' +
            'padding: 5px 10px;' +
        '}' +
        selectors.closeButton + ' {' +
            'align-self: end;' +
            (language === 'ar_AR' ? 'margin-left: ' : 'margin-right: ') + '46px !important;' +
            'margin-top: 13px !important;' +
            'background: #a9a9a966;' +
            'cursor: grabbing;' +
            'font-weight: bold;' +
            'font-size: 12px;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(popupStyle).appendTo('head');
    };

    self.buildHtml = function () {
        var couponCode = Insider.dom('.ins-preview-wrapper-' + variationId + ' .ins-copy-to-clipboard').text();
        var couponHtml =
        '<div class="' + classes.couponContent + '">' +
            '<div class="' + classes.couponCountdown + '"></div>' +
            '<p class ="' + classes.couponText + '">' + config.text1 +
                ' <span>' + config.spanText + '</span> ' + config.text2 +
            '</p>' +
            '<div class="' + classes.couponCode + '">' + couponCode + '</div>' +
            '<div class="' + classes.couponHeader + '">' + config.headerText + '</div>' +
            '<div class="' + classes.copyButton + '">' + config.buttonText + '</div>' +
            '<div class="' + classes.closeButton + '">' + config.closeText + ' X</div>' +
        '</div>';

        Insider.dom('body').append(couponHtml);
    };

    self.setCountDownInterval = function () {
        var countdown = Insider.storage.localStorage.get(storageName) || Insider.dateHelper.addMinutes(30).getTime();

        var countdownInterval = setInterval(function () {
            var now = Insider.dateHelper.getTime();
            var distance = countdown - now;
            var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            var seconds = Math.floor((distance % (1000 * 60)) / 1000);

            if (minutes < 10) {
                minutes = '0' + minutes;
            }

            if (seconds < 10) {
                seconds = '0' + seconds;
            }

            Insider.dom(selectors.couponCountdown).text(minutes + ':' + seconds);

            if (distance <= 0) {
                Insider.storage.localStorage.set({
                    name: 'ins-countdown-ended-108270',
                    value: true
                });

                clearInterval(countdownInterval);

                self.reset();
            }
        });
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.close:button:' + variationId, selectors.closeButton, function () {
            Insider.campaign.info.storeCloseLog(variationId);

            self.reset();
        });

        Insider.eventManager.once('click.copy:button:' + variationId, selectors.copyButton, function () {
            Insider.campaign.info.storeJoinLog(variationId);

            Insider.fns.copyToClipboard(selectors.couponCode);
        });
    };

    Insider.fns.onElementLoaded('.ins-preview-wrapper-' + variationId, function () {
        setTimeout(self.init, 500);
    }).listen();
})({});

!Insider.storage.localStorage.get('ins-countdown-ended-108270') &&
    !Insider.systemRules.call('isOnCartPage') && !Insider.systemRules.call('isOnAfterPaymentPage');
/* OPT-108270 END */