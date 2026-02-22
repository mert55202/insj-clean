/* OPT-115950 START */
Insider.__external.AddCustomPopup143719 = (builderId) => { /* OPT-143719 */
    'use strict';

    const self = {};
    const isDesktop = Insider.browser.isDesktop();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isSubmitted = Insider.storage.localStorage.get(`ins-user-submitted-${ variationId }`);
    let dealerList = []; /* OPT-143719 */

    const classes = {
        overlay: `ins-custom-overlay-${ variationId }`,
        wrapper: `ins-popup-wrapper-${ variationId }`,
        container: `ins-popup-container-${ variationId }`,
        title: `ins-title-${ variationId }`,
        inputWrapper: `ins-input-wrapper-${ variationId }`,
        inputContainer: `ins-input-container-${ variationId }`,
        input: `ins-input-${ variationId }`,
        inputError: `ins-input-error-${ variationId }`,
        sellerInput: `ins-seller-input-${ variationId }`,
        nameInput: `ins-name-input-${ variationId }`,
        phoneInput: `ins-phone-input-${ variationId }`,
        mailInput: `ins-mail-input-${ variationId }`,
        sellerInputArrow: `ins-seller-input-arrow-${ variationId }`,
        checkboxContainer: `ins-checkbox-container-${ variationId }`,
        radioButton: `ins-radio-button-${ variationId }`,
        personalHref: `ins-personal-href-${ variationId }`,
        subscribeHref: `ins-subscribe-href-${ variationId }`,
        submitWrapper: `ins-submit-wrapper-${ variationId }`,
        submitButton: `ins-submit-button-${ variationId }`,
        hide: `ins-hide-element-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        style: `ins-pop-up-style-${ variationId }`,
        custom: `sp-custom-${ variationId }`,
        sellers: `ins-sellers-${ variationId }`,
        dropdownContainer: `ins-dropdown-container-${ variationId }`,
        dropdownList: `ins-dropdown-list-${ variationId }`,
        textPopupWrapper: `ins-text-popup-wrapper-${ variationId }`,
        textPopupContainer: `ins-text-popup-container-${ variationId }`,
        textPopupClose: `ins-text-popup-close-${ variationId }`,
        textPopupOverlay: `ins-text-popup-overlay-${ variationId }`,
        thanksContainer: `ins-thanks-container-${ variationId }`,
        thanksButton: `ins-thanks-button-${ variationId }`,
        thanksText: `ins-thanks-text-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelectors, key) => {
        createdSelectors[key] = `.${ classes[key] }`;

        return createdSelectors;
    }, {});

    self.init = () => {
        if (variationId) {
            /* OPT-143719 START */
            if (!isSubmitted) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.setPrepareDealerList(() => {
                        self.reset();
                        self.clearOnPage();
                        self.addCss();
                        self.addLeadPopup();
                        self.setEvents();
                    });
                }

                Insider.campaign.custom.show(variationId);
            }
            /* OPT-143719 END */
        }
    };

    /* OPT-143719 START */
    self.setPrepareDealerList = (callback) => {
        Insider.request.get({
            url: 'https://htrapi.algasolutions.com/Forms/GetDealers',
            success: (data) => {
                const provinces = ['Adana', 'Adıyaman', 'Afyon', 'Ağrı', 'Amasya', 'Ankara', 'Antalya', 'Artvin', 'Aydın', 'Balıkesir', 'Bilecik', 'Bingöl', 'Bitlis', 'Bolu', 'Burdur', 'Bursa', 'Çanakkale', 'Çankırı', 'Çorum', 'Denizli', 'Diyarbakır', 'Edirne', 'Elazığ', 'Erzincan', 'Erzurum', 'Eskişehir', 'Gaziantep', 'Giresun', 'Gümüşhane', 'Hakkari', 'Hatay', 'Isparta', 'Mersin', 'İstanbul', 'İzmir', 'Kars', 'Kastamonu', 'Kayseri', 'Kırklareli', 'Kırşehir', 'Kocaeli', 'Konya', 'Kütahya', 'Malatya', 'Manisa', 'Kahramanmaraş', 'Mardin', 'Muğla', 'Muş', 'Nevşehir', 'Niğde', 'Ordu', 'Rize', 'Sakarya', 'Samsun', 'Siirt', 'Sinop', 'Sivas', 'Tekirdağ', 'Tokat', 'Trabzon', 'Tunceli', 'Şanlıurfa', 'Uşak', 'Van', 'Yozgat', 'Zonguldak', 'Aksaray', 'Bayburt', 'Karaman', 'Kırıkkale', 'Batman', 'Şırnak', 'Bartın', 'Ardahan', 'Iğdır', 'Yalova', 'Karabük', 'Kilis', 'Osmaniye', 'Düzce'];

                dealerList = [];
                Insider.fns.parse(data.body).map((dealer) => {
                    const { ProvinceCode, DistrictName, Name, DealerType } = dealer;

                    if (DealerType === 'MOT' && Number(ProvinceCode)) {
                        dealerList.push(`${ provinces[Number(ProvinceCode) - 1] }, ${ DistrictName }, ${ Name }`);
                    }
                });

                callback();
            },
            error: () => {
                Insider.logger.log('Honda Turkey API response error! [OPT-143719]');
            }
        });
    };
    /* OPT-143719 END */

    self.reset = () => {
        const { custom, textPopupWrapper, overlay, style } = selectors;

        Insider.dom(`${ custom }, ${ textPopupWrapper }, ${ overlay }, ${ style }`).remove();
    };

    self.clearOnPage = () => {
        Insider.campaign.webInfo.clearVisibleCampaignsByType('ON-PAGE');
        Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
    };

    self.addCss = () => {
        const { style } = classes;
        const { overlay, wrapper, container, title, inputWrapper, inputContainer, input, checkboxContainer,
            radioButton, submitWrapper, submitButton, dropdownContainer, closeButton, textPopupClose, textPopupWrapper,
            textPopupOverlay, sellerInputArrow, inputError, hide, thanksContainer, thanksButton, thanksText,
            textPopupContainer } = selectors;

        const customStyle =
        `${ overlay } {
            position: fixed;
            width: 100vw;
            height: 100vh;
            background-color: rgba(0, 0, 0, .5);
            backdrop-filter: blur(10px);
            top: 0;
            left: 0;
            z-index: 2147483640;
            display: block;
            cursor: pointer;
        }
        body:has(${ selectors.overlay }) {
            overflow: hidden;
        }
        ${ wrapper } {
            width: ${ isDesktop ? 900 : 322 }px; /* OPT-143719 */
            height: ${ isDesktop ? 480 : 600 }px;
            position: fixed;
            top: 50vh;
            left: 50vw;
            transform: translate(-50%, -50%);
            border-radius: 5px;
            display: flex;
            align-items: center;
            justify-content: space-around;
            flex-direction: column;
            z-index: 2147483644;
            background-color: #ffffff;
            font-family: "SharpGroteskBookburo",arial,helvetica,sans-serif; /* OPT-143719 */
        }
        ${ wrapper }:has(${ selectors.thanksContainer }:not(${ selectors.hide })) {
            height: ${ isDesktop ? 480 : 440 }px;
        }
        ${ container } {
            padding: ${ isDesktop ? 40 : 20 }px;
            width: inherit;
            height: inherit;
        }
        ${ container } > div {
            justify-content: center;
            display: ${ isDesktop ? 'flex' : 'block' };
        }
        ${ title } {
            color: #e31f2e;
            font-size: ${ isDesktop ? 26 : 21 }px; /* OPT-143719 */
            margin: ${ isDesktop ? 0 : 10 }px;
            letter-spacing: 4.2px !important; /* OPT-143719 */
            text-align: center;
            font-weight: 800;
            line-height: 36px;
            text-transform: uppercase;
            font-family: "SharpGroteskSmBold25-Regular",arial,helvetica,sans-serif; /* OPT-143719 */
            margin-top: 20px !important; 
        }
        ${ inputWrapper } {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            font-weight: normal;
            font-family: "SharpGroteskBook25-Regular",arial,helvetica,sans-serif !important;
        }
        ${ inputWrapper } > div {
            display: ${ isDesktop ? 'flex' : 'inline' };
            margin-top: ${ isDesktop ? 20 : 0 }px;
            padding-left: 20px;
        }
        ${ inputWrapper } > div:has(${ sellerInputArrow }) {
            padding-left: ${ isDesktop ? 9 : 0 }px;
        }
        ${ inputContainer } {
            display: block;
            margin-top: ${ isDesktop ? 0 : -10 }px;
        }
        ${ inputContainer } label {
            display: block;
            margin: ${ isDesktop ? '5px 20px' : '5px' };
            font-weight: 400;
            font-size: 12px;
            color: #000;
            letter-spacing: 1px;
        }
        ${ inputContainer } .err-item {
            border-radius: 50%;
            background-color: #ffffff;
            align-items: center;
            justify-content: center;
            display: inline-grid;
            right: ${ isDesktop ? 45 : -245 }px;
            top: ${ isDesktop ? 2 : -28 }px;
            width: ${ isDesktop ? 20 : 16 }px;
            height: ${ isDesktop ? 20 : 16 }px;
            position: relative;
            visibility: hidden;
        }
        ${ inputContainer } .err-item i:before {
            color: #e31f2e;
        }
        ${ input } {
            margin: ${ isDesktop ? 5 : 2 }px !important;
            height: ${ isDesktop ? 40 : 36 }px !important;
            width: ${ isDesktop ? 350 : 270 }px !important;
            border: 1px solid #d8d8d8 !important;
            padding: 5px 10px !important;
            border-radius: 5px !important;
            font-family: "SharpGroteskMedium25-Regular",arial,helvetica,sans-serif !important; /* OPT-143719 */
            font-weight: 400 !important;
            font-size: ${ isDesktop ? 11 : 10 }px !important;
            letter-spacing: 1px !important;
            color: #000 !important;
            background-color: #ffffff !important;
        }
        ${ input }:focus {
            border-color: #000 !important;
        }
        ${ input }[placeholder*=seçiniz], ${ dropdownContainer } {
            cursor: pointer !important;
        }
        ${ inputError } {
            border-color: #e31f2e !important;
        }
        ${ checkboxContainer } {
            display: block !important;
            margin: 20px 35px !important;
        }
        ${ radioButton } {
            margin: 10px 0 !important;
            cursor: pointer !important;
            padding: 0 0 0 10px !important;
        }
        ${ radioButton } .error span, ${ radioButton } .error span a {
            color: #e31f2e !important;
        }
        ${ radioButton } label:before {
            width: 12px !important;
            min-width: 12px !important;
            height: 12px !important;
            left: -22px !important;
            top: 1px !important;
        }
        ${ radioButton } span {
            font-size: ${ isDesktop ? 9 : 8 }px !important;
            line-height: 18px !important;
            font-family: 'SharpGroteskBook25-Regular',arial,helvetica,sans-serif !important; /* OPT-143719 */
        }
        ${ radioButton } span a {
            display: inline;
            font-weight: bold;
            text-decoration: underline !important;
        }
        ${ submitWrapper } {
            margin: ${ isDesktop ? '10px 20px' : '-10px -20px' } !important;
        }
        ${ submitButton } {
            margin: ${ isDesktop ? '65px 25px' : '20px 55px' } !important;;
            cursor: pointer !important;
            background-color: #e31f2e;
            color: #ffffff;
            width: ${ isDesktop ? 240 : 200 }px;
            height: ${ isDesktop ? 45 : 40 }px;
            border-radius: 45px;
            font-weight: bold;
        }
        ${ submitButton } span {
            display: flex;
            text-align: center;
            align-items: center;
            width: inherit;
            height: inherit;
            justify-content: center;
            font-size: 13px;
            font-family: "SharpGroteskSmBold25-Regular",arial,helvetica,sans-serif; /* OPT-143719 */
            letter-spacing: 1px;
        }
        ${ dropdownContainer } {
            margin: ${ isDesktop ? 5 : 2 }px;
            margin-top: ${ isDesktop ? -8 : -16 }px;
            border: 1px solid #000000;
            overflow: auto;
            max-height: 75px;
            height: 75px;
            width: ${ isDesktop ? 350 : 270 }px;
            padding: 8px 15px;
            position: absolute;
            z-index: 2147483647;
            background-color: #ffffff;
        }
        ${ dropdownContainer } li {
            padding-bottom: 8px;
            color: rgba(0,0,0,.7) !important;
        }
        ${ dropdownContainer } li:hover {
            color: #000000 !important;
        }
        ${ closeButton }, ${ textPopupClose } {
            color: grey;
            right: 12px;
            top: 12px;
            position: absolute;
            cursor: pointer;
        }
        ${ closeButton }::after, ${ textPopupClose }::after {
            content: "\\2715";
            font-size: 23px;
            font-weight: 500;
        }
        ${ textPopupClose } {
            color: #000000 !important;
        }
        ${ textPopupWrapper } {
            padding: ${ isDesktop ? 45 : 25 }px;
            width: ${ isDesktop ? '' : '80%' };
            height: ${ isDesktop ? '' : '90%' };
            border-radius: 15px;
            position: fixed;
            top: 50vh;
            left: 50vw;
            transform: translate(-50%, -50%);
            display: flex;
            align-items: center;
            justify-content: space-around;
            flex-direction: column;
            z-index: 2147483646;
            background-color: #ffffff;
            font-family: "SharpGroteskBookburo",arial,helvetica,sans-serif; /* OPT-143719 */
        }
        ${ textPopupWrapper }:has(span) {
            height: auto;
        }
        ${ textPopupWrapper } span {
            color: #e31f2e !important;
            font-weight: bold;
        }
        ${ textPopupContainer } {
            margin-top: 10px;
            overflow: auto;
        }
        ${ textPopupOverlay } {
            z-index: 2147483645 !important;
            background-color: rgba(0, 0, 0, 0.9);
        }
        ${ sellerInputArrow } {
            border-right: 2px solid grey;
            border-top: 2px solid grey;
            width: 9px;
            height: 9px;
            right: ${ isDesktop ? 40 : -247 }px;
            top: ${ isDesktop ? 0 : -27 }px;
            position: relative;
            display: inline-block;
            transform: rotate(135deg);
        }
        ${ thanksContainer } {
            width: 310px;
            max-width: 100% !important;
            height: 300px;
        }
        ${ thanksContainer } > div {
            margin-bottom: 70px;
            text-align: center;
            font-size: 15px;
            line-height: initial;
        }
        ${ thanksContainer } > div:first-child {
            margin-bottom: 20px;
        }
        ${ thanksContainer } img {
            width: 220px;
            margin-right: -10px;
        }
        ${ thanksButton } {
            background-color: #e31f2e;
            height: 45px;
            color: white;
            font-weight: bold;
            align-content: center;
            display: grid;
            border-radius: 30px;
            font-family: 'SharpGroteskSmBold25-Regular',arial,helvetica,sans-serif !important;
            font-size: 13px !important;
            width: 230px;
            margin: auto;
            cursor: pointer;
        }
        ${ !isDesktop ? `${ thanksText } {
            margin: 0 auto;
            max-width: 210px;
            margin-bottom: 20px;
            text-align: center;
        }` : '' }
        ${ hide } {
            display: none;
        }` +
        /* OPT-119376 START */
        `@media (orientation: landscape) and (max-width: 1200px){
            ${ wrapper } {
                width: 600px;
                height: 350px;
            }
            ${ wrapper }:has(${ selectors.thanksContainer }:not(${ selectors.hide })) {
                height: 480px;
            }
            ${ container } {
                padding: 0;
                padding-top: 10px;
            }
            ${ title } {
                font-size: 24px;
                margin: 0px;
            }
            ${ inputWrapper } > div {
                margin-top: 0px;
                display: flex !important;
            }
            ${ inputWrapper } > div:has(${ sellerInputArrow }) {
                padding-left: 20px;
            }
            ${ inputContainer } {
                margin-top: 0 
            }
            ${ inputContainer } label {
                margin: 5px 20px;
            }
            ${ inputContainer } .err-item {
                right: 45px;
                top: 2px;
                width: 20px;
                height: 20px;
            }
            ${ input } {
                width: 250px !important;
                margin: 5px !important;
                height: 40px !important;
                font-size: 11px !important;
            }
            ${ input }::placeholder {
                font-size: 11px !important;
            }
            ${ input } div {
                margin-top: 0;
            }
            ${ radioButton } span {
                font-size: ${ isDesktop ? 10 : 9 }px !important;
            }
            ${ checkboxContainer } {
                margin: 0 !important;
            }
            ${ submitWrapper } {
                margin: 0 20px !important;
                display: flex !important;
            }
            ${ submitButton } {
                margin: 65px 25px !important;
                width: 240px;
                height: 45px;
            }
            ${ dropdownContainer } {
                margin: 5px;
                margin-top: -8px;
                width: 350px;
            }
            ${ textPopupWrapper } {
                padding: 45px;
            }
            ${ sellerInputArrow } {
                right: 40px;
                top: 0px;
            }
            .checkbox-block {
                margin: 0 !important;
            }
        }`;
        /* OPT-119376 END */

        Insider.dom('<style>').addClass(style).html(customStyle).appendTo('head');
    };

    self.addLeadPopup = () => {
        const { custom, wrapper, closeButton, container, title, inputWrapper, inputContainer, input, checkboxContainer,
            radioButton, submitWrapper, submitButton, sellerInput, personalHref, subscribeHref, sellerInputArrow,
            nameInput, mailInput, phoneInput, thanksContainer, thanksButton, hide, overlay, thanksText } = classes;

        const htmlConfig = {
            title: 'Sizi Arayalım',
            name: 'ADINIZ-SOYADINIZ', /* OPT-119376 */
            namePlaceHolder: 'Lütfen adınızı yazınız',
            phone: 'CEP TELEFONU',
            phonePlaceHolder: '( 5xx ) xxx xx xx',
            mail: 'E-POSTA',
            mailPlaceHolder: 'E-posta adresi', /* OPT-119376 */
            seller: 'BAYİ SEÇİNİZ',
            sellerPlaceHolder: 'Lütfen bayi seçiniz',
            kvkkLink: 'https://www.honda.com.tr/kisisel-verilerin-korunmasi',
            kvkkText1: 'KVKK aydınlatma metnini',
            kvkkText2: ' okudum.',
            subscribeText1: 'Honda ve yetkili bayilerinden kampanyalarla ilgili ',
            subscribeText2: 'elektronik ticari ileti',
            subscribeText3: ' (SMS, E-mail, Çağrı, MMS) almak istiyorum.',
            personalText1: 'Kişisel verilerimin ',
            personalText2: 'burada',
            personalText3: ' açıklandığı şekilde Honda tarafından yurt dışına aktarılmasına izin veriyorum.',
            submitText: isDesktop ? 'GÖNDER' : 'DEVAM',
            thanksImage: 'https://image.useinsider.com/hondaturkey/defaultImageLibrary/tick-removebg-1678352839.png',
            thanksTitle: 'Teşekkürler,',
            thanksDesciption: 'bayimiz en kısa süre içerisinde sizinle iletişime geçecektir.',
            thanksButtonText: 'Keşfetmeye Devam Et',
        };

        const popupHtml =
        `<div class="${ overlay }"></div>
        <div class="${ wrapper } ${ custom }">
            <div class="${ closeButton }"></div>
            <div class="${ container }">
                <div>
                    <h1 class="${ title }">${ htmlConfig.title }</h1>
                </div>
                <div class="${ inputWrapper }">
                    <div>
                        <div class="${ inputContainer }">
                            <label for="name">${ htmlConfig.name }</label>
                            <input class="${ input } ${ nameInput }" type="text" 
                                placeholder="${ htmlConfig.namePlaceHolder }">
                            <div class="err-item"><i class="icon-warning"></i></div>
                        </div>
                        <div class="${ inputContainer }">
                            <label for="tel">${ htmlConfig.phone }</label>
                            <input class="${ input } ${ phoneInput }" type="text" 
                                placeholder="${ htmlConfig.phonePlaceHolder }">
                            <div class="err-item"><i class="icon-warning"></i></div>
                        </div>
                    </div>
                    <div>
                        <div class="${ inputContainer }">
                            <label for="mail">${ htmlConfig.mail }</label>
                            <input class="${ input } ${ mailInput }" type="text" 
                                placeholder="${ htmlConfig.mailPlaceHolder }">
                            <div class="err-item"><i class="icon-warning"></i></div>
                        </div>
                        <div class="${ inputContainer }">
                            <label for="seller">${ htmlConfig.seller }</label>
                            <input class="${ input } ${ sellerInput }" type="text" readonly
                                placeholder="${ htmlConfig.sellerPlaceHolder }">
                            <div class="${ sellerInputArrow }"></div>
                        </div>
                    </div>
                </div>
                <div class="${ submitWrapper }">
                    <div class="${ checkboxContainer } checkbox-block">
                        <div class="${ radioButton } radio-button">
                            <div class="radio-item ">
                                <input type="checkbox" id="kvkk2" name="kvkk2" value="">
                                <label for="kvkk2" class="radio-label">
                                    <span>
                                        <a href="${ htmlConfig.kvkkLink }" rel="noreferrer" target="_blank">
                                            ${ htmlConfig.kvkkText1 }
                                        </a>${ htmlConfig.kvkkText2 }
                                    </span>
                                </label>
                            </div>
                        </div>
                        <div class="${ radioButton } radio-button">
                            <div class="radio-item ">
                                <input type="checkbox" id="personalData" name="personalData" value="">
                                <label for="personalData" class="radio-label">
                                    <span>${ htmlConfig.personalText1 }
                                        <a class="${ personalHref }" href="javascript: void(0);">
                                            ${ htmlConfig.personalText2 }
                                        </a>
                                        ${ htmlConfig.personalText3 }
                                    </span>
                                </label>
                            </div>
                        </div>
                        <div class="${ radioButton } radio-button">
                            <div class="radio-item ">
                                <input type="checkbox" id="is_subscribed" name="is_subscribed" value="">
                                <label for="is_subscribed" class="radio-label">
                                    <span>${ htmlConfig.subscribeText1 }
                                        <a class="${ subscribeHref }" href="javascript: void(0);">
                                            ${ htmlConfig.subscribeText2 }
                                        </a>
                                        ${ htmlConfig.subscribeText3 }
                                    </span>
                                </label>
                            </div>
                        </div>
                    </div>
                    <div class="${ submitButton }">
                        <span>${ htmlConfig.submitText }</span>
                    </div>
                </div>
            </div>
            <div class="${ thanksContainer } ${ hide }">
                <div><img src="${ htmlConfig.thanksImage }"></div>
                <div class="${ thanksText }">${ htmlConfig.thanksTitle }<div></div>${ htmlConfig.thanksDesciption }</div>
                <div class="${ thanksButton }">${ htmlConfig.thanksButtonText }</div>
            </div>
        </div>`;

        Insider.dom('body').append(popupHtml);

        self.addDropDown();
    };

    self.addDropDown = () => {
        const { inputContainer } = selectors;
        let dropdownElements = '';

        dealerList.forEach((item) => {
            dropdownElements += `<li class="${ classes.sellers }"><a rel="${ item }">${ item }</a></li>`;
        });

        const htmlToAppend =
        `<div class="${ classes.dropdownContainer } ${ classes.hide }">
            <ul class="${ classes.dropdownList }">${ dropdownElements }</ul>
        </div>`;

        Insider.dom(`${ inputContainer }:eq(3)`).append(htmlToAppend);
    };

    self.setEvents = () => {
        const { closeButton, overlay, sellerInput, sellers, input, dropdownContainer,
            personalHref, subscribeHref, textPopupOverlay, textPopupClose, textPopupWrapper,
            inputContainer, radioButton, thanksButton } = selectors;
        const eventType = isDesktop ? 'click' : 'touchend';
        let inputValue = Insider.dom(sellerInput).val();
        /* OPT-120870 START */
        let mouseYPosition = 0;

        Insider.eventManager.once(`touchstart.dropdown:menu:sellers:${ variationId }`, sellers, (event) => {
            mouseYPosition = event.touches[0].clientY;
        });
        /* OPT-120870 END */

        Insider.eventManager.once(`${ eventType }.dropdown:sellers:${ variationId }`, sellers, (event) => {
            /* OPT-120870 START */
            if (isDesktop || mouseYPosition === event.changedTouches[0].clientY) {
                const newInputValue = Insider.dom(event.currentTarget).text();

                if (inputValue !== newInputValue) {
                    inputValue = newInputValue;

                    Insider.dom(sellerInput).val(newInputValue);
                }

                Insider.dom(dropdownContainer).hide();

                event.preventDefault();
            }
            /* OPT-120870 END */
        });

        Insider.eventManager.once(`${ eventType }.input:button:${ variationId }`,
            `${ input }, ${ radioButton } input`, (event) => {
                if (event.target.className.includes(classes.sellerInput)) {
                    Insider.dom(dropdownContainer).show();
                } else {
                    setTimeout(() => {
                        Insider.dom(dropdownContainer).hide();
                    }, 500);
                }

                if (event.target.className.includes(classes.inputError)) {
                    Insider.dom(event.currentTarget).removeClass(classes.inputError);

                    Insider.dom(event.currentTarget).parents(inputContainer).find('.err-item')
                        .css('visibility', 'hidden');
                } else {
                    Insider.dom(event.currentTarget).parent().removeClass('error');
                }
            });

        Insider.eventManager.once(`${ eventType }.text:href:${ variationId }`,
            `${ personalHref }, ${ subscribeHref }`, (event) => {
                event.target.className.includes(classes.personalHref)
                    ? self.addInformationPopup('personal') : self.addInformationPopup('subscribe');

                Insider.dom(overlay).addClass(classes.textPopupOverlay);
            });

        Insider.eventManager.once(`${ eventType }.close:button:text:popup:${ variationId }`,
            `${ textPopupClose }, ${ textPopupOverlay }`, () => {
                setTimeout(() => {
                    Insider.dom(textPopupWrapper).remove();

                    Insider.dom(overlay).removeClass(classes.textPopupOverlay);
                }, 250);
            });

        Insider.eventManager.once(`${ eventType }.close:button:${ variationId }`,
            `${ closeButton }, ${ thanksButton }, ${ overlay }:not(${ textPopupOverlay })`, () => { /* OPT-143719 */
                setTimeout(() => {
                    self.reset();
                }, 250);
            });
    };

    self.addInformationPopup = (typeText) => {
        const { textPopupWrapper, textPopupClose, textPopupContainer } = classes;
        let innerHtml = '';

        if (typeText === 'personal') {
            const personalTexts = {
                text1: 'Honda Türkiye A.Ş. web sitesinde bulunan ',
                text2: 'Bize Ulaşın',
                text3: ' alanından talep ve şikayetlerinizi karşılayabilmek ve sonuç hakkında bilgilendirebilmek amacıyla paylaşacağınız kişisel verilerinizi, haklarınıza zarar vermemek kaydı ile 6698 Sayılı Kişisel Verilerin Korunması Kanunu uyarınca işleyeceğiz.',
                text4: 'Yalnızca ',
                text5: ' alanından paylaştığınız kişisel veriler, iş ortaklarımızın server’larında saklanmak amacıyla açık rızanız ile yurt dışına aktaracaktır. Bu işleyiş sizin için uygunsa, gönder tuşuna basarak açık rızanızı belirtmiş olursunuz.',
            };

            innerHtml =
            `<div>
                <div><p>${ personalTexts.text1 }<span>${ personalTexts.text2 }</span>${ personalTexts.text3 }</p></div>
                <div><p>${ personalTexts.text4 }<span>${ personalTexts.text2 }</span>${ personalTexts.text5 }</p></div>
            </div>`;
        } else if (typeText === 'subscribe') {
            const subscribeTexts = {
                text1: 'ELEKTRONİK TİCARİ İLETİŞİM İZNİ',
                text2: 'İş bu metin HONDA TÜRKİYE A.Ş.  tarafından, ilgili kişinin talebi üzerine, elektronik posta veya SMS yoluyla, reklam-tanıtım ve kampanyalar içeren e-bültenlerin ilgili kişinin GSM hattına ve e-posta adresine gönderilmesi hususunda bilgilendirme içermektedir.',
                text3: 'Tarafınıza REKLAM, KAMPANYA, TANITIM İÇERİKLİ elektronik ticari ileti gönderilmesi için elektronik posta adresiniz ve GSM numaranızdan ( birlikte veya ayrı ayrı olması talebiniz bağlıdır)  ibaret verinizin işlenmesi gerekmektedir. Bu kapsamda tarafınızdan başkaca kişisel veri talep edilmemektedir. Detaylar web sitemizdeki Kişisel veri işleme politikamızda ve aydınlatma metnimizde mevcuttur. E-posta adresinizi ve/veya gsm numaranızı  ilgili alana yazdıktan sonra işbu elektronik ticari iletimine dair açıklamayı kabul ederek gönder tuşuna basmanız durumunda tarafınıza, Honda ve yetkili bayileri tarafından, şirketimize ait kampanyaların, indirimlerin, promosyonların ve ürünlerin tanıtıldığı ticari elektronik iletiler gönderilebilecektir. Dilediğiniz zaman, hiçbir gerekçe belirtmeksizin e-bülten almayı reddetme hakkına sahipsiniz.',
                text4: 'İşleminiz tamamlandığında belirttiğiniz cep telefonuna/e-posta adresinize onayınızın alındığına dair bir ileti göndereceğiz. İstediğiniz her zaman ve hiçbir gerekçe göstermeksizin, gerek söz konusu iletide, gerek yukarıda belirtilen işlemi (ret) yaparak "ticari elektronik iletişimi" durdurabilirsiniz (kanunlar gereği mümkün veya yapılmakla yükümlü olunan iletişimler devam eder). Ret bildiriminizi kolay ve ücretsiz olarak e- posta- tarafınıza gönderilen SMS sonundaki açıklamaya uygun olarak red beyanı veya tarafınıza gönderilecek e-posta içerisinde yer alan “Üyelikten ayrılmak istiyorsanız tıklayınız” bağlantısına tıklayarak yapabilirsiniz. Ret talebinizin şirketimize ulaşmasını müteakip 3 (üç) iş günü içerisinde elektronik ileti gönderimi durdurulacaktır.',
            };

            innerHtml =
            `<div>
                <div><h4>${ subscribeTexts.text1 }<h4></div><div><p>${ subscribeTexts.text2 }</p></div>
                <div><p>${ subscribeTexts.text3 }</p></div><div><p>${ subscribeTexts.text4 }</p></div>
            </div>`;
        }

        const textPopupHtml =
        `<div class="${ textPopupWrapper }">
            <div class="${ textPopupClose }"></div>
            <div class="${ textPopupContainer }">${ innerHtml }</div>
        </div>`;

        innerHtml && Insider.dom('body').append(textPopupHtml);
    };

    self.init();
};

true;
/* OPT-115950 END */