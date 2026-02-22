// Helpers - start
function removeNoCouponCodeClass(classes) {
    sQuery('.' + classes.sliderContainer + ' .' + classes.copyToClipboardButton)
        .removeClass(classes.copyToClipboardButton).addClass(classes.closeOnClick);
}

function setAfterClickText(element) {
    var afterClickText = sQuery(element).parents('.ins-preview-wrapper')
        .find('[data-after-click-text]').attr('data-after-click-text') || '';

    sQuery('.ins-element-editable', element).find('div, span').text(afterClickText);
}

function initCouponCode() {
    var self = {};

    var mainWrapper = sQuery('.ins-preview-wrapper-' + camp.id);
    var elements = {
        insCouponButton: '.ins-coupon-button',
        clipboardButton: mainWrapper.find('.ins-element-copy-to-clipboard-button'),
        copyButton: mainWrapper.find('.ins-coupon-button'),
        insCopyToClipboard: '.ins-copy-to-clipboard',
        insCopyToClipboardButton: '.ins-element-copy-to-clipboard-button',
        helloBarWrapper: '.ins-hello-bar-inner',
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
            spApi.loadScript(Insider.__external.EITRI_URL + 'clipboard.min.js', self.setCopyButton);
        } else {
            self.setCopyButton();
        }
    };

    self.setEvents = function () {
        var clickEvent = 'click.insSideMenuCoupon';

        elements.clipboardButton.on(clickEvent, function () {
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
        return spApi.storageData(coupon) !== null;
    };

    self.useCoupon = function () {
        var couponCode = self.isCouponExist() ? spApi.storageData(coupon) : '';

        if (couponCode) {
            var couponContent = sQuery(elements.insCopyToClipboard, mainWrapper);

            elements.clipboardButton.attr('data-clipboard-text', couponCode);
            couponContent.html(couponContent.html().replace('@COUPONCODE', couponCode));
        }
    };

    self.getCoupon = function () {
        if (!spApi['insGetCoupon' + camp.id]) {
            spApi['insGetCoupon' + camp.id] = true;

            sQuery(document).trigger('getCoupon' + camp.id, self.useCoupon);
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
        css: spApi.staticUrl + 'css/third-party/ins-datepicker.css',
        js: spApi.staticUrl + 'js/third-party/ins-datepicker.js'
    };

    var construct = function () {
        changeFirsPageIndex();
        registerEvents();
        adjustProgressBarByLanguage();
        setDatePicker();
    };

    var changeFirsPageIndex = function () {
        if (sQuery(elements.sliderPage).length === 1) {
            sQuery(elements.sliderPage).attr('id', sQuery(elements.sliderPage).attr('id').replace('-1', '-0'));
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
            'ur_UR'
        ];

        sQuery(elements.progressBar)
            .toggleClass('ins-progress-bar-rtl', rightToLeftLangList.indexOf(spApi.getLang()) > -1);

        sQuery(elements.surveyWrapper)
            .toggleClass('ins-rtl-content', rightToLeftLangList.indexOf(spApi.getLang()) > -1);
    };

    var registerEvents = function () {
        var selectionRowInputSelector = wrapperSelector + ' ' + elements.selectionRowInput;

        sQuery(selectionRowInputSelector).unbind('change.selection-row-input').change(function () {
            var surveyInputs = sQuery(this).parents(elements.selectionContainer).find(elements.selectionRowInput);

            sQuery(surveyInputs).each(function () {
                sQuery(this)
                    .parents(elements.selectionRow)
                    .toggleClass('ins-survey-selection-checked', sQuery(this).is(':checked'));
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
        sQuery(elements.progressBar).attr('width', '0');
        sQuery(elements.firstPageBackButton).remove();

        if (!sQuery(elements.sliderPage).hasClass('ins-active-slide')) {
            sQuery(elements.firstPage).addClass('ins-active-slide');
        }

        setCouponStatus(true);
    } else {
        initCouponCode();
    }

    if (!sQuery(elements.sliderContainer + ' .' + elements.couponCode).exists()) {
        removeNoCouponCodeClass(classes);
    }

    if (Insider.dom(elements.dateElement).exists() && camp.id && typeof InsDatePicker === 'undefined') {
        Insider.request.script({ src: datePickerUrls.js, success: construct });
    } else {
        construct();
    }

    sQuery(document).on('framelessInited' + camp.id, construct);
}

// Helpers - end
initWebSurveyQuestionnaire();

/* OPT-100366 START */
Insider.eventManager.once('change.survey:input:' + camp.id,
    '.ins-preview-wrapper-' + camp.id + ' .ins-survey-selection-row input', function (event) {
        Insider.dom(event.target)
            .parents('.ins-element-question').find('[data-after-click-text="Next"] a').click();
    });
/* OPT-100366 END */

