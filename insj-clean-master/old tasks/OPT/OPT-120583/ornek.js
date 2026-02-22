/* OPT-118040 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 106 : 107;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const leadVariationId = 253;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }`,
        wrapper: `ins-preview-wrapper-${ variationId }`,
        contentWrapper: `ins-content-wrapper-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        firstPage: `ins-first-page-${ variationId }`,
        secondPage: `ins-second-page-${ variationId }`,
        thirdPage: `ins-third-page-${ variationId }`,
        contentLeft: `ins-content-left-${ variationId }`,
        contentHeader: `ins-content-header-${ variationId }`,
        contentDescription: `ins-content-description-${ variationId }`,
        contentDescriptionFirst: `ins-content-description-first-${ variationId }`,
        form: `ins-form-${ variationId }`,
        formRow: `ins-form-row-${ variationId }`,
        formRowText: `ins-form-row-text-${ variationId }`,
        phoneCodeContainer: `ins-phone-code-container-${ variationId }`,
        noButton: `ins-no-button-${ variationId }`,
        contentRight: `ins-content-right-${ variationId }`,
        none: `ins-display-none-${ variationId }`,
        block: `ins-display-block-${ variationId }`,
        selectWrapper: `ins-select-wrapper-${ variationId }`,
        select: `ins-select-${ variationId }`,
        selectTrigger: `ins-select-trigger-${ variationId }`,
        customOptions: `ins-custom-options-${ variationId }`,
        customOption: `ins-custom-option-${ variationId }`,
        customOptionArrow: `ins-arrow-${ variationId }`,
        selected: `ins-selected-${ variationId }`,
        formInputContainer: `ins-form-input-container-${ variationId }`,
        errorBox: `ins-error-box-${ variationId }`,
        firstNameInput: `ins-first-name-${ variationId }`,
        surnameInput: `ins-surname-${ variationId }`,
        dateInput: `ins-date-${ variationId }`,
        emailInput: `ins-email-${ variationId }`,
        phoneInput: `ins-phone-input-${ variationId }`,
        errorBorder: `ins-error-border-${ variationId }`,
        continueButton: `ins-continue-button-${ variationId }`,
        sendButton: `ins-send-button-${ variationId }`,
        activePage: `ins-active-page-${ variationId }`,
        bannerContainer: `ins-banner-container-${ variationId }`,
        bannerInnerContainer: `ins-banner-inner-container-${ variationId }`,
        bannerTitle: `ins-banner-title-${ variationId }`,
        bannerSignupButton: `ins-banner-signup-button-${ variationId }`,
        triangleButton: `ins-triangle-button-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        partnerFooter: 'footer.reebok-footer',
        partnerBanner: '.footer-block--newsletter'
    });

    const configs = {
        errorMessages: {
            requiredText: 'This field is required.',
            validDateText: 'Please enter a valid date format (MM/DD/YYYY)',
            validEmailText: 'Please enter a valid email address',
            validPhoneNumberText: 'Please enter a valid phone number'
        },
        firstPageConfig: {
            backgroundImage: 'https://image.useinsider.com/reebokau/defaultImageLibrary/firstpage-1676982553.jpeg',
            header: 'PAIR UP WITH US & GET 15% OFF',
            descriptionFirst: 'Sign up for Reebok emails, featuring exclusive offers, latest product info, upcoming events, and more. 15% off valid on first purchase only. See our',
            privacyPolicyLink: 'https://reebok.com.au/pages/privacy-policy',
            privacyPolicyText: 'Privacy Policy',
            descriptionEnd: ' for details.',
            formRowText: 'Enter your DOB for a Birthday surprise!',
            buttonText: 'Continue',
            firstNameInputPlaceholder: 'First Name',
            firstNameInputRequired: true,
            firstNameInputType: 'text',
            surnameInputPlaceholder: 'Surname',
            surnameInputRequired: false,
            surnameInputType: 'text',
            dateInputPlaceholder: 'MM/DD/YYYY',
            dateInputRequired: true,
            dateInputType: 'date',
            emailInputPlaceholder: 'Email',
            emailInputRequired: true,
            emailInputType: 'email'
        },
        secondPageConfig: {
            backgroundImage: 'https://image.useinsider.com/reebokau/defaultImageLibrary/secondpage-1676931201.jpeg',
            header: 'Want SMS-only deals?',
            descriptionFirst: 'Enter your number to get SMS-only deals',
            contentDescription: 'By submitting this form and signing up for texts, you consent to receive marketing text messages (e.g. promos, cart reminders) from Reebok at the number provided, including messages sent by autodialer. Consent is not a condition of purchase. Msg & data rates may apply. Msg frequency varies. Unsubscribe at any time by replying STOP or clicking the unsubscribe link (where available).',
            privacyPolicyLink: 'https://reebok.com.au/pages/privacy-policy',
            privacyPolicyText: 'Privacy Policy',
            termsAndConditionsLink: 'https://reebok.com.au/terms-and-conditions/',
            termsAndConditionsText: 'Terms',
            buttonText: 'Send',
            noButtonText: 'No, I Don\'t Want Texts',
            selectedOptionText: 'AU (+61)',
            selectedOptionValue: '+61',
            phoneInputType: 'phone',
            phoneInputRequired: true,
            phoneInputPlaceholder: 'Phone Number'
        },
        thirdPageConfig: {
            backgroundImage: 'https://image.useinsider.com/reebokau/defaultImageLibrary/thirdpage-1676931211.jpeg',
            header: 'Thanks for joining!',
            description: 'Check your email for your signup discount voucher.',
        },
        bannerConfig: {
            title: 'JOIN REEBOK AND GET 15% OFF',
            buttonText: 'SIGN UP FOR FREE'
        },
        triangleButtonConfig: {
            buttonText: 'Get 15% Off'
        }
    };

    const pageCountStorageName = 'ins-page-count-118040';
    const pageCountStorage = Insider.storage.session.get(pageCountStorageName) || 1;
    const isTriangleShowStorageName = 'ins-is-triangle-show-118040';
    const isTriangleShow = !!Insider.storage.session.get(isTriangleShowStorageName);

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            !isTriangleShow && self.buildPopup();
            self.buildBanner();
            self.buildTriangleButton();
            self.setEvents();
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ wrapper }, ${ style }`).remove();

        (pageCountStorage <= 2) && Insider.storage.session.set({ name: pageCountStorageName, value: 1 });
    };

    self.buildCSS = () => {
        const { wrapper, contentWrapper, closeButton, firstPage, secondPage, thirdPage, contentLeft,
            contentHeader, contentDescription, contentDescriptionFirst, form, formRow, phoneCodeContainer,
            formRowText, noButton, contentRight, none, block, selectWrapper, selectTrigger, select,
            customOptions, customOption, customOptionArrow, formInputContainer, errorBox, errorBorder,
            triangleButton, phoneInput, bannerContainer, bannerInnerContainer, bannerTitle,
            bannerSignupButton } = selectors;
        const { style } = classes;
        const { firstPageConfig, secondPageConfig, thirdPageConfig } = configs;

        const customStyle =
        `@keyframes ins-fade-in {
            from {
                opacity: 0;
            }
            to {
                opacity: 1;
            }
        }
        ${ triangleButton } {
            position: fixed;
            width: 200px;
            height: 200px;
            background-color: #fff;
            display: block;
            z-index: 90001;
            bottom: -200px;
            left: -200px;
            transform: rotate(45deg);
            text-align: center;
            font-size: 17px;
            color: rgb(0, 0, 0);
            font-family: Arial, 'Helvetica Neue', Helvetica, sans-serif;
            font-weight: bold;
            filter: drop-shadow(rgba(0, 0, 0, 0.15) 0px 0px 30px);
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            padding-top: 4px;
            cursor: pointer;
            transition: all .5s ease;
        }
        ${ wrapper } * , ${ bannerContainer } *{
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            line-height: normal;
            letter-spacing: 0;
        }
        ${ wrapper } {
            display: flex;
            z-index: 90000;
            position: fixed;
            left: 0px;
            top: 0px;
            width: 100%;
            height: 100%;
            justify-content: center;
            align-items: center;
            background-color: rgba(20, 20, 20, 0.6);
            animation-duration: 0.35s;
            animation-timing-function: ease;
            animation-play-state: running;
            animation-delay: 0s;
            animation-iteration-count: 1;
            animation-fill-mode: forwards;
            animation-name: ins-fade-in;
            transition: all .5s ease;
        }
        ${ contentWrapper } {
           position: relative;
           min-width: 200px;
           max-width: 780px;
           background-color: #fff;
           border-radius: 4px;
           display: flex;
           flex: 1 1 0%;
           font-family: NeuePlak, Geneva, Tahoma, Verdana, sans-serif;
           box-shadow: rgba(0, 0, 0, 0.15) 0px 0px 30px;
           margin: 0 20px;
        }
        @media screen and (max-width: 767px) and (orientation: landscape) {
            ${ contentWrapper } {
              scale: 0.5;
            }
        }
        ${ closeButton } {
            position: absolute;
            right: 8px;
            top: 6px;
            cursor: pointer;
            width: 35px;
            height: 35px;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 24px;
            background-color: #fff;
            border-radius: 50%;
        }
        ${ firstPage }, ${ secondPage }, ${ thirdPage } {
            display: flex;
            flex: 1 1 0%;
            min-height: 500px;
        }
        ${ contentLeft } {
            width: 100%;
            height: 100%;
            text-align: center;
            padding: 30px 21px;
            display: flex;
            flex-direction: column;
            gap: 14px;
        }
        ${ secondPage } ${ contentLeft } {
            padding-top: 60px;
        }
        ${ thirdPage } ${ contentLeft } {
            justify-content: center;
            gap: 20px;
        }
        ${ contentHeader } {
            font-size: 36px;
            color: #373f47;
            font-weight: bold;
            font-family: NeuePlak, Geneva, Tahoma, Verdana, sans-serif;
            text-transform: none;
        }
        ${ secondPage } ${ contentHeader } {
            font-family: Poppins, 'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-weight: bold;
        }
        ${ thirdPage } ${ contentHeader } {
            font-size: 30px;
            color: #373f47;
            font-family: Poppins, 'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-weight: bold;
        }

        ${ contentDescription } {
            font-size: 14px;
            font-family: NeuePlak, Geneva, Tahoma, Verdana, sans-serif;
            line-height: normal;
            letter-spacing: normal;
        }
        ${ secondPage } ${ contentDescriptionFirst } {
            font-size: 16px;
            color: rgb(55, 63, 71);
            font-family: Poppins, 'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-weight: 400;
        }
        ${ secondPage } ${ contentDescription } {
            font-size: 10px;
            color: #91979f;
            font-family: Poppins, 'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-weight: 400;
            line-height: 18px;
        }
        ${ thirdPage } ${ contentDescription } {
            color: #333333;
            font-size: 18px;
            font-family: Poppins, 'Helvetica Neue', Helvetica, Arial, sans-serif;
            font-weight: 400;
        }
        ${ contentDescription } a {
            color: #0066cc;
        }
        ${ form } {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }
        ${ form } input {
            width: 100%;
            border-radius: 4px;
            height: 50px;
            text-align: left;
            color: #000;
            font-family: Poppins, "Helvetica Neue", Helvetica, Arial, sans-serif;
            font-size: 16px;
            font-weight: 400;
            background-color: rgb(255, 255, 255);
            border: 1px solid rgb(96, 106, 114);
            outline: none;
            text-indent: 10px;
        }
        ${ form } input:focus-visible {
            box-shadow: none;
        }
        ${ form } input:hover, ${ form } input:focus {
            border: 1px solid #000;
        }
        ${ form } button {
            background: rgb(33, 29, 28);
            border-radius: 6px;
            color: rgb(255, 255, 255);
            font-family: NeuePlak, Geneva, Tahoma, Verdana, sans-serif;
            font-size: 18px;
            font-weight: 700;
            text-align: center;
            cursor: pointer;
            height: 54px;
            width: 100%;
            border: none;
            outline: none;
        }

        ${ formRow } {
            display: flex;
            gap: 10px;
            position: relative;
        }
        ${ formInputContainer } {
            position: relative;
            width: 100%;
        }
        ${ secondPage } ${ formRow } button {
            padding: 0 10px;
            height: 50px;
            width: auto;
            font-size: 20px;
        }
        ${ phoneCodeContainer } {
            display: flex;
            border: 1px solid rgb(96, 106, 114);
            align-items: center;
            justify-content: center;
            border-radius: 4px;
            position: relative;
        }
        ${ phoneCodeContainer }:hover, ${ phoneCodeContainer }:focus-within {
            border: 1px solid #000;
        }
        ${ phoneCodeContainer } > input, ${ phoneCodeContainer } > input:hover,
        ${ phoneCodeContainer } > input:focus{
            border: none;
        }
        ${ formRowText } {
            font-family: NeuePlak, Geneva, Tahoma, Verdana, sans-serif;
            font-weight: 400;
            font-size: 11px;
        }
        ${ secondPage } ${ phoneInput } {
            font-size: 14px;
        }
        ${ secondPage } ${ noButton } {
            background: none;
            color: rgb(96, 106, 114);
            border: none;
            outline: none;
            font-family: Poppins, "Helvetica Neue", Helvetica, Arial, sans-serif;
            font-size: 16px;
            font-weight: 700;
            padding: 10px 0;
            cursor: pointer;
        }
        ${ contentRight } {
            width: 50%;
            height: 100%;
            min-height: 500px;
            overflow: hidden;
            display: none;
            border-top-right-radius: 4px;      
            border-bottom-right-radius: 4px;
            background-repeat: no-repeat !important;
            background-size: cover !important;
            background-position: 50% 50% !important;     
        }
        ${ firstPage } ${ contentRight } {
            background: url("${ firstPageConfig.backgroundImage }");
        }
        ${ secondPage } ${ contentRight } {
            background: url("${ secondPageConfig.backgroundImage }");
        }
        ${ thirdPage } ${ contentRight } {
            background: url("${ thirdPageConfig.backgroundImage }");
        }
        @media screen and (min-width: 576px) {
            ${ contentLeft } {
                width: 50%;
            }
            ${ contentRight } {
                display: block !important;
            }
        }
        ${ selectWrapper } {
            position: relative;
            user-select: none;
        }
        ${ select } {
            position: relative;
            display: flex;
            flex-direction: column;
            width: 85px;
        }
        ${ selectTrigger } {
            position: relative;
            display: flex;
            align-items: center;
            height: 50px;
            cursor: pointer;
            padding-left: 8px;
            font-size: 14px;
        }
        ${ customOptions } {
            position: absolute;
            display: none;
            top: 102%;
            left: 0;
            right: 0;
            border: 1px solid #000;
            border-top: 0;
            background: #fff;
            z-index: 2;
            width: 100%;
            height: 120px;
            overflow: auto;
        }
        ${ customOptions }::-webkit-scrollbar {
            display: none;
        }
        ${ customOption } {
            position: relative;
            display: block;
            padding-left: 9px;
            line-height: 40px;
            cursor: pointer;
            text-align: left;
        }
        ${ customOption }:hover {
            cursor: pointer;
            background-color: rgb(230, 230, 230);
        }
        ${ customOptionArrow } {
            position: absolute;
            height: 6px;
            width: 6px;
            right: 2px;
            top: 20px;
            display: block !important;
        }
        ${ customOptionArrow }::before, ${ customOptionArrow }::after {
            content: "";
            position: absolute;
            bottom: 0px;
            width: 0.15rem;
            height: 100%;
        }
        ${ customOptionArrow }::before {
            left: 2px;
            transform: rotate(-45deg);
            background-color: #000;
        }
        ${ customOptionArrow }::after {
            left: 6px;
            transform: rotate(45deg);
            background-color: #000;
        }
        ${ errorBox } {
            border-radius: 4px;
            box-shadow: rgba(0, 0, 0, 0.26) 1px 1px 4px 0px;
            border: 1px solid rgb(208, 51, 31);
            background-color: rgb(248, 236, 233);
            position: absolute;
            z-index: 4;
            right: 0px;
            border-radius: 4px;
            animation: 0.4s ease 0s 1 normal none running ins-fade-in;
            top: 60px;
            font-size: 14px;
            padding: 8px;
            font-family: Poppins, "Helvetica Neue", Helvetica, Arial, sans-serif;
            color: rgb(208, 51, 31);
        }
        ${ errorBox }::before {
            content: '';
            display: block;
            position: absolute;
            width: 0;
            height: 0;
            border-style: solid;
            border-width: 9px;
            left: 7px;
            top: -17px;
            border-color: transparent transparent #D0331F transparent;
        }
        ${ errorBox }::after {
            content: '';
            display: block;
            position: absolute;
            width: 0;
            height: 0;
            border-style: solid;
            left: 8px;
            border-width: 8px;
            top: -15px;
            border-color: transparent transparent rgb(248, 236, 233) transparent;
        }
        ${ errorBorder } {
            border: 1px solid rgb(208, 51, 31) !important;
        }
        ${ none } {
            display: none;
        }
        ${ block } {
            display: block;
        }
        ${ bannerContainer } {
            background-color: #e41d1b;
            margin: 30px 0;
        }
        ${ bannerInnerContainer } {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 1.5rem;
            flex-wrap: wrap;
            padding: 60px 15px;
        }
        ${ bannerTitle } {
            color: #fff;
            font-size: 30px;
            text-transform: uppercase;
            width: 100%;
            margin-left: auto;
            text-align: center;
        }
        ${ bannerSignupButton } {
            background: #121212;
            color: #ffffff;
            border: 1px solid;
            padding: 10px;
            width: fit-content;
            height: fit-content;
            flex: 0;
            font-size: 2rem;
            white-space: nowrap;
            align-self: center;
            margin: 0 auto;
            cursor: pointer;
        }
        @media screen and (min-width: 750px) {
            ${ bannerTitle } {
                width: 35%;
                text-align: left;
            }
            ${ bannerSignupButton } {
                margin-left: 0;
                margin-right: auto;
            }
        }`;

        Insider.dom('<style>').addClass(style).html(customStyle).appendTo('head');
    };

    self.buildPopup = () => {
        const { wrapper, contentWrapper, closeButton, firstPage, secondPage, thirdPage, contentLeft, contentHeader,
            contentDescription, form, formRow, formRowText, contentDescriptionFirst, contentRight, goal, noButton,
            phoneCodeContainer, none, selectWrapper, customOptionArrow, selectTrigger, select, customOptions,
            formInputContainer, firstNameInput, surnameInput, dateInput, phoneInput, emailInput, continueButton,
            sendButton, activePage } = classes;
        const { firstPageConfig, secondPageConfig, thirdPageConfig } = configs;

        const outerHTML =
        `<div class="${ wrapper }">
            <div class="${ contentWrapper }">
                <div class="${ closeButton }">&#x2715</div>
                <div class="${ firstPage } ${ activePage }">
                    <div class="${ contentLeft }">
                        <h1 class="${ contentHeader }">${ firstPageConfig.header }</h1>
                        <p class="${ contentDescription }">
                            ${ firstPageConfig.descriptionFirst }
                            <a href="${ firstPageConfig.privacyPolicyLink }">
                                ${ firstPageConfig.privacyPolicyText }
                            </a> 
                            ${ firstPageConfig.descriptionEnd }
                        </p>
                        <div class="${ form }">
                            <div class="${ formRow }">
                                <div class="${ formInputContainer }">
                                    <input
                                        type="text"
                                        data-type="${ firstPageConfig.firstNameInputType }"
                                        data-required="${ firstPageConfig.firstNameInputRequired }"
                                        placeholder="${ firstPageConfig.firstNameInputPlaceholder }"
                                        class="${ firstNameInput }" >
                                </div>
                                <div class="${ formInputContainer }">
                                    <input
                                        type="text"
                                        data-required="${ firstPageConfig.surnameInputRequired }"
                                        data-type="${ firstPageConfig.surnameInputType }"
                                        placeholder="${ firstPageConfig.surnameInputPlaceholder }"
                                        class="${ surnameInput }">
                                </div>
                            </div>
                            <div class="${ formRow }">
                                <div class="${ formInputContainer }">
                                    <input
                                        type="text"
                                        data-type="${ firstPageConfig.dateInputType }"
                                        data-required="${ firstPageConfig.dateInputRequired }"
                                        placeholder="${ firstPageConfig.dateInputPlaceholder }"
                                        class="${ dateInput }" >
                                </div>
                            </div>
                            <div class="${ formRow } ${ formRowText }">
                                ${ firstPageConfig.formRowText }
                            </div>
                            <div class="${ formRow }">
                                <div class="${ formInputContainer }">
                                    <input
                                        type="email"
                                        data-type="${ firstPageConfig.emailInputType }"
                                        data-required="${ firstPageConfig.emailInputRequired }" 
                                        placeholder="${ firstPageConfig.emailInputPlaceholder }"
                                        class="${ emailInput }" >
                                </div>
                            </div>
                            <div class="${ formRow }">
                                <button class="${ continueButton } ${ goal }">${ firstPageConfig.buttonText }</button>
                            </div>
                        </div>
                    </div>
                    <div class="${ contentRight }"></div>
                </div>
                <div class="${ secondPage } ${ none }">
                    <div class="${ contentLeft }">
                        <h1 class="${ contentHeader }">${ secondPageConfig.header }</h1>
                        <p class="${ contentDescriptionFirst }">${ secondPageConfig.descriptionFirst }</p>
                        <p class="${ contentDescription }">
                            ${ secondPageConfig.contentDescription }
                            <a href="${ secondPageConfig.privacyPolicyLink }">
                                ${ secondPageConfig.privacyPolicyText }
                            </a> &
                            <a href="${ secondPageConfig.termsAndConditionsLink }">
                                ${ secondPageConfig.termsAndConditionsText }
                            </a>
                        </p>
                        <div class="${ form }">
                            <div class="${ formRow }">
                                <div class="${ phoneCodeContainer }">
                                    <div class="${ selectWrapper }">
                                        <div class="${ customOptionArrow }"></div>
                                        <div class="${ select }">
                                            <div class="${ selectTrigger }"
                                                data-value="${ secondPageConfig.selectedOptionValue }">
                                                <span>${ secondPageConfig.selectedOptionText }</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="${ customOptions }"></div>
                                    <input 
                                        type="tel"
                                        data-type="${ secondPageConfig.phoneInputType }"
                                        data-required="${ secondPageConfig.phoneInputRequired }"
                                        placeholder="${ secondPageConfig.phoneInputPlaceholder }"
                                        class="${ phoneInput }" >
                                </div>
                                <button class="${ goal } ${ sendButton }">${ secondPageConfig.buttonText }</button>
                            </div>
                        </div>
                        <button class="${ noButton }">${ secondPageConfig.noButtonText }</button>
                    </div>
                    <div class="${ contentRight }"></div>
                </div>
                <div class="${ thirdPage } ${ none }">
                    <div class="${ contentLeft }">
                        <h1 class="${ contentHeader }">${ thirdPageConfig.header }</h1>
                        <p class="${ contentDescription }">${ thirdPageConfig.description }</p>
                    </div>
                    <div class="${ contentRight }"></div>
                </div>
            </div>
        </div>`;

        Insider.dom('body').append(outerHTML);
    };

    self.buildBanner = () => {
        const { partnerFooter, partnerBanner } = selectors;
        const { bannerContainer, bannerInnerContainer, bannerTitle, bannerSignupButton } = classes;
        const { bannerConfig } = configs;

        const bannerHTML =
        `<div class="${ bannerContainer }">
            <div class="${ bannerInnerContainer }">
                <h2 class="${ bannerTitle }">${ bannerConfig.title }</h2>
                <button class="${ bannerSignupButton }">${ bannerConfig.buttonText }</button>
            </div>
        </div>`;

        Insider.dom(partnerFooter).prepend(bannerHTML);
        Insider.dom(partnerBanner).exists() && Insider.dom(partnerBanner).remove();
    };

    self.buildTriangleButton = () => {
        const { triangleButton } = classes;
        const { triangleButtonConfig } = configs;

        const buttonHTML = `<div class="${ triangleButton }">${ triangleButtonConfig.buttonText }</div>`;

        Insider.dom('body').append(buttonHTML);

        isTriangleShow && Insider.dom(selectors.triangleButton).css({ bottom: '-100px', left: '-100px' });
    };

    self.setEvents = () => {
        const { selectTrigger, customOptions, customOption, form, closeButton, wrapper, firstPage,
            secondPage, continueButton, sendButton, thirdPage, errorBox, noButton, triangleButton,
            bannerSignupButton } = selectors;
        const { block, selected, none, activePage } = classes;

        Insider.eventManager.once(`click.open:popup:with:button:${ variationId }`, `${ triangleButton },
        ${ bannerSignupButton }`, () => {
            self.buildPopup();

            Insider.dom(triangleButton).css({ bottom: '-200px', left: '-200px' });

            Insider.storage.session.set({ name: pageCountStorageName, value: 1 });
        });

        Insider.eventManager.once(`click.close:popup:${ variationId }`, `${ closeButton }, ${ noButton }`, (event) => {
            self.sendLeadRequest();

            Insider.dom(wrapper).remove();
            (pageCountStorage <= 2) && Insider.dom(triangleButton).css({ bottom: '-100px', left: '-100px' });

            Insider.storage.session.set({ name: isTriangleShowStorageName, value: true });

            event.target.className.indexOf(classes.closeButton) > -1 &&
                Insider.campaign.info.storeCloseLog(variationId);
        });

        Insider.eventManager.once(`focusout.check:error:${ variationId }`, `${ form } input`, (event) => {
            self.inputValidation(event.target);
        });

        Insider.eventManager.once(`keypress.mask:date:format:${ variationId }`, `${ form } input[data-type="date"]`,
            (event) => {
                if (event.keyCode < 47 || event.keyCode > 57 || Insider.dom(event.target).val().length >= 10) {
                    event.preventDefault();
                }

                const $input = Insider.dom(event.target);
                const len = $input.val().length;

                (len !== 1 || len !== 3) && (event.keyCode === 47) && event.preventDefault();

                if (len === 2) {
                    const month = Number($input.val());

                    (month > 12 || month === 0) && $input.val('01');

                    $input.val(`${ $input.val() }/`);
                }

                if (len === 5) {
                    const [month, day] = $input.val().split('/');

                    (Number(day) > 31 || Number(day) === 0) && $input.val(`${ month }/01`);

                    $input.val(`${ $input.val() }/`);
                }
            });

        Insider.eventManager.once(`click.proceed:first:page:${ variationId }`, continueButton, () => {
            Insider.dom(`${ firstPage } input`).accessNodes((element) => {
                self.inputValidation(element);
            });

            if (!Insider.dom(errorBox).exists()) {
                Insider.dom(firstPage).addClass(none).removeClass(activePage);
                Insider.dom(secondPage).removeClass(none).addClass(activePage);

                self.addCountryCodes();

                Insider.storage.session.set({ name: pageCountStorageName, value: 2 });
            }
        });

        Insider.eventManager.once(`click.toggle:phone:dropdown:${ variationId }`, selectTrigger, () => {
            Insider.dom(customOptions).toggleClass(block);
        });

        Insider.eventManager.once(`click.select:option:${ variationId }`, customOption, (event) => {
            Insider.dom(event.target).addClass(selected);
            Insider.dom(selectors.selected).removeClass(selected);
            Insider.dom(customOptions).removeClass(block);

            Insider.dom(selectTrigger).attr('data-value', Insider.dom(event.target).attr('data-value'));
            Insider.dom(`${ selectTrigger } > span`).text(event.target.textContent);
        });

        Insider.eventManager.once(`click.proceed:second:page:${ variationId }`, sendButton, () => {
            Insider.dom(`${ secondPage } input`).accessNodes((element) => {
                self.inputValidation(element);
            });

            if (!Insider.dom(errorBox).exists()) {
                Insider.dom(secondPage).addClass(none).removeClass(activePage);
                Insider.dom(thirdPage).removeClass(none).addClass(activePage);

                Insider.storage.session.set({ name: isTriangleShowStorageName, value: false });
                Insider.storage.session.set({ name: pageCountStorageName, value: 3 });
            }
        });
    };

    self.inputValidation = (currentInput) => {
        const $input = Insider.dom(currentInput);

        switch ($input.attr('data-type')) {
            case 'text':
                self.requiredValidator($input);

                break;
            case 'date':
                self.requiredValidator($input) && self.dateValidator($input);

                break;
            case 'email':
                self.requiredValidator($input) && self.emailValidator($input);

                break;
            case 'phone':
                self.requiredValidator($input) && self.phoneValidator($input);

                break;
        }
    };

    self.requiredValidator = ($input) => {
        const { errorBox, errorBorder } = classes;
        const { phoneCodeContainer } = selectors;

        if ($input.attr('data-required') === 'true' && $input.val().length === 0) {
            const { errorMessages } = configs;
            const newError = Insider.dom('<div>').text(errorMessages.requiredText).addClass(errorBox);

            ($input.attr('data-type') === 'phone') ? Insider.dom(phoneCodeContainer).addClass(errorBorder) :
                $input.addClass(errorBorder);

            !$input.next().exists() && $input.after(newError);

            return false;
        }

        ($input.attr('data-type') === 'phone') ? Insider.dom(phoneCodeContainer).removeClass(errorBorder) :
            $input.removeClass(errorBorder);

        $input.next().exists() && $input.next().remove();

        return true;
    };

    self.dateValidator = ($input) => {
        const { errorBox, errorBorder } = classes;
        const year = $input.val().split('/')[2];

        if ($input.val() < 10 || year > new Date().getFullYear() || year < 1900) {
            const { errorMessages } = configs;
            const newError = Insider.dom('<div>').text(errorMessages.validDateText).addClass(errorBox);

            newError.text(errorMessages.validDateText);

            !$input.hasClass(errorBorder) && $input.addClass(errorBorder);

            $input.next().exists() ? $input.next().text(errorMessages.validDateText) : $input.after(newError);
        } else {
            $input.removeClass(errorBorder);

            $input.next().exists() && $input.next().remove();
        }
    };

    self.emailValidator = ($input) => {
        const { errorBox, errorBorder } = classes;
        const regex = /^\w+([\\.-]?\w+)*@\w+([\\.-]?\w+)*(\.\w{2,3})+$/;

        if (!regex.test($input.val())) {
            const { errorMessages } = configs;
            const newError = Insider.dom('<div>').text(errorMessages.validEmailText).addClass(errorBox);

            newError.text(errorMessages.validEmailText);

            !$input.hasClass(errorBorder) && $input.addClass(errorBorder);

            $input.next().exists() ? $input.next().text(errorMessages.validEmailText) : $input.after(newError);
        } else {
            $input.removeClass(errorBorder);

            $input.next().exists() && $input.next().remove();
        }
    };

    self.phoneValidator = ($input) => {
        const { errorBox, errorBorder } = classes;
        const { phoneCodeContainer, selectTrigger } = selectors;
        const countryCode = Insider.dom(selectTrigger).attr('data-value');

        if (!Insider.fns.isValidPhoneNumber(`${ countryCode }${ $input.val() }`)) {
            const { errorMessages } = configs;
            const newError = Insider.dom('<div>').text(errorMessages.validPhoneNumberText).addClass(errorBox);

            newError.text(errorMessages.validPhoneNumberText);

            !Insider.dom(phoneCodeContainer).hasClass(errorBorder) &&
                Insider.dom(phoneCodeContainer).addClass(errorBorder);

            $input.next().exists() ? $input.next().text(errorMessages.validPhoneNumberText) : $input.after(newError);
        } else {
            Insider.dom(phoneCodeContainer).removeClass(errorBorder);

            $input.next().exists() && $input.next().remove();
        }
    };

    self.sendLeadRequest = () => {
        const { firstNameInput, surnameInput, emailInput, dateInput, phoneInput, selectTrigger } = selectors;
        const pageCount = Insider.storage.session.get(pageCountStorageName) || 1;
        const inputs = {
            firstName: Insider.dom(firstNameInput).val() || '',
            surname: Insider.dom(surnameInput).val() || '',
            date: Insider.dom(dateInput).val() || '',
            email: Insider.dom(emailInput).val() || '',
            phone: Insider.dom(phoneInput).val() ?
                `${ Insider.dom(selectTrigger).attr('data-value') }${ Insider.dom(phoneInput).val() }` : ''
        };

        const leadFormData = [
            {
                type: 'text',
                id: '1680245057135',
                text: '',
                options: [
                    {
                        id: '1680245057135',
                        text: inputs.firstName,
                        type: 'text',
                        inputType: 'text'
                    }
                ],
                questionId: '1680245057135',
                required_question: 'true'
            },
            {
                type: 'text',
                id: '1680245062482',
                text: '',
                options: [
                    {
                        id: '1680245062482',
                        text: inputs.surname,
                        type: 'text',
                        inputType: 'text'
                    }
                ],
                questionId: '1680245062482',
                required_question: 'true'
            },
            {
                type: 'text',
                id: '1680245064644',
                text: '',
                options: [
                    {
                        id: '1680245064644',
                        text: inputs.date,
                        type: 'text',
                        inputType: 'bi'
                    }
                ],
                questionId: '1680245064644',
                required_question: 'true'
            },
            {
                type: 'text',
                id: '1545222171109',
                text: '',
                options: [
                    {
                        id: '1545222171109',
                        text: inputs.email,
                        type: 'text',
                        inputType: 'email'
                    }
                ],
                questionId: '1545222171109',
                required_question: 'true'
            },
            {
                type: 'text',
                id: '1545405740653',
                text: '',
                options: [
                    {
                        id: '1545405740653',
                        text: inputs.phone,
                        type: 'text',
                        inputType: 'tel'
                    }
                ],
                questionId: '1545405740653',
                required_question: 'true'
            },
            {
                type: 'text',
                id: '1555414466168',
                text: '',
                options: [
                    {
                        id: '1555414466168',
                        text: 'By submitting this form, you are giving consent for your e-mail to be used and disclosed.',
                        type: 'checkbox',
                        inputType: 'email-opt-in'
                    }
                ],
                questionId: '1555414466168',
                required_question: 'true'
            }
        ];

        const leadData = {
            is_frameless: true,
            form_data: leadFormData,
            uid: Insider.getUserId(),
            campaign_id: leadVariationId,
            source: window.location !== window.parent.location ? document.referrer : document.location.href,
            platform: 'web',
            coupon_action: {
                type: 'none',
                email: '',
                coupon_code: ''
            },
            partner_doie: false,
            personalization_idoie: false
        };

        (pageCount > 1) && Insider.request.post({
            url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ Insider.partner.name }`,
            headers: {
                'Content-Type': 'application/json',
                'partner': Insider.partner.name
            },
            data: Insider.fns.stringify(leadData),
            parse: true,
            success() {
                Insider.eventManager.dispatch('leadCollection:userData:sent', {
                    campaignId: leadVariationId,
                    formData: leadFormData,
                    email: inputs.email,
                });
            }
        });
    };

    self.addCountryCodes = () => {
        const { customOptions } = selectors;
        const { customOption } = classes;

        let countryCodesHTML = '';

        if (Insider.fns.isArray(Insider.__external.countryCodes118040)) {
            Insider.__external.countryCodes118040.forEach((countryCode) => {
                countryCodesHTML +=
                `<span class="${ customOption } ${ countryCode.name === 'au' ? 'selected' : '' }"
                    data-country-name="${ countryCode.name }" data-value="${ countryCode.value }">
                    ${ countryCode.text }
                </span>`;
            });
        } else {
            Insider.logger.log('Insider.__external.countryCodes118040 is not found.');
        }

        Insider.dom(customOptions).append(countryCodesHTML);
    };

    self.init();
})({});

true;
/* OPT-118040 END */


// Insider.eventManager.once('click.send:custom:fields:' + camp.id, '.ins-adaptive-button-container', function (event) {
//     var payload = {
//         campaign_id: 141,
//         coupon_action: {
//             type: 'none',
//             email: '',
//             coupon_code: ''
//         },
//         form_data: [
//             {
//                 id: '7406741596772',
//                 options: [{
//                     id: 'answer',
//                     text: Insider.dom('.ins-survey-input textarea').val() || '',
//                     type: 'text'
//                 }],
//                 type: 'text',
//                 text: '¡NECESITAMOS TU AYUDA! Ayúdanos a mejorar',
//                 required_question: 'false'
//             }
//         ],
//         is_frameless: true,
//         partner_doie: Insider.__external.PARTNER_DOIE,
//         personalization_idoie: false,
//         platform: Insider.browser.getPlatform(),
//         source: window.location.href,
//         uid: Insider.getUserId()
//     };

//     setTimeout(function () {
//         Insider.request.post({
//             url: 'https://carrier.useinsider.com/v2/form/save-questionnaire/' + Insider.partner.name,
//             data: Insider.fns.stringify(payload),
//             headers: {
//                 'Content-Type': 'application/json',
//                 'partner': Insider.partner.name
//             },
//             parse: true,
//             success: function () {
//                 Insider.dom('div#ins-survey-questionnaire').css('height', '63px', 'important');
//                 Insider.dom('.ins-slider-container').css('height', '48px', 'important')
//                     .css('transform', 'translate3d(-440px, 0px, 0px)');
//                 Insider.dom('.ins-question-title').css('margin', '20px 20px 39px 20px', 'important')
//                     .css('font-weight', '400', 'important');
//                 Insider.dom('div[id^="wrap-close-button"]').css({
//                     'top': '17px',
//                     'right': '15px',
//                 })

//                 Insider.dom('div[data-element-name="Page 2"]').addClass('ins-active-slide');
//             },
//         });
//     }, 1000);

//     /* OPT-100903 START */
//     self.createPayload = function () {
//         return {
//             form_data: [
//                 {
//                     id: '1545222181559',
//                     questionId: '1545222181559',
//                     required_question: 'true',
//                     text: '',
//                     type: 'text',
//                     options: [{
//                         id: '1545222181559',
//                         inputType: 'text',
//                         text: Insider.dom(selectors.input).val(),
//                         type: 'text'
//                     }]
//                 },
//                 {
//                     id: '1664875449544',
//                     questionId: '1664875449544',
//                     required_question: 'true',
//                     text: '',
//                     type: 'text',
//                     options: [{
//                         id: '1664875449544',
//                         inputType: 'text',
//                         text: 'Pospago Portabilidad',
//                         type: 'text',
//                     }]
//                 },
//             ],
//             uid: Insider.getUserId(),
//             campaign_id: leadCampaignId,
//             is_frameless: true,
//             source: 'From the campaign ' + variationId,
//             coupon_action: {
//                 type: 'none',
//                 coupon_code: '',
//                 email: ''
//             }
//         };
//     };

//     self.sendLeadCollectionToInsider = function () {
//         var payload = self.createPayload();

//         Insider.request.post({
//             url: 'https://carrier.useinsider.com/v2/form/save-questionnaire/claroco',
//             method: 'POST',
//             timeout: 0,
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Partner': 'claroco'
//             },
//             data: JSON.stringify(payload),
//         });
//     };

    // self.setEvents = () => {
    //     Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.scroll:to:${ variationId }`,
    //         selectors.buttonWrapper, () => {
    //             window.scroll({
    //                 top: ((Insider.dom('#productspecs').offset() || {}).top || 0) - (!isDesktop ? 45 : 0 || 0),
    //                 left: 0,
    //                 behavior: 'smooth'
    //             });
    //         });
    // };
