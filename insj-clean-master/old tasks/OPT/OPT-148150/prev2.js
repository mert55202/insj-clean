/* OPT-137015 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 3524 : 3523;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var classes = {
        style: 'ins-custom-style-' + variationId,
        goal: 'sp-custom-' + variationId + '-1',
        overlay: 'ins-popup-overlay-' + variationId,
        popupOverlay: 'ins-popup-overlay-' + variationId,
        couponGameWrapper: 'ins-coupon-game-wrapper-' + variationId,
        brandChoice: 'ins-brand-choice-' + variationId,
        brand: 'ins-brand-' + variationId,
        samsung: 'ins-samsung-' + variationId,
        apple: 'ins-apple-' + variationId,
        xiaomi: 'ins-xiaomi-' + variationId,
        couponGameLead: 'ins-coupon-game-lead-' + variationId,
        title: 'ins-title-' + variationId,
        leadInputContainer: 'ins-lead-input-container-' + variationId,
        titleText: 'ins-title-text-' + variationId,
        leadInputText: 'ins-lead-input-text-' + variationId,
        sendLeadButton: 'ins-send-lead-button-' + variationId,
        buttonText: 'ins-button-35-' + variationId,
        closeButton: 'ins-close-button-' + variationId,
        brandText: 'ins-brand-text-' + variationId,
        brandInformation: 'ins-brand-information-' + variationId,
        brandCoupon: 'ins-brand-coupon-' + variationId,
        priceInformation: 'ins-price-information-' + variationId,
        brandPrice: 'ins-brand-price-' + variationId,
        couponCode: 'ins-coupon-code-' + variationId,
        couponPage: 'ins-coupon-page-' + variationId,
        briefInformation: 'ins-brief-information-' + variationId,
        brandBrief: 'ins-brand-brief-' + variationId,
        copyButton: 'ins-copy-button-' + variationId,
        copyButtonText: 'ins-copy-button-text-' + variationId,
        phone: 'ins-phone-' + variationId,
        name: 'ins-name-' + variationId,
        email: 'ins-email-' + variationId,
        gdprCheckbox: 'ins-gdpr-checkbox-' + variationId
    };
    var selectors = Insider.fns.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});
    var couponPageConfig = {
        brands: {
            apple: {
                text: 'Bạn mê Apple mời nhập hội Sành Điệu - Đã Pro này Pro hơn cùng Apple.',
                price: '1.000.000Đ',
                listId: 30307,
                name: 'Apple'
            },
            samsung: {
                text: 'Bạn yêu Samsung mời nhập hội linh hoạt cùng thế hệ trendy.',
                price: '500.000Đ',
                listId: 30307,
                name: 'Samsung'
            },
            xiaomi: {
                text: 'Bạn yêu Xiaomi thì nhập hội Phong cách sống Chất.',
                price: '300.000Đ',
                listId: 30307,
                name: 'Xiaomi'
            }
        },
        brandText: 'BRAND_TEXT tặng bạn voucher',
        couponText: 'Mã voucher: COUPON_CODE',
        informationText: 'FPT Shop đã gửi mã voucher đến số điện thoại đã đăng ký',
        buttonText: 'Sao chép mã'
    };
    var images = {
        false: {
            background: 'https://image.useinsider.com/fptshop/defaultImageLibrary/Lead%20form%20Background-1695287485.png',
            couponPage: 'https://image.useinsider.com/fptshop/defaultImageLibrary/popup%20bg-1695287526.png',
            firstPage: 'https://image.useinsider.com/fptshop/defaultImageLibrary/pop-minigame-desk%20%282%29-1698983578.png'
        },
        true: {
            background: 'https://image.useinsider.com/fptshop/defaultImageLibrary/Background%20form-1695287828.png',
            couponPage: 'https://image.useinsider.com/fptshop/defaultImageLibrary/Popup%20Background-1695287871.png',
            firstPage: 'https://image.useinsider.com/fptshop/defaultImageLibrary/pop-minigame-mobile-1695287849.png'
        }
    }[isMobile];
    var brandStorageName = 'ins-brand-choice-137015';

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
        var style =
        selectors.popupOverlay + ' {' +
            'position: fixed;' +
            'top: 0;' +
            'bottom: 0;' +
            'left: 0;' +
            'right: 0;' +
            'background: var(--black-70, rgba(0, 0, 0, 0.70));' +
            'transition: opacity 500ms;' +
            'z-index: 990;' +
        '}' +
        selectors.couponGameWrapper + ' {' +
            'position: fixed;' +
            'top: 50%;' +
            'left: 50%;' +
            'transform: translate(-50%, -50%);' +
            'background-image: url("' + images.firstPage + '");' +
            'background-size: 100% 100%;' +
            'width: ' + (isMobile ? '330px;' : '460px;') +
            'height: ' + (isMobile ? '497px;' : '500px;') +
            'z-index: 999;' +
        '}' +
        selectors.brand + ' {' +
            'width: 110px;' +
            'height: 23px;' +
            'position: absolute;' +
            'left: ' + (isMobile ? '139px;' : '218px;') +
            'opacity: 0;' +
        '}' +
        selectors.samsung + ' {' +
            'top: ' + (isMobile ? '237px;' : '240px;') +
        '}' +
        selectors.apple + ' {' +
            'top: ' + (isMobile ? '347px;' : '350px;') +
        '}' +
        selectors.xiaomi + ' {' +
            'top: ' + (isMobile ? '457px;' : '460px;') +
        '}' +
        selectors.couponGameLead + ' {' +
            'position: fixed;' +
            'top: 50%;' +
            'left: 50%;' +
            'transform: translate(-50%, -50%);' +
            'background-image: url("' + images.background + '");' +
            'background-size: 100% 100%;' +
            'width: ' + (isMobile ? '330px;' : '336px;') +
            'height: ' + (isMobile ? '350px;' : '284px;') +
            'z-index: 999;' +
            'display: flex;' +
            'flex-direction: column;' +
            'align-items: center;' +
            'justify-content: flex-start;' +
        '}' +
        selectors.title + ' {' +
            'display: flex;' +
            'margin-top: 32px;' +
            'margin-bottom: 24px;' +
        '}' +
        selectors.leadInputContainer + ' {' +
            'display: flex;' +
            'flex-direction: column;' +
            'gap: ' + (isMobile ? '16px;' : '8px;') +
        '}' +
        selectors.titleText + ' {' +
            'color: var(--white-100, #FFF);' +
            'text-align: center;' +
            'font-family: Roboto;' +
            'font-size: 24px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: normal;' +
        '}' +
        selectors.popupOverlay + ' input {' +
            'width: 252px !important;' +
            'height: 20px !important;' +
        '}' +
        selectors.leadInputContainer + ' input {' +
            'width: ' + (isMobile ? '240px;' : '276px;') +
            'height: ' + (isMobile ? '36px;' : '32px;') +
            'padding: 12px 6px !important;' +
            'border-radius: 6px;' +
            'border: 0px !important;' +
            'border: 1px solid var(--gray-400, #CBD1D6);' +
            'background: var(--white-100, #FFF);' +
        '}' +
        selectors.leadInputContainer + ' input::placeholder {' +
            'color: var(--gray-500, #939CA3);' +
            'font-family: Roboto;' +
            'font-size: 14px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: 20px;' +
        '}' +
        selectors.sendLeadButton + ' {' +
            'width: ' + (isMobile ? '221px;' : '163px;') +
            'height: ' + (isMobile ? '48px;' : '32px;') +
            'border-radius: 1000px;' +
            'border: 1px solid #FFF;' +
            'background: #FFF;' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
            'margin-top: ' + (isMobile ? '16px;' : '12px;') +
            'cursor: pointer;' +
        '}' +
        selectors.buttonText + ' {' +
            'color: #D40801;' +
            'font-family: Roboto;' +
            'font-size: 16px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: 100%;' +
        '}' +
        selectors.closeButton + ' {' +
            'position: absolute;' +
            'top: -24px;' +
            'right: -24px;' +
            'border-radius: 100px;' +
            'width: 24px;' +
            'height: 24px;' +
            'border: 0px solid;' +
            'font-size: 20px;' +
            'color: gray;' +
			'padding: 0px !important;' +
        '}' +
        selectors.brandText + ' {' +
            'width: 190px;' +
            'height: 45px;' +
            'margin-top: 24px;' +
            'display: flex;' +
            'text-align: center;' +
            'padding: ' + (isMobile ? '0px;' : '0px 15px') +
        '}' +
        selectors.brandInformation + ' {' +
            'color: var(--gray-800, #32373D);' +
            'text-align: center;' +
            'font-family: Montserrat;' +
            'font-size: 12px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: normal;' +
        '}' +
        selectors.brandCoupon + ' {' +
            'margin-top: 10px;' +
        '}' +
        selectors.priceInformation + ' {' +
            'color: #E52C1D;' +
            'text-align: center;' +
            'font-family: Montserrat !important;' +
            'font-size: 30px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: normal;' +
        '}' +
        selectors.brandPrice + ' {' +
            'width: 152px;' +
            'height: 37px;' +
            'margin-top: 20px;' +
            'text-align: center;' +
        '}' +
        selectors.couponCode + ' {' +
            'margin-top: 10px;' +
            'display: flex;' +
            'justify-content: center;' +
        '}' +
        selectors.couponPage + ' {' +
            'position: fixed;' +
            'top: 50%;' +
            'left: 50%;' +
            'transform: translate(-50%, -50%);' +
            'background-image: url("' + images.couponPage + '");' +
            'background-size: 100% 100%;' +
            'width: ' + (isMobile ? '200px;' : '250px;') +
            'height: 300px;' +
            'z-index: 999;' +
            'display: flex;' +
            'flex-direction: column;' +
            'align-items: center;' +
            'justify-content: flex-start;' +
        '}' +
        selectors.briefInformation + ' {' +
            'color: var(--gray-600, #6A737A);' +
            'text-align: center;' +
            'font-family: Montserrat;' +
            'font-size: 10px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: normal;' +
        '}' +
        selectors.brandBrief + ' {' +
            'width: 154px;' +
            'height: 24px;' +
            'text-align: center;' +
            'display: flex;' +
            'margin-top: 20px;' +
        '}' +
        selectors.copyButton + ' {' +
            'display: flex;' +
            'padding: 8px 12px;' +
            'justify-content: center;' +
            'align-items: center;' +
            'border-radius: 100px;' +
            'background: #E52C1D;' +
            'margin-top: 15px;' +
            'cursor: pointer;' +
        '}' +
        selectors.copyButtonText + ' {' +
            'color: #FFF;' +
            'font-family: Roboto;' +
            'font-size: 16px;' +
            'font-style: normal;' +
            'font-weight: 700;' +
            'line-height: 100%;' +
        '}' +
        selectors.gdprCheckbox + ' {' +
            'display: flex;' +
            'align-items: center;' +
            'margin-top: ' + (isMobile ? '10px;' : '7px;') +
            'justify-content: flex-start;' +
            'width: ' + (isMobile ? '240px;' : '273px;') +
            'color : white;' +
        '}' +
        selectors.gdprCheckbox + ' input[type="checkbox"] {' +
            'margin-right: 10px;' +
            'appearance: none;' +
            'width: 20px;' +
            'height: 20px;' +
            'border: 2px solid #333;' +
            'border-radius: 4px;' +
            'cursor: pointer;' +
        '}' +
        selectors.gdprCheckbox + ' input[type="checkbox"]:checked {' +
            'background-color: #fff;' +
            'border-color: #333;' +
        '}' +
        selectors.gdprCheckbox + ' label {' +
            'font-size: 16px;' +
            'cursor: pointer;' +
       '}' +
        selectors.gdprCheckbox + ' {' +
            'position: relative;' +
            'display: inline-block;' +
        '}' +
        selectors.gdprCheckbox + ' label:before {' +
            'content: "\\2713";' +
            'position: absolute;' +
            'left: 4%;' +
            'top: 53%;' +
            'transform: translate(-50%, -50%);' +
            'font-size: 16px;' +
            'display: none;' +
            'color: white;' +
        '}' +
        selectors.gdprCheckbox + ' input[type="checkbox"]:checked + label::before {' +
            'display: block;' +
        '}' +
        '#option1 {' +
            'background: black;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        var html =
        '<div class="' + classes.popupOverlay + '"></div>' +
        '<div class="' + classes.couponGameWrapper +  ' ' + classes.goal + '">' +
            '<div class="' + classes.brandChoice + '">' +
                '<button class="' + classes.brand + ' ' + classes.samsung + '"></button>' +
                '<button class="' + classes.brand + ' ' + classes.apple + '"></button>' +
                '<button class="' + classes.brand + ' ' + classes.xiaomi + '"></button>' +
            '</div>' +
            '<button class="' + classes.closeButton + '">X</button>' +
        '</div>';

        Insider.dom('body').append(html);
    };

    self.setEvents = function () {
        var emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
        var vietnamesePhoneRegex = /^(0[1-9][0-9]{8,9}|[0-9]{10,11})$/;

        Insider.eventManager.once('click.brand:' + variationId, selectors.brand, function (event) {
            var brand = '';
            var $originalTarget = Insider.dom(event._originalTarget);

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
            Insider.dom(selectors.couponGameWrapper + ' ' + selectors.closeButton).remove();

            self.setLeadPage();
        });

        Insider.eventManager.once('click.close:button:' + variationId, selectors.closeButton, function () {
            self.reset();
        });

        Insider.eventManager.once('click.send:lead:button:' + variationId, selectors.sendLeadButton, function () {
            if (Insider.dom(selectors.name).val() !== '' &&
                vietnamesePhoneRegex.test(Insider.dom(selectors.phone).val()) &&
                    emailRegex.test(Insider.dom(selectors.email).val()) &&
                        Insider.dom(selectors.gdprCheckbox + ' input:checked').exists()) {
                self.sendData();

                Insider.storage.localStorage.set({
                    name: 'ins-icon-banner-side-menu-control-137015',
                    value: true,
                    expires: 365
                });
            }
        });

        Insider.eventManager.once('click.copy:coupon:' + variationId, selectors.copyButton, function () {
            var textElement = document.createElement('textarea');

            textElement.value = Insider.__external.couponCode137015;

            document.body.appendChild(textElement);

            textElement.select();

            document.execCommand('copy');

            document.body.removeChild(textElement);
        });
    };

    self.setLeadPage = function () {
        var leadPageInformation = {
            title: 'Nhập thông tin',
            buttonText: 'Nhận voucher ngay'
        };
        var html =
        '<div class="' + classes.couponGameLead + '">' +
            '<div class="' + classes.title + '">' +
                '<span class="' + classes.titleText + '">' + leadPageInformation.title + '</span>' +
            '</div>' +
            '<div class="' + classes.leadInputContainer + '">' +
                '<input type="text" class="' + classes.name + '" placeholder="Nhập họ và tên">' +
                '<input type="tel" class="' + classes.phone + '" placeholder="Nhập số điện thoại">' +
                '<input type="email" class="' + classes.email + '" placeholder="Nhập email">' +
            '</div>' +
            '<div class="' + classes.gdprCheckbox + '">' +
                '<input type="checkbox" id="option1" name="option1" value="Option 1">' +
                '<label for="option1">GDPR Optin Text</label>' +
            '</div>' +
            '<div class="' + classes.sendLeadButton + '">' +
                '<span class="' + classes.buttonText + '">' + leadPageInformation.buttonText + '</span>' +
            '</div>' +
            '<button class="' + classes.closeButton + '">X</button>' +
        '</div>';

        Insider.dom(selectors.couponGameWrapper).after(html);
    };

    self.setCouponPage = function (couponCode) {
        var couponInformation = couponPageConfig.brands[Insider.storage.localStorage.get(brandStorageName)];
        var html =
        '<div class="' + classes.couponPage + '">' +
            '<div class="' + classes.brandText + '">' +
                '<span class="' + classes.brandInformation + '">' + couponInformation.text + '</span>' +
            '</div>' +
            '<div class="' + classes.brandCoupon + '">' +
                '<span class="' + classes.brandInformation + '">'
                    + couponPageConfig.brandText.replace('BRAND_TEXT', couponInformation.name) + '</span>' +
            '</div>' +
            '<div class="' + classes.brandPrice + '">' +
                '<span class="' + classes.priceInformation + '">' + couponInformation.price + '</span>' +
            '</div>' +
            '<div class="' + classes.couponCode + '">' +
                '<span class="' + classes.brandInformation + '">' +
                    couponPageConfig.couponText.replace('COUPON_CODE', couponCode) + '</span>' +
            '</div>' +
            '<div class="' + classes.brandBrief + '">' +
                '<span class="' + classes.briefInformation + '">' + couponPageConfig.informationText + '</span>' +
            '</div>' +
            '<div class="' + classes.copyButton + '">' +
                '<span class="' + classes.copyButtonText + '">Sao chép mã</span>' +
            '</div>' +
            '<button class="' + classes.closeButton + '">X</button>' +
        '</div>';

        Insider.dom(selectors.couponGameWrapper).after(html);
    };

    self.sendData = function () {
        var partnerName = Insider.partner.name;
        var phoneNumberFormatted = (Insider.dom(selectors.phone).val() || '')[0] === '0' ?
            Insider.dom(selectors.phone).val().slice(1, 20).trim()
            : Insider.dom(selectors.phone).val(); /* ZEN-131479 */
        var leadData = {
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
                            text: '+84' + phoneNumberFormatted,
                            type: 'text',
                            inputType: 'tel'
                        }
                    ],
                    questionId: '1684498789805',
                    required_question: 'true'
                },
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

        /* ZEN-137868 START */
        window.insider_object = window.insider_object || {};
        window.insider_object.user = window.insider_object.user || {};
        window.insider_object.user.gdpr_optin = true;
        window.insider_object.user.email = Insider.dom(selectors.email).val() || '';
        window.insider_object.user.email_optin = true;
        window.insider_object.user.phone_number = '+84' + phoneNumberFormatted;
        window.insider_object.user.sms_optin = true;

        Insider.initializeHitAPI();
        /* ZEN-137868 END */

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v2/form/save-questionnaire/' + partnerName,
            headers: {
                'Content-Type': 'application/json',
                'partner': partnerName,
            },
            parse: true,
            data: Insider.fns.stringify(leadData),
            success: function () {
                Insider.eventManager.dispatch('leadCollection:userData:sent', {
                    campaignId: 7121,
                    formData: leadData.form_data,
                });

                var infoEtValue =
                JSON.parse(Insider.fns.decode(Insider.storage.localStorage.get('ins-z'))).filter(function (element) {
                    return element.c === 7121;
                })[0];

                var infoBodyPayload = Insider.fns.stringify({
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
                    success: function (responseData) {
                        Insider.dom(selectors.couponGameLead).remove();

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

                        self.setCouponPage(Insider.__external.couponCode137015);
                    },
                    error: function (xhr) {
                        Insider.logger.log(xhr.response);
                    },
                });
            },
            error: function (xhr) {
                Insider.logger.log(xhr.response);
            },
        });
    };

    return self.init();
})({});
/* OPT-137015 END */