/* OPT-139201 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = 6617; /* OPT-139653 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'is-popup-displayed-139201';
    /* OPT-139653 START */
    const counterStorageName = `ins-popup-counter-${ variationId }`;
    const timeThreshold = 75;
    /* OPT-139653 END */

    const classes = {
        outerContainer: `ins-custom-outer-container-${ variationId }`,
        treasureImage: `ins-custom-treasure-image-${ variationId }`,
        overlay: `ins-custom-overlay-${ variationId }`,
        lastPosition: `ins-custom-last-position-${ variationId }`,
        couponContainer: `ins-custom-coupon-container-${ variationId }`,
        mainTitle: `ins-custom-main-title-${ variationId }`,
        secondaryTitle: `ins-custom-secondary-title-${ variationId }`,
        couponButton: `ins-custom-coupon-button-${ variationId }`,
        copyButton: `ins-custom-copy-button-${ variationId }`,
        closeButton: `ins-custom-close-button-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };
    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    const goalID = 129;
    const config = {
        image: 'https://image.useinsider.com/royalqueenseedssp/defaultImageLibrary/treasure-1697179543.png',
        /* OPT-139653 START */
        backgroundImage: 'https://image.useinsider.com/royalqueenseedssp/defaultImageLibrary/image-20231017-070744-1697790503.png',
        header: 'You’ve found a treat!',
        /* OPT-139653 END */
        text: 'Yay—you caught your mystery ghost! So, go and grab 3 free Milky Way F1 seeds using code GHOST23 at the checkout!',
        coupon: 'GHOST23',
        copyText: 'COPY CODE',
        copiedText: 'COPIED'
    };

    self.init = () => {
        /* OPT-139653 START */
        let lastTime = Insider.storage.session.get(counterStorageName) || 0;

        if (lastTime <= timeThreshold) {
            const secondsInterval = setInterval(() => {
                lastTime++;

                Insider.storage.session.set({
                    name: counterStorageName,
                    value: lastTime
                });

                if (lastTime > timeThreshold) {
                    clearInterval(secondsInterval);
                    /* OPT-139653 END */

                    if (variationId && !Insider.storage.localStorage.get(storageName) && !self.checkPageUrl() &&
                    self.checkLanguage()) {
                        if (!Insider.campaign.isControlGroup(variationId)) {
                            self.reset();
                            self.setCSS();
                            self.setHTML();
                            self.finishAnimate();
                            self.setEvents();
                        }

                        Insider.campaign.custom.show(variationId);
                    }
                }
            }, 1000);
        }

        return false;
    };

    /* OPT-139653 START */
    self.checkLanguage = () => {
        const validLanguages = [
            'en_GB',
            'pt_BR',
            'nl_BE',
            'cs_CZ',
            'pl_PL',
            'da_DK',
            'fi_FI',
            'el_GR',
            'hu_HU',
            'ro_RO',
            'sv_SE'
        ];

        return validLanguages.includes(Insider.systemRules.call('getLang'));
    };

    self.checkPageUrl = () => {
        const excludedList = [
            'order',
            'commande',
            'carrito',
            'bestellung',
            'ordine',
            'bestellen',
            'authentication',
            'autenticacion',
            'authentifizierung',
            'autenticazione',
            'authentification'
        ];

        return excludedList.some((parameter) => Insider.fns.hasParameter(parameter));
    };
    /* OPT-139653  END */

    self.reset = () => {
        const { style, outerContainer, overlay } = selectors;

        Insider.dom(`${ style }, ${ outerContainer }, ${ overlay }`).remove();
    };

    self.setCSS = () => {
        const { outerContainer, treasureImage, overlay, couponContainer, closeButton, mainTitle,
            secondaryTitle, copyButton, couponButton } = selectors;
        const style =
        `@keyframes treasure-movement {
            0% { transform: translate(0, 0) }
            25% { transform: translate(0, calc(-100vh + 150%)) }
            50% { transform: translate(calc(-100vw + 120%), 0) }
            75% { transform: translate(calc(-100vw + 120%), calc(-100vh + 150%)) }
            100% { transform: translate(calc(-50vw + 60%), calc(-50vh + 75%)) }
        }
        ${ outerContainer } {
            position: fixed;
            bottom: 10px;
            right: 10px;
            width: 200px;
            height: 200px;
            cursor: pointer;
            animation-name: treasure-movement;
            ${ isMobile ? 'animation-duration: 4s;' : 'animation-duration: 5s;' }
            animation-fill-mode: forwards;
            z-index: 1000;
        }
        ${ treasureImage } {
            width: 100%;
            height: 100%;
        }
        ${ overlay } {
            position: fixed;
            width: 100vw;
            height: 100vh;
            background-color: rgba(0,0,0,0.7);
            z-index: 1000;
        }
        ${ couponContainer } {
            background-image: url("${ config.backgroundImage }");
            background-size: 100% 100%;
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            width: 288px;
            height: 300px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-around;
        }
        ${ closeButton } {
            position: absolute;
            right: 5px;
            top: 5px;
            background: transparent;
            border: none;
            font-size: 24px;
            color: #fff;
        }
        ${ mainTitle } {
            color: #fff;
            margin-top: 40px;
            font-size: 22px;
            font-weight: bold;
        }
        ${ secondaryTitle } {
            color: #fff;
            padding: 8px;
            text-align: center;
            font-size: 15px;
        }
        ${ couponButton },
        ${ copyButton } {
            width: 80%;
        }
        ${ couponButton } {
            border: 2px dashed #ff5406;
            border-radius: 4px;
            color: #000;
            height: 40px;
            font-size: 22px;
            font-weight: bold;
        }
        ${ copyButton } {
            border-radius: 4px;
            color: #fff;
            height: 40px;
            font-size: 22px;
            background-color: #ff5406;
            border: none;
            font-weight: 500;
            margin-bottom: 10px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.setHTML = () => {
        const { outerContainer, treasureImage, goal } = classes;
        const outerHTML =
        `<div class="${ outerContainer } ${ goal }">
            <img src="${ config.image }" class="${ treasureImage }">
        </div>`;

        Insider.dom('body').append(outerHTML);
    };

    self.finishAnimate = () => {
        setTimeout(() => {
            Insider.dom(selectors.outerContainer).addClass(classes.lastPosition);
        }, 3000);
    };

    self.setEvents = () => {
        const { treasureImage, copyButton, closeButton } = selectors;
        const { copiedText, coupon } = config;

        Insider.eventManager.once(`click.display:coupon:${ variationId }`, treasureImage, () => {
            self.displayCoupon();
        });

        Insider.eventManager.once(`click.close:coupon:${ variationId }`, closeButton, () => {
            self.reset();

            Insider.storage.localStorage.set({
                name: storageName,
                value: true,
                expires: Insider.dateHelper.ONE_MONTH_AS_DAYS,
            });
        });

        Insider.fns.onElementLoaded(copyButton, (element) => {
            Insider.eventManager.once(`click.copy:coupon:${ variationId }`, element, () => {
                Insider.dom(element).text(copiedText);

                navigator.clipboard.writeText(coupon);

                if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                    Insider.__external.sendCustomGoal(builderId, goalID, true);
                } else {
                    Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
                }
            });
        }).listen();
    };

    self.displayCoupon = () => {
        const { couponContainer, mainTitle, secondaryTitle, closeButton, couponButton, copyButton, overlay } = classes;
        const { header, text, coupon, copyText } = config;
        const couponHTML =
        `<div class="${ overlay }">
            <div class="${ couponContainer }">
                <button class="${ closeButton }">x</button>
                <h2 class="${ mainTitle }">${ header }</h2>
                <p class="${ secondaryTitle }">${ text }</p>
                <button class="${ couponButton }">${ coupon }</button>
                <button class="${ copyButton }">${ copyText }</button>
            </div>
        </div>
        `;

        Insider.dom('body').append(couponHTML);
        Insider.dom(selectors.outerContainer).remove();
    };

    return self.init();
})({});
/* OPT-139201 END */