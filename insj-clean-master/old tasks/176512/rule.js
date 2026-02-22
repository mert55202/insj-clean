/* OPT-175656 START */
((self) => {
    'use strict';

    const builderId = {
        web: 8605, /* OPT-176512 */
        mobile: 8483,
        tablet: 8484,
    }[Insider.browser.getPlatform()];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storeId = window.meal.getRestaurantId(); /* OPT-176512 */

    const config = {
        redirectURL: `https://partner.trendyol.com/meal/${ storeId }/development-center`, /* OPT-176512 */
        popUpImageSource: 'https://web-image.useinsider.com/partnertrendyol/defaultImageLibrary/uptime-1732196096.png',
        clickInceleButtonGoalId: 1810,
        closeButtonGoal: 8,
        /* OPT-176512 START */
        popUpFirstText: 'Gelişim Merkezinde topladığınız puanlarla komisyon indirimi kazanmanız için paneliniz performans dönemi boyunca',
        popUpBoldText: 'en az 20 gün açık olmalı ve mağaza açıklık oranınız en az %75',
        popUpLastText: 'olmalıdır. Çalışma saatlerinize uyum göstermeye dikkat ediniz',
        buttonText: 'Gelişim Merkezini İncele',
        /* OPT-176512 END */
    };

    const classes = {
        hide: `ins-hide-${ variationId }`,
        style: `ins-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        wrapper: `ins-wrapper-${ variationId }`,
        close: `ins-custom-close-${ variationId }`,
        boldText: `ins-bold-text-${ variationId }`,
        container: `ins-container-${ variationId }`,
        popUpImage: `ins-pop-up-image-${ variationId }`,
        dummyButton: `ins-dummy-button-${ variationId }`,
        textWrapper: `ins-text-wrapper-${ variationId }`,
        redirectButton: `ins-redirect-button-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendElement: 'body',
        partnerConfirm: '[data-testid*=restaurant-status-close-save]',
        partnerRequestedRadioButton: '.close-type-group:contains(Bir sonraki) bl-radio-group',
        /* OPT-176512 START */
        partnerRadioWrapper: '.close-type-group:contains(15 Dakika Kapat) bl-radio',
        partnerSecondRadioWrapper: '.close-type-group:contains(Bir sonraki çalışma gününe kadar kapat) bl-radio',
        appendLocation: '.close-types-container'
        /* OPT-176512 END */
    });

    self.init = () => {
        if (variationId && storeId) { /* OPT-176512 */
            self.setEvents();
        }
    };

    self.setEvents = () => {
        const { redirectButton, partnerRadioWrapper, partnerSecondRadioWrapper } = selectors; /* OPT-176512 */

        if (!Insider.campaign.isControlGroup(variationId)) {
            Insider.eventManager.once(`click.redirect:button:${ variationId }`, redirectButton, () => {
                Insider.utils.opt.sendCustomGoal(builderId, config.clickInceleButtonGoalId, true);

                self.reset();

                window.open(config.redirectURL);
            });

            /* OPT-176512 START */
            Insider.eventManager.once(`click.radio:wrapper:${ variationId }`,
                `${ partnerRadioWrapper }, ${ partnerSecondRadioWrapper }`, () => {
                    self.reset();
                    self.buildCSS();
                    self.buildHTML();
                    Insider.campaign.custom.show(variationId);
                });
            /* OPT-176512 END */
        } else {
            Insider.eventManager.once(`click.confirm:button:${ variationId }`,
                `${ partnerRadioWrapper }, ${ partnerSecondRadioWrapper }`, () => {
                    Insider.campaign.custom.show(variationId);
                });
        }

        /* ZEN-197162 START */
        Insider.eventManager.once(`click.close:video:${ variationId }`, selectors.close, function () {
            self.reset();
            Insider.utils.opt.sendCustomGoal(builderId, config.closeButtonGoal, true); /* OPT-176512 */
        });
        /* ZEN-197162 END */
    };

    self.reset = () => {
        const { style, wrapper, dummyButton } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ dummyButton }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, container, redirectButton, popUpImage, textWrapper, boldText, dummyButton, hide } = selectors;

        const customStyle =
        `${ wrapper } {
            z-index: 9999;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            border: 5px solid #000000; /* OPT-176512 */
            background: #f1f2f7;
            border-radius: 10px; /* OPT-176512 */
            font-family: Rubik, sans-serif;
        }
        ${ container } {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 10px 20px;
            margin: auto;
            font-size: 12px;
            background-color: white; /* ZEN-197162 */
            border-radius: 16px;
        }
        ${ popUpImage } {
            width: 220px;
            height: 140px;
            object-fit: contain;
        }
        ${ redirectButton } {
            cursor: pointer;
            width: 120px;
            height: 35px;
            align-self: flex-end;
            background-color: #fd7e14;
            color: #fff;
            display: flex;
            justify-content: center;
            align-items: center;
            text-align: center;
            border-radius: 8px;
            margin-top: 10px;
        }
        ${ textWrapper } {
            color: #000;
            max-width: 300px;
            line-height: 1.3;
        }
        ${ dummyButton } {
            position: absolute;
            bottom: 23px;
            right: 23px;
            height: 34px;
            width: 83px;
            z-index: 9999999;
            cursor: pointer;
        }
        ${ selectors.close } {
            text-align: right;
            font-size: 20px;
            font-weight: bold;
            width: 5px;
            cursor: pointer;
            display: flex;
            margin-left: auto;
        }
        ${ boldText } {
            font-weight: bold !important;
        }
        ${ hide } {
            display: none !important;
        }
        @media screen and (max-width:767px) {
            ${ dummyButton } {
                bottom: 71px;
                width: 358px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.setDummyButton = () => {
        const { dummyButton, partnerConfirm } = selectors;

        const buttonHtml = `<div class="${ classes.dummyButton }"></div>`;

        if (!Insider.dom(dummyButton).exists()) {
            Insider.dom(partnerConfirm).before(buttonHtml);
        }
    };

    self.buildHTML = () => {
        const { wrapper, container, redirectButton, popUpImage, goal, textWrapper, boldText } = classes;
        const { popUpImageSource, popUpBoldText, popUpFirstText, popUpLastText, buttonText } = config;

        const outerHtml =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ container }">
                <div class="${ classes.close }">x</div>
                <img class="${ popUpImage }" src="${ popUpImageSource }">
                <div class="${ textWrapper }">
                    <span>${ popUpFirstText }</span>
                    <span class="${ boldText }">${ popUpBoldText }</span>
                    <span>${ popUpLastText }</span>
                </div>
                <div class="${ redirectButton }">${ buttonText }</div>
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).append(outerHtml); /* OPT-176512 */
    };

    self.init();
})({});
/* OPT-175656 END */