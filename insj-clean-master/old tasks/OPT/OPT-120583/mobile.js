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

            /* OPT-120583 START */
        ((self) => {
            'use strict';

            const variationId = camp.id;

            const classes = {
                customWrapper: `ins-custom-wrapper-${ variationId }`,
                title: `ins-lead-collection-title-${ variationId }`,
                subtitle: `ins-lead-collection-subtitle-${ variationId }`,
                leadElement: `ins-lead-collection-element-${ variationId }`,
                inputLabel: `ins-lead-collection-label-${ variationId }`,
                input: `ins-lead-collection-input-${ variationId }`,
                nameInput: `ins-name-input-${ variationId }`,
                birthDayInput: `ins-birthday-input-${ variationId }`,
                emailInput: `ins-email-input-${ variationId }`,
                phoneInput: `ins-phone-input-${ variationId }`,
                conditions: `ins-terms-and-conditions-${ variationId }`,
                conditionsDetails: `ins-conditions-detail-${ variationId }`,
                sendButtonWrapper: `ins-send-button-wrapper-${ variationId }`,
                invalidInput: `ins-invalid-property-${ variationId }`,
                style: `ins-custom-style-${ variationId }`,
            };

            const selectors = Object.keys(classes).reduce((createdSelector, key) => (
                createdSelector[key] = `.${ classes[key] }`, createdSelector
            ), {});

            const leadInformation =
                [
                    {
                        name: 'Name:',
                        type: 'text',
                        id: '16838256252981'
                    },
                    {
                        name: 'Date of birth:',
                        type: 'date',
                        id: '16838251323501'
                    },
                    {
                        name: 'Email:',
                        type: 'email',
                        id: '15452221711091'
                    },
                    {
                        name: 'Mobile number:',
                        type: 'phone',
                        id: '15454057406531'
                    },
                    {
                        name: 'Key Considerations',
                        type: 'text',
                        id: '16854895341630'
                    },
                    {
                        name: 'Critical Illness Plan',
                        type: 'text',
                        id: '16854895974920'
                    },
                ];

            const config = {
                titleText: 'Your $50 Shopee voucher awaits!',
                subtitleText: 'Let’s enter you into the lucky draw!',
                conditionsText: 'Terms & conditions apply.',
                conditionsDetailsText: 'By submitting your information, you confirm that you have read and understood and hereby agree to be bound by the data protection and privacy statement of Etiqa Insurance Pte. Ltd. and its related corporations (collectively, the “Maybank Group”), as may be amended, supplemented and/or substituted by the Maybank Group from time to time. You also consent to the collection, use and disclosure of your personal data by the Maybank Group for gift redemption purposes and for follow-up regarding products that may be suited to your needs. '
            };

            const mainWrapper = Insider.dom(`.ins-preview-wrapper-${ variationId }`);

            self.init = () => {
                self.changeSurveyElements();
                self.reset();
                self.setCSS();
                self.buildHtml();
                self.setEvents();
            };

            self.changeSurveyElements = () => {
                mainWrapper.find('.ins-notification-content').css('border-radius', '0px', 'important');
                mainWrapper.find('#ins-slide-page-4 .ins-question-title').css('display', 'none', 'important');
            };

            self.reset = () => {
                const { customWrapper, sendButtonWrapper, style } = selectors;

                Insider.dom(`${ customWrapper }, ${ sendButtonWrapper }, ${ style }, .ins-custom-wrapper-0`).remove();
            };

            self.setCSS = () => {
                const { customWrapper, title, subtitle, leadElement, inputLabel, input,
                    conditions, conditionsDetails, sendButtonWrapper, invalidInput } = selectors;
                const style =
                `${ customWrapper } {
                    color: #000000;
                    text-align: start !important;
                }
                ${ title } {
                    font-size: 16px;
                    font-weight: bold;
                }
                ${ subtitle } {
                    font-size: 16px;
                    font-weight: bold;
                    color: #000000;
                    margin-bottom: 25px;
                }
                ${ leadElement } {
                    display: flex !important;
                    width: 100%;
                    margin-bottom: 5px;
                    font-size: 16px;
                    font-weight: 300;
                }
                ${ inputLabel } {
                    width: 50%;
                    font-size: 14px;
                }
                ${ input } {
                    width: 50%;
                    color: #000000;
                    border: 1px solid #00B4AF !important;
                }
                ${ leadElement } input:focus {
                    border: 1px solid #00B4AF !important;
                }
                ${ conditions } {
                    text-decoration: underline !important;
                    font-size: 14px;
                    font-weight: 400;
                }
                ${ conditionsDetails } {
                    font-size: 8px;
                    font-weight: 300;
                }
                ${ sendButtonWrapper } {
                    opacity: 0;
                    width: 104px;
                    height: 41px;
                    position: absolute;
                    cursor: pointer;
                }
                ${ invalidInput } {
                    border: 1px solid red !important;
                }`;

                Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
            };

            self.buildHtml = () => {
                const { customWrapper, title, subtitle, leadElement, inputLabel, input, nameInput, birthDayInput, emailInput,
                    phoneInput, conditions, conditionsDetails, sendButtonWrapper } = classes;

                const { titleText, subtitleText, conditionsText, conditionsDetailsText } = config;
                const html =
                `<div class="${ customWrapper }">
                    <div class="${ title }">${ titleText }</div>
                    <div class="${ subtitle }">${ subtitleText }</div>
                    <div class="${ leadElement }">
                        <div class="${ inputLabel }">${ leadInformation[0].name }</div>
                        <input
                            data-type="${ leadInformation[0].type }"
                            data-required="true"
                            class="${ input } ${ nameInput }"
                            id="${ leadInformation[0].id }">
                    </div>
                    <div class="${ leadElement }">
                        <div class="${ inputLabel }">${ leadInformation[1].name }</div>
                        <input
                            data-type="${ leadInformation[1].type }"
                            data-required="true"
                            placeholder= "DD-MM-YYYY"
                            class="${ input } ${ birthDayInput }"
                            id="${ leadInformation[1].id }">
                    </div>
                    <div class="${ leadElement }">
                        <div class="${ inputLabel }">${ leadInformation[2].name }</div>
                        <input
                            data-type="${ leadInformation[2].type }"
                            data-required="true"
                            class="${ input } ${ emailInput }"
                            id="${ leadInformation[2].id }">
                    </div>
                    <div class="${ leadElement }">
                        <div class="${ inputLabel }">${ leadInformation[3].name }</div>
                        <input
                            data-type="${ leadInformation[3].type }"
                            data-required="true"
                            class="${ input } ${ phoneInput }"
                            id="${ leadInformation[3].id }">
                    </div>
                    <a href="" class="${ conditions }">${ conditionsText }</a>
                    <div class="${ conditionsDetails }">${ conditionsDetailsText }</div>
                </div>`;

                const sendButtonHTML =
                `<div class="${ sendButtonWrapper }"></div>`;

                mainWrapper.find('#ins-slide-page-4 .ins-adaptive-button-fixed').prepend(sendButtonHTML);
                mainWrapper.find('#ins-slide-page-4 .ins-survey-question-text').append(html);
            };

            self.setEvents = () => {
                const eventType = Insider.browser.isMobile() ? 'touchend' : 'click';
                const { sendButtonWrapper, nameInput, birthDayInput, emailInput, phoneInput } = selectors;

                Insider.eventManager.once(`${ eventType }.submit:button:${ variationId }`, sendButtonWrapper, () => {
                    if (self.nameValidator() && self.dateValidator() && self.emailValidator() && self.phoneValidator()) {
                        self.sendLeadRequest();
                    } else {
                        self.runValidations();
                    }
                });

                Insider.eventManager.once(`input.lead:collection:${ variationId }`,
                    `${ nameInput }, ${ emailInput }, ${ phoneInput }`, () => {
                        self.runValidations();
                    });

                Insider.eventManager.once(`input.birthday:${ variationId }`, birthDayInput, () => {
                    const $birthDayInput = Insider.dom(birthDayInput);
                    let plainDate = Insider.dom(birthDayInput).val();

                    plainDate = plainDate.replaceAll('-', '');

                    if (plainDate.length > 2 && plainDate.length < 5) {
                        plainDate = `${ plainDate.slice(0, 2) }-${ plainDate.slice(2, 4) }`;
                    } else if (plainDate.length > 4) {
                        plainDate = `${ plainDate.slice(0, 2) }-${ plainDate.slice(2, 4) }-${ plainDate.slice(4, 8) }`;
                    }

                    $birthDayInput.val(plainDate);

                    self.dateValidator($birthDayInput);
                });
            };

            self.nameValidator = () => {
                const $nameInput = Insider.dom(selectors.nameInput);

                if ($nameInput.val().length > 0) {
                    $nameInput.removeClass(classes.invalidInput);

                    return true;
                }

                $nameInput.addClass(classes.invalidInput);

                return false;
            };

            self.dateValidator = () => {
                const $birthDayInput = Insider.dom(selectors.birthDayInput);
                let year = $birthDayInput.val() || '';

                year = year.replaceAll('-', '');

                if ((Number(year.slice(0, 2)) < 32 || Number(year.slice(0, 2)) > 0)
                    && (Number(year.slice(2, 4)) < 13 && Number(year.slice(2, 4)) > 0)
                    && (Number(year.slice(4, 8)) < new Date().getFullYear() && Number(year.slice(4, 8)) > 1900)
                    && year.length === 8) {
                    $birthDayInput.removeClass(classes.invalidInput);

                    return true;
                }

                $birthDayInput.addClass(classes.invalidInput);

                return false;
            };

            self.emailValidator = () => {
                const $emailInput = Insider.dom(selectors.emailInput);
                const regex = /^\w+([\\.-]?\w+)*@\w+([\\.-]?\w+)*(\.\w{2,3})+$/;

                if (regex.test($emailInput.val())) {
                    $emailInput.removeClass(classes.invalidInput);

                    return true;
                }

                $emailInput.addClass(classes.invalidInput);

                return false;
            };

            self.phoneValidator = () => {
                const $phoneInput = Insider.dom(selectors.phoneInput);

                if (!isNaN($phoneInput.val()) && $phoneInput.val().length === 8 &&
                    ($phoneInput.val()[0] == 8 || $phoneInput.val()[0] == 9)) {
                    $phoneInput.removeClass(classes.invalidInput);

                    return true;
                }

                $phoneInput.addClass(classes.invalidInput);

                return false;
            };

            self.sendLeadRequest = () => {
                const { nameInput, birthDayInput, emailInput, phoneInput } = selectors;
                let answer = '';
                Insider.dom('#ins-slide-page-2 .ins-survey-selection-container.ins-survey-holder .ins-survey-selection-checked')
                    .accessNodes((element) => {
                        answer += `${ element.textContent.trim() }, `;
                    });

                const payload = {
                    "is_frameless": true,
                    "form_data": [
                        {
                            "type": "text",
                            "id": "16853462809370",
                            "text": "",
                            "options": [
                                {
                                    "id": "16853462809370",
                                    "text": Insider.dom(`${ nameInput }`).val() || '',
                                    "type": "text",
                                    "inputType": "na"
                                }
                            ],
                            "questionId": "16853462809370"
                        },
                        {
                            "type": "text",
                            "id": "16853462954380",
                            "text": "",
                            "options": [
                                {
                                    "id": "16853462954380",
                                    "text": Insider.dom(`${ birthDayInput }`).val() || '',
                                    "type": "text",
                                    "inputType": "none"
                                }
                            ],
                            "questionId": "16853462954380"
                        },
                        {
                            "type": "text",
                            "id": "15452221711090",
                            "text": "",
                            "options": [
                                {
                                    "id": "15452221711090",
                                    "text": Insider.dom(`${ emailInput }`).val() || '',
                                    "type": "text",
                                    "inputType": "email"
                                }
                            ],
                            "questionId": "15452221711090"
                        },
                        {
                            "type": "text",
                            "id": "15454057406530",
                            "text": "",
                            "options": [
                                {
                                    "id": "15454057406530",
                                    "text": Insider.dom(`${ phoneInput }`).val() || '',
                                    "type": "text",
                                    "inputType": "tel"
                                }
                            ],
                            "questionId": "15454057406530"
                        },
                        {
                            "type": "text",
                            "id": "16854895341630",
                            "text": "",
                            "options": [
                                {
                                    "id": "16854895341630",
                                    "text": answer || '',
                                    "type": "text",
                                    "inputType": "tel"
                                }
                            ],
                            "questionId": "16854895341630"
                        },
                        {
                            "type": "text",
                            "id": "16854895974920",
                            "text": "",
                            "options": [
                                {
                                    "id": "16854895974920",
                                    "text": Insider.dom('#ins-slide-page-3 .ins-survey-selection-container.ins-survey-holder .ins-survey-selection-checked').text().trim() || '',
                                    "type": "text",
                                    "inputType": "tel"
                                }
                            ],
                            "questionId": "16854895974920"
                        },
                        {
                            "type": "text",
                            "id": "15554144661620",
                            "text": "",
                            "options": [
                                {
                                    "id": "15554144661620",
                                    "text": "By checking this, you agree to our Terms and Conditions & Privacy Policy.",
                                    "type": "checkbox",
                                    "inputType": "gdpr-opt-in"
                                }
                            ],
                            "questionId": "15554144661620"
                        }
                    ],
                    "uid": Insider.getUserId(),
                    "campaign_id": 2914,
                    "source": window.location.href,
                    "platform": "web",
                    "coupon_action": {
                        "type": "none",
                        "email": "",
                        "coupon_code": ""
                    },
                    "partner_doie": false,
                    "personalization_idoie": false
                };

                setTimeout(() => {
                    Insider.request.post({
                        url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ Insider.partner.name }`,
                        data: Insider.fns.stringify(payload),
                        headers: {
                            'Content-Type': 'application/json',
                            'partner': Insider.partner.name
                        },
                        parse: true,
                        success() {
                            Insider.dom('#ins-slide-page-4 .ins-element-link').click();

                            Insider.storage.localStorage.set({
                                name: 'ins-survey-submission-120583',
                                value: true,
                                expires: Insider.dateHelper.addDay(365)
                            });

                            self.sendCustomGoal(46);
                        },
                    });
                }, 1000);
            };

            self.runValidations = () => {
                self.nameValidator();
                self.dateValidator();
                self.emailValidator();
                self.phoneValidator();
            };

            self.sendCustomGoal = (goalID) => {
                const builderId = Insider.campaign.getBuilderIdByVariationId(variationId);

                if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                    Insider.__external.sendCustomGoal(builderId, goalID, true);
                } else {
                    Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
                }
            };

            Insider.fns.onElementLoaded('#ins-slide-page-4', self.init).listen();
        })({});
        /* OPT-120583 END */

    };

    initSurvey();

    Insider.eventManager.on('framelessInited' + camp.id, initSurvey);
}
// Helpers - end
initSurveyQuestionnaire();