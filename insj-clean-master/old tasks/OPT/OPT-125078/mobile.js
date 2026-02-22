// Helpers - start
function removeNoCouponCodeClass(classes) {
    Insider.dom('.' + classes.sliderContainer + ' .' + classes.copyToClipboardButton)
        .removeClass(classes.copyToClipboardButton).addClass(classes.closeOnClick);
}
function setAfterClickText(element) {
    var afterClickText = Insider.dom(element).parents('.ins-preview-wrapper')
        .find('[data-after-click-text]').attr('data-after-click-text') || '';

    Insider.dom('.ins-element-editable', element).find('div, span').text(afterClickText);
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
                    .on('click.insGetCoupon', elements.submitButton,function () {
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
        css: 'https://assets.api.useinsider.com/css/third-party/ins-datepicker.css',
        js: 'https://assets.api.useinsider.com/js/third-party/ins-datepicker.js',
    };

    var construct = function () {
        changeFirsPageIndex();
        registerEvents();
        adjustProgressBarByLanguage();
        setDatePicker();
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

    Insider.eventManager.on('framelessInited' + camp.id, construct);
}
// Helpers - end
initWebSurveyQuestionnaire();

/* OPT-117394 START */
Insider.dom('.ins-notification-content-' + camp.id).css('border-radius', '0px', 'important');

Insider.dom('.ins-notification-content-' + camp.id + ' .ins-adaptive-button-container')
    .attr('style',
        'padding: 1em !important;' +
        'font-size: .813rem;' +
        'background-color: rgb(0, 0, 0) !important;' +
        'border-radius: 0px !important;' +
        'opacity: 1 !important;' +
        'font-family: "Open Sans", sans-serif !important;' +
        'color: rgb(255, 255, 255) !important;' +
        'text-align: center !important;' +
        'padding: 1em !important;' +
        'font-weight: 700 !important;' +
        'letter-spacing: 1px !important;'
    );

Insider.eventManager.once('touchend.send:custom:fields:' + camp.id, '.ins-adaptive-button-container', function () {
    var answerText = Insider.dom('.ins-survey-input textarea').val() || ''; /* OPT-125078 */
    var builderId = Insider.campaign.getBuilderIdByVariationId(camp.id);

    /* OPT-125078 START */
    if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
        Insider.__external.sendCustomGoal(builderId, 14, true);
    } else {
        Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
    }
    /* OPT-125078 END */

    if (answerText) { /* OPT-125078 */
        var payload = {
            campaign_id: camp.id,
            coupon_action: {
                type: 'none',
                email: '',
                coupon_code: ''
            },
            form_data: [
                {
                    id: '7406741596772',
                    options: [{
                        id: 'answer',
                        text: answerText, /* OPT-125078 */
                        type: 'text'
                    }],
                    type: 'text',
                    text: '¡NECESITAMOS TU AYUDA! Ayúdanos a mejorar',
                    required_question: 'false'
                }
            ],
            is_frameless: true,
            partner_doie: Insider.__external.PARTNER_DOIE,
            personalization_idoie: false,
            platform: Insider.browser.getPlatform(),
            source: window.location.href,
            uid: Insider.getUserId()
        };

        setTimeout(function () {
            Insider.request.post({
                url: 'https://carrier.useinsider.com/v2/form/save-questionnaire/' + Insider.partner.name,
                data: Insider.fns.stringify(payload),
                headers: {
                    'Content-Type': 'application/json',
                    'partner': Insider.partner.name
                },
                parse: true,
                success: function () {
                    Insider.dom('div#ins-survey-questionnaire').css('height', '63px', 'important');
                    Insider.dom('.ins-slider-container').css('height', '48px', 'important')
                        .css('transform', 'translate3d(-304px, 0px, 0px)');
                    Insider.dom('.ins-question-title').css('margin', '20px 20px 39px 20px', 'important')
                        .css('font-weight', '400', 'important');
                    Insider.dom('.ins-question-title > div').css('font-size', '12px', 'important');
                    Insider.dom('div[id^="wrap-close-button"]').css({
                        top: '17px',
                        right: '9px',
                    });

                    Insider.dom('div[data-element-name="Page 2"]').addClass('ins-active-slide');
                },
            });
        }, 1000);
    /* OPT-125078 START */
    } else {
        Insider.dom('.ins-required-text').css('display', 'block', 'important');
    }
    /* OPT-125078 END */
}, true);
/* OPT-117394 END */