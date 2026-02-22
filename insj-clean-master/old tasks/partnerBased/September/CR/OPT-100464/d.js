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
function initSurveyQuestionnaire() {
    var initSurvey = function () {
        var wrapperSelector = '.ins-preview-wrapper-' + camp.id;
        var selectors = {
            surveySection: '.ins-survey-selection-row',
            sliderPage: wrapperSelector + ' .ins-slider-page',
        };
        const classes = {
            sliderContainer: 'ins-slider-container',
            closeOnClick: 'ins-close-on-click',
            datePicker: 'ins-datepicker-' + camp.id,
            copyToClipboardButton: 'ins-element-copy-to-clipboard-button',
        };

        if (sQuery(selectors.sliderPage).length < 2) {
            sQuery(selectors.sliderPage).attr('id', sQuery(selectors.sliderPage).attr('id').replace('-1', '-0'));
        }

        sQuery(window).unbind('change.orientationchange').on('orientationchange', function () {
            var overlayElement = sQuery('#ins-frameless-overlay');

            setTimeout(function () {
                if (window.innerWidth > window.innerHeight &&
                    sQuery('.ins-prevent-landscape-variable').data('value') === 'none') {
                    overlayElement.css('display', 'none');
                } else {
                    overlayElement.css('display', 'block');
                }
            }, 100);
        });

        sQuery(selectors.surveySection + ' input').unbind('change.selection-row-input').change(function () {
            var surveyInputs = sQuery(this).parents('.ins-survey-selection-container')
                .find(selectors.surveySection + ' input');

            sQuery(surveyInputs).each(function () {
                if (sQuery(this).is(':checked')) {
                    sQuery(this).parents(selectors.surveySection).addClass('ins-survey-selection-checked');
                } else {
                    sQuery(this).parents(selectors.surveySection).removeClass('ins-survey-selection-checked');
                }
            });
        });

        /* OPT-100366 START */
        Insider.eventManager.once('change.survey:input:' + camp.id,
            selectors.surveySection + ' input', function (event) {
                Insider.dom(event.target)
                    .parents('.ins-element-question').find('[data-after-click-text="Next"] a').click();
            });
        /* OPT-100366 END */

        /**
         * @returns boolean
         */
        var isCouponCodePresent = function () {
            return sQuery(wrapperSelector + ' .ins-survey-coupon-code').exists();
        };

        if (camp.id === 0) {
            if (!sQuery(selectors.sliderPage).hasClass('ins-active-slide')) {
                sQuery(selectors.sliderPage + ':first').addClass('ins-active-slide');
            }

            setCouponStatus(true);
        } else {
            initCouponCode();

            if (!isCouponCodePresent()) {
                removeNoCouponCodeClass(classes);
            }
        }
    };

    initSurvey();

    sQuery(document).on('framelessInited' + camp.id, initSurvey);
}
// Helpers - end
initSurveyQuestionnaire();
