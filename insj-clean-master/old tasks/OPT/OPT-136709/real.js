/* OPT-134289 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 190 : 189;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-popup-done-${ variationId }`;

    const classes = {
        popup: `ins-popup-${ variationId }`,
        title: `ins-title-${ variationId }`,
        close: `ins-close-${ variationId }`,
        inputContainer: `ins-input-container-${ variationId }`,
        submitButton: `ins-submit-button-${ variationId }`,
        gdprContainer: `ins-gdpr-container-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    const config = {
        titleText: 'NE RATEZ AUCUNE ACTION, PROMO OU OUTLET !',
        contentText: 'Inscrivez-vous & recevez en avant-première toutes promos et la nouvelle collection ! Inscrivez-vous maintenant et recevez 10€ de réduction dans votre boite mail.',
        submitButtonText: 'S\'inscrire',
        actionUrl: 'https://www.pointcarre.be/fr/newsletter/subscriber/new/',
        answerPlaceholder: 'Votre adresse électronique',
        gdprText: 'En introduisant votre adresse mail, vous consentez à ce que nous traitions vos données à caractère personnel dans le but susmentionné, conformément à notre ',
        gdprUrl: 'https://privacy.fraluc.eu/PrivacyFR.html',
        redirectText: 'politique de confidentialité'
    };

    self.init = () => {
        if (variationId && !Insider.storage.localStorage.get(storageName)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setCSS();
                self.buildHTML();
                self.setEvents();
            }

            return true;
        }
    };

    self.reset = () => {
        const { popup, style } = selectors;

        Insider.dom(`${ popup }, ${ style }`).remove();
    };

    self.setCSS = () => {
        const { popup, title, close, inputContainer, gdprContainer, submitButton } = selectors;

        const styleText =
        `${ popup } {
            position: fixed;
            width: 450px;
            padding: 15px;
            height: 288px;
            right: 30px;
            bottom: 30px;
            background: white;
            z-index: 2147483649;
            box-shadow: rgba(0, 0, 0, 0.13) 0px 0px 20px 3px;
        }
        ${ title } {
            font-family: 'DM Sans';
            font-size: 16px;
            font-weight: 600;
            color: #222;
            line-height: 1.428 !important;
            letter-spacing: .5px;
            font-weight: bold;
        }
        ${ inputContainer } {
            margin: 10px 0;
        }
        ${ inputContainer } input {
            width: 302px;
            font-size: 13px;
            height: 50px;
            line-height: 40px;
            padding: 3px 12px 8px 12px;
            vertical-align: baseline;
            color: #31303e;
            border: 1px solid black;
        }
        ${ inputContainer } input::placeholder {
            color: #ccc;
        }
        ${ submitButton } {
            border: 2px solid white;
            background-color: #ccd626 !important;
            color: #fff !important;
            border-radius: 0;
            margin-left: -102px;
            font-weight: bold;
            height: 48px;
            position: relative;
            top: 2px;
        }
        ${ inputContainer } button:hover {
            background-color: #222 !important;
        }
        ${ gdprContainer } {
            color: #878787;
        }
        ${ gdprContainer } a {
            color: #ee542f;
        }
        ${ close } {
            position: absolute;
            top: 7px;
            right: 15px;
            font-size: 19px;
            opacity: 0.6;
            cursor: pointer;
        }
        @media screen and (max-width: 1199px) {
            ${ popup } {
                width: 355px;
                padding: 15px;
                height: 340px;
                right: 0;
                left: 0;
                margin: auto;
                bottom: 20px;
            }
            ${ inputContainer } input {
                width: 98%;
                height: 47px;
                padding: 12px;
            }
            ${ submitButton } {
                margin-left: -106px;
                height: 45px;
                top: -1px;
                width: 100px;
            }
            ${ close } {
                right: 9px;
            }
        }
        @media screen and (max-height: 450px) {
            ${ popup } {
                width: 500px;
                padding: 15px;
                height: 265px;
                right: 0;
                left: 0;
                bottom: 0;
                top: 0;
                margin: auto;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = () => {
        const { popup, title, close, inputContainer, gdprContainer, join, submitButton } = classes;
        const { titleText, contentText, submitButtonText, answerPlaceholder, gdprText, redirectText, actionUrl,
            gdprUrl } = config;

        const popupHtml =
        `<div class="${ popup } ${ join }">
            <div class="${ title }">${ titleText }</div>
            <div class="${ close }">X</div>
            <div>${ contentText }</div>
            <div class="${ inputContainer }">
                <form novalidate="novalidate" action="${ actionUrl }" method="post">
                    <input type="email" placeholder="${ answerPlaceholder }" 
                        data-validate="{required:true, 'validate-email':true}">
                    <button class="${ submitButton }" type="submit">${ submitButtonText }</button>
                </form>
            </div>
            <div class="${ gdprContainer }">${ gdprText }
                <a href="${ gdprUrl }">${ redirectText }</a>
            </div>
        </div>`;

        Insider.dom('body').append(popupHtml);
    };

    self.setEvents = () => {
        const { close, submitButton } = selectors;

        Insider.eventManager.once(`click.close:popup:${ variationId }`, `${ close }, ${ submitButton }`, (event) => {
            Insider.storage.localStorage.set({
                name: storageName,
                value: true,
                expires: 14
            });

            if (Insider.dom(event.target).text() === 'X') {
                self.reset();

                Insider.campaign.info.storeCloseLog(variationId);

                Insider.campaign.info.updateCampaignCookie({ closed: true },
                    Insider.campaign.custom.addCampaignIdPrefix(variationId));
            }
        });
    };

    return self.init();
})({});
/* OPT-134289 END */