(function (self) {
   // Insider.fns.onElementLoaded('[src="images/payment-logos/ccavenue_credit.jpg"]', function () {
        /* OPT-56150 Start */
        var isMobileBrowser = Insider.browser.isMobile();
        var builderId = isMobileBrowser ? 1566 : 1565;
        var selectedCurrency = 'INR';
        var clickEvent = isMobileBrowser ? 'touchend' : 'click';
        /* OPT-56150 End */
        var language = Insider.systemRules.call('getLang');
        var currency = Insider.systemRules.call('getCurrency');
        var alternativeCurrency = Insider.dom('.payment-options').text().indexOf('GBP') > -1 ? 'GBP' : 'CHF';
        var selector = {};
        var paymentSelector = {};
        var paymentElement = {};
        var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
        var transition = '-webkit-transition: .2s ease-out; -moz-transition: .2s ease-out; -o-transition: .2s ease-out;' +
            ' -ms-transition: .2s ease-out; transition: .2s ease-out;';
        var paymentOptionsId = isMobileBrowser ? '#payment-logo' : '.payment-options div';
        var isControlGroup = Insider.campaign.isControlGroup(variationId);
        var isFirstTrigger = true;
        var toggleShowClass = 'ins-toggle-show-' + variationId;
        var languageText = {
            paymentMethod: language === 'en_US' ? 'Payment currency' : 'Devise de paiement',
            paymentDescription: language === 'en_US' ?
                'Upon confirmation, we shall hold your booking and provide you a Fatourati reference number to complete the payment. You can use that reference number to pay through:' : 'Lors de la confirmation, nous retiendrons votre réservation et vous fournirons un numéro de référence Fatourati pour effectuer le paiement. Vous pouvez utiliser ce numéro de référence pour payer par:'
        };

        if (currency === 'AED') {
            selectedCurrency = 'AED';
        } else if (currency === alternativeCurrency) {
            selectedCurrency = alternativeCurrency;
        }

        /* OPT-56150 Start */
        var paymentMethod = {
            INR: [
                'Credit Card (INR)',
                'Debit Card (INR)',
                'EMI (INR)',
                'Net Banking (INR)',
                'Aeropay Payfort FawryPay',
                'Kuwait Debit Cards',
                'Aeropay Payfort mada card',
                'Installments',
                'Cash Payment'
            ],
            AED: [
                'Master credit/debit cards',
                'Visa credit/debit cards',
                'Aeropay Payfort FawryPay',
                'Kuwait Debit Cards',
                'Aeropay Payfort mada card',
                'Installments',
                'Cash Payment'
            ]
        };
        /* OPT-56150 End */

        var className = {
            mainWrapper: 'ins-main-wrapper-' + variationId,
            body: 'ins-custom-container-body-' + variationId,
            switchButton: 'ins-custom-container-switch-' + variationId,
            currencyContainer: 'ins-currency-container-' + variationId,
            activeCurrency: 'ins-active-currency-' + variationId,
            internetMobilePurchase: 'ins-internet-mobile-purchase-text-' + variationId
        };

        var CSS = {
            mainWrapper: 'position: relative; margin-bottom: 15px;margin-top: 15px; width: 100%; display: inline-block;',
            body: 'display: block; height: 35px; border-radius: 3px;' +
                ' border: 1px solid #FF0041; position: relative;margin-left: 8px;cursor: pointer;',
            switchButton: 'position: absolute; height: 35px; z-index: -1; border-radius: 2px;' +
                transition + ' transform: translateX(0); top: -1px; background: #FF0041;',
            currencyContainer: 'display: inline-block; text-align: center; float: left; padding: 7px;' +
                ' border-right: 1px solid #FF0041;' +
                transition + ' font-weight: bold; color: #FF0041;',
            activeCurrency: 'color: #fff;'
        };

        self.init = function () {
            if (!isControlGroup) {
                self.selectorGenerator();
                self.reset();
                self.styleGenerator();
                self.buildHTML();
                self.generatePaymentElement();
                self.changeSwitch(Insider.dom(selector.currencyContainer + ':contains(' + selectedCurrency + ')'));
                self.setEvent();
            }

            Insider.campaign.custom.show(variationId);

            self.sendCustomGoal(); /* OPT-56150 */
        };

        self.selectorGenerator = function () {
            Object.keys(className).forEach(function (keyName) {
                selector[keyName] = '.' + className[keyName];
            });
        };

        self.reset = function () {
            Insider.dom('#ins-custom-style-' + variationId + ', ' + selector.mainWrapper + ', ' +
                selector.internetMobilePurchase).remove();
        };

        self.styleGenerator = function () {
            Insider.__external.isThereThirdPaymentMethod = Insider.dom('.payment-options').text().indexOf('GBP') > -1 ||
                Insider.dom('.payment-options').text().indexOf('CHF') > -1;

            var buttonCSSAccordingThirdPaymentMethod = {
                body: Insider.__external.isThereThirdPaymentMethod ? 'width: 225px;' : 'width: 180px;',
                switchButton: Insider.__external.isThereThirdPaymentMethod ? 'width: 33.3%;' : 'width: 50%;',
                currencyContainer: Insider.__external.isThereThirdPaymentMethod ? 'width: 33.3%;' : 'width: 50%;'
            };
            var style = Object.keys(CSS).map(function (keyName) {
                return selector[keyName] + '{' + CSS[keyName] + '}';
            }).join(' ');
            var buttonsStyle = Object.keys(buttonCSSAccordingThirdPaymentMethod).map(function (keyName) {
                return selector[keyName] + '{' + buttonCSSAccordingThirdPaymentMethod[keyName] + '}';
            }).join(' ');

            Insider.dom('head').append('<style id=ins-custom-style-' + variationId + '> ' + style + ' </style>');
            Insider.dom('#ins-custom-style-' + variationId).append(buttonsStyle);
        };

        self.buildHTML = function () {
            var targetElement = '.xs-payment-details.payment-details.fullwidth>.left-content';

            Insider.fns.onElementLoaded('.xs-payment-method', function (element) {
                element.append('<div class="' + className.mainWrapper + '">' +
                    '<span style="float: left; font-weight: 500; padding: 8px 5px 0px 0px;">' +
                    languageText.paymentMethod + '</span>' +
                    '<div style="float: left;" class="' + className.body + '">' +
                    '<div class="' + className.switchButton + '"></div>' +
                    '<div class="' + className.currencyContainer + ' ' + className.activeCurrency +
                    ' sp-custom-' + variationId + '">INR</div>' + /* OPT-56150 */
                    '<div class="' + className.currencyContainer + ' sp-custom-' + variationId + '">AED</div>' + /* OPT-56150 */
                    '<div style = "border-right: 0" class="' + className.currencyContainer +
                    ' sp-custom-' + variationId + '">' + alternativeCurrency + '</div>' +
                    '</div></div>');

                !Insider.__external.isThereThirdPaymentMethod && Insider.dom(selector.currencyContainer + ':last').hide();

                if (language === 'fr_FR') {
                    Insider.fns.onElementLoaded('.cash-payment-details>.ng-scope:contains(Please)', function () {
                        Insider.dom('.cash-payment-details>.ng-scope:contains(Please)')
                            .text('Pour continuer, veuillez saisir votre adresse électronique.');
                    }).listen();
                }

                isMobileBrowser && Insider.dom('.submit').css('margin-top', '40px');

                self.changeMobileBankingImage();
            }).listen();

            /*Insider.fns.onElementLoaded(targetElement, function (element) {
                element.prepend('<div class="' + className.internetMobilePurchase +
                    '" style="display:none; margin-bottom:40px;">' +
                    '<p>' + languageText.paymentDescription + '</p>' +
                    '<ul style="padding-left: 17px"><li>BMCE Bank (BMCE Direct)</li>' +
                    '<li>CIH bank (Guichet bancaire, CIH Online et CIH Mobile)</li>' +
                    '<li>Barid Bank (Barid Bank Mobile)</li>' +
                    '<li>Crédit Agricole du Maroc (CAM Online)</li>' +
                    '<li>Banque populaire (ChaabiNet et PocketBank)</li>' +
                    '<li>Attijariwafa bank (Attijarinet et Attijari Mobile)</li></ul></div>');
            }).listen();*/
        };

        /* OPT-56150 Start */
        self.generatePaymentElement = function () {
            paymentSelector.INR = paymentMethod.INR.map(function (paymentText) {
                return paymentOptionsId + ':contains("' + paymentText + '")';
            }).join(',');

            paymentSelector.AED = paymentMethod.AED.map(function (paymentText) {
                return paymentOptionsId + ':contains("' + paymentText + '")';
            }).join(',');

            paymentElement.INR = Insider.dom(paymentSelector.INR);
            paymentElement.AED = Insider.dom(paymentSelector.AED);
        };
        /* OPT-56150 End */

        self.changeSwitch = function (switchSelector) {
            if (!Insider.dom(switchSelector).hasClass(className.activeCurrency) || isFirstTrigger) {
                Insider.dom(selector.activeCurrency).removeClass(className.activeCurrency);
                Insider.dom(switchSelector).addClass(className.activeCurrency);

                switch (Insider.dom(switchSelector).text()) {
                    case 'INR':
                        Insider.dom(selector.switchButton).css('transform', 'translateX(0)');
                        break;
                    case 'AED':
                        Insider.dom(selector.switchButton).css('transform', 'translateX(100%)');
                        break;
                    default:
                        Insider.dom(selector.switchButton).css('transform', 'translateX(200%)');
                }

                setTimeout(function () {
                    self.changePaymentMethod(Insider.dom(switchSelector).text());
                }, 100);

                isFirstTrigger = false;
            }
        };

        self.setEvent = function () {
            var radioButton = '.voucherSelect span.radio:last';

            Insider.eventManager.once(clickEvent + '.ins:refresh:' + variationId, radioButton, function () {
                setTimeout(function () {
                    Insider.fns.onElementLoaded('[ng-show*=isVoucherRedeemInProgress].ng-isolate-scope.ng-hide',
                        function () {
                            isFirstTrigger = true;

                            self.init();
                        }).listen();
                }, 100);
            });

            Insider.eventManager.once(clickEvent + '.ins:switch:' + variationId, selector.currencyContainer, function () {
                self.changeSwitch(Insider.dom(this));
            });

            Insider.eventManager.once(clickEvent + '.ins:internet:mobile:purchased:' + variationId, paymentOptionsId, function () {
                var internetBankingPaymentSelector = isMobileBrowser ? '[id="payment_Net Banking (INR)_5_89_xs"]' :
                    '[id="payment_Net Banking (INR)_5_89"]';

                setTimeout(function () {
                    if (Insider.dom(internetBankingPaymentSelector).hasClass('ng-valid-parse')) { /* OPT-56150 */
                        Insider.dom(selector.internetMobilePurchase).show();
                    } else {
                        Insider.dom(selector.internetMobilePurchase).hide();
                    }
                }, 500);
            });
        };

        self.changeMobileBankingImage = function () {
            var paymentBmceSelector = '[for="payment_BMCE Direct_5_20"]';

            Insider.fns.onElementLoaded(paymentBmceSelector, function () {
                Insider.dom(paymentBmceSelector + ' .text').text('Internet/Mobile Banking');
                Insider.dom(paymentBmceSelector + ' img')
                    .attr('src', 'https://image.useinsider.com/airarabia/c1134/5BDLwYopwSzrmVz2OIOW1573054504.jpg')
                    .css('max-width', 'calc(100% - 48px)');
            }).listen();
        };

        self.changePaymentMethod = function (showMethod) {
            var hideMethod = showMethod === 'AED' ? 'INR' : 'AED'; /* OPT-56150 */
            var paymentMethodCount = Insider.dom('.payment-options input[name*=payment_method]').length;

            if (paymentMethodCount > 2) {
                Insider.fns.onElementLoaded(paymentOptionsId, function () {
                    self.generatePaymentElement();

                    paymentElement[showMethod].show();
                    paymentElement[hideMethod].hide();

                    setTimeout(function () {
                        Insider.dom(paymentOptionsId + ':visible:first label').click();
                    }, 100);
                }).listen();

                if (!Insider.dom('.' + toggleShowClass).exists()) {
                    Insider.dom('[ng-if*=selectPaymentTypeDropDown]').addClass(toggleShowClass);
                }

                showMethod === 'INR' ? Insider.dom('.' + toggleShowClass).show() :
                    Insider.dom('.' + toggleShowClass).hide();
            } else {
                Insider.dom('.' + className.currencyContainer + ':contains(AED)').css({
                    'pointer-events': 'none',
                    'background': 'rgba(144,144,144, 0.5)',
                    'border-top-right-radius': '3px',
                    'border-bottom-right-radius': '3px'
                });
            }

        };

        /* OPT-56150 Start */
        self.sendCustomGoal = function () {
            var goalId = isMobileBrowser ? 435 : 434;

            Insider.eventManager.once(clickEvent + '.payment:' + variationId, '[ng-click*=submitPaymentData]',
                function () {
                    (Insider.__external.sendCustomGoal || Insider.fns.noop)(builderId, goalId, true);
                });
        };
        /* OPT-56150 End */

        self.init();

        if(Insider.systemRules.call('isOnCartPage')) {
            self.init();
        }

        Insider.fns.onElementLoaded('.redeem-adjust', function () {
            self.init();
        }).listen();
    //}).listen();
})({});

false;