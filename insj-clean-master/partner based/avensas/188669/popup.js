// Helpers - start
/**
 * @param {boolean} [clear]
 * @returns {void}
 */
function adjustHeightForAutoFit(clear = false) {
    const previewWrapper = '.ins-preview-wrapper-' + camp.id;
    const scrollableClass = 'ins-scrollable';
    const types = {
        mobile: '#{{mobileHeight.value}}',
        tablet: '#{{tabletHeight.value}}',
        web: '#{{webHeight.value}}',
    };
    const isMobileApp = Insider.dom('[data-template-settings]').exists();

    /**
     * @returns {boolean}
     */
    const isHeightAutoFit = () => {
        if (Insider.browser.isMobile()) {
            return types.mobile === 'auto';
        }

        if (Insider.browser.isTablet()) {
            return types.tablet === 'auto';
        }

        return types.web === 'auto';
    };

    if (!isHeightAutoFit()) {
        return;
    }

    const container = Insider.dom(previewWrapper).getNode(0);

    if (clear) {
        container.classList.remove(scrollableClass);
    }

    if (!clear && isMobileApp) {
        setTimeout(() => {
            if (container.scrollHeight > container.clientHeight) {
                container.classList.add(scrollableClass);
            }
        }, 500);

        return;
    }

    if (container.scrollHeight > container.clientHeight) {
        container.classList.add(scrollableClass);
    }}/**
 * @param {string} redirectLink
 * @returns {boolean}
 */

function isUrlEmpty(redirectLink) {
    return [undefined, '', 'javascript:void(0)', 'javascript:void(0);'].indexOf(redirectLink) > -1;}/**
 * @description Gets form translation for the countdown templates
 * @returns {Object}
 */

function getFormTranslation() {
    var isOnApi = camp.id !== 0;
    var defaultConfig = {
        language: 'en_US',
        translation: {
            form1: { day: 'Day', hour: 'Hour', minute: 'Minute', second: 'Second' },
            form2: { day: 'Days', hour: 'Hours', minute: 'Minutes', second: 'Seconds' }
        }
    };
    var language = isOnApi
        ? Insider.campaign.get(camp.id).lang[0]
        : ((window.ActionBuilder && ActionBuilder.settings.campaignLang) || '').split(',')[0];

    if (Insider.fns.isUndefined(getFormTranslation.language)) {
        getFormTranslation.language = Insider.systemRules.call('getLang');
    }

    if (typeof Insider.utils.pluralForm.translations[language] === 'undefined') {
        language = getFormTranslation.language;
    }

    return {
        language: language || defaultConfig.language,
        translation: Insider.utils.pluralForm.translations[language] || defaultConfig.translation,
    };}/**
 * @description main function to init coupon code Templates
 */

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
        slideContainer: '.ins-slider-container',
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

            if (Insider.dom(elements.slideContainer).exists()) {
                $couponButton = $this;
            }

            /* OPT-188669 START */
            const copiedButtonImage = 'https://image.useinsider.com/avansas/defaultImageLibrary/image-20231201-142035%20%281%29-1701503825.png';

            $couponButton.find('img').attr('src', copiedButtonImage);

            Insider.utils.opt.sendCustomGoal(Insider.campaign.getBuilderIdByVariationId(camp.id), 11, true);
            /* OPT-188669 END */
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
                const submitButtonSelector = `.ins-preview-wrapper-${camp.id} ${elements.submitButton}`

                Insider.eventManager
                    .off('click.insGetCoupon', submitButtonSelector)
                    .on('click.insGetCoupon', submitButtonSelector, () => {
                        mainWrapper = Insider.dom(`.ins-preview-wrapper-${camp.id}`);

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

    self.construct();}/**
 * @param {boolean|undefined} status
 * @returns {void}
 */
function setCouponStatus(status) {
    var $couponButton = Insider.dom('.ins-element-copy-to-clipboard-button');
    var hasCoupon = status
        || '#{{Show Coupon Code}}' === 'block'
        || '#{{Coupon Code}}' === 'block'
        || '#{{Coupon}}' === 'true'
        || '#{{Coupon}}' === 'block'
        || $couponButton.closest('.ins-add-element-area').exists();

    $couponButton.attr('data-coupon-status', hasCoupon);}/**
 * @returns {boolean}
 */

function isArabic() {
    const rightToLeftLanguages = [
        'ar_AR', // Arabic
        'ar_AE', // Arabic (United Arab Emirates)
        'ar_DZ', // Arabic (Algeria)
        'ar_EG', // Arabic (Egypt)
        'ar_IQ', // Arabic (Iraq)
        'ar_JO', // Arabic (Jordan)
        'ar_KW', // Arabic (Kuwait)
        'ar_LB', // Arabic (Lebanon)
        'ar_LY', // Arabic (Libya)
        'ar_MA', // Arabic (Morocco)
        'ar_OM', // Arabic (Oman)
        'ar_QA', // Arabic (Qatar)
        'ar_SA', // Arabic (Saudi Arabia)
        'ar_SD', // Arabic (Sudan)
        'ar_SY', // Arabic (Syria)
        'ar_TN', // Arabic (Tunisia)
        'ar_YE', // Arabic (Yemen)
        'fa_IR', // Persian (Iran)
        'fa_AF', // Persian (Afghanistan - Dari)
        'ur_PK', // Urdu (Pakistan)
        'ur_IN', // Urdu (India)
        'he_IL', // Hebrew (Israel)
        'yi', // Yiddish
        'ps_AF', // Pashto (Afghanistan)
        'ku_TR', // Kurdish (Turkey)
        'ku_IR', // Kurdish (Iran)
        'ug_CN', // Uyghur (China)
        'sd_IN', // Sindhi (India)
        'sd_PK', // Sindhi (Pakistan)
        'ckb_IQ', // Central Kurdish (Iraq)
        'ckb_IR', // Central Kurdish (Iran)
    ];

    return rightToLeftLanguages.includes(Insider.systemRules.call('getLang'));}function applyCloseButtonSettings () {
    const isOnApi = camp.id !== 0;

    if (!isOnApi) {
        return;
    }

    const previewWrapper = `.ins-preview-wrapper-${camp.id}`;
    const ENUMS = {
        SELECTORS: {
            CLOSE_BUTTON_WRAPPER: `${previewWrapper} .ins-element-close-button`,
            CLOSE_BUTTON_CONTENT: `${previewWrapper} .ins-element-content`
        },
        CLASSES: {
            HIDE_ELEMENT: 'ins-display-none'
        },
        ATTRIBUTES: {
            CLOSE_BUTTON_DELAY_STATUS: 'close-button-delay-status',
            CLOSE_BUTTON_DELAY_VALUE: 'close-button-delay-value'
        }
    };
    const { SELECTORS, CLASSES, ATTRIBUTES } = ENUMS;
    const $closeButtonWrapper = Insider.dom(SELECTORS.CLOSE_BUTTON_WRAPPER);
    const $closeButton = $closeButtonWrapper.find(SELECTORS.CLOSE_BUTTON_CONTENT);
    const closeButtonDelayStatus = $closeButton.attr(ATTRIBUTES.CLOSE_BUTTON_DELAY_STATUS) === 'true';
    const closeButtonDelayValue = Number($closeButton.attr(ATTRIBUTES.CLOSE_BUTTON_DELAY_VALUE)) || 0;

    if (closeButtonDelayStatus) {
        $closeButtonWrapper.addClass(CLASSES.HIDE_ELEMENT);

        setTimeout(() => {
            $closeButtonWrapper.removeClass(CLASSES.HIDE_ELEMENT);
        }, closeButtonDelayValue * 1000);
    }}/**
 * @param {string} type
 * @param {int} number
 * @returns {string}
 */

function getNumberTranslation(type, number) {
    const $timeTextsWrapper = Insider.dom(`.ins-preview-wrapper-${camp.id} .insCountdownWrapper > .insCountdown`);
    const config = JSON.parse($timeTextsWrapper.attr('data-countdown-translation') || '{}');

    if (config.translation && config.rules) {
        return getTranslationFromConfig(type, number, config);
    }

    var formTranslation = getFormTranslation();
    var campLang = formTranslation.language;
    var dateTrans = formTranslation.translation;

    return Insider.utils.pluralForm.getFormText(
        campLang,
        number,
        [
            dateTrans.form1[type],
            (dateTrans.form2 || [])[type],
            (dateTrans.form3 || [])[type],
            (dateTrans.form4 || [])[type],
        ]
    );}/**
 * @param {string} type
 * @param {int} number
 * @param {string} config
 * @returns {string}
 */

function getTranslationFromConfig(type, number, config) {
    const { translation, rules } = config;
    const formIndex = rules?.map(fn => new Function('c', fn)(number)).indexOf(true) || 0;

    return translation[`form${(formIndex + 1)}`][type];}/**
 * @description used to redirect when clicked on the wrapper
 * @param {Object} config
 * @param {string} config.wrapper
 * @param {string} config.redirectLink
 * @param {string} [config.logClass]
 * @param {boolean} [config.newTab]
 */

function manageRedirect(config) {
    if (camp.id !== 0 && !isUrlEmpty(config.redirectLink)) {
        $wrapper = Insider.dom(`.ins-preview-wrapper-${camp.id} ${config.wrapper}`);
        var namespace = '.insWrapperRedirect';
        var elementLinkClass = 'ins-element-link';

        $wrapper.css('cursor', 'pointer').addClass(elementLinkClass);

        Insider.eventManager.off(namespace, $wrapper).on('click' + namespace, $wrapper, function (event) {
            var $element = Insider.dom(event.target);
            var isNewTab = typeof config.newTab === 'string' ? config.newTab !== 'false' : config.newTab;
            const tagName = ($element.getNode(0) || {}).tagName || '';
            const isSpanHasLink = tagName === 'SPAN' && $element.attr('data-href');
            const isSubLinkElement = isSpanHasLink && event.target === event.currentTarget;
            const hasSubLink = Insider.dom(event.currentTarget).find('[data-href]');
            const isClickedOnSubLink = isSpanHasLink && event.target !== event.currentTarget;
            const isValidElement = tagName !== 'A' && ($element.attr('class') || '')
                .match(/ins-own-link-available|ins-close-button/) === null;
            const $parent = $element.parent();
            const isCloseButton = $parent.attr('id') && $parent.attr('id').indexOf('close-button-') !== -1
                && $parent.closest('.ins-element-close-button').length > 0;

            if ((!isClickedOnSubLink || isSubLinkElement)
                && (isValidElement || hasSubLink?.nodes?.length > 0)
                && !isCloseButton) {
                var $clickJoinElement = Insider.dom(`.ins-preview-wrapper-${camp.id} ${config.logClass}`);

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
    }}/**
 * @description init countdown
 * @param {string} mainWrapper
 * @returns {void}
 */

function countdown(mainWrapper) {
    var enums = {
        countdownElement: '.ins-element-countdown',
        contentWrapper: '.ins-content-wrapper',
        elementContent: '.ins-element-content',
        couponContent: '.ins-coupon-content',
        days: '.ins-days',
        hours: '.ins-hours',
        minutes: '.ins-min',
        seconds: '.ins-sec',
        firstFigure: '.ins-figure:nth-child(1)',
        secondFigure: '.ins-figure:nth-child(2)',
        top: '.top',
        bottom: '.bottom',
        topBack: '.top-back',
        bottomBack: '.bottom-back',
        countTitle: '.count-title',
        appTemplateSettings: '[data-template-settings]',
        requestUrls: {
            countdown: Insider.__external.EITRI_URL + 'ins-countdown.js',
            animation: Insider.__external.EITRI_URL + 'ins-animation.js',
        },
    };
    var wrapperElement = Insider.dom(mainWrapper);

    if (!Insider.dom(enums.countdownElement).exists() && !Insider.dom(enums.appTemplateSettings).exists()) {
        wrapperElement.show();

        return;
    }

    Insider.request.script({
        src: enums.requestUrls.countdown,
        success: function () {
            Insider.request.script({ src: enums.requestUrls.animation, success: templateInit });
        }
    });

    /**
     * @returns {void}
     */
    var templateInit = function () {
        var contentWrapper = Insider.dom(enums.contentWrapper + '-' + camp.id);
        var countdownElement = contentWrapper.find(enums.countdownElement).find(enums.elementContent);
        var couponElement = contentWrapper.find(enums.couponContent);

        if (couponElement.exists()) {
            initCouponCode();
        }

        if (!countdownElement.exists()) {
            wrapperElement.show();

            countdownElement.remove();

            return;
        }

        var days = Insider.dom(enums.days, countdownElement);
        var hours = Insider.dom(enums.hours, countdownElement);
        var minutes = Insider.dom(enums.minutes, countdownElement);
        var seconds = Insider.dom(enums.seconds, countdownElement);

        var $dayFigureOne = days.find(enums.firstFigure);
        var $dayFigureTwo = days.find(enums.secondFigure);
        var $hourFigureOne = hours.find(enums.firstFigure);
        var $hourFigureTwo = hours.find(enums.secondFigure);
        var $minuteFigureOne = minutes.find(enums.firstFigure);
        var $minuteFigureTwo = minutes.find(enums.secondFigure);
        var $secondFigureOne = seconds.find(enums.firstFigure);
        var $secondFigureTwo = seconds.find(enums.secondFigure);

        /**
         * @param {number} value
         * @param {jQuery} $figureOne
         * @param {jQuery} $figureTwo
         * @returns {void}
         */
        var checkTime = function (value, $figureOne, $figureTwo) {
            var newFirstDigit = (value || 0).toString().charAt(0);
            var newSecondDigit = (value || 0).toString().charAt(1);
            var $figureOneDigit = $figureOne.find(`${enums.top}:visible`).eq(0).html();
            var $figureTwoDigit = $figureTwo.find(`${enums.top}:visible`).eq(0).html();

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

        /**
         * @param {jQuery} $figure
         * @param {number} value
         * @returns {void}
         */
        var animateFigure = function ($figure, value) {
            var $topPart = $figure.find(enums.top);
            var $bottomPart = $figure.find(enums.bottom);
            var $backTopPart = $figure.find(enums.topBack);
            var $backBottomPart = $figure.find(enums.bottomBack);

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

        if (Insider.__external['camp:countdown:no' + camp.id]) {
            clearInterval(Insider.__external['camp:countdown:no' + camp.id]);
        }

        const countdown = new insCountdown(
            {
                campID: camp.id,
                type: countdownElement.attr('data-countdown-type'),
                timerEndHour: countdownElement.attr('data-countdown-hour'),
                timerEndMinute: countdownElement.attr('data-countdown-minute'),
                recurringStartHour: countdownElement.attr('data-countdown-recurring-start-hour'),
                recurringEndHour: countdownElement.attr('data-countdown-recurring-end-hour'),
                endDate: countdownElement.attr('data-countdown-end-date'),
                endHour: countdownElement.attr('data-countdown-end-hour'),
                closeOnClick: countdownElement.attr('data-countdown-close') || 'off',
                countdownSecond: countdownElement.attr('data-countdown-second') || 'off',
                countdownHideDays: countdownElement.attr('data-countdown-hide-days') || 'off',
                elements: {
                    days: days,
                    hours: hours,
                    minutes: minutes,
                    seconds: seconds
                }
            },
            function (values) {
                Insider.dom(enums.countTitle, days)
                    .html(getNumberTranslation('day', values.days) || 'Days');
                Insider.dom(enums.countTitle, hours)
                    .html(getNumberTranslation('hour', values.hours) || 'Hours');
                Insider.dom(enums.countTitle, minutes)
                    .html(getNumberTranslation('minute', values.minutes) || 'Minutes');
                Insider.dom(enums.countTitle, seconds)
                    .html(getNumberTranslation('second', values.seconds) || 'Seconds');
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

        Insider.__external['camp:countdown:no' + camp.id] = countdown.countInterval;

        initCouponCode();
    };}/**
 * @returns {void}
 */
function setCountdownTextPadding() {
    var countdownDesign = '#{{Design}}';
    var countdownTextVisibility = '#{{Show Countdown Text}}';
    var $countdownSeparator = Insider.dom('.ins-countdown-separator');
    var height;

    if (countdownDesign === 'ins-countdown-big-numbers'
        || countdownDesign === 'ins-countdown-digital-dark'
        || countdownDesign === 'ins-countdown-digital-white') {
        height = 'auto';
    } else if (countdownTextVisibility === 'block' && countdownDesign === 'ins-countdown-default') {
        height = 'calc(46px + (#{{Countdown Text Padding}}px * 1.9))';
    } else if (countdownTextVisibility === 'block') {
        height = 'calc(46px + #{{Countdown Text Padding}}px)';
    } else {
        height = '32px';
    }
    
    $countdownSeparator.css('height', height);}// Helpers - end
var previewWrapper = '.ins-preview-wrapper-' + camp.id;
var responsiveBanner = {
    notificationContent: '.ins-notification-content-' + camp.id,
    elementContainer: previewWrapper + ' .ins-responsive-banner-element-container',
    closeButton: previewWrapper + ' .ins-element-close-button',
    rtl: 'ins-responsive-banner-rtl',
    defaultCursor: 'ins-default-cursor',
    redirectLink: '#{{Top Bar Link}}',
    newTab: '#{{Open In New Tab}}',
    image: previewWrapper + ' .ins-element-image',
    resetPaddingClass: 'ins-reset-padding',
    layoutWrapper: previewWrapper + ' .ins-responsive-banner-layout-container:visible .ins-layout-wrapper,' +
        previewWrapper + ' .ins-responsive-banner-layout-container:visible a.ins-element-link [data-href]',
};
var elementLibrary = {
    image: previewWrapper + ' .ins-sticker-element',
    text: previewWrapper + ' .adaptive-title',
    countdown: previewWrapper + ' .ins-countdown-element-content',
    button: previewWrapper + ' .ins-adaptive-button-wrapper',
    couponCode: previewWrapper + ' .ins-coupon-content',
};
var isOnApi = camp.id !== 0;
var isResize = false;
var redirectList = [
    {
        wrapper: responsiveBanner.notificationContent,
        redirectLink: responsiveBanner.redirectLink,
        newTab: responsiveBanner.newTab,
    }
];
var isMobile = Insider.browser.isMobile();

/**
 * @returns {void}
 */
var initialize = function () {
    applyCloseButtonSettings();
    initTemplate();
    setEvents();
    setCountdownTextPadding();
    adjustHeightForAutoFit();
};

/**
 * @returns {boolean}
 */
var initTemplate = function () {
    removeImagePadding();
    setAllRedirectLink();

    if (isArabic()) {
        changeRightToLeft();
    }

    countdown(previewWrapper);
    setDefaultCursor();

    if (isResize) {
        return false;
    }

    if (Insider.dom(elementLibrary.couponCode).exists()) {
        initCouponCode();
    }

    return true;
};

/**
 * @returns {void}
 */
var removeImagePadding = function () {
    Insider.dom(responsiveBanner.image).parent().addClass(responsiveBanner.resetPaddingClass);
};

/**
 * @returns {void}
 */
var setAllRedirectLink = function () {
    Insider.dom(responsiveBanner.layoutWrapper).each(function (key, element) {
        var $that = Insider.dom(element);
        var redirectObject = {
            wrapper: '#' + $that.attr('id'),
            redirectLink: $that.attr('data-href'),
            newTab: $that.attr('data-blank'),
        };

        redirectList.push(redirectObject);
    });

    callManageRedirect();
};

/**
 * @returns {void}
 */
var callManageRedirect = function () {
    redirectList.forEach(function(value) {
        manageRedirect({
            wrapper: value.wrapper,
            redirectLink: value.redirectLink,
            newTab: value.newTab,
        });
    });
};

/**
 * @returns {void}
 */
var changeRightToLeft = function () {
    Insider.dom(responsiveBanner.elementContainer + ', ' + responsiveBanner.closeButton).addClass(responsiveBanner.rtl);
};

/**
 * @returns {void}
 */
var setDefaultCursor = function () {
    if (isOnApi) {
        Insider.dom(elementLibrary.image + ', ' + elementLibrary.couponCode + ', ' +
            elementLibrary.countdown + ', ' + elementLibrary.button + ', ' + elementLibrary.text)
            .addClass(responsiveBanner.defaultCursor);
    }
};

/**
 * @returns {void}
 */
var setEvents = function () {
    Insider.eventManager.once('resize.responsiveBanner:' + camp.id, window, function () {
        isResize = true;

        initialize();
    });

    Insider.eventManager.once('framelessInited' + camp.id, function () {
        initialize();
    });
};

initialize();

