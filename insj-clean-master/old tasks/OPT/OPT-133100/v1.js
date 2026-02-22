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

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        saveForLaterButton: '.save-for-later',
        addToCartButton: '.add-to-cart-button'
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
                    self.replaceButtonsTexts(selectors.saveForLaterButton);
                    self.replacePopupButtonText();
                }

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.replaceButtonsTexts = (selector) => {
        const { textChanged, join } = classes;

        Insider.dom(selector).text(newText).addClass(`${ textChanged } ${ join }`);
    };

    self.replacePopupButtonText = () => {
        Insider.fns.onElementLoaded(`${ selectors.addToCartButton }:not(${ selectors.textChanged })`, () => {
            self.replaceButtonsTexts(selectors.addToCartButton);
            self.replacePopupButtonText();
        }).listen();
    };

    self.init();
})({});

false;
/* OPT-133100 END */