/* OPT-130750 START */
((self) => {
    'use strict';

    const lang = Insider.systemRules.call('getLang');
    const builderId = lang === 'en_US' ? 414 : 413; /* OPT-134028 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    /* OPT-132207 START */
    const closeOnboardStorageName = `ins-is-user-closed-onboarding-${ variationId }`;
    const completeOnboardStorageName = `ins-is-user-completed-onboarding-${ variationId }`;
    const isUserClosedOnboard = Insider.storage.localStorage.get(closeOnboardStorageName) || false;
    const isUserCompletedOnboard = Insider.storage.localStorage.get(completeOnboardStorageName) || false;
    /* OPT-132207 END */
    let tooltipIndexCounter = 0;
    let isUserClosedTooltips = false; /* OPT-134028 */

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        chatWingFocus: `ins-custom-chat-wing-focus-${ variationId }`,
        displayNone: `ins-custom-display-none-${ variationId }`,
        welcomePageWrapper: `ins-custom-welcome-page-wrapper-${ variationId }`,
        welcomeBanner: `ins-custom-welcome-banner-${ variationId }`,
        startOnboardButton: `ins-custom-start-onboard-button-${ variationId }`,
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
        thankYouCloseButton: `ins-custom-thank-you-close-button-${ variationId }`,
        thankYouButton: `ins-custom-thank-you-button-${ variationId }`,
        /* OPT-132207 START */
        indexCheck: `ins-custom-index-check-${ variationId }`,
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
            `custom-tooltip-5-${ variationId }`,
        ],
    };

    const textConfig = {
        vi_VN: {
            /* OPT-134028 START */
            thankYouText: 'Hoàn tất hướng dẫn.<br>Hi vọng bạn tìm thấy linh kiện phù hợp cho nhà máy sản xuất!',
            startOnboardButtonText: 'Hướng dẫn sử dụng trang chi tiết sản phẩm',
            tooltipTitleTexts: [
                'Xác Định Mã Hàng – Cách 1',
                'Xác Định Mã Hàng – Cách 2',
                'Thông Tin Chi Tiết ',
                'Kiểm Tra Giá, Thời Gian Giao Hàng',
                'Tiện Ích Nhanh (Yêu Cầu Đăng Nhập',
                'Đặt Hàng/ Thêm Vào Giỏ'
            ],
            tooltipLanguageTexts: [
                'Lựa chọn thông số kỹ thuật và kích thước mong muốn để tạo mã hàng',
                'Chọn 1 trong các lựa chọn được liệt kê nếu bạn đã biết mã hàng cần tìm.',
                'Bản vẽ, Thông số kỹ thuật, Xem trước 3D và Bảng mã hàng',
                'Sau khi xác định mã hàng, giá và thời gian giao hàng có thể được kiểm tra tại đây.',
                '- Tải bản vẽ 2D/3D miễn phí<br>- Thêm vào thư mục riêng<br>- Tìm sản phẩm tương tự<br>- Tải chi tiết sản phẩm',
                'Sau khi xác định mã hàng, bạn có thể Đặt Hàng hoặc Thêm Vào Giỏ nhanh tại đây.'
            ],
            welcomePageImageUrl: 'https://image.useinsider.com/misumivn/defaultImageLibrary/GIF%20ProductPage%20OB%20Tour-1693228694.gif',
            thankYouPageImageUrl: 'https://image.useinsider.com/misumivn/defaultImageLibrary/GIF%20ProductPage%20OB%20Tour-1693228694.gif',
            nextText: 'Xem tiếp',
            backText: 'Quay lại'
        },
        en_US: {
            thankYouText: 'It’s done.<br>Let’s get products for your manufacturer’s need!',
            startOnboardButtonText: 'MISUMI Product Page Tour-guide.<br>Click to activate',
            tooltipTitleTexts: [
                'Specify Part Number – Option 1',
                'Specify Part Number – Option 2',
                'Details',
                'Check Price and Delivery Date',
                'Quick Access Toolbar (Require sign-in)',
                'Order Now/ Add to Cart',
            ],
            tooltipLanguageTexts: [
                'Select desired specifications and dimensions to generate part number',
                'Choose one of the options listed if you already have your desired part number item.',
                'Drawings, Specifications, 3D Previews and Part Numbers Table',
                'After determining the part number, you can check price and delivery time here.',
                '- Download 2D/3D drawings for free<br>- Add to private folder<br>- Find similar products<br>- Download product details',
                'After determining Part number, you can place an Order or Add to Cart quickly here.',
            ],
            welcomePageImageUrl: 'https://image.useinsider.com/misumivn/defaultImageLibrary/GIF%20ProductPage%20OB%20Tour-1693228694.gif',
            thankYouPageImageUrl: 'https://image.useinsider.com/misumivn/defaultImageLibrary/GIF%20ProductPage%20OB%20Tour-1693228694.gif',
            nextText: 'OK',
            backText: 'Back'
            /* OPT-134028 END */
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

        tooltipIndexCounter = 0;

        Insider.dom(`${ style }, ${ wrapper }, ${ overlay }`).remove(); /* OPT-133338 */
        Insider.dom('body').css('overflow', 'auto');

        self.hideTooltips();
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
        const { container, wrapper, displayNone, thankYouBanner, welcomeBanner, startOnboardButton, closeButtonWrapper,
            closeButton, indexCheck, tooltip, tooltipHeaderContainer, tooltipTextsWrapper, tooltipTitle, tooltipText,
            chatWingFocus, tooltipButtonsWrapper, tooltipBackButton, tooltipNextButton, overlay, thankYouCloseButton,
            tooltipCloseButtonWrapper, tooltipCloseButton, pulseIcon, pulseCircle1, pulseCircle2, pulseCircle3,
            pulseCircle4, thankYouButton } = selectors; /* OPT-133338 */
        const { titleFontSize, fontFamily, textFontSize, titleColor, tooltipBoxOutlineColor } = tooltipConfig;
        const customStyle =
        `${ chatWingFocus } {
            position: fixed !important;
            top: 600px !important;
            right: 40px !important;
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
            z-index: 10000;
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotateX(15deg);
            /* OPT-132207 START */
            width: 15%;
            height: 25%;
            box-shadow: 0px 0px 15px #ffffff;
            border-radius: 100%;
			background: #d9d9d9;
            /* OPT-132207 END */
        }
        ${ thankYouButton } {
            /* OPT-134028 START */
            width: ${ lang === 'en_US' ? '430px' : '540px' } !important;
            height: ${ lang === 'en_US' ? '120px' : '120px' };
            /* OPT-134028 END */
            z-index: 100000;
            position: fixed;
            top: 75%;
            left: 50%;
            transform: translate(-50%, -50%);
            background-color: rgb(255 205 0) !important; /*Giang changed from rgb(27 88 167)*/
            color: rgb(0, 0, 0) !important; /*Giang changed from rgb(255, 255, 255)*/
            font-family: Arial, Helvetica, san-serif !important;
            font-size: 26px !important;
            text-align: center !important;
            border-radius: 30px !important;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: default;
        }
        ${ startOnboardButton } {
            /* OPT-132207 START */
            width: ${ lang === 'en_US' ? '510px' : '675px' } !important; /*Giang added*/
            height: ${ lang === 'en_US' ? '95px' : '55px' }; /* OPT-134028 */
            text-transform: uppercase;
            box-shadow: 0px 0px 15px #333333;
            top: 70%;
            /* OPT-132207 END */
            z-index: 100000;
            position: fixed;
            left: 50%;
            transform: translate(-50%, -50%);
            background-color: rgb(255 205 0) !important; /*Giang changed from rgb(27 88 167)*/
            color: rgb(0, 0, 0) !important; /*Giang changed from rgb(255, 255, 255)*/
            font-family: Arial, Helvetica, san-serif !important;
            font-size: 26px !important;
            text-align: center !important;
            border-radius: 30px !important;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
        }
        ${ closeButtonWrapper } {
            z-index: 9999999999999;
            /* OPT-132207 START */
            position: fixed;
            top: 34%;
            right: 34%;
            /* OPT-132207 END */
        }
        ${ thankYouCloseButton } {
            z-index: 9999999999999;
            position: fixed;
            top: 34%;
            right: 35%;
        }
        ${ closeButton } {
            /* OPT-132207 START */
            display: flex;
            justify-content: center;
            align-items: center;
            color: rgb(0, 0, 0) !important;
            font-weight: bold;
            text-align: center;
            cursor: pointer;
            font-size: 24px;
            /* OPT-132207 END */
        }
        ${ tooltip } {
            width: 288px !important;
            height: 98px !important;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            z-index: 99999;
            background-color: #f7f7f7;
            position: fixed;
            box-shadow: 0 4px 12px #2c354626;
            /* QH-134730 START */
            border-radius: 18px;
            border: 1px solid ${ tooltipBoxOutlineColor };
            /* QH-134730 END */
            padding: 15px;
        }
        /* OPT-134028 START */
        .${ tooltipConfig.classes[0] } {
            height: ${ lang === 'en_US' ? '105px' : '115px' } !important;
            width: ${ lang === 'en_US' ? '225px' : '245px' } !important;
            top: 115px;
            left: 13%;
        }
        .${ tooltipConfig.classes[1] } {
            width: ${ lang === 'en_US' ? '220px' : '215px' } !important;
            height: ${ lang === 'en_US' ? '125px' : '125px' } !important;
            position: absolute !important;
            margin: 75px 0 0 365px;
        }
        .${ tooltipConfig.classes[2] } {
            width: ${ lang === 'en_US' ? '210px' : '195px' } !important;
            height: ${ lang === 'en_US' ? '105px' : '110px' } !important;
            position: absolute !important;
            margin: -190px 65px 0;
        }
        .${ tooltipConfig.classes[3] } {
            /* OPT-132207 START */
            width: ${ lang === 'en_US' ? '235px' : '240px' } !important; /*Giang changed*/
            height: ${ lang === 'en_US' ? '105px' : '125px' } !important;
            margin-left: 105px;
            top: 35%;
            position: absolute !important;
        }
        .${ tooltipConfig.classes[4] } {
            margin-left: -320px;
            top: 25.5%;
            width: 275px !important;
            position: absolute;
            height: 145px !important;
        }
        .${ tooltipConfig.classes[5] } {
            position: absolute;
            margin: 15px 0 0 10px;
            top: 102.5%;
            width: 250px !important;
            height: 105px !important;
        }
        .${ tooltipConfig.classes[0] } ${ pulseIcon } {
            left: 0% !important;
        }
        .${ tooltipConfig.classes[1] } ${ pulseIcon } {
            left: -8% !important;
            top: 36% !important;
        }
        .${ tooltipConfig.classes[2] } ${ pulseIcon } {
            left: 45% !important;
            top: 115% !important;
        }
        .${ tooltipConfig.classes[3] } ${ pulseIcon } {
            left: -7% !important;
            top: 7% !important;
        }
        .${ tooltipConfig.classes[4] } ${ pulseIcon } {
            left: 100% !important;
            top: 5% !important;
        }
        .${ tooltipConfig.classes[5] } ${ pulseIcon } {
            left: 43% !important;
            top: 2% !important;
        }
        /* OPT-134028 END */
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
            /* OPT-133338 START */
            z-index: 10000;
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotateX(15deg);
            width: 15%;
            height: 25%;
            box-shadow: 0px 0px 15px #ffffff;
            border-radius: 100%;
			background: #d9d9d9;
            /* OPT-133338 END */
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
        ${ pulseIcon } {
            transform: scale(calc(15/14));
            --pulse-color: #0A2ECC;
            border: none !important;
            top: 5%;
            left: 90%;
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
        const { container, wrapper, goal, welcomePageWrapper, welcomeBanner, startOnboardButton, closeButtonWrapper,
            closeButton, tooltipCloseButtonWrapper, tooltipCloseButton, displayNone, overlay } = classes;
        const { welcomePageImageUrl, startOnboardButtonText } = textConfig;
        const outerHTML =
        `<div class="${ wrapper }">
            <div class="${ container }">
                <div class="${ welcomePageWrapper }">
                    <img class="${ welcomeBanner }  ${ goal }" src="${ welcomePageImageUrl }"> </img>
                    <div class="${ startOnboardButton }  ${ goal }" translate="no"> ${ startOnboardButtonText }</div>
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
        const { wrapper, displayNone, tooltipHeaderContainer, tooltipTextsWrapper, tooltipTitle, tooltipText,
            indexCheck, tooltip, tooltipButtonsWrapper, tooltipBackButton, tooltipNextButton, pulseIcon,
            pulseCircle1, pulseCircle2, pulseCircle3, pulseCircle4 } = classes; /* OPT-132207 */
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
                    <div class="${ tooltipTextsWrapper } translate="no"">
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
        const { closeButton, startOnboardButton, tooltipBackButton, tooltipNextButton, tooltipCloseButton } = selectors;

        Insider.eventManager.once(`click.close:message:box:${ variationId }`, `${ closeButton }`, () => {
            /* OPT-132207 START */
            self.setStorages(closeOnboardStorageName, true, tooltipConfig.closeStorageExpireDay);

            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                /* OPT-134028 START */
                if (!isUserClosedTooltips) {
                    Insider.__external.sendCustomGoal(builderId, 127, true);
                }
                /* OPT-134028 END */
            } else {
                Insider.logger.log('sendCustomGoal is not a function');
            }
            /* OPT-132207 END */
            setTimeout(() => self.reset(), 250);
        });

        /* OPT-132207 START */
        Insider.eventManager.once(`click.start:onboarding:${ variationId }`, `${ startOnboardButton }`, () => {
            self.startOnboarding();
        });
        /* OPT-132207 END */

        Insider.eventManager.once(`click.close:tooltip:${ variationId }`, `${ tooltipCloseButton }`, () => {
            self.setStorages(closeOnboardStorageName, true, tooltipConfig.closeStorageExpireDay); /* OPT-132207 */

            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                Insider.__external.sendCustomGoal(builderId, 126, true);
                isUserClosedTooltips = true; /* OPT-134028 */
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

        /* OPT-134028 START */
        document.body.scrollTop = 370;
        document.documentElement.scrollTop = 370;
        /* OPT-134028 END */
    };

    self.showThankYouPage = () => {
        const { thankYouPageWrapper, thankYouBanner, thankYouCloseButton, closeButton, wrapper, displayNone,
            thankYouButton } = classes;
        const { thankYouPageImageUrl, thankYouText } = textConfig;

        const thankYouPageHtml =
        `<div class="${ thankYouPageWrapper }">
            <img class="${ thankYouBanner }" src="${ thankYouPageImageUrl }"> </img>
            <div class="${ thankYouButton }" translate="no"> ${ thankYouText }</div>
        </div>
        <div class="${ thankYouCloseButton }">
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

        /* OPT-134028 START */
        if (tooltipIndexCounter === 1) {
            Insider.dom('.partnumber-dropdown:visible').append(Insider.dom(visibleTooltipSelector));
        } else if (tooltipIndexCounter === 2 ) {
            Insider.dom('#Tab_container ul').append(Insider.dom(visibleTooltipSelector));
        } else if (tooltipIndexCounter === 3 ) {
            Insider.dom('#product-main-detail:visible').append(Insider.dom(visibleTooltipSelector));
        } else if (tooltipIndexCounter === 4 ) {
            Insider.dom('.l-product__aside:visible').append(Insider.dom(visibleTooltipSelector));
        } else if (tooltipIndexCounter === 5 ) {
            Insider.dom('.l-product-add-cart:visible').append(Insider.dom(visibleTooltipSelector));
        } /* OPT-134028 END */ else if (tooltipIndexCounter === tooltipConfig.classes.length) {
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