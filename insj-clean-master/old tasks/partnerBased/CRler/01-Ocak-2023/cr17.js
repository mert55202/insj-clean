/* OPT-148383 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 185 : 186;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const goalIds = {
        leadSubmitGoal: 10,
        closeGoal: 11
    };
    const isExitIntent = true;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-main-wrapper-${ variationId }`,
        firstPageWrapper: `ins-first-page-wrapper-${ variationId }`,
        formWrapper: `ins-form-wrapper-${ variationId }`,
        firstPageTitle: `ins-first-page-title-${ variationId }`,
        description: `ins-description-${ variationId }`,
        inputsWrapper: `ins-input-elements-wrapper-${ variationId }`,
        inputContainer: `ins-input-element-container-${ variationId }`,
        inputTitle: `ins-input-title-${ variationId }`,
        requiredSign: `ins-required-sign-${ variationId }`,
        inputEmail: `ins-email-input-${ variationId }`,
        inputName: `ins-name-input-${ variationId }`,
        inputBirthday: `ins-birthday-input-${ variationId }`,
        radioButtonWrapper: `ins-radio-button-wrapper-${ variationId }`,
        radioButtonContainer: `ins-radio-button-container-${ variationId }`,
        radioButtonTitle: `ins-radio-button-title-${ variationId }`,
        radioButtonBox: `ins-radio-button-box-${ variationId }`,
        radioButtonLabel: `ins-radio-button-label-${ variationId }`,
        womenStyleOption: `ins-women-style-option-${ variationId }`,
        menStyleOption: `ins-men-style-option-${ variationId }`,
        optInWrapper: `ins-opt-in-wrapper-${ variationId }`,
        optInInfo: `ins-opt-in-text-${ variationId }`,
        optInCheckbox: `ins-opt-in-checkbox-${ variationId }`,
        requiredInfo: `ins-required-info-text-${ variationId }`,
        submitButton: `ins-submit-button-${ variationId }`,
        image: `ins-image-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        secondPageWrapper: `ins-second-page-wrapper-${ variationId }`,
        secondPageTitle: `ins-second-page-title-${ variationId }`,
        secondPageDescription: `ins-second-page-text-${ variationId }`,
        overlay: `ins-overlay-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        checked: `ins-checked-${ variationId }`,
        errorBorder: `ins-error-border-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const config = {
        firstPageTitleText: 'Don\'t miss a thing and get £10 off',
        firstPageDescriptionText: 'Just a few more things and you\'re done',
        inputEmailText: 'Email',
        inputNameText: 'Name',
        inputBirthdayText: 'Date of birth',
        radioButtonTitleText: 'I am mostly interested in:',
        womenStyleText: 'Women\'s styles',
        menStyleText: 'Men\'s styles',
        optInText: 'Please sign me up to receive news about ECCO products and services from ECCO Europe AG and other ECCO Affiliates via email and/or SMS text message. I can unsubscribe at any time. Click here for more details about the consent granted, including consent to our use of your personal data.',
        requiredInfoText: 'Required fields',
        buttonText: 'Subscribe',
        mailPlaceHolder: 'Enter email address',
        namePlaceHolder: 'Name',
        birthdayPlaceHolder: 'dd / mm / yyyy',
        secondPageTitleText: 'We’re in touch now.',
        secondPageDescriptionText: 'Thank you for subscribing to our newsletter. Now you will get all our the precious offers.',
        imageUrl: window.innerWidth > window.innerHeight ? 'https://image.useinsider.com/eccopoland/defaultImageLibrary/Mask%20group-1704369481.png'
            : 'https://image.useinsider.com/eccopoland/defaultImageLibrary/Mask%20group%20%281%29-1704369885.png',
        leadCollectionDetails: {
            web: {
                leadCollectionVariationId: 338,
                emailId: '1545222171109',
                nameId: '1704450197913',
                birthdayId: '1704450301723',
                genderId: '1704450309990',
                optInId: '1555415354558132'
            },
            mobile: {
                leadCollectionVariationId: 342,
                emailId: '1552321452906',
                nameId: '1704450736913',
                birthdayId: '1704450744669',
                genderId: '1704450755155',
                optInId: '1555414466268'
            }
        }[Insider.browser.getPlatform()]
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.init = () => {
        if (variationId) {
            self.triggerCampaign();
        }
    };

    self.triggerCampaign = () => {
        if (!Insider.campaign.getCampaignStorage(variationId)?.joined) {
            if (isExitIntent) {
                if (isDesktop) {
                    const scrollEvent = `mouseout.show:partner:popup:${ variationId }`;

                    Insider.eventManager.once(scrollEvent, window, (event) => {
                        if (!event.toElement && !event.relatedTarget && event.clientY <= 0) {
                            self.buildCampaign();

                            Insider.campaign.custom.show(variationId);

                            Insider.eventManager.off(scrollEvent, window);
                        }
                    });
                } else {
                    setTimeout(() => {
                        self.buildCampaign();
                    }, 2.5 * 1000);
                }
            } else {
                self.buildCampaign();
            }
        }
    };

    self.buildCampaign = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            self.buildHTML();
            self.setEvents();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        const { style, wrapper, overlay } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ overlay }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, firstPageWrapper, formWrapper, firstPageTitle, description, inputsWrapper, inputContainer,
            inputTitle, requiredSign, inputEmail, inputName, inputBirthday, radioButtonWrapper, menStyleOption, hide,
            radioButtonContainer, radioButtonTitle, radioButtonBox, radioButtonLabel, optInWrapper, optInInfo,
            requiredInfo, submitButton, image, closeButton, secondPageWrapper, secondPageTitle, secondPageDescription,
            overlay, womenStyleOption, checked, optInCheckbox, errorBorder } = selectors;

        const customStyle =
        `${ wrapper } {
            position: absolute;
            z-index: 1000001;
            height: 100%;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            display: flex;
            align-items: center;
        }
        ${ firstPageWrapper } {
            display: flex;
            width: 776px;
            height: 564px;
            position: relative;
        }
        ${ formWrapper } {
            padding: 32px 15px 15px 15px;
            background: #ffffff;
            width: 50%;
        }
        ${ firstPageTitle } {
            font-size: 18px;
            font-weight: 700;
        }
        ${ description } {
            font-size: 12px;
            font-weight: 400;
            margin-top: 6px;
        }
        ${ inputsWrapper } {
            display: flex;
            flex-direction: column;
            gap: 13px;
            margin-top: 20px;
        }
        ${ inputContainer } {
            display: flex;
            flex-direction: column;
            gap: 10px;
            height: 76px;
        }
        ${ inputTitle }, ${ radioButtonTitle } {
            font-size: 14px;
            font-weight: 700;
        }
        ${ requiredSign } {
            color: #DF0000;
        }
        ${ inputEmail }, ${ inputName }, ${ inputBirthday } {
            height: 48px;
            padding: 12.5px 15px 12.5px 15px;
            border: 1px solid #767676;
            font-weight: 700;
            font-size: 14px;
            color: #767676;
        }
        ${ radioButtonWrapper } {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-block: 16px;
        }
        ${ radioButtonContainer } {
            display: flex;
            gap: 13px;
        }
        ${ radioButtonBox }, ${ optInWrapper }  {
            display: flex;
            gap: 10px;
        }
        ${ radioButtonLabel } {
            font-size: 12px;
            font-weight: 700;
        }
        ${ radioButtonBox } > input, ${ optInWrapper } > input {
            width: 13px;
            height: 13px;
            cursor: pointer;
        }
        ${ menStyleOption }, ${ womenStyleOption }, ${ optInCheckbox } {
            width: 13px;
            position: relative;
            height: 13px;
            border: 1px solid #767676;
        }
        ${ optInWrapper } {
            margin-block: 16px 15px !important;
        }
        ${ optInInfo } {
            font-size: 7px;
            font-weight: 700;
            width: 93%;
        }
        ${ requiredInfo } {
            margin-block: 15px 16px !important;
            font-size: 7px;
        }
        ${ submitButton } {
            background: #000000;
            height: 48px;
            line-height: 48px;
            font-size: 14px;
            font-weight: 700;
            text-align: center;
            color: #ffffff;
            cursor: pointer;
        }
        ${ image } {
            width: 50%;
            height: 100%;
        }
        ${ image } > img {
            height: 100%;
        }
        ${ closeButton } {
            width: 48px;
            height: 48px;
            position: absolute;
            top: 0;
            right: 0;
            background: #000000;
            text-align: center;
            line-height: 48px;
            font-weight: 700;
            color: #ffffff;
            cursor: pointer;
        }
        ${ secondPageWrapper } {
            width: 520px;
            height: 151px;
            position: relative;
            padding: 30px;
            background: #ffffff;
        }
        ${ secondPageTitle } {
            font-size: 18px;
            font-weight: 700;
        }
        ${ secondPageDescription } {
            margin-top: 30px;
            font-size: 15px;
            font-weight: 400;
        }
        ${ overlay } {
            position: fixed;
            width: 100%;
            height: 100%;
            background: #39454B;
            inset: 0;
            opacity: 0.6;
            z-index: 1000000;
        }
        ${ hide } {
            display: none !important;
        }
        ${ errorBorder } {
            border: 1px solid red !important;
        }
        ${ checked }::before {
            content: '';
            position: absolute;
            width: 7px;
            height: 7px;
            background: #111111;
            transform: translate(30%, 30%);
        }
        @media screen and (orientation: portrait) and (max-width: 1100px) {
            ${ wrapper } {
                width: 100%;
            }
            ${ firstPageWrapper } {
                flex-direction: column-reverse;
                justify-content: flex-end;
                width: 100%;
                height: 100%;
            }
            ${ formWrapper } {
                width: 100%;
                padding: 14px 15px 16px 15px;
            }
            ${ image } {
                width: 100%;
                height: 140px;
            }
            ${ image } > img {
                width: 100%;
            }
            ${ firstPageTitle } {
                font-size: 16px;
            }
            ${ inputEmail }, ${ inputName }, ${ inputBirthday } {
                font-size: 10px;
            }
            ${ inputTitle }, ${ radioButtonTitle }, ${ submitButton } {
                font-size: 12px;
            }
            ${ menStyleOption }, ${ womenStyleOption }, ${ optInCheckbox } {
                width: 11px;
                height: 11px;
            }
            ${ secondPageWrapper } {
                width: 100%;
                height: 111px;
                padding: 15px;
                align-self: flex-start;
            }
            ${ checked }::before {
                content: '';
                position: absolute;
                width: 5px;
                height: 5px;
                background: #111111;
                transform: unset;
                top: 2.5px;
                left: 22%;
            }
        }
        @media screen and (orientation: landscape) and (max-width: 1199px) {
            ${ wrapper } {
                max-width: 100vw;
                max-height: 100vh;
                overflow: hidden;
            }
            ${ image } > img {
                width: 100%;
            }
            ${ firstPageWrapper } {
                height: 100%;
            }
            ${ formWrapper } {
                display: flex;
                flex-direction: column;
                justify-content: space-evenly;
                padding: 15px;
            }
            ${ firstPageTitle } {
                font-size: 15px;
            }
            ${ description } {
                font-size: 10px;
            }
            ${ inputsWrapper } {
                gap: 5px;
                margin-top: 10px;
            }
            ${ inputContainer } {
                gap: 4px;
                height: max-content;
            }
            ${ inputTitle } {
                font-size: 11px;
            }
            ${ inputEmail }, ${ inputName }, ${ inputBirthday } {
                font-size: 12px;
                height: 30px;
            }
            ${ radioButtonWrapper } {
                margin-block: 0;
            }
            ${ menStyleOption }, ${ womenStyleOption }, ${ optInCheckbox } {
                width: 11px;
                height: 11px;
            }
            ${ inputTitle }, ${ radioButtonTitle } {
                font-size: 12px;
            }
            ${ optInWrapper } {
                margin-block: 6px !important;
            }
            ${ requiredInfo } {
                margin-block: 5px !important;
            }
            ${ submitButton } {
                height: 38px;
                line-height: 38px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, firstPageWrapper, formWrapper, firstPageTitle, description, inputsWrapper, inputContainer,
            inputTitle, requiredSign, inputEmail, inputName, inputBirthday, radioButtonWrapper, optInCheckbox,
            radioButtonContainer, radioButtonTitle, radioButtonBox, radioButtonLabel, womenStyleOption, menStyleOption,
            optInWrapper, optInInfo, requiredInfo, submitButton, image, closeButton, secondPageWrapper, secondPageTitle,
            secondPageDescription, overlay, hide, goal } = classes;
        const { firstPageTitleText, firstPageDescriptionText, inputEmailText, inputNameText, inputBirthdayText,
            radioButtonTitleText, womenStyleText, menStyleText, optInText, requiredInfoText, buttonText,
            mailPlaceHolder, namePlaceHolder, birthdayPlaceHolder, secondPageTitleText, secondPageDescriptionText,
            imageUrl } = config;

        const outerHTML =
        `<div class="${ wrapper }">
            <div class="${ firstPageWrapper }">
                <div class="${ formWrapper }">
                    <div class="${ firstPageTitle }">${ firstPageTitleText }</div>
                    <div class="${ description }">${ firstPageDescriptionText }</div>
                    <div class="${ inputsWrapper }">
                        <div class="${ inputContainer }">
                            <div class="${ inputTitle }">
                                ${ inputEmailText }<span class="${ requiredSign }">*</span>
                            </div>
                            <input type="email" class="${ inputEmail }" placeholder="${ mailPlaceHolder }">
                        </div>
                        <div class="${ inputContainer }">
                            <div class="${ inputTitle }">
                                ${ inputNameText }<span class="${ requiredSign }">*</span>
                            </div>
                            <input type="text" class="${ inputName }" placeholder="${ namePlaceHolder }">
                        </div>
                        <div class="${ inputContainer }">
                            <div class="${ inputTitle }">${ inputBirthdayText }</div>
                            <input type="text" class="${ inputBirthday }" placeholder="${ birthdayPlaceHolder }">
                        </div>
                    </div>
                    <div class="${ radioButtonWrapper }">
                        <div class="${ radioButtonTitle }">${ radioButtonTitleText }</div>
                        <div class="${ radioButtonContainer }">
                            <div class="${ radioButtonBox }">
                                <div class="${ womenStyleOption }" data-value="Female"></div>
                                <span class="${ radioButtonLabel }">${ womenStyleText }</span>
                            </div>
                            <div class="${ radioButtonBox }">
                                <div class="${ menStyleOption }" data-value="Male"></div>
                                <span class="${ radioButtonLabel }">${ menStyleText }</span>
                            </div>
                        </div>
                    </div>
                    <div class="${ optInWrapper }">
                        <div class="${ optInCheckbox }"></div>
                        <span class="${ optInInfo }">${ optInText }<span class="${ requiredSign }">*</span></span>
                    </div>
                    <p class="${ requiredInfo }"><span class="${ requiredSign }">*</span>${ requiredInfoText }</p>
                    <div class="${ submitButton } ${ goal }">${ buttonText }</div>
                </div>
                <div class="${ image }"><img src="${ imageUrl }"></div>
                <div class="${ closeButton }">X</div>
            </div>
            <div class="${ secondPageWrapper } ${ hide }">
                <div class="${ secondPageTitle }">${ secondPageTitleText }</div>
                <div class="${ secondPageDescription }">${ secondPageDescriptionText }</div>
                <div class="${ closeButton }">X</div>
            </div>
        </div>
        <div class="${ overlay }"></div>`;

        Insider.dom('body').append(outerHTML);
    };

    self.setEvents = () => {
        const { radioButtonContainer, womenStyleOption, menStyleOption, optInCheckbox, checked, submitButton, hide,
            firstPageWrapper, inputEmail, inputName, inputBirthday, radioButtonBox, closeButton, wrapper,
            errorBorder } = selectors;
        const { womenStyleOption: womenStyleOptionClass, checked: checkedClass, hide: hideClass,
            errorBorder: errorBorderClass } = classes;

        Insider.eventManager.once(`click.check:style:option:${ variationId }`,
            `${ womenStyleOption }, ${ menStyleOption }`, (event) => {
                let styleOptionSelector = menStyleOption;

                if (event.currentTarget.classList.contains(womenStyleOptionClass)) {
                    styleOptionSelector = womenStyleOption;
                }

                Insider.dom(`${ radioButtonContainer } ${ checked }`).removeClass(checkedClass);
                Insider.dom(styleOptionSelector).addClass(checkedClass);
            });

        Insider.eventManager.once(`click.check:opt:in:${ variationId }`, optInCheckbox, (event) => {
            Insider.dom(event.currentTarget).toggleClass(checkedClass);
        });

        Insider.eventManager.once(`click.send:lead:collection:${ variationId }`, submitButton, () => {
            if (self.checkValidations()) {
                const payload = {
                    actor: 'Insider',
                    countryCode: 'PL',
                    preferredLanguage: 'pl-PL',
                    email: Insider.dom(inputEmail).val(),
                    firstName: Insider.dom(inputName).val(),
                    birthday: self.reformatBirthday(Insider.dom(inputBirthday).val()) ?? '',
                    gender: Insider.dom(`${ radioButtonBox } ${ checked }`).attr('data-value') ?? ''
                };

                self.sendToPartnerCRM(payload);
                self.sendLeadCollection(payload);

                Insider.dom(hide).removeClass(hideClass);
                Insider.dom(firstPageWrapper).addClass(hideClass);

                setTimeout(() => {
                    self.reset();
                }, 10 * 1000);
            }
        });

        Insider.eventManager.once(`input.remove:input:error:border:${ variationId }`, `${ wrapper } input`,
            Insider.fns.debounce(() => {
                const $inputWithError = Insider.dom(`input${ errorBorder }`);

                if ($inputWithError.exists()) {
                    $inputWithError.removeClass(errorBorderClass);
                }
            }, 150));

        Insider.eventManager.once(`click.close:popup:${ variationId }`, closeButton, () => {
            Insider.utils.opt.sendCustomGoal(builderId, goalIds.closeGoal, true);

            self.reset();
        });

        Insider.eventManager.once(`click.remove:checkbox:error:border:${ variationId }`, optInCheckbox, () => {
            const $checkboxWithError = Insider.dom(`${ optInCheckbox }${ errorBorder }`);

            if ($checkboxWithError.exists()) {
                $checkboxWithError.removeClass(errorBorderClass);
            }
        });
    };

    self.checkValidations = () => {
        const { inputEmail, inputName, optInCheckbox, checked } = selectors;
        const { isValidEmail, isValidName, isOptInChecked } = {
            isValidEmail: Insider.fns.validateEmail(Insider.dom(inputEmail).val() ?? ''),
            isValidName: Insider.dom(inputName).val()?.length >= 3,
            isOptInChecked: Insider.dom(`${ optInCheckbox }${ checked }`).exists()
        };

        if (!isValidEmail) {
            self.addErrorBorder(inputEmail);
        }

        if (!isValidName) {
            self.addErrorBorder(inputName);
        }

        if (!isOptInChecked) {
            self.addErrorBorder(optInCheckbox);
        }

        return isValidEmail && isValidName && isOptInChecked;
    };

    self.addErrorBorder = (inValidElementSelector) => {
        Insider.dom(inValidElementSelector).addClass(classes.errorBorder);
    };

    self.reformatBirthday = (inputValue) => {
        const dateFormats = [
            /^(\d{2})\/(\d{2})\/(\d{4})$/,
            /^(\d{2})\.(\d{2})\.(\d{4})$/,
            /^(\d{2})-(\d{2})-(\d{4})$/,
            /^(\d{2})(\d{2})(\d{4})$/
        ];
        let matchedDate = '';

        dateFormats.some((dateFormat) => {
            if (inputValue.match(dateFormat)) {
                matchedDate = inputValue.match(dateFormat);

                return true;
            }
        });

        if (matchedDate !== '') {
            const currentYear = new Date().getFullYear();
            const { year, month, day } = {
                year: matchedDate[3],
                month: matchedDate[2],
                day: matchedDate[1]
            };

            if (year <= currentYear && month <= 12 && day <= 31 ) {
                return new Date(`${ year }-${ month }-${ day }`).toJSON();
            }
        }
    };

    self.sendToPartnerCRM = (payload) => {
        Insider.request.post({
            url: 'https://cronus.useinsider.com/api/eccopoland/save-customer',
            headers: {
                'Content-Type': 'application/json'
            },
            data: Insider.fns.stringify(payload),
            parse: true,
            success: () => {
                Insider.logger.log(`Leads are sent to partner CRM successfully. Variation: ${ variationId }`);
            },
            error: () => {
                Insider.logger.log(`Partner CRM request failed. Variation: ${ variationId }`);
            }
        });
    };

    self.sendLeadCollection = ({ email, firstName, birthday, gender }) => {
        const { name: partnerName } = Insider.partner;
        const { leadCollectionVariationId, emailId, nameId, birthdayId, genderId, optInId }
            = config.leadCollectionDetails;

        const leadData = {
            form_data: [
                {
                    type: 'text',
                    id: nameId,
                    text: '',
                    options: [
                        {
                            id: nameId,
                            text: firstName,
                            type: 'text',
                            inputType: 'na'
                        }
                    ],
                    questionId: nameId
                },
                {
                    type: 'text',
                    id: birthdayId,
                    text: '',
                    options: [
                        {
                            id: birthdayId,
                            text: birthday,
                            type: 'text',
                            inputType: 'bi'
                        }
                    ],
                    questionId: birthdayId
                },
                {
                    type: 'text',
                    id: genderId,
                    text: '',
                    options: [
                        {
                            id: genderId,
                            text: gender,
                            type: 'text',
                            inputType: 'ge'
                        }
                    ],
                    questionId: genderId
                },
                {
                    type: 'text',
                    id: emailId,
                    text: '',
                    options: [
                        {
                            id: emailId,
                            text: email,
                            type: 'text',
                            inputType: 'email'
                        }
                    ],
                    questionId: emailId
                },
                {
                    type: 'text',
                    id: optInId,
                    text: '',
                    options: [
                        {
                            id: optInId,
                            text: 'By checking this, you agree to our Terms and Conditions & Privacy Policy.',
                            type: 'checkbox',
                            inputType: 'gdpr-opt-in'
                        }
                    ],
                    questionId: optInId
                }
            ],
            is_frameless: true,
            uid: Insider.getUserId(),
            campaign_id: leadCollectionVariationId,
            source: window.location !== window.parent.location ? document.referrer : document.location.href,
        };

        Insider.request.post({
            url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ partnerName }`,
            headers: {
                'Content-Type': 'application/json',
                'partner': partnerName,
            },
            parse: true,
            data: Insider.fns.stringify(leadData),
            success(xhr) {
                Insider.eventManager.dispatch('leadCollection:userData:sent', {
                    campaignId: leadCollectionVariationId,
                    formData: leadData.form_data,
                    email,
                });

                Insider.utils.opt.sendCustomGoal(builderId, goalIds.leadSubmitGoal, true);

                Insider.logger.log(xhr.response);
            },
            error(xhr) {
                Insider.logger.log(xhr.response);
            },
        });
    };

    self.init();
})({});
/* OPT-148383 END */