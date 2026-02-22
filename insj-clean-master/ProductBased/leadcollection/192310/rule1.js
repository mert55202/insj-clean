/* OPT-169190 START */
((self) => {
    'use strict';

    const getLang = Insider.systemRules.call('getLang');

    const builderId = {
        en_US: 4555,
        tr_TR: 4624,
        de_DE: 4625,
        nl_NL: 4626,
        pl_PL: 4657 /* OPT-169859 */
    }[getLang];

    /* OPT-169859 START */
    const errorText = {
        en_US: 'this value is required',
        tr_TR: 'bu alan gereklidir',
        de_DE: 'dieser Wert ist erforderlich',
        nl_NL: 'deze waarde is vereist',
        pl_PL: 'ta wartość jest wymagana'
    }[getLang];
    /* OPT-169859 END */

    const variationId = Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId));

    const config = {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="33" viewBox="0 0 32 33"><path d="M29 4.27a3 3 0 0 1 3 3v16.667a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V7.27a3 3 0 0 1 3-3zM11.997 15.365l-8.559 9.571h24.597l-8.104-9.714.401-.316-.024.02c-.96.732-1.728 1.33-2.151 1.685l-.099.084c-1.237 1.066-2.683 1.066-4.338 0l-1.723-1.33zM30.002 7.66c-1.335 1.01-3.415 2.555-5.483 4.1l-.603.45c-.7.523-1.391 1.04-2.042 1.53l-.125.094L30 23.588zm-2.004-1.39H4.414l.037.027 10.67 8.372a1.212 1.212 0 0 0 1.519 0L27.998 6.27zM2 7.652v15.319l8.215-8.976 1.596 1.227L2 7.652z" fill="#FFF" fill-rule="evenodd"/></svg>',
        privacyUrl: {
            en_US: 'https://www.corendonairlines.com/protection-of-personal-data',
            tr_TR: 'https://www.corendonairlines.com/tr/kisisel-verilerin-korunmasi',
            de_DE: 'https://www.corendonairlines.com/de/datenschutz-informationen',
            nl_NL: 'https://www.corendonairlines.com/nl/bescherming-van-persoonsgegevens',
            pl_PL: 'https://www.corendonairlines.com/pl/ochrona-danych-osobowych'
        }[getLang]
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
        buttonWrapper: `ins-email-button-wrapper-${ variationId }`,
        emailIcon: `ins-email-icon-${ variationId }`,
        displayNone: `ins-display-none-${ variationId }`,
        errorMessage: `ins-custom-error-text-${ variationId }`, /* OPT-169859 */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        framelessOverlay: `#ins-frameless-overlay[data-camp-id="${ variationId }"]`,
        privacyText: '#ins-question-text-editable-16554144661630',
        appendLocation: 'body',
        /* OPT-169859 START */
        submitButton: '[data-button-action="submitAndSlide"]',
        optinWrapper: '.ins-disclaimer-optin',
        questionContainer: '.ins-adaptive-question',
        closeButton: '.ins-element-close-button',
        thankYouPage: '[data-element-name="Thank You Page"]'
        /* OPT-169859 END */
    });

    self.init = () => {
        if (variationId) {
            self.reset();

            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
                self.removeCloseEvent();
            }

            Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
            Insider.campaign.info.show(variationId);
        }

    };

    self.reset = () => {
        const { style, buttonWrapper, displayNone } = selectors;

        Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
        Insider.campaign.webInfo.clearVisibleCampaignsByType('ON-PAGE');

        Insider.dom(displayNone).removeClass(classes.displayNone);
        Insider.dom(`${ style }, ${ buttonWrapper }`).remove();
    };

    self.buildCSS = () => {
        const { buttonWrapper, displayNone, errorMessage } = selectors; /* OPT-169859 */

        const customStyle =
        `${ buttonWrapper } {
            position: fixed;
            height: 60px;
            width: 60px;
            right: 20px;
            bottom: 20px;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 2147483647; /* OPT-169859 */
            cursor: pointer;
            box-shadow: 0 4px 12px -2px rgba(0, 0, 0, 0.12), 0 2px 6px -2px rgba(0, 0, 0, 0.12);
            background-color: #708df3;
        }
        ${ displayNone }{
            opacity: 0 !important;
            z-index: -1 !important;
        }
        /* OPT-169859 START */
        ${ errorMessage } {
            font-family: Open Sans, sans-serif !important;
            color: #D63434 !important;
            font-size: 12px !important;
            font-style: normal !important;
            text-align: left !important;
            vertical-align: middle !important;
            text-decoration: !important;
            font-weight: normal !important;
            width: 100%;
            position: absolute;
            left: 41px !important;
            bottom: 5px;
        }
        /* OPT-169859 END */
        @media (max-width: 1200px) {
            ${ buttonWrapper } {
                right: 8px;
                bottom: 30px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { buttonWrapper, emailIcon } = classes;

        const outerHtml =
        `<div class="${ buttonWrapper }">
            <div class="${ emailIcon }">
                ${ config.icon }
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).append(outerHtml);
    };

    //self.hideButton = () => Insider.dom(selectors.buttonWrapper).addClass(classes.displayNone);

    self.setEvents = () => {
        const { framelessOverlay, previewWrapper, buttonWrapper, privacyText, submitButton, optinWrapper,
            errorMessage, closeButton, thankYouPage } = selectors; /* OPT-169859 */
        const { displayNone } = classes;

        Insider.eventManager.once(`pointerup.hide:overlay:${ variationId }`,
            `${ framelessOverlay }, ${ privacyText }, ${ buttonWrapper }, ${ closeButton }, ${ previewWrapper }`,
            ({ isPrimary, currentTarget }) => {
                if (isPrimary) {
                    if (currentTarget.matches(framelessOverlay) || currentTarget.matches(closeButton)) {
                        Insider.dom(`${ framelessOverlay }, ${ previewWrapper }`).addClass(displayNone);

                        Insider.dom(buttonWrapper).removeClass(displayNone);

                        Insider.utils.opt.sendCustomGoal(builderId, 234, true);
                    } else if (currentTarget.matches(buttonWrapper)) {
                        /* OPT-169859 START */
                        /*Insider.dom(`${ framelessOverlay }, ${ previewWrapper }`).removeClass(displayNone);
                                 
                        self.hideButton();*/
                        /* OPT-192310 START */
                        if (!Insider.dom(selectors.previewWrapper).exists()) {
                            Insider.storage.localStorage.remove(`sp-camp-${ variationId }`);
                            Insider.campaign.info.show(variationId);

                            setTimeout(() => {
                                self.removeCloseEvent();
                            }, 333);
                        }

                        Insider.utils.opt.sendCustomGoal(builderId, 234, true);
                        /* OPT-192310 END */

                        Insider.dom(`${ framelessOverlay }, ${ previewWrapper }`).toggleClass(displayNone);
                        /* OPT-169859 END */
                        !Insider.campaign.getCampaignStorage(variationId).joDa &&
                            Insider.campaign.info.storeJoinLog(variationId);

                    } else if (currentTarget.matches(privacyText)) {
                        window.open(config.privacyUrl, '_blank');
                    } else if (currentTarget.matches(previewWrapper)) {
                        !Insider.campaign.getCampaignStorage(variationId).joDa &&
                            Insider.campaign.info.storeJoinLog(variationId);
                    }
                }
            });

        /* OPT-169859 START */
        Insider.eventManager.once(`leadCollection:userData:sent.leadCollected:${ variationId }`, (event) => {
            if (event?.detail?.campaignId === variationId) {
                const autoClose = Number(Insider.dom(thankYouPage).data('auto-close'));

                if (autoClose) {
                    setTimeout(() => {
                        Insider.dom(previewWrapper).addClass(displayNone);
                    }, autoClose * 1000);
                }
            }
        });

        Insider.eventManager.once(`pointerdown.handle:error:text:${ variationId }`,
            `${ previewWrapper } ${ submitButton }`, ({ isPrimary }) => {
                if (isPrimary) {
                    const inputWrapperSelector = `${ previewWrapper } ${ optinWrapper }`;

                    Insider.dom(`${ inputWrapperSelector } ${ errorMessage }`).remove();

                    if (!Insider.dom(`${ inputWrapperSelector } input:checked`).exists()) {
                        const { questionContainer } = selectors;
                        const { errorMessage: errorTextClass } = classes;

                        const errorHtml =
                        `<div classname="${ errorTextClass }" class="${ errorTextClass }" innerhtml="${ errorText }" style="color: rgb(255, 0, 0);">
                            ${ errorText }
                        </div>`;

                        Insider.dom(`${ inputWrapperSelector } ${ questionContainer }`).after(errorHtml);
                    }
                }
            });
        /* OPT-169859 END */
    };

    /* OPT-192310 START */
    self.removeCloseEvent = () => {
        const { previewWrapper, closeButton } = selectors;

        Insider.eventManager.off(`click.close${ variationId }`, `${ previewWrapper } ${ closeButton }`);
    };

    self.init();
    /* OPT-192310 END */

})({});
/* OPT-169190 END */