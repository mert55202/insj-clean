/* OPT-127951 START */
(function (self) {
    'use strict';

    var builderId = 5793;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isOnServicesPage = Insider.fns.hasParameter('/airport_services');
    var isOnExtrasPage = Insider.fns.hasParameter('/extras');
    var isOnPaymentPage = Insider.fns.hasParameter('/payment'); /* OPT-131718 START */
    var selectedFlights = Insider.storage.localStorage.get('insCustomAttributes') || {};
    var serviceSelectionStorage = 'ins-service-selections-' + variationId;
    /* OPT-131718 START */
    var serviceChangesStorage = 'ins-service-has-changed-' + variationId;
    var applicableChangesStorage = 'ins-applicable-changes-' + variationId;
    /* OPT-131718 END */
    var hasDepartureFlight = false;
    var flightDirection = '';
    var currency = Insider.systemRules.call('getCurrency');
    var previousSelections = Insider.storage.localStorage.get(serviceSelectionStorage) || {};
    var $servicesBox;

    var classes = {
        locationChanged: 'ins-location-changed-' + variationId,
        mainWrapper: 'ins-custom-wrapper-' + variationId,
        firstOptionLine: 'ins-first-option-line-' + variationId,
        secondOptionLine: 'ins-second-option-line-' + variationId,
        optionBox: 'ins-option-box-' + variationId,
        option1: 'ins-option-1-' + variationId,
        option2: 'ins-option-2-' + variationId,
        option3: 'ins-option-3-' + variationId,
        option2Box: 'ins-option-2-box-' + variationId,
        price: 'ins-price-' + variationId,
        optionImage: 'ins-option-image-' + variationId,
        textChanged: 'ins-text-changed-' + variationId,
        iconChanged: 'ins-icon-changed-' + variationId,
        priceChanged: 'ins-price-changed-' + variationId,
        /* OPT-131718 START */
        elementHide: 'ins-hide-element-' + variationId,
        displayBlock: 'ins-display-block-element-' + variationId,
        zIndexChanged: 'ins-z-index-increased-' + variationId,
        paymentButtonWrapper: 'ins-payment-button-wrapper-' + variationId,
        popUpContinueButtonWrapper: 'ins-popup-continue-wrapper-' + variationId,
        /* OPT-131718 END */
        style: 'ins-custom-style-' + variationId,
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        serviceIcon: '.ssr-airport-image',
        servicesList: '.isa-option-list-wrapper',
        availableServices: '.available-services',
        extraServices: 'span[translate="msg_common_extraServices"]:visible',
        priceBox: '.price-block',
        /* OPT-131718 START */
        paymentPopup: '.ngdialog:contains(Continue to Payment):visible',
        servicesPopup: '.ngdialog:contains(You have not selected airport services):visible',
        popupContainer: 'body > div.ng-isolate-scope.ng-hide',
        popupInnerBox: 'body > div.ng-isolate-scope.ng-hide > div:first',
        popupAnimation: 'body > div.ng-isolate-scope.ng-hide > .loading-animation',
        acceptButton: '.btn-continu-bottom span',
        generalPopup: '.ngdialog',
        generalAcceptButton: '.ngdialog-content .btn-ok',
        button: '.button',
        servicesOnExtras: '.summery-panel-header:contains(SHJ (departure)):visible',
        servicesTextOnExtras: '.summery-panel-content',
        departureFlightButton: '.radio-section:contains(Departure) label',
        selectedDepartureFlight: '.radio-section.highlighted:contains(Departure)',
        continueToPaymentButton: '.button[translate="btn_extra_contPaymnt"]'
        /* OPT-131718 END */
    });
    var servicesConfig = {
        fromSHJ: {
            option1: {
                text: 'Sharjah City/Ajman to Airport',
            },
            option2: {
                text: 'Quick Check-in',
            },
            option3: {
                text: 'Business Class Lounge Access - 3 Hours',
            }
        },
        imageLinks: {
            option1: 'https://image.useinsider.com/airarabia/defaultImageLibrary/lounge-1687980958.png',
            option2: 'https://image.useinsider.com/airarabia/defaultImageLibrary/rush-1687980974.png',
            option3: 'https://image.useinsider.com/airarabia/defaultImageLibrary/transfer-1687980993.png'
        }
    };
    var servicePricesInAllCurrencies = {
        AED: {
            option1: 99,
            option2: 50,
            option3: 142
        },
        AMD: {
            option1: 10366,
            option2: 5235,
            option3: 14868
        },
        AZN: {
            option1: 47,
            option2: 24,
            option3: 67
        },
        BDT: {
            option1: 2961,
            option2: 1495,
            option3: 4246
        },
        BHD: {
            option1: 11,
            option2: 6,
            option3: 15
        },
        EGP: {
            option1: 837,
            option2: 423,
            option3: 1200
        },
        EUR: {
            option1: 25,
            option2: 13,
            option3: 36
        },
        GEL: {
            option1: 71,
            option2: 36,
            option3: 102
        },
        INR: {
            option1: 2233,
            option2: 1128,
            option3: 3203
        },
        IRR: {
            option1: 10102041,
            option2: 5102041,
            option3: 14489796
        },
        JOD: {
            option1: 20,
            option2: 10,
            option3: 28
        },
        KGS: {
            option1: 2376,
            option2: 1200,
            option3: 3408
        },
        KWD: {
            option1: 9,
            option2: 5,
            option3: 12
        },
        KZT: {
            option1: 12227,
            option2: 6175,
            option3: 17537
        },
        LKR: {
            option1: 8544,
            option2: 4315,
            option3: 12255
        },
        MAD: {
            option1: 267,
            option2: 135,
            option3: 383
        },
        MYR: {
            option1: 128,
            option2: 65,
            option3: 183
        },
        NPR: {
            option1: 3564,
            option2: 1800,
            option3: 5112
        },
        OMR: {
            option1: 11,
            option2: 6,
            option3: 15
        },
        PKR: {
            option1: 7821,
            option2: 3950,
            option3: 11218
        },
        QAR: {
            option1: 99,
            option2: 50,
            option3: 142
        },
        RUB: {
            option1: 2396,
            option2: 1211,
            option3: 3437
        },
        SAR: {
            option1: 102,
            option2: 52,
            option3: 146
        },
        THB: {
            option1: 971,
            option2: 490,
            option3: 1392
        },
        TRY: {
            option1: 708,
            option2: 358,
            option3: 1015
        },
        USD: {
            option1: 28,
            option2: 14,
            option3: 39
        },
        UZS: {
            option1: 312836,
            option2: 157998,
            option3: 448714
        }
    };
    var servicePricesInCurrent = {};
    var selectedServicesInitial = {
        option1: false,
        option2: false,
        option3: false,
    };

    self.init = function () {
        if (variationId && self.detectFlights()) {
            self.reset();

            if (!isControlGroup && !Insider.fns.hasParameter('/reservation')) {
                self.setLocalStorage(serviceSelectionStorage, selectedServicesInitial);
            }

            if (isOnServicesPage) {
                Insider.fns.onElementLoaded(selectors.availableServices, function () {
                    !isControlGroup && self.applyServiceSelections();
                }).listen();
            } else if (isOnExtrasPage) {
                Insider.fns.onElementLoaded(selectors.serviceIcon, function () {
                    if (!isControlGroup) {
                        self.redirectPayment(); /* OPT-131718 */
                        self.changeServiceLocation();
                        self.setCSS();
                        self.addServiceOptionsHTML();
                        self.getCheckedServices();
                        /* OPT-131718 START */
                        self.buildButtonWrapperHtml();
                        self.listenGoToPayment();
                        /* OPT-131718 END */
                    }

                    Insider.campaign.custom.show(variationId);
                }).listen();
            /* OPT-131718 START */
            } else if (isOnPaymentPage) {
                Insider.dom(selectors.popupContainer).css('display', 'none').addClass(classes.elementHide);

                self.closePopup(selectors.paymentPopup);
            }
            /* OPT-131718 END */
        }
    };

    self.detectFlights = function () {
        var SHJFlights = Object.keys(selectedFlights).filter(function (key) {
            return selectedFlights[key] === 'Sharjah';
        });

        hasDepartureFlight = SHJFlights.toString().indexOf('origin') > -1; /* OPT-131718 */

        flightDirection = hasDepartureFlight ? 'fromSHJ' : 'toSHJ';

        servicePricesInCurrent = {
            option1: servicePricesInAllCurrencies[currency].option1,
            option2: servicePricesInAllCurrencies[currency].option2,
            option3: servicePricesInAllCurrencies[currency].option3,
        };

        return !Insider.fns.isEmptyArray(SHJFlights) && flightDirection === 'fromSHJ'; /* OPT-131718 */
    };

    self.reset = function () {
        Insider.dom(selectors.style + ', ' + selectors.mainWrapper).remove();

        Insider.eventManager.off('input.service:option:checkbox' + variationId, selectors.optionBox + ' input');
    };

    self.setLocalStorage = function (name, value) {
        Insider.storage.localStorage.set({
            name: name,
            value: value,
            expires: Insider.dateHelper.addDay(365)
        });
    };

    self.applyServiceSelections = function () {
        /* OPT-131718 START */
        if (Insider.storage.localStorage.get(serviceChangesStorage)) {
            self.hidePage();

            Insider.fns.onElementLoaded(selectors.departureFlightButton, function () {
                Insider.dom(selectors.departureFlightButton).click();

                setTimeout(function () {
                    self.clickServices();
                    self.closePopup(selectors.servicesPopup);
                    self.setLocalStorage(serviceChangesStorage, false);
                    self.setLocalStorage(applicableChangesStorage, true);

                    Insider.dom(selectors.acceptButton).click();
                    /* OPT-131718 END */
                }, 1000);
            }).listen();
        } else {
            Insider.fns.onElementLoaded(selectors.selectedDepartureFlight, function () {
                setTimeout(function () {
                    self.clickServices(); /* OPT-131718 */
                }, 1000);
            }).listen();
        }
    };

    /* OPT-131718 START */
    self.hidePage = function () {
        Insider.dom(selectors.popupContainer).css('display', 'block', 'important').addClass(classes.displayBlock);
        Insider.dom(selectors.popupInnerBox).css('z-index', '10002', 'important').addClass(classes.zIndexChanged);
        Insider.dom(selectors.popupAnimation).css('z-index', '10003', 'important').addClass(classes.zIndexChanged);
    };

    self.closePopup = function (selector) {
        Insider.fns.onElementLoaded(selector, function () {
            Insider.dom(selectors.generalPopup).css('display', 'none', 'important').addClass(classes.elementHide);
            Insider.dom(selectors.generalAcceptButton).click();
        }).listen();
    };

    self.clickServices = function () {
        Insider.fns.keys(previousSelections).forEach(function (option) {
            var $serviceInput = Insider.dom('.available-services li .data h4:contains(' +
                servicesConfig[flightDirection][option].text + ')');
            var isServiceChecked = $serviceInput.parents('li').find('input').is(':checked');

            if (isServiceChecked !== previousSelections[option]) {
                $serviceInput.parents('li').find('.check label').click();
            }
        });
    };

    self.redirectPayment = function () {
        if (Insider.storage.localStorage.get(applicableChangesStorage)) {
            self.hidePage();
            self.closePopup(selectors.paymentPopup);
            self.setLocalStorage(applicableChangesStorage, false);

            Insider.fns.onElementLoaded(selectors.continueToPaymentButton, function () {
                Insider.dom(selectors.continueToPaymentButton).click();
            }).listen();
        }
    };
    /* OPT-131718 END */

    self.changeServiceLocation = function () {
        $servicesBox = Insider.dom(selectors.serviceIcon).parents('.extras-main-item');

        $servicesBox.addClass(classes.locationChanged);

        Insider.dom(selectors.servicesList).append($servicesBox);
    };

    self.setCSS = function () {
        var style =
            selectors.mainWrapper + ' {' +
                'display: inline-block;' +
                'padding-left: 145px;' +
                'width: 100%;' +
            '}' +
            /* ZEN-117654 START selectors.firstOptionLine + ' {' +
                'display: flex;' +
                'justify-content: space-between;' +
                'margin-bottom: 10px;' +
            '}' + ZEN-117654 END */
            selectors.secondOptionLine + ' {' +
            '}' +
            selectors.optionImage + ' {' +
                'width: 16px;' + /* QH-131308 */
                'margin-left: 10px;' + /* QH-131308 */
                'margin-right: 10px;' + /* QH-131308 */
            '}' +
            selectors.optionBox + ' {' +
                'display: flex;' +
                'align-items: center;' +
            '}' +
            selectors.option2Box + ' {' +
                'margin-right: 33px;' +
            '}' +
            selectors.mainWrapper + ' input {' +
                'visibility: visible !important;' +
                'margin: 0;' +
            '}' +
            selectors.mainWrapper + ' p {' +
                'margin: 0;' +
            '}' +
            selectors.price + ' {' +
                'font-weight: bold !important;' + /* QH-131308 */
            '}' +
            /* OPT-131718 START */
            selectors.paymentButtonWrapper + ' {' +
                'width: calc(100% - 40px);' +
                'height: 100%;' +
                'position: absolute;' +
                'top: 0;' +
                'right: 0;' +
                'left: 0;' +
                'cursor: pointer;' +
                'margin-left: 40px;' +
            '}';
        /* OPT-131718 END */

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.addServiceOptionsHTML = function () {
        var html =
        '<div class="' + classes.mainWrapper + '">' +
            '<div class="' + classes.firstOptionLine + '">' +
                '<div class="' + classes.optionBox + '">' +
                    '<input type="checkbox" class="' + classes.option1 + '">' +
                    '<img class="' + classes.optionImage + '" src="' + servicesConfig.imageLinks.option1 + '" alt="">' +
                    '<p>' + servicesConfig[flightDirection].option1.text + '</p>' +
                    '<p>&#160;-&#160;' + '<b>' + currency + '</b>' + '</p>' + /* QH-131308 */
                    '<p class="' + classes.price + '">&#160;' + servicePricesInCurrent.option1 + '</p>' +
                '</div>' +
                '<div class="' + classes.optionBox + ' ' + classes.option2Box + '">' +
                    '<input type="checkbox" class="' + classes.option2 + '">' +
                    '<img class="' + classes.optionImage + '" src="' + servicesConfig.imageLinks.option2 + '" alt="">' +
                    '<p>' + servicesConfig[flightDirection].option2.text + '</p>' +
                    '<p>&#160;-&#160;' + '<b>' + currency + '</b>' + '</p>' + /* QH-131308 */
                    '<p class="' + classes.price + '">&#160;' + servicePricesInCurrent.option2 + '</p>' +
                '</div>' +
            '</div>' +
            '<div class="' + classes.secondOptionLine + '">' +
                '<div class="' + classes.optionBox + '">' +
                    '<input type="checkbox" class="' + classes.option3 + '">' +
                    '<img class="' + classes.optionImage + '" src="' + servicesConfig.imageLinks.option3 + '" alt="">' +
                    '<p>' + servicesConfig[flightDirection].option3.text + '</p>' +
                    '<p>&#160;-&#160;' + '<b>' + currency + '</b>' + '</p>' + /* QH-131308 */
                    '<p class="' + classes.price + '">&#160;' + servicePricesInCurrent.option3 + '</p>' +
                '</div>' +
            '</div>' +
        '</div>';

        $servicesBox.append(html);
    };

    self.getCheckedServices = function () {
        Insider.fns.onElementLoaded('div[ng-if*=option.optionName == \'airport services\']', function () {
            setTimeout(function () {
                $servicesBox = Insider.dom(selectors.serviceIcon).parents('.extras-main-item');
                var selectedOptionPrices = 0;
                var selectionsOnPage = $servicesBox.find(selectors.servicesOnExtras)
                    .siblings(selectors.servicesTextOnExtras).text(); /* OPT-131718 */

                Object.keys(servicesConfig[flightDirection]).forEach(function (option, index) {
                    if (selectionsOnPage.indexOf(servicesConfig[flightDirection][option].text) > -1) {
                        selectedServicesInitial[option] = true;

                        Insider.dom(selectors.mainWrapper + ' input:eq(' + index + ')').click();
                    }
                });

                Object.keys(selectedServicesInitial).forEach(function (option) {
                    if (!selectedServicesInitial[option] && previousSelections[option]) {
                        selectedOptionPrices += servicePricesInCurrent[option];
                    }
                });

                var servicesFee = Insider.dom(selectors.extraServices).siblings(selectors.priceBox).find('.price')
                    .text().trim();

                servicesFee = self.inverseFormater(servicesFee);

                self.setPricesOnPage(selectedOptionPrices + servicesFee);
                self.changeSelectNowButton();

                setTimeout(function () {
                    self.listenServiceOptionsCheck();
                }, 500);
            }, 2500);
        }).listen();
    };

    self.inverseFormater = function (number) {
        var thousandSeparator = Intl.NumberFormat('en-US').format(11111).replace(/1/g, '');
        var decimalSeparator = Intl.NumberFormat('en-US').format(1.1).replace(/1/g, '');

        return parseFloat(number
            .replace(new RegExp('\\' + thousandSeparator, 'g'), '')
            .replace(new RegExp('\\' + decimalSeparator), '.')
        );
    };

    self.setPricesOnPage = function (price) {
        var formatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'AED',
        });

        var formattedPrice = formatter.format(price).split(/(\s+)/).slice(-1);

        Insider.dom(selectors.extraServices).siblings(selectors.priceBox).find('.price').text(formattedPrice)
            .addClass(classes.priceChanged);

        var flightPrice = Insider.dom('span[translate="msg_common_flight"]:visible').siblings(selectors.priceBox)
            .find('.price').text();
        var totalPrice = self.inverseFormater(flightPrice) + price;
        var formattedTotalPrice = formatter.format(totalPrice).split(/(\s+)/).slice(-1);

        Insider.dom('span[translate="msg_common_total"]:visible').siblings(selectors.priceBox).find('.price')
            .text(formattedTotalPrice).addClass(classes.priceChanged);
    };

    self.listenServiceOptionsCheck = function () {
        Insider.eventManager.once('input.service:option:checkbox' + variationId, selectors.optionBox + ' input',
            function (event) {
                var $clickedElement = Insider.dom(event.target);
                var clickedService = '';

                switch ($clickedElement.attr('class')) {
                    case classes.option1:
                        clickedService = 'option1';

                        break;
                    case classes.option2:
                        clickedService = 'option2';

                        break;
                    case classes.option3:
                        clickedService = 'option3';

                        break;
                    default:
                        break;
                }

                var servicesFee = Insider.dom(selectors.extraServices).siblings(selectors.priceBox).find('.price')
                    .text().trim();

                servicesFee = self.inverseFormater(servicesFee);

                var servicePrice = servicePricesInCurrent[clickedService];

                previousSelections = Insider.storage.localStorage.get(serviceSelectionStorage)
                    || selectedServicesInitial;

                if ($clickedElement.is(':checked') && !previousSelections[clickedService]) {
                    servicesFee += servicePrice;
                } else if (!$clickedElement.is(':checked') && previousSelections[clickedService]) {
                    servicesFee -= servicePrice;
                }

                if (servicesFee < 0) {
                    servicesFee = 0;
                }

                previousSelections = {
                    option1: Insider.dom(selectors.mainWrapper + ' input:eq(0)').is(':checked'),
                    option2: Insider.dom(selectors.mainWrapper + ' input:eq(1)').is(':checked'),
                    option3: Insider.dom(selectors.mainWrapper + ' input:eq(2)').is(':checked')
                };

                if (!(Insider.storage.localStorage.get('sp-camp-' + variationId  + '}') || {}).joined) {
                    Insider.campaign.custom.storeJoinLog(variationId);

                    Insider.campaign.updateCampaignCookie({
                        joined: true
                    }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
                }

                self.setPricesOnPage(servicesFee);
                self.setLocalStorage(serviceSelectionStorage, previousSelections);
                self.changeSelectNowButton();
            });
    };

    self.changeSelectNowButton = function () {
        var editIcon = '';
        var editIconText = '';

        /* OPT-131718 START */
        var hasSelected = Insider.fns.keys(previousSelections).some(function (option) {
            return previousSelections[option] === true;
        });

        if (hasSelected || Number($servicesBox.find('.price:visible').text().trim()) !== 0) {
            /* OPT-131718 END */
            editIcon = 'mode_edit';
            editIconText = 'Edit Selection';
        } else {
            editIcon = 'add';
            editIconText = 'Select Now';
        }

        $servicesBox.find('.button .extras-button-text').text(editIconText).addClass(classes.textChanged);
        $servicesBox.find('.button span:has(i)').find('i').text(editIcon).addClass(classes.iconChanged);
    };

    /* OPT-131718 START */
    self.buildButtonWrapperHtml = function () {
        var paymentButtonWrapperHtml = '<div class="' + classes.paymentButtonWrapper + '"></div>';

        Insider.dom(selectors.continueToPaymentButton).before(paymentButtonWrapperHtml);
    };

    self.listenGoToPayment = function () {
        Insider.eventManager.once('click.continue:payment:' + variationId, selectors.paymentButtonWrapper,
            function () {
                previousSelections = {
                    option1: Insider.dom(selectors.mainWrapper + ' input:eq(0)').is(':checked'),
                    option2: Insider.dom(selectors.mainWrapper + ' input:eq(1)').is(':checked'),
                    option3: Insider.dom(selectors.mainWrapper + ' input:eq(2)').is(':checked')
                };

                selectedServicesInitial = {
                    option1: false,
                    option2: false,
                    option3: false
                };

                $servicesBox = Insider.dom(selectors.serviceIcon).parents('.extras-main-item');

                var selectionsOnPage = $servicesBox.find(selectors.servicesOnExtras)
                    .siblings(selectors.servicesTextOnExtras).text();

                Insider.fns.keys(servicesConfig[flightDirection]).forEach(function (option) {
                    if (selectionsOnPage.indexOf(servicesConfig[flightDirection][option].text) > -1) {
                        selectedServicesInitial[option] = true;
                    }
                });

                if (Insider.fns.stringify(selectedServicesInitial) === Insider.fns.stringify(previousSelections)) {
                    Insider.dom(selectors.continueToPaymentButton + ':first').click();
                } else {
                    var hasMissingService = false;

                    Insider.dom('.extrasDesc .price').accessNodes(function (element) {
                        if (Number(Insider.dom(element).text()) === 0) {
                            hasMissingService = true;
                        }
                    });

                    if (hasMissingService) {
                        Insider.fns.onElementLoaded(selectors.paymentPopup, function () {
                            Insider.dom('[translate="Continue to Payment"]')
                                .wrap('<div class="' + classes.popUpContinueButtonWrapper + '"></div>');

                            Insider.eventManager.once('click.continue:payment:popup' + variationId,
                                selectors.popUpContinueButtonWrapper, function () {
                                    Insider.dom('[translate="Let me check Extras again"]').click();
                                    $servicesBox.find(selectors.button).click();

                                    self.setLocalStorage(serviceChangesStorage, true);

                                    Insider.dom(selectors.popupContainer).css('display', 'block', 'important')
                                        .addClass(classes.displayBlock);

                                    Insider.eventManager.off('click.continue:payment:popup' + variationId,
                                        selectors.popUpContinueButtonWrapper);
                                });
                        }).listen();

                        Insider.dom(selectors.continueToPaymentButton + ':first').click();
                    } else {
                        $servicesBox.find(selectors.button).click();

                        self.setLocalStorage(serviceChangesStorage, true);

                        Insider.dom(selectors.popupContainer).css('display', 'block', 'important')
                            .addClass(classes.displayBlock);
                    }
                }
            });
    };
    /* OPT-131718 END */

    self.init();
})({});

false;
/* OPT-127951 END */