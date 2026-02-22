/* OPT-206718 START */
((self) => {
    'use strict';

    self.getBuilderId = () => {
        let id;

        if (typeof customRuleDetail !== 'undefined') {
            id = Number(customRuleDetail?.builderId);
        }

        if (!id) {
            id = typeof arguments !== 'undefined' && Number(arguments?.[0]);
        }

        return id;
    };

    const builderId = self.getBuilderId();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const maxSliderItems = 7;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        hide: `ins-custom-hide-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        cardContent: `ins-custom-card-content-${ variationId }`,
        cardDescription: `ins-custom-card-description-${ variationId }`,
        cardButtonContainer: `ins-custom-card-button-container-${ variationId }`,
        cardButton: `ins-custom-card-button-${ variationId }`,
        changedPartnerCard: `ins-custom-changed-partner-card-${ variationId }`,
        card: `ins-custom-card-${ variationId }`,
        infoButton: `ins-custom-info-button-${ variationId }`,
        accountButton: `ins-custom-account-button-${ variationId }`,
    };

    const config =
    {
        firstCardTitle: 'Simplifiez vos achats avec un compte à terme!',
        firstCardDescription: 'Créez votre compte en ligne en quelques clics et bénéficiez de conditions de paiement avantageuses (30 jours fin de mois) dans toutes nos agences.',
        firstCardButton: 'CREER',
        secondCardTitle: 'Je créé mon compte simplifié',
        secondCardDescription: 'Créez facilement votre compte au comptant et réglez vos achats directement en ligne ou en agence.',
        secondCardButton: 'CREER',
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.fieldset.client-check',
        infoFieldSet: '.fieldset.create.info',
        accountFieldSet: '.fieldset.create.account',
        clientFieldSet: '.fieldset.client-check',
    });

    self.init = () => {
        /*if (variationId && Insider.campaign.get(variationId ?? 0).hus ?
            Insider.storage.get('ucd-segment-data')?.[builderId] : variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {*/
                self.reset();
                self.adjustFields();
                self.buildCSS();
                self.buildHtml();
                self.setEvents();
            /*}

            Insider.campaign.custom.show(variationId);
        }*/
    };

    self.reset = () => {
        const { style, goal, container, hide } = selectors;
        const { hide: hideClass } = classes;

        Insider.dom(`${ style }, ${ goal }, ${ container }`).remove();
        Insider.dom(hide).removeClass(hideClass);
    };

    self.adjustFields = () => {
        const { infoFieldSet, accountFieldSet, clientFieldSet } = selectors;
        const { hide, changedPartnerCard } = classes;

        Insider.dom(infoFieldSet).addClass(hide);
        Insider.dom(accountFieldSet).addClass(hide);
        Insider.dom(clientFieldSet).addClass(changedPartnerCard);

    };

    self.buildCSS = () => {
        const { wrapper, hide, container, card, cardTitle, cardContent, cardDescription, cardButton,
            changedPartnerCard } = selectors;

        const customStyle = `
        ${ wrapper } p {
            justify-content: center !important;
            align-items: center !important;
            display: flex !important;
            margin: 0 !important;
        }
        ${ hide } {
            display: none !important;
        }
        ${ changedPartnerCard } {
            background: #ffffff;
            border: 4px solid #1a2e50;
        }
        ${ container } {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }
        
        ${ card } {
            background: #ffffff;
            border: 4px solid #1a2e50;
            padding: 20px;
            position: relative;
            display: flex;
            flex-direction: column;
        }
        
        ${ cardTitle } {
            font-weight: bold;
            color: black;
            margin: 0 0 10px 0;
            font-size: 18px;
        }
        
        ${ cardContent } {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
            margin-top: auto;
            width: 94%;
        }
        
        ${ cardDescription } {
            color: black;
            line-height: 1.4;
            font-size: 14px;
            flex: 1;
            margin: 0;
        }
        
        ${ cardButton } {
            background-color: #1a2e50;
            color: #ffffff;
            border: none;
            border-radius: 4px !important;
            cursor: pointer;
            font-size: .9375rem !important;
            font-weight: 600 !important;
            letter-spacing: 6%;
            line-height: normal !important;
            padding: 1rem 1.5rem !important;
            height: auto !important;
            text-transform: uppercase;
            margin-right: 0.25rem;
            flex-shrink: 0;
        }
        
        ${ cardButton }:hover {
            background-color: #e5006d;
            color: #ffffff;
        }
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { goal, container, card, cardTitle, cardContent, cardDescription, cardButton, infoButton, accountButton } = classes;
        const { firstCardTitle, firstCardDescription, firstCardButton, secondCardTitle, secondCardDescription,
            secondCardButton } = config;

        const htmlContent = `
            <div class="${ container } ${ goal }">
                <div class="${ card }">
                    <h3 class="${ cardTitle }">${ firstCardTitle }</h3>
                    <div class="${ cardContent }">
                        <p class="${ cardDescription }">${ firstCardDescription }</p>
                        <button class="${ cardButton } ${ infoButton }" data-account-type="term">${ firstCardButton }</button>
                    </div>
                </div>
                <div class="${ card }">
                    <h3 class="${ cardTitle }">${ secondCardTitle }</h3>
                    <div class="${ cardContent }">
                        <p class="${ cardDescription }">${ secondCardDescription }</p>
                        <button class="${ cardButton } ${ accountButton }" data-account-type="simplified">${ secondCardButton }</button>
                    </div>
                </div>
            </div>
        `;

        Insider.dom(selectors.appendLocation).after(htmlContent);
    };

    self.setEvents = () => {
        const { infoButton, accountButton, hide } = classes;

        Insider.eventManager.once(`click.custom:buttons:${ variationId }`,
            selectors.cardButton, ({ currentTarget }) => {
                if (Insider.dom(currentTarget).hasClass(infoButton)) {
                    window.location.href = config.infoUrl;
                } else if (Insider.dom(currentTarget).hasClass(accountButton)) {
                    Insider.dom(selectors.hide).removeClass(classes.hide);
                }
            });
    };

    self.init();
})({});
/* OPT-206718 END */