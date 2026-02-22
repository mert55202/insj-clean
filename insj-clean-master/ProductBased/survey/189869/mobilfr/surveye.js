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
        /* OPT-189869 START */
        selectionRowInput: '.ins-survey-selection-row input',
        otherInput: `${ wrapperSelector } .ins-other-text`,
        otherCheckbox: `${ wrapperSelector } .ins-survey-selection-row > input[data-other-option="true"]`,
        customOtherInput: `${ wrapperSelector } .ins-custom-other-input`
        /* OPT-189869 END */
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
            /* OPT-189869 START */
            customOtherInput: 'ins-custom-other-input',
            hide: 'ins-custom-hide'
            /* OPT-189869 END */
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

        /* OPT-189869 START */
        const { selectionRowInput, otherCheckbox, otherInput, customOtherInput } = selectors;
        const { customOtherInput: customOtherInputClass, hide } = classes;

        Insider.eventManager.once(`click.select:input:${ camp.id }`, selectionRowInput, () => {
            if (Insider.dom(otherCheckbox).is(':checked') && !Insider.__external.isCustomOtherTextAdded189869) {
                Insider.fns.onElementLoaded(otherInput, ($otherInput) => {
                    const textAreaHtml =
                    `<textarea class="${ customOtherInputClass }" 
                    placeholder="${ $otherInput.attr('placeholder') }"></textarea>`;

                    $otherInput.addClass(hide).after(textAreaHtml);

                    Insider.__external.isCustomOtherTextAdded189869 = true;
                }).listen();
            } else {
                Insider.dom(customOtherInput).remove();

                Insider.__external.isCustomOtherTextAdded189869 = false;
            }
        });

        Insider.eventManager.once(`input.post:other:input:${ camp.id }`, customOtherInput, () => {
            Insider.dom(otherInput).val(Insider.dom(customOtherInput).val());
        });
        /* OPT-189869 END */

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








