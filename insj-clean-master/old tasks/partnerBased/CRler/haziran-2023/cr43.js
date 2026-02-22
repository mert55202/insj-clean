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
            width: 135px;
            height: 37px;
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

        if (!isNaN($phoneInput.val()) && $phoneInput.val().length !== 0) {
            $phoneInput.removeClass(classes.invalidInput);

            return true;
        }

        $phoneInput.addClass(classes.invalidInput);

        return false;
    };

    self.sendLeadRequest = () => {
        const { nameInput, birthDayInput, emailInput, phoneInput } = selectors;
        const payload = {
            campaign_id: variationId,
            coupon_action: {
                type: 'none',
                email: '',
                coupon_code: ''
            },
            form_data: [
                {
                    id: `${ leadInformation[0].id }`,
                    options: [{
                        id: `${ leadInformation[0].id }`,
                        text: Insider.dom(`${ nameInput }`).val() || '',
                        type: `${ leadInformation[0].type }`
                    }],
                    type: `${ leadInformation[0].type }`,
                    text: 'name',
                    required_question: 'false'
                },
                {
                    id: `${ leadInformation[1].id }`,
                    options: [{
                        id: `${ leadInformation[1].id }`,
                        text: Insider.dom(`${ birthDayInput }`).val() || '',
                        type: `${ leadInformation[1].type }`
                    }],
                    type: `${ leadInformation[1].type }`,
                    text: 'birthday',
                    required_question: 'false'
                },
                {
                    id: `${ leadInformation[2].id }`,
                    options: [{
                        id: `${ leadInformation[2].id }`,
                        text: Insider.dom(`${ emailInput }`).val() || '',
                        type: `${ leadInformation[2].type }`
                    }],
                    type: `${ leadInformation[2].type }`,
                    text: 'email',
                    required_question: 'false'
                },
                {
                    id: `${ leadInformation[3].id }`,
                    options: [{
                        id: `${ leadInformation[3].id }`,
                        text: Insider.dom(`${ phoneInput }`).val() || '',
                        type: `${ leadInformation[3].type }`
                    }],
                    type: `${ leadInformation[3].type }`,
                    text: 'phone',
                    required_question: 'false'
                },
            ],
            is_frameless: true,
            partner_doie: Insider.__external.PARTNER_DOIE,
            personalization_idoie: false,
            platform: Insider.browser.getPlatform(),
            source: window.location.href,
            uid: Insider.getUserId()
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

    Insider.fns.onElementLoaded('#ins-slide-page-4', self.init).listen();
})({});
/* OPT-120583 END */