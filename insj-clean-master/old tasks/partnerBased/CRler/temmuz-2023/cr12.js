/* OPT-128962 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 620 : 619;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const selectors = {
        departure: '.styles__ContainerWrapper-sc-1kpaoz7-0 [placeholder*="Busque"]:eq(0), .styles__ContainerWrapper-sc-1kpaoz7-0 [placeholder*="Cidade"]:eq(0)',
        arrival: '.styles__ContainerWrapper-sc-1kpaoz7-0 [placeholder*="Busque"]:eq(1), .styles__ContainerWrapper-sc-1kpaoz7-0 [placeholder*="Cidade"]:eq(1)',
        flightSearchSectionError: '.styles__ContainerWrapper-sc-1kpaoz7-0 .error',
        businessVerticalTitle: 'nav .SlidingUderline_Item.SlidingUderline_Item--active',
        totalPassengersNumber: '.styles__ContainerWrapper-sc-1kpaoz7-0 .MuiFormControl-root:contains(Passageiros) input',
        scorePaymentOption: '.MuiFormControlLabel-root:contains(Pontos) [name="123-radio-buttons-group"]',
        passengerNumbersSection: '.styles__CounterWrapper-sc-1udsyfy-0, .styles__Container-sc-e5jkzi-0, .styles__ClassesWrapper-sc-1xwl39-6, div.MuiDrawer-paper',
        adultPassengersNumber: '.styles__PassengersContainer-sc-1xwl39-0:contains(Adult) > div.styles__CounterWrapper-sc-1udsyfy-0, .styles__PassengersWrapper-sc-1ixwlgn-1:contains(Adult) .styles__CounterWrapper-sc-1udsyfy-0',
        childrenPassengersNumber: '.styles__PassengersContainer-sc-1xwl39-0:contains(Crian) > div.styles__CounterWrapper-sc-1udsyfy-0, .styles__PassengersWrapper-sc-1ixwlgn-1:contains(Crian) .styles__CounterWrapper-sc-1udsyfy-0',
        babyPassengersNumber: '.styles__PassengersContainer-sc-1xwl39-0:contains(Beb) > div.styles__CounterWrapper-sc-1udsyfy-0, .styles__PassengersWrapper-sc-1ixwlgn-1:contains(Beb) .styles__CounterWrapper-sc-1udsyfy-0',
        cabineClassText: '.styles__ClassesWrapper-sc-1xwl39-6:contains(Clas) label:has(input:checked) span.MuiTypography-root, .styles__Container-sc-15d8sbz-0:contains(Clas) label:has(input:checked)',
        searchButton: '.styles__ContainerWrapper-sc-1kpaoz7-0 .MuiButton-text',
        startDate: '.styles__BaseWrapper-sc-183adiw-2 .DateInput_input_1:eq(0), .SingleDatePickerInput .DateInput_input_1, input#txtCarOutboundDate',
        endDate: '.styles__BaseWrapper-sc-183adiw-2 .DateInput_input_1:eq(1), input#txtCarInboundDate',
        datePicker: '.SingleDatePicker_picker, .DateRangePicker_picker',
        oneWayButton: '.MuiButton-label:contains(Somente ida)',
        packageAdult: '.styles__CounterWrapper-sc-1sskza2-0:contains(Adultos) .styles__TextWrapper-sc-1udsyfy-2:first',
        packageMinor: '.styles__CounterWrapper-sc-1sskza2-0:contains(Menores) .styles__TextWrapper-sc-1udsyfy-2:first',
        packagePopupRow: '.styles__CounterWrapper-sc-1sskza2-0',
    };
    const storageNames = {
        popup: 'ins-passenger-detail-popup-128962',
        searchFlight: 'ins-needed-search-flight-information-128962',
        searchHotel: 'ins-needed-search-hotel-information-128962',
        dates: 'ins-selected-dates-128962',
        packagePopupNumber: 'ins-user-row-numbers-package-128962'
    };
    const eventType = isMobile ? 'touchend' : 'click';
    const goalIds = {
        web: {
            flight: 7,
            hotel: 8,
        },
        mobile: {
            flight: 9,
            hotel: 10,
        }
    }[Insider.browser.getPlatform()];

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.sendFlightEvent();
            self.saveFlightInformations();
            self.sendHotelEvent();
            self.saveHotelInformations();
        }
    };

    self.sendFlightEvent = () => {
        setTimeout(() => {
            if (Insider.fns.hasParameter('123milhas.com/v2/busca?')) {
                const searchFlightInformation = Insider.storage.localStorage.get(storageNames.searchFlight) || {};
                const { departure_city, departure_airport_name, departure_airport_code, arrival_city,
                    arrival_airport_code, arrival_airport_name, departure, arrival, start_date, end_date,
                    business_vertical, score_payment_option, total_passengers_number, adult_passengers_number,
                    children_passengers_number, baby_passengers_number, cabine_class } = searchFlightInformation;

                self.trackEvent({
                    event_name: 'search_result_flight',
                    event_params: {
                        custom: {
                            departure_city,
                            departure_airport_name,
                            departure_airport_code,
                            arrival_city,
                            arrival_airport_name,
                            arrival_airport_code,
                            departure,
                            arrival,
                            start_date,
                            end_date,
                            business_vertical,
                            score_payment_option,
                            total_passengers_number,
                            adult_passengers_number,
                            children_passengers_number,
                            baby_passengers_number,
                            cabine_class,
                            search_result_flight_url: ((window.location.href || '').split('search_id') || [])[0],
                        }
                    }
                });

                self.sendCustomGoal(goalIds.flight);

                Insider.campaign.custom.show(variationId);
            }

        }, 2000);
    };

    self.saveFlightInformations = () => {
        const { departure, arrival, flightSearchSectionError, businessVerticalTitle, totalPassengersNumber,
            scorePaymentOption, passengerNumbersSection, adultPassengersNumber, childrenPassengersNumber,
            babyPassengersNumber, cabineClassText, searchButton, startDate, endDate, datePicker,
            oneWayButton } = selectors;
        const { popup, searchFlight, dates } = storageNames;

        Insider.fns.onElementLoaded(startDate, () => {
            setTimeout(() => {
                self.setStorage({
                    storageName: dates,
                    valueInformation: {
                        startDate: self.getDateValue(Insider.dom(startDate).val()),
                        endDate: self.getDateValue(Insider.dom(endDate).val()),
                    }
                });
            }, 1000);
        }).listen();

        Insider.eventManager.once(`${ eventType }.click:dates:128962`, `${ datePicker }, ${ oneWayButton }`, () => {
            setTimeout(() => {
                self.setStorage({
                    storageName: dates,
                    valueInformation: {
                        startDate: self.getDateValue(Insider.dom(startDate).val()),
                        endDate: self.getDateValue(Insider.dom(endDate).val()),
                    }
                });
            }, 500);
        });

        Insider.eventManager.once(`${ eventType }.button:passengers:128962`, passengerNumbersSection, () => {
            self.setStorage({
                storageName: popup,
                valueInformation: {
                    adult: Number(Insider.dom(adultPassengersNumber).text()) || 1,
                    children: Number(Insider.dom(childrenPassengersNumber).text()) || 0,
                    baby: Number(Insider.dom(babyPassengersNumber).text()) || 0,
                    cabine: Insider.dom(cabineClassText).text(),
                }
            });
        });

        Insider.fns.onElementLoaded(passengerNumbersSection, () => {
            setTimeout(() => {
                self.setStorage({
                    storageName: popup,
                    valueInformation: {
                        adult: Number(Insider.dom(adultPassengersNumber).text()) || 1,
                        children: Number(Insider.dom(childrenPassengersNumber).text()) || 0,
                        baby: Number(Insider.dom(babyPassengersNumber).text()) || 0,
                        cabine: Insider.dom(cabineClassText).text(),
                    }
                });
            }, 500);
        }).listen();

        if (Insider.dom(businessVerticalTitle).text() === 'Voos') {
            Insider.eventManager.once(`${ eventType }.button:search:128962`, searchButton, () => {
                const passengerPopupDetails = Insider.storage.localStorage.get(popup) || {};

                if (!Insider.dom(flightSearchSectionError).exists()) {
                    setTimeout(() => {
                        const getCityInfo = (direction) => {
                            const index = direction === 'departure' ? 0 : 1;
                            const [city, airportInput] =
                            ((Insider.dom(Insider.dom('input[placeholder="Busque por aeroporto"]').
                                getNode(index)).val() || '').trim() || '').split(' - ');
                            let airport = ((airportInput || '').split(' (') || [])[0];
                            const airportCode = ((((airportInput || '').split(' (') || [])[1] || '' )
                                .split(')') || [])[0];

                            if (!airportCode) {
                                const [newCity, newAirportInput] = (city || '').split(' ');
                                const newAirportCode = (((((newAirportInput || '').split('(') || [])[1] || '')
                                    .split(')')) || [])[0];

                                return [newCity, '', newAirportCode];
                            }

                            if (airport.toLowerCase() === 'todos os aeroportos') {
                                airport = '';
                            }

                            return [city, airport, airportCode];
                        };

                        const [departureCity, departureAirport, departureAirportCode] = getCityInfo('departure');
                        const [arrivalCity, arrivalAirport, arrivalAirportCode] = getCityInfo('arrival');
                        const totalPassengerText = Insider.dom(totalPassengersNumber).val() || '';
                        const cabineText = totalPassengerText.includes(',')
                            ? totalPassengerText.split(',').pop().trim() : '';

                        self.setStorage({
                            storageName: searchFlight,
                            valueInformation: {
                                departure_city: departureCity,
                                departure_airport_name: departureAirport,
                                departure_airport_code: departureAirportCode,
                                arrival_city: arrivalCity,
                                arrival_airport_name: arrivalAirport,
                                arrival_airport_code: arrivalAirportCode,
                                departure: Insider.dom(departure).val() || '',
                                arrival: Insider.dom(arrival).val() || '',
                                start_date: (Insider.storage.localStorage.get(dates) || {}).startDate,
                                end_date: (Insider.storage.localStorage.get(dates) || {}).endDate,
                                business_vertical: Insider.dom(businessVerticalTitle).text(),
                                score_payment_option: Insider.dom(scorePaymentOption).checked().exists(),
                                total_passengers_number: Number(totalPassengerText.split(' ')[0]),
                                adult_passengers_number: passengerPopupDetails['adult'] || 1,
                                children_passengers_number: passengerPopupDetails['children'] || 0,
                                baby_passengers_number: passengerPopupDetails['baby'] || 0,
                                cabine_class: passengerPopupDetails['cabine'] || cabineText,
                            }
                        });
                    }, 50);
                }
            });
        }
    };

    self.sendHotelEvent = () => {
        setTimeout(() => {
            if (Insider.fns.hasParameter('123milhas.com/hoteis?')) {
                const searchHotelInformation = Insider.storage.localStorage.get(storageNames.searchHotel) || {};
                const { arrival, start_date, end_date, business_vertical, total_guests_number, adult_guests_number,
                    children_guests_number } = searchHotelInformation;

                self.trackEvent({
                    event_name: 'search_result_hotels',
                    event_params: { custom: {
                        arrival,
                        start_date,
                        end_date,
                        business_vertical,
                        total_guests_number,
                        adult_guests_number,
                        children_guests_number,
                        search_result_hotels_url: ((window.location.href || '').split('search_id') || [])[0],
                    }},
                });

                self.sendCustomGoal(goalIds.hotel);

                Insider.campaign.custom.show(variationId);
            }
        }, 2000);
    };

    self.saveHotelInformations = () => {
        const { businessVerticalTitle, flightSearchSectionError, searchButton, packageAdult, packageMinor,
            packagePopupRow, departure, startDate, endDate, datePicker, oneWayButton } = selectors;
        const { searchHotel, packagePopupNumber, dates } = storageNames;

        if (Insider.dom(businessVerticalTitle).text() === 'Hotéis') {
            Insider.fns.onElementLoaded(startDate, () => {
                setTimeout(() => {
                    self.setStorage({
                        storageName: dates,
                        valueInformation: {
                            startDate: self.getDateValue(Insider.dom(startDate).val()),
                            endDate: self.getDateValue(Insider.dom(endDate).val()),
                        }
                    });
                }, 1000);
            }).listen();

            Insider.eventManager.once(`${ eventType }.click:dates:hotel:128962`,
                `${ datePicker }, ${ oneWayButton }`, () => {
                    setTimeout(() => {
                        self.setStorage({
                            storageName: dates,
                            valueInformation: {
                                startDate: self.getDateValue(Insider.dom(startDate).val()),
                                endDate: self.getDateValue(Insider.dom(endDate).val()),
                            }
                        });
                    }, 500);
                });

            Insider.fns.onElementLoaded(packageAdult, () => {
                setTimeout(() => {
                    self.setStorage({
                        storageName: packagePopupNumber,
                        valueInformation: {
                            adult: Number(Insider.dom(packageAdult).text()) || 2,
                            minor: Number(Insider.dom(packageMinor).text()) || 0,
                        }
                    });
                }, 500);
            }).listen();

            Insider.eventManager.once(`${ eventType }.input:package:128962`, packagePopupRow, () => {
                setTimeout(() => {
                    self.setStorage({
                        storageName: packagePopupNumber,
                        valueInformation: {
                            adult: Number(Insider.dom(packageAdult).text()) || 2,
                            minor: Number(Insider.dom(packageMinor).text()) || 0,
                        }
                    });
                }, 500);
            });

            Insider.eventManager.once(`${ eventType }.button:search:package:hotels:128962`, searchButton, () => {
                const popupPackageDetails = Insider.storage.localStorage.get(packagePopupNumber) || {};
                const packageInformations = {
                    departure: Insider.dom(departure).val() || '',
                    start_date: (Insider.storage.localStorage.get(dates) || {}).startDate || '',
                    end_date: (Insider.storage.localStorage.get(dates) || {}).endDate || '',
                    business_vertical: Insider.dom(businessVerticalTitle).text(),
                    total_passengers_number: (popupPackageDetails.adult + popupPackageDetails.minor) || 1,
                    adult_passengers_number: popupPackageDetails.adult || 1,
                    children_passengers_number: popupPackageDetails.minor || 0,
                };

                if (!Insider.dom(flightSearchSectionError).exists()) {
                    self.setStorage({
                        storageName: searchHotel,
                        valueInformation: {
                            arrival: packageInformations.departure,
                            start_date: packageInformations.start_date,
                            end_date: packageInformations.end_date,
                            business_vertical: packageInformations.business_vertical,
                            total_guests_number: packageInformations.total_passengers_number,
                            adult_guests_number: packageInformations.adult_passengers_number,
                            children_guests_number: packageInformations.children_passengers_number,
                        }
                    });
                }
            });
        }
    };

    self.trackEvent = (eventObject) => {
        eventObject['event_params']['timestamp'] = `${ (new Date()).toISOString().split('.')[0] }Z`;

        Insider.track('events', [eventObject]);
    };

    self.sendCustomGoal = (goalId) => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
        }
    };

    self.setStorage = (config) => {
        Insider.storage.localStorage.set({
            name: config.storageName,
            value: config.valueInformation,
            expires: config.expireNumber || 30
        });
    };

    self.getDateValue = (selectedDate) => {
        const dateValues = (selectedDate || '').split('/');
        const year = dateValues[2] && dateValues[2].includes('20') ? dateValues[2] : `20${ dateValues[2] }`;
        let orderedValues = 0;

        dateValues.length === 3 && (orderedValues = [year, dateValues[1], dateValues[0]].join('-'));

        return dateValues.length === 3 ? `${ (new Date(orderedValues)).toISOString().split('.')[0] }Z` : '';
    };

    self.init();
})({});

false;
/* OPT-128962 END */