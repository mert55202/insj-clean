/* OPT-137015 START */
(function (self) {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 3524 : 3523;
    const iconBannerStorage = 'ins-icon-banner-side-menu-control-137015';
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const cookieName = `ins-side-menu-cookie-${ variationId }`;
    const cookieData = Insider.storage.cookie.get(cookieName) || false;
    /* OPT-147812 START */
    const sideMenuBuilderId = isMobile ? 3538 : 3537;
    const sideMenuVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(sideMenuBuilderId);
    const iconBuilderId = isMobile ? 3485 : 3484;
    const iconVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(iconBuilderId);
    const bannerBuilderId = isMobile ? 3536 : 3532;
    const bannerVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(bannerBuilderId);
    /* OPT-147812 END */
    const partnerName = Insider.partner.name; /* OPT-148150 */
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        overlay: `ins-popup-overlay-${ variationId }`,
        popupOverlay: `ins-popup-overlay-${ variationId }`,
        couponGameWrapper: `ins-coupon-game-wrapper-${ variationId }`,
        brandChoice: `ins-brand-choice-${ variationId }`,
        brand: `ins-brand-${ variationId }`,
        samsung: `ins-samsung-${ variationId }`,
        apple: `ins-apple-${ variationId }`,
        xiaomi: `ins-xiaomi-${ variationId }`,
        couponGameLead: `ins-coupon-game-lead-${ variationId }`,
        title: `ins-title-${ variationId }`,
        leadInputContainer: `ins-lead-input-container-${ variationId }`,
        titleText: `ins-title-text-${ variationId }`,
        leadInputText: `ins-lead-input-text-${ variationId }`,
        sendLeadButton: `ins-send-lead-button-${ variationId }`,
        buttonText: `ins-button-text-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        brandText: `ins-brand-text-${ variationId }`,
        brandInformation: `ins-brand-information-${ variationId }`,
        brandCoupon: `ins-brand-coupon-${ variationId }`,
        priceInformation: `ins-price-information-${ variationId }`,
        brandPrice: `ins-brand-price-${ variationId }`,
        couponCode: `ins-coupon-code-${ variationId }`,
        couponPage: `ins-coupon-page-${ variationId }`,
        briefInformation: `ins-brief-information-${ variationId }`,
        brandBrief: `ins-brand-brief-${ variationId }`,
        copyButton: `ins-copy-button-${ variationId }`,
        copyButtonText: `ins-copy-button-text-${ variationId }`,
        phone: `ins-phone-${ variationId }`,
        name: `ins-name-${ variationId }`,
        email: `ins-email-${ variationId }`,
        gdprCheckbox: `ins-gdpr-checkbox-${ variationId }`,
        /* OPT-147812 START */
        activeCopyButton: `ins-active-${ variationId }`,
        warning: `ins-warning-${ variationId }`,
        /* OPT-147812 END */
    };
    const selectors = Insider.fns.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        bannerSelector: `.ins-custom-wrapper-${ Insider.systemRules.call('isOnProductPage') ? bannerVariationId :
            iconVariationId }`, /* OPT-147812 */
    });
    const couponPageConfig = {
        brands: {
            apple: {
                text: 'Bạn mê Apple mời nhập hội Sành Điệu - Đã Pro này Pro hơn cùng Apple.',
                price: '1.000.000Đ',
                listId: 36313,
                name: 'Apple'
            },
            samsung: {
                text: 'Bạn yêu Samsung mời nhập hội linh hoạt cùng thế hệ trendy.',
                price: '500.000Đ',
                listId: 36311,
                name: 'Samsung'
            },
            xiaomi: {
                text: 'Bạn yêu Xiaomi thì nhập hội Phong cách sống Chất.',
                price: '300.000Đ',
                listId: 36314,
                name: 'Xiaomi'
            }
        },
        brandText: 'BRAND_TEXT tặng bạn voucher',
        couponText: 'Mã voucher: COUPON_CODE',
        informationText: 'FPT Shop đã gửi mã voucher đến số điện thoại đã đăng ký',
        buttonText: 'Sao chép mã',
    };
    /* OPT-148150 START */
    const leadPageConfig = {
        namePlaceholder: 'Nhập họ và tên',
        telPlaceholder: 'Nhập số điện thoại',
        emailPlaceholder: 'Nhập email',
        checkboxText: 'Tôi đồng ý nhận thông tin khuyến mãi qua Email và Số điện thoại'
    };
    /* OPT-148150 END */
    const images = {
        false: {
            background: 'https://image.useinsider.com/fptshop/defaultImageLibrary/Lead%20form%20Background-1695287485.png',
            couponPage: 'https://image.useinsider.com/fptshop/defaultImageLibrary/popup%20bg-1695287526.png',
            firstPage: 'https://image.useinsider.com/fptshop/defaultImageLibrary/pop-minigame-desk-1695287665.png'
        },
        true: {
            background: 'https://image.useinsider.com/fptshop/defaultImageLibrary/Background%20form-1695287828.png',
            couponPage: 'https://image.useinsider.com/fptshop/defaultImageLibrary/Popup%20Background-1695287871.png',
            firstPage: 'https://image.useinsider.com/fptshop/defaultImageLibrary/pop-minigame-mobile-1695287849.png'
        }
    }[isMobile];
    const brandStorageName = 'ins-brand-choice-137015';

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.setCss();
            self.buildHtml();
            self.setEvents();
        }

        return true;
    };

    self.reset = function () {
        Insider.dom([selectors.style, selectors.overlay, selectors.couponGameWrapper,
            selectors.couponPage, selectors.couponGameLead].join(',')).remove();
    };

    self.setCss = function () {
        const style =
        `${ selectors.popupOverlay } {` +
            'position: fixed;' +
            'top: 0;' +
            'bottom: 0;' +
            'left: 0;' +
            'width: 100vw;' +
            'height: 100vh;' +
            'right: 0;' +
            'background: var(--black-70, rgba(0, 0, 0, 0.70));' +
            'transition: opacity 500ms;' +
            'z-index: 990;' +
        `}${
            selectors.couponGameWrapper } {` +
            'position: fixed;' +
            'top: 50%;' +
            'left: 50%;' +
            'transform: translate(-50%, -50%);' +
            `background-image: url("${ images.firstPage }");` +
            'background-size: 100% 100%;' +
            `width: ${ isMobile ? '330px;' : '460px;'
            }height: ${ isMobile ? '497px;' : '500px;'
            }z-index: 999999;` +
        `}${
            selectors.brand } {` +
            'width: 110px;' +
            'height: 23px;' +
            'position: absolute;' +
            `left: ${ isMobile ? '139px;' : '218px;'
            }opacity: 0;` +
        `}${
            selectors.samsung } {` +
            `top: ${ isMobile ? '237px;' : '240px;'
            }}${
                selectors.apple } {` +
            `top: ${ isMobile ? '347px;' : '350px;'
            }}${
                selectors.xiaomi } {` +
            `top: ${ isMobile ? '457px;' : '460px;'
            }}${
                selectors.couponGameLead } {` +
            'position: fixed;' +
            'top: 50%;' +
            'left: 50%;' +
            'transform: translate(-50%, -50%);' +
            `background-image: url("${ images.background }");` +
            'background-size: 100% 100%;' +
            `width: ${ isMobile ? '300px;' : '336px;'
            }height: ${ isMobile ? '340px;' : '300px;'
            }z-index: 999;` +
            'display: flex;' +
            'flex-direction: column;' +
            'align-items: center;' +
            'justify-content: flex-start;' +
        `}${
            selectors.title } {` +
            'display: flex;' +
            'margin-top: 32px;' +
            'margin-bottom: 24px;' +
        `}${
            selectors.leadInputContainer } {` +
            'display: flex;' +
            'flex-direction: column;' +
            `gap: ${ isMobile ? '16px;' : '8px;'
            }}${
                selectors.titleText } {` +
            'color: var(--white-100, #FFF);' +
            'text-align: center;' +
            'font-family: Roboto;' +
            'font-size: 24px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: normal;' +
        `}${
            selectors.popupOverlay } input {` +
            'width: 252px !important;' +
            'height: 20px !important;' +
        `}${
            selectors.leadInputContainer } input {` +
            `width: ${ isMobile ? '240px;' : '276px;'
            }height: ${ isMobile ? '36px;' : '32px;'
            }padding: 12px 6px !important;` +
            'border-radius: 6px;' +
            'border: 0px;' +
            'border: 1px solid var(--gray-400, #CBD1D6);' +
            'background: var(--white-100, #FFF);' +
        `}${
            selectors.leadInputContainer } input::placeholder {` +
            'color: var(--gray-500, #939CA3);' +
            'font-family: Roboto;' +
            'font-size: 14px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: 20px;' +
        `}${
            selectors.sendLeadButton } {` +
            `width: ${ isMobile ? '190px;' : '163px;'
            }height: ${ isMobile ? '40px;' : '32px;'
            }border-radius: 1000px;` +
            'border: 1px solid #FFF;' +
            'background: #FFF;' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            `margin-top: ${ isMobile ? '16px;' : '12px;'
            }cursor: pointer;` +
        `}${
            selectors.buttonText } {` +
            'color: #D40801;' +
            'font-family: Roboto;' +
            'font-size: 16px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: 100%;' +
        `}${
            selectors.closeButton } {` +
            'position: absolute;' +
            'top: -24px;' +
            `right:${ isMobile ? '-10px;' : '-24px;'
            }border-radius: 100px;` +
            'width: 24px;' +
            'height: 24px;' +
            'border: 0px solid;' +
            'font-size: 20px;' +
            'color: gray;' +
			'padding: 0px !important;' +
        `}${
            selectors.brandText } {` +
            'width: 190px;' +
            'height: 45px;' +
            'margin-top: 24px;' +
            'display: flex;' +
            'text-align: center;' +
            `padding: ${ isMobile ? '0px;' : '0px 15px'
            }}${
                selectors.brandInformation } {` +
            'color: var(--gray-800, #32373D);' +
            'text-align: center;' +
            'font-family: Montserrat;' +
            'font-size: 12px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: normal;' +
        `}${
            selectors.brandCoupon } {` +
            'margin-top: 10px;' +
        `}${
            selectors.priceInformation } {` +
            'color: #E52C1D;' +
            'text-align: center;' +
            'font-family: Montserrat !important;' +
            'font-size: 30px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: normal;' +
        `}${
            selectors.brandPrice } {` +
            'width: 152px;' +
            'height: 37px;' +
            'margin-top: 20px;' +
            'text-align: center;' +
        `}${
            selectors.couponCode } {` +
            'margin-top: 10px;' +
            'display: flex;' +
            'justify-content: center;' +
        `}${
            selectors.couponPage } {` +
            'position: fixed;' +
            'top: 50%;' +
            'left: 50%;' +
            'transform: translate(-50%, -50%);' +
            `background-image: url("${ images.couponPage }");` +
            'background-size: 100% 100%;' +
            `width: ${ isMobile ? '200px;' : '250px;'
            }height: 300px;` +
            'z-index: 999;' +
            'display: flex;' +
            'flex-direction: column;' +
            'align-items: center;' +
            'justify-content: flex-start;' +
        `}${
            selectors.briefInformation } {` +
            'color: var(--gray-600, #6A737A);' +
            'text-align: center;' +
            'font-family: Montserrat;' +
            'font-size: 10px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: normal;' +
        `}${
            selectors.brandBrief } {` +
            'width: 154px;' +
            'height: 24px;' +
            'text-align: center;' +
            'display: flex;' +
            'margin-top: 20px;' +
        `}${
            selectors.copyButton } {` +
            'display: flex;' +
            'padding: 8px 12px;' +
            'justify-content: center;' +
            'align-items: center;' +
            'border-radius: 100px;' +
            'background: #E52C1D;' +
            'margin-top: 15px;' +
            'cursor: pointer;' +
        `}${
            selectors.copyButtonText } {` +
            'color: #FFF;' +
            'font-family: Roboto;' +
            'font-size: 16px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: 100%;' +
        `}${
            selectors.gdprCheckbox } {` +
            'display: flex;' +
            'align-items: center;' +
            `margin-top: ${ isMobile ? '10px;' : '7px;'
            }justify-content: flex-start;` +
            `width: ${ isMobile ? '240px;' : '273px;'
            }color : white;` +
        `}${
            selectors.gdprCheckbox } input[type="checkbox"] {` +
            'margin-right: 10px;' +
            'appearance: none;' +
            'width: 20px;' +
            'height: 20px;' +
            'border: 2px solid #333;' +
            'border-radius: 4px;' +
            'cursor: pointer;' +
        `}${
            selectors.gdprCheckbox } input[type="checkbox"]:checked {` +
            'background-color: #fff;' +
            'border-color: #333;' +
        `}${
            selectors.gdprCheckbox } label {` +
            'font-size: 14px;' +
            'cursor: pointer;' +
       `}${
           selectors.gdprCheckbox } {` +
            'position: relative;' +
            'display: inline-block;' +
        `}${
            selectors.gdprCheckbox } label:before {` +
            'content: "\\2713";' +
            'position: absolute;' +
            'left: 4%;' +
            `top:${ isMobile ? '18%;' : '30%;'
            }transform: translate(-50%, -50%);` +
            'font-size: 16px;' +
            'display: none;' +
            'color: white;' +
        `}${
            selectors.gdprCheckbox } input[type="checkbox"]:checked + label::before {` +
            'display: block;' +
        `}${
        /* OPT-147812 START */
            selectors.warning } {` +
            'border: 6px solid black !important;' +
        `}${
            selectors.activeCopyButton } {` +
            'background: #7e0b01' +
        '}' +
        /* OPT-147812 END */
        '#option1 {' +
            'background: black;' +
        `}${
            isMobile ? `@media (orientation: landscape) {${
                selectors.couponGameWrapper } {` +
                'width: 220px;' +
                'height: 310px;' +
        '}' : '' }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        const { goal, brand, samsung, apple, xiaomi } = classes; /* OPT-148150 */

        const html =
        `<div class="${ classes.popupOverlay }"></div>` +
        `<div class="${ classes.couponGameWrapper }">` +
            `<div class="${ classes.brandChoice }">` +
                /* OPT-148150 START */
                `<button class="${ brand } ${ samsung } ${ goal }"></button>
                <button class="${ brand } ${ apple } ${ goal }"></button>
                <button class="${ brand } ${ xiaomi } ${ goal }"></button>` +
            /* OPT-148150 END */
            '</div>' +
            `<button class="${ classes.closeButton }">X</button>` +
        '</div>';

        Insider.dom('body').append(html);
    };

    self.setEvents = function () {
        const { warning, activeCopyButton } = classes; /* OPT-147812 */
        const { phone, name, copyButton, sendLeadButton, bannerSelector } = selectors;
        const vietnamesePhoneRegex = /^(0[1-9][0-9]{8,9}|[0-9]{10,11})$/;

        Insider.eventManager.once(`click.brand:${ variationId }`, selectors.brand, function (event) {
            let brand = '';
            const $originalTarget = Insider.dom(event._originalTarget);

            if ($originalTarget.hasClass(classes.samsung)) {
                brand = 'samsung';
            } else if ($originalTarget.hasClass(classes.apple)) {
                brand = 'apple';
            } else {
                brand = 'xiaomi';
            }

            Insider.storage.localStorage.set({
                name: brandStorageName,
                value: brand,
                expires: 14
            });

            Insider.dom(selectors.couponGameWrapper).css('z-index', '989');
            Insider.dom(`${ selectors.couponGameWrapper } ${ selectors.closeButton }`).remove();

            self.setLeadPage();
        });

        Insider.eventManager.once(`click.close:button:${ variationId }`, selectors.closeButton, function () {
            self.reset();

            /* OPT-147812 START */
            if (Insider.storage.localStorage.get(iconBannerStorage) || cookieData) {
                Insider.dom(bannerSelector).hide();

                Insider.campaign.info.show(sideMenuVariationId);
            }
            /* OPT-147812 END */

            /* OPT-148150 START */
            setTimeout(() => {
                if (!(Insider.storage.localStorage.get(`sp-camp-${ variationId }`)?.closed)) {
                    Insider.campaign.info.storeCloseLog(variationId);
                }
            }, 500);
            /* OPT-148150 END */
        });

        Insider.eventManager.once(`click.send:lead:button:${ variationId }`, sendLeadButton, () => {
            /* OPT-147812 START */
            const $nameInput = Insider.dom(name);
            const $phoneInput = Insider.dom(phone);
            const isPhoneValid = vietnamesePhoneRegex.test($phoneInput.val());
            /* OPT-147812 END */

            if ($nameInput.val() !== '' && isPhoneValid) {
                self.getCouponData(); /* OPT-148150 */

                Insider.storage.localStorage.set({
                    name: iconBannerStorage,
                    value: true,
                    expires: 365
                });

                Insider.storage.cookie.set({
                    name: cookieName,
                    value: true,
                    domain: Insider.partner.site.host,
                    path: '/',
                    expires: 365
                });
            } else if ($nameInput.val() === '') {
                $nameInput.addClass(warning); /* OPT-147812 */
            } else if ($nameInput.val() !== '' && !isPhoneValid) {
                /* OPT-147812 START */
                $nameInput.removeClass(warning);
                $phoneInput.addClass(warning);
                /* OPT-147812 END */
            }
        });

        Insider.eventManager.once(`click.copy:coupon:${ variationId }`, selectors.copyButton, function () {
            const textElement = document.createElement('textarea');

            textElement.value = Insider.__external.couponCode137015;

            document.body.appendChild(textElement);

            textElement.select();

            document.execCommand('copy');

            document.body.removeChild(textElement);

            Insider.dom(copyButton).addClass(activeCopyButton); /* OPT-147812 */
        });
    };

    self.setLeadPage = function () {
        /* OPT-148150 START */
        const { couponGameWrapper, gdprCheckbox: gdprCheckboxSelector } = selectors;
        const { couponGameLead, title, titleText, leadInputContainer, name, phone, email, gdprCheckbox, sendLeadButton,
            buttonText, closeButton, goal } = classes;
        const { checkboxText, emailPlaceholder, namePlaceholder, telPlaceholder } = leadPageConfig;
        /* OPT-148150 END */

        const leadPageInformation = {
            title: 'Nhập thông tin',
            buttonText: 'Nhận voucher ngay',
        };
        /* OPT-148150 START */
        const html =
        `<div class="${ couponGameLead }">
            <div class="${ title } ${ goal }">
                <span class="${ titleText } ${ goal }">${ leadPageInformation.title }</span>
            </div>
            <div class="${ leadInputContainer } ${ goal }">
                <input type="text" class="${ name }" placeholder="${ namePlaceholder }"> 
                <input type="tel" class="${ phone }" placeholder="${ telPlaceholder }"> 
                <input type="email" class="${ email }" placeholder="${ emailPlaceholder }"> 
            </div>
            <div class="${ gdprCheckbox } ${ goal }"> 
                <input type="checkbox" id="option1" name="option1" value="Option 1">
                <label for="option1">${ checkboxText }</label>
            </div>
            <div class="${ sendLeadButton } ${ goal }"> 
                <span class="${ buttonText }">${ leadPageInformation.buttonText }</span>
            </div>
            <button class="${ closeButton }">X</button>
        </div>`;
        /* OPT-148150 END */

        Insider.dom(couponGameWrapper).after(html);

        Insider.dom(`${ gdprCheckboxSelector } input`).click(); /* OPT-148150 */
    };

    self.setCouponPage = function (couponCode) {
        const couponInformation = couponPageConfig.brands[Insider.storage.localStorage.get(brandStorageName)];
        const { copyButton, goal } = classes; /* OPT-148150 */

        const html =
        `<div class="${ classes.couponPage }">` +
            `<div class="${ classes.brandText }">` +
                `<span class="${ classes.brandInformation }">${ couponInformation.text }</span>` +
            '</div>' +
            `<div class="${ classes.brandCoupon }">` +
                `<span class="${ classes.brandInformation }">${ couponPageConfig.brandText.replace('BRAND_TEXT', couponInformation.name) }</span>` +
            '</div>' +
            `<div class="${ classes.brandPrice }">` +
                `<span class="${ classes.priceInformation }">${ couponInformation.price }</span>` +
            '</div>' +
            `<div class="${ classes.couponCode }">` +
                `<span class="${ classes.brandInformation }">${
                    couponPageConfig.couponText.replace('COUPON_CODE', couponCode) }</span>` +
            '</div>' +
            `<div class="${ classes.brandBrief }">` +
                `<span class="${ classes.briefInformation }">${ couponPageConfig.informationText }</span>` +
            '</div>' +
            `<div class="${ copyButton } ${ goal }">` + /* OPT-148150 */
                `<span class="${ classes.copyButtonText }">Sao chép mã</span>` +
            '</div>' +
            `<button class="${ classes.closeButton }">X</button>` +
        '</div>';

        Insider.dom(selectors.couponGameWrapper).after(html);
    };

    self.getCouponData = () => { /* OPT-148150 */
        const infoEtValue =
                JSON.parse(Insider.fns.decode(Insider.storage.localStorage.get('ins-z'))).filter(function (element) {
                    return element.c === 7121;
                })[0];

        const infoBodyPayload = Insider.fns.stringify({
            partner: partnerName,
            user_id: Insider.getUserId(),
            campaign_id: 7121,
            et: infoEtValue.et,
            list_id: couponPageConfig.brands[Insider.storage.localStorage.get(brandStorageName)].listId
        });

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v2/coupon/info',
            headers: {
                'Content-Type': 'application/json',
                'partner': partnerName,
                'x-ins-auth-key': infoEtValue.t,
            },
            parse: true,
            data: infoBodyPayload,
            success(responseData) {
                Insider.__external.couponCode137015 = responseData.value;

                Insider.storage.localStorage.set({
                    name: 'ins-brand-coupon-code-137015',
                    value: Insider.__external.couponCode137015,
                    expires: 365
                });

                /* ZEN-137868 START */
                Insider.storage.localStorage.set({
                    name: 'ins-brand-coupon-value-137015',
                    value: couponPageConfig.brands[Insider.storage.localStorage.get(brandStorageName)].price,
                    expires: 365
                });
                /* ZEN-137868 END */

                self.sendData(); /* OPT-148150 */
            },
            error(xhr) {
                Insider.logger.log(xhr.response);

                self.sendData(); /* OPT-148150 */
            },
        });
    };

    self.sendData = () => {
        const phoneNumberFormatted = Insider.dom(selectors.phone).val()[0] === '0' ?
            Insider.dom(selectors.phone).val().slice(1, 20).trim()
            : Insider.dom(selectors.phone).val(); /* ZEN-131479 */
        const leadData = {
            is_frameless: true,
            form_data: [
                {
                    type: 'text',
                    id: '1695312535021',
                    text: '',
                    options: [
                        {
                            id: '1695312535021',
                            text: Insider.dom(selectors.name).val(),
                            type: 'text',
                            inputType: 'text'
                        }
                    ],
                    questionId: '1695312535021',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '1545222171109',
                    text: '',
                    options: [
                        {
                            id: '1545222171109',
                            text: Insider.dom(selectors.email).val(),
                            type: 'text',
                            inputType: 'email'
                        }
                    ],
                    questionId: '1545222171109',
                    required_question: 'true'
                },
                {
                    type: 'text',
                    id: '1684498789805',
                    text: '',
                    options: [
                        {
                            id: '1684498789805',
                            text: `+84${ phoneNumberFormatted }`,
                            type: 'text',
                            inputType: 'tel'
                        }
                    ],
                    questionId: '1684498789805',
                    required_question: 'true'
                },
                /* OPT-148150 START */
                {
                    type: 'text',
                    id: '1705407275587',
                    text: '',
                    options: [
                        {
                            id: '1705407275587',
                            text: Insider.__external.couponCode137015 ?? '',
                            type: 'text',
                            inputType: 'text'
                        }
                    ],
                    questionId: '1705407275587',
                    required_question: 'true'
                },
                /* OPT-148150 END */
                {
                    type: 'text',
                    id: '1555415354531',
                    text: '',
                    options: [
                        {
                            id: '1555415354531',
                            text: 'By submitting this form, you are giving consent for your e-mail to be used and disclosed.',
                            type: 'checkbox',
                            inputType: 'email-opt-in'
                        }
                    ],
                    questionId: '1555415354531',
                    required_question: 'true'
                }
            ],
            uid: Insider.getUserId(),
            campaign_id: 7121,
            source: window.location.href,
            coupon_action: {
                type: 'none',
                email: '',
                coupon_code: ''
            }
        };

        /* OPT-148150 START */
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
                    campaignId: 7121,
                    formData: leadData.form_data,
                });

                Insider.dom(selectors.couponGameLead).remove();

                self.setCouponPage(Insider.__external.couponCode137015 ?? '');
            },
            error(xhr) {
                Insider.logger.log(xhr.response);
            },
        });
        /* OPT-148150 END */
    };

    return self.init();
})({});
/* OPT-137015 END */