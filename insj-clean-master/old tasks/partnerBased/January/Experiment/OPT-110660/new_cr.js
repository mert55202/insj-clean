/* OPT-110660 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 12 : 11;
    const clickEventName = isMobile ? 'touchend' : 'click';
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const secondVariation = isMobile ? 'c32' : 'c30';
    const whichVariation = variationId === secondVariation ? 'secondVariation' : 'firstVariation';
    const upgradeStorageName = 'ins-option-upgraded-110660';
    let priceDifference = 0;
    let recommendedOption = '';

    const classes = {
        overlay: `ins-overlay-${ variationId }`,
        popupContainer: `ins-popup-container-${ variationId }`,
        popupTitle: `ins-popup-title-${ variationId }`,
        popupServiceArea: `ins-popup-service-area-${ variationId }`,
        popupButtons: `ins-popup-buttons-${ variationId }`,
        popupButton: `ins-popup-button-${ variationId }`,
        upgradeButton: `ins-upgrade-button-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        style: `ins-popup-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const selectors = Object.keys(classes).reduce((accumulator, classesObjectKey) => {
        accumulator[classesObjectKey] = `.${ classes[classesObjectKey] }`;

        return accumulator;
    }, {});

    const partnerSelectors = {
        continueButton: '.button-block',
        fareHeader: (isMobile ? '.fare-and-services-mobile-header' : '.fare-and-services-header'),
        fareContainer: (isMobile ? '.fare-and-services-mobile-container' : '.fare-and-services-body-container'),
        generalFareContainer: '.fare-and-services-container',
        currencyValue: '.currency-value',
        selected: '.selected',
        optionMainSelector: 'div.ng-scope.ng-isolate-scope:first'
    };

    self.init = () => {
        self.purchaseControlForGoal();
        self.listenToContinueButtonClick();
    };

    self.purchaseControlForGoal = () => {
        const didUpgradeToValue = (Insider.storage.session.get(upgradeStorageName) || {}).value || false;
        const didUpgradeToExtra = (Insider.storage.session.get(upgradeStorageName) || {}).extra || false;
        const currentFareType = (((Insider.storage.session.get('IBE.CONFIRMED_FLIGHT') || {})[0] || []).fare || {})
            .fareType || '';

        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            if ((didUpgradeToValue && currentFareType === 'Value')
                || (didUpgradeToExtra && currentFareType === 'Extra')) {
                if (typeof Insider.__external.sendCustomGoal === 'function') {
                    Insider.__external.sendCustomGoal(builderId, 6, true);
                } else {
                    Insider.logger.log('sendCustomGoal is not a function');
                }
            }
        }
    };

    self.listenToContinueButtonClick = () => {
        const { continueButton, currencyValue, fareHeader, fareContainer, selected, generalFareContainer,
            optionMainSelector } = partnerSelectors;

        Insider.eventManager.once(`${ clickEventName }.continue:button:${ variationId }`, continueButton, (event) => {
            const $selectedOptionHeader = Insider.dom(`${ fareContainer + selected } ${ fareHeader }`);
            const popupStorageName = 'ins-popup-done-opt-110660';
            let selectedPrice = 0;
            let valuePrice = 0;
            let extraPrice = 0;
            let didSelectCurrentOption = false;
            let selectedOptionOnMobile = '';

            if (!isMobile) {
                selectedPrice = Number(Insider.dom(`${ fareContainer + selected } ${ currencyValue }`).nodes[1]
                    .innerHTML) || 0;
                valuePrice = Number(Insider.dom(`${ fareHeader }.value ~ div:nth-child(3) ${ currencyValue }`)
                    .nodes[1].innerHTML) || 0;
                extraPrice = Number(Insider.dom(`${ fareHeader }.extra ~ div:nth-child(3) ${ currencyValue }`)
                    .nodes[1].innerHTML) || 0;
                didSelectCurrentOption = $selectedOptionHeader.hasClass('basic')
                    || $selectedOptionHeader.hasClass('value');
            } else {
                selectedPrice = Number(Insider.dom(`${ generalFareContainer + selected } 
                    .fare-flight-currency-number:first`).text()) || 0;
                valuePrice = Number(Insider.dom(`${ optionMainSelector } ${ generalFareContainer }:nth-child(2) 
                    ${ currencyValue }`).text()) || 0;
                extraPrice = Number(Insider.dom(`${ optionMainSelector } ${ generalFareContainer }:nth-child(3) 
                    ${ currencyValue }`).text()) || 0;
                selectedOptionOnMobile = Insider.dom(`${ generalFareContainer + selected }:first ${ fareHeader } 
                    .ng-binding`).text();
                didSelectCurrentOption = selectedOptionOnMobile === 'Basic' || selectedOptionOnMobile === 'Value';
            }

            if (!Insider.storage.session.get(popupStorageName) && didSelectCurrentOption) {
                event.preventDefault();
                event.stopPropagation();

                if ($selectedOptionHeader.hasClass('basic') || selectedOptionOnMobile === 'Basic') {
                    priceDifference = valuePrice - selectedPrice;
                    recommendedOption = 'value';

                    self.createPopup();
                    self.setStoragePopupInfo(popupStorageName, true);
                } else if ($selectedOptionHeader.hasClass('value') || selectedOptionOnMobile === 'Value') {
                    priceDifference = extraPrice - selectedPrice;
                    recommendedOption = 'extra';

                    self.createPopup();
                    self.setStoragePopupInfo(popupStorageName, true);
                }
            }
        }, true);
    };

    self.createPopup = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.setCSS();
            self.buildHTML();
            self.setEvents();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.setStoragePopupInfo = (storageName, storageValue) => {
        Insider.storage.session.set({
            name: storageName,
            value: storageValue,
        });
    };

    self.reset = () => {
        Insider.dom(`${ selectors.overlay }, ${ selectors.style }`).remove();
    };

    self.setCSS = () => {
        const { overlay, popupContainer, popupTitle, popupServiceArea, popupButtons, popupButton, upgradeButton,
            closeButton } = selectors;
        const styleText =
        `${ overlay } {
            background-color: rgba(0,0,0,0.4);
            display: flex;
            justify-content: center;
            align-items:center;
            width: 100%;
            height: 100%;
            position: fixed;
            z-index: 9999999;
            top: 0px;
            left: 0px;
        }
        ${ popupContainer } {
            background-color: white;
            position: absolute;
            width: ${ isMobile ? '98%;' : '445px;' }
            height: 360;
            border: 0.1px solid gray;
            border-top: 6px solid #FF0041;
            box-shadow: 1px 1px 5px 2px rgb(0 0 255 / 20%);
            background-size: cover;
            justify-content: center;
            padding: 10px 0;
        }
        ${ popupTitle } {
            font-size: ${ isMobile ? '25px;' : '28px;' }
            color: #333332;
            text-align: center;
            width: 336px;
            margin: auto;
            margin-bottom: 17px;
            font-weight: 600;
        }
        ${ popupServiceArea }:nth-child(2) {
            margin: 7px 0 !important;
            text-align: center;
        }
        ${ popupServiceArea } {
            margin-left: 37px !important;
            height: 34px;
            padding: 0 12px 0px 12px;
            font-size: ${ isMobile ? '15.5px;' : '18px;' }
            font-weight: 500;
            color: #333332;
        }
        ${ popupServiceArea } img {
            width: 18px;
            height: 18px;
            margin-right: 10px;
            margin-top: -5px;
        }
        ${ popupButtons } {
            display: flex;
            margin-top: 15px;
            margin-bottom: 5px;
            padding: 0 17.5px;
        }
        ${ popupButton } {
            border-radius: 7px;
            color: white;
            font-weight: 500;
            font-size: ${ isMobile ? '12px;' : '14px;' }
            cursor: pointer;
            padding: 10px;
            width: 50%;
            margin: 0 7.5px;
            text-align: center;
        }
        ${ upgradeButton } {
            background-color: #FF0041;
        }
        ${ closeButton } {
            background-color: rgb(57, 69, 75);
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = () => {
        const currentCurrency = Insider.systemRules.call('getCurrency');
        const textConfig = {
            firstVariation: {
                value: {
                    titleText: `Fly with everything you need for just ${ currentCurrency } ${ priceDifference }`,
                    explainText: `Upgrade to Value fare for ${ currentCurrency } ${ priceDifference } and get`,
                    baggageText: '20/30/40 KG checked baggage',
                    mealText: 'Sandwich + water',
                    seatText: 'Free seat (row 8 onwards)',
                    flightModificationText: 'Free flight modification',
                    closeButtonText: 'I don\'t need it',
                    upgradeButtonText: 'Upgrade to Value fare'
                },
                extra: {
                    titleText: `Fly with everything you need for just ${ currentCurrency } ${ priceDifference }`,
                    explainText: `Upgrade to Extra fare for ${ currentCurrency } ${ priceDifference } and get`,
                    baggageText: '30/35/40 KG checked baggage',
                    mealText: 'Any meal of your choice',
                    seatText: 'Front row seat(s) with extra leg room',
                    flightModificationText: 'Free flight modification',
                    closeButtonText: 'I don\'t need it',
                    upgradeButtonText: 'Upgrade to Extra fare'
                }
            },
            secondVariation: {
                value: {
                    titleText: 'DON\'T MISS OUT!',
                    explainText: `Upgrade to Value fare for ${ currentCurrency } ${ priceDifference } and get`,
                    baggageText: 'Checked baggage',
                    mealText: 'Sandwich + water',
                    seatText: 'Free seat (row 8 onwards)',
                    flightModificationText: 'Free modification',
                    closeButtonText: 'I will pay more',
                    upgradeButtonText: 'Upgrade to Value & Save'
                },
                extra: {
                    titleText: 'DON\'T MISS OUT!',
                    explainText: `Upgrade to Extra fare for ${ currentCurrency } ${ priceDifference } and get`,
                    baggageText: 'Extra checked baggage',
                    mealText: 'Any meal of your choice',
                    seatText: 'Front row seat(s) with extra leg room',
                    flightModificationText: 'Free modification',
                    closeButtonText: 'I will pay more',
                    upgradeButtonText: 'Upgrade to Extra & Save'
                }
            }
        }[whichVariation][recommendedOption];

        const urlConfig = {
            baggageIconUrl: 'https://image.useinsider.com/airarabia/c396/MutHx8RmXXbWWA8udZJU1521970385.png',
            mealIconUrl: 'https://image.useinsider.com/airarabia/c396/VwKqpxZBIbVQCOUiBqI31521970451.png',
            seatIconUrl: 'https://image.useinsider.com/airarabia/c396/9s4R33waLmepfXjhSsxa1521970508.png',
            flightModificationIconUrl: 'https://image.useinsider.com/airarabia/c396/oEXwiChKWWsOHl8x7m1o1597044760.png'
        };

        const { overlay, popupContainer, join, popupTitle, popupServiceArea, popupButtons, popupButton, upgradeButton,
            closeButton } = classes;
        const { titleText, explainText, baggageText, mealText, seatText, flightModificationText, closeButtonText,
            upgradeButtonText } = textConfig;
        const { baggageIconUrl, mealIconUrl, seatIconUrl, flightModificationIconUrl } = urlConfig;

        const htmlText =
        `<div class="${ overlay }">
            <div class="${ popupContainer } ${ join }">
                <div class="${ popupTitle }">${ titleText }</div>
                <div class="${ popupServiceArea }">
                    <span>${ explainText }</span>
                </div>
                <div class="${ popupServiceArea }">
                    <img src="${ baggageIconUrl }">
                    <span>${ baggageText }</span>
                </div>
                <div class="${ popupServiceArea }">
                    <img src="${ mealIconUrl }">
                    <span>${ mealText }</span>
                </div>
                <div class="${ popupServiceArea }">
                    <img src="${ seatIconUrl }">
                    <span>${ seatText }</span>
                </div>
                <div class="${ popupServiceArea }">
                    <img src="${ flightModificationIconUrl }">
                    <span>${ flightModificationText }</span>
                </div>
                <div class="${ popupButtons }">
                    <div class="${ popupButton } ${ closeButton }">${ closeButtonText }</div>
                    <div class="${ popupButton } ${ upgradeButton }">${ upgradeButtonText }</div>
                </div>
            </div>
        </div>`;

        Insider.dom('body').append(htmlText);
    };

    self.setEvents = () => {
        const { closeButton, upgradeButton } = selectors;
        const { continueButton, generalFareContainer, fareHeader, optionMainSelector } = partnerSelectors;

        Insider.eventManager.once(`${ clickEventName }.close:click:${ variationId }`, closeButton, () => {
            self.reset();

            if (variationId === secondVariation) {
                Insider.dom(`${ continueButton } div`).click();
            }

            if (typeof Insider.__external.sendCustomGoal === 'function') {
                Insider.__external.sendCustomGoal(builderId, 5, true);
            } else {
                Insider.logger.log('sendCustomGoal is not a function');
            }
        });

        Insider.eventManager.once(`${ clickEventName }.upgrade:click:${ variationId }`, upgradeButton, () => {
            if (recommendedOption === 'value') {
                !isMobile ? ((Insider.dom(`${ fareHeader }.value ~ div:nth-child(3) .bundle-fare-label-text`) || {})
                    .nodes || [])[1].click()
                    : Insider.dom(`${ optionMainSelector } ${ generalFareContainer }:nth-child(2) 
                    .fare-and-services-mobile-select-section`).click();

                self.setStoragePopupInfo(upgradeStorageName, { value: true, extra: false });
            } else {
                !isMobile ? Insider.dom(`${ fareHeader }.extra ~ div:nth-child(3) .bundle-fare-label-text`).nodes[1]
                    .click()
                    : Insider.dom(`${ optionMainSelector } ${ generalFareContainer }:nth-child(3) 
                        .fare-and-services-mobile-select-section`).click();

                self.setStoragePopupInfo(upgradeStorageName, { value: false, extra: true });
            }

            Insider.eventManager.once(`DOMSubtreeModified.continue:button:loaded:${ variationId }`, continueButton,
                Insider.fns.debounce(() => {
                    Insider.dom(`${ continueButton } div`).click();

                    self.reset();

                    window.scrollTo(0, 0);
                }, 200));
        });
    };

    self.init();
})({});

false;
/* OPT-110660 END */