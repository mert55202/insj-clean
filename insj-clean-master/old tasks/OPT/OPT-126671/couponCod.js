/* OPT-126671 START */
Insider.__external.BuildCouponWidget126671 = (variationId, couponCode) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const language = Insider.systemRules.call('getLang');
    const classes = {
        customWrapper: `ins-custom-wrapper-${ variationId }`,
        widgetTitle: `ins-widget-title-${ variationId }`,
        innerBox: `ins-inner-box-${ variationId }`,
        minimizeButton: `ins-minimize-button-${ variationId }`,
        minimizeButtonSymbol: `ins-minimize-button-symbol-${ variationId }`,
        symbolInitial: `ins-minimize-symbol-initial-${ variationId }`,
        symbolMinimized: `ins-minimize-symbol-small-${ variationId }`,
        countdown: `ins-countdown-${ variationId }`,
        detail: `ins-detail-${ variationId }`,
        coupon: `ins-coupon-${ variationId }`,
        copyButton: `ins-copy-button-${ variationId }`,
        copiedButton: `ins-copied-button-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        translateY: `ins-translate-y-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    const widgetPreferenceStorage = `ins-widget-preference-${ variationId }`;
    const preference = Insider.storage.localStorage.get(widgetPreferenceStorage) || 'normal';
    const timerStorage = `ins-timer-time-${ variationId }`;
    const timerTime = Insider.storage.localStorage.get(timerStorage) || '';
    let timeInterval;

    const config = {
        fr_FR: {
            couponTitle: 'Votre Coupon',
            couponDetail: 'Effectuez le paiement de votre commande avant que le temps ne soit écoulé',
            couponText: couponCode,
            couponCopyButton: 'Copier',
            couponCopiedText: 'Copié',
            couponCloseButton: 'Fermer'
        },
        de_DE: {
            couponTitle: 'Ihr Coupon',
            couponDetail: 'Coupon Bezahlen Sie Ihre Bestellung, bevor die Zeit abläuft',
            couponText: couponCode,
            couponCopyButton: 'Kopieren',
            couponCopiedText: 'Kopiert',
            couponCloseButton: 'Schließen'
        }
    }[language];
    const self = {};

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId) && timerTime !== '') {
            self.reset();
            self.buildCss();
            self.buildHtml();
            self.setEvents();
            self.setTimer();
            self.setSizeOfTheWidget();
        }
    };

    self.reset = () => {
        const { customWrapper, style } = selectors;

        clearInterval(timeInterval);

        Insider.dom(`${ customWrapper }, ${ style }`).remove();
    };

    self.buildCss = () => {
        const { customWrapper, widgetTitle, minimizeButton, symbolInitial, symbolMinimized, innerBox, countdown,
            detail, coupon, copyButton, copiedButton, closeButton, translateY } = selectors;

        const style =
        `${ customWrapper } {
            transition: opacity 1s ease-in;
            position: fixed;
            bottom: 0;
            right: 50px;
            display: block;
            width: 210px;
            height: auto;
            border: 1px solid rgb(180, 0, 36);
            background-color: #fff;
            border-top-left-radius: 4px;
            border-top-right-radius: 4px;
            color: #000000;
            z-index: 2147483647;
        }
        ${ widgetTitle }, ${ widgetTitle } ${ countdown } {
            width: 100%;
            text-align: center;
            color: #fff;
            background-color: rgb(180, 0, 36);
            height: 35px;
            position: relative;
            font-weight: 700;
            line-height: 35px;
            font-size: 14px;
            color: #ffffff;
        }
        ${ widgetTitle } ${ countdown } {
            display: none;
        }
        ${ minimizeButton } {
            font-weight: 600;
            color: #ffffff;
            font-family: inherit;
            width: 30px;
            font-size: 35px;
            line-height: 30px;
            float: left;
            position: absolute;
            right: 5px;
            top: 0;
            height: 35px;
            cursor: pointer;
        }
        ${ symbolInitial } {
            position: absolute;
            display: block;
            content: '';
            width: 12px;
            top: 50%;
            right: 11px;
            margin-top: -3px;
            border-top: 2px solid #fff;
        }
        ${ symbolMinimized } {
            position: absolute;
            display: block;
            content: '';
            width: 10px;
            height: 10px;
            top: 50%;
            right: 11px;
            margin-top: -3px;
            transform: rotate(-45deg);
            ${ isDesktop ? `
                border-top: 2px solid #fff;
                border-right: 2px solid #fff;` : `
                border-top: 0;
                border-right: 0;
                border-bottom: 2px solid #fff;
                border-left: 2px solid #fff;
                margin-top: -7px;
            ` }
        }
        ${ innerBox } {
            padding: 15px;
        }
        ${ countdown } {
            color: rgb(180, 0, 36);
            height: 34px;
            display: block;
            text-align: center;
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 15px;
            line-height: 34px;
        }
        ${ detail } {
            font-size: 12px;
            text-align: center;
            display: block;
            margin-bottom: 15px;
            line-height: 14px;
            word-break: normal;
        }
        ${ coupon } {
            margin-left: auto;
            margin-right: auto;
            text-align: center;
            height: 35px;
            border: 2px dashed rgb(180, 0, 36);
            font-size: 16px;
            line-height: 31px;
            font-weight: 700;
            margin-bottom: 15px;
        }
        ${ copyButton } {
            min-width: 100px;
            margin: auto;
            padding: 10px 20px;
            text-align: center;
            border-radius: 4px;
            background-color: rgb(180, 0, 36);
            color: #fff;
            font-size: 14px;
            margin-bottom: 15px;
            font-weight: 700;
            cursor: pointer;
            display: table;
        }
        ${ copiedButton } {
            background-color: rgb(27, 193, 93) !important;
        }
        ${ closeButton } {
            font-size: 12px;
            color: #000;
            cursor: pointer;
            text-align: center;
        }
        ${ translateY } {
            transform: ${ isDesktop ? 'translateY(257px);' : 'translateY(-239px);' }
        }
        @media (max-width: 480px) {
            ${ customWrapper } {
                width: 100%;
                top: 0;
                right: 0;
                left: 0;
                height: fit-content;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { customWrapper, widgetTitle, minimizeButton, minimizeButtonSymbol, symbolMinimized,
            symbolInitial, innerBox, countdown, detail, coupon, copyButton, closeButton, translateY } = classes;
        const { couponTitle, couponDetail, couponText, couponCopyButton, couponCloseButton } = config;

        const widgetTitleHtml =
        `<div class="${ widgetTitle }">
            <div>${ couponTitle }</div>
            <div class="${ countdown }"></div>
            <div class="${ minimizeButton }">
                <span class="${ minimizeButtonSymbol } ${ preference === 'mini' ? symbolMinimized : symbolInitial }"></span>
            </div>
        </div>`;

        const innerBoxHtml =
        `<div class="${ innerBox }">
            <div class="${ countdown }"></div>
            <div class="${ detail }">${ couponDetail }</div>
            <div class="${ coupon }">${ couponText }</div>
            <div class="${ copyButton }">${ couponCopyButton }</div>
            <div class="${ closeButton }">${ couponCloseButton }</div>
        </div>`;

        const html =
        `<div class="${ customWrapper } ${ preference === 'mini' ? translateY : '' }">
            ${ isDesktop ? widgetTitleHtml + innerBoxHtml : innerBoxHtml + widgetTitleHtml }
        </div>`;

        setTimeout(() => {
            Insider.dom('body').append(html);
        }, 1000);
    };

    self.setEvents = () => {
        const { customWrapper, widgetTitle, countdown, minimizeButton, minimizeButtonSymbol, closeButton,
            copyButton, coupon } = selectors;
        const { translateY, symbolInitial, symbolMinimized, copiedButton } = classes;
        const eventType = isDesktop ? 'click' : 'touchend';

        Insider.eventManager.once(`${ eventType }.minimize:button:${ variationId }`, minimizeButton, () => {
            const $campaignBox = Insider.dom(customWrapper);
            const $minimizeButtonSymbol = Insider.dom(minimizeButtonSymbol);
            const $titleCountdown = Insider.dom(`${ widgetTitle } ${ countdown }`);
            const $couponTitle = Insider.dom(`${ widgetTitle } > div:first`);

            if ($campaignBox.hasClass(translateY)) {
                $campaignBox.removeClass(translateY);
                $minimizeButtonSymbol.addClass(symbolInitial);
                $minimizeButtonSymbol.removeClass(symbolMinimized);

                $titleCountdown.hide();
                $couponTitle.show();

                self.setStorage(widgetPreferenceStorage, 'normal');
            } else {
                $minimizeButtonSymbol.addClass(symbolMinimized);
                $minimizeButtonSymbol.removeClass(symbolInitial);

                Insider.dom($campaignBox).addClass(translateY);

                $titleCountdown.show();
                $couponTitle.hide();

                self.setStorage(widgetPreferenceStorage, 'mini');
            }
        });

        Insider.eventManager.once(`${ eventType }.copy:button:${ variationId }`, copyButton, () => {
            navigator.clipboard.writeText(Insider.dom(coupon).text()).then(
                () => {
                    Insider.dom(copyButton).addClass(copiedButton).text(config.couponCopiedText);
                },
                (error) => {
                    Insider.logger.log(error);
                }
            );
        });

        Insider.eventManager.once(`${ eventType }.close:button:${ variationId }`, closeButton, () => {
            Insider.storage.localStorage.remove(timerStorage);

            self.reset();
        });
    };

    self.setStorage = (name, value) => {
        Insider.storage.localStorage.set({
            name,
            value,
            expires: 360
        });
    };

    self.setTimer = () => {
        const countDownDate = timerTime;

        timeInterval = setInterval(() => {
            const currentTime = Insider.dateHelper.getTime();
            const difference = countDownDate - currentTime;

            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            Insider.dom(selectors.countdown)
                .text(`${ self.setIntegerDigits(hours) }:${ self.setIntegerDigits(minutes) }:${ self.setIntegerDigits(seconds) }`);

            if (difference < 0) {
                self.reset();
            }
        }, 1000);
    };

    self.setIntegerDigits = (number) => {
        const formattedNumber = number.toLocaleString('en-US', {
            minimumIntegerDigits: 2,
            useGrouping: false
        });

        return formattedNumber;
    };

    self.setSizeOfTheWidget = () => {
        const { widgetTitle, countdown } = selectors;

        Insider.fns.onElementLoaded(`${ widgetTitle } ${ countdown }`, () => {
            const $couponTitle =  Insider.dom(`${ widgetTitle } > div:first`);
            const $titleCountdown = Insider.dom(`${ widgetTitle } ${ countdown }`);

            if (preference === 'normal') {
                $couponTitle.show();
                $titleCountdown.hide();
            } else {
                $couponTitle.hide();
                $titleCountdown.show();
            }
        }).listen();
    };

    self.init();
};

true;
/* OPT-126671 END */