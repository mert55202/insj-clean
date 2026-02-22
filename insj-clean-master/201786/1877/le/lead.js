// Helpers - start
// eslint-disable-next-line prefer-arrow-callback
(() => {
    const entryPointId = 'ins-choice-element-logic';
    const rootPath = `${Insider.__external.EITRI_URL}eitri-ts`;
    const isOnActionBuilder = camp.id === 0;
    const platformMapping = { web: '0', mobile: '1', tablet: '2' };

    /**
     * @returns {object}
     */
    const getCampaign = () => {
        if (isOnActionBuilder) {
            return camp;
        }

        if (window.InsiderTemplateInfo) {
            return window.InsiderTemplateInfo;
        }

        return Insider.campaign.get(camp.id);
    };

    const campaign = getCampaign();

    /**
     * @param {string} id
     * @returns {string}
     */
    const getPlatformSelector = id => {
        if (isOnActionBuilder) {
            return `#${id}`;
        }

        const platform = Insider.browser.getPlatform();
        const selector = id.slice(0, -1);

        return `#${selector}${platformMapping[platform]}`;
    };

    /**
     * @param {Array<object>} options
     * @param {string} platformSuffix
     * @returns {Array}
     */
    const findPlatformOptions = (options, platformSuffix) => {
        const availableTypes = ['single-choice', 'multi-choice'];

        return options.filter(option => availableTypes.includes(option.type)
            && option.elementId?.endsWith(platformSuffix));
    };

    /**
     * @param {object} campaignToUse
     * @returns {void}
     */
    const setActionBuilderOptionsToCampaign = campaignToUse => {
        if (campaignToUse.options) {
            return;
        }

        const options = window.Insider.__external.choiceElementAPI?.store.campaigns[0]?.options;
        const flatOptions = Object.values(options ?? {}).flat();

        campaignToUse.options = flatOptions || [];
    };

    /**
     * @param {object} campaignToUse
     * @returns {object}
     */
    const setOptionsToCampaign = campaignToUse => {
        if (isOnActionBuilder || !campaignToUse.options) {
            setActionBuilderOptionsToCampaign(campaignToUse);

            return campaignToUse;
        }

        const platform = Insider.browser.getPlatform();
        const platformSuffix = platformMapping[platform];
        const platformOptions = findPlatformOptions(campaignToUse.options, platformSuffix);

        if (platformOptions.length > 0) {
            campaignToUse.options.forEach((option, index) => {
                option.variationId = camp.id;
                option.id = option.elementId + index;
            });

            campaignToUse.options = platformOptions;

            return campaignToUse;
        }

        campaignToUse.options.forEach((option, index) => {
            const baseId = option.elementId.slice(0, -1);

            option.elementId = `${baseId}${platformSuffix}`;
            option.variationId = camp.id;
            option.id = option.elementId + index;
        });

        return campaignToUse;
    };

    const initAPI = () => {
        window.Insider.__external.choiceElementAPI?.init(setOptionsToCampaign(campaign));
        window.Insider.__external.choiceElementAPI?.setRootPath(rootPath);

        if (campaign.options) {
            const optionElements = Object.keys(
                window.Insider.__external.choiceElementAPI?.store.campaigns[campaign.id].options
            );

            for (const elementId of optionElements) {
                Insider.__external.choiceElementAPI?.onDOMUpdated(
                    camp.id,
                    getPlatformSelector(elementId)
                );
            }
        }

        if (isOnActionBuilder) {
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

    document.head.appendChild(script);
})();
/**
 * @param {boolean} [clear]
 * @returns {void}
 */
async function adjustHeightForAutoFit(clear = false) {
    /**
     * @param {() => boolean} conditionFn
     * @param {number} interval
     * @param {number} timeout
     * @returns {Promise<true>}
     */
    function waitForEvaluation (conditionFn, interval = 100, timeout = 10000) {
        return new Promise((resolve, reject) => {
            const startTime = Date.now();
            /**
             * @returns {void}
             */
            const check = () => {
                try {
                    if (conditionFn()) {
                        resolve(true);
                        return;
                    }
                    if (Date.now() - startTime >= timeout) {
                        reject(new Error('Condition not met within timeout'));
                        return;
                    }
                    setTimeout(check, interval);
                } catch (err) {
                    /** @type {Error} */
                    const error = /** @type {Error} */ (err);
                    reject(new Error(`Condition function threw an error: ${error.message}`));
                }
            };
            check();
        });
    }

    const previewWrapper = '.ins-preview-wrapper-' + camp.id;
    const contentSelector = `${previewWrapper} [data-platform]:visible`;
    const scrollableClass = 'ins-scrollable';
    const isMobileApp = Insider.dom('[data-template-settings]').exists();
    const isOnActionBuilder = camp.id === 0;
    const types = {
        mobile: '#{{mobileHeight.value}}',
        tablet: '#{{tabletHeight.value}}',
        web: '#{{webHeight.value}}',
    };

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

    const updateScrollability = () => {
        // @ts-ignore
        adjustHeightForAutoFit.templateAdded = true;

        const content = Insider.dom(contentSelector).getNode(0);
        const container = Insider.dom(previewWrapper).getNode(0);

        if (!content || !container) {
            return;
        }

        if (content.clientHeight > container.clientHeight) {
            container.classList.add(scrollableClass);
        } else if (clear) {
            container.classList.remove(scrollableClass);
        }
    };

    if (isMobileApp && !isOnActionBuilder) {
        const container = Insider.dom(previewWrapper).getNode(0);

        if (!container) {
            return;
        }

        await waitForEvaluation(() => container.clientHeight !== 0);

        // @ts-ignore
        if (adjustHeightForAutoFit.templateAdded) {
            updateScrollability();
        } else {
            setTimeout(updateScrollability, 700);
        }
    } else {
        Insider.fns.onElementLoaded(contentSelector, updateScrollability).listen();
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
        } else {
            Insider.__external.InsResponsiveDropdown(id);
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
        submitButton: '[id^="link-button-"]',
        slideContainer: '.ins-slider-container',
        giftWrapper: '.ins-responsive-pick-a-gift__gifts',
        selectedGift: '.ins-responsive-pick-a-gift__gift.selected',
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

                        const isPickAGift = Insider.dom(elements.giftWrapper).exists();
                        const isGiftSelectionValid = (isPickAGift &&  Insider.dom(elements.selectedGift).exists())
                            || !isPickAGift;

                        if (!mainWrapper.find(elements.inputError).exists()
                            && !mainWrapper.find(elements.checkboxError).exists()
                            && mainWrapper.find(elements.insCopyToClipboard).exists()
                            && isGiftSelectionValid
                        ) {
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
            MEMORY_CARD: '.ins-memory-card',
            CARD_BACK_FACE: '.ins-card-back-face',
            CARD_FRONT_FACE: '.ins-card-front-face',
            PLAY_AGAIN_WRAPPER: '.ins-play-again-wrapper',
            SCRATCH_OVERLAY: '.ins-scratch-overlay',
            SCRATCH_CONTENT: '.ins-scratch-content',
            CHOICE_CONTAINER: '.ins-choice-container',
            SCRATCH_COUPON: '.ins-scratch-coupon',
        },
        classes: {
            SELECT_BOX_CONTAINER: 'ins-select-box-container',
        },
        types: {
            MULTIPLE_MENU_ELEMENT_TYPES: /input|option|button|ins-dynamic-phone|ins-select-box-container|ins-wrap-scratch|ins-memory-game-folder|ins-dynamic-email/,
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
        const isMemoryCardV2 = Insider.dom(mainSelector).find(selectors.MEMORY_CARD)?.exists();
        const isScratchCard = Insider.dom(mainSelector).find(selectors.SCRATCH_CARD).exists();
        const isChoice = mainSelector.includes('choice');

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

                if (isMemoryCardV2) {
                    return {
                        'ins-memory-game-folder': `#${uid} ${selectors.CARD_BACK_FACE}`,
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
            case 'revealed':
                return `${mainSelector} ${selectors.SCRATCH_CONTENT}`;

            case 'face_down':
                return `${mainSelector} ${selectors.CARD_BACK_FACE}`;
            case 'face_up':
                return `${mainSelector} ${selectors.CARD_FRONT_FACE}`;
            case 'play_again':
                return `${mainSelector} ${selectors.PLAY_AGAIN_WRAPPER}`;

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

                if (isChoice) {
                    const containerID = Insider.dom(mainSelector).closest(selectors.CHOICE_CONTAINER).attr('id');

                    return {
                        text: `#${containerID} [class*="error"]`,
                        checkbox: `#${containerID} [class*="error"]`,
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
            'revealed',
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
                    const isChoice = config.uid.includes('choice');

                    if (isChoice) {
                        errorSelector = `#${config.uid} .ins-choice-container [class*="error"]`;
                    }

                    cssConfig[errorSelector] = convertFontStyle(value['error-message']);
                }

                if (value['coupon-settings']) {
                    const couponSelector = `.ins-preview-wrapper-${campId} #${config.uid} ${selectors.SCRATCH_COUPON}`;

                    cssConfig[couponSelector] = value['coupon-settings'];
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
        announcer: '.ins-countdown-announcer',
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

        $countdownContent.attr('aria-hidden', 'true');
        $countdownContent.children().attr('aria-hidden', 'true');

        const $accessibilityAnnouncer = Insider.dom('<div>').attr({
            'aria-live': 'assertive',
            'aria-atomic': 'true',
            'class': 'ins-countdown-announcer',
            'style': 'position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;',
        });

        Insider.dom(enums.announcer).remove();

        $countdownContent.after($accessibilityAnnouncer);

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

                if (!isStarted || values.seconds % 30 === 0) {
                    const $announcer = Insider.dom(enums.announcer);

                    $announcer.html('').text(`Countdown: ${result}`);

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
            const $closest = $element.closest('div');
            const isCloseButton = $closest.attr('id') && $closest.attr('id').indexOf('close-button-') !== -1
                && $closest.closest('.ins-element-close-button').length > 0;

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
    })}// eslint-disable-next-line prefer-arrow-callback
async function phoneInputMask () {
    /**
     * @type {Record<string, any>}
     */
    const phoneMasks = {};
    const scriptsEnums = {
        utils: `${Insider.__external.EITRI_URL}ins-utils.js`,
        mask: `${Insider.__external.EITRI_URL}ins-mask.js`,
        css: `${Insider.__external.EITRI_URL}phone-country-flag.min.css`,
    };
    const selectors = {
        phoneInput: 'input[inputtype="phone-input"]',
        scriptStyleId: '#ins-phone-country-flag-style',
    };

    /**
     * @param {{ id: string, url: string }} props
     * @returns {Promise<Event|OnErrorEventHandler>}
     */
    const callScript = props => new Promise((resolve, reject) => {
        const $script = document.createElement('script');

        $script.id = props.id;
        $script.src = props.url;
        $script.async = true;
        $script.onload = resolve;
        $script.onerror = reject;

        document.head.append($script);
    });

    /**
     * @returns {Promise<void>}
     */
    const loadPhoneScripts = async () => {
        const requests = [];

        if (!Insider.dom(selectors.scriptStyleId).exists()) {
            Insider.dom('head').append(`<link id="ins-phone-country-flag-style" rel="stylesheet" href="${
                scriptsEnums.css}" type="text/css" />`);
        }

        if (!Insider.dom('#ins-mask-script').exists()) {
            requests.push(callScript({
                id: 'ins-mask-script',
                url: scriptsEnums.mask,
            }));
        }

        if (!Insider.dom('#ins-utils-script').exists()) {
            requests.push(callScript({
                id: 'ins-utils-script',
                url: scriptsEnums.utils,
            }));
        }

        await Promise.all(requests);
    };

    /**
     * @param {Element} element
     * @returns {void}
     */
    const setInputMask = element => {
        if (Insider.dom(element).val() !== '') {
            return;
        }

        const maskOptions = {
            mask: '',
            overwrite: true,
        };

        if (phoneMasks[element.id]) {
            phoneMasks[element.id].destroy();
        }

        // eslint-disable-next-line new-cap
        phoneMasks[element.id] = window.InsiderIMask(element, maskOptions);
    };

    /**
     * @param {Element} element
     * @returns {void}
     */
    const maskInputHolder = element => {
        setInputMask(element);

        phoneMasks[element.id].updateOptions({
            mask: Insider.dom(element).attr('placeholder')?.replace(/[1-9]/g, '0'),
        });
    };

    /**
     * @returns {Promise<void>}
     */
    const initializePhoneMasks = async () => {
        await loadPhoneScripts();

        Insider.dom(selectors.phoneInput).each((_, element) => {
            maskInputHolder(element);

            element.addEventListener('animationend', e => {
                if (e.animationName.includes('onAutoFillStart')) {
                    maskInputHolder(element);
                }
            });
        });

        Insider.eventManager.once(`focus.on:phone:input:${camp.id}`, selectors.phoneInput, function () {
            maskInputHolder(Insider.dom(this).nodes[0]);
        });
    };

    await initializePhoneMasks();}// Helpers - end
'use strict';

const previewWrapper = `.ins-preview-wrapper-${camp.id}`;
const selectors = {
    phoneCountryCodeList: `${previewWrapper} .ins-phone-country-code-list`,
    layoutWrapper: `${previewWrapper} .ins-responsive-banner-layout-container:visible .ins-layout-wrapper,${
        previewWrapper} .ins-responsive-banner-layout-container:visible a.ins-element-link [data-href]`,
};
const classes = {
    displayNone: 'ins-display-none',
};
const isOnApi = camp.id !== 0;
/**
 * @type {{ wrapper:string; redirectLink?:string; newTab?:string|boolean; }[]}
 */
const redirectList = [];

/**
 * @returns {Promise<void>}
 */
const initialize = async () => {
    initializeDropdown(camp.id);
    handleLabelClickEvent();
    applyCloseButtonSettings();
    setCountdownTextPadding();

    if (!isOnApi) {
        applyMultipleSettings(camp.id, camp.formConfig);
    }

    initCouponCode();
    countdown(previewWrapper);
    setAllRedirectLink();

    Insider.dom(selectors.phoneCountryCodeList).addClass(classes.displayNone);

    setEvents();
    updatePlaceholder(); /* OPT-201786 */
    adjustHeightForAutoFit();
    await phoneInputMask();


};

/**
 * @returns {void}
 */
const setAllRedirectLink = () => {
    Insider.dom(selectors.layoutWrapper).each((key, element) => {
        const $that = Insider.dom(element);
        const redirectObject = {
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
const callManageRedirect = () => {
    redirectList.forEach(value => {
        manageRedirect({
            wrapper: value.wrapper,
            redirectLink: value.redirectLink,
            newTab: value.newTab,
        });
    });
};

/* OPT-201786 START */
const { countryFlag, listCountry, phoneInput } = {
    countryFlag: '.ins-country-flag',
    listCountry: '.ins-list-country',   
    phoneInput: '   ',
};

const updatePlaceholder = () => {
    setTimeout(() => {
        Insider.dom(phoneInput).prop('placeholder', 'Điện thoại liên hệ');
    }, 500);
};
/* OPT-201786 END */

/**
 * @returns {void}
 */
const setEvents = () => {
    Insider.eventManager.once(
        `transitionstart.watch:slide${camp.id}`,
        `${previewWrapper} .ins-slider-container`,
        () => adjustHeightForAutoFit(true)
    );

    /* OPT-201786 START */
    Insider.eventManager.once(`mousedown.country:code:list:${ camp.id }`, listCountry, ({currentTarget}) => {
        Insider.dom(countryFlag).text(Insider.dom(currentTarget).data('country-name').toUpperCase());
        /*updatePlaceholder();*/
    });

    /*Insider.eventManager.once(`focus.phone:input::${ camp.id }`, phoneInput, ({currentTarget}) => {
        Insider.dom(currentTarget).val('').removeAttr('placeholder');
    }); 

    Insider.eventManager.once(`focusout.country:code:list:${ camp.id }`, phoneInput, ({currentTarget}) => {
        if (Insider.dom(currentTarget).val() === '') {
            updatePlaceholder();
        }
    });*/
    /* OPT-201786 END */
};

initialize();

Insider.eventManager.once('framelessInited' + camp.id, initialize);








