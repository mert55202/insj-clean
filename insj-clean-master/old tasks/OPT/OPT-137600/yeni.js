/* OPT-137600 START */
Insider.__external.customLeadCollection137600 = (builderId, leadCollectionVariationId) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-has-submit-lead-collection${ variationId }`;
    let payload;
    const userId = Insider.getUserId();
    const partner = Insider.partner.name;
    const self = {};
    const classes = {
        wrapper: `ins-main-wrapper-${ variationId }`,
        page1: `ins-page1-${ variationId }`,
        coloredSquare: `ins-colored-square-${ variationId }`,
        title1: `ins-title1-${ variationId }`,
        title2: `ins-title2-${ variationId }`,
        details: `ins-details-${ variationId }`,
        inputsWrapper: `ins-inputs-wrapper-${ variationId }`,
        emailWrapper: `ins-email-wrapper-${ variationId }`,
        emailLabel: `ins-email-label-${ variationId }`,
        emailInput: `ins-email-input-${ variationId }`,
        phoneWrapper: `ins-phone-wrapper-${ variationId }`,
        phoneLabel: `ins-phone-label-${ variationId }`,
        phoneInputWrapper: `ins-phone-input-wrapper-${ variationId }`,
        countryWrapper: `ins-country-wrapper-${ variationId }`,
        countryFlag: `ins-country-flag-${ variationId }`,
        countryCode: `ins-country-code-${ variationId }`,
        phoneInput: `ins-phone-input-${ variationId }`,
        error: `ins-error-${ variationId }`,
        emailError: `ins-email-error-${ variationId }`,
        phoneError: `ins-phone-error-${ variationId }`,
        errorBorder: `ins-error-border-${ variationId }`,
        showItem: `ins-show-item-${ variationId }`,
        gdprWrapper: `ins-gdpr-wrapper-${ variationId }`,
        gdprCheckbox: `ins-gdpr-checkbox-${ variationId }`,
        gdprText: `ins-gdpr-text-${ variationId }`,
        page2: `ins-page2-${ variationId }`,
        thankYouTitle: `ins-thank-you-title-${ variationId }`,
        thankYouDetail: `ins-thank-you-detail-${ variationId }`,
        sendButton: `ins-send-button-${ variationId }`,
        translateX: `ins-translate-x-${ variationId }`,
        pages: `ins-pages-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '#social-footer'
    });

    const config = {
        flagSrc: 'https://image.useinsider.com/maisonvn/defaultImageLibrary/image%20%2811%29-1696003484.png',
        title1Text: 'Welcome to',
        title2Text: 'Maison Online',
        detailsText: 'Đăng kí và nhận ngay ưu đãi 5% cho đơn hàng đầu tiên',
        emailLabelText: 'EMAIL',
        emailPlaceholderText: 'Email',
        phoneLabelText: 'MOBILE NUMBER',
        phonePlaceholderText: '98 876 54 32',
        countryCodeText: '+84',
        gdprTextText: 'Tôi đồng ý điều khoản và điều kiện của MSO',
        sendButtonText: 'đăng kí ngay',
        emptyEmail: 'Vui lòng điền Email',
        invalidEmail: 'Email không hợp lệ',
        emptyPhone: 'Vui lòng điền Số điện thoại',
        invalidPhone: 'Số điện thoại không hợp lệ',
        thankYouDetailText: 'Chúc mừng bạn đã nhận được ưu đãi 5% cho đơn hàng đầu tiên. Nhập ngay <b>MSOSUBSCRIBE</b>'
    };

    self.init = () => {
        if (variationId && !Insider.storage.localStorage.get(storageName) &&
            Insider.dom(selectors.appendLocation).exists()) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCss();
                self.buildHtml();
                self.setEvents();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { wrapper, style } = selectors;

        Insider.dom(`${ wrapper }, ${ style }`).remove();
    };

    self.buildCss = () => {
        const { wrapper, page1, coloredSquare, title1, title2, details, inputsWrapper, emailLabel, emailInput,
            phoneLabel, phoneInputWrapper, countryWrapper, countryFlag, countryCode, phoneInput, gdprWrapper, gdprText,
            sendButton, error, errorBorder, showItem, thankYouDetail, thankYouTitle, page2, translateX, pages
        } = selectors;

        const style =
        `${ wrapper } {
            margin: 0 auto 56px;
            display: flex;
            font-family: 'SF Pro Display', sans-serif;
            max-width: 1440px;
            margin: 0 auto;
            overflow: hidden;
        }
        ${ page1 } {
            display: flex;
            width: 100%;
            flex: 0 0 100%;
        }
        ${ coloredSquare } {
            width: 400px;
            padding: 0px 80px;
            background-color: #2E2E2E;
            color: #ffffff;
            display: ${ isDesktop ? 'flex;' : 'none;' };
            flex-direction: column;
            justify-content: center;
        }
        ${ coloredSquare } ${ title1 } {
            font-size: 34px;
            font-weight: 300;
            line-height: 41px;
            letter-spacing: 0px;
            text-align: left;
        }
        ${ coloredSquare } ${ title2 } {
            font-size: 34px;
            font-weight: 600;
            line-height: 41px;
            letter-spacing: 0px;
            text-align: left;
            margin-bottom: 16px;
        }
        ${ coloredSquare } ${ details } {
            font-size: 14px;
            font-weight: 400;
            line-height: 18px;
            letter-spacing: 0px;
            text-align: left;
        }
        ${ inputsWrapper } {
            display: flex;
            flex-direction: column;
            width: ${ isDesktop ? 'calc(100% - 400px);' : '100%;' }
            padding: ${ isDesktop ? '56px 80px;' : '56px 16px;' }
            gap: 16px;
            background: ${ isDesktop ? '#F7F8F9;' : '#ffffff;' }
        }
        ${ emailLabel } {
            font-size: 12px;
            font-weight: 500;
            line-height: 16px;
            letter-spacing: 1px;
            text-align: left;
            margin-bottom: 8px;
            color: #868D95;
        }
        ${ emailInput } {
            width: 100%;
            padding: 12px 16px;
            border-radius: 4px;
            border: 1px;
            gap: 8px;        
            border: 1px solid #868D95;
        }
        ${ emailInput }:focus-visible {
            outline: rgb(16, 16, 16) auto 2px;
            color: #2E2E2E !important;
        }
        ${ phoneLabel } {
            font-size: 12px;
            font-weight: 500;
            line-height: 16px;
            letter-spacing: 1px;
            text-align: left;
            margin-bottom: 8px;
            color: #868D95;
        }
        ${ phoneInputWrapper } {
            border-radius: 4px;
            border: 1px solid #868D95;
            color: #868D95;
            display: flex;
            align-items: center;
            padding-right: 2px;
            background-color: transparent;
            box-sizing: border-box;
        }
        ${ countryWrapper } {
            display: flex;
            width: 100px;
            justify-content: space-between;
            align-items: center;
            padding: ${ isDesktop ? '0px 17px;' : '0px 13px;' }
        }
        ${ countryFlag } {
            width: 25px;
            height: 20px;
        }
        ${ countryCode } {
            font-size: 14px;
            font-weight: 500;
            line-height: 18px;
            letter-spacing: 0px;
            text-align: left;
        }
        ${ phoneInput } {
            width: 100%;
            padding: 12px 16px;
            border: 1px;
            gap: 8px;        
            border-left: 1px solid #868D95;
            background: transparent;
            outline: none !important;
        }
        ${ phoneInput }:focus-visible {
            box-shadow: -2px 0px 0px 0px rgb(16, 16, 16);
            border-left: 1px solid transparent;
        }
        ${ phoneInputWrapper }:focus-within {
            outline: rgb(16, 16, 16) auto 2px;
            color: #2E2E2E !important;
        }
        ${ error } {
            font-size: 12px;
            font-weight: 400;
            line-height: 16px;
            letter-spacing: 0px;
            text-align: left;
            color: #B01722;
            margin-top: 2px;
            display: none;
        }
        ${ errorBorder } {
            border-color: #B01722 !important;
        }
        ${ errorBorder }${ phoneInput }:focus-visible {
            border-left: 1px solid transparent !important;
        }
        ${ gdprWrapper } {
            display: flex;
            align-items: center;
            width: 100%;
            gap: 5px;
        }
        ${ gdprText } {
            font-size: 16px;
            font-weight: 500;
            line-height: 21px;
            letter-spacing: 0px;
            text-align: left;
        }
        ${ sendButton } {
            padding: 11px 10px;
            font-size: 14px;
            font-weight: 600;
            line-height: 18px;
            letter-spacing: 1px;
            text-align: center;
            color: #ffffff;
            background-color: #2E2E2E;
            text-transform: uppercase;
            width: 270px;
            height: 40px;
            margin: 0 auto;
            cursor: pointer;
        }
        ${ showItem } {
            display: block !important;
        }
        ${ page2 } {
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            flex: 0 0 100%;
            justify-content: center;
            gap: 10px;
            ${ !isDesktop ? 'padding: 56px 16px;' : '' }
        }
        ${ thankYouDetail } {
            color: #50555B;
            font-size: 14px;
            text-align: center;
        }
        ${ thankYouTitle } {
            font-size: 24px;
            color: #2E2E2E;
            font-weight: 600;
            text-transform: uppercase;
            text-align: center;
            letter-spacing: 0;
        }
        ${ pages } {
            width: 100%;
            flex: 0 0 100%;
            display: flex;
            transform: translateX(0%);
            transition: transform 1s;
        }
        ${ inputsWrapper } ${ title1 } {
            font-size: 24px;
            font-weight: 600;
            line-height: 29px;
            letter-spacing: 0px;
            text-align: center;
            color: #2E2E2E;
            display: ${ isDesktop ? 'none;' : 'block;' }
            text-transform: uppercase;
        }
        ${ inputsWrapper } ${ details } {
            font-size: 14px;
            font-weight: 400;
            line-height: 18px;
            letter-spacing: 0px;
            text-align: center;
            color: #50555B;
            display: ${ isDesktop ? 'none;' : 'block;' }
            margin-top: -5px;
            margin-bottom: 12px;
        }
        ${ translateX } {
            transform: translateX(-100%) !important;
        }
        ${ gdprWrapper }${ errorBorder } input[type="checkbox"]:after, input[type="radio"]:after {
            border: 1px solid #B01722 !important;
        }
        ${ thankYouDetail } b {
            color: #2E2E2E;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { wrapper, page1, coloredSquare, title1, title2, details, inputsWrapper, emailWrapper, emailLabel,
            emailInput, phoneWrapper, phoneLabel, phoneInputWrapper, countryWrapper, countryFlag, countryCode,
            phoneInput, gdprWrapper, gdprCheckbox, gdprText, sendButton, error, join, thankYouTitle, thankYouDetail,
            page2, pages } = classes;

        const { flagSrc, title1Text, title2Text, detailsText, emailLabelText, emailPlaceholderText, phoneLabelText,
            phonePlaceholderText, countryCodeText, gdprTextText, sendButtonText, thankYouDetailText } = config;

        const html =
        `<div class="${ wrapper } ${ join }">
            <div class="${ pages }">
                <div class="${ page1 }">
                    <div class="${ coloredSquare }">
                        <div class="${ title1 }">${ title1Text }</div>
                        <div class="${ title2 }">${ title2Text }</div>
                        <div class="${ details }">${ detailsText }</div>
                    </div>
                    <div class="${ inputsWrapper }">
                        <div class="${ title1 }">${ title1Text } ${ title2Text }</div>
                        <div class="${ details }">${ detailsText }</div>
                        <div class="${ emailWrapper }">
                            <div class="${ emailLabel }">${ emailLabelText }</div>
                            <input class="${ emailInput }" placeholder="${ emailPlaceholderText }" type="text">
                            <div class="${ error }"></div>
                        </div>
                        <div class="${ phoneWrapper }">
                            <div class="${ phoneLabel }">${ phoneLabelText }</div>
                            <div class="${ phoneInputWrapper }">
                                <div class="${ countryWrapper }">
                                    <img class="${ countryFlag }" src="${ flagSrc }">
                                    <div class="${ countryCode }">${ countryCodeText }</div>
                                </div>
                                <input class="${ phoneInput }" placeholder="${ phonePlaceholderText }" type="text">
                            </div>
                            <div class="${ error }"></div>
                        </div>
                        <div class="${ gdprWrapper }">
                            <input class="${ gdprCheckbox }" type="checkbox">
                            <div class="${ gdprText }">${ gdprTextText }</div>
                        </div>
                        <div class="${ sendButton }">${ sendButtonText }</div>
                    </div>
                </div>
                <div class="${ page2 }">
                    <div class="${ thankYouTitle }">${ title1Text } ${ title2Text }</div>
                    <div class="${ thankYouDetail }">${ thankYouDetailText }</div>
                </div>
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).before(html);
    };

    self.setEvents = () => {
        const { sendButton, emailInput, emailWrapper, phoneInput, phoneInputWrapper, phoneWrapper, error, gdprCheckbox,
            gdprWrapper } = selectors;
        const { errorBorder, showItem } = classes;
        const { emptyEmail, invalidEmail, emptyPhone, invalidPhone } = config;

        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.send:button:${ variationId }`, sendButton,
            () => {
                const $email = Insider.dom(emailInput);
                const $emailWrapper = Insider.dom(emailWrapper);
                const $phone = Insider.dom(phoneInput);
                const $phoneWrapper = Insider.dom(phoneWrapper);
                const $phoneInputWrapper = Insider.dom(phoneInputWrapper);
                const $gdprWrapper = Insider.dom(gdprWrapper);

                Insider.dom(error).removeClass(showItem);
                $email.removeClass(errorBorder);
                $phone.removeClass(errorBorder);
                $phoneInputWrapper.removeClass(errorBorder);
                $gdprWrapper.removeClass(errorBorder);

                if (Insider.fns.isEmptyString($email.val())) {
                    $emailWrapper.find(error).addClass(showItem).text(emptyEmail);
                    $email.addClass(errorBorder);
                } else if (!Insider.fns.containsEmail($email.val())) {
                    $emailWrapper.find(error).addClass(showItem).text(invalidEmail);
                    $email.addClass(errorBorder);
                }

                if (Insider.fns.isEmptyString($phone.val())) {
                    $phoneWrapper.find(error).addClass(showItem).text(emptyPhone);
                    $phoneInputWrapper.addClass(errorBorder);
                    $phone.addClass(errorBorder);
                } else if ($phone.val().length !== 12) {
                    $phoneWrapper.find(error).addClass(showItem).text(invalidPhone);
                    $phoneInputWrapper.addClass(errorBorder);
                    $phone.addClass(errorBorder);
                }

                if (!Insider.dom(gdprCheckbox).is(':checked')) {
                    $gdprWrapper.addClass(classes.errorBorder);
                }

                if (!Insider.dom(selectors.errorBorder).exists()) {
                    self.sendLeadCollection();

                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: true,
                        expires: Insider.dateHelper.addDay(360)
                    });
                }
            });

        Insider.eventManager.once(`input.phone:lead:${ variationId }`, phoneInput, (event) => {
            const $phone = Insider.dom(phoneInput);
            let phone = event.target.value.replace(/\D/g, '');

            phone = phone.match(/(\d{0,2})(\d{0,3})(\d{0,2})(\d{0,2})/);
            phone.splice(0, 1);

            phone = phone.filter((number) => number);

            $phone.val(phone.join(' '));
        });
    };

    self.sendLeadCollection = () => {
        Insider.request.post({
            url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ partner }`,
            data: self.createPayload(),
            headers: {
                'Content-Type': 'application/json',
                'partner': partner
            },
            parse: true,
            success: () => {
                self.sendUnificationRequest();

                Insider.dom(selectors.pages).addClass(classes.translateX);
            },
        });
    };

    self.createPayload = () => {
        const { emailInput, phoneInput } = selectors;

        payload = {
            is_frameless: true,
            form_data: [
                {
                    type: 'text',
                    id: '15452221711091',
                    text: '',
                    options: [
                        {
                            id: '15452221711091',
                            text: Insider.dom(emailInput).val(),
                            type: 'text',
                            inputType: 'email'
                        }
                    ],
                    questionId: '15452221711091',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '15454057406531',
                    text: '',
                    options: [
                        {
                            id: '15454057406531',
                            text: `${ config.countryCodeText }${ Insider.dom(phoneInput).val().replace(/\D/g, '') }`,
                            type: 'text',
                            inputType: 'tel'
                        }
                    ],
                    questionId: '15454057406531',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '15554144661681',
                    text: '',
                    options: [
                        {
                            id: '15554144661681',
                            text: 'I agree to the Terms & Conditions.',
                            type: 'checkbox',
                            inputType: 'policy-opt-in'
                        }
                    ],
                    questionId: '15554144661681',
                    required_question: 'true'
                },
            ],
            uid: userId,
            campaign_id: leadCollectionVariationId,
            source: window.location.href,
            platform: Insider.browser.getPlatform(),
            coupon_action: {
                type: 'none',
                email: '',
                coupon_code: ''
            },
            partner_doie: false,
            personalization_idoie: false
        };

        return Insider.fns.stringify(payload);
    };

    self.sendUnificationRequest = () => {
        const body = {
            partner,
            insider_id: userId,
            identifiers: {
                em: Insider.dom(selectors.emailInput).val()
            }
        };

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v2/contact/ucd/unification',
            headers: {
                'Content-Type': 'application/json',
                'partner': partner
            },
            data: Insider.fns.stringify(body),
            success() {
                self.sendInsertRequests();
            },
        });
    };

    self.sendInsertRequests = () => {
        const leadsAttributeBody = {
            insider_id: userId,
            form_data: payload.form_data,
            partner
        };

        const leadCollectedBody = {
            partner,
            source: 'web',
            insider_id: userId,
            events: [{
                event_name: 'lead_collected',
                timestamp: Insider.dateHelper.getTime(),
                event_params: {
                    campaign_id: leadCollectionVariationId
                }
            }],
            lane: 2
        };

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v2/contact/ucd/insert-leads-attribute',
            headers: {
                'Content-Type': 'application/json',
                'partner': partner
            },
            data: Insider.fns.stringify(leadsAttributeBody)
        });

        Insider.request.post({
            url: 'https://unification.useinsider.com/api/event/v1/insert',
            headers: {
                'Content-Type': 'application/json',
            },
            data: Insider.fns.stringify(leadCollectedBody)
        });
    };

    self.init();
};

true;
/* OPT-137600 END */