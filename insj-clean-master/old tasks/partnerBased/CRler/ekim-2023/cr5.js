/* OPT-130750 START */
((self) => {
    'use strict';

    const lang = Insider.systemRules.call('getLang');
    const builderId = lang === 'en_US' ? 383 : 382;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    /* OPT-132207 START */
    const closeOnboardStorageName = `ins-is-user-closed-onboarding-${ variationId }`;
    const completeOnboardStorageName = `ins-is-user-completed-onboarding-${ variationId }`;
    const isUserClosedOnboard = Insider.storage.localStorage.get(closeOnboardStorageName) || false;
    const isUserCompletedOnboard = Insider.storage.localStorage.get(completeOnboardStorageName) || false;
    /* OPT-132207 END */
    let tooltipIndexCounter = 0;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        displayNone: `ins-custom-display-none-${ variationId }`,
        welcomePageWrapper: `ins-custom-welcome-page-wrapper-${ variationId }`,
        welcomeBanner: `ins-custom-welcome-banner-${ variationId }`,
        startOnboard: `ins-custom-start-onboard-${ variationId }`, /* OPT-132207 */
        closeButtonWrapper: `ins-custom-close-button-wrapper-${ variationId }`,
        closeButton: `ins-custom-close-button-banner-${ variationId }`,
        tooltip: `ins-custom-tooltip-${ variationId }`,
        tooltipHeaderContainer: `ins-custom-header-container-${ variationId }`,
        tooltipTextsWrapper: `ins-custom-tooltip-texts-wrapper-${ variationId }`,
        tooltipTitle: `ins-custom-tooltip-title-${ variationId }`,
        tooltipText: `ins-custom-tooltip-text-${ variationId }`,
        tooltipButtonsWrapper: `ins-custom-tooltip-buttons-wrapper-${ variationId }`,
        tooltipBackButton: `ins-custom-tooltip-back-button-${ variationId }`,
        tooltipNextButton: `ins-custom-tooltip-next-button-${ variationId }`,
        tooltipCloseButtonWrapper: `ins-custom-tooltip-close-button-wrapper-${ variationId }`,
        tooltipCloseButton: `ins-custom-tooltip-close-button-${ variationId }`,
        thankYouPageWrapper: `ins-custom-thank-you-page-wrapper-${ variationId }`,
        thankYouBanner: `ins-custom-thank-you-banner-${ variationId }`,
        /* OPT-132207 START */
        indexCheck: `ins-custom-index-range-check-${ variationId }`,
        pulseIcon: `ins-custom-pulse-icon-${ variationId }`,
        pulseCircle1: `ins-custom-pulse-circle-1-${ variationId }`,
        pulseCircle2: `ins-custom-pulse-circle-2-${ variationId }`,
        pulseCircle3: `ins-custom-pulse-circle-3-${ variationId }`,
        pulseCircle4: `ins-custom-pulse-circle-4-${ variationId }`,
        /* OPT-132207 END */
        overlay: `ins-custom-overlay-${ variationId }`, /* OPT-133338 */
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    const tooltipConfig = {
        /* OPT-132207 START */
        /* QH-134730 START */
        titleColor: '#004098',
        tooltipBoxOutlineColor: '#ADB9CA',
        /* QH-134730 END */
        titleFontSize: '14px', /*Giang changed*/
        textFontSize: '12px', /* OPT-133338 */
        fontFamily: 'Arial, Helvetica, san-serif',
        closeStorageExpireDay: 180,
        completeStorageExpireDay: 360,
        /* OPT-132207 END */
        classes: [
            `custom-tooltip-0-${ variationId }`,
            `custom-tooltip-1-${ variationId }`,
            `custom-tooltip-2-${ variationId }`,
            `custom-tooltip-3-${ variationId }`,
            `custom-tooltip-4-${ variationId }`,
        ],
    };

    const textConfig = {
        vi_VN: {
            tooltipTitleTexts: [
                /* OPT-132207 START */
                'Tìm kiếm sản phẩm',
                'Tìm kiếm sản phẩm',
                'Đăng ký tài khoản (miễn phí) hoặc Đăng nhập',
                'Tiện ích Báo giá, Đặt hàng ',
                'Chat ngay',
            ],
            tooltipLanguageTexts: [
                'Tìm kiếm bằng cách nhập mã hàng hoặc từ khóa (tiếng Anh)',
                'Tìm kiếm theo phân loại danh mục',
                'Đăng ký hoặc Đăng nhập để có trải nghiệm tốt nhất',
                '- Gửi yêu cầu báo giá, đặt hàng<br>- Xem lịch sử báo giá, đặt hàng',
                'Chat trực tiếp với nhân viên MISUMI về kỹ thuật và sản phẩm',
            ],
            /* OPT-132207 END */
            /* OPT-133338 START */
            welcomePageImageUrl: 'https://image.useinsider.com/misumivn/defaultImageLibrary/Welcome%20banner%20VNM-1692374173.png',
            thankYouPageImageUrl: 'https://image.useinsider.com/misumivn/defaultImageLibrary/Thank%20you%20Banner%20Homepage%20OB%20Tour-1692874938.png',
            /* OPT-133338 END */
            nextText: 'Xem tiếp',
            backText: 'Quay lại'
        },
        en_US: {
            tooltipTitleTexts: [
                /* OPT-132207 START */
                'Search for products',
                'Search for products',
                'Customer account',
                'Quote / Order',
                'Chat Now',
            ],
            tooltipLanguageTexts: [
                'Enter product code or keyword (in English).',
                'By category or group items.',
                'Sign up (free) or Sign in to have the best experience.',
                'Send inquiry or View quote history, order.',
                'Live chat with MISUMI about technical and product information.',
            ],
            /* OPT-132207 END */
            /* OPT-133338 START */
            welcomePageImageUrl: 'https://image.useinsider.com/misumivn/defaultImageLibrary/Welcome%20Homepage%20OB%20Tour%28English%29-1692374168.png',
            thankYouPageImageUrl: 'https://image.useinsider.com/misumivn/defaultImageLibrary/Thank%20you%20Banner%20Homepage%20OB%20Tour%28ENGLISH%29-1692874961.png',
            /* OPT-133338 START */
            nextText: 'OK',
            backText: 'Back'
        }
    }[lang];

    self.init = () => {
        /* OPT-132207 START */
        if (variationId && !(isUserClosedOnboard || isUserCompletedOnboard)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.buildInnerHtml();
                self.setEvents();
            }

            Insider.campaign.custom.show(variationId);
        }
        /* OPT-132207 END */
    };

    self.reset = () => {
        const { style, wrapper, overlay } = selectors; /* OPT-133338 */

        Insider.dom(`${ style }, ${ wrapper }, ${ overlay }`).remove(); /* OPT-133338 */
        Insider.dom('body').css('overflow', 'auto');

        self.hideTooltips();

        tooltipIndexCounter = 0;
    };

    self.hideTooltips = () => {
        const { displayNone } = classes;
        const { tooltipCloseButtonWrapper } = selectors;

        tooltipConfig.classes.forEach((tooltip) => {
            self.addClassToElement(`.${ tooltip }`, displayNone);
        });

        self.addClassToElement(tooltipCloseButtonWrapper, displayNone);
    };

    self.addClassToElement = (selector, insClass) => {
        Insider.dom(selector).addClass(insClass);
    };

    self.removeClassFromElement = (selector, insClass) => {
        Insider.dom(selector).removeClass(insClass);
    };

    self.buildCSS = () => {
        const { container, wrapper, displayNone, thankYouBanner, welcomeBanner, closeButtonWrapper, closeButton,
            focusedElement, indexCheck, tooltip, blurElement, overlay, tooltipHeaderContainer, tooltipTextsWrapper,
            tooltipTitle, tooltipText, chatWingFocus, tooltipButtonsWrapper, tooltipBackButton, tooltipNextButton,
            tooltipCloseButtonWrapper, tooltipCloseButton, startOnboard, pulseIcon, pulseCircle1, pulseCircle2,
            pulseCircle3, pulseCircle4, } = selectors; /* OPT-132207 */
        const { titleFontSize, fontFamily, textFontSize, titleColor, tooltipBoxOutlineColor } = tooltipConfig;
        const customStyle =
        `${ chatWingFocus } {
            position: fixed !important;
            top: 600px !important;
            right: 40px !important;
        }
        ${ blurElement } {
            filter: blur(2px);
            pointer-events: none;
        }
        ${ focusedElement } {
            z-index: 99999;
            pointer-events: none;
            position: relative;
        }
        ${ indexCheck } {
            filter: opacity(0.5);
            pointer-events: none;
        }
        ${ wrapper }  {
            display: flex;
        }
        ${ container } {
            display: flex;
        }
        ${ displayNone } {
            display: none !important;
        }
        ${ welcomeBanner } {
            /* QH-134595 START */
            width: 650px;
            height: 406.25px;
            /* QH-134595 END */
            z-index: 10000;
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }
        ${ closeButtonWrapper } {
            z-index: 9999999999999;
            /* OPT-132207 START */
            position: fixed;
            /* OPT-132207 END */
            /* QH-134595 START */
            top: 24.4%;
            right: 27.7%;
            /* QH-134595 END */
        }
        ${ closeButton } {
            /* OPT-132207 START */
            display: flex;
            justify-content: center;
            align-items: center;
            color: rgb(250, 245, 245) !important;
            font-weight: bold;
            text-align: center;
            cursor: pointer;
            font-size: 22px;
            /* OPT-132207 END */
        }
        ${ tooltip } {
            width: 288px !important;
            height: 98px !important;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            z-index: 99999;
            background-color: white;
            position: fixed;
            box-shadow: 0 4px 12px #2c354626;
            border-radius: 4px;
            padding: 15px;
            /* QH-134730 START */
            border-radius: 18px;
            border: 1px solid ${ tooltipBoxOutlineColor };
            /* QH-134730 END */
        }
        .${ tooltipConfig.classes[0] } {
            /* OPT-133338 START */
            height: ${ lang === 'en_US' ? '90px' : '115px' } !important;
            width: ${ lang === 'en_US' ? '252px' : '245px' } !important; /*Giang changed*/
            /* OPT-133338 END */
            top: 90px;
            left: 25%;
        }
        .${ tooltipConfig.classes[1] } {
            width: ${ lang === 'en_US' ? '173px' : '190px' } !important; /*Giang changed*/
            height: ${ lang === 'en_US' ? '95px' : '105px' } !important; /*Giang changed*/
            /* OPT-132207 START */
            top: 0%;
            left: 100.5%;
            position: absolute;
            /* OPT-132207 END */
        }
        .${ tooltipConfig.classes[2] } {
            /* OPT-132207 START */
            width: ${ lang === 'en_US' ? '225px' : '320px' } !important;
            left: 63%;
            top: 6%;
            height: ${ lang === 'en_US' ? '115px' : '100px' } !important;
            /* OPT-132207 END */
            padding: ${ lang === 'en_US' ? '15px' : '10px' } !important;
        }
        .${ tooltipConfig.classes[3] } {
            /* OPT-132207 START */
            width: ${ lang === 'en_US' ? '239px' : '190px' } !important; /*Giang changed*/
            height: ${ lang === 'en_US' ? '95px' : '115px' } !important;
            left: 67%;
            top: 10%;
            /* OPT-132207 END */
        }
        .${ tooltipConfig.classes[4] } {
            /* OPT-132207 START */
            left: -210%;
            top: -20%;
            position: absolute;
            /* OPT-132207 END */
            /* OPT-133338 START */
            width: 202px !important; /*Giang changed*/
            height: 105px !important; /*Giang changed*/
            /* OPT-133338 END */
        }
        .${ tooltipConfig.classes[1] } ${ pulseIcon } {
            left: -10% !important;
            top: 50% !important;
        }
        .${ tooltipConfig.classes[4] } ${ pulseIcon } {
            left: 102% !important;
            top: 50% !important;
        }
        ${ tooltipHeaderContainer } {
            display: flex;
            justify-content: space-between;
        }
        ${ tooltipTextsWrapper } {
            width: 100%;
            font-family: ${ fontFamily };
        }
        ${ tooltipTitle } {
            font-weight: bold;
            font-size: ${ titleFontSize };
            color: ${ titleColor }; /* QH-134730 */
            text-align: left; /* OPT-132207 */
        }
        ${ tooltipText } {
            font-size: ${ textFontSize };
            text-align: left; /* OPT-132207 */
            /* OPT-133338 START */
            padding: 12px 10px;
            color: black;
            /* OPT-133338 END */
        }
        ${ tooltipButtonsWrapper } {
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            padding-top: 10px;
            font-size: 15px;
        }
        ${ tooltipBackButton } {
            cursor: pointer;
            color: black;
            font-family: ${ fontFamily };
            font-size: 13px; /*Giang changed*/
        }
        ${ tooltipNextButton } {
            color: blue;
            cursor: pointer;
            font-family: ${ fontFamily };
            font-size: 13px; /*Giang changed*/
        }
        ${ tooltipCloseButtonWrapper } {
            color: #252525;
            text-align: center;
            cursor: pointer;
            font-family: Arial,sans-serif;
            width: 45px;
            height: 45px;
            box-shadow: 0px 0px 4px #4b4b4b;
            border-radius: 50% !important;
            background-color: #ffffff;
            margin-top: 6px;
            position: fixed;
            /* OPT-132207 START */
            top: 12%;
            right: 2%;
            /* OPT-132207 END */
            z-index: 999999;
        }
        ${ tooltipCloseButton } {
            display: flex;
            justify-content: center;
            align-items: center;
            color: #9f9f9f;
            font-weight: 700;
            text-align: center;
            cursor: pointer;
            font-size: 20px;
            font-family: Arial,sans-serif;
            width: 45px;
            height: 45px;
            border-radius: 50% !important;
            background-color: #ffffff;
        }
        ${ thankYouBanner } {
            /* QH-134595 START */
            width: 650px;
            height: 406.25px;
            /* QH-134595 END */
            z-index: 10000;
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }
        /* OPT-133338 START */
        ${ overlay } {
            position: fixed;
            display: block;
            opacity: 0.51;
            background-color: black;
            width: 100vw;
            height: 100vh;
            top: 0;
            left: 0;
            z-index: 9999;
        }
        /* OPT-133338 END */
        /* OPT-132207 START */
        ${ startOnboard } {
            cursor: pointer;
        }
        ${ pulseIcon } {
            transform: scale(calc(15/14));
            --pulse-color: #0A2ECC;
            border: none !important;
            top: 5%;
            left: 80%;
            z-index: 9999999;
        }
        ${ pulseIcon }, ${ pulseCircle1 }, ${ pulseCircle2 }, ${ pulseCircle3 }, ${ pulseCircle4 } {
            width: 14px;
            height: 14px;
            position: absolute;
            pointer-events: none;
            margin-top: -15px;
            border-radius: 50%;
            box-shadow: 0 0 0 #0A2ECC;
            border: 1px solid #0A2ECC;
            background: 0 0;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        ${ pulseCircle1 } {
            animation: pulseCircle1 1.6s ease-in forwards infinite;
        }
        ${ pulseCircle2 } {
            animation: pulseCircle2 1.6s ease-out forwards infinite
        }
        ${ pulseCircle3 } {
            animation: pulseCircle3 1.6s ease-out forwards infinite
        }
        
        ${ pulseCircle4 } {
            animation: pulseCircle4 1.6s ease-out forwards infinite
        }
        @keyframes pulseCircle1 {
            0%, 60%, to {
                width: 14px;
                height: 14px
            }
            30% {
                width: 20px;
                height: 20px
            }
        }
        @keyframes pulseCircle2 {
            0% {
                width: 14px;
                height: 14px;
                opacity: 0
            }
            33% {
                width: 26px;
                height: 26px;
                opacity: .4
            }
            66% {
                opacity: .2
            }
            to {
                width: 28px;
                height: 28px;
                opacity: 0
            }
        }
        @keyframes pulseCircle3 {
            0% {
                width: 14px;
                height: 14px;
                opacity: 0
            }
            33% {
                width: 32px;
                height: 32px;
                opacity: .3
            }
            66% {
                opacity: .15
            }
            to {
                width: 36px;
                height: 36px;
                opacity: 0
            }
        }
        @keyframes pulseCircle4 {
            0% {
                width: 14px;
                height: 14px;
                opacity: 0
            }
            33% {
                width: 38px;
                height: 38px;
                opacity: .2
            }
            66% {
                opacity: .1
            }
            to {
                width: 44px;
                height: 44px;
                opacity: 0
            }
        }
        /* OPT-132207 END */
        @media (min-width:1500px) {
            ${ tooltipCloseButtonWrapper } {
                right: 6%;
                top: 12%;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { container, wrapper, goal, welcomePageWrapper, welcomeBanner, closeButtonWrapper, closeButton,
            tooltipCloseButtonWrapper, tooltipCloseButton, displayNone, startOnboard, overlay } = classes;
        const outerHTML =
        `<div class="${ wrapper }">
            <div class="${ container }">
                <div class="${ welcomePageWrapper }">
                    <a class="${ startOnboard }  ${ goal }">
                        <img class="${ welcomeBanner }" src="${ textConfig.welcomePageImageUrl }"> </img>
                    </a>
                    <div class="${ closeButtonWrapper }">
                        <span class="${ closeButton }"> X </span>
                    </div>
                </div>
            </div>
            <div class="${ tooltipCloseButtonWrapper } ${ displayNone }">
                <span class="${ tooltipCloseButton }"> X </span>
            </div>
        </div>
        <div class="${ overlay }"></div> <!-- OPT-133338 -->`;

        Insider.dom('body').append(outerHTML);
    };

    self.buildInnerHtml = () => {
        const { wrapper, displayNone, tooltipHeaderContainer, tooltipTextsWrapper, tooltipTitle,
            tooltipText, indexCheck, tooltip, tooltipButtonsWrapper, tooltipBackButton, tooltipNextButton,
            pulseIcon, pulseCircle1, pulseCircle2, pulseCircle3, pulseCircle4 } = classes; /* OPT-132207 */
        const { backText, nextText, tooltipLanguageTexts } = textConfig;
        let innerHtml = '';

        textConfig.tooltipTitleTexts.forEach((titleText, index) => {
            innerHtml +=
            `<div class="${ tooltip } ${ tooltipConfig.classes[index] } ${ displayNone }">
                <!-- OPT-132207 START -->   
                <div class="${ pulseIcon }">
                    <div class="${ pulseCircle1 }"></div>
                    <div class="${ pulseCircle2 }"></div>
                    <div class="${ pulseCircle3 }"></div>
                    <div class="${ pulseCircle4 }"></div>
                </div>
                <!-- OPT-132207 END -->
                <div class="${ tooltipHeaderContainer }">
                    <div class="${ tooltipTextsWrapper }">
                        <div class="${ tooltipTitle }" translate="no">${ titleText }</div>
                        <div class="${ tooltipText }" translate="no">${ tooltipLanguageTexts[index] }</div>
                    </div>
                </div>
                <div class="${ tooltipButtonsWrapper }">
                    <div class="${ tooltipBackButton } ${ index === 0 ? indexCheck : '' }"> ${ backText } </div>
                    <div class="${ tooltipNextButton }"> ${ nextText } </div>
                </div>
            </div>`;
        });

        Insider.dom(`.${ wrapper }`).append(innerHtml);
    };

    self.setEvents = () => {
        const { closeButton, tooltipBackButton, tooltipNextButton, tooltipCloseButton, startOnboard } = selectors;

        Insider.eventManager.once(`click.close:message:box:${ variationId }`, `${ closeButton }`, () => {
            /* OPT-132207 START */
            self.setStorages(closeOnboardStorageName, true, tooltipConfig.closeStorageExpireDay);

            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                Insider.__external.sendCustomGoal(builderId, 126, true);
            } else {
                Insider.logger.log('sendCustomGoal is not a function');
            }
            /* OPT-132207 END */
            setTimeout(() => self.reset(), 250);
        });

        /* OPT-132207 START */
        Insider.eventManager.once(`click.start:onboarding:${ variationId }`, `${ startOnboard }`, () => {
            self.startOnboarding();
        });
        /* OPT-132207 END */

        Insider.eventManager.once(`click.close:tooltip:${ variationId }`, `${ tooltipCloseButton }`, () => {
            self.setStorages(closeOnboardStorageName, true, tooltipConfig.closeStorageExpireDay); /* OPT-132207 */

            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                Insider.__external.sendCustomGoal(builderId, 126, true);
            } else {
                Insider.logger.log('sendCustomGoal is not a function');
            }

            self.showThankYouPage();
        });

        Insider.eventManager.once(`click.next:tooltip:${ variationId }`, `${ tooltipNextButton }`, () => {
            self.nextTooltip();
        });

        Insider.eventManager.once(`click.previous:tooltip:${ variationId }`, `${ tooltipBackButton }`, () => {
            self.previousTooltip();
        });
    };

    /* OPT-132207 START */
    self.setStorages = (storageName, storageValue, expireTime) => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: storageValue,
            expires: expireTime
        });
    };
    /* OPT-132207 END */

    self.startOnboarding = () => {
        const { container, tooltipCloseButtonWrapper, overlay } = selectors; /* OPT-133338 */

        self.removeClassFromElement(tooltipCloseButtonWrapper, classes.displayNone);
        self.removeClassFromElement(`.${ tooltipConfig.classes[0] }`, classes.displayNone);
        self.addClassToElement(container, classes.displayNone);
        self.addClassToElement(overlay, classes.displayNone); /* OPT-133338 */

        Insider.dom('body').css('overflow', 'hidden');

        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    };

    self.showThankYouPage = () => {
        const { thankYouPageWrapper, thankYouBanner, closeButtonWrapper, closeButton, wrapper, displayNone } = classes;
        const thankYouPageHtml =
        `<div class="${ thankYouPageWrapper }">
            <img class="${ thankYouBanner }" src="${ textConfig.thankYouPageImageUrl }"> </img>
        </div>
        <div class="${ closeButtonWrapper }">
            <span class="${ closeButton }"> X </span>
        </div>`;

        self.hideTooltips(); /* OPT-132207 */

        self.removeClassFromElement(selectors.overlay, displayNone); /* OPT-133338 */

        Insider.dom(`.${ wrapper }`).append(thankYouPageHtml);
    };

    self.nextTooltip = () => {
        const { displayNone, indexCheck } = classes;
        let visibleTooltipSelector = `.${ tooltipConfig.classes[tooltipIndexCounter] }`;

        if (tooltipIndexCounter === 0 ) {
            self.removeClassFromElement(`${ visibleTooltipSelector } ${ selectors.tooltipBackButton }`, indexCheck);
        }

        self.addClassToElement(visibleTooltipSelector, displayNone);

        tooltipIndexCounter++;
        visibleTooltipSelector = `.${ tooltipConfig.classes[tooltipIndexCounter] }`;

        self.removeClassFromElement(visibleTooltipSelector, displayNone);

        if (tooltipIndexCounter === 1) {
            Insider.dom('.l-meganav__search').append(Insider.dom(visibleTooltipSelector));
        } else if (tooltipIndexCounter === 4) {
            Insider.dom('.l-chatWing').append(Insider.dom(visibleTooltipSelector));
        } else if (tooltipIndexCounter === tooltipConfig.classes.length) {
            self.setStorages(completeOnboardStorageName, true, tooltipConfig.completeStorageExpireDay); /* OPT-132207 */
            self.addClassToElement(visibleTooltipSelector, displayNone);
            self.showThankYouPage();
        }
    };

    self.previousTooltip = () => {
        const { tooltipBackButton, tooltipNextButton } = selectors;
        const { displayNone, indexCheck } = classes;
        let visibleTooltipSelector = `.${ tooltipConfig.classes[tooltipIndexCounter] }`;

        if (tooltipIndexCounter === tooltipConfig.classes.length - 1) {
            self.removeClassFromElement(`${ visibleTooltipSelector } ${ tooltipNextButton }`, displayNone);
        }

        self.addClassToElement(visibleTooltipSelector, displayNone);

        tooltipIndexCounter--;
        visibleTooltipSelector = `.${ tooltipConfig.classes[tooltipIndexCounter] }`;

        self.removeClassFromElement(visibleTooltipSelector, displayNone);

        if (tooltipIndexCounter === 0) {
            self.addClassToElement(`${ visibleTooltipSelector } ${ tooltipBackButton }`, indexCheck);
        }
    };

    self.init();
})({});

false;
/* OPT-130750 END */