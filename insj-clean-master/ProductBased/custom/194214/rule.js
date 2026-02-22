/* OPT-192510 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 178 : 179;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-wrapper-${ variationId }`,
        text: `ins-text-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.totals',
        checkout: '#checkout',
    });

    self.init = () => {
        if (variationId &&
            Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            self.buildCampaign();
        }
    };

    self.buildCampaign = () => {
        const cartCount = Insider.systemRules.call('getCartCount');

        if (cartCount) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML(cartCount);
            }

            self.setEvents();

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, text } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
            text-align: center;
            border-radius: 12px;
            justify-content: center;
            margin: 22px 0px 16px;
            background-color: #e42b93;
            color: #fcf298;
            padding: 10px 0;
        }
        ${ text } {
            font-size: 15px;
            font-family: 'Cera Pro' !important;
        }
        @media only screen and (max-width: 700px) {
            ${ wrapper } {
                justify-content: center;
                max-width: 36rem;
                margin: auto;
                margin-bottom: 15px;

            }
        }
        @media only screen and (max-width: 1000px) and (orientation: landscape) {
            ${ wrapper } {
                justify-content: flex-end;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = (cartCount) => {
        const { wrapper, text } = classes;

        const campaignText = cartCount >= 4
            ? '25% OFF has been added to your basket!'
            : {
                1: 'Add 3 more items to your cart for 25% OFF!',
                2: 'Add 2 more items to your cart for 25% OFF!',
                3: 'Only 1 item away from 25% OFF your cart!'
            }[cartCount];

        const html =
        `<div class="${ wrapper }">
            <span class="${ text }">${ campaignText }</span>
        </div>`;

        Insider.dom(selectors.appendLocation).before(html);
    };

    self.setEvents = () => {
        const { checkout } = selectors;

        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.checkout:${ variationId }`, checkout, () => {
            Insider.campaign.custom.storeJoinLog(variationId);
            Insider.campaign.custom.updateCampaignCookie({
                joined: true
            }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
        });

        Insider.eventManager.once(`cart:amount:update.cart:page:${ variationId }`, () => {
            self.buildCampaign();
        });
    };

    self.init();
})({});
/* OPT-192510 END */