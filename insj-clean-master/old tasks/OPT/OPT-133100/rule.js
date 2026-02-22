/* OPT-133100 START */
((self) => {
    'use strict';

    const platform = Insider.browser.getPlatform();
    const language = Insider.systemRules.call('getLang');
    const builderId = {
        web: 1245,
        tablet: 1246,
        mobile: 1248,
    }[platform];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        textChanged: `ins-text-changed-${ variationId }`,
        style: `ins-custom-button-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        saveForLaterButton: '.save-for-later',
        popupSaveForLaterButton: '[data-testid="save-for-later"]'
    });

    const newText = {
        en_US: 'Save my design',
        fr_FR: 'Sauvegarder le design',
        es_ES: 'Guardar mi diseño',
        nl_NL: 'Bewaar mijn ontwerp'
    }[language];

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.saveForLaterButton, () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.replaceSaveButtonText();
                    self.replacePopupButtonText();
                }

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.replaceSaveButtonText = () => {
        const { textChanged, join } = classes;

        Insider.dom(selectors.saveForLaterButton).text(newText).addClass(`${ textChanged } ${ join }`);
    };

    self.replacePopupButtonText = () => {
        const { popupSaveForLaterButton, textChanged } = selectors;

        Insider.fns.onElementLoaded(`${ popupSaveForLaterButton }:not(${ textChanged })`, () => {
            Insider.dom(popupSaveForLaterButton).addClass(`${ classes.textChanged } ${ classes.join }`)
                .find('.button-wrapper').text(newText).addClass(classes.textChanged);

            self.replacePopupButtonText();
        }).listen();
    };

    self.init();
})({});

false;
/* OPT-133100 END */