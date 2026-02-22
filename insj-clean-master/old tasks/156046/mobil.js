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
        Insider.dom('.ins-survey-selection-row .ins-element-content').removeAttr('style')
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

    /* OPT-120583 START */
    const buildLeadCollection = (self) => {
        'use strict';
       
        const variationId = camp.id;
        const leadCollectionId = 3736; /* OPT-147575 */
        const countryCode = '+65'; /* OPT-139737 */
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
        ), {
            /* OPT-139737 START */
            surveyNameInput: '#ins-short-answer-0651561367961',
            surveyBirthdayInput: '#ins-short-answer-7809260061643',
            surveyEmailInput: '#ins-short-answer-9392367931066',
            surveyPhoneInput: '#ins-short-answer-0867631193615',
            /* OPT-156046 START */
            foresee: '#ins-slide-page-2 .ins-survey-selection-checked input',
            investment: '#ins-slide-page-3 .ins-survey-selection-checked input',
            annualReturn: '#ins-slide-page-4 .ins-survey-selection-checked input',
            /* OPT-156046 END*/
            /* OPT-139737 END */
        });

        const leadInformation =
            [
                {
                    name: 'Name:',
                    type: 'text',
                    id: '17120646054830' /* OPT-156046 */
                },
                {
                    name: 'Date of birth:',
                    type: 'date',
                    id: '17120645246880' /* OPT-156046 */
                },
                {
                    name: 'Email:',
                    type: 'email',
                    id: '15452221711090' /* OPT-156046 */
                },
                {
                    name: 'Mobile number:',
                    type: 'phone',
                    id: '15454057406530' /* OPT-156046 */
                },
            ];

        const config = {
            titleText: 'Tap into our expertise and receive $20', /* OPT-1560446 */
            subtitleText: '',
            conditionsText: 'Terms & conditions apply.',
            conditionsDetailsText: 'By submitting your details, you consent to the collection, use and disclosure of your personal data by Etiqa Insurance Pte. Ltd. for follow-up regarding products that may suite your needs and gift redemption purposes' /* OPT-139737 */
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
            mainWrapper.find('#ins-slide-page-5 .ins-question-title').css('display', 'none', 'important'); /* OPT-139737 */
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
            }
            ${ inputLabel } {
                width: 50%;
                font-size: 18px;
            }
            ${ input } {
                width: 50%;
                color: #000000;
                border: 1px solid #FFBF00 !important;
            }
            ${ leadElement } input:focus {
                border: 1px solid #FFBF00 !important;
            }
            ${ conditions } {
                text-decoration: underline !important;
                font-size: 14px;
            }
            ${ conditionsDetails } {
                font-size: 12px;
                font-weight: 600;
                margin-bottom: 10px;
            }
            ${ sendButtonWrapper } {
                opacity: 0;
                width: 116px;
                height: 38px;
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

            const redirectLink = 'https://www.etiqa.com.sg/wp-content/uploads/2024/01/Etiqa-Customer-Investment-Survey-CNY-Campaign-2024-TnC.pdf'; /* OPT-147575 */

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
                <div class="${ conditionsDetails }">${ conditionsDetailsText }</div>
                <a href="${ redirectLink }" target="_blank" class="${ conditions }">${ conditionsText }</a> <!-- OPT-139737 -->
            </div>`;

            const sendButtonHTML =
            `<div class="${ sendButtonWrapper }" data-after-click-text="Next"></div>`;

            /* OPT-139737 START */
            mainWrapper.find('#ins-slide-page-5 .ins-adaptive-button-fixed').prepend(sendButtonHTML);
            mainWrapper.find('#ins-slide-page-5 .ins-survey-question-text').append(html);
            /* OPT-139737 END */
        };

        self.setEvents = () => {
            const eventType = Insider.browser.isMobile() ? 'touchend' : 'click';
            const { sendButtonWrapper, nameInput, birthDayInput, emailInput, phoneInput,
                surveyBirthdayInput } = selectors;

            Insider.eventManager.once(`${ eventType }.submit:button:${ variationId }`, sendButtonWrapper, () => {
                if (self.nameValidator() && self.dateValidator() && self.emailValidator() && self.phoneValidator()) {
                    Insider.dom('#link-button-7775394117361').click();
                    self.sendLeadRequest();
                } else {
                    self.runValidations();
                }
            });

            Insider.eventManager.once(`input.lead:collection:${ variationId }`,
                `${ nameInput }, ${ emailInput }, ${ phoneInput }`, () => {
                    self.runValidations();
                });

            Insider.eventManager.once(`input.birthday:${ variationId }`, birthDayInput, ($element) => { /* OPT-139737 */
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

                Insider.dom(surveyBirthdayInput).val($element.target.value); /* OPT-139737 */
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
            /* OPT-139737 START */
            const { nameInput, birthDayInput, emailInput, phoneInput, foresee, investment, annualReturn } =
                selectors;

            const leadData = {
                name: Insider.dom(`${ nameInput }`).val() || '',
                birthday: Insider.dom(`${ birthDayInput }`).val() || '',
                email: Insider.dom(`${ emailInput }`).val() || '',
                phone: Insider.dom(`${ phoneInput }`).val() || '',
            };

            const { name, birthday, email, phone } = leadData;

            const payload = {
                'is_frameless': true,
                'form_data': [
                    {
                        'type': 'text',
                        'id': '17120646054830', /* OPT-156046 */
                        'text':'',
                        'options': [
                            {
                                'id': '17120646054830', /* OPT-156046 */
                                'text': name,
                                'type': 'text',
                                'inputType': 'na'
                            }
                        ],
                        'questionId': '17120646054830' /* OPT-156046 */
                    },
                    {
                        'type': 'text',
                        'id': '17120645246880', /* OPT-156046 */
                        'text': '',
                        'options': [
                            {
                                'id': '17120645246880', /* OPT-156046 */
                                'text': birthday,
                                'type': 'text',
                                'inputType': 'none'
                            }
                        ],
                        'questionId': '17120645246880' /* OPT-156046 */
                    },
                    {
                        'type': 'text',
                        'id': '17120646676300', /* OPT-156046 */
                        'text': '',
                        'options': [
                            {
                                'id': '17120646676300', /* OPT-156046 */
                                'text': Insider.dom(foresee).val() || '',
                                'type': 'text',
                                'inputType': 'none'
                            }
                        ],
                        'questionId': '17120646676300' /* OPT-156046 */
                    },
                    {
                        'type': 'text',
                        'id': '17120647216770', /* OPT-156046 */
                        'text': '',
                        'options': [
                            {
                                'id': '17120647216770', /* OPT-156046 */
                                'text': Insider.dom(investment).val() || '',
                                'type': 'text',
                                'inputType': 'none'
                            }
                        ],
                        'questionId': '17120647216770' /* OPT-156046 */
                    },
                    {
                        'type': 'text',
                        'id': '17120647969590', /* OPT-156046 */
                        'text': '',
                        'options': [
                            {
                                'id': '17120647969590', /* OPT-156046 */
                                'text': Insider.dom(annualReturn).val() || '',
                                'type': 'text',
                                'inputType': 'none'
                            }
                        ],
                        'questionId': '17120647969590' /* OPT-156046 */
                    },
                    {
                        'type': 'text',
                        'id': '15452221711090', /* OPT-156046 */
                        'text': '',
                        'options': [
                            {
                                'id': '15452221711090', /* OPT-156046 */
                                'text': email,
                                'type': 'text',
                                'inputType': 'email'
                            }
                        ],
                        'questionId': '15452221711090' /* OPT-156046 */
                    },
                    {
                        'type': 'text',
                        'id': '15454057406530', /* OPT-156046 */
                        'text': '',
                        'options': [
                            {
                                'id': '15454057406530', /* OPT-156046 */
                                'text': `+65${ phone }`,
                                'type': 'text',
                                'inputType': 'tel'
                            }
                        ],
                        'questionId': '15454057406530' /* OPT-156046 */
                    },
                    {
                        'type': 'text',
                        'id': '17044774390730', /* OPT-156046 */
                        'text': '',
                        'options': [
                          {
                            'id': '17044774390730', /* OPT-156046 */
                            'text': 'I would like to be contacted with the latest news, offers and information via Email.',
                            'type': 'checkbox',
                            'inputType': 'email-opt-in'
                          }
                        ],
                        'questionId': '17044774390730' /* OPT-156046 */
                      },
                      {
                        'type': 'text',
                        'id': '17045464696740', /* OPT-156046 */
                        'text': '',
                        'options': [
                          {
                            'id': '17045464696740', /* OPT-156046 */
                            'text': 'I would like to be contacted with the latest news, offers and information via SMS. See our Privacy Policy.',
                            'type': 'checkbox',
                            'inputType': 'sms-opt-in'
                          }
                        ],
                        'questionId': '17045464696740' /* OPT-156046 */
                      },
                      {
                        'type': 'text',
                        'id': '15554144661620', /* OPT-156046 */
                        'text': '',
                        'options': [
                          {
                            'id': '15554144661620', /* OPT-156046 */
                            'text': 'By checking this box, you agree to our Terms and Conditions & Privacy Policy.',
                            'type': 'checkbox',
                            'inputType': 'gdpr-opt-in'
                          }
                        ],
                        'questionId': '15554144661620' /* OPT-156046 */
                      }
                ],
                'uid': Insider.getUserId(),
                'campaign_id': leadCollectionId,
                'source': window.location.href,
                'platform': 'web',
                'coupon_action': {
                    'type': 'none',
                    'email': '',
                    'coupon_code': ''
                },
                'partner_doie': false,
                'personalization_idoie': false
            };
            /* OPT-139737 END */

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
                        /* OPT-139737 START */
                        Insider.eventManager.dispatch('leadCollection:userData:sent', {
                            campaignId: leadCollectionId,
                            formData: payload.form_data,
                            email: email,
                        });

                        self.sendSurvey(leadData);

                        /* OPT-139737 END */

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

        /* OPT-139737 START */
        self.sendSurvey = (leadData) => {
            const { name, birthday, email, phone } = leadData;

            const surveyPayload = {
                "is_frameless": true,
                "form_data": [
                    {
                        "type": "text",
                        "id": "17120646054830",
                        "text":"Name",
                        "options": [
                            {
                                "text": name,
                                "type": "text",
                            }
                        ],
                        "required_question": "false"
                    },
                    {
                        "type": "text",
                        "id": "17120645246880",
                        "text":"Name",
                        "options": [
                            {
                                "text": birthday,
                                "type": "text",
                            }
                        ],
                        "required_question": "false"
                    },
                    {
                        "type": "text",
                        "id": "15452221711090",
                        "text":"Name",
                        "options": [
                            {
                                "text": email,
                                "type": "text",
                            }
                        ],
                        "required_question": "false"
                    },
                    {
                        "type": "text",
                        "id": "15454057406530",
                        "text":"Name",
                        "options": [
                            {
                                "text": phone,
                                "type": "text",
                            }
                        ],
                        "required_question": "false"
                    }
                ],
                "uid": Insider.getUserId(),
                "campaign_id": leadCollectionId,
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

            Insider.request.post({
                url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ Insider.partner.name }`,
                data: Insider.fns.stringify(surveyPayload),
                headers: {
                    'Content-Type': 'application/json',
                    'partner': Insider.partner.name
                },
                parse: true,
                success() {
                    Insider.dom('#ins-slide-page-5 .ins-element-link:eq(1)').click();

                    Insider.storage.localStorage.set({
                        name: 'ins-survey-submission-147575', /* OPT-147575 */
                        value: true,
                        expires: Insider.dateHelper.addDay(365)
                    });
                },
                error(xhr) {
                    Insider.logger.log(xhr.response);
                },
            });
        };

        Insider.fns.onElementLoaded('#ins-slide-page-5', self.init).listen();
        /* OPT-139737 END */
    };
    /* OPT-120583 END */

    var construct = function () {
        changeFirsPageIndex();
        registerEvents();
        adjustProgressBarByLanguage();
        setDatePicker();
        buildLeadCollection({}); /* OPT-120583 */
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










