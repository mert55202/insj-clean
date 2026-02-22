/* OPT-188985 START */
((self) => {
    'use strict';

    const platform = Insider.browser.getPlatform();
    const builderId = {
        web: 2,
        mobile: 3,
        tablet: 4,
    }[platform];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-is-user-submit-${ variationId }`;
    const leadCollectionVariationId = 3;

    const config = {
        closeGoalId: 2,
        images: {
            mainMenu: 'https://web-image.useinsider.com/democracyclothing/defaultImageLibrary/1-1744711552.png',
            title: 'https://web-image.useinsider.com/democracyclothing/defaultImageLibrary/2-1744713806.png'
        },
        text: {
            closeMark: '✕',
            mainHeader: 'SPIN TO WIN',
            subHeader: 'Win up to 15% off your order',
            spin: 'SPIN',
            prizeHeader: 'UNLOCK',
            subPrizeHeader: 'YOUR ORDER',
            emailPlaceHolder: 'Email Address',
            phonePlaceHolder: ' Mobile Number',
            nextButton: 'CONTINUE',
            endButton: '',
            consentBar: 'By submitting this form, you agree to receive recurring automated promotional and personalized marketing text messages (e.g. cart reminders) from Democracy Clothing at the cell number used when signing up. Consent is not a condition of any purchase. Reply HELP for help and STOP to cancel. Msg frequency varies. Msg and data rates may apply. View Terms & Privacy.',
            successHeader: 'Check your texts',
            subSuccessHeader: 'Reply "Y" to confirm your subscription.',
            phonePrize: 'when you sign up for email and texts',
        },
        element: {
            phoneAnimation: `<svg width="62" height="128" viewBox="0 0 62 128" 
                aria-hidden="true" fill="#25344C" role="img" data-attn-element-id="wM_Q">
                <path fill-rule="nonzero" d="M53.496 0C58.193 0 61.999 3.831 62 8.559v110.884c0
                4.726-3.806 8.557-8.503 8.557H8.503C3.806 128 0 124.169 0 119.443V8.557C0
                3.831 3.806 0 8.503 0zM15.759 3.813h-5.603c-3.192 0-5.78 2.604-5.78 5.816V117.88c0
                3.212 2.588 5.816 5.78 5.816h41.613c3.192 0
                5.78-2.604 5.78-5.816V9.63c0-3.212-2.587-5.816-5.779-5.816h-4.645c-.204.317-.237.786-.242
                1.17v.303c0 .623-.885 2.198-2.348
                2.377-1.392.169-12.006.017-13.092.001-1.088.016-11.703.168-13.09-.001-1.467-.179-2.351-1.754-2.351-2.377
                0-.408.021-1.065-.243-1.473zM48
                16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V18a2 2 0 0 1 2-2h34zm-3 10H17a1 1 0
                0 0-.993.883L16 27v2a1 1 0 0 0 .883.993L17 30h28a1 1 0 0 0 .993-.883L46 29v-2a1 1
                0 0 0-1-1zm-18-6H17a1 1 0 0 0-.993.883L16 21v2a1 1 0 0 0 .883.993L17 24h10a1 1 0
                0 0 .993-.883L28 23v-2a1 1 0 0 0-1-1z"></path>
            </svg>`,
            phoneCustomFont: `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="75" viewBox="0 0 161 96" stroke="none">
                <title id="completeYourSignupLabel">
                    <defs>
                        <style>@import url("https://fonts.googleapis.com/css2?family=Annie+Use+Your+Telescope&amp;display=swap");</style>
                    </defs>
                    The text "Complete your signup" with an arrow
                </title>
                <path fill-rule="evenodd" clip-rule="evenodd" d="M147.664 1.75264L146.776 0.962646L146.15 1.97369L139.65
                12.4737C139.359 12.9433 139.504 13.5596 139.974 13.8503C140.443 14.141 141.06 13.996 141.35
                13.5264L146.072 5.89972C146.634 30.9829 140.734 44.0879 131.89 50.8951C122.708 57.963 110.059
                58.5016 97.0384 58.0008C96.4866 57.9796 96.022 58.4097 96.0008 58.9616C95.9795 59.5135 96.4097 59.9781
                96.9616 59.9993C109.941 60.4985 123.292 60.0371 133.11 52.48C142.832 44.9966 148.807 30.8054 148.043
                4.76493L155.336 11.2475C155.748 11.6144 156.381 11.5772 156.747 11.1644C157.114 10.7516 157.077
                10.1196 156.664 9.75264L147.664 1.75264Z" fill="#25344C">
                </path>
                <text transform="translate(5 44.2366)
                    rotate(-15.9784)" fill="#25344C" font-family="Annie Use Your Telescope" font-size="22"><tspan x="0"
                    y="19.2676">Complete your</tspan><tspan x="0" y="44.2676">signup</tspan>
                </text>
            </svg>`
        },
        rewards: ['5%', '15%', '$5', '10%'],
    };

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        style: `ins-style-${ variationId }`,
        prize: `ins-price-${ variationId }`,
        consent: `ins-consent-${ variationId }`,
        mainPage: `ins-main-page-${ variationId }`,
        formPage: `ins-form-page-${ variationId }`,
        allPages: `ins-all-pages-${ variationId }`,
        emailPage: `ins-email-page-${ variationId }`,
        formLabel: `ins-form-label-${ variationId }`,
        phonePage: `ins-phone-page-${ variationId }`,
        formGroup: `ins-form-group-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        overlay: `ins-custom-overlay-${ variationId }`,
        spinButton: `ins-spin-button-${ variationId }`,
        phoneInput: `ins-phone-input-${ variationId }`,
        emailInput: `ins-email-input-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        successPage: `ins-success-page-${ variationId }`,
        hideWrapper: `ins-hide-wrapper-${ variationId }`,
        emailButton: `ins-email-button-${ variationId }`,
        phoneButton: `ins-phone-button-${ variationId }`,
        nailPointer: `ins-nail-pointer-${ variationId }`,
        warningBorder: `ins-warning-border-${ variationId }`,
        minimizeButton: `ins-minimize-button-${ variationId }`,
        imageContainer: `ins-image-container-${ variationId }`,
        contentContainer: `ins-content-container-${ variationId }`,
        minimizeClose: `ins-minimize-close-button-${ variationId }`,
        closePointerEvent: `ins-close-pointer-event-${ variationId }`,
        wheelOfFortuneContainer: `ins-wheel-of-fortune-${ variationId }`,
        wheelOfFortuneContent: `ins-wheel-of-fortune-content-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: 'body'
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId &&
            !Insider.storage.localStorage.get(storageName)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();

                if (Insider.storage.localStorage.get(`sp-camp-${ variationId }`)) {
                    self.buildHTML(true);
                } else {
                    self.buildHTML(false);
                }

                self.setEvents();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { style, wrapper, overlay, minimizeButton } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ overlay }, ${ minimizeButton }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, allPages, spinButton, imageContainer, closeButton, mainPage, formPage, emailInput, formGroup,
            nailPointer, overlay, emailPage, prize, emailButton, phoneInput, phoneButton, wheelOfFortuneContainer,
            phonePage, contentContainer, successPage, minimizeButton, hideWrapper, formLabel, closePointerEvent,
            wheelOfFortuneContent, warningBorder } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
            width: 700px;
            height: 600px;
            top: 50%;
            left: 50%;
            position: fixed;
            transform: translate(-50%, -50%);
            background: #ffffff;
            z-index: 9998;
            overflow: hidden;
            font-family: Bitter, serif;
        }
        ${ overlay } {
            width: 100vw;
            height: 100vh;
            background: #000000d1;
            position: fixed;
            z-index: 9997;
            cursor: pointer;
            top: 0;
        }
        ${ mainPage } {
            width: 350px;
            display: flex;
            overflow: hidden;
        }
        ${ allPages } {
            display: flex;
            width: 1400px;
            transition: 0.5s;
        }
        ${ formPage } {
            display: flex;
            width: 350px;
            justify-content: flex-start;
            align-items: center;
            flex-direction: column;
            padding: 50px 20px 0 20px;
        }
        ${ formPage } h1 {
            text-align: center;
            margin: 0 !important;
            color: #002B49;
        }
        ${ formPage } p {
            margin-bottom: 40px;
            color: #002B49;
            font-weight: 400;
        }
        ${ formPage } img {
            margin-bottom: 20px;
            height: 60px;
            object-fit: cover;
        }
        ${ phonePage } {
            padding: 25px 25px 0 25px !important
        }
        ${ phonePage } p {
            font-size: 9px;
            margin-bottom: 0 !important;
        }
        ${ phonePage } img {
            margin-bottom: 0 !important;
        }
        ${ phonePage } ${ phoneInput } {
            margin-top: 5px !important;
        }
        ${ emailPage } h1, ${ phonePage } h1 {
            font-size: 20px;
            line-height: 3;
        }
        ${ successPage } {
            justify-content: center !important;
        }
        ${ successPage } ${ contentContainer } {
            justify-content: center;
            align-items: center;
            display: flex;
            flex-direction: column
        }
        ${ successPage } h1 {
            font-size: 32px;
        }
        ${ imageContainer } {
            display: flex;
            width: 350px;
        }
        ${ closeButton } {
            position: absolute;
            right: 10px;
            top: 10px;
            cursor: pointer;
            z-index: 9999;
        }
        ${ wheelOfFortuneContent } {
            position: relative;
            width: 250px;
            height: 250px;
            margin: 0 auto;
        }
        ${ nailPointer } {
            width: 20px;
            height: 20px;
            background-color: #032947;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg) translateX(-75%);
            top: -25px;
            left: 50%;
            position: absolute;
            border: 1px solid #fff;
            z-index: 9999;
        }
        ${ prize } {
            font-size: 75px;
            text-align: center;
            line-height: 1;
            font-weight: 300;
            font-family: Bitter, serif;
            color: #002B49;
        }
        ${ wheelOfFortuneContainer } canvas {
            transition: transform 4s ease-out;
            transform-origin: center center;
        }
        ${ spinButton } {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 80px;
            height: 80px;
            background: #1f3c5b;
            color: white;
            border-radius: 50%;
            border: 4px solid white;
            font-weight: bold;
            font-size: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
            z-index: 3;
        }
        ${ emailButton }, ${ phoneButton } {
            background-color: #032947;
            text-align: center;
            font-size: 20px;
            align-content: center;
            color: #fff;
            padding: 10px;
        }
        ${ phoneButton } p {
            font-size: 14px !important;
            color: #fff !important;
        }
        ${ formGroup } {
            position: relative;
            margin-top: 20px;
        }
        ${ emailInput }, ${ phoneInput }{
            width: 100%;
            padding: 16px 0 0 15px !important;
            font-size: 16px !important;
            border: none;
            border-bottom: 1px solid #757575;
            background: transparent;
            height: 50px !important;
        }
        ${ formLabel } {
            position: absolute;
            top: 17px;
            left: 15px;
            font-size: 16px;
            color: #999;
            pointer-events: none;
            transition: 0.2s ease all;
        }
        ${ emailInput }:focus ~ ${ formLabel },
        ${ emailInput }:not(:placeholder-shown) ~ ${ formLabel },
        ${ phoneInput }:focus ~ ${ formLabel },
        ${ phoneInput }:not(:placeholder-shown) ~ ${ formLabel } {
            top: 6px;
            font-size: 12px;
            color: #5264AE;
        }
        ${ emailInput }:focus, ${ phoneInput }:focus {
            outline: none;
            border-bottom: 2px solid #5264AE;
        }
        ${ successPage } svg {
            animation: 3s linear 0s infinite normal none running jiggle;
            transform-origin: center center;
            margin-bottom: 2rem;
        }
        ${ minimizeButton } {
            background-color: #032947;
            color: #fff;
            display: flex;
            position: fixed;
            bottom: 60px;
            left: 20px;
            padding: 10px;
            gap: 10px;
            z-index: 9999;
            font-family: Bitter, serif;
            cursor: pointer;
        }
        ${ hideWrapper } {
            display: none;
        }
        ${ warningBorder } {
            border: 1px solid #eb0404;
        }
        ${ closePointerEvent } {
            pointer-events: none;
        }
        @keyframes jiggle {
            0%, 100% {
                transform: rotateZ(0deg);
            }
            2.5%, 7.5%, 17.5%, 22.5%, 27.5% {
                transform: rotateZ(-2.5deg);
            }
            5%, 10%, 20%, 25%, 30% {
                transform: rotateZ(2.5deg);
            }
            15%, 32.5%, 36% {
                transform: rotateZ(0deg);
            }
            35% {
                transform: rotateZ(-1.5deg);
            }
        }
        @media screen and (max-width: 500px) {
            ${ wrapper } {
                width: 90% !important;
            }
            ${ imageContainer } {
                display: none;
            }
        }
        @media screen and (max-height: 500px) {
            ${ wrapper } {
                zoom: 0.5;
                width: unset;
            }
            ${ imageContainer } {
                display: none;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = (isSeen) => {
        const { wrapper, contentContainer, imageContainer, closeButton, mainPage, emailPage, phonePage, overlay,
            successPage, formPage, formGroup, phoneInput, emailInput, allPages, emailButton, goal, phoneButton,
            spinButton, wheelOfFortuneContainer, nailPointer, prize, minimizeButton, minimizeClose, hideWrapper,
            formLabel, wheelOfFortuneContent } = classes;

        const { images: { mainMenu, title }, element: { phoneCustomFont, phoneAnimation }, text: { closeMark,
            mainHeader, subHeader, spin, prizeHeader, subPrizeHeader, emailPlaceHolder, nextButton,
            consentBar, subSuccessHeader, successHeader, phonePlaceHolder, phonePrize }} = config;

        const outerHtml =
        `<div class="${ wrapper } ${ goal } ${ isSeen ? hideWrapper : '' }" >
            <div class="${ closeButton }">${ closeMark }</div>
            <div class="${ imageContainer }">
                <img src="${ mainMenu }">
            </div>
            <div class="${ mainPage }">
                <div class="${ allPages }">
                    <div class="${ formPage } ${ wheelOfFortuneContainer }">
                        <img src="${ title }">
                        <h1>${ mainHeader }</h1>
                        <p>${ subHeader }</p>
                        <div class="${ contentContainer }">
                            <div class="${ wheelOfFortuneContent }">
                                <div class="${ nailPointer }"></div>
                                <canvas id="wheel" width="250" height="250"></canvas>
                                <div class="${ spinButton }">${ spin }</div>
                            </div>
                        </div>
                    </div>
                    <div class="${ formPage } ${ emailPage }">
                        <div class="${ contentContainer }">
                            <img src="${ title }">
                            <h1>${ prizeHeader }</h1>
                            <div class=${ prize }></div>
                            <h1>${ subPrizeHeader }</h1>
                            <div class="${ formGroup }">
                                <input type="email" id="email" class="${ emailInput }" placeholder=" ">
                                <label for="email" class="${ formLabel }">${ emailPlaceHolder }</label>
                            </div>
                            <div class="${ emailButton }">${ nextButton }</div>
                        </div>
                    </div>
                    <div class="${ formPage } ${ phonePage }">
                        <div class="${ contentContainer }">
                            <img src="${ title }">
                            <h1>${ prizeHeader }</h1>
                            <div class="${ prize }"></div>
                            <h1>${ subPrizeHeader }</h1>
                            <p>${ consentBar }</p>
                            <div class="${ formGroup }">
                                <input type="text" id="phone" class="${ phoneInput }" placeholder=" " maxlength="14">
                                <label for="phone" class="${ formLabel }">${ phonePlaceHolder }</label>
                            </div>
                            <div class="${ phoneButton }">
                                <div></div>
                                <p>${ phonePrize }</p>
                            </div>
                            ${ phoneCustomFont }
                        </div>
                    </div>
                    <div class="${ formPage } ${ successPage }">
                        <div class="${ contentContainer }">
                            ${ phoneAnimation }
                            <h1>${ successHeader }</h1>
                            <p>${ subSuccessHeader }</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="${ overlay } ${ goal } ${ isSeen ? hideWrapper : '' }"></div>
        <div class="${ minimizeButton } ${ !isSeen ? hideWrapper : '' }">
            <div>${ mainHeader }</div>
            <div class="${ minimizeClose }">${ closeMark }</div>
        </div>`;

        Insider.dom(selectors.appendLocation).append(outerHtml);
        self.buildWheelOfFortune();
    };

    self.buildWheelOfFortune = () => {
        const { rewards } = config;

        const canvas = Insider.dom(`${ selectors.wheelOfFortuneContainer } canvas`).getNode(0);
        const ctx = canvas.getContext('2d');
        const colors = ['#1f3c5b', '#f2e1ce', '#1f3c5b', '#f2e1ce'];
        const center = canvas.width / 2;
        const arc = Math.PI * 2 / rewards.length;

        [...Array(rewards.length)].forEach((value, index) => {
            const startAngle = index * arc;
            const endAngle = startAngle + arc;

            ctx.beginPath();
            ctx.fillStyle = colors[index];
            ctx.moveTo(center, center);
            ctx.arc(center, center, center, startAngle, endAngle);
            ctx.fill();
            ctx.save();
            ctx.translate(center, center);
            ctx.rotate(startAngle + arc / 2);
            ctx.textAlign = 'right';
            ctx.fillStyle = colors[index] === '#1f3c5b' ? '#fff' : '#1f3c5b';
            ctx.font = 'bold 20px Arial';
            ctx.fillText(rewards[index], center - 10, 10);
            ctx.restore();
        });
    };

    self.setEvents = () => {
        const { rewards, closeGoalId } = config;
        const { spinButton, wheelOfFortuneContainer, prize, allPages, phoneInput, phoneButton, emailButton, closeButton,
            minimizeButton, wrapper, overlay, emailInput, minimizeClose } = selectors;
        const { emailButton: emailClass, phoneButton: phoneClass, closeButton: closeClass, warningBorder, hideWrapper,
            minimizeButton: minimizeClass, minimizeClose: minimizeCloseClass, closePointerEvent } = classes;

        Insider.eventManager.once(`click.spin:wheel:${ variationId }`, spinButton, () => {
            const canvas = Insider.dom(`${ wheelOfFortuneContainer } canvas`).getNode(0);
            const arcSize = 360 / rewards.length;
            let totalRotation = 0;
            let index = 0;

            const randomDeg = Math.floor(Math.random() * 360);
            const spinAmount = 360 * 5 + randomDeg;

            totalRotation += spinAmount;
            canvas.style.transition = 'transform 4s ease-out';
            canvas.style.transform = `rotate(${ totalRotation }deg)`;

            Insider.dom(wheelOfFortuneContainer).addClass(closePointerEvent);

            setTimeout(() => {
                if (randomDeg > 270) {
                    index = rewards.length - 1;
                } else {
                    index = Math.floor(Math.abs(randomDeg + 90 - 360) / arcSize);
                }

                Insider.dom(prize).text(`${ rewards[index] } OFF`);
                Insider.dom(`${ phoneButton } > div`).text(`GET ${ rewards[index] } OFF NOW`);
                Insider.dom(allPages).css('transform', 'translate(-350px)');
            }, 4300);
        });

        Insider.eventManager.once(`click.page:slides:${ variationId }`, `${ emailButton }, ${ phoneButton }`,
            (event) => {
                const currentElementClass = event.currentTarget.className;
                const emailValue = Insider.dom(emailInput).val() ?? '';
                const phoneValue = Insider.dom(phoneInput).val() ?? '';

                if (Insider.fns.has(currentElementClass, emailClass)) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                    if (emailRegex.test(emailValue)) {
                        Insider.dom(allPages).css('transform', 'translate(-700px)');
                    } else {
                        Insider.dom(emailInput).addClass(warningBorder);
                    }
                } else if (Insider.fns.has(currentElementClass, phoneClass)) {
                    if (phoneValue.length === 14) {
                        Insider.dom(allPages).css('transform', 'translate(-1050px)');

                        Insider.storage.localStorage.set({
                            name: storageName,
                            value: true,
                            expires: 7,
                        });

                        self.sendData(emailValue, phoneValue);
                    } else {
                        Insider.dom(phoneInput).addClass(warningBorder);
                    }
                }
            });

        Insider.eventManager.once(`click.close:or:minimize:campaign:${ variationId }`,
            `${ closeButton }, ${ minimizeButton }, ${ minimizeClose }`, (event) => {
                const currentElementClass = event.currentTarget.className;

                if (Insider.fns.has(currentElementClass, closeClass)) {
                    if (Insider.storage.localStorage.get(storageName)) {
                        self.reset();
                        Insider.utils.opt.sendCustomGoal(builderId, closeGoalId, false);
                    } else {
                        Insider.dom(`${ wrapper }, ${ overlay }`).addClass(hideWrapper);
                        Insider.dom(minimizeButton).removeClass(hideWrapper);
                    }
                } else if (Insider.fns.has(currentElementClass, minimizeClass)) {
                    Insider.dom(`${ wrapper }, ${ overlay }`).removeClass(hideWrapper);
                    Insider.dom(minimizeButton).addClass(hideWrapper);
                } else if (Insider.fns.has(currentElementClass, minimizeCloseClass)) {
                    self.reset();
                    Insider.utils.opt.sendCustomGoal(builderId, closeGoalId, false);
                }
            });

        Insider.eventManager.once(`keydown.format:number:${ variationId }`, phoneInput, (e) => {
            let value = e.target.value.replace(/\D/g, '');

            if (value.length > 10) {
                value = value.slice(0, 10);
            }

            let formatted = '';

            if (value.length > 0) {
                formatted += `(${ value.substring(0, 3) }`;
            } else if (value.length >= 4) {
                formatted += `) ${ value.substring(3, 6) }`;
            } else if (value.length >= 7) {
                formatted += `-${ value.substring(6, 10) }`;
            }

            e.target.value = formatted;
        });
    };

    self.sendData = (email, phone) => {
        const partnerName = Insider.partner.name;

        const { emailId, phoneId, gdprId } = {
            web: {
                emailId: '15452221711090',
                phoneId: '17447888119120',
                gdprId: '16554144661620',
            },
            mobile: {
                emailId: '15452221711091',
                phoneId: '17447888119121',
                gdprId: '16554144661621',
            },
            tablet: {
                emailId: '15452221711092',
                phoneId: '17447888119122',
                gdprId: '16554144661622'
            }
        }[platform];

        const leadData = {
            is_frameless: true,
            form_data: [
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
                    questionId: emailId,
                    required_question: 'true'
                },
                {
                    type: 'tel',
                    id: phoneId,
                    text: '',
                    options: [
                        {
                            id: phoneId,
                            text: phone,
                            type: 'text',
                            inputType: 'phone'
                        }
                    ],
                    questionId: phoneId,
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: gdprId,
                    text: '',
                    options: [
                        {
                            id: gdprId,
                            text: 'true',
                            type: 'checkbox',
                            inputType: 'lead-collection-opt-in'
                        }
                    ],
                    questionId: gdprId,
                    required_question: 'true'
                },
            ],
            uid: Insider.getUserId(),
            campaign_id: leadCollectionVariationId,
            source: window.location.href,
            coupon_action: {
                type: 'none',
                email: '',
                coupon_code: ''
            }
        };

        Insider.request.post({
            url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ partnerName }`,
            headers: {
                'Content-Type': 'application/json',
                'partner': partnerName,
            },
            parse: true,
            data: Insider.fns.stringify(leadData),
            success() {
                Insider.eventManager.dispatch('leadCollection:userData:sent', {
                    campaignId: leadCollectionVariationId,
                    formData: leadData.form_data,
                    email,
                });
            },
            error(xhr) {
                Insider.logger.log(xhr.response);
            },
        });

        self.updateAttributes();
    };

    self.updateAttributes = () => {
        const payload = {
            partner: Insider.partner.name,
            source: 'email',
            lane: 1,
            users: [{
                insider_id: Insider.getUserId(),
                attributes: {
                    so: true,
                    eo: true,
                }
            }]
        };

        Insider.request.post({
            url: 'https://unification.useinsider.com/api/attribute/v2/update',
            data: JSON.stringify(payload),
            error: () => {
                Insider.logger.log(`OptIn update request not return success - ${ variationId }`);
            },
        });
    };

    setTimeout(() => self.init(), 2000);
})({});
/* OPT-188985 END */