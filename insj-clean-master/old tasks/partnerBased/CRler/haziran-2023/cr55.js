/* OPT-119124 START */
Insider.__external.changeLocationConfig = function (options) {
    var activeVariationId = Insider.campaign.userSegment.segments[options.builderId];

    if (!activeVariationId) {
        return false;
    }

    function changeLocation(variationId) {
        var camp = Insider.campaign.get(variationId) || {};
        var ps = camp.pageSettings || camp.ps || {};
        var locationConfig = ps.locationConfig || {};

        if (options.selectedElement) {
            locationConfig.selectedElement = options.selectedElement;
        }

        if (options.insertAction) {
            locationConfig.insertAction = options.insertAction;
        }
    }

    Insider.campaign.isControlGroup(activeVariationId)
        ? changeLocation(Insider.campaign.getFirstVariationByBuilderId(options.builderId).vi)
        : changeLocation(activeVariationId);

    return true;
};
/* OPT-119124 END */

/* OPT-119603 START */
Insider.__external.ajaxListener = (callback) => {
    'use strict';

    const oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob'
                && this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(url, this.response, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};
/* OPT-119603 END */

/* OPT-119538 START */
((self) => {
    'use strict';

    const eventType = Insider.browser.isDesktop() ? 'mousedown' : 'touchend';
    let businessVerticalName = '';

    const selectors = {
        departure: '.styles__ContainerWrapper-sc-1kpaoz7-0 [placeholder*="Busque"]:eq(0), .styles__ContainerWrapper-sc-1kpaoz7-0 [placeholder*="Cidade"]:eq(0)',
        arrival: '.styles__ContainerWrapper-sc-1kpaoz7-0 [placeholder*="Busque"]:eq(1), .styles__ContainerWrapper-sc-1kpaoz7-0 [placeholder*="Cidade"]:eq(1)',
        startDate: '.styles__BaseWrapper-sc-183adiw-2 .DateInput_input_1:eq(0), .SingleDatePickerInput .DateInput_input_1, input#txtCarOutboundDate', /* OPT-124403 */
        endDate: '.styles__BaseWrapper-sc-183adiw-2 .DateInput_input_1:eq(1), input#txtCarInboundDate', /* OPT-124403 */
        businessVerticalTitle: 'nav .SlidingUderline_Item.SlidingUderline_Item--active',
        scorePaymentOption: '.MuiFormControlLabel-root:contains(Pontos) [name="123-radio-buttons-group"]',
        totalPassengersNumber: '.styles__ContainerWrapper-sc-1kpaoz7-0 .MuiFormControl-root:contains(Passageiros) input',
        adultPassengersNumber: '.styles__PassengersContainer-sc-1xwl39-0:contains(Adult) > div.styles__CounterWrapper-sc-1udsyfy-0, .styles__PassengersWrapper-sc-1ixwlgn-1:contains(Adult) .styles__CounterWrapper-sc-1udsyfy-0',
        childrenPassengersNumber: '.styles__PassengersContainer-sc-1xwl39-0:contains(Crian) > div.styles__CounterWrapper-sc-1udsyfy-0, .styles__PassengersWrapper-sc-1ixwlgn-1:contains(Crian) .styles__CounterWrapper-sc-1udsyfy-0',
        babyPassengersNumber: '.styles__PassengersContainer-sc-1xwl39-0:contains(Beb) > div.styles__CounterWrapper-sc-1udsyfy-0, .styles__PassengersWrapper-sc-1ixwlgn-1:contains(Beb) .styles__CounterWrapper-sc-1udsyfy-0',
        cabineClassText: '.styles__ClassesWrapper-sc-1xwl39-6:contains(Clas) label:has(input:checked) span.MuiTypography-root, .styles__Container-sc-15d8sbz-0:contains(Clas) label:has(input:checked)',
        searchButton: '.styles__ContainerWrapper-sc-1kpaoz7-0 .MuiButton-text',
        passengerNumbersSection: '.styles__CounterWrapper-sc-1udsyfy-0, .styles__Container-sc-e5jkzi-0, .styles__ClassesWrapper-sc-1xwl39-6, div.MuiDrawer-paper', /* OPT-121333 */
        blogMilhas: 'nav > a[href*="blog"], nav .nav-header__item a[href*="blog"]',
        fidelidadeBanner: 'main a[href*="123fidelidade"].styles__BannerCompraPontosContainer-sc-14vdd0k-0',
        hotMilhasBanner: 'main a[href*="hotmilhas"].styles__BannerContainer-sc-1dsnnws-0',
        conexaoBanner: 'main a[href*="conexao123"].styles__BannerContainer-sc-ic68se-0',
        whatsappBanner: '.banner-concierge-service button, a[href*="api.whatsapp.com/send"]', /* OPT-121333 */
        accessButton: '.styles__DropdownContainer-sc-1tgnow7-0 [href*="login"], .styles__Container-sc-15d8sbz-0 [href*="login"]',
        ordersButton: '.styles__DropdownContainer-sc-1tgnow7-0 [href*="usuario/pedidos"], .MuiPaper-root [href*="usuario/pedidos"]',
        purchaseScoreButton: '.MuiPaper-root [href="https://123fidelidade.com/compra-de-pontos"]',
        callSupportButton: '.MuiPaper-root [href="https://123milhas.custhelp.com/app"]',
        sellScoreButton: '.MuiPaper-root [href*="https://www.hotmilhas.com.br"]:contains(Vender)',
        conexao123Button: '.MuiPaper-root [href="/blog"]',
        signupButton: '.styles__Wrapper-sc-1tr4i5t-1 [href*="/registrar"]',
        logoutButton: 'a[href="/sair"]',
        milhasRegisterError: '.register-form .form-group.has-error',
        milhasRegisterButton: '.register-form .btn-register:not([disabled="disabled"])',
        goCheckoutButton: '#checkout-button-generate-order',
        cartFormError: '.form-groups--themed .field-group__form-control--invalid:visible',
        cartLabelInputError: 'custom-checkbox-item .custom-checkbox-item__checkbox-item--invalid~.custom-checkbox-item__custom-checkbox-icon:visible',
        reimbursementHour: '.refund-guaranteed__button-container.input-selected:has(.refund-guaranteed__button__cost-text) .theme-text--head-2',
        twinButtons: '.checkout-confirmation-section__twin-buttons button',
        travelInsuranceSelected: '#create-order-with-insurance',
        flightFlexibilityBanner: 'a.promo-flights-banner',
        /* OPT-121333 START */
        flightSearchSectionError: '.styles__ContainerWrapper-sc-1kpaoz7-0 .error',
        datePicker: '.SingleDatePicker_picker, .DateRangePicker_picker',
        oneWayButton: '.MuiButton-label:contains(Somente ida)',
        /* OPT-121333 END */
        /* OPT-124403 START */
        packageAdult: '.styles__CounterWrapper-sc-1sskza2-0:contains(Adultos) .styles__TextWrapper-sc-1udsyfy-2:first',
        packageMinor: '.styles__CounterWrapper-sc-1sskza2-0:contains(Menores) .styles__TextWrapper-sc-1udsyfy-2:first',
        packagePopupRow: '.styles__CounterWrapper-sc-1sskza2-0',
        passiveBusinessVerticalTitle: 'nav .SlidingUderline_Item:not(.SlidingUderline_Item--active)',
        busPassengerNumberInput: '.MuiFormControl-root.style__StyledFormControl-sc-1f0jr29-0 input',
        activeOneWaySection: '.bOWMtQ .MuiButton-label:contains(Somente ida)',
        carStartHour: '#car_outbound_time:not(:contains(Hora))',
        carEndHour: '#car_inbound_time:not(:contains(Hora))',
        /* OPT-124403 END */
        /* OPT-126449 START */
        fidelidadeFirstLoginPageHeader: '.MuiPaper-root .jxABwl img[alt="123 Fidelidade"]',
        fidelidadeCadastroButton: '.cUoAsA a[href="/cadastro/autenticacao"]',
        fidelidadeSignupPage4: '.SignUpstyles__SignUpPageStyles-sc-hmn4kn-0:has(.stepper-card .step-circle.active p:contains(4))',
        fidelidadeSignupLastButton: '.SignUpstyles__SignUpPageStyles-sc-hmn4kn-0:has(.stepper-card .step-circle.active p:contains(4)) [data-cy="baseButton"]:not(.button-disabled)',
        fidelidadeSignupSuccessMobile: '.SignUpstyles__SignUpPageStyles-sc-hmn4kn-0:has(img[src="/assets/icons/check_circle_green.svg"]) [data-cy="Reenviar email"]',
        /* OPT-126449 END */
    };

    const storageNames = {
        popup: 'ins-passenger-detail-popup-119538',
        login: 'ins-user-logged-in-119538',
        register: 'ins-register-filled-119538',
        dates: 'ins-selected-dates-121333', /* OPT-121333 */
        packagePopupNumber: 'ins-user-row-numbers-package-124403', /* OPT-124403 */
    };

    self.init = () => {
        self.setEvents();
        self.setGeneralClicks();
    };

    self.setEvents = () => {
        const { departure, arrival, startDate, endDate, businessVerticalTitle, scorePaymentOption,
            totalPassengersNumber, adultPassengersNumber, childrenPassengersNumber, babyPassengersNumber,
            cabineClassText, searchButton, passengerNumbersSection, logoutButton, milhasRegisterButton,
            milhasRegisterError, goCheckoutButton, cartFormError, cartLabelInputError,
            reimbursementHour, twinButtons, flightSearchSectionError, datePicker, oneWayButton,
            packageAdult, packageMinor, packagePopupRow, passiveBusinessVerticalTitle,
            busPassengerNumberInput, activeOneWaySection, carStartHour, carEndHour,
            /* OPT-126449 START */
            fidelidadeFirstLoginPageHeader, fidelidadeCadastroButton, fidelidadeSignupPage4, fidelidadeSignupLastButton,
            fidelidadeSignupSuccessMobile } = selectors;
        /* OPT-126449 END */
        const { popup, login, register, dates, packagePopupNumber } = storageNames;

        /* OPT-124403 START */
        let isAllValuesExists = false;

        Insider.eventManager.once(`${ eventType }.click:vertical:124403`, passiveBusinessVerticalTitle, () => {
            setTimeout(() => {
                self.setEvents();
            }, 500);
        });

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

        Insider.eventManager.once(`${ eventType }.click:dates:124403`, `${ datePicker }, ${ oneWayButton }`, () => {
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
        /* OPT-124403 END */

        Insider.eventManager.once(`${ eventType }.button:passengers:119538`, passengerNumbersSection, () => {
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

        if (Insider.dom(businessVerticalTitle).text() === 'Voos' /* OPT-121333 */
            || Insider.dom(businessVerticalTitle).text() === 'Ônibus') { /* OPT-124403 */
            Insider.eventManager.once(`${ eventType }.button:search:119538`, searchButton, () => {
                const passengerPopupDetails = Insider.storage.localStorage.get(popup) || {};

                if (!Insider.dom(flightSearchSectionError).exists() &&
                    Insider.dom(businessVerticalTitle).text() === 'Voos') {
                    setTimeout(() => {
                        const totalPassengerText = Insider.dom(totalPassengersNumber).val() || '';
                        const cabineText = totalPassengerText.includes(',')
                            ? totalPassengerText.split(',').pop().trim() : '';

                        self.trackEvent({
                            event_name: 'search_result_flight', /* OPT-121333 */
                            event_params: {
                                custom: { /* OPT-125808 */
                                    departure: Insider.dom(departure).val() || '',
                                    arrival: Insider.dom(arrival).val() || '',
                                    /* OPT-121333 START */
                                    start_date: (Insider.storage.localStorage.get(dates) || {}).startDate,
                                    end_date: (Insider.storage.localStorage.get(dates) || {}).endDate,
                                    /* OPT-121333 END */
                                    business_vertical: Insider.dom(businessVerticalTitle).text(),
                                    score_payment_option: Insider.dom(scorePaymentOption).checked().exists(),
                                    total_passengers_number: Number(totalPassengerText.split(' ')[0]),
                                    adult_passengers_number: passengerPopupDetails['adult'] || 1,
                                    children_passengers_number: passengerPopupDetails['children'] || 0,
                                    baby_passengers_number: passengerPopupDetails['baby'] || 0,
                                    cabine_class: passengerPopupDetails['cabine'] || cabineText, /* OPT-121333 */
                                }
                            }
                        });
                    }, 50);
                } else if (!Insider.dom(flightSearchSectionError).exists() && /* OPT-124403 START */
                    Insider.dom(businessVerticalTitle).text() === 'Ônibus') {
                    const busInformations = {
                        departure: Insider.dom(departure).val() || '',
                        arrival: Insider.dom(arrival).val() || '',
                        start_date: (Insider.storage.localStorage.get(dates) || {}).startDate,
                        end_date: (Insider.storage.localStorage.get(dates) || {}).endDate,
                        business_vertical: Insider.dom(businessVerticalTitle).text(),
                        total_passengers_number: Number(Insider.dom(busPassengerNumberInput).val() || 1),
                        adult_passengers_number: Number(Insider.dom(busPassengerNumberInput).val() || 1),
                    };

                    const isAllValuesTrue = Object.values(busInformations).every((value, index) => {
                        if (Insider.dom(activeOneWaySection).exists() && index === 3) {
                            return true;
                        }

                        return !!value;
                    });

                    if (isAllValuesTrue) {
                        self.trackEvent({
                            event_name: 'search_result_bus',
                            event_params: {
                                /* OPT-125808 START */
                                custom: {
                                    departure: busInformations.departure,
                                    arrival: busInformations.arrival,
                                    start_date: busInformations.start_date,
                                    end_date: busInformations.end_date,
                                    business_vertical: busInformations.business_vertical,
                                    total_passengers_number: busInformations.total_passengers_number,
                                    adult_passengers_number: busInformations.adult_passengers_number,
                                }
                                /* OPT-125808 END */
                            }
                        });
                    }
                }
            });
        } else if (Insider.dom(businessVerticalTitle).text() === 'Pacotes' ||
            Insider.dom(businessVerticalTitle).text() === 'Hotéis') {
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

            Insider.eventManager.once(`${ eventType }.input:package:124403`, packagePopupRow, () => {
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

            Insider.eventManager.once(`${ eventType }.button:search:package:124403`, searchButton, () => {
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

                isAllValuesExists = Object.values(packageInformations).every((value) => value.toString().length);
                const arrivalValue = Insider.dom(arrival).val() || '';

                if (!Insider.dom(flightSearchSectionError).exists() &&
                    Insider.dom(businessVerticalTitle).text() === 'Pacotes' && isAllValuesExists && arrivalValue) {
                    packageInformations.arrival = arrivalValue;

                    self.trackEvent({
                        event_name: 'search_result_package',
                        event_params: {
                            /* OPT-125808 START */
                            custom: {
                                departure: packageInformations.departure,
                                arrival: packageInformations.arrival,
                                start_date: packageInformations.start_date,
                                end_date: packageInformations.end_date,
                                business_vertical: packageInformations.business_vertical,
                                total_passengers_number: (popupPackageDetails.adult + popupPackageDetails.minor) || 2,
                                adult_passengers_number: popupPackageDetails.adult || 2,
                                children_passengers_number: packageInformations.children_passengers_number,
                            }
                            /* OPT-125808 END */
                        }
                    });
                } else if (!Insider.dom(flightSearchSectionError).exists() &&
                    Insider.dom(businessVerticalTitle).text() === 'Hotéis' && isAllValuesExists) {
                    self.trackEvent({
                        event_name: 'search_result_hotels',
                        event_params: {
                            /* OPT-125808 START */
                            custom: {
                                arrival: packageInformations.departure,
                                start_date: packageInformations.start_date,
                                end_date: packageInformations.end_date,
                                business_vertical: packageInformations.business_vertical,
                                total_guests_number: packageInformations.total_passengers_number,
                                adult_guests_number: packageInformations.adult_passengers_number,
                                children_guests_number: packageInformations.children_passengers_number,
                            }
                            /* OPT-125808 END */
                        }
                    });
                }
            });
        } else if (Insider.dom(businessVerticalTitle).text() === 'Carros' || Insider.fns.hasParameter('/carros')) {
            Insider.eventManager.once(`${ eventType }.button:car:search:124403`, searchButton, () => {
                const carInformations = {
                    departure: Insider.dom(departure).val() || '',
                    arrival: Insider.dom(arrival).val() || '',
                    start_date: (Insider.storage.localStorage.get(dates) || {}).startDate || '',
                    end_date: (Insider.storage.localStorage.get(dates) || {}).endDate || '',
                    business_vertical: Insider.dom(businessVerticalTitle).text(),
                };

                isAllValuesExists = Object.values(carInformations).every((value) => value.toString().length);

                if (isAllValuesExists && Insider.dom(carStartHour).exists() && Insider.dom(carEndHour).exists()) {
                    self.trackEvent({
                        event_name: 'search_result_cars',
                        event_params: {
                            /* OPT-125808 START */
                            custom: {
                                departure: carInformations.departure,
                                arrival: carInformations.arrival,
                                start_date: carInformations.start_date,
                                end_date: carInformations.end_date,
                                business_vertical: carInformations.business_vertical,
                            }
                            /* OPT-125808 END */
                        }
                    });
                }
            });
        }
        /* OPT-124403 END */

        if (!Insider.storage.localStorage.get(login)) {
            Insider.fns.onElementLoaded(logoutButton, () => {
                self.trackEvent({
                    event_name: 'log_in_123milhas',
                    event_params: {}
                });

                self.setStorage({
                    storageName: login,
                    valueInformation: true
                });
            }).listen();
        }

        Insider.eventManager.once(`${ eventType }.button:logout:119538`, logoutButton, () => {
            self.trackEvent({
                event_name: 'log_out_123milhas',
                event_params: {}
            });

            Insider.storage.localStorage.remove(login);
        });

        Insider.eventManager.once(`${ eventType }.button:go:checkout:119538`,
            `${ goCheckoutButton }, ${ twinButtons }`, () => {
                if (!Insider.dom(`${ cartFormError }, ${ cartLabelInputError }`).exists()
                    && Insider.dom(reimbursementHour).exists()) {
                    self.trackEvent({
                        event_name: 'reimbursement_selected',
                        event_params: {
                            cancellation_time: Insider.dom(reimbursementHour).text(),
                        }
                    });
                }
            });

        if (Insider.fns.hasParameter('123milhas.com/registrar')) {
            Insider.eventManager.once(`${ eventType }.button:register:119538`, milhasRegisterButton, () => {
                if (!Insider.dom(milhasRegisterError).exists()) {
                    self.setStorage({
                        storageName: register,
                        valueInformation: true,
                        expireNumber: Insider.dateHelper.addSeconds(10)
                    });
                }
            });
        } else if (Insider.fns.hasParameter('123milhas.com/login') && (Insider.storage.localStorage.get(register)
            || Insider.systemRules.call('isOnRegSuccessPage'))) { /* OPT-121333 */
            self.trackEvent({
                event_name: 'sign_up_123milhas',
                event_params: {}
            });

            Insider.storage.localStorage.remove(register);
        }

        /* OPT-126449 START */
        if (Insider.fns.hasParameter('auth.123milhas.com/login')) {
            Insider.fns.onElementLoaded(fidelidadeFirstLoginPageHeader, () => {
                Insider.eventManager.once(`${ eventType }.button:signup:begin:126449`, fidelidadeCadastroButton, () => {
                    self.trackEvent({
                        event_name: 'signup_123fidelidades_begin',
                        event_params: {}
                    });
                });
            }).listen();
        } else if (Insider.fns.hasParameter('123fidelidade.com/cadastro?')) {
            if (Insider.browser.isDesktop()) {
                Insider.fns.onElementLoaded(fidelidadeSignupPage4, () => {
                    Insider.eventManager.once(`${ eventType }.button:signup:end:126449`,
                        fidelidadeSignupLastButton, () => {
                            self.trackEvent({
                                event_name: 'signup_123fidelidades_end',
                                event_params: {}
                            });
                        });
                }).listen();
            } else {
                Insider.fns.onElementLoaded(fidelidadeSignupSuccessMobile, () => {
                    self.trackEvent({
                        event_name: 'signup_123fidelidades_end',
                        event_params: {}
                    });
                }).listen();
            }
        }
        /* OPT-126449 END */
    };

    self.setStorage = (config) => {
        Insider.storage.localStorage.set({
            name: config.storageName,
            value: config.valueInformation,
            expires: config.expireNumber || 30
        });
    };

    /* OPT-121333 START */
    self.getDateValue = (selectedDate) => {
        const dateValues = (selectedDate || '').split('/');
        const year = dateValues[2] && dateValues[2].includes('20') ? dateValues[2] : `20${ dateValues[2] }`;
        let orderedValues = 0;

        dateValues.length === 3 && (orderedValues = [year, dateValues[1], dateValues[0]].join('-'));

        return dateValues.length === 3 ? `${ (new Date(orderedValues)).toISOString().split('.')[0] }Z` : '';
    };
    /* OPT-121333 END */

    self.trackEvent = (eventObject) => {
        eventObject['event_params']['timestamp'] = `${ (new Date()).toISOString().split('.')[0] }Z`;

        Insider.track('events', [eventObject]);
    };

    self.setGeneralClicks = () => {
        const { blogMilhas, fidelidadeBanner, hotMilhasBanner, conexaoBanner, whatsappBanner, accessButton,
            ordersButton, purchaseScoreButton, callSupportButton, sellScoreButton, conexao123Button,
            flightFlexibilityBanner, travelInsuranceSelected } = selectors;

        const generalClicksConfig = {
            blogMilhas: {
                eventName: 'milhas123_blog_access',
                selector: blogMilhas
            },
            fidelidadeBanner: {
                eventName: 'fidelidade_banner_click',
                selector: fidelidadeBanner,
                isBusinessVerticalNeed: true
            },
            hotMilhasBanner: {
                eventName: 'hotmilhas_banner_click',
                selector: hotMilhasBanner,
                isBusinessVerticalNeed: true
            },
            conexaoBanner: {
                eventName: 'conexao123_banner_click',
                selector: conexaoBanner,
                isBusinessVerticalNeed: true
            },
            whatsappBanner: {
                eventName: 'whatsapp_banner_click',
                selector: whatsappBanner,
                isBusinessVerticalNeed: true
            },
            accessButton: {
                eventName: 'access_my_account_button',
                selector: accessButton
            },
            ordersButton: {
                eventName: 'my_orders_button',
                selector: ordersButton
            },
            purchaseScoreButton: {
                eventName: 'purchase_score_123fidelidade_button',
                selector: purchaseScoreButton
            },
            callSupportButton: {
                eventName: 'call_support_button',
                selector: callSupportButton
            },
            sellScoreButton: {
                eventName: 'sell_score_button',
                selector: sellScoreButton
            },
            conexao123Button: {
                eventName: 'conexao_123_button',
                selector: conexao123Button
            },
            flightFlexibilityBanner: {
                eventName: 'flight_flexibility_banner_click',
                selector: flightFlexibilityBanner
            },
            travelInsuranceSelected: {
                eventName: 'travel_insurance_selected',
                selector: travelInsuranceSelected
            },
        };

        Object.values(generalClicksConfig).forEach((item) => {
            self.trackGeneralClickEvents(item);
        });
    };

    self.trackGeneralClickEvents = (config) => {
        const { businessVerticalTitle } = selectors;
        const nameSpace = config.eventName.split('_').join(':');
        let eventParams = {};

        Insider.eventManager.once(`${ eventType }.button:${ nameSpace }:119538`, config.selector, () => {
            if (config.isBusinessVerticalNeed) {
                self.getBusinessVerticalName();

                eventParams = {
                    business_vertical: Insider.dom(businessVerticalTitle).text() || businessVerticalName,
                };
            }

            self.trackEvent({
                event_name: config.eventName,
                event_params: eventParams
            });
        });
    };

    self.getBusinessVerticalName = () => {
        const verticalNames = ['Hotéis', '123promo', 'Pacotes Imperdíveis', 'Pacotes', 'Voos', 'Ônibus',
            'Top Ofertas', 'Carros'];
        const verticalUrls = ['/hoteis', '/promo123', '/pacotes-imperdiveis', '/pacotes-de-viagem', '/v2/busca',
            '/onibus', '/top-offers', 'carros'];

        verticalUrls.some((item, index) => {
            if (window.location.href.includes(item)) {
                businessVerticalName = verticalNames[index];

                return true;
            }
        });
    };

    self.init();
})({});
/* OPT-119538 END */