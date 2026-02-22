/* OPT-42964 Start */
(function (self) {
    Insider.fns.onElementLoaded('.radio.payment-logo', function () { /* OPT-89670 */
        var language = Insider.systemRules.call('getLang');
        /* OPT-51456 Start */
        var builderId = language === 'en_US' ? 3409 : 3413; /* OPT-89670 */
        var currency = Insider.systemRules.call('getCurrency');
        var selectedCurrency = 'EUR';
        var alternativeCurrency = Insider.dom('.payment-options').text().indexOf('GBP') > -1 ? 'GBP' : 'CHF';
        /* OPT-51456 End */
        var selector = {};
        var paymentSelector = {};
        var paymentElement = {};
        var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
        var transition = '-webkit-transition: .2s ease-out; -moz-transition: .2s ease-out; -o-transition: .2s ease-out;' +
            ' -ms-transition: .2s ease-out; transition: .2s ease-out;';
        var paymentOptionsId = '[id=payment-logo]';
        var isFirstTrigger = true;

        /* OPT-86736 START */
        var cashPaymentSelector = '.cash-payment-details';
        var payLaterButton = '.button.red-btn.ng-scope';
        var text;
        /* OPT-86736 END */
        var isMobile = Insider.browser.isMobile(); /* OPT-130079 */
        var eventType = isMobile ? 'touchend' : 'click';

        if (currency === 'MAD') {
            selectedCurrency = 'MAD';
        } else if (currency === alternativeCurrency) {
            selectedCurrency = alternativeCurrency;
        }

        var paymentMethod = {
            GBP: [
                'Mastercard Credit/Debit cards (GBP)',
                'Visa Credit/Debit cards (GBP)',
                'Carte Bleue - Visa',
                'ChaabiNet et PocketBank',
                'CIH Online et CIH Mobile',
                'Barid Bank Mobile',
                'Attijarinet et Attijari Mobile',
                'CAM Online'
            ],
            CHF: [
                'Mastercard Credit/Debit cards (CHF)',
                'Visa Credit/Debit cards (CHF)',
                'Carte Bleue - Visa',
                'ChaabiNet et PocketBank',
                'CIH Online et CIH Mobile',
                'Barid Bank Mobile',
                'Attijarinet et Attijari Mobile',
                'CAM Online'
            ],
            MAD: [
                'Mastercard/Visa (Carte Marocaine MAD)',
                'Internet/Mobile Banking',
                'BMCE Bank',
                'ChaabiNet et PocketBank',
                'CIH Online et CIH Mobile',
                'Barid Bank Mobile',
                'Attijarinet et Attijari Mobile',
                'BMCE Direct',
                'CAM Online',
                'Fawatir / Cash Plus'
            ],
            EUR: [
                'Mastercard Credit/Debit cards (EUR)',
                'Visa Credit/Debit cards (EUR)',
                'Carte Bleue - Visa',
                'ChaabiNet et PocketBank',
                'CIH Online et CIH Mobile',
                'Barid Bank Mobile',
                'Attijarinet et Attijari Mobile',
                'CAM Online',
                'Pay Later' /* OPT-103735 */
            ]
        };

        /* OPT-107982 START */
        var payLaterCashText = {
            en_US: {
                cashPaymentMessage: 'Your reservation number (83372698‎) is on hold Please complete your payment within (23) Hour(s) : (59) Minute(s) ‎ to confirm it.',
                cashOnline: 'Online',
                cashDebitOrCredit: 'through credit or debit card.',
                cashCalling: 'Calling our',
                cashCallCenter: 'call center.'
            }
        };
        /* OPT-107982 END */

        var className = {
            mainWrapper: 'ins-main-wrapper-' + variationId,
            header: 'ins-custom-container-header-' + variationId,
            body: 'ins-custom-container-body-' + variationId,
            switchButton: 'ins-custom-container-switch-' + variationId,
            currencyContainer: 'ins-currency-container-' + variationId,
            activeCurrency: 'ins-active-currency-' + variationId,
            internetMobilePurchase: 'ins-internet-mobile-purchase-text-' + variationId,
            /* OPT-86736 START */
            cashPayment: 'ins-cash-payment-text-' + variationId,
            defaultCashHide: 'ins-hide-class-' + variationId,
            payLaterButton: 'ins-pay-later-button-' + variationId,
            /* OPT-86736 END*/
            margin: 'ins-margin-class-' + variationId, /* OPT-99503 */
            textChanged: 'ins-text-changed-' + variationId /* OPT-107982 */
        };

        self.init = function () {
            var isControlGroup = Insider.campaign.isControlGroup(variationId);

            if (!isControlGroup) {
                self.selectorGenerator();
                self.reset();
                self.styleGenerator();
                self.buildHTML();
                self.generatePaymentElement();
                self.changeSwitch(Insider.dom(selector.currencyContainer + ':contains(' + selectedCurrency + ')'));
                self.setEvent();

                /* OPT-86736 START */
                self.addText();
                self.addClass();
                /* OPT-86736 END */
            }

            Insider.campaign.custom.show(variationId);
        };

        self.selectorGenerator = function () {
            Object.keys(className).forEach(function (keyName) {
                selector[keyName] = '.' + className[keyName];
            });
        };

        self.reset = function () {
            Insider.dom('#ins-custom-style-' + variationId + ', ' + selector.mainWrapper + ', ' +
                selector.internetMobilePurchase + ', ' + selector.cashPayment).remove(); /* OPT-86736 */
        };

        self.styleGenerator = function () {
            var CSS = {
                mainWrapper: 'display: inline-block; margin-bottom: 15px;',
                header: 'padding: 5px; font-weight: 700; margin-bottom: 15px;',
                body: 'display: block; height: 35px; border-radius: 3px;' +
                    ' border: 1px solid #FF0041; position: relative;',
                switchButton: 'position: absolute; height: 34px; z-index: -1; border-radius: 2px; left: 0;' +
                    transition + ' transform: translateX(0); top: 0; background: #FF0041;',
                currencyContainer: 'display: inline-block; text-align: center; float: left; padding: 7px; ' +
                    ' border-right: 1px solid #FF0041;' +
                    transition + ' font-weight: bold; color: #FF0041;',
                activeCurrency: 'color: #fff;'
            };

            /* OPT-52725 Start */
            Insider.__external.isThereThirdPaymentMethod = Insider.dom('.payment-options').text().indexOf('GBP') > -1 ||
                Insider.dom('.payment-options').text().indexOf('CHF') > -1;
            /* OPT-52725 End */

            /* OPT-52725 Start */
            var buttonCSSAccordingThirdPaymentMethod = {
                body: Insider.__external.isThereThirdPaymentMethod ? 'width: 198px;' : 'width: 150px;',
                switchButton: Insider.__external.isThereThirdPaymentMethod ? 'width: 33.3%;' : 'width: 50%;',
                currencyContainer: Insider.__external.isThereThirdPaymentMethod ? 'width: 33.3%;' : 'width: 50%;'
            };

            var buttonsStyle = Object.keys(buttonCSSAccordingThirdPaymentMethod).map(function (keyName) {
                return selector[keyName] + '{' + buttonCSSAccordingThirdPaymentMethod[keyName] + '}';
            }).join(' ');
            /* OPT-52725 End */

            var style = Object.keys(CSS).map(function (keyName) {
                return selector[keyName] + '{' + CSS[keyName] + '}';
            }).join(' ');

            Insider.dom('head').append('<style id=ins-custom-style-' + variationId + '> ' + style + ' </style>');
            Insider.dom('#ins-custom-style-' + variationId).append(buttonsStyle); /* OPT-52725 */
        };

        self.buildHTML = function () {
            var targetElementSelector = '.xs-payment-details.payment-details.fullwidth>.left-content';
            var languageText = {
                header: language === 'en_US' ? 'Please select your payment method' : 'Veuillez sélectionner votre mode de paiement',
                paymentMethod: language === 'en_US' ? 'Payment currency' : 'Devise de paiement',
                paymentDescription: language === 'en_US' ?
                    'Upon confirmation, we shall hold your booking and provide you a Fatourati reference number to complete the payment. You can use that reference number to pay through:' : 'Lors de la confirmation, nous retiendrons votre réservation et vous fournirons un numéro de référence Fatourati pour effectuer le paiement. Vous pouvez utiliser ce numéro de référence pour payer par:'
            };

            Insider.fns.onElementLoaded('.payment-border-top', function (element) {
                element.before('<div class="' + className.mainWrapper + '">' +
                    '<div class="' + className.header + '"><b style="font-size: 17px;">' +
                    languageText.header + '</b></div>' +
                    '<span style="float: left; font-weight: 500; padding: 8px 5px 0px 0px;">' +
                    languageText.paymentMethod + '</span>' +
                    '<div style="float: left;" class="' + className.body + '">' +
                    '<div class="' + className.switchButton + '"></div>' +
                    '<div class="' + className.currencyContainer + ' ' + className.activeCurrency +
                    ' sp-custom-' + variationId + '">MAD</div>' +
                    '<div class="' + className.currencyContainer + ' sp-custom-' + variationId + '">EUR</div>' +
                    /* OPT-51456 Start */
                    '<div style = "border-right: 0" class="' + className.currencyContainer +
                    ' sp-custom-' + variationId + '">' + alternativeCurrency + '</div>' +
                    /* OPT-51456 End */
                    '</div></div>');

                !Insider.__external.isThereThirdPaymentMethod && Insider.dom(selector.currencyContainer + ':last').hide(); /* OPT-52725 */

                Insider.dom('.payment-border-top[class*=payment-method]')
                    .addClass('ins-custom-hide-' + variationId).hide();

                self.changeMobileBankingImage();
            }).listen();

            Insider.fns.onElementLoaded(targetElementSelector, function (element) {
                element.prepend('<div class="' + className.internetMobilePurchase +
                    '" style="display:none; margin-bottom:40px;">' +
                    '<p style="text-align: initial !important;">' + languageText.paymentDescription + '</p>' +
                    '<ul style="padding-left: 17px"><li>BMCE Bank (BMCE Direct)</li>' +
                    '<li>CIH bank (Guichet bancaire, CIH Online et CIH Mobile)</li>' +
                    '<li>Barid Bank (Barid Bank Mobile)</li>' +
                    '<li>Crédit Agricole du Maroc (CAM Online)</li>' +
                    '<li>Banque populaire (ChaabiNet et PocketBank)</li>' +
                    '<li>Attijariwafa bank (Attijarinet et Attijari Mobile)</li></ul></div>');
            }).listen();

            /* OPT-85945 START */
            Insider.fns.onElementLoaded(targetElementSelector, function (element) {
                element.prepend(
                    '<div class="' + className.cashPayment + '" style="display:none; margin-bottom:40px;">' +
                    '<p style="text-align: left !important">' + languageText.paymentDescription + '</p>' +
                    '<ul style="padding-left: 17px"><li>Cash Plus</li>' +
                    '<li>AL FILAHI CASH</li>' +
                    '<li>DAMANCASH</li>' +
                    '</ul>' +
                    '</div>');
            }).listen();
            /* OPT-85945 END */

            if (language === 'fr_FR') {
                Insider.fns.onElementLoaded('.cash-payment-details>.ng-scope:contains(Please)', function () {
                    Insider.dom('.cash-payment-details>.ng-scope:contains(Please)')
                        .text('Pour continuer, veuillez saisir votre adresse électronique.');
                }).listen();
            }
        };

        self.generatePaymentElement = function () {
            paymentSelector.EUR = paymentMethod.EUR.map(function (paymentText) {
                /* OPT-103735 START */
                if (paymentText === 'Pay Later') {
                    return paymentOptionsId + '[title=Pay Later]';
                }
                /* OPT-103735 END */

                return paymentOptionsId + ':contains("' + paymentText + '")';
            }).join(',');

            /* OPT-86736 START */
            paymentSelector.MAD = paymentMethod.MAD.map(function (paymentText) {
                if (paymentText !== 'Pay Later') {
                    return paymentOptionsId + ':contains("' + paymentText + '")';
                }
            }).join(',');
            /* OPT-86736 END */

            paymentSelector.MAD = paymentMethod.MAD.map(function (paymentText) {
                return paymentOptionsId + ':contains("' + paymentText + '")';
            }).join(',');

            /* OPT-51456 Start */
            paymentSelector.GBP = paymentMethod.GBP.map(function (paymentText) {
                return paymentOptionsId + ':contains("' + paymentText + '")';
            }).join(',');

            paymentSelector.CHF = paymentMethod.CHF.map(function (paymentText) {
                return paymentOptionsId + ':contains("' + paymentText + '")';
            }).join(',');
            /* OPT-51456 End */

            paymentElement.EUR = Insider.dom(paymentSelector.EUR);
            paymentElement.MAD = Insider.dom(paymentSelector.MAD);
            /* OPT-51456 Start */
            paymentElement.GBP = Insider.dom(paymentSelector.GBP);
            paymentElement.CHF = Insider.dom(paymentSelector.CHF);
            /* OPT-51456 End */
        };

        self.changeSwitch = function (switchSelector) {
            if (!Insider.dom(switchSelector).hasClass(className.activeCurrency) || isFirstTrigger) {
                Insider.dom(selector.activeCurrency).removeClass(className.activeCurrency);
                Insider.dom(switchSelector).addClass(className.activeCurrency);

                /* OPT-51456 Start */
                switch (Insider.dom(switchSelector).text()) {
                    case 'MAD':
                        Insider.dom(selector.switchButton).css('transform', 'translateX(0)');
                        break;
                    case 'EUR':
                        Insider.dom(selector.switchButton).css('transform', 'translateX(100%)');
                        break;
                    default:
                        Insider.dom(selector.switchButton).css('transform', 'translateX(200%)');
                }
                /* OPT-51456 End */

                setTimeout(function () {
                    self.changePaymentMethod(Insider.dom(switchSelector).text());
                }, 100);

                isFirstTrigger = false;
            }
        };

        self.setEvent = function () {
            var radioButtonSelector = '.voucherSelect span.radio:last';
            var goalId = {
                1537: 428,
                1538: 429
            };

            Insider.eventManager.once(eventType + '.refresh:' + variationId, radioButtonSelector, function () {
                setTimeout(function () {
                    Insider.fns.onElementLoaded('[ng-show*=isVoucherRedeemInProgress].ng-isolate-scope.ng-hide',
                        function () {
                            isFirstTrigger = true;

                            self.init();
                        }).listen();
                }, 100);
            });

            Insider.eventManager.once('touchend.switch:' + variationId, selector.currencyContainer, function () {
                self.changeSwitch(Insider.dom(this));
                self.togglePaymentMethod(); /* OPT-86736 */
            });

            Insider.eventManager.once(eventType + '.internet:mobile:purchasedd:' + variationId, paymentOptionsId, function () {
                setTimeout(function () {
                    if (Insider.dom('[id="payment_BMCE Direct_5_20_xs"]').hasClass('ng-valid-parse')) {
                        Insider.dom(selector.internetMobilePurchase).show();
                    } else {
                        Insider.dom(selector.internetMobilePurchase).hide();
                    }

                    /* OPT-98816 START */
                    if (Insider.dom('#payment_Ideal_5_83_xs').hasClass('ng-valid-parse')) {
                        Insider.dom(cashPaymentSelector).removeClass(className.defaultCashHide).show();
                        Insider.dom(selector.internetMobilePurchase).hide();
                    }
                    /* OPT-98816 END */

                    /* OPT-132325 START */
                    var $cashPaymentText = Insider.dom(selector.cashPayment);
                    var $payCash = Insider.dom('div[title="Pay Cash"]').exists() ?
                        Insider.dom('div[title="Pay Cash"]') : Insider.dom('div[title="Pay Later"]');

                    var $cashPaymentElement = isMobile ? $payCash.parents('.ng-scope#payment-logo input') :
                        $payCash.parents('.ng-scope > span input');

                    $cashPaymentElement.is(':checked') ? $cashPaymentText.show() : $cashPaymentText.hide();
                    /* OPT-132325 END */
                }, 500); /* OPT-103735 */
            });

            Insider.eventManager.once('touchstart.payment:' + variationId, '[ng-click*=submitPaymentData]',
                function () {
                    Insider.__external.sendCustomGoal(builderId, goalId[builderId], true);
                });

            /* OPT-86736 START */
            Insider.eventManager.once('touchend.cash:payment:' + variationId, '#payment-logo:last', function () {
                self.addClass();
                self.changePayLaterTexts(); /* OPT-107982 */

                text = language === 'en_US' ? 'Pay Cash' : 'Payer en espèces';

                /* Insider.fns.onElementLoaded(selector.defaultCashHide, function () {
                    Insider.dom(selector.defaultCashHide).hide();
                }).listen(); OPT-130079 */

                Insider.fns.onElementLoaded(selector.payLaterButton, function () {
                    Insider.dom(selector.payLaterButton).text(text);
                }).listen();

                /* OPT-99503 START */
                Insider.fns.onElementLoaded('.adyen-checkout__label', function () {
                    Insider.dom('.adyen-checkout__label').addClass(className.margin);

                    Insider.dom('.' + className.margin).css('margin-top', '5%');
                }).listen();
                /* OPT-99503 END */

                setTimeout(function () {
                    /* OPT-99503 START */
                    if (Insider.dom('#payment_Ideal_5_83_xs').hasClass('ng-valid-parse')) {
                        Insider.dom(cashPaymentSelector).removeClass(className.defaultCashHide).show();
                        Insider.dom(selector.internetMobilePurchase).hide();
                        Insider.dom(selector.cashPayment).hide();
                    } else { /* OPT-99503 END */
                        Insider.dom(selector.cashPayment).show();
                    }
                }, 200);
            });
            /* OPT-86736 END */
        };

        self.changeMobileBankingImage = function () {
            var paymentBmceSelector = '[for="payment_BMCE Direct_5_20_xs"] .ico';

            Insider.fns.onElementLoaded(paymentBmceSelector, function () {
                Insider.dom(paymentBmceSelector + ' .text').text('Internet/Mobile Banking');
                Insider.dom(paymentBmceSelector + ' img')
                    .attr('src', 'https://image.useinsider.com/airarabia/c1134/5BDLwYopwSzrmVz2OIOW1573054504.jpg')
                    .css('max-width', 'calc(100% - 48px)');
            }).listen();
        };

        self.changePaymentMethod = function (showMethod) {
            var hideMethod1;
            var hideMethod2;
            var paymentMethodCount = Insider.dom('.payment-options input[name*=payment_method]').length;
            var toggleShowClass = 'ins-toggle-show-' + variationId;

            alternativeCurrency = Insider.dom('.payment-options').text().indexOf('GBP') > -1 ? 'GBP' : 'CHF'; /* OPT-89670 */

            /* OPT-51456 Start */
            switch (showMethod) {
                case 'MAD':
                    hideMethod1 = 'EUR';
                    hideMethod2 = alternativeCurrency;
                    break;
                case 'EUR':
                    hideMethod1 = 'MAD';
                    hideMethod2 = alternativeCurrency;
                    break;
                default:
                    hideMethod1 = 'MAD';
                    hideMethod2 = 'EUR';
            }
            /* OPT-51456 End */

            if (paymentMethodCount > 2) {
                Insider.fns.onElementLoaded(paymentOptionsId, function () {
                    self.generatePaymentElement();

                    paymentElement[showMethod].show();
                    paymentElement[hideMethod1].hide();
                    paymentElement[hideMethod2].hide();

                    setTimeout(function () {
                        Insider.dom(paymentOptionsId + ':visible:first label').click();
                    }, 100);
                }).listen();

                if (!Insider.dom('.' + toggleShowClass).exists()) {
                    Insider.dom('[ng-if*=selectPaymentTypeDropDown]').addClass(toggleShowClass);
                }

                showMethod === 'EUR' ? Insider.dom('.' + toggleShowClass).show() :
                    Insider.dom('.' + toggleShowClass).hide();
            } else {
                Insider.dom('.' + className.currencyContainer + ':contains(MAD)').css({
                    'pointer-events': 'none',
                    'background': 'rgba(144,144,144, 0.5)',
                    'border-top-right-radius': '3px',
                    'border-bottom-right-radius': '3px'
                });
            }
        };

        /* OPT-50550 Start */
        Insider.fns.onElementLoaded('.redeem-adjust', function () {
            self.init();
        }).listen();
        /* OPT-50550 End */

        /* OPT-86736 START */
        self.addText = function () {
            setTimeout(function () {

                Insider.dom('.radio.payment-logo div[title="Pay Later"]').eq(1).text('Pay Cash');

                self.togglePaymentMethod();
            }, 200);
        };

        self.togglePaymentMethod = function () {
            /* OPT-130079 START */
            var $cashPaymentElements = isMobile ?
                Insider.dom('div[title="Pay Cash"], div[title="Pay Later"]').parents('.ng-scope#payment-logo') :
                Insider.dom('div[title="Pay Cash"], div[title="Pay Later"]').parents('.ng-scope > span');

            Insider.dom(selector.activeCurrency + ':contains("MAD")').exists() ?
                $cashPaymentElements.show() : $cashPaymentElements.hide();
            /* OPT-130079 END */
        };

        self.addClass = function () {
            Insider.fns.onElementLoaded(cashPaymentSelector, function () {
                /* OPT-107194 START */
                if (Insider.dom(cashPaymentSelector).text().indexOf('You will have 23') > -1) {
                    Insider.dom(cashPaymentSelector).removeClass(className.defaultCashHide);
                } else {
                    Insider.dom(cashPaymentSelector).addClass(className.defaultCashHide);
                }
                /* OPT-107194 END */
            }).listen();

            Insider.fns.onElementLoaded(payLaterButton, function () {
                if (Insider.dom(payLaterButton).text() === 'Pay Later') {
                    Insider.dom(payLaterButton).addClass(className.payLaterButton);
                }

            }).listen();
        };
        /* OPT-86736 END */

        /* OPT-107982 START */
        self.changePayLaterTexts = function () {
            setTimeout(function () {
                Insider.dom('.cash-payment-details [translate="cash_payment_message1"]')
                    .text(payLaterCashText[language].cashPaymentMessage).addClass(className.textChanged);
                Insider.dom('.cash-payment-details [translate="cash_online"]')
                    .text(payLaterCashText[language].cashOnline).addClass(className.textChanged);
                Insider.dom('.cash-payment-details [translate="cash_debit_or_credit"]')
                    .text(payLaterCashText[language].cashDebitOrCredit).addClass(className.textChanged);
                Insider.dom('.cash-payment-details [translate="cash_calling"]')
                    .text(payLaterCashText[language].cashCalling).addClass(className.textChanged);
                Insider.dom('.cash-payment-details [translate="cash_call_center"]')
                    .text(payLaterCashText[language].cashCallCenter).addClass(className.textChanged);
            }, 600);
        };
        /* OPT-107982 END */

        self.init();
    }).listen();
})({});

false;
/* OPT-42964 End */