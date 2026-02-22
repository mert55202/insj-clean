/* OPT-138730 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const platform = Insider.browser.getPlatform();
    const builderId = {
        web: 3155,
        tablet: 3156,
        mobile: 3157,
    }[platform];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        indexContainer: `ins-index-container-${ variationId }`,
        infoSection: `ins-info-section-${ variationId }`,
        emailSection: `ins-email-section-${ variationId }`,
        emailInfoSection: `ins-email-info-section-${ variationId }`,
        title: `ins-title-${ variationId }`,
        subtitle: `ins-subtitle-${ variationId }`,
        collectForm: `ins-collect-form-${ variationId }`,
        emailForm: `ins-email-form-${ variationId }`,
        emailInput: `ins-email-input-${ variationId }`,
        policyCheck: `ins-policy-check-${ variationId }`,
        checkedBoxIcon: `ins-icon-checked-box-${ variationId }`,
        policyTextWrapper: `ins-policy-text-wrapper-${ variationId }`,
        policyText: `ins-policy-text-${ variationId }`,
        submitButtonWrapper: `ins-submit-button-wrapper-${ variationId }`,
        submitButton: `ins-submit-button-${ variationId }`,
        submitIcon: `ins-submit-icon-${ variationId }`,
        hideElement: `ins-hide-element-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.index-container-homepage:last'
    });

    const config = {
        emailPlaceholder: 'Nhập Email của bạn',
        titleText: 'Đăng ký nhận ưu đãi',
        subtitleText: 'Đăng ký Email để nhận thông tin ưu đãi sớm nhất',
        policyTextText: 'Đồng ý nhận bản tin từ Vera. Chúng tôi cam kết bảo mật mọi thông tin của bạn.',
        backgroundImage: 'https://image.useinsider.com/veravn/defaultImageLibrary/background-min-1696857672.jpeg',
        mobileBackgroundImage: 'https://image.useinsider.com/veravn/defaultImageLibrary/background2-1696857800.jpeg'
    };

    let payload;
    const userId = Insider.getUserId();
    const partner = Insider.partner.name;

    self.init = () => {
        if (variationId) {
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
        const { indexContainer, infoSection, emailSection, emailInfoSection, title, subtitle, collectForm, emailForm,
            emailInput, policyCheck, checkedBoxIcon, policyTextWrapper, policyText, submitButtonWrapper, submitButton,
            submitIcon, hideElement } = selectors;

        const style =
        `${ indexContainer } {
            max-width: 1110px;
            margin: 0 auto;
            margin-bottom: 120px;
        }
        ${ infoSection } {
            padding-bottom: 11px;
        }
        ${ emailSection } {
            background-image: url(${ config.backgroundImage });
            cursor: pointer;
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
            justify-content: center;
            align-items: center;
            width: 2200px;
            height: 710px;
            margin-left: -484px;
            background-size: cover;
        }
        ${ emailInfoSection } {
            display: flex;
            flex-direction: column;
            max-width: 100%;
            background: linear-gradient(113.69deg,rgba(254,254,254,.58) 400%,rgba(254,254,254,.8) 100%),linear-gradient(101.69deg,#fff -500px,rgba(255,255,255,.58) 0);
            border: 1px solid;
            border-image-source: linear-gradient(101.69deg,#FFFFFF 0.03%,rgba(255,255,255,0.58) 100.03%);
            margin-left: -595px;
            width: 620px;
            border-radius: 8px;
        }
        ${ title } {
            font-family: "Playfair Display";
            font-style: normal;
            font-weight: 600;
            font-size: 44px;
            line-height: 62px;
            text-transform: uppercase;
            color: #333;
            margin-left: 20px;
            margin-top: 20px;
            margin-bottom: 10px;
        }
        ${ subtitle } {
            font-family: Montserrat;
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 24px;
            color: #666;
            margin-bottom: 30px;
            margin-left: 22px;
        }
        ${ collectForm } {
            text-align: center;
            width: 585px;
            margin-left: 20px;
        }
        ${ emailForm } {
            width: 400px;
        }
        ${ emailInput } {
            width: 515px;
            height: 50px;
            border: none;
            padding: 0px 20px;
            font-size: 13px;
            display: inline-block;
            float: left;
            border: 1px solid #DDDDDD;
            border-radius: 5px;
            font-family: NunitoSans;
            font-style: normal;
            font-weight: 400;
            line-height: 22px;
        }
        ${ policyCheck } {
            float: left;
            position: relative;
            margin: 30px 0 !important;
        }
        ${ checkedBoxIcon } {
            margin-bottom: 5px;
            margin-right: 5px;
            position: absolute;
            top: -2px;
            left: 0;
        }
        ${ policyTextWrapper } {
            margin-left: 26px;
            width: 342px;
            height: auto;
            display: inline-block;
        }
        ${ policyText } {
            height: 100%;
            margin: 0;
            width: 500px;
        }
        ${ policyText } span {
            position: relative;
            bottom: 2px;
            font-family: 'Montserrat';
            font-style: normal;
            font-weight: 400;
            font-size: 12px;
            color: #666666;
            line-height: 18px;
            letter-spacing: 0.005em;
            text-align: center;
        }
        ${ submitButtonWrapper } {
            width: 140px;
            height: 50px;
            font-family: Roboto, sans-serif;
            opacity: 1;
            display: inline-block;
            float: left;
            margin-left: 77px;
            margin-top: -50px;
        }
        ${ submitButton } {
            text-align: center;
            width: 50%;
            height: 100%;
            outline: none;
            overflow-wrap: break-word;
            word-break: break-word;
            display: block;
            vertical-align: middle;
            color: rgb(255, 255, 255);
            font-size: 14px;
            background-color: #EB0D8A;
            border: 0px solid;
            margin-left: 20px;
            border-radius: 5px;
            border-top-left-radius: 0;
            border-bottom-left-radius: 0;
            font-family: NunitoSans;
            font-style: normal;
            font-weight: 400;
            line-height: 22px;
        }
        ${ submitIcon } {
            margin-top: -3px;
            position: relative;
            top: 1px;
            display: inline-block;
            line-height: 1;
            -webkit-font-smoothing: antialiased;
            max-width: 100%;
            vertical-align: middle;
            padding-top: 3px;
        }
        ${ hideElement } {
            display: none !important;
        }
        @media screen and (max-width: 768px) {
            ${ indexContainer } {
                margin-bottom: 80px;
            }
            ${ emailSection } {
                background-image: url(${ config.mobileBackgroundImage });
                background-size: cover;
                background-position: center;
                margin-left: 0;
                max-width: 100%;
                height: 735px;
            }
            ${ emailInfoSection } {
                max-width: 100%;
                height: 338px;
                margin-top: 350px;
                width: 370px;
                margin-left: 0;
            }
            ${ title } {
                margin: 15px 100px !important;
                font-size: 34px;
                line-height: 44px;
                letter-spacing: -.005em;
                text-align: left;
                margin-left: 20px !important;
            }
            ${ subtitle } {
                margin-bottom: 15px;
                letter-spacing: 0;
                text-align: left;
            }
            ${ collectForm } {
                width: 575px !important;
            }
            ${ emailInput } {
                width: 298px !important;
                height: 40px !important;
            }
            ${ policyCheck } {
                margin: 15px 0 !important;
            }
            ${ policyText } span {
                left: 1px !important;
                display: flex !important;
                flex-wrap: wrap !important;
                font-size: 12px !important;
                width: 60%;
            }
            ${ submitButtonWrapper } {
                width: 136px !important;
                margin-left: -138px !important;
                height: 40px !important;
                margin-top: -40px !important;
            }
            ${ submitIcon } {
                padding-top: 0;
                margin-top: -5px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { indexContainer, infoSection, emailSection, emailInfoSection, title, subtitle, collectForm, emailForm,
            emailInput, policyCheck, checkedBoxIcon, policyTextWrapper, policyText, submitButtonWrapper, submitButton,
            submitIcon, join, hideElement } = classes;

        const { emailPlaceholder, titleText, subtitleText, policyTextText } = config;
        const $nativeElement = Insider.dom(selectors.appendLocation);

        const html =
        `<div class="${ indexContainer }">
            <div class="${ infoSection }">
                <div class="${ emailSection }">
                    <div class="${ emailInfoSection }">
                        <div class="${ title }">${ titleText }</div>
                        <div class="${ subtitle }">${ subtitleText }</div>
                        <div class="${ collectForm }">
                            <div class="${ emailForm }">
                                <input class="${ emailInput }" type="text" placeholder="${ emailPlaceholder }">
                                <div class="${ policyCheck }">
                                    <div class="${ checkedBoxIcon }" alt="arrow">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <rect width="20" height="20" rx="5" fill="#333333"/>
                                    <path d="M8.984 16C8.62133 16 8.32267 15.8507 8.088 15.552L5.208 11.776C5.03733 11.52 4.97333 11.2427 5.016 10.944C5.05867 10.6453 5.19733 10.4 5.432 10.208C5.66667 10.016 5.93867 9.94133 6.248 9.984C6.55733 10.0267 6.808 10.176 7 10.432L8.888 12.896L13.624 5.312C13.7947 5.056 14.024 4.896 14.312 4.832C14.6 4.768 14.8827 4.81067 15.16 4.96C15.416 5.13067 15.576 5.36 15.64 5.648C15.704 5.936 15.6613 6.21867 15.512 6.496L9.912 15.456C9.69867 15.7973 9.4 15.968 9.016 15.968L8.984 16Z" fill="white"/>
                                    </svg>
                                    </div>
                                    <div class="${ policyTextWrapper }">
                                        <div class="${ policyText }">
                                            <span>${ policyTextText }</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="${ submitButtonWrapper }">
                                <button class="${ submitButton } ${ join }">
                                    <div class="${ submitIcon }">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="66" height="50" viewBox="0 0 66 50" fill="none">
                                            <g filter="url(#filter0_d)">
                                                <rect width="35.5905" height="2.01303" rx="1.00652" transform="matrix(-1 0 0 1 50.5906 24.0586)" fill="white"/>
                                                <rect width="35.5905" height="2.01303" rx="1.00652" transform="matrix(-1 0 0 1 50.5906 24.0586)" fill="url(#paint0_linear)"/>
                                                <rect width="13.9666" height="1.99522" rx="0.997612" transform="matrix(-0.700738 0.713419 0.700738 0.713419 49.6019 23.6128)" fill="white"/>
                                                <rect width="13.9666" height="1.99522" rx="0.997612" transform="matrix(-0.700738 0.713419 0.700738 0.713419 49.6019 23.6128)" fill="url(#paint1_linear)"/>
                                                <rect width="13.9666" height="1.99522" rx="0.997612" transform="matrix(0.700738 0.713419 0.700738 -0.713419 39.7157 16.4233)" fill="white"/>
                                                <rect width="13.9666" height="1.99522" rx="0.997612" transform="matrix(0.700738 0.713419 0.700738 -0.713419 39.7157 16.4233)" fill="url(#paint2_linear)"/>
                                            </g>
                                            <defs>
                                                <filter id="filter0_d" x="0" y="0" width="66" height="50" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                                    <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                                                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/>
                                                    <feOffset/>
                                                    <feGaussianBlur stdDeviation="7.5"/>
                                                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"/>
                                                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow"/>
                                                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape"/>
                                                </filter>
                                                <linearGradient id="paint0_linear" x1="17.7953" y1="0" x2="17.7953" y2="2.01303" gradientUnits="userSpaceOnUse">
                                                    <stop stop-color="white"/>
                                                    <stop offset="1" stop-color="white" stop-opacity="0"/>
                                                </linearGradient>
                                                <linearGradient id="paint1_linear" x1="6.98328" y1="0" x2="6.98328" y2="1.99522" gradientUnits="userSpaceOnUse">
                                                    <stop stop-color="white"/>
                                                    <stop offset="1" stop-color="white" stop-opacity="0"/>
                                                </linearGradient>
                                                <linearGradient id="paint2_linear" x1="6.98328" y1="0" x2="6.98328" y2="1.99522" gradientUnits="userSpaceOnUse">
                                                    <stop stop-color="white"/>
                                                    <stop offset="1" stop-color="white" stop-opacity="0"/>
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;

        $nativeElement.after(html).addClass(hideElement);
    };

    self.setEvents = () => {
        const { submitButton, emailInput } = selectors;

        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.send:button:${ variationId }`, submitButton,
            () => {
                const email = Insider.dom(emailInput).val();

                if (Insider.fns.containsEmail(email)) {
                    self.sendLeadCollection();
                }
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
            },
        });
    };

    self.createPayload = () => {
        payload = {
            is_frameless: true,
            form_data: [
                {
                    type: 'text',
                    id: '15452221711090',
                    text: '',
                    options: [
                        {
                            id: '15452221711090',
                            text: Insider.dom(selectors.emailInput).val(),
                            type: 'text',
                            inputType: 'email'
                        }
                    ],
                    questionId: '15452221711090',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '15554144661680',
                    text: '',
                    options: [
                        {
                            id: '15554144661680',
                            text: 'By checking this, you agree to our Terms and Conditions & Privacy Policy.',
                            type: 'checkbox',
                            inputType: 'policy-opt-in'
                        }
                    ],
                    questionId: '15554144661680',
                    required_question: 'true'
                },
            ],
            uid: userId,
            campaign_id: 6425,
            source: window.location.href,
            platform,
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
                    campaign_id: Number(6425)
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
})({});

false;
/* OPT-138730 END */