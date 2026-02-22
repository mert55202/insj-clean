/* OPT-171658 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 313 : 314; /* OPT-185213 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const addToCartGoalId = 26;

    const config = {
        buttonText: 'Add to Booking',
        targetProduct: '/tyres',
        targetService: 'ZAP4',
        /* OPT-185213 START */
        headerText: 'Recommended - Wheel Alignment',
        headerPrice: '$89',
        cartImageSource: 'https://web-image.useinsider.com/jaxtyres/defaultImageLibrary/shopping-cart-svgrepo-com%20%281%29-1741185812.png',
        /* OPT-185213 END */
        /* OPT-187125 START */
        redirectUrl: 'https://www.jaxtyres.com.au/services-repairs/wheel-alignment',
        paidWheelAlignmentGoalId: 27
        /* OPT-187125 END */
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        serviceButton: `ins-service-button-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        /* OPT-185213 START */
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        cartImageElement: `ins-cart-image-${ variationId }`,
        /* OPT-185213 END */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendElement: '.dsb-btnCheckoutWrap'
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            self.showCampaign();
            self.setEvents();

            /* OPT-187125 START */
            if (Insider.systemRules.call('isOnAfterPaymentPage')) {
                setTimeout(() => {
                    self.checkUserPaid();
                }, 999);
            }
            /* OPT-187125 END */
        }
    };

    self.showCampaign = () => {
        const { targetProduct, targetService } = config;
        const cartProducts = Insider.utils.cart.getCartProductStorage();
        const isTyresInCart = cartProducts.some((item) => Insider.fns.has(item.url, targetProduct)) &&
            !cartProducts.some((item) => Insider.fns.has(item.id, targetService));

        self.reset();

        if (isTyresInCart) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.buildCSS();
                self.buildHTML();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    /* OPT-185213 START */
    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { serviceButton, wrapper, container, cartImageElement } = selectors;

        const customStyle =
        `${ wrapper } {
            width: 100%;
            border: 2px solid #000000 !important;
            display: flex;
            flex-direction: column !important;
            justify-content: center;
            padding: 10px;
            gap: 10px;
        }
        ${ container } {
            display: flex;
            justify-content: space-between;
            align-items: center;
            p {
                margin: 0px !important;
                font-size: 15px !important
            }
            p:first-of-type {
                font-weight: 600 !important;
            }
            p:last-of-type {
                font-weight: 900 !important;
            }
        }
        ${ serviceButton } {
            background: #DD1F22;
            color: #ffffff;
            border: none;
            cursor: pointer;
            letter-spacing: .3px;
            font-weight: 500 !important;
            font-size: 14px;
            line-height: 14px;
            padding: 10px 20px !important;
            min-width: 220px;
            font-style: normal;
            font-family: HelveticaNeueBold, HelveticaNeue-Bold, Helvetica Neue Bold, HelveticaNeue, Helvetica Neue, Helvetica, Arial, sans-serif;
            display: flex;
            gap: 10px;
            justify-content: center;
        }
        ${ cartImageElement }  {
            width: 25px;
            height: 25px;
            margin: -5px;
        }
        ${ serviceButton }:focus {
            outline: none !important;
        }
        @media screen and (min-width: 768px) {
            ${ wrapper } {
                width: calc(100% - 14px);
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { serviceButton, goal, wrapper, container, cartImageElement } = classes;
        const { buttonText, headerText, headerPrice, cartImageSource } = config;

        const html = `
            <div class="${ wrapper }">
                <div class="${ container }">
                    <p>${ headerText }</p>
                   <!-- <p>${ headerPrice }</p> OPT-187125 -->
                </div>
                <button class="${ serviceButton } ${ goal }">
                    <img class="${ cartImageElement }" src="${ cartImageSource }"/>
                    ${ buttonText }
                </button>
            </div>
        `;

        Insider.dom(selectors.appendElement).after(html);
    };
    /* OPT-185213 END */

    self.setEvents = () => {
        Insider.eventManager.once(`click.add:service:to:cart:${ variationId }`, selectors.serviceButton, () => {
            /*Insider.systemRules.spAddToCart().addToBasket(config.targetService, undefined);

            Insider.utils.opt.sendCustomGoal(builderId, addToCartGoalId, false);*/

            window.location.href = config.redirectUrl; /* OPT-187125 */
        });

        Insider.eventManager.once(`cart:amount:update.cart:update:${ variationId }`, () => {
            self.showCampaign();
        });
    };

    /* OPT-187125 START */
    self.checkUserPaid = () => {
        const userPaid = Insider.storageAccessor.userPurchased();

        if (userPaid) {
            const hasZAP4 = userPaid.some((item) => item.id === 'ZAP4');

            if (hasZAP4) {
                Insider.utils.opt.sendCustomGoal(builderId, config.paidWheelAlignmentGoalId, false);
            }
        }
    };
    /* OPT-187125 END */

    self.init();
})({});
/* OPT-171658 END */