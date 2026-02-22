/* OPT-136427 START */
((self) => {
    'use strict';

    const builderId = {
        web: 3948,
        mobile: 3947,
        tablet: 3946
    }[Insider.browser.getPlatform()];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const wrapperSelector = '.economy_value_div.fare1.fare_option.ng-star-inserted';
    let notFareFlightCounter = 0;

    const selectors = {
        loadingElement: '.loading',
        flightTypeText: '.journeyfare_fromtext',
        popUpContinue: '.btn.btn-primary.popup_continue_btn.are_you_sure_btn',
        flightDestinationWrap: '.destination_wrap.flight_destination_wrap',
        flightFareType: '.flight_fare_type',
        /* OPT-148085 START */
        passengersDoneButton: '.btn.btn-primary.botton-Ok',
        letsFlyButton: '.lets_fly_button'
        /* OPT-148085 END */
    };

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.checkFlights();
            self.checkEditFlights();
            self.setEvent();

            Insider.dom(selectors.passengersDoneButton).addClass(`sp-custom-${ variationId }-1`);
        }
    };

    self.checkFlights = () => {
        Insider.fns.onElementLoaded('.message-popup.skipselection_seat_skip', () => {
            self.clickPopUp();

            Insider.fns.onElementLoaded(selectors.loadingElement, () => {
                self.clickContinue();
            }).listen();
        }).listen();

        Insider.fns.onElementLoaded(selectors.loadingElement, () => {
            Insider.dom(selectors.flightTypeText).nodes.forEach((flightOption) => {
                const $flightType = Insider.dom(flightOption);

                if ($flightType.text().indexOf('+') > -1 || $flightType.text().indexOf('premium') > -1) {
                    notFareFlightCounter++;
                }

                if (notFareFlightCounter === Insider.dom(selectors.flightTypeText).length) {
                    self.clickContinue();
                }
            });
        }).listen();
    };

    self.clickPopUp = () => {
        Insider.dom(selectors.popUpContinue).click();
    };

    self.clickContinue = () => {
        if (Insider.dom(selectors.flightDestinationWrap).length === Insider.dom(selectors.flightFareType).length) {

            const elementChecker = setInterval(() => {
                const loadingElementExists = Insider.dom(selectors.loadingElement).exists();

                if (loadingElementExists === false) {
                    setTimeout(() => {
                        Insider.dom('.btn.btn-primary.btn-lg.btn-wide.ng-star-inserted').click();
                    }, 100);

                    clearInterval(elementChecker);
                }
            }, 500);
        }
    };

    self.checkEditFlights = () => {
        Insider.fns.onElementLoaded('.fare_edit_icon', () => {
            self.clickContinue();
        }).listen();
    };

    self.setEvent = () => {
        const { letsFlyButton, passengersDoneButton } = selectors; /* OPT-148085 */

        Insider.eventManager.once(`click.fare:flight:'${ variationId }`, wrapperSelector, () => {
            Insider.fns.onElementLoaded(selectors.popUpContinue, () => {
                self.clickPopUp();
            }).listen();
        });

        /* OPT-148085 START */
        Insider.eventManager.once(`click.passengers:select:${ variationId }`, passengersDoneButton, () => {
            Insider.dom(letsFlyButton).click();
        });
        /* OPT-148085 END */

    };

    self.init();
})({});

true;
/* OPT-136427 END */