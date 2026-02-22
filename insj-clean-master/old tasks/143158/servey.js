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
                $couponButton = $this;
            }

            $this.text(afterClickText);

            $couponButton
                .attr('style', $couponButton.attr('style') + '; background-color: ' + backgroundColor + ' !important;');
        });
        /* OPT-143158 START */
        const selectors = {
            wrapper: `.ins-preview-wrapper-${ camp.id }`,
            linearInput: '[name="ins-linear-radio"]',
            optionInput: '[name="ins-option"]',
            collapse: '.ins-custom-collapse',
            customCollapse: '.ins-custom-collapse-title',
            filledStar: '.ins-filled-star',
            customArrow: '.ins-custom-arrow',
            questionElement: '.ins-element-question',
            questionTitle: '.ins-question-title div',
        };

        const { wrapper, linearInput, optionInput, filledStar, questionElement, questionTitle, customCollapse, collapse,
            customArrow } = selectors;

        Insider.eventManager.once(`click.radio:star:${ camp.id }`, `${ wrapper }  ${ linearInput }`, () => {
            const selectedStar = Insider.dom(linearInput).checked().val();

            Insider.dom(filledStar).addClass('ins-hidden');

            Insider.dom(filledStar).each((index) => {
                if (index < selectedStar) {
                    Insider.dom(`${ filledStar }:eq(${ index })`).removeClass('ins-hidden');
                }
            });
        });

        Insider.eventManager.once(`click.collapse:title:${ camp.id }`,
            `${ wrapper } ${ customCollapse }`, () => {

                Insider.dom(collapse).toggleClass('ins-hidden');
                Insider.dom(customArrow).toggleClass('ins-rotate-image');

            });

        Insider.eventManager.off('click', `${ wrapper } input[id*="ins-option"]`);

        Insider.eventManager.once(`change.input:post${ camp.id }`,
            `${ optionInput },${ linearInput }`, () => {
                const starInput = Insider.dom(linearInput).checked();
                const ageInput = Insider.dom(optionInput).checked();

                if (starInput.val() && ageInput.val()) {
                    Insider.dom(wrapper).css('display', 'none');
                    Insider.campaign.info.storeJoinLog(camp.id);
                    Insider.utils.opt.sendCustomGoal(2109, 164, true);

                    const payload = {
                        is_frameless: true,
                        form_data: [
                            {
                                type: 'linear',
                                id: '7406741596773',
                                text: Insider.dom(starInput).closest(questionElement).find(questionTitle).text().trim(),
                                options: [
                                    {
                                        id: '7406741596773',
                                        text: `${ starInput.val() }-star`,
                                        type: 'radio',
                                    }
                                ],
                                questionId: 7406741596773,
                                required_question: 'true'
                            },
                            {
                                type: 'single',
                                id: '1700338269008',
                                text: Insider.dom(ageInput).closest(questionElement).find(questionTitle).text().trim(),
                                options: [
                                    {
                                        id: '1700338269008',
                                        text: ageInput.val(),
                                        type: 'radio',
                                    }
                                ],
                                questionId: 1700338269008,
                                required_question: 'true'
                            },
                        ],
                        uid: Insider.getUserId(),
                        campaign_id: camp.id,
                        source: window.location.href,
                        coupon_action: {
                            type: 'none',
                            email: '',
                            coupon_code: ''
                        },
                        partner_doie: false,
                        personalization_idoie: false,
                        platform: Insider.browser.getPlatform(),
                    };

                    Insider.request.post({
                        url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ Insider.partner.name }`,
                        headers: {
                            'Content-Type': 'application/json',
                            'partner': Insider.partner.name,
                        },
                        parse: true,
                        data: Insider.fns.stringify(payload),
                        error: (xhr) => {
                            Insider.logger.log(xhr.response);
                        }
                    });
                }
            });
        /* OPT-143158 END */
    };

    /* ${ camp.id }*,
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
 * @description main function to web-survey-questionnaire templates
 */

function initWebSurveyQuestionnaire() {
    var wrapperSelector = '.ins-preview-wrapper-' + camp.id;
    var elements = {
        sliderPage: wrapperSelector + ' .ins-slider-page',
        progressBar: wrapperSelector + ' .ins-progress-bar-wrapper',
        firstPage: wrapperSelector + ' .ins-slider-page:first',
        selectionRowInput: '.ins-survey-selection-row input',
        selectionContainer: '.ins-survey-selection-container',
        selectionRow: '.ins-survey-selection-row',
        surveyWrapper: wrapperSelector + ' #ins-survey-questionnaire',
        firstPageBackButton: wrapperSelector + ' div[data-element-name="Page 1"] .ins-back-button',
        sliderContainer: wrapperSelector + ' .ins-slider-container',
        couponCode: 'ins-survey-coupon-code',
        dateElement: wrapperSelector + ' input[ins-date="true"]',
        dateButton: wrapperSelector + ' #ins-date-button',
        dateWrapper: '.ins-survey-datepicker',
    };
    var classes = {
        sliderContainer: 'ins-slider-container',
        closeOnClick: 'ins-close-on-click',
        datePicker: 'ins-datepicker-' + camp.id,
        copyToClipboardButton: 'ins-element-copy-to-clipboard-button',
    };
    var datePickerUrls = {
        css: Insider.__external.STATIC_URL + 'css/third-party/ins-datepicker.css',
        js: Insider.__external.STATIC_URL + 'js/third-party/ins-datepicker.js',
    };

    var construct = function () {
        changeFirsPageIndex();
        registerEvents();
        adjustProgressBarByLanguage();
        setDatePicker();
        
        Insider.dom('.ins-notification-content').css('border-raidus', '20px', 'important')
    };

    var changeFirsPageIndex = function () {
        if (Insider.dom(elements.sliderPage).length === 1) {
            Insider.dom(elements.sliderPage)
                .attr('id', Insider.dom(elements.sliderPage).attr('id').replace('-1', '-0'));
        }
    };

    var adjustProgressBarByLanguage = function () {
        var rightToLeftLangList = [
            'ar_AE',
            'ar_AR',
            'ar_EG',
            'ar_ME',
            'ar_SA',
            'fa_FA',
            'ur_UR',
        ];
        var isRTL = rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) > -1;

        Insider.dom(elements.progressBar).toggleClass('ins-progress-bar-rtl', isRTL);

        Insider.dom(elements.surveyWrapper).toggleClass('ins-rtl-content', isRTL);
    };

    var registerEvents = function () {
        var selectionRowInputSelector = wrapperSelector + ' ' + elements.selectionRowInput;

        Insider.eventManager
            .off('change.selection-row-input', selectionRowInputSelector)
            .on('change.selection-row-input', selectionRowInputSelector, function () {
                var surveyInputs = Insider.dom(this).parents(elements.selectionContainer).find(elements.selectionRowInput);

                Insider.dom(surveyInputs).each(function (index, node) {
                    Insider.dom(node)
                        .parents(elements.selectionRow)
                        .toggleClass('ins-survey-selection-checked', Insider.dom(node).is(':checked'));
                });
            });
    };

    var setDatePicker = function () {
        if (Insider.dom('.' + classes.datePicker).exists() || typeof InsDatePicker !== 'function' || camp.id === 0) {
            return false;
        }

        Insider.dom('head').append(
            '<link id ="' + classes.datePicker + '" rel="stylesheet" ' +
            'href="' + datePickerUrls.css + '" type="text/css" />'
        );

        new InsDatePicker({
            field: Insider.dom(elements.dateElement).nodes[0],
            format: 'MM/DD/YYYY',
            firstDay: 1,
            onSelect: function () {
                this._o.field.value = this.formatDate();
            }
        });

        Insider.eventManager.off('click.ins:date-button' + camp.id)
            .on('click.ins:date-button' + camp.id, elements.dateButton, function () {
                Insider.dom(this).parents(elements.dateWrapper).find('input').click();
            });
    };

    if (camp.id === 0) {
        Insider.dom(elements.progressBar).attr('width', '0');
        Insider.dom(elements.firstPageBackButton).remove();

        if (!Insider.dom(elements.sliderPage).hasClass('ins-active-slide')) {
            Insider.dom(elements.firstPage).addClass('ins-active-slide');
        }

        setCouponStatus(true);
    } else {
        initCouponCode();
    }

    if (!Insider.dom(elements.sliderContainer + ' .' + elements.couponCode).exists()) {
        removeNoCouponCodeClass(classes);
    }

    if (Insider.dom(elements.dateElement).exists() && camp.id && typeof InsDatePicker === 'undefined') {
        Insider.request.script({ src: datePickerUrls.js, success: construct });
    } else {
        construct();
    }

    Insider.eventManager.on('framelessInited' + camp.id, construct);}// Helpers - end
initWebSurveyQuestionnaire();


