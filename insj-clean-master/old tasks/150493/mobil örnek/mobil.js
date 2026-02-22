// Helpers - start
/**
 * @param {object} classes
 * @param {string} classes.sliderContainer
 * @param {string} classes.copyToClipboardButton
 * @param {string} classes.closeOnClick
 */

function removeNoCouponCodeClass(classes) {
    Insider.dom('.' + classes.sliderContainer + ' .' + classes.copyToClipboardButton)
        .removeClass(classes.copyToClipboardButton).addClass(classes.closeOnClick);}/**
 * @param {object} element
 */

function setAfterClickText(element) {
    var afterClickText = Insider.dom(element).parents('.ins-preview-wrapper')
        .find('[data-after-click-text]').attr('data-after-click-text') || '';

    Insider.dom('.ins-element-editable', element).find('div, span').text(afterClickText);}/**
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
 * @name initSurveyQuestionnaire
 * @function
 * @description main function to survey-questionnaire templates
 */

function initSurveyQuestionnaire() {
    var wrapperSelector = '.ins-preview-wrapper-' + camp.id;
    var selectors = {
        surveySection: '.ins-survey-selection-row',
        sliderPage: wrapperSelector + ' .ins-slider-page',
        dateElement: wrapperSelector + ' .ins-survey-datepicker > input',
        dateButton: wrapperSelector + ' .ins-survey-datepicker > svg',
        dateWrapper: '.ins-survey-datepicker',
    };
    var datePickerUrls = {
        css: Insider.__external.STATIC_URL + 'css/third-party/ins-datepicker.css',
        js: Insider.__external.STATIC_URL + 'js/third-party/ins-datepicker.js',
    };

    var initSurvey = function () {
        const classes = {
            sliderContainer: 'ins-slider-container',
            closeOnClick: 'ins-close-on-click',
            datePicker: 'ins-datepicker-' + camp.id,
            copyToClipboardButton: 'ins-element-copy-to-clipboard-button',
        };

        if (Insider.dom(selectors.sliderPage).length < 2) {
            Insider.dom(selectors.sliderPage)
                .attr('id', Insider.dom(selectors.sliderPage).attr('id').replace('-1','-0'));
        }

        Insider.eventManager.off('change.orientationchange', window).on('orientationchange', window, function () {
            var overlayElement = Insider.dom('#ins-frameless-overlay');

            setTimeout(function () {
                if (window.innerWidth > window.innerHeight &&
                    Insider.dom('.ins-prevent-landscape-variable').data('value') === 'none') {
                    overlayElement.css('display', 'none');
                } else {
                    overlayElement.css('display', 'block');
                }
            }, 100);
        });

        Insider.eventManager
            .off('change.selection-row-input', selectors.surveySection + ' input')
            .on('change.selection-row-input', selectors.surveySection + ' input', function () {
                var surveyInputs = Insider.dom(this).parents('.ins-survey-selection-container')
                    .find(selectors.surveySection + ' input');

                Insider.dom(surveyInputs).each(function (index, node) {
                    if (Insider.dom(node).is(':checked')) {
                        Insider.dom(node).parents(selectors.surveySection).addClass('ins-survey-selection-checked');
                    } else {
                        Insider.dom(node).parents(selectors.surveySection).removeClass('ins-survey-selection-checked');
                    }
                });
            });

        /**
         * @returns boolean
         */
        var isCouponCodePresent = function () {
            return Insider.dom(wrapperSelector + ' .ins-survey-coupon-code').exists();
        };

        /**
         * @returns {void}
         */
        var setDatePicker = function () {
            if (Insider.dom('.' + classes.datePicker).exists() || typeof InsDatePicker !== 'function' || camp.id === 0) {
                return;
            }

            Insider.dom('head').append(
                '<link id ="' + classes.datePicker + '" rel="stylesheet" ' +
                'href="' + datePickerUrls.css + '" type="text/css" />'
            );

            new InsDatePicker({
                field: Insider.dom(selectors.dateElement).nodes[0],
                format: 'DD.MM.YYYY',
                firstDay: 1,
                onSelect: function () {
                    this._o.field.value = this.formatDate();
                }
            });

            Insider.eventManager.off('click.ins:date-button' + camp.id)
                .on('click.ins:date-button' + camp.id, selectors.dateButton, function () {
                    Insider.dom(this).parents(selectors.dateWrapper).find('input').click();
                });
        };

        if (camp.id === 0) {
            if (!Insider.dom(selectors.sliderPage).hasClass('ins-active-slide')) {
                Insider.dom(selectors.sliderPage + ':first').addClass('ins-active-slide');
            }

            setCouponStatus(true);
        } else {
            initCouponCode();
            setDatePicker();

            if (!isCouponCodePresent()) {
                removeNoCouponCodeClass(classes);
            }
        }
    };

    if (Insider.dom(selectors.dateElement).exists() && camp.id && typeof InsDatePicker === 'undefined') {
        Insider.request.script({ src: datePickerUrls.js, success: initSurvey });
    } else {
        initSurvey();
    }

    Insider.eventManager.on('framelessInited' + camp.id, initSurvey);}// Helpers - end
initSurveyQuestionnaire();

/* OPT-144101 START */
((self) => {
    'use strict';

    const storageName = `sp-camp-${ camp.id }`;
    const campaignStorage = Insider.storage.localStorage.get(storageName);
    const segmentStorage = 'ins-segment-values-144101';
    const urlStorageName = 'ins-visited-pages-144101';
    const storedUrls = Insider.storage.localStorage.get(urlStorageName) || [];
    const healthUrl = '/th/article/health';
    const taxUrl = '/th/article/tax';
    const mainWrapperSelector = `.ins-preview-wrapper-${ camp.id }`;
    const closedCountStorageName = `ins-closed-count-${ camp.id }`;

    const selectors = {
        surveyPages: `${ mainWrapperSelector } .ins-element-content:has(.ins-survey-holder)`,
        lastButton: `${ mainWrapperSelector } #link-button-9158957407143`,
        lastButtonSurveyChecked: `${ mainWrapperSelector } #ins-question-9158957407143 .ins-survey-selection-checked`,
        closeButton: `${ mainWrapperSelector } .ins-element-close-button:eq(1)`,
        adaptiveButton: `${ mainWrapperSelector } .ins-element-editable.ins-adaptive-button`,
        checkedInput: `${ mainWrapperSelector } .ins-survey-selection-checked input`,
        surveyHolder: '.ins-survey-holder',
        sliderPage: '.ins-slider-page',
        fourthOption: `${ mainWrapperSelector } [data-element-name="Page 1"] .ins-survey-selection-row:eq(3)`,
        fifthOption: `${ mainWrapperSelector } [data-element-name="Page 1"] .ins-survey-selection-row:eq(4)`,
        firstCloseButton: `${ mainWrapperSelector } #wrap-close-button-1502352480980`,
    };

    self.init = () => {
        setTimeout(() => {
            self.reset();
            self.hideSomeOptions();
            self.heightReCalculation();
            self.setEvents();
        }, 1000);
    };

    self.reset = () => {
        const { surveyPages, surveyHolder, sliderPage } = selectors;

        Insider.dom(surveyPages).accessNodes(($element) => {
            const surveyStyleClearRegex = /max-height:[^;]+;|overflow:[^;]+;/g;
            const overflowClearRegex = /overflow:[^;]+;/g;
            const $surveyWrapper = Insider.dom($element).find(surveyHolder);
            const $surveyWrapperElement = Insider.dom(`${ $surveyWrapper }:eq(0)`);
            const $sliderPageElement = Insider.dom($surveyWrapper).parent(sliderPage);
            const currentElementStyle = ($surveyWrapperElement.attr('style', surveyStyleClearRegex));
            const currentSliderStyle = ($sliderPageElement.attr('style', overflowClearRegex));

            $sliderPageElement.removeAttr('style');
            $surveyWrapperElement.removeAttr('style');

            $sliderPageElement.attr('style', currentSliderStyle);
            $surveyWrapperElement.attr('style', currentElementStyle);
        });
    };

    self.hideSomeOptions = () => {
        const { fourthOption, fifthOption } = selectors;

        if (storedUrls.includes(healthUrl) || storedUrls.includes(taxUrl)) {
            const indexOfHealth = storedUrls.lastIndexOf(healthUrl);
            const indexOfTax = storedUrls.lastIndexOf(taxUrl);

            indexOfHealth > indexOfTax &&
                Insider.dom(`${ fourthOption }, ${ fifthOption }`).css('display', 'none', 'important');
        }
    };

    self.heightReCalculation = () => {
        const { surveyPages, surveyHolder, sliderPage } = selectors;

        const windowHeight = window.innerHeight;
        const isLandscape = windowHeight < window.innerWidth;

        Insider.dom(surveyPages).accessNodes(($element, index) => {
            let totalHeight = 40;
            const $surveyElement = Insider.dom($element);
            const maxWrapperHeight = (windowHeight - 40);

            $surveyElement.find(' > div').accessNodes(($divElement) => {
                totalHeight += Insider.dom($divElement).height();
            });

            totalHeight += (index > 1 && index < 12) ? 10 : 0;

            if (maxWrapperHeight < totalHeight) {
                const $surveyWrapper = $surveyElement.find(surveyHolder);

                if (isLandscape) {
                    $surveyWrapper.parents(sliderPage).css('overflow', 'auto');
                } else {
                    const nearElementsTotalHeight = totalHeight - $surveyWrapper.height();
                    const newSurveyHolderHeight = (2 * maxWrapperHeight) - nearElementsTotalHeight - totalHeight - 25;

                    Insider.dom($surveyWrapper).css({
                        'max-height': `${ newSurveyHolderHeight }px`,
                        'overflow': 'auto'
                    });
                }
            }
        });
    };

    self.setEvents = () => {
        const { firstCloseButton, lastButton, lastButtonSurveyChecked, closeButton, adaptiveButton,
            checkedInput } = selectors;

        Insider.eventManager.once(`click.close:button:${ camp.id }`, firstCloseButton, () => {
            setTimeout(() => {
                Insider.storage.localStorage.set({
                    name: storageName,
                    value: campaignStorage
                });
            }, 1500);
        });

        Insider.eventManager.once(`orientationchange.turn:screen:${ camp.id }`, window, () => {
            setTimeout(() => {
                self.reset();
                self.heightReCalculation();
            }, 500);
        });

        Insider.eventManager.once(`touchend.click:button:${ camp.id }`, lastButton, () => {
            Insider.dom(lastButtonSurveyChecked).exists() && setTimeout(() => {
                Insider.storage.localStorage.set({
                    name: closedCountStorageName,
                    value: 2,
                    expires: 365
                });

                Insider.dom(closeButton).click();
            }, 3000);
        });

        Insider.eventManager.once(`touchend.adaptive:button:${ camp.id }`, adaptiveButton, () => {
            let checkedValues = [];

            setTimeout(() => {
                Insider.dom(checkedInput).accessNodes(($checkedElement) => {
                    checkedValues = [...checkedValues, $checkedElement.value];
                });

                Insider.storage.localStorage.set({
                    name: segmentStorage,
                    value: checkedValues.join(',')
                });
            }, 1000);
        });
    };

    self.init();
})({});
/* OPT-144101 END */



