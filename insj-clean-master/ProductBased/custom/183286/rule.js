/* OPT-183286 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 138 : 139;
    const popupCampaignId = 140;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const popupVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(popupCampaignId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        giftIcon: `ins-custom-gift-icon-${ variationId }`,
        questionIcon: `ins-custom-question-icon-${ variationId }`,
        priceText: `ins-custom-price-text-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendTo: '.product-info__price',
        discountPrice: '[class^="ins-discounted-price"]:last',
        productPrice: '.product-info__price .price pz-price:last',
        validateError: '.pz-variant__required-error.js-variant-required-error:visible',
        addToCartButton: '.js-add-to-cart-button',
    });

    const config = {
        text: 'Bu üründen {{X}} TL değerinde puan kazanabilirsiniz!',
        backgroundColor: '#FFD700',
        textColor: '#000000',
        giftIconUrl: 'https://web-image.useinsider.com/mudo/defaultImageLibrary/cc1c2600-ef7d-4996-bcba-5224f10058cf-1739528056.png',
        questionIconUrl: 'https://web-image.useinsider.com/mudo/defaultImageLibrary/a370d641-e466-4f45-b79b-2b37a7cb249b-1739528056.png',
        mhcRate: 0.1,
        nonMhcRate: 0.01,
        categories: ['EV & YAŞAM', 'Mobilya', 'Giyim'],
        addToCartGoalId: 2
    };

    self.init = () => {
        const categories = Insider.utils.getDataFromIO('product', 'taxonomy', []);

        if ((variationId &&
            Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) &&
            config.categories.some((category) => Insider.fns.has(categories, category))) {
            if (!Insider.campaign.isControlGroup(variationId) ) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
            }

            self.setEvents();

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { container, giftIcon, questionIcon, priceText, wrapper } = selectors;
        const { backgroundColor, textColor } = config;

        const customStyle =
        `${ container } {
            display: flex;
            align-items: center;
            justify-content: center;
        }
        ${ wrapper } {
            background-color: ${ backgroundColor };
            padding: 5px 10px;
            margin-left: 5px;
        }
        ${ giftIcon }, ${ questionIcon } {
            width: 20px;
            height: 20px;
        }
        ${ priceText } {
            padding: 0 5px;
            font-size: 10px;
            font-weight: 700;
            color: ${ textColor };
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { container, wrapper, goal, giftIcon, questionIcon, priceText } = classes;
        const { giftIconUrl, questionIconUrl } = config;

        const outerHTML =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ container }">
                <div class="${ giftIcon }">
                    <img src="${ giftIconUrl }">
                </div>
                <div class="${ priceText }">${ self.setPriceText() }</div>
                <div class="${ questionIcon }">
                    <img src="${ questionIconUrl }">
                </div>
            </div>
        </div>`;

        Insider.dom(selectors.appendTo).append(outerHTML);
    };

    self.setPriceText = () => {
        const { text, mhcRate, nonMhcRate } = config;
        const { discountPrice, productPrice } = selectors;
        const $discountPrice = Insider.dom(discountPrice);
        const price = $discountPrice.exists() ? $discountPrice.text() :
            Insider.dom(productPrice).text();
        const categories = Insider.utils.getDataFromIO('product', 'taxonomy', []);
        let rate = 0;

        if ((Insider.fns.has(categories, 'EV & YAŞAM') && !Insider.fns.has(categories, 'Mobilya')) ||
            Insider.fns.has(categories, 'Giyim')) {
            rate = mhcRate;
        } else if (Insider.fns.has(categories, 'Mobilya')) {
            rate = nonMhcRate;
        }

        const calculatedPrice = (self.adjustPriceText(price) * rate).toFixed(2);

        return text.replace('{{X}}', calculatedPrice);
    };

    self.adjustPriceText = (priceString) => {
        const formattedPrice = priceString.trim().match(/[\d.,]+,\d+/)?.[0];
        const numberStr = formattedPrice.replace('.', '').replace(',', '.');

        return parseFloat(numberStr);
    };

    self.setEvents = () => {
        const { questionIcon, validateError, addToCartButton } = selectors;

        Insider.eventManager.once(`click.trigger:popup:${ variationId }`, questionIcon, () => {
            Insider.eventManager.dispatch(`trigger:popup:camp:event:${ popupVariationId }`);
        });

        Insider.eventManager.once(`click.add:to:cart:${ variationId }`, addToCartButton, () => {
            if (!Insider.dom(validateError).exists()) {
                Insider.utils.opt.sendCustomGoal(builderId, config.addToCartGoalId, true);
            }
        });
    };

    return self.init();
})({});
/* OPT-183286 END */