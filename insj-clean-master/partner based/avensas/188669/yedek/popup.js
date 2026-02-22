// Helpers - start
/**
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

    if (typeof Insider.utils.pluralForm[language] === 'undefined') {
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
    var rightToLeftLangList = ['ar_AE', 'ar_AR', 'ar_EG', 'ar_ME', 'ar_SA', 'fa_FA', 'fa_IR', 'ur_UR', 'ar_JO'];

    return rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) > -1;}/**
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

        /* OPT-147550 START */
        const now = new Date(Insider.dateHelper.getDateAndTime());
        const futureDate = new Date(Insider.dateHelper.getDateAndTime());
        const addDay = now.getHours() >= 0 && now.getHours() < 7 ? 0 : 1;
        /* QH-150732 START */
        const currentHour = Insider.dateHelper.getUTCHour() + (-Insider.dateHelper.getTimezoneOffsetAsHours());
        const utcDate = new Date(Insider.dateHelper.getDateAndTime());

        utcDate.setHours(currentHour);
        const currentDay = Insider.dateHelper.DAYS[utcDate.getDay()].toLowerCase();

        if (currentDay === 'friday') {
            if (currentHour >= 0 && currentHour < 7) {
                futureDate.setHours(7, 0, 0, 0);
            } else {
                futureDate.setHours(23, 59, 59);
            }
        } else {
            futureDate.setDate(futureDate.getDate() + addDay);
            futureDate.setHours(7, 0, 0, 0);
        }
        /* QH-150732 END */
        const totalMinute = Math.abs(
            Insider.dateHelper.now() - futureDate.getTime() / Insider.dateHelper.ONE_SECOND_AS_MILLISECOND
        ) / 60;
        const remainHour = Math.floor(totalMinute / 60);
        const remainMinute = Math.floor(totalMinute % 60);
        /* OPT-147550 END */

        new insCountdown(
            {
                campID: camp.id,
                type: countdownElement.attr('data-countdown-type'),
                /* OPT-147550 START */
                timerEndHour: remainHour,
                timerEndMinute: remainMinute,
                /* OPT-147550 END */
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
 * @returns {void}
 */
function setCountdownTextPadding() {
    var countdownTextVisibility = '#{{Show Countdown Text}}';
    var $countdownSeparator = Insider.dom('.ins-countdown-separator');
    var height = countdownTextVisibility === 'block' ? 'calc(46px + #{{Countdown Text Padding}}px)' : '32px';
    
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
    layoutWrapper: previewWrapper + ' .ins-responsive-banner-layout-container:visible .ins-layout-wrapper',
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
    initTemplate();
    setEvents();
    initResponsiveCss();
    setCountdownTextPadding();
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

    if (isResize) {
        return false;
    }

    if (Insider.dom(elementLibrary.couponCode).exists()) {
        initCouponCode();
    }

    countdown(previewWrapper);
    setDefaultCursor();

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

/* OPT-143929 START */
((self) => {
    'use strict';

    const storageName = 'ins-coupon-code-143929';

    const config = {
        imageURL: {
            copyCouponCodes: 'https://image.useinsider.com/avansas/defaultImageLibrary/image-20231124-164524-1701419629.png',
            copiedCouponCodes: 'https://image.useinsider.com/avansas/defaultImageLibrary/image-20231201-142035%20%281%29-1701503825.png',
        },
        variations: {
            fakeCampaign: 1694,
            bannerCampaign: Insider.browser.isDesktop() ? 557 : 559
        }
    };

    const selectors = {
        couponCodeContent: `${ previewWrapper } #ins-layout-custom-wrapper span`,
        generateCouponCodeButton: `${ previewWrapper } #ins-layout-custom-wrapper .ins-coupon-code-button`,
        generateCouponCodeButtonImage: `${ previewWrapper } #ins-layout-custom-wrapper .ins-coupon-code-button img`,
        closeButton: `${ previewWrapper } .ins-element-close-button`
    };

    self.init = () => self.setEventListeners();

    self.setEventListeners = () => {
        const { couponCode } = self.getStorageData();
        const { generateCouponCodeButton, couponCodeContent, closeButton } = selectors;
        const { fakeCampaign, bannerCampaign } = config.variations;

        Insider.fns.onElementLoaded(couponCodeContent, () => couponCode && self.writeCouponCode(couponCode)).listen();

        Insider.eventManager.once(`click.generate:coupon:button:${ camp.id }`, generateCouponCodeButton, (event) => {
            event.preventDefault();
            event.stopPropagation();

            if (Insider.dom(generateCouponCodeButton).attr('data-is-generated')) {
                self.copyCouponCode();
            } else {
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
                Insider.campaign.info.show(fakeCampaign).then(self.generateNewCoupon);
            }
        });

        Insider.eventManager.off(`click.close${ camp.id }`, closeButton).on(`click.close${ camp.id }`, closeButton,
            () => {
                Insider.campaign.info.storeCloseLog(camp.id);
                Insider.campaign.info.removeCampaign(camp.id);
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
                Insider.campaign.info.show(bannerCampaign);

                Insider.storage.localStorage.set({
                    name: 'ins-coupon-code-closed-143929',
                    value: true,
                    expires: Insider.dateHelper.addHour(12)
                });
            });
    };

    self.getStorageData = () => Insider.storage.localStorage.get(storageName) || {};

    self.writeCouponCode = (couponCode) => {
        const { couponCodeContent, generateCouponCodeButton, generateCouponCodeButtonImage } = selectors;

        Insider.dom(generateCouponCodeButton).attr('data-is-generated', 'true');
        Insider.dom(generateCouponCodeButtonImage).attr('src', `${ config.imageURL.copyCouponCodes }`);

        Insider.dom(couponCodeContent).html(couponCode);
    };

    self.copyCouponCode = () => {
        const { couponCodeContent, generateCouponCodeButtonImage } = selectors;

        if (!Insider.fns.isEmptyString(Insider.dom(couponCodeContent).text().trim())) {
            self.setStorage({ ...self.getStorageData(), isCopied: true });

            Insider.dom(generateCouponCodeButtonImage).attr('src', `${ config.imageURL.copiedCouponCodes }`);

            Insider.utils.opt.sendCustomGoal(Insider.campaign.getBuilderIdByVariationId(camp.id), 11, true); /* OPT-149995 */

            Insider.fns.copyToClipboard(couponCodeContent);
        }
    };

    self.setStorage = (value) => {
        Insider.storage.localStorage.set({
            name: storageName,
            value,
            expires: 365
        });
    };

    self.generateNewCoupon = () => {
        self.getStorageDataAsync(`sp-info-c-${ config.variations.fakeCampaign }`).then((couponCode) => {
            self.setStorage({ couponCode, isCopied: false });

            self.writeCouponCode(couponCode);
        }).catch((error) => Insider.logger.log(error));
    };

    self.getStorageDataAsync = (nameOfStorage, counter = 20) => new Promise((resolve, reject) => {
        const timer = setInterval(() => {
            const dataOfStorage = Insider.storage.localStorage.get(nameOfStorage);

            if (dataOfStorage) {
                clearInterval(timer);

                return resolve(dataOfStorage);
            }

            if (--counter) {
                clearInterval(timer);

                return reject('Storage data is not defined');
            }
        }, 500);
    });

    self.init();
})({});
/* OPT-143929 END */





