/* OPT-164786 START */
((self) => {
    'use strict';

    /* OPT-167329 START */
    const getLang = Insider.systemRules.call('getLang');
    const builderId = {
        en_US: 4555,
        tr_TR: 4624,
        de_DE: 4625,
        nl_NL: 4626,
        pl_PL: 4657 /* OPT-169859 */
    }[getLang];
    /* OPT-167329 END */

    /* OPT-169859 START */
    const errorText = {
        en_US: 'this value is required',
        tr_TR: 'bu alan gereklidir',
        de_DE: 'dieser Wert ist erforderlich',
        nl_NL: 'deze waarde is vereist',
        pl_PL: 'ta wartość jest wymagana'
    }[getLang];
    /* OPT-169859 END */

    const isMobile = Insider.browser.isMobile();
    const variationId = Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId));
    const storageName = `sp-camp-${ variationId }`;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        visibilityStyle: `ins-visibility-style-${ variationId }`,
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
        buttonWrapper: `ins-email-button-wrapper-${ variationId }`,
        emailIcon: `ins-email-icon-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        displayNone: `ins-display-none-${ variationId }`,
        errorMessage: `ins-custom-error-text-${ variationId }`, /* OPT-169859 */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        framelessOverlay: `#ins-frameless-overlay[data-camp-id="${ variationId }"]`,
        closeButton: '.ins-element-close-button',
        slidePage: '.ins-slider-page',
        privacyText: isMobile ? '#ins-question-text-editable-16554144661631' :
            '#ins-question-text-editable-16554144661630', /* OPT-166155 */
        /* OPT-169859 START */
        submitButton: '[data-button-action="submitAndSlide"]',
        optinWrapper: '.ins-disclaimer-optin',
        questionContainer: '.ins-adaptive-question'
        /* OPT-169859 END */
    });

    const config = {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="33" viewBox="0 0 32 33"><path d="M29 4.27a3 3 0 0 1 3 3v16.667a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V7.27a3 3 0 0 1 3-3zM11.997 15.365l-8.559 9.571h24.597l-8.104-9.714.401-.316-.024.02c-.96.732-1.728 1.33-2.151 1.685l-.099.084c-1.237 1.066-2.683 1.066-4.338 0l-1.723-1.33zM30.002 7.66c-1.335 1.01-3.415 2.555-5.483 4.1l-.603.45c-.7.523-1.391 1.04-2.042 1.53l-.125.094L30 23.588zm-2.004-1.39H4.414l.037.027 10.67 8.372a1.212 1.212 0 0 0 1.519 0L27.998 6.27zM2 7.652v15.319l8.215-8.976 1.596 1.227L2 7.652z" fill="#FFF" fill-rule="evenodd"/></svg>',
        /* OPT-167329 START */
        privacyUrl: {
            en_US: 'https://www.corendonairlines.com/protection-of-personal-data',
            tr_TR: 'https://www.corendonairlines.com/tr/kisisel-verilerin-korunmasi',
            de_DE: 'https://www.corendonairlines.com/de/datenschutz-informationen',
            nl_NL: 'https://www.corendonairlines.com/nl/bescherming-van-persoonsgegevens',
            pl_PL: 'https://www.corendonairlines.com/pl/ochrona-danych-osobowych'
        }[getLang]
        /* OPT-167329 END */
    };

    self.init = () => {
        if (variationId) {
            self.reset();

            if (!Insider.campaign.isControlGroup(variationId)) {
                if (isMobile) {
                    self.adjustVisibility('build');
                }

                Insider.fns.onElementLoaded(selectors.previewWrapper, () => {
                    if (isMobile) {
                        self.adjustVisibility('remove');
                    }
                }).listen();

                /* OPT-192310 START */
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
                /* OPT-192310 END */
            }

            Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
            Insider.campaign.info.show(variationId);
        }
    };

    self.reset = () => {
        const { style, buttonWrapper } = selectors;

        Insider.dom(`${ style }, ${ buttonWrapper }`).remove();
    };

    self.adjustVisibility = (action) => {
        const { previewWrapper, visibilityStyle, slidePage } = selectors;

        if (action === 'build') {
            const style =
            `${ previewWrapper } ${ slidePage }, ${ previewWrapper } {
                visibility: hidden !important;
                z-index: -1 !important;
            }`;

            Insider.dom('<style>').addClass(classes.visibilityStyle).html(style).appendTo('head');
        } else if (action === 'remove') {
            Insider.dom(visibilityStyle).remove();
        }
    };

    self.buildCSS = () => {
        const {
            buttonWrapper, displayNone, framelessOverlay, errorMessage, previewWrapper
        } = selectors; /* OPT-169859 */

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
        ${ displayNone }, ${ framelessOverlay } {
            /* OPT-166155 START */
            opacity: 0 !important;
            z-index: -1 !important;
            /* OPT-166155 END */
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
        /* OPT-169859 */
        @media (max-width: 1200px) {
            ${ buttonWrapper } {
                right: 8px;
                bottom: 30px;
            }
        }
        @media (orientation: landscape) {
            ${ previewWrapper } {
                display: none !important;
            }
            ${ buttonWrapper } {
                display: none !important;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { buttonWrapper, emailIcon } = classes;
        const { icon } = config;

        const buttonHtml = `
        <div class="${ buttonWrapper }">
            <div class="${ emailIcon }">
                ${ icon }
            </div>
        </div>`;

        Insider.dom('body').append(buttonHtml);
    };

    self.setEvents = () => {
        const { previewWrapper, buttonWrapper, closeButton, privacyText, submitButton, optinWrapper,
            errorMessage } = selectors; /* OPT-169859 */
        const { displayNone } = classes;

        /* OPT-166155 START */
        if (Insider.browser.isDesktop() && !Insider.systemRules.call('isOnMainPage')) {
            Insider.dom(previewWrapper).toggleClass(displayNone);
        }

        Insider.eventManager.once(`click.join:goal:${ variationId }`, `${ buttonWrapper }, ${ previewWrapper }`, () => {
            !Insider.campaign.getCampaignStorage(variationId).joDa &&
                Insider.campaign.info.storeJoinLog(variationId);
        });
        /* OPT-166155 END */

        Insider.eventManager.off(`click.close${ variationId }`, `${ previewWrapper } ${ closeButton }`);

        Insider.eventManager.once(`click.open:email:lead:collection:${ variationId }`,
            `${ buttonWrapper }, ${ previewWrapper } ${ closeButton }`, () => {
                /* OPT-192310 START */
                if (!Insider.dom(selectors.previewWrapper).exists()) {
                    Insider.storage.localStorage.remove(`sp-camp-${ variationId }`);
                    Insider.campaign.info.show(variationId);

                    setTimeout(() => {
                        self.removeCloseEvent();
                    }, 333);
                } else {
                    Insider.dom(previewWrapper).toggleClass(displayNone);
                }

                Insider.utils.opt.sendCustomGoal(builderId, 234, true);
                /* OPT-192310 END */
            });

        /* OPT-166155 START */
        Insider.eventManager.once(`click.privacy:text:${ variationId }`, privacyText, () => {
            window.open(config.privacyUrl, '_blank');

            Insider.storage.localStorage.remove(storageName);
        });
        /* OPT-166155 END */

        /* OPT-169859 START */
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

    self.init();
})({});
/* OPT-164786 END */