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

    const classes = {
        loadingElement: '.loading',
        flightTypeText: '.journeyfare_fromtext',
        popUpContinue: '.btn.btn-primary.popup_continue_btn.are_you_sure_btn'
    };

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.checkFlights();
            self.checkEditFlights();
            self.setEvent();
        }
    };

    self.checkFlights = () => {
        Insider.fns.onElementLoaded('.message-popup.skipselection_seat_skip', () => {
            self.clickPopUp();

            Insider.fns.onElementLoaded(classes.loadingElement, () => {
                self.clickContinue();
            }).listen();
        }).listen();

        Insider.fns.onElementLoaded(classes.loadingElement, () => {
            Insider.dom(classes.flightTypeText).nodes.forEach((flightOption) => {
                const $flightType = Insider.dom(flightOption);

                if ($flightType.text().indexOf('+') > -1 || $flightType.text().indexOf('premium') > -1) {
                    notFareFlightCounter++;
                }

                if (notFareFlightCounter === Insider.dom(classes.flightTypeText).length) {
                    self.clickContinue();
                }
            });
        }).listen();
    };

    self.clickPopUp = () => {
        Insider.dom(classes.popUpContinue).click();
    };

    self.clickContinue = () => {
        const elementChecker = setInterval(() => {
            const loadingElementExists = Insider.dom(classes.loadingElement).exists();

            if (loadingElementExists === false) {
                setTimeout(() => {
                    Insider.dom('.btn.btn-primary.btn-lg.btn-wide.ng-star-inserted').click();
                }, 100);

                clearInterval(elementChecker);
            }
        }, 500);
    };

    self.checkEditFlights = () => {
        Insider.fns.onElementLoaded('.fare_edit_icon', () => {
            self.clickContinue();
        }).listen();
    };

    self.setEvent = () => {
        Insider.eventManager.once(`click.fare:flight:'${ variationId }`, wrapperSelector, () => {
            Insider.fns.onElementLoaded(classes.popUpContinue, () => {
                self.clickPopUp();
            }).listen();
        });
    };

    self.init();
})({});

true;
/* OPT-136427 END */