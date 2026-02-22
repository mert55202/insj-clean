// Helpers - start
function isUrlEmpty(redirectLink) {
    return [undefined, '', 'javascript:void(0)', 'javascript:void(0);'].indexOf(redirectLink) > -1;
}
function getFormTranslation() {
    var isOnApi = camp.id !== 0;
    var defaultConfig = {
        language: 'en_US',
        translation: {
            /* OPT-119129 START */
            form1: { day: 'dzień', hour: 'godzin', minute: 'minut', second: 'sekund' },
            form2: { day: 'dzień', hour: 'godzin', minute: 'minut', second: 'sekund' }
            /* OPT-119129 END */
        }
    };
    var language = isOnApi
        ? Insider.campaign.get(camp.id).lang[0]
        : ((window.ActionBuilder && ActionBuilder.settings.campaignLang) || '').split(',')[0];

    if (Insider.fns.isUndefined(getFormTranslation.language)) {
        getFormTranslation.language = Insider.systemRules.call('getLang');
    }

    if (typeof Insider.utils.pluralForm[language] === 'undefined') {
        language = getFormTranslation.language;
    }

    return {
        language: language || defaultConfig.language,
        translation: defaultConfig.translation, /* OPT-119129 */
    };
}
function manageRedirect(config) {
    if (camp.id !== 0 && !isUrlEmpty(config.redirectLink)) {
        $wrapper = Insider.dom(config.wrapper);
        var namespace = '.insWrapperRedirect';
        var elementLinkClass = 'ins-element-link';

        $wrapper.css('cursor', 'pointer').addClass(elementLinkClass);

        Insider.eventManager.off(namespace, $wrapper).on('click' + namespace, $wrapper, function (event) {
            var $element = Insider.dom(event.target);
            var isNewTab = typeof config.newTab === 'string' ? config.newTab !== 'false' : config.newTab;

            if ($element.attr('class').match(/ins-own-link-available|ins-close-button/) === null) {
                var $clickJoinElement = Insider.dom(config.logClass);

                if ($clickJoinElement.exists()) {
                    $clickJoinElement.click();
                }

                if (isNewTab) {
                    window.open(config.redirectLink, '_blank');
                } else {
                    window.location.href = config.redirectLink;
                }

                return true;
            }
        });
    }
}
function initCouponCode() {
    var self = {};

    var mainWrapper = Insider.dom('.ins-preview-wrapper-' + camp.id);
    var elements = {
        insCouponButton: '.ins-coupon-button',
        clipboardButton: mainWrapper.find('.ins-element-copy-to-clipboard-button'),
        copyButton: mainWrapper.find('.ins-coupon-button'),
        insCopyToClipboard: '.ins-copy-to-clipboard',
        insCopyToClipboardButton: '.ins-element-copy-to-clipboard-button',
        helloBarWrapper: '.ins-hello-bar-inner',
        responsiveBanner: '#ins-responsive-banner',
        inputError: '.ins-input-error-text',
        checkboxError: '.ins-validation-error',
        submitButton: 'a[id^="link-button-"]',
    };
    var coupon = 'sp-info-c-' + camp.id;
    var isOnActionBuilder = camp.id === 0;

    self.construct = function () {
        setCouponStatus(); // helper

        if (isOnActionBuilder) {
            return false;
        }

        self.triggerCoupon();
        self.triggerClipBoard();
        self.setEvents();
    };

    self.triggerCoupon = function () {
        if (!self.isCouponExist()) {
            self.getCoupon();
        } else {
            self.useCoupon();
        }
    };

    self.triggerClipBoard = function () {
        if (typeof InsClipboard === 'undefined') {
            Insider.request.script({
                src: Insider.__external.EITRI_URL + 'clipboard.min.js',
                success: self.setCopyButton,
            });
        } else {
            self.setCopyButton();
        }
    };

    self.setEvents = function () {
        var clickEvent = 'click.insSideMenuCoupon';

        Insider.eventManager.on(clickEvent, elements.clipboardButton, function () {
            var $this = Insider.dom(this);
            var backgroundColor = $this.parent().data('after-click-color') || '#515252';
            var $couponButton = Insider.dom(elements.helloBarContainer).exists()
                ? Insider.dom(elements.helloBarContainer).find(elements.insCouponButton)
                : $this.closest(elements.insCouponButton);
            var afterClickText = $this.parent().attr('data-after-click-text') || '#{{After Click Text}}';

            $this.text(afterClickText);

            $couponButton
                .attr('style', $couponButton.attr('style') + '; background-color: ' + backgroundColor + ' !important;');
        });
    };

    /**
     * @returns {boolean}
     */
    self.isCouponExist = function () {
        return Insider.storage.get(coupon, 'localStorage', true) !== null;
    };

    self.useCoupon = function () {
        var couponCode = self.isCouponExist() ? Insider.storage.get(coupon, 'localStorage', true) : '';

        if (couponCode) {
            var couponContent = Insider.dom(elements.insCopyToClipboard, mainWrapper);

            elements.clipboardButton.attr('data-clipboard-text', couponCode);
            couponContent.html(couponContent.html().replace('@COUPONCODE', couponCode));
        }
    };

    self.getCoupon = function () {
        if (!Insider.__external['insGetCoupon' + camp.id]) {
            Insider.__external['insGetCoupon' + camp.id] = true;

            if (!mainWrapper.find(elements.responsiveBanner).exists()) {
                Insider.eventManager.dispatch('getCoupon' + camp.id, self.useCoupon);
            } else {
                Insider.eventManager
                    .off('click.insGetCoupon', elements.submitButton)
                    .on('click.insGetCoupon', elements.submitButton, () => {
                        if (!mainWrapper.find(elements.inputError).exists()
                            && !mainWrapper.find(elements.checkboxError).exists()
                            && mainWrapper.find(elements.insCopyToClipboard).exists()) {
                            Insider.eventManager.dispatch('getCoupon' + camp.id, self.useCoupon);
                        }
                    });
            }
        }
    };

    self.setCopyButton = function () {
        Insider.eventManager.dispatch('setCopyButton' + camp.id, elements.insCopyToClipboardButton);
    };

    self.construct();
}
function setCouponStatus(status) {
    var $couponButton = Insider.dom('.ins-element-copy-to-clipboard-button');
    var hasCoupon = status
        || '#{{Show Coupon Code}}' === 'block'
        || '#{{Coupon Code}}' === 'block'
        || '#{{Coupon}}' === 'true'
        || '#{{Coupon}}' === 'block'
        || $couponButton.closest('.ins-add-element-area').exists();

    $couponButton.attr('data-coupon-status', hasCoupon);
}
function getInfoScripts (scripts) {
    var scriptVersions = {
        'ins-countdown.js': '?v=1.0.3',
        'ins-animation.js': '?v=1.0.1',
        'ins-in-story.js': '?v=1.1.8',
    };
    var _doneCallback;
    var scriptCount = 0;
    var domain = 'https://assets.api.useinsider.com/js/third-party/';

    scripts.forEach(function (script) {
        switch (script) {
            case 'insCountdown.min.js':
                script = 'ins-countdown.js';
                domain = Insider.__external.EITRI_URL;

                break;
            case 'insAnimation.min.js':
                script = 'ins-animation.js';
                domain = Insider.__external.EITRI_URL;

                break;
            case 'inStory.min.js':
            case 'webStory.min.js':
                script = 'ins-in-story.js';
                domain = Insider.__external.EITRI_URL;

                break;
        }

        Insider.request.script({
            src: domain + script + scriptVersions[script],
            success: function () {
                scriptCount++;

                if (scriptCount === scripts.length) {
                    _doneCallback && _doneCallback();
                }
            },
        });
    });

    return {
        done: function (callback) {
            _doneCallback = callback;
        },
    };
}
// Helpers - end
var wrapperElement = Insider.dom('.ins-preview-wrapper-' + camp.id);
var elementLibrary = {
    image: '.ins-sticker-element',
    text: '.adaptive-title',
    countdown: '.ins-countdown-element-content',
    button: '.ins-adaptive-button-wrapper',
    couponCode: '.ins-coupon-content'
};

if (wrapperElement.find('.ins-element-countdown').css('display') !== 'none') {
    getInfoScripts(['insCountdown.min.js', 'insAnimation.min.js']).done(templateInit);
} else {
    wrapperElement.show();
}

var formTranslation = getFormTranslation();
var campLang = formTranslation.language;
var dateTrans = formTranslation.translation;

function getNumberTranslation (type, number) {
    return Insider.utils.pluralForm.getFormText(
        campLang,
        number,
        [
            dateTrans.form1[type],
            (dateTrans.form2 || [])[type],
            (dateTrans.form3 || [])[type],
            (dateTrans.form4 || [])[type],
        ]
    );
}

function setCss () {
    var config = {
        left: { float: 'left', left: 0, right: 'unset' },
        right: { float: 'right', right: 0, left: 'unset' }
    };

    Insider.dom('.ins-preview-wrapper-' + camp.id + ' div[id^="wrap-close-button"]')
        .css(config['#{{Close Button Position}}'] || config.right);
}

setCss();

manageRedirect({
    wrapper: '.ins-notification-content-' + camp.id,
    redirectLink: '#{{Top Bar Link}}',
    newTab: #{{Open In New Tab}},
});

function templateInit () {
    var contentWrapper = Insider.dom('.ins-content-wrapper-' + camp.id);

    var countdownElement = contentWrapper.find('.ins-element-countdown').find('.ins-element-content');
    var couponElement = contentWrapper.find('.ins-coupon-content');

    if (couponElement.exists()) {
        initCouponCode();
    }

    if ('#{{Countdown}}' === 'none' || !countdownElement.exists()) {
        wrapperElement.show();
        countdownElement.remove();
        return;
    }

    var days = Insider.dom('.ins-days', countdownElement);
    var hours = Insider.dom('.ins-hours', countdownElement);
    var minutes = Insider.dom('.ins-min',countdownElement);
    var seconds = Insider.dom('.ins-sec', countdownElement);

    var $dayFigureOne = Insider.dom('.ins-figure', days).eq(0);
    var $dayFigureTwo = Insider.dom('.ins-figure', days).eq(1);
    var $hourFigureOne = Insider.dom('.ins-figure', hours).eq(0);
    var $hourFigureTwo = Insider.dom('.ins-figure', hours).eq(1);
    var $minuteFigureOne  = Insider.dom('.ins-figure', minutes).eq(0);
    var $minuteFigureTwo = Insider.dom('.ins-figure', minutes).eq(1);
    var $secondFigureOne = Insider.dom('.ins-figure', seconds).eq(0);
    var $secondFigureTwo  = Insider.dom('.ins-figure', seconds).eq(1);

    var animateFigure = function ($figure, value) {
        var $topPart = $figure.find('.top');
        var $bottomPart = $figure.find('.bottom');
        var $backTopPart = $figure.find('.top-back');
        var $backBottomPart = $figure.find('.bottom-back');

        // Before we begin, change the back value
        $backTopPart.find('span').html(value);

        // Also change the back bottom value
        $backBottomPart.find('span').html(value);

        if ('#{{Design}}' !== 'ins-countdown-default') {
            $topPart.html(value);
            $bottomPart.html(value);

            return;
        }

        // Then animate
        window.InsAnimation.Animate.to($topPart, 0.8, {
            rotationX: '-180deg',
            transformPerspective: 300,
            ease: window.InsAnimation.Quart.easeOut,
            onComplete: function () {
                $topPart.html(value);
                $bottomPart.html(value);
                window.InsAnimation.Animate.set($topPart, {rotationX: 0});
            }
        });

        window.InsAnimation.Animate.to($backTopPart, 0.8, {
            rotationX: 0,
            transformPerspective: 300,
            ease: window.InsAnimation.Quart.easeOut,
            clearProps: 'all'
        });
    };

    var checkTime = function (value, $figureOne, $figureTwo) {
        var newFirstDigit = value.toString().charAt(0);
        var newSecondDigit = value.toString().charAt(1);
        var $figureOneDigit = $figureOne.find('.top').html();
        var $figureTwoDigit = $figureTwo.find('.top').html();

        if (value >= 10) {
            // Animate only if the figure has changed
            if ($figureOneDigit !== newFirstDigit) {
                animateFigure($figureOne, newFirstDigit);
            }

            if ($figureTwoDigit !== newSecondDigit) {
                animateFigure($figureTwo, newSecondDigit);
            }
        } else {
            // If we are under 10, replace first figure with 0
            if ($figureOneDigit !== '0') {
                animateFigure($figureOne, 0);
            }

            if ($figureTwoDigit !== newFirstDigit) {
                animateFigure($figureTwo, newFirstDigit);
            }
        }
    };

    new insCountdown(
        {
            campID: camp.id,
            type: countdownElement.attr('data-countdown-type'),
            timerEndHour  : countdownElement.attr('data-countdown-hour'),
            timerEndMinute: countdownElement.attr('data-countdown-minute'),
            recurringStartHour : countdownElement.attr('data-countdown-recurring-start-hour'),
            recurringEndHour : countdownElement.attr('data-countdown-recurring-end-hour'),
            endDate  : countdownElement.attr('data-countdown-end-date'),
            endHour : countdownElement.attr('data-countdown-end-hour'),
            closeOnClick : countdownElement.attr('data-countdown-close') || 'off',
            countdownSecond : countdownElement.attr('data-countdown-second') || 'off',
            countdownHideDays : countdownElement.attr('data-countdown-hide-days') || 'off',
            elements: {
                days  : days,
                hours  : hours,
                minutes: minutes,
                seconds: seconds
            }
        },
        function(values){
            Insider.dom('.count-title', days).html(getNumberTranslation('day', values.days) || 'Days');
            Insider.dom('.count-title', hours).html(getNumberTranslation('hour', values.hours) || 'Hours');
            Insider.dom('.count-title', minutes).html(getNumberTranslation('minute', values.minutes) || 'Minutes');
            Insider.dom('.count-title', seconds).html(getNumberTranslation('second', values.seconds) || 'Seconds');
            // Days
            checkTime(values.days, $dayFigureOne, $dayFigureTwo);
            // Hours
            checkTime(values.hours, $hourFigureOne, $hourFigureTwo);
            // Minutes
            checkTime(values.minutes, $minuteFigureOne, $minuteFigureTwo);
            // Seconds
            checkTime(values.seconds, $secondFigureOne, $secondFigureTwo);

            wrapperElement.show();
        }
    );

    initCouponCode();

    if (camp.id !== 0) {
        Insider.dom(elementLibrary.image + ', ' + elementLibrary.couponCode + ', ' + elementLibrary.countdown + ', ' +
            elementLibrary.button + ', ' + elementLibrary.text)
            .css('cursor', 'default');
    }
}

Insider.eventManager.on('framelessInited' + camp.id, function () {
    if (typeof insCountdown !== 'undefined') {
        templateInit();
    }
});