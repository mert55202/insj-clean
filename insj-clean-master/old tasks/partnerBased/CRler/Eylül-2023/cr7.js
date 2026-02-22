/* OPT-106881 START */
((function (self) {
    'use strict';

    const isOtherRegion = Insider.dom('[data-testid="change-region"]').text().trim().includes('Other'); /* OPT-135028 */

    const builderIdConfig = {
        en_US: {
            /* OPT-135028 START */
            web: isOtherRegion ? 4 : 682,
            mobile: isOtherRegion ? 5 : 685,
            /* OPT-135028 END */
        },
        de_DE: {
            web: 683,
            mobile: 686
        },
        fr_FR: {
            web: 684,
            mobile: 687
        },
        /* OPT-130584 START */
        es_ES: {
            web: 1187,
            mobile: 1188
        },
        nl_NL: {
            web: 1189,
            mobile: 1190
        }
        /* OPT-130584 END */
    };

    const language = Insider.systemRules.call('getLang');
    const builderId = (builderIdConfig[language] || {})[Insider.browser.getPlatform()];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const firstVariationId = (Insider.campaign.getFirstVariationByBuilderId(builderId) || {}).vi;
    const isMobile = Insider.browser.isMobile();
    const event = isMobile ? 'touchend' : 'click';
    /* OPT-135028 START */
    const checkBoxGoalId = 171;
    const checkBoxVariationIds = new Set(['c1127', 'c1125', 'c826', 'c825', 'c824', 'c1126', 'c1124', 'c823', 'c822', 'c821']);
    /* OPT-135028 END */
    const classes = {
        change: `ins-change-${ variationId }`,
        manualTrigger: `ins-manual-triggered-form-${ variationId }`,
        display: `ins-display-inline-${ variationId }`,
        design: 'save-my-design',
        style: `ins-custom-style-${ variationId }`,
        /* OPT-135028 START */
        partnerModal: 'v--modal-box.v--modal',
        partnerCheckBoxBefore: 'yoda-checkbox',
        checkBoxBefore: `ins-check-box-before-${ variationId }`,
        partnerCheckBoxBeforeChecked: 'yoda-checkbox--checked',
        checkBoxBeforeChecked: `ins-check-box-checked-${ variationId }`,
        /* OPT-135028 END */
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.init = () => {
        self.reset();

        if (variationId) {
            self.addEvent();
            self.listenFormLoad();
        }
    };

    self.reset = () => {
        /* OPT-135028 START */
        const { style, checkBoxBefore, checkBoxBeforeChecked } = selectors;

        Insider.dom(style).remove();
        Insider.dom(checkBoxBefore).removeClass(classes.checkBoxBefore);
        Insider.dom(checkBoxBeforeChecked).removeClass(classes.checkBoxBeforeChecked);
        /* OPT-135028 START */
    };

    self.addEvent = () => {
        /* OPT-135028 START */
        const { design, partnerCheckBoxBefore, partnerCheckBoxBeforeChecked, partnerModal } = selectors;
        const { checkBoxBefore, checkBoxBeforeChecked } = classes;
        /* OPT-135028 END */

        Insider.fns.onElementLoaded('.cta-button.save-for-later', function (saveButton) {
            Insider.eventManager.once(`${ event }.save:for:later12${ variationId }`, saveButton, () => {

                /* OPT-135028 START */
                !checkBoxVariationIds.has(variationId) && setTimeout(() => {
                    Insider.dom(partnerCheckBoxBefore).addClass(checkBoxBefore);
                }, 750);
                /* OPT-135028 END */

                Insider.fns.onElementLoaded(design, function (form) {
                    Insider.dom(form).addClass(classes.manualTrigger);

                    self.listenFormLoad();
                }).listen();
            });

            Insider.eventManager.once(`${ event }.close:button:${ variationId }`,
                '.ty-modal__close-button, .v--modal-background-click', () => {
                    setTimeout(() => {
                        if (!Insider.dom('[data-modal="saveForLaterModal"]').exists()) {
                            self.listenFormLoad();
                        }
                    }, 500);
                });
        }).listen();

        /* OPT-135028 START */
        Insider.fns.onElementLoaded(partnerModal, () => {
            !checkBoxVariationIds.has(variationId) && Insider.dom(partnerCheckBoxBefore).addClass(checkBoxBefore);

            Insider.eventManager.once(`click.check:box:send:goal${ variationId }`, partnerCheckBoxBefore, () => {
                if (!checkBoxVariationIds.has(variationId)) {
                    Insider.dom(partnerCheckBoxBefore).addClass(checkBoxBefore),
                    Insider.dom(partnerCheckBoxBeforeChecked).addClass(checkBoxBeforeChecked);
                }

                if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                    Insider.__external.sendCustomGoal(builderId, checkBoxGoalId, true);
                } else {
                    Insider.logger.log('sendCustomGoal is not a function');
                }
            });
        }).listen();
        /* OPT-135028 END */
    };

    self.listenFormLoad = () => {
        Insider.fns.onElementLoaded('[data-modal="saveForLaterModal"]', () => {
            setTimeout(() => {
                self.addStyles();

                Insider.dom('.save-my-design__form__terms').append(Insider.dom('.save-my-design__form__button'));

                Insider.dom('.save-my-design__form__checkbox .terms')
                    .append(Insider.dom('.save-my-design__extra-rodo h6.py-4.text-offblack-600')
                        .addClass(classes.display));

                if (firstVariationId === variationId &&
                    Insider.dom(`${ selectors.design }${ selectors.manualTrigger }`).exists()) {
                    self.changeHeader();
                }

                Insider.campaign.custom.show(variationId);
            }, 100);
        }).listen();
    };

    self.addStyles = () => {
        const { display, checkBoxBefore, checkBoxBeforeChecked } = selectors; /* OPT-135028 */

        self.reset();

        const styleTag =
            /* OPT-135028 START */
            `${ display } {
                display: inline !important;
            }
            ${ display } .rodo-checkbox__question {
                cursor: pointer;
            }
            ${ checkBoxBefore }::before {
                border: 1px solid red !important;
            }
            ${ checkBoxBeforeChecked }::before {
                border: 1px solid #cad0d0 !important;
            }`;
        /* OPT-135028 END */

        Insider.dom('head').append(`<style class="${ classes.style }">${ styleTag }</style>`);
    };

    self.changeHeader = () => {
        const headerConfig = {
            fr_FR: 'Malin !',
            en_US: 'Smart thinking!',
            de_DE: 'Für den Fall der Fälle…',
            /* OPT-130584 START */
            es_ES: '¡Bien pensado!',
            nl_NL: 'Slim bedacht!'
            /* OPT-130584 END */
        };

        if (Object.keys(headerConfig).indexOf(language) > -1) {
            Insider.dom('.save-my-design__form__header').text(headerConfig[language])
                .addClass(classes.change);
        }
    };

    self.init();
})({}));

false;
/* OPT-106881 END */