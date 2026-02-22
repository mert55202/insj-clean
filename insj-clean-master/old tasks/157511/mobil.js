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
                Insider.eventManager
                    .off('click.insGetCoupon', elements.submitButton)
                    .on('click.insGetCoupon', elements.submitButton, () => {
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

function initSurveyQuestionnaire() {
    const initSurvey = function () {
        var wrapperSelector = '.ins-preview-wrapper-' + camp.id;
        var selectors = {
            surveySection: '.ins-survey-selection-row',
            sliderPage: wrapperSelector + ' .ins-slider-page',
            /* OPT-157511 START */
            submitButton: '#link-button-7406741596772',
            ccInput: '[name="ins-option"]:selected'
            /* OPT-157511 END */
        };
        const classes = {
            sliderContainer: 'ins-slider-container',
            closeOnClick: 'ins-close-on-click',
            datePicker: 'ins-datepicker-' + camp.id,
            copyToClipboardButton: 'ins-element-copy-to-clipboard-button',
        };
        /* OPT-157511 START */
        const goalIds = {
            '0 - 250cc': 203,
            '251 - 750cc': 204,
            '751 - 1000cc': 205,
            '1001 - 1800cc': 206
        };

        const userWantedStorageName = 'ins-user-wanted-cc-157511';
        /* OPT-157511 END */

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

        if (camp.id === 0) {
            if (!Insider.dom(selectors.sliderPage).hasClass('ins-active-slide')) {
                Insider.dom(selectors.sliderPage + ':first').addClass('ins-active-slide');
            }

            setCouponStatus(true);
        } else {
            initCouponCode();

            if (!isCouponCodePresent()) {
                removeNoCouponCodeClass(classes);
            }
        }
        /* OPT-157511 START */
        const setEvent = () => {
            const { submitButton, ccInput } = selectors;

            Insider.eventManager.once(`click.submit:${ camp.id }`, submitButton, () => {
                const selectedCc = Insider.dom(ccInput).val();
                const builderId = Insider.campaign.info.getBuilderIdByVariationId(camp.id);

                if (selectedCc) {
                    Insider.utils.opt.sendCustomGoal(builderId, goalIds[selectedCc], true);

                    Insider.storage.localStorage.set({
                        name: userWantedStorageName,
                        value: selectedCc,
                        expires: 30
                    });
                }
            });
        };
        /* OPT-157511 END */

        setEvent();
    };

    initSurvey();

    Insider.eventManager.on('framelessInited' + camp.id, initSurvey);
}
// Helpers - end
initSurveyQuestionnaire();