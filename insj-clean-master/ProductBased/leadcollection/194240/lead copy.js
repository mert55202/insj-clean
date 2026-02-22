// Helpers - start
// eslint-disable-next-line prefer-arrow-callback
function choiceElementEntry () {
    const entryPointId = 'ins-choice-element-logic';
    const rootPath = `${Insider.__external.EITRI_URL}eitri-ts`;

    const initAPI = () => {
        window.Insider.__external.choiceElementAPI?.init(camp);
        window.Insider.__external.choiceElementAPI?.setRootPath(rootPath);

        if (camp.options) {
            const optionElements = Object.keys(
                window.Insider.__external.choiceElementAPI?.store.campaigns[camp.id].options
            );

            for (const elementId of optionElements) {
                Insider.__external.choiceElementAPI?.onDOMUpdated(
                    camp.id,
                    `#${elementId}`
                );
            }
        }

        if (camp.id === 0) {
            window.ActionBuilder?.eventManager.triggerManualEvent('choiceElementAPIInit');
        }
    };

    if (document.getElementById(entryPointId)) {
        initAPI();

        return;
    }

    const script = document.createElement('script');

    script.id = entryPointId;
    script.src = `${rootPath}/choice.js`;
    script.async = true;

    script.addEventListener('load', initAPI);

    document.head.appendChild(script);}/**
 * @param {boolean} [clear]
 * @returns {void}
 */
function adjustHeightForAutoFit(clear = false) {
    const previewWrapper = '.ins-preview-wrapper-' + camp.id;
    const scrollableClass = 'ins-scrollable';
    const content = Insider.dom(`${previewWrapper} [data-platform]:visible`).getNode(0);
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

    if (!content || !container) {
        return;
    }

    if (clear) {
        container.classList.remove(scrollableClass);
    }

    if (!clear && isMobileApp) {
        setTimeout(() => {
            if (!content || !container) {
                return;
            }

            if (content.clientHeight > container.clientHeight) {
                container.classList.add(scrollableClass);
            }
        }, 500);

        return;
    }

    if (content.clientHeight > container.clientHeight) {
        container.classList.add(scrollableClass);
    }}/**
 * @param {number|string} campId
 * @returns {void}
 */

function initializeDropdown(campId = 0) {
    const selectors = {
        DROPDOWN_CONTAINER: '.ins-select-box-container',
        SCRIPT_DROPDOWN: 'script[src*="ins-responsive-dropdown.js"]',
        PREVIEW_WRAPPER: '.ins-preview-wrapper',
    };
    const classes = { RESPONSIVE_LEAD_COLLECTION_ID: 'ins-responsive-lead-collection' };
    const dropdownContainer = Insider.dom(`${selectors.PREVIEW_WRAPPER}-${campId} ${selectors.DROPDOWN_CONTAINER}`);
    const id = campId.toString();
    const isApi = id !== '0' && dropdownContainer.exists();

    /**
     * @returns {void}
     */
    const appendResource = () => {
        if (!Insider.dom(selectors.SCRIPT_DROPDOWN).exists()) {
            document.head.appendChild(Object.assign(
                document.createElement('script'), {
                    src: `${Insider.__external.EITRI_URL}ins-responsive-dropdown.js`,
                    onload: () => Insider.__external.InsResponsiveDropdown(id)
                }
            ));
        }

        if (!Insider.dom(`#${classes.RESPONSIVE_LEAD_COLLECTION_ID}`).exists()) {
            document.head.appendChild(Object.assign(
                document.createElement('link'), {
                    id: classes.RESPONSIVE_LEAD_COLLECTION_ID,
                    rel: 'stylesheet',
                    type: 'text/css',
                    href: `${Insider.__external.STATIC_URL}css/responsive-lead-collection.min.css`
                }
            ));
        }
    };

    if (isApi || id === '0') {
        appendResource();
    }}/**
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
            
            couponContent.parent().attr({
                'aria-label': `Coupon Code: ${couponCode}`,
                'tabindex': '0',
                'aria-hidden': 'false',
            });
            
            couponContent.html(couponContent.html().replace('@COUPONCODE', couponCode)).attr('aria-hidden', 'true');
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

    self.construct();}function applyCloseButtonSettings () {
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

    return rightToLeftLanguages.includes(Insider.systemRules.call('getLang'));}/**
 * @param {number|string} campId
 * @param {Array<object>} formConfig
 * @returns {void}
 */
function applyMultipleSettings(campId, formConfig) {
    const { selectors, classes, types } = {
        selectors: {
            SELECT_BOX_CONTAINER: '.ins-select-box-container',
            DROPDOWN_MENU_CONTAINER: '.ins-dropdown-menu-container',
            CUSTOM_OPTIONS: '.ins-custom-options',
            CUSTOM_OPTION: '.ins-custom-option',
            DROPDOWN_SELECTED_OPTION: '.ins-dropdown-selected-option',
            FILLED_OPTION: '.ins-filled-option',
            CUSTOM_SELECT_TEXT: '.ins-custom-select-text',
            SCRATCH_CARD: '.ins-scratch-card',
            SCRATCH_OVERLAY: '.ins-scratch-overlay',
            SCRATCH_CONTENT: '.ins-scratch-content',
        },
        classes: {
            SELECT_BOX_CONTAINER: 'ins-select-box-container',
        },
        types: {
            MULTIPLE_MENU_ELEMENT_TYPES: /input|option|button|ins-dynamic-phone|ins-select-box-container|ins-wrap-scratch|ins-dynamic-email/,
        }
    }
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
                type: $target.attr('id').match(types.MULTIPLE_MENU_ELEMENT_TYPES),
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
        const isDropdown = Insider.dom(mainSelector).find(selectors.DROPDOWN_MENU_CONTAINER).exists();
        const isScratchCard = Insider.dom(mainSelector).find(selectors.SCRATCH_CARD).exists();

        switch (tabType) {
            case 'menu': {
                return {
                    default: `${mainSelector} ${selectors.CUSTOM_OPTIONS}`,
                    hover: `${mainSelector} ${selectors.CUSTOM_OPTIONS} ${selectors.CUSTOM_OPTION}:hover`,
                    selected: `${mainSelector} ${selectors.CUSTOM_OPTIONS} ${selectors.DROPDOWN_SELECTED_OPTION}`,
                };
            }
            case 'default':
            case 'button_default':
                if (isDropdown) {
                    return {
                        text: `${mainSelector} ${selectors.SELECT_BOX_CONTAINER}`,
                        checkbox: `${mainSelector} ${selectors.SELECT_BOX_CONTAINER} ~ label:after`,
                        button: `${mainSelector} [id*="link-"]`,
                    }[elementType];
                }

                if (isScratchCard) {
                    return {
                        'ins-wrap-scratch': `${mainSelector} ${selectors.SCRATCH_OVERLAY}`,
                    }[elementType];
                }

                return {
                    text: mainSelector + ' input',
                    checkbox: mainSelector + ' input:not(:checked) ~ label:after',
                    button: mainSelector + ' [id*="link-"]',
                }[elementType];

            case 'filled':
                if (isDropdown) {
                    return `${mainSelector} ${selectors.FILLED_OPTION}`;
                }

                return mainSelector + ' input:not(:placeholder-shown)';

            case 'hover':
                return mainSelector + ' [id*="link-"]:hover';

            case 'scratched':
                return `${mainSelector} ${selectors.SCRATCH_CONTENT}`;

            case 'checked':
                return mainSelector + ' input:checked ~ label:after';

            case 'clicked':
                return mainSelector + ' [id*="link-"]:active';

            case 'error':
                if (isDropdown) {
                    return {
                        text: `${mainSelector} [class*="error"] ~ ${selectors.SELECT_BOX_CONTAINER}`,
                        checkbox: `${mainSelector} [class*="error"] ~ ${selectors.SELECT_BOX_CONTAINER}`,
                    }[elementType];
                }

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
        var multipleSettings = [
            'button_default',
            'default',
            'filled',
            'hover',
            'clicked',
            'checked',
            'error',
            'isLeadCollectionDropdown',
            'menu',
            'scratched',
        ];
        var cssConfig = {};

        formConfig.forEach(function (config) {
            Object.entries(config.settings).forEach(function (setting) {
                var tabType = setting[0];
                var value = setting[1];

                if (multipleSettings.indexOf(tabType) < 0) {
                    return;
                }

                var selector = getCssSelector(tabType, config.type, config.uid);

                if (tabType === 'menu') {
                    Object.entries(value).forEach(([key, field]) => {
                        cssConfig[selector[key]] = getCssFields(field);
                    });
                } else {
                    cssConfig[selector] = getCssFields(value);
                }

                if (value.placeholder) {
                    if (selector?.includes(classes.SELECT_BOX_CONTAINER)) {
                        cssConfig[`${selector} ${selectors.CUSTOM_SELECT_TEXT}`] = convertFontStyle(value.placeholder);
                    } else {
                        cssConfig[`${selector}::placeholder`] = convertFontStyle(value.placeholder);
                    }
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
 * @description init countdown
 * @param {string} mainWrapper
 * @returns {void}
 */

function countdown(mainWrapper) {
    var enums = {
        countdownContent: `.ins-preview-wrapper-${camp.id} .insCountdownWrapper > .insCountdown`,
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
        let isStarted = false;
        const $countdownContent = Insider.dom(enums.countdownContent);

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

        $countdownContent.attr('aria-hidden', 'false');
        $countdownContent.attr('role', 'timer');
        $countdownContent.attr('aria-live', 'polite');
        $countdownContent.children().attr('aria-hidden', 'true');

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
                const dayTrans = getNumberTranslation('day', values.days) || 'Days';
                const hourTrans = getNumberTranslation('hour', values.hours) || 'Hours';
                const minuteTrans = getNumberTranslation('minute', values.minutes) || 'Minutes';
                const secondTrans = getNumberTranslation('second', values.seconds) || 'Seconds';

                Insider.dom(enums.countTitle, days).html(dayTrans);
                Insider.dom(enums.countTitle, hours).html(hourTrans);
                Insider.dom(enums.countTitle, minutes).html(minuteTrans);
                Insider.dom(enums.countTitle, seconds).html(secondTrans);

                // Days
                checkTime(values.days, $dayFigureOne, $dayFigureTwo);
                // Hours
                checkTime(values.hours, $hourFigureOne, $hourFigureTwo);
                // Minutes
                checkTime(values.minutes, $minuteFigureOne, $minuteFigureTwo);
                // Seconds
                checkTime(values.seconds, $secondFigureOne, $secondFigureTwo);

                const result = `${values.days > 0 ? `${values.days} ${dayTrans} ` : ''}
                    ${values.hours > 0 ? `${values.hours} ${hourTrans} ` : ''}
                    ${values.minutes > 0 ? `${values.minutes} ${minuteTrans} ` : ''}
                    ${values.seconds} ${secondTrans}`;

                if (!isStarted || values.seconds % 5 === 0) {
                    $countdownContent.attr('aria-label', result);

                    isStarted = true;
                }

                wrapperElement.show();
            }
        );

        Insider.__external['camp:countdown:no' + camp.id] = countdown.countInterval;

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

    if (typeof Insider.utils.pluralForm.translations[language] === 'undefined') {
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

    return translation[`form${(formIndex + 1)}`][type];}function handleLabelClickEvent () {
    const labelSelector = '.ins-preview-wrapper input[data-input-type*="opt-in"] + label[for*="option"]';

    Insider.eventManager.once('click.label:element', labelSelector, event => {
        event.preventDefault();

        const $label = Insider.dom(event._originalTarget);
        const $checkBox = $label.parent().find(`#${$label.attr('for')}`);

        $checkBox.prop('checked', !$checkBox.prop('checked'));
    })}// Helpers - end
var previewWrapper = '.ins-preview-wrapper-' + camp.id;
var selectors = {
    notificationContent: '.ins-notification-content-' + camp.id,
    elementContainer: previewWrapper + ' .ins-responsive-banner-element-container',
    phoneCountryCodeList: previewWrapper + ' .ins-phone-country-code-list',
    countryList: previewWrapper + ' .ins-list-country',
    countryContent: previewWrapper + ' .ins-phone-country-code-content',
    countryFlag: previewWrapper + ' .ins-country-flag',
    dialCode: previewWrapper + ' .ins-dial-code',
    wrapElement: '.ins-element-wrap:eq(0)',
    phoneInput: 'input[inputtype="phone-input"]',
    scriptStyleId: '#ins-phone-country-flag-style',
    countryCodeSwitch: '#default-country-code-switch',
    layoutWrapper: previewWrapper + ' .ins-responsive-banner-layout-container:visible .ins-layout-wrapper,' +
        previewWrapper + ' .ins-responsive-banner-layout-container:visible a.ins-element-link [data-href]',
    multipleSettingsStyle: '.ins-multiple-settings-style',
};
var scriptsEnums = {
    utils: Insider.__external.EITRI_URL + 'ins-utils.js',
    mask: Insider.__external.EITRI_URL + 'ins-mask.js',
    css: Insider.__external.EITRI_URL + 'phone-country-flag.min.css',
};
var phoneMasks = {};
var isMobile = Insider.browser.isMobile();
var classes = {
    rtl: 'ins-responsive-banner-rtl',
    displayNone: 'ins-display-none',
};
var isOnApi = camp.id !== 0;
var redirectList = [
    {
        wrapper: selectors.notificationContent,
        redirectLink: selectors.redirectLink,
        newTab: selectors.newTab,
    }
];

/**
 * @returns {void}
 */
var initialize = function () {
    initializeDropdown(camp.id);
    choiceElementEntry();
    handleLabelClickEvent();
    applyCloseButtonSettings();
    loadPhoneScripts();
    setCountdownTextPadding();

    if (!isOnApi) {
        applyMultipleSettings(camp.id, camp.formConfig);
    }

    initCouponCode();
    countdown(previewWrapper);
    setAllRedirectLink();

    if (isArabic()) {
        changeRightToLeft();
    }

    setTimeout(function () {
        if (typeof window.InsiderIMask === 'function') {
            setCountryList();
            updatePhonePlaceHolder();
            initializePhoneMasks();
        }
    }, 1000);

    Insider.dom(selectors.phoneCountryCodeList).addClass(classes.displayNone);

    setEvents();
    adjustHeightForAutoFit();
};

/**
 * @returns {void}
 */
const initializePhoneMasks = () => {
    Insider.dom(selectors.phoneInput).each((index, element) => {
        maskInputHolder(element);

        element.addEventListener('animationend', (e) => {
            if (e.animationName.includes('onAutoFillStart')) {
                maskInputHolder(element);
            }
        });
    });
};

/**
 * @returns {void}
 */
var loadPhoneScripts = function () {
    if (!Insider.dom(selectors.scriptStyleId).exists()) {
        Insider.dom('head').append('<link id="ins-phone-country-flag-style" rel="stylesheet" href="' +
        scriptsEnums.css + '" type="text/css" />');
    }

    if (typeof window.InsiderIMask !== 'function') {
        Insider.request.script({ src: scriptsEnums.utils });
        Insider.request.script({ src: scriptsEnums.mask });
    }
};

/**
 * @returns {void}
 */
var setAllRedirectLink = function () {
    Insider.dom(selectors.layoutWrapper).each(function (key, element) {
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
    Insider.dom(selectors.elementContainer + ', ' + selectors.closeButton).addClass(classes.rtl);
};

/**
 * @param {Element} countryFlagElement
 * @param {Element} phoneInputElement
 * @returns {void}
 */
var changeCountryFlag = function (countryFlagElement, phoneInputElement) {
    Insider.dom(countryFlagElement).nodes[0].className = 'ins-country-flag ' +
        Insider.dom(phoneInputElement).attr('country-code');
};

/**
 * @param {Element} element
 * @returns {void}
 */
var setInputMask = function (element) {
    var maskOptions = {
        mask: '',
        overwrite: true,
    };

    if (typeof window.InsiderIMask !== 'function' || Insider.dom(element).val() !== '') {
        return;
    }

    if (phoneMasks[element.id]) {
        phoneMasks[element.id].destroy();
    }

    phoneMasks[element.id] = window.InsiderIMask(element, maskOptions);
};

/**
 * @param {Element} element
 * @returns {void}
 */
var maskInputHolder = function (element) {
    setInputMask(element);

    phoneMasks[element.id].updateOptions({
        mask: Insider.dom(element).attr('placeholder').replace(/[1-9]/g, 0),
    });
};

/**
 * @returns {void}
 */
var setCountryList = function () {
    if (!isOnApi) {
        return;
    }

    Insider.dom(selectors.phoneCountryCodeList).each(function (index, element) {
        var startingCountryCode =
                Insider.dom(Insider.dom(element).nodes[0]
                    .previousElementSibling)
                    .find('div')
                    .attr('class')
                    .split(' ')
                    .pop();
        var input = Insider.dom(element)
            .parents(selectors.wrapElement)
            .find('input');

        input.attr('country-code', startingCountryCode);

        Insider.dom(Insider.dom(element).nodes[0]).find('li').nodes.some(function (listElement, position) {
            var isCountryCodeMatch = startingCountryCode === Insider.dom(listElement).attr('data-country-name');

            if (isCountryCodeMatch) {
                Insider.dom(listElement).attr('aria-selected', true);
                input.attr('data-dial-code', Insider.dom(listElement).attr('data-dial-code'));
            }

            return isCountryCodeMatch;
        });
    });
};

/**
 * @returns {void}
 */
var updatePhonePlaceHolder = function () {
    Insider.dom(selectors.phoneInput).each(function (index, element) {
        if (Insider.dom(element).attr('country-code') === 'id') {
            Insider.dom(element).attr('placeholder', '8543-7693-23212');
        } else {
            var exampleNumber = Insider
                    .__external
                    .getExampleNumber(Insider.dom(element).attr('country-code'),
                    true,
                    Insider.__external.numberType.MOBILE
                );

            Insider.dom(element).attr('placeholder', exampleNumber).val('');
        }
    });
};

/**
 * @returns {void}
 */
var setEvents = function () {
    Insider.eventManager.once(
        `transitionstart.watch:slide${camp.id}`,
        `${previewWrapper} .ins-slider-container`,
        () => adjustHeightForAutoFit(true)
    );
    Insider.eventManager.once('focus.on:phone:input:' + camp.id, selectors.phoneInput, function () {
        maskInputHolder(Insider.dom(this).nodes[0]);
    });

    if (!isMobile) {
        Insider.eventManager.once('click.show:country:dropdown:' + camp.id, selectors.countryContent, function (event) {
            if (Insider.dom(event.currentTarget.nextElementSibling).hasClass(classes.displayNone)
            && isOnApi) {
                Insider.dom(event.currentTarget.nextElementSibling).removeClass(classes.displayNone);
                Insider.dom(event.currentTarget).parents(selectors.wrapElement).css('overflow', 'unset');
            } else {
                Insider.dom(event.currentTarget.nextElementSibling).addClass(classes.displayNone);
            }
        });
    } else {
        Insider.dom(selectors.phoneCountryCodeList).removeClass(classes.displayNone);

        Insider.eventManager.once(
            'change.show:country:dropdown:' + camp.id,
            selectors.phoneCountryCodeList,
            function () {
                var selectedWrapElement = Insider.dom(this).parents(selectors.wrapElement);

                selectedWrapElement.find(selectors.dialCode).text('+' + this.value.replace(/[()+/]/g, ''));

                setTimeout(function () {
                    changeCountryFlag(
                        selectedWrapElement.find(selectors.countryFlag).nodes[0],
                        selectedWrapElement.find('input').nodes[0]
                    );

                    updatePhonePlaceHolder();
                }, 100);
            }
        );
    }

    Insider.eventManager.once('click.list:country:selection:' + camp.id, selectors.countryList, function () {
        var clickedElement = Insider.dom(this);
        var selectedWrapElement = clickedElement.parents(selectors.wrapElement);
        var inputElement = selectedWrapElement.find('input');

        inputElement.attr({
            'country-code': clickedElement.attr('data-country-name'),
            'data-dial-code': clickedElement.attr('data-dial-code'),
        });

        clickedElement.parent().find('li').attr('aria-selected', false);
        clickedElement.attr('aria-selected', true);
        Insider.dom(selectors.phoneCountryCodeList).addClass(classes.displayNone);

        selectedWrapElement.find(selectors.dialCode).text('+' + clickedElement.attr('data-dial-code'));

        changeCountryFlag(selectedWrapElement.find(selectors.countryFlag).nodes[0], inputElement.nodes[0]);
        updatePhonePlaceHolder();
    });

    Insider.eventManager.once(
        'input.country:toggle:' + camp.id, selectors.countryCodeSwitch, Insider.fns.debounce(function () {
            updatePhonePlaceHolder();
        }, 300)
    );
};

initialize();

Insider.eventManager.once('framelessInited' + camp.id, initialize);


