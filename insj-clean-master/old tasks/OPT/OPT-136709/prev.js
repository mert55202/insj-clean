/* OPT-134289 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    /* OPT-136709 START */
    const language = Insider.systemRules.call('getLang');
    const builderId = {
        fr_BE: isMobile ? 190 : 189,
        nl_BE: isMobile ? 237 : 236
    }[language];
    /* OPT-136709 END */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-popup-done-${ variationId }`;

    const classes = {
        popup: `ins-popup-${ variationId }`,
        title: `ins-title-${ variationId }`,
        close: `ins-close-${ variationId }`,
        inputContainer: `ins-input-container-${ variationId }`,
        submitButton: `ins-submit-button-${ variationId }`,
        gdprContainer: `ins-gdpr-container-${ variationId }`,
        /* OPT-136709 START */
        errorText: `ins-error-text-${ variationId }`,
        displayBlock: `ins-display-block-${ variationId }`,
        /* OPT-136709 END */
        join: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    const config = {
        /* OPT-136709 START */
        nl_BE: {
            titleText: 'Schrijf je nu in en krijg €10 korting',
            contentText: 'Schrijf je in voor onze nieuwsbrief en krijg promoties én nieuwe collecties in je mailbox! Schrijf je nu in en krijg €10 korting in je mailbox.',
            submitButtonText: 'Inschrijven',
            actionUrl: 'https://www.pointcarre.be/nl/newsletter/subscriber/new/',
            answerPlaceholder: 'Typ hier jouw e-mailadres',
            gdprText: 'Door het ingeven van je e-mailadres stem je toe dat wij je persoongegevens verwerken voor het bovenvermelde doeleinde in overstemming met onze ',
            gdprUrl: 'https://privacy.thefashionsociety.com/',
            redirectText: 'privacy policy',
            emptyInputText: 'Dit veld is verplicht.',
            notAnEmailText: 'Gelieve een geldig e-mailadres in te vullen.'
        },
        fr_BE: {
            /* OPT-136709 END */
            titleText: 'NE RATEZ AUCUNE ACTION, PROMO OU OUTLET !',
            contentText: 'Inscrivez-vous & recevez en avant-première toutes promos et la nouvelle collection ! Inscrivez-vous maintenant et recevez 10€ de réduction dans votre boite mail.',
            submitButtonText: 'S\'inscrire',
            actionUrl: 'https://www.pointcarre.be/fr/newsletter/subscriber/new/',
            answerPlaceholder: 'Votre adresse électronique',
            gdprText: 'En introduisant votre adresse mail, vous consentez à ce que nous traitions vos données à caractère personnel dans le but susmentionné, conformément à notre ',
            gdprUrl: 'https://privacy.fraluc.eu/PrivacyFR.html',
            redirectText: 'politique de confidentialité',
            /* OPT-136709 START */
            emptyInputText: 'Champ obligatoire',
            notAnEmailText: 'Veuillez saisir une adresse e-mail valide.'
            /* OPT-136709 END */
        }
    }[language];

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
        const { popup, title, close, inputContainer, gdprContainer, submitButton, errorText,
            displayBlock } = selectors; /* OPT-136709 */

        const styleText =
        `${ popup } {
            position: fixed;
            width: 450px;
            padding: 15px;
            height: fit-content; /* OPT-136709 */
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
            /* OPT-136709 START */
            margin: 18px 0;
            position: relative;
            /* OPT-136709 END */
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
            margin-left: ${ language === 'nl_BE' ? '-114px;' : '-102px;' } /* OPT-136709 */
            font-weight: bold;
            height: 48px;
            position: relative;
            top: ${ language === 'nl_BE' ? '2px' : '1px;' } /* OPT-136709 */
        }
        ${ inputContainer } button:hover {
            background-color: #222 !important;
        }
        ${ gdprContainer } {
            color: #878787;
            margin-top: 22px; /* OPT-136709 */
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
        /* OPT-136709 START */
        ${ errorText } {
            position: absolute;
            color: red;
            font-style: italic;
            line-height: 1.4;
            font-size: 12px;
            bottom: -23px;
            left: 5px;
            display: none;
        }
        ${ displayBlock } {
            display: block !important;
        }
        /* OPT-136709 END */
        @media screen and (max-width: 1199px) {
            ${ popup } {
                width: 355px;
                padding: 15px;
                height: fit-content; /* OPT-136709 */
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
        const { popup, title, close, inputContainer, gdprContainer, join, submitButton, errorText } = classes; /* OPT-136709 */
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
                    <div class="${ errorText }"></div> <!-- OPT-136709 -->
                </form>
            </div>
            <div class="${ gdprContainer }">${ gdprText }
                <a target="_blank" href="${ gdprUrl }">${ redirectText }</a>
            </div>
        </div>`;

        Insider.dom('body').append(popupHtml);
    };

    self.setEvents = () => {
        /* OPT-136709 START */
        const { close, submitButton, inputContainer, errorText } = selectors;
        const { emptyInputText, notAnEmailText } = config;
        /* OPT-136709 END */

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
                /* OPT-136709 START */
            } else {
                const inputText = Insider.dom(inputContainer).find('input').val();
                const $errorText = Insider.dom(errorText);

                if (inputText === '') {
                    $errorText.text(emptyInputText).addClass(classes.displayBlock);
                    event.preventDefault();
                    event.stopPropagation();
                } else if (!Insider.fns.containsEmail(inputText)) {
                    $errorText.text(notAnEmailText).addClass(classes.displayBlock);
                    event.preventDefault();
                    event.stopPropagation();
                }
            }
            /* OPT-136709 END */
        });
    };

    return self.init();
})({});
/* OPT-134289 END */