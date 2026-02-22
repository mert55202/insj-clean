/* OPT-151715 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const variationCandidates = Insider.fns.keys(Insider.storage.localStorage.get('ins-variationCandidate') ?? {});
    const builderIds = {
        firstCampaign: '',
        secondCampaign: isDesktop ? '1792' : '1791'
    }; /* OPT-172123 */
    const { firstCampaign, secondCampaign } = builderIds;
    const currentBuilderId = Insider.fns.has(variationCandidates, firstCampaign) ? firstCampaign : secondCampaign;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(Number(currentBuilderId));
    const campaignClosedStorageName = `ins-feedback-closed-${ variationId }`;
    const isCampaignClose = !!Insider.storage.session.get(campaignClosedStorageName);
    const isFirstCampaign = currentBuilderId === firstCampaign;
    const campaignType = isFirstCampaign ? 'firstCampaign' : 'secondCampaign';

    const formDataConfig = {
        desktop: {
            firstCampaign: {
                profileId: '7406741596772',
                linearScale: '3451673808563',
                dropdown: '0134834671546',
                yesNo: '8800689783861',
                shortMessage: '8149737179048'
            },
            secondCampaign: {
                profileId: '7406741596772',
                linearScale: ['3451673808563', '0134834671546', '8800689783861', '6176773140890', '9617472708067',
                    '4977707164785', '5477817698180', '7299742187071'],
                shortMessage: '5940594115781'
            }
        },
        mobile: {
            firstCampaign: {
                profileId: '7406741596772',
                linearScale: '1170466849873',
                dropdown: '3117708476946',
                yesNo: '0128478044796',
                shortMessage: '1071970740899'
            },
            secondCampaign: {
                profileId: '7406741596772',
                linearScale: ['1170466849873', '3117708476946', '0128478044796', '7741450481049', '4177859404837',
                    '4880679743941', '7894690841473', '1541789911950'],
                shortMessage: '1175598791014'
            }
        }
    }[isDesktop ? 'desktop' : 'mobile'][campaignType];

    const classes = {
        style: `ins-style-${ variationId }`,
        container: `ins-container-${ variationId }`,
        feedback: `ins-feedback-${ variationId }`,
        feedbackIcon: `ins-feedback-icon-${ variationId }`,
        close: `ins-close-${ variationId }`,
        overlay: `ins-overlay-${ variationId }`,
        popup: `ins-popup-${ variationId }`,
        popupClose: `ins-popup-close-${ variationId }`,
        title: `ins-title-${ variationId }`,
        titleText: `ins-title-text-${ variationId }`,
        questions: `ins-questions-${ variationId }`,
        question: `ins-question-${ variationId }`,
        textInput: `ins-text-input-${ variationId }`,
        topSide: `ins-top-side-${ variationId }`,
        subTitle: `ins-subtitle-${ variationId }`,
        submitButtonContainer: `ins-submit-container-${ variationId }`,
        submitButton: `ins-submit-${ variationId }`,
        thankYouPopup: `ins-thank-you-popup-${ variationId }`,
        thankYouContent: `ins-thank-you-content-${ variationId }`,
        policy: `ins-privacy-policy-${ variationId }`,
        thankYouPolicy: `ins-thank-you-privacy-policy-${ variationId }`,
        points: `ins-points-${ variationId }`,
        point: `ins-point-${ variationId }`,
        selectedPoint: `ins-selected-point-${ variationId }`,
        radios: `ins-radios-${ variationId }`,
        radio: `ins-radio-${ variationId }`,
        radioLabel: `ins-radio-label-${ variationId }`,
        selectOptions: `ins-select-options-${ variationId }`,
        closeButtonContainer: `ins-close-button-container-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        thankYouClose: `ins-thank-you-close-button-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        progressBar: `ins-progress-bar-${ variationId }`,
        progressBarStep: `ins-progress-bar-step-${ variationId }`,
        currentStep: `ins-current-step-${ variationId }`,
        pointTexts: `ins-point-texts-${ variationId }`,
        buttons: `ins-buttons-${ variationId }`,
        backButton: `ins-back-button-${ variationId }`,
        nextButton: `ins-next-button-${ variationId }`,
        popupContent: `ins-popup-content-${ variationId }`,
        secondPopupContainer: `ins-second-popup-container-${ variationId }`,
        required: `ins-required-${ variationId }`,
        brandIcon: `ins-brand-icon-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        scrollHidden: `ins-custom-scroll-hidden-${ variationId }`, /* OPT-153384 */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    const leadCollectionConfig = {
        thankYouTitle: 'Thank you!',
        thankYouText: 'Your feedback is very valuable in helping us improve our online experience.',
        feedbackText: 'Feedback',
        feedbackIconImage: 'https://image.useinsider.com/chemistwarehouse/defaultImageLibrary/Subtract-1708928984.png',
        titleText: 'We’d love your feedback',
        closeImage: 'https://image.useinsider.com/chemistwarehouse/defaultImageLibrary/Vector%20%28Stroke%29-1709160145.png',
        brandImage: 'https://image.useinsider.com/chemistwarehouse/defaultImageLibrary/Chemist%20Warehouse%20%281%29-1709542333.png',
        popupCloseImage: 'https://image.useinsider.com/chemistwarehouse/defaultImageLibrary/Vector%20%28Stroke%29-1708959200.png',
        optionArrowImage: 'https://image.useinsider.com/chemistwarehouse/defaultImageLibrary/Vector%20335%20%28Stroke%29-1708969017.png',
        questions: {
            first: 'Overall, how satisfied are you with the website?',
            second: {
                question: 'What was the purpose for today’s visit?',
                placeholder: 'Select an option',
                options: ['Purchase a product online', 'Purchase a product for Click and Collect',
                    'Order my prescription online (Pharmacy)', 'Browse for a product', 'Manage my account', 'Other'] /* OPT-154974 */
            },
            third: {
                question: 'Were you able to complete your primary purpose for today’s visit?',
                options: ['Yes', 'No', 'I\'m not done yet']
            },
            fourth: {
                question: 'Please share any additional feedback (optional)',
                placeholder: 'Enter your feedback here'
            }
        },
        secondPopup: {
            title: 'How is your experience?',
            placeholder: isDesktop ? 'Enter your feedback here' : 'Please enter your answer (Optional)',
            text: 'Help us create a better online experience for you, by answering these 8 short questions. It will only take a couple of minutes.',
            questions: isDesktop ?
                [
                    'Overall, how satisfied are you with the website?', 'It is easy to navigate within the website',
                    'I feel comfortable purchasing from the website', 'The information on the website is trustworthy',
                    'I find the website to be attractive', 'The website has a clean and simple presentation',
                    'I will likely return to the website in the future',
                    'How likely are you to recommend the website to a friend or colleague?',
                    'Is there anything else you’d like to share?'
                ] :
                [
                    'The website is easy to use', 'It is easy to navigate within the website',
                    'I feel comfortable purchasing from the website', 'The information on the website is trustworthy',
                    'I find the website to be attractive', 'The website has a clean and simple presentation',
                    'I will likely return to the website in the future',
                    'How likely are you to recommend the website to a friend or colleague?',
                    'Is there anything else you’d like to share? '
                ],
            lowPointText: 'Strongly Disagree',
            highPointText: 'Strongly Agree',
            nextButtonText: 'NEXT',
            backButtonText: 'BACK',
        },
        submitButtonText: 'SUBMIT',
        closeButtonText: 'CLOSE',
        privacyPolicy: `Your responses will be used in accordance with our <a href="https://www.chemistwarehouse.com.au/aboutus/privacy" class="${ classes.policy }" target="_blank">Privacy Policy</a>`,
    };

    self.init = () => {
        if (variationId && !isCampaignClose) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.createFeedbackButton();
                self.setEvents();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, container, overlay, popup, thankYouPopup } = selectors;

        Insider.dom(`${ style }, ${ container }, ${ overlay }, ${ popup }, ${ thankYouPopup }`).remove();
    };

    self.buildCSS = () => {
        const { container, feedback, feedbackIcon, close, overlay, popup, title, question, popupClose, policy,
            textInput, subTitle, submitButtonContainer, submitButton, topSide, brandIcon, points, point, selectOptions,
            radioLabel, radios, radio, selectedPoint, thankYouPopup, thankYouContent, closeButtonContainer, closeButton,
            thankYouClose, thankYouPolicy, hide, progressBar, progressBarStep, currentStep, pointTexts, buttons,
            popupContent, secondPopupContainer, required, scrollHidden } = selectors;

        const customStyle =
        `${ container } {
            position: fixed;
            right: -57px;
            top: 60%;
            display: flex;
            background-color: rgba(51, 65, 85, 1);
            font-family: 'Outfit-Light';
            font-size: 14px;
            font-weight: 500;
            line-height: 21px;
            color: rgba(255, 255, 255, 1);
            height: 48px;
            width: 162px;
            cursor: pointer;
            transform: rotate(-90deg);
            z-index: 9999999999;
        }
        ${ feedback } {
            display: flex;
            padding: 10px;
            padding-left: 14px;
            align-items: center;
        }
        ${ feedbackIcon } {
            height: 18px;
            width: 18px;
            margin-right: 7px;
            transform: rotate(90deg);
        }
        ${ feedbackIcon } {
            align-items: center;
        }
        ${ close } {
            height: 48px;
            width: 48px;
            display: flex;
            justify-content: center;
            align-items: center;
            border-left: 1px solid rgba(246, 246, 246, 1);
        }
        ${ overlay } {
            position: fixed;
            top: 0;
            left: 0;
            z-index: 2147483648;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
        }
        ${ popup } {
            position: fixed;
            right: 0;
            left: 0;
            margin: auto;
            font-family: 'Outfit-Light';
            background: rgba(255, 255, 255, 1);
            z-index: 2147483649;
            box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.1);
            width: 432px;
            height: auto; /* OPT-172123 */
            top: 60px;
            padding: 24px;
            border-radius: 8px;
            gap: 10px;
            color: #404040;
        }
        ${ title } {
            display: flex;
            justify-content: center;
            align-items: center;
            padding-top: 6px;
            height: 50px;
            color: rgba(0, 0, 0, 1);
            font-family: 'Outfit-Bold';
            font-size: 24px;
            font-weight: 700;
            line-height: 32px;
            letter-spacing: 0em;
            text-align: center;
        }
        ${ question } {
            padding-top: 13px;
            font-size: 16px;
            line-height: 24px;
        }
        ${ textInput } {
            width: 398px;
            height: 87px;
            border: 1px solid rgba(212, 212, 212, 1);
            font-size: 16px;
            margin: 15px 0;
            padding: 16px;
            border-radius: 6px;
            gap: 8px;
            font-family: 'Outfit-Light';
        }
        ${ textInput }:focus {
            outline: none;
        }
        ${ subTitle } {
            font-size: 14px;
            line-height: 22px;
            height: 60px;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        ${ submitButtonContainer } {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 49.5px;
            width: 100%;
            background: rgba(0, 138, 5, 1);
            cursor: pointer;
            border-radius: 6px;
            border: 1px solid rgba(0, 138, 5, 1);
        }
        ${ submitButtonContainer }:hover {
            background: rgba(0, 110, 4, 1); 
        }
        ${ submitButtonContainer }:active {
            background: rgba(0, 83, 3, 1); 
        }
        ${ submitButton } {
            font-family: 'Outfit-Bold';
            color: rgba(255, 255, 255, 1);
            font-size: 16px;
            line-height: 20px;
            letter: 2%;
        }
        ${ popupClose } {
            position: absolute;
            top: 0;
            right: 0;
            padding: 9.5px 7.5px;
            font-size: 19px;
            opacity: 0.6;
            cursor: pointer;
        }
        ${ topSide } {
            display: flex;
            justify-content: center;
            position: relative;
        }
        ${ brandIcon } {
            width: 98px;
            height: 61px;
        }
        ${ policy } {
            text-decoration: underline;
            text-underline-position: under;
            font-size: 14px;
            margin-left: 3px;
            color: #404040;
        }
        ${ thankYouPolicy } {
            font-size: 14px;
            margin-left: 3px;
        }
        ${ points } {
            display: flex;
            gap: 16px;
            flex-wrap: wrap; /* OPT-172123 */
            justify-content: space-between; /* OPT-172123 */
            margin-top: 8px;
            margin-bottom: 10px;
        }
        /* OPT-172123 START */
        ${ popup }[question="8"] ${ points }{
            justify-content: center;
        }
        /* OPT-172123 END */
        ${ point } {
            border: 1px solid rgba(0, 83, 163, 1);
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            font-size: 14px;
            border-radius: 6px;
            color: rgba(0, 83, 163, 1);
            font-family: 'Outfit-Bold';
            /* OPT-172123 START */
            width: 60px;
            height: 48px;
            /* OPT-172123 END */
        }
        /* OPT-172123 START */
        ${ popup }[question="8"] ${ point }{
            width: 48px !important;
            height: 48px !important;
        }
        /* OPT-172123 END */
        ${ point }:hover {
            background: rgba(1, 69, 147, 1);
            color: rgba(255, 255, 255, 1);
        }
        ${ point }:active {
            background: rgba(0, 50, 98, 1);
            color: rgba(255, 255, 255, 1);
        }
        ${ selectedPoint } {
            background: rgba(0, 50, 98, 1) !important;
            color: rgba(255, 255, 255, 1) !important;
        }
        ${ selectOptions } {
            margin-top: 12px;
            width: 100% !important;
            border: 1px solid rgba(212, 212, 212, 1) !important;
            height: 60px !important;
            padding: 0 16px;
            border-radius: 6px;
            background: rgba(255, 255, 255, 1);
            font-family: 'Outfit-Light';
            font-size: 16px;
            line-height: 24px;
            appearance: none;
            background-image: url(${ leadCollectionConfig.optionArrowImage });
            background-repeat: no-repeat;
            background-position: right 20px top 55%;
            background-size: auto;
            margin-bottom: 7px;
        }
        ${ selectOptions }:invalid {
            color: rgba(115, 115, 115, 1);
        }
        ${ radios } {
            margin-top: 15px;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
        }
        ${ radio } {
            height: 24px;
            width: 24px;
            opacity: 0.5;
            cursor: pointer;
        }
        ${ radio }:checked{
            opacity: 1;
        }
        ${ radioLabel } {
            font-size: 16px !important;
            line-height: 24px;
            margin-left: 5px;
            margin-top: 1px;
            margin-right: 18px;
        }
        ${ thankYouPopup } {
            position: fixed;
            right: 0;
            left: 0;
            margin: auto;
            font-family: 'Outfit-Light';
            background: rgba(255, 255, 255, 1);
            z-index: 2147483649;
            width: 436px;
            height: 302px;
            top: 292px;
            padding: 48px 24px;
            border-radius: 8px;
        }
        ${ thankYouContent } {
            text-align: center;
            font-size: 16px;
            line-height: 24px;
            margin-bottom: 25px;
        }
        ${ closeButtonContainer } {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 49.5px;
            width: 100%;
            border: 1px solid rgba(0, 83, 163, 1);
            cursor: pointer;
            border-radius: 6px;
            margin-bottom: 5px;
            color: rgba(0, 83, 163, 1);
        }
        ${ closeButtonContainer }:hover {
            background: rgba(1, 69, 147, 1);
            color: rgba(255, 255, 255, 1);
        }
        ${ closeButtonContainer }:active {
            background: rgba(0, 50, 98, 1);
            color: rgba(255, 255, 255, 1); 
        }
        ${ closeButton } {
            font-family: 'Outfit-Bold';
            font-size: 16px;
            line-height: 20px;
            letter: 2%;
        }
        ${ thankYouClose } {
            position: absolute;
            top: 15px;
            right: 15px;
            padding: 9.5px 7.5px;
            font-size: 19px;
            opacity: 0.6;
            cursor: pointer;
        }
        ${ hide } {
            display: none !important;
        }
        ${ progressBar } {
            width: 388px;
            display: flex;
            border: 1px solid rgba(229, 229, 229, 1);
            padding: 8px 21px;
            border-radius: 8px;
            font-size: 14px;
            line-height: 22px;
            margin-bottom: 15px;
            margin-top: 25px;
        }
        ${ progressBarStep } {
            width: 295px;
            height: 3px;
            background: rgba(209, 209, 209, 1);
            margin-left: 22px;
            margin-top: 9.5px;
        }
        ${ currentStep } {
            background: rgba(0, 83, 163, 1);
            display: block;
            height: 3px;
        }
        ${ pointTexts } {
            display: flex;
            justify-content: space-between;
            font-size: 14px;
            line-height: 22px;
            margin-bottom: 30px;
            margin-top: 5px;
        }
        ${ buttons } {
            display: grid;
            grid-template-columns: 47% 47%;
            gap: 6%;
        }
        ${ popupContent } {
            font-size: 14px;
            text-align: center;
            line-height: 22px;
        }
        ${ secondPopupContainer } {
            height: auto; /* OPT-172123 */
            top: 240px;
        }
        ${ required } {
            border: 1px solid red !important;
        }
        /* OPT-153384 START */
        ${ scrollHidden } {
            overflow-y: hidden;
        }
        @media screen and (min-width: 1200px) {
            ${ popup } {
                overflow: auto;
                margin: 0;
                top: 50% !important;
                left: 50%;
                transform: translate(-50%, -50%);
            }
            ${ popup }::-webkit-scrollbar {
                display: none;
            }
        }
        /* OPT-153384 END */
        @media screen and (max-width: 1199px) {
            ${ container } {
                top: auto;
                bottom: 10px;
                right: auto;
                left: 10px;
                transform: none;
            }
            ${ feedbackIcon } {
                transform: none;
            }
            ${ popup } {
                overflow: scroll;
                width: auto;
                height: 95%;
                top: 0;
                border-radius: 0;
            }
            ${ thankYouPopup } {
                width: auto;
                height: 100%;
                top: 0;
                border-radius: 0;
            }
            ${ thankYouPopup } ${ topSide } {
                margin-top: 50%;
            }
            ${ subTitle } {
                display: block;
                margin-top: 20px;
                text-align: center;
                font-size: 16px;
                line-height: 24px;
            }
            ${ subTitle } a {
                font-size: 16px;
            }
            ${ progressBar } {
                width: 87%;
            }
            ${ progressBarStep } {
                width: 67%;
            }
            ${ point } {
                width: 11vw; /* OPT-172123 */
                height: 12.5vw;
            }
            ${ textInput } {
                height: 126px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.createFeedbackButton = () => {
        const { container, goal, feedback, feedbackIcon, close } = classes;
        const { feedbackText, feedbackIconImage, closeImage } = leadCollectionConfig;

        const stickyHtml =
        `<div class="${ container } ${ goal }">
            <div class="${ feedback }">
                <img class="${ feedbackIcon }" src="${ feedbackIconImage }">
                <div>${ feedbackText }</div>
            </div>
            <div class="${ close }">
                <img src="${ closeImage }">
            </div>
        </div>`;

        Insider.dom('body').append(stickyHtml);
    };

    self.setEvents = () => {
        const { container, close, popupClose, nextButton, popup, thankYouPopup, closeButtonContainer, backButton,
            submitButtonContainer, point, selectedPoint, textInput, selectOptions, radio, thankYouClose, required,
            radios, overlay } = selectors;
        const { scrollHidden, hide, selectedPoint: selectedPointClass, required: requiredClass,
            overlay: overlayClass } = classes; /* OPT-153384 */

        Insider.eventManager.once(`click.feedback:button:${ variationId }`, container, () => {
            self.createPopup();

            Insider.dom('body').addClass(scrollHidden); /* OPT-153384 */
        });

        Insider.eventManager.once(`click.feedback:close:${ variationId }`, close, () => {
            self.reset();

            Insider.campaign.info.storeCloseLog(variationId);

            Insider.campaign.info.updateCampaignCookie({ closed: true },
                Insider.campaign.custom.addCampaignIdPrefix(variationId));

            Insider.storage.session.set({
                name: campaignClosedStorageName,
                value: true,
            });

            Insider.utils.opt.sendCustomGoal(currentBuilderId, 782, true); /* OPT-165353 */
        });

        Insider.eventManager.once(`click.popup:close:${ variationId }`,
            `${ popupClose }, ${ overlay }, ${ thankYouClose }, ${ closeButtonContainer }:not(${ backButton })`,
            (event) => {
                if (Number(Insider.dom(event.target).parents(popup).attr('question') ?? '0') < 4 &&
                    !Insider.dom(event.target).hasClass(overlayClass)) {
                    self.reset();

                    Insider.storage.session.set({
                        name: campaignClosedStorageName,
                        value: true,
                    });
                } else {
                    self.popupReset();
                }

                Insider.dom('body').removeClass(scrollHidden); /* OPT-153384 */

                Insider.campaign.info.storeCloseLog(variationId);

                Insider.campaign.info.updateCampaignCookie({ closed: true },
                    Insider.campaign.custom.addCampaignIdPrefix(variationId));
            });

        Insider.eventManager.once(`click.next:button:${ variationId }`, nextButton, (event) => {
            const $currentParent = Insider.dom(event.target).parents(popup);
            const currentQuestionId = $currentParent.attr('question') ?? '';
            const answer = {
                questionNumber: currentQuestionId
            };

            $currentParent.find(required).removeClass(requiredClass);

            if (currentQuestionId !== '9') {
                answer.selectedPoint = $currentParent.find(selectedPoint).text() ?? '';

                if (!answer.selectedPoint) {
                    $currentParent.find(point).addClass(required);
                } else {
                    $currentParent.addClass(hide);

                    Insider.dom(popup).eq(Number(currentQuestionId)).removeClass(hide);

                    self.sendLeadCollection(answer);
                }
            } else {
                $currentParent.addClass(hide);

                answer.inputText = Insider.dom(textInput).val() ?? '-';

                Insider.dom(thankYouPopup).removeClass(hide);

                /* OPT-165353 START */
                self.sendLeadCollection(answer);

                Insider.utils.opt.sendCustomGoal(currentBuilderId, 781, true);
                /* OPT-165353 END */
            }
        });

        Insider.eventManager.once(`click.back:button:${ variationId }`, backButton, (event) => {
            const currentQuestionId = Insider.dom(event.target).parents(popup).attr('question') ?? '';

            Insider.dom(event.target).parents(popup).addClass(hide);
            Insider.dom(popup).eq(Number(currentQuestionId) - 2).removeClass(hide);
        });

        Insider.eventManager.once(`click.submit:button:${ variationId }`,
            `${ submitButtonContainer }:not(${ nextButton })`, () => {
                const leadData = {
                    firstAnswer: Insider.dom(selectedPoint).text(),
                    secondAnswer: Insider.dom(selectOptions).val() ?? '',
                    thirdAnswer: Insider.dom(`${ radio }:checked`).val() ?? '',
                    fourthAnswer: Insider.dom(textInput).val() ?? '-',
                };
                const { firstAnswer, secondAnswer, thirdAnswer } = leadData;

                Insider.dom(required).removeClass(requiredClass);

                if (!firstAnswer) {
                    Insider.dom(point).addClass(requiredClass);
                }

                if (!secondAnswer) {
                    Insider.dom(selectOptions).addClass(requiredClass);
                }

                if (!thirdAnswer) {
                    Insider.dom(radios).addClass(requiredClass);
                }

                if (firstAnswer && secondAnswer && thirdAnswer) {
                    self.sendLeadCollection(leadData);

                    Insider.dom(popup).addClass(hide);
                    Insider.dom(thankYouPopup).removeClass(hide);
                }
            });

        Insider.eventManager.once(`click.select:point:${ variationId }`, point, (event) => {
            Insider.dom(event.target).parents(popup).find(selectedPoint).removeClass(selectedPointClass);
            Insider.dom(event.target).addClass(selectedPointClass);
        });
    };

    self.createPopup = () => {
        const { overlay, popup, title, question, textInput, subTitle, submitButtonContainer, submitButton,
            thankYouPopup, popupClose, topSide, points, point, selectOptions, radio, radios, radioLabel,
            thankYouContent, closeButtonContainer, closeButton, thankYouClose, hide, progressBar, progressBarStep,
            currentStep, pointTexts, buttons, backButton, nextButton, popupContent, secondPopupContainer, brandIcon
        } = classes;
        const { popupCloseImage, brandImage, titleText, questions, privacyPolicy, submitButtonText, thankYouTitle,
            thankYouText, closeButtonText, secondPopup } = leadCollectionConfig;
        const { first, second, third, fourth } = questions;
        const { title: secondTitle, text, questions: secondQuestions, lowPointText, highPointText, nextButtonText,
            backButtonText, placeholder } = secondPopup;

        let pointsHtml = '';
        let optionsHtml = '';
        let radiosHtml = '';
        let popupsHtml = '';

        for (let i = 1; i < 6; i++) {
            pointsHtml +=
            `<div class="${ point }">${ i }</div>`;
        }

        second.options.forEach((option) => {
            optionsHtml +=
            `<option value="${ option }">${ option }</option>`;
        });

        third.options.forEach((option) => {
            radiosHtml +=
            `<input type="radio" class="${ radio }" value="${ option }" name="thirdQuestion">
            <label class="${ radioLabel }">${ option }</label>`;
        });

        for (let i = 1; i < 10; i++) {
            /* OPT-172123 START */
            if ( i === 8 ) {
                pointsHtml = '';
                for (let j = 0; j < 11; j++) {
                    pointsHtml +=
                    `<div class="${ point }">${ j }</div>`;
                }
            }
            /* OPT-172123 END */
            popupsHtml +=
            `<div class="${ popup } ${ secondPopupContainer } ${ i !== 1 ? hide : '' }" question="${ i }">
                <div class="${ topSide }">
                    <img class=${ brandIcon } src="${ brandImage }">
                    <img class="${ popupClose }" src="${ popupCloseImage }">
                </div>
                <div class="${ title }">${ secondTitle }</div>
                ${ (!isDesktop && i !== 1) ? '' : `<div class="${ popupContent }">${ text }</div>` }
                <div class="${ progressBar }">
                    <div>Page ${ i } of 9</div>
                    <div class="${ progressBarStep }">
                        <span class="${ currentStep }" style="width: ${ 100 / 9 * i }%;"></span>
                    </div>
                </div>
                <div class="${ question }">${ secondQuestions[i - 1] }</div>
                ${ i !== 9 ?
        `<div class="${ points }">${ pointsHtml }</div>
                <div class="${ pointTexts }">
                    <div>${ lowPointText }</div>
                    <div>${ highPointText }</div>
                </div>` :
        `<textarea class="${ textInput }" placeholder="${ placeholder }"></textarea>` }
                ${ i !== 1 ?
        `<div class="${ buttons }">
                    <div class="${ backButton } ${ closeButtonContainer }">
                        <div class="${ closeButton }">${ backButtonText }</div>
                    </div>
                    <div class="${ nextButton } ${ submitButtonContainer }">
                        <div class="${ submitButton }">${ i !== 9 ? nextButtonText : submitButtonText }</div>
                    </div>
                </div>` :
        `<div class="${ nextButton } ${ submitButtonContainer }">
                    <div class="${ submitButton }">${ nextButtonText }</div>
                </div>` }
                <div class="${ subTitle }">${ privacyPolicy }</div>
            </div>`;
        }

        const thankYouHtml =
        `<div class="${ thankYouPopup } ${ hide }">
            <div class="${ topSide }">
                <img class=${ brandIcon } src="${ brandImage }">  
            </div>
            <img class="${ thankYouClose }" src="${ popupCloseImage }">
            <div class="${ title }">${ thankYouTitle }</div>
            <div class="${ thankYouContent }">${ thankYouText }</div>
            <div class="${ closeButtonContainer }">
                <div class="${ closeButton }">${ closeButtonText }</div>
            </div>
            <div class="${ subTitle }">${ privacyPolicy }</div>
        </div>`;

        const overlayHtml =
        `<div class="${ overlay }"></div>`;

        const firstPopupHtml =
        `${ overlayHtml } 
        <div class="${ popup }">
            <div class="${ topSide }">
                <img class=${ brandIcon } src="${ brandImage }">
                <img class="${ popupClose }" src="${ popupCloseImage }">
            </div>
            <div class="${ title }">${ titleText }</div>
            <div>
                <div class="${ question }">${ first }</div>
                <div class="${ points }">${ pointsHtml }</div>
            </div>
            <div>
                <div class="${ question }">${ second.question }</div>
                <select class="${ selectOptions }" required>
                    <option value="" disabled selected hidden>${ second.placeholder }</option>
                    ${ optionsHtml }
                </select>
            </div>
            <div>
                <div class="${ question }">${ third.question }</div>
                <div class="${ radios }">${ radiosHtml }</div>
            </div>
            <div>
                <div class="${ question }">${ fourth.question }</div>
                <textarea class="${ textInput }" placeholder="${ fourth.placeholder }"></textarea>
            </div>
            <div class="${ submitButtonContainer }">
                <div class="${ submitButton }">${ submitButtonText }</div>
            </div>
            <div class="${ subTitle }">${ privacyPolicy }</div>
        </div>
        ${ thankYouHtml }`;

        const secondPopupHtml = overlayHtml + popupsHtml + thankYouHtml;

        Insider.dom('body').append(isFirstCampaign ? firstPopupHtml : secondPopupHtml);
    };

    self.popupReset = () => {
        const { overlay, popup, thankYouPopup } = selectors;

        Insider.dom(`${ overlay }, ${ popup }, ${ thankYouPopup }`).remove();
    };

    self.sendLeadCollection = (inputs) => {
        const { profileId, linearScale, dropdown, yesNo, shortMessage } = formDataConfig;
        const { firstAnswer, secondAnswer, thirdAnswer, fourthAnswer, questionNumber, selectedPoint,
            inputText } = inputs;
        const leadVariationId = {
            firstCampaign: '',
            secondCampaign: isDesktop ? 2757 : 2755
        }[campaignType]; /* OPT-172123 */
        const partnerName = Insider.partner.name;
        const isPointQuestion = Insider.fns.has(Insider.fns.keys(inputs), 'selectedPoint');
        const currentId = isPointQuestion ? linearScale[Number(questionNumber) - 1] : shortMessage;

        const form_data = {
            firstCampaign: [
                {
                    type: 'text',
                    id: profileId,
                    text: '',
                    options: [
                        {
                            id: profileId,
                            text: Insider.getUserId(),
                            type: 'text',
                        }
                    ],
                    questionId: profileId,
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: linearScale,
                    text: '',
                    options: [
                        {
                            id: linearScale,
                            text: firstAnswer,
                            type: 'text',
                        }
                    ],
                    questionId: linearScale,
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: dropdown,
                    text: '',
                    options: [
                        {
                            id: dropdown,
                            text: secondAnswer,
                            type: 'text',
                        }
                    ],
                    questionId: dropdown,
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: yesNo,
                    text: '',
                    options: [
                        {
                            id: yesNo,
                            text: thirdAnswer,
                            type: 'text',
                        }
                    ],
                    questionId: yesNo,
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: shortMessage,
                    text: '',
                    options: [
                        {
                            id: shortMessage,
                            text: fourthAnswer,
                            type: 'text',
                        }
                    ],
                    questionId: shortMessage,
                    required_question: 'true'
                }
            ],
            secondCampaign: [
                {
                    type: 'text',
                    id: profileId,
                    text: '',
                    options: [
                        {
                            id: profileId,
                            text: Insider.getUserId(),
                            type: 'text',
                        }
                    ],
                    questionId: profileId,
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: currentId,
                    text: '',
                    options: [
                        {
                            id: currentId,
                            text: (isPointQuestion ? selectedPoint : inputText),
                            type: 'text',
                        }
                    ],
                    questionId: currentId,
                    required_question: isPointQuestion ? 'true' : 'false'
                },
            ]
        }[campaignType];

        const leadData = {
            is_frameless: true,
            form_data,
            uid: Insider.getUserId(),
            campaign_id: leadVariationId,
            source: window.location !== window.parent.location ? document.referrer : document.location.href,
            platform: Insider.browser.getPlatform(),
            coupon_action: {
                type: 'none',
                email: '',
                coupon_code: ''
            },
            partner_doie: false,
            personalization_idoie: false
        };

        Insider.request.post({
            url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ partnerName }`,
            headers: {
                'Content-Type': 'application/json',
                'partner': partnerName
            },
            data: Insider.fns.stringify(leadData),
            parse: true,
            success() {
                Insider.eventManager.dispatch('leadCollection:userData:sent', {
                    campaignId: leadData.campaign_id,
                    form_data,
                    email: inputs.email,
                });
            }, error(xhr) {
                Insider.logger.log(`${ xhr.response }-${ variationId }`);
            },
        });
    };

    return self.init();
})({});
/* OPT-151715 END */