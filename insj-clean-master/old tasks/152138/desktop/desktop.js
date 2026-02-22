// Helpers - start
/**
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
                $couponButton =  $this;
            }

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
            
            /* ZEN-151939 START */
            setTimeout(function () {
                Insider.track('events', [{
                    event_name: 'ins_coupon_received',
                    timestamp: `${ ((Insider.dateHelper.getISODateWithoutUTC() || '').split('.') || [])[0] || '' }Z`,
                    event_params: {
                        campaign_id: camp.id,
                        custom: {
                            coupon_code: couponCode || '',
                        }
                    }
                }]);
            }, 3500);
            /* ZEN-151939 END */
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
 * @returns {boolean}
 */

function isArabic() {
    var rightToLeftLangList = ['ar_AE', 'ar_AR', 'ar_EG', 'ar_ME', 'ar_SA', 'fa_FA', 'fa_IR', 'ur_UR', 'ar_JO'];

    return rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) > -1;}/**
 * @param {number|string} campId
 * @param {Array<object>} formConfig
 * @returns {void}
 */
function applyMultipleSettings(campId, formConfig) {
    var initializeMultipleSettingsCss = function () {
        var config = typeof formConfig === 'string' ? JSON.parse(formConfig) : (formConfig || []);
        var attributeConfig = getAttributeConfigs();
        var cssConfig = getCssSettings(config.concat(attributeConfig));

        appendSettingsAsCssContent(cssConfig);
    };

    /**
     * @returns {Array<object>}
     */
    var getAttributeConfigs = function () {
        var config = [];

        Insider.dom('[data-multiple-settings]').each(function (index, element) {
            var $target = Insider.dom(element);

            config.push({
                type: $target.attr('id').match(/input|option|button/),
                uid: $target.attr('id'),
                id: $target.attr('id').split('-').pop(),
                settings: JSON.parse($target.attr('data-multiple-settings') || '{}'),
            });
        });

        return config;
    };

    /**
     * @param {string} tabType
     * @param {string} elementType
     * @param {string} uid
     * @returns {string}
     */
    var getCssSelector = function (tabType, elementType, uid) {
        var mainSelector = '.ins-preview-wrapper-' + campId + ' #' + uid;

        switch (tabType) {
            case 'default':
            case 'button_default':
                return {
                    text: mainSelector + ' input',
                    checkbox: mainSelector + ' input:not(:checked) ~ label:after',
                    button: mainSelector + ' a[id*="link-"]:link',
                }[elementType];

            case 'filled':
                return mainSelector + ' input:not(:placeholder-shown)';

            case 'hover':
                return mainSelector + ' a[id*="link-"]:hover';

            case 'checked':
                return mainSelector + ' input:checked ~ label:after';

            case 'clicked':
                return mainSelector + ' a[id*="link-"]:active';

            case 'error':
                return {
                    text: mainSelector + ' [class*="error"] ~ input',
                    checkbox: mainSelector + ' [class*="error"]:not(:checked) ~ label:after',
                }[elementType];

            default:
                return '';
        }
    };

    /**
     * @param {object} formConfig
     * @returns {object}
     */
    var getCssSettings = function (formConfig) {
        var multipleSettings = ['button_default', 'default', 'filled', 'hover', 'clicked', 'checked', 'error'];
        var cssConfig = {};

        formConfig.forEach(function (config) {
            Object.entries(config.settings).forEach(function (setting) {
                var tabType = setting[0];
                var value = setting[1];

                if (multipleSettings.indexOf(tabType) < 0) {
                    return;
                }

                var selector = getCssSelector(tabType, config.type, config.uid);

                cssConfig[selector] = getCssFields(value);

                if (value.placeholder) {
                    cssConfig[selector + '::placeholder'] = convertFontStyle(value.placeholder);
                }

                if (value['error-message']) {
                    var errorSelector = '.ins-preview-wrapper-' + campId + ' #' + config.uid +
                        ' [class*="error"]:first-child';

                    cssConfig[errorSelector] = convertFontStyle(value['error-message']);
                }
            });
        });

        return cssConfig;
    };

    /**
     * @param {object} cssConfig
     * @returns {object}
     */
    var getCssFields = function (cssConfig) {
        return Object.fromEntries(
            Object.entries(cssConfig).filter(function (data) {
                return typeof data[1] !== 'object';
            })
        );
    };

    /**
     * @param {object} properties
     * @returns {object}
     */
    var convertFontStyle = function (properties) {
        properties['text-decoration'] = getTextDecorationValue(properties['font-style']);
        properties['font-weight'] = properties['font-style'].bold ? '700' : 'normal';
        properties['font-style'] = properties['font-style'].italic ? 'italic' : 'normal';

        return properties;
    };

    /**
     * @param {object} fontStyle
     * @returns {string}
     */
    var getTextDecorationValue = function (fontStyle) {
        var underline = fontStyle.underline ? 'underline' : '';
        var strike = fontStyle.strike ? 'line-through' : '';

        return underline + ' ' + strike;
    };

    /**
     * @param {object} elementsStyles
     * @returns {void}
     */
    var appendSettingsAsCssContent = function (elementsStyles) {
        var styleElementClass = 'ins-multiple-settings-style-' + campId + ' ins-multiple-settings-style';
        var styleElementSelector = '.ins-multiple-settings-style';
        var element = document.createElement('style');
        var content = '';

        Object.entries(elementsStyles).forEach(function (elementsStyle) {
            content += elementsStyle[0] + ' {';

            Object.entries(elementsStyle[1]).forEach(function (style) {
                content += style[0] + ':' + style[1] + '!important;';
            });

            content += '}';
        });

        element.className = styleElementClass;
        element.innerHTML = content;

        Insider.dom(styleElementSelector).remove();
        Insider.dom('head').append(element);
    };

    initializeMultipleSettingsCss();}/**
 * @returns {void}
 */

function initResponsiveCss() {
    var cssId = 'static-responsive';
    var cssFilePath = Insider.__external.STATIC_URL + 'css/responsive-layout.min.css';

    if (Insider.dom('#' + cssId).exists()) {
        return false;
    }

    Insider.dom('head').append(
        '<link id ="' + cssId + '" rel="stylesheet" ' + 'href="' + cssFilePath + '" type="text/css" />'
    );}/**
 * @description init countdown
 * @param {string} mainWrapper
 * @returns {void}
 */

function countdown(mainWrapper) {
    var enums = {
        countdownElement: '.ins-element-countdown',
        visibleCountdown: '.ins-element-countdown:visible',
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

    if (!Insider.dom(enums.visibleCountdown).exists() && !Insider.dom(enums.appTemplateSettings).exists()) {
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
            var $figureOneDigit = $figureOne.find(enums.top).eq(0).html();
            var $figureTwoDigit = $figureTwo.find(enums.top).eq(0).html();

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

        new insCountdown(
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

        initCouponCode();
    };}/**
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

    if (typeof Insider.utils.pluralForm[language] === 'undefined') {
        language = getFormTranslation.language;
    }

    return {
        language: language || defaultConfig.language,
        translation: Insider.utils.pluralForm.translations[language] || defaultConfig.translation,
    };}/**
 * @param {string} redirectLink
 * @returns {boolean}
 */

function isUrlEmpty(redirectLink) {
    return [undefined, '', 'javascript:void(0)', 'javascript:void(0);'].indexOf(redirectLink) > -1;}/**
 * @description used to redirect when clicked on the wrapper
 * @param {Object} config
 * @param {string} config.wrapper
 * @param {string} config.redirectLink
 * @param {string} [config.logClass]
 * @param {boolean} [config.newTab]
 */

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
    }}/**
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
    
    $countdownSeparator.css('height', height);}/**
 * @param {string} type
 * @param {int} number
 * @param {string} config
 * @returns {string}
 */

function getTranslationFromConfig(type, number, config) {
    const { translation, rules } = config;
    const formIndex = rules?.map(fn => new Function('c', fn)(number)).indexOf(true) || 0;

    return translation[`form${(formIndex + 1)}`][type];}// Helpers - end
// @ts-nocheck
/* eslint-disable strict */
/* eslint-disable no-undef */
/**
 * @returns {void}
 */
const initTemplate = () => {
    window.InsPickAGift(camp, {
        manageRedirect,
        isArabic,
        initResponsiveCss,
        setCountdownTextPadding,
        initCouponCode,
        countdown,
        applyMultipleSettings,
    });
};
/**
 * @param {string} svg
 * @returns {void}
 */
const appendSVG = (svg) => {
    Insider.dom(svg)
        .attr('id', 'ins-pick-a-gift-svg-' + camp.id)
        .prependTo(document.body);
};

/**
 * @param {() => void} callback
 * @returns {void}
 */
const appendScript = (callback) => {
    const $script = document.createElement('script');

    $script.id = 'ins-pick-a-gift-script';
    $script.src = Insider.__external.EITRI_URL + 'ins-pick-a-gift.js';
    $script.async = true;
    $script.onload = callback;

    document.head.appendChild($script);
};

if (!Insider.dom('#ins-pick-a-gift-svg-' + camp.id).exists()) {
    if (Insider.__external['pick-a-gift-svg-' + camp.id]) {
        appendSVG(Insider.__external['pick-a-gift-svg-' + camp.id]);
    } else {
        Insider.request.get({
            url: Insider.__external.EITRI_URL + 'svg/ins-pick-a-gift.svg',
            success(response) {
                Insider.__external['pick-a-gift-svg-' + camp.id] = response.body;

                appendSVG(response.body);
            },
        });
    }
}

if (Insider.dom('#ins-pick-a-gift-script').exists()) {
    initTemplate();
} else {
    appendScript(initTemplate);
}

/* OPT-147699 START */
((self) => {
    'use strict';

    const { id: variationId } = camp;
    const builderId = Insider.campaign.getBuilderIdByVariationId(variationId);
    const campaignVariations = Insider.campaign.info.getVariationsByBuilderId(builderId)
        .map((variation) => variation.vi);
    let isConfettiShown = false; /* OPT-152051 */

    const config = {
        /* OPT-152051 START */
        redCard: 'https://image.useinsider.com/evadeeva/defaultImageLibrary/Hoa%20%C4%91%E1%BB%8F-1708982133.png',
        yellowCard: 'https://image.useinsider.com/evadeeva/defaultImageLibrary/Hoa%20tr%E1%BA%AFng-1708982128.png',
        variantWinnerCard: 'https://image.useinsider.com/evadeeva/defaultImageLibrary/Ph%E1%BA%A7n%20th%C6%B0%E1%BB%9Fng%20voucher%2030k-1709026669.png',
        /* OPT-152051 END */
        variantWinnerMiniCard: 'https://image.useinsider.com/evadeeva/defaultImageLibrary/30k%20small-1705927729.png',
    };

    const classes = {
        mainWrapper: `ins-preview-wrapper-${ variationId }`,
        validationError: 'ins-validation-error',
        giftRowWrapper: 'ins-responsive-pick-a-gift__gifts',
        giftRow: 'ins-responsive-pick-a-gift__gift-row',
        gift: 'ins-responsive-pick-a-gift__gift',
        selectedGift: 'selected',
        inputs: 'ins-dynamic-input',
        customSelectedGift: 'ins-selected-gift-card',
        flipCard: 'ins-flip-card',
        flipCardInner: 'ins-flip-card-inner',
        flipCardFront: 'ins-flip-card-front',
        flipCardBack: 'ins-flip-card-back',
        customSubmitButton: 'ins-custom-submit-button',
        variantWinnerImage: 'ins-variant-winner-image', /* OPT-152051 */
        confetti: 'ins-confetti-canvas',
        activeSlide: 'ins-active-slide',
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        submitButton: '[data-button-action="submitAndSlide"] > .ins-element-link',
        emailInput: '[inputtype="email-input"]',
        gdprInput: '[data-input-type="gdpr-opt-in"]',
        phoneInput: '[type="tel"]', /* OPT-151907 */
        dialCodeInput: '.ins-dial-code',
        secondSlide: '[data-insider-slide="1"]',
        sliderContainer: '.ins-slider-container',
        notificationContent: `.ins-notification-content-${ variationId }:first`,
        textInputs: 'input:not([type=checkbox])',
        responsiveImage: '[data-platform="mobile"] .ins-custom-padding-wrapper .ins-element-image [data-variable-name="Image"]'
    });

    const $mainWrapper = Insider.dom(selectors.mainWrapper);

    self.init = () => {
        self.setInlineCss();
        self.changeGiftImages();
        self.setEvents();
        self.loadConfetti();
    };

    self.setInlineCss = () => {
        const { inputs, notificationContent, textInputs, responsiveImage } = selectors;

        $mainWrapper.find(inputs).css('border-radius', '35px', 'important');
        $mainWrapper.find(notificationContent).css('background-image', 'none', 'important');
        $mainWrapper.find(textInputs).css('font-weight', 'bold', 'important');
        $mainWrapper.find(responsiveImage).css({
            'background-position': 'center',
            'background-size': 'contain',
        });
    };

    self.changeGiftImages = () => {
        const { flipCard: flipCardClass, flipCardInner, flipCardFront, flipCardBack } = classes;
        const { gift, giftRow, giftRowWrapper, flipCard } = selectors;
        const { yellowCard, redCard } = config;

        const $giftRowWrapper = $mainWrapper.find(giftRowWrapper);
        const giftCount = $mainWrapper.find(`${ giftRowWrapper }:first`).find(gift).length;

        $mainWrapper.find(giftRow).hide();

        $giftRowWrapper.accessNodes((node) => {
            const $currentWrapper = $mainWrapper.find(node);

            [...Array(giftCount)].map((_, index) => {
                const flipCardHtml =
                `<div class="${ flipCardClass }">
                    <div class="${ flipCardInner }">
                        <div class="${ flipCardFront }">
                            <img src="${ index % 2 === 1 ? redCard : yellowCard }" />
                        </div>
                        <div class="${ flipCardBack }"></div>
                    </div>
                </div>`;

                $currentWrapper.prepend(flipCardHtml);
            });

            $currentWrapper.find(`${ flipCard }:nth-child(n+${ giftCount + 1 })`).remove();
        });
    };

    self.setEvents = () => {
        const { customSelectedGift, gift, selectedGift } = classes;
        const { customSubmitButton, submitButton, flipCard, phoneInput, variantWinnerImage } = selectors; /* OPT-152051 */
        const eventType = Insider.browser.isMobile() ? 'touchend' : 'click';

        Insider.eventManager.once(`${ eventType }.choose:gift:${ variationId }`, flipCard, (event) => {
            if (isConfettiShown) { /* OPT-152051 */
                return;
            }

            const toggleClasses = `${ customSelectedGift } ${ gift } ${ selectedGift }`;

            $mainWrapper.find(flipCard).removeClass(toggleClasses);
            $mainWrapper.find(event['_originalTarget']).addClass(toggleClasses);
        });

        Insider.eventManager.once(`${ eventType }.submit:form:${ variationId }`, customSubmitButton, async () => {
            if (!await self.validateForm() || $mainWrapper.find(variantWinnerImage).exists()) { /* OPT-152051 */
                return;
            }

            isConfettiShown = true; /* OPT-152051 */

            self.showReward();
            $mainWrapper.find(submitButton).click();
            /* self.writeEventToUCD(); ZEN-150850 OPT-152610 */ 
        });

        /* OPT-151907 START */
        Insider.eventManager.once(`input.user:phone:number:${ variationId }`, phoneInput, ({ currentTarget }) => {
            const inputPhoneNumber = $mainWrapper.find(currentTarget).val()?.replaceAll(/[^0-9]/g, '')?.slice(0, 10);

            $mainWrapper.find(currentTarget).val(inputPhoneNumber);
        });
        /* OPT-151907 END */
    };

    self.validateForm = async () => {
        const $email = $mainWrapper.find(selectors.emailInput);

        const emailValidationResult = self.checkEmailValidation($email);
        /* const emailIsDuplicateResult = emailValidationResult && await self.checkEmailIsDuplicate($email); OPT-153093 */
        const phoneValidateResult = self.checkPhoneValidation();
        /*const phoneIsDuplicateResult = phoneValidateResult && await self.checkPhoneNumberIsDuplicate(); OPT-153093 */
        const gdprValidateResult = self.checkGdprValidation();
        const isGiftSelectedResult = self.checkIsGiftSelected();

        return emailValidationResult && emailValidationResult && phoneValidateResult && phoneValidateResult /* OPT-153093 */
            && gdprValidateResult && isGiftSelectedResult;
    };

    self.checkEmailValidation = ($email) => {
        if (Insider.fns.validateEmail($email.val()?.trim())) {
            self.removeWarning($email);

            return true;
        }

        self.addWarning($email);
    };

    self.removeWarning = ($input) => {
        $input.removeClass(classes.validationError).parent().find(selectors.validationError).remove();

        if (!$input.is('[type=checkbox]') && $input.is('input')) {
            $input.siblings('label').first().css('color', 'white');
            $input.css('border', 'none', 'important');
        }
    };

    self.addWarning = ($input) => {
        if (!$input.parent().find(selectors.validationError).exists()) {
            $input.addClass(classes.validationError);
        }

        if (!$input.is('[type=checkbox]') && $input.is('input')) {
            $input.siblings('label').first().css('color', 'red');
            $input.css('border', '2px solid red', 'important');
        }
    };
    /* OPT-153093 START
    self.checkEmailIsDuplicate = async ($email) => {
        const payload = {
            partner_name: Insider.partner.name,
            email: $email.val()?.trim(),
            events: {
                lead_collected: {
                    params: ['campaign_id']
                }
            }
        };

        const result = await fetch('https://cronus.useinsider.com/api/inone/get-contact-profile', {
            headers: {
                'Content-Type': 'application/json'
            },
            method: 'POST',
            body: Insider.fns.stringify(payload)
        })
            .then((response) => response.json())
            .catch(() => Insider.logger.log(`Get Contact Profile Request Error : OPT-147699 VID: ${ variationId }`) );

        const isSendedEmail = result?.data?.events?.lead_collected?.length;

        self[isSendedEmail ? 'addWarning' : 'removeWarning']($email);

        return !isSendedEmail;
    }; OPT-153093 END */

    self.checkPhoneValidation = () => {
        const $phone = $mainWrapper.find(selectors.phoneInput);

        if (self.getFullPhoneNumber().length > 11 && self.getFullPhoneNumber().length < 15) {
            self.removeWarning($phone);

            return true;
        }

        self.addWarning($phone);
    };

    self.getFullPhoneNumber = () => {
        const { phoneInput, dialCodeInput } = selectors;

        return `${ $mainWrapper.find(dialCodeInput).text().trim() }${ $mainWrapper.find(phoneInput).val()?.trim() }`
            .replaceAll(' ', '');
    };
    /* OPT-153093 START
    self.checkPhoneNumberIsDuplicate = async () => {
        const payload = {
            partner_name: Insider.partner.name,
            phone_number: self.getFullPhoneNumber(),
            events: {
                lead_collected: {
                    params: ['campaign_id']
                }
            }
        };

        const result = await fetch('https://cronus.useinsider.com/api/inone/get-contact-profile', {
            headers: {
                'Content-Type': 'application/json'
            },
            method: 'POST',
            body: Insider.fns.stringify(payload)
        })
            .then((response) => response.json())
            .catch(() => Insider.logger.log(`Get Contact Profile Request Error : OPT-147699 VID: ${ variationId }`));

        const isSendedPhoneNumber = result?.data?.events?.lead_collected?.some(({ campaign_id = 0 }) =>
            Insider.fns.has(campaignVariations, Number(campaign_id)));

        self[isSendedPhoneNumber ? 'addWarning' : 'removeWarning']($mainWrapper.find(selectors.phoneInput));

        return !isSendedPhoneNumber;
    }; OPT-153093 END */

    self.checkGdprValidation = () => {
        const $gdpr = $mainWrapper.find(selectors.gdprInput);

        if ($gdpr.is(':checked')) {
            self.removeWarning($gdpr);

            return true;
        }

        self.addWarning($gdpr);
    };

    self.checkIsGiftSelected = () => {
        const { giftRowWrapper, customSelectedGift } = selectors;
        const $errorPlacement = $mainWrapper.find(giftRowWrapper);

        if ($mainWrapper.find(customSelectedGift).hasClass(classes.selectedGift)) {
            self.removeWarning($errorPlacement);

            return true;
        }

        self.addWarning($errorPlacement);
    };

    self.showReward = () => {
        const { secondSlide, activeSlide, sliderContainer, variantWinnerImage } = selectors; /* OPT-152051 */
        const { variantWinnerCard } = config;

        $mainWrapper.find(secondSlide).addClass(classes.variantWinnerImage)
            .css('background-image', `url(${ variantWinnerCard })`, 'important'); /* OPT-152051 */

        Insider.fns.onElementLoaded(`${ secondSlide }${ activeSlide }`, () => {
            if ($mainWrapper.find(variantWinnerImage).exists()) { /* OPT-152051 */
                $mainWrapper.find(`${ sliderContainer }, ${ secondSlide }`)
                    .css('height', $mainWrapper.width() * 1.5, 'important');
            }
        }).listen();

        setTimeout(() => {
            self.blowConfetti();
        }, 300);
    };

    self.blowConfetti = () => {
        const { confetti: confettiSelector } = selectors;

        $mainWrapper.append(`<canvas class="${ classes.confetti }"></canvas>`);

        const confetti = window.insConfetti.create(Insider.dom(confettiSelector).nodes[0], {
            resize: true,
        });

        confetti({
            particleCount: 100,
            spread: 70,
        });

        setTimeout(() => {
            $mainWrapper.find(confettiSelector).remove();

            confetti.reset();
        }, 3000);
    };

    self.loadConfetti = () => {
        if (!Insider.fns.isFunction(window.insConfetti)) {
            Insider.request.script({ src: `${ Insider.__external.STATIC_URL }js/third-party/confetti.min.js` });
        }
    };

    self.init();
})({});
/* OPT-147699 END */
