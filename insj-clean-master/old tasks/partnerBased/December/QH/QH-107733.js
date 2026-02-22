(function (self) {
    'use strict';

    var campId = 'c3068'; /* OPT-115612 */
    var isAnimationActive = true;

    var campaignContent = {
        /* OPT-112286 START */
        basic: {
            /* OPT-115612 START */
            popupTitle: 'Hai dimenticato il bagaglio a mano?',
            upgradeButtonText: 'Passa a Basic.',
            dontNeedButtonText: 'Vola senza bagaglio a mano',
            /* OPT-115612 END */
            services: [{
                icon: false,
                text: 'Passa a Basic e ottieni un bagaglio a mano da 10 kg.' /* OPT-115612 */
            }]
        },
        /* OPT-112286 END */
        value: {
            /* OPT-115612 START */
            popupTitle: 'Vola con tutto il necessario a solo @price',
            upgradeButtonText: 'Aggiornamento a tariffa Value',
            dontNeedButtonText: 'Non ne ho bisogno',
            services: [{
                icon: false,
                text: ' Aggiorna alla tariffa Value per @price  e ottieni'
            }, {
                icon: 'https://image.useinsider.com/airarabia/c396/MutHx8RmXXbWWA8udZJU1521970385.png',
                text: '20/30 KG bagaglio registrato'
            }, {
                icon: 'https://image.useinsider.com/airarabia/c396/VwKqpxZBIbVQCOUiBqI31521970451.png',
                text: 'Panino + acqua'
            }, {
                icon: 'https://image.useinsider.com/airarabia/c396/9s4R33waLmepfXjhSsxa1521970508.png',
                text: 'scelta del posto gratuita (dalla fila 8 in poi)'
            }, {
                icon: 'https://image.useinsider.com/airarabia/c396/oEXwiChKWWsOHl8x7m1o1597044760.png',
                text: 'Modifica gratuita del volo'
            }]
            /* OPT-115612 END */
        }, // OPT-9055 start
        extra: {
            /* OPT-115612 START */
            popupTitle: 'Vola con tutto il necessario per il solo @price',
            upgradeButtonText: 'Aggiornamento alla tariffa Extra',
            dontNeedButtonText: 'Non ne ho bisogno',
            services: [{
                icon: false,
                text: 'Aggiorna alla tariffa Extra per @price e ottieni',
            }, {
                icon: 'https://image.useinsider.com/airarabia/c396/MutHx8RmXXbWWA8udZJU1521970385.png',
                text: '30/35/40 KG bagaglio registrato'
            }, {
                icon: 'https://image.useinsider.com/airarabia/c396/VwKqpxZBIbVQCOUiBqI31521970451.png',
                text: 'Qualsiasi pasto a scelta'
            }, {
                icon: 'https://image.useinsider.com/airarabia/c396/9s4R33waLmepfXjhSsxa1521970508.png',
                text: 'Sedile in prima fila con spazio extra per le gambe'
            }, {
                icon: 'https://image.useinsider.com/airarabia/c396/oEXwiChKWWsOHl8x7m1o1597044760.png',
                text: 'Modifica gratuita del volo'
            }]
            /* OPT-115612 END */
        }
    }; // OPT-9055 end

    var boxSelector = '.right-section .fare-and-services-body-container.ng-scope';

    /* OPT-114529 START */
    var isLiteExists = Insider.dom('.fare-and-services-header-row:contains(Lite)').exists();
    var isSecondRowExists = Insider.dom('#section-1:visible').exists();
    var boxLength = Insider.dom('#section-0 ' + boxSelector).length;
    var valueIndex = isLiteExists ? 2 : 1;
    var extraIndex = isLiteExists ? 3 : 2;
    /* OPT-114529 END */

    self.construct = function () {
        self.reset();

        self.flightControl(); /* OPT-18199 Start End */

        if (sQuery.cookie('ins-popup-showed') === null) {
            spApi.insPriceDifference = self.getPriceDifference();

            /* OPT-21240 Start */
            self.setEvents();
            self.flightControl();
            self.addPopup();
            /* OPT-21240 End */

            /* if (spApi.popupToShow === 'value' && !Insider.fns.hasParameter('reservations.airarabia')) {
                Insider.dom('.ins-service-area:last').remove();
            } OPT-115612 */

            self.setPopupCookie();
        }
    };

    self.reset = function () {
        Insider.dom('.ins-overlay').remove();
        Insider.dom('.ins-popup-container').remove();
        Insider.dom('.ins-proceed-to-passenger').remove();
    };

    /* OPT-18199 Start */
    self.flightControl = function () {
        var originFlight = Insider.dom('.origin-flight-code:first').text().replace(/[A_Z-^/]/g, '');
        var destination = Insider.dom('.destination-flight-code:first').text().replace(/[A_Z-^/]/g, '');

        if (spApi.popupToShow === 'extra' & (originFlight === 'KUL' || destination === 'KUL')) {
            campaignContent.extra.services[1].text = '30 KG checked baggage';
        }
    };
    /* OPT-18199 End */

    self.addPopup = function () {
        var config = campaignContent[spApi.popupToShow]; /* OPT-14977 naming change */

        if (typeof config === 'undefined') {
            return false;
        }

        if (!Insider.dom('.ins-popup-container').exists()) {
            var campaignHTML =
                '<div class="ins-overlay"></div>' +
                '<div class="ins-popup-container">' +
                '<div class="ins-popup-header">' + config.popupTitle.replace('@price', spApi.getCurrency() + ' ' +
                    spApi.insPriceDifference) +
                '</div>' +
                '<div class="ins-popup-body">' + self.getServicesHtml(config.services) + '</div>' +
                '<div class="ins-popup-footer">' +
                '<div class="ins-button ins-close-button-' + campId + '">' + config.dontNeedButtonText + '</div>' +
                '<div class="ins-button ins-success-button-' + campId + ' sp-custom-' + campId + '-1">' +
                config.upgradeButtonText +
                '</div>' +
                '</div>' +
                '</div>';

            Insider.dom('body').append(campaignHTML);
        }

        if (isAnimationActive === true) {
            Insider.dom('.ins-popup-container').fadeIn('slow');
        }
    };

    self.setEvents = function () {
        sQuery(document).off('click.ins' + campId + '-2').on('click.ins' + campId + '-2', '.ins-close-button-' + campId,
            function () {
                /* OPT-19468 START-END */
                self.reset();

                Insider.campaign.info.storeCloseLog('c3068'); /* OPT-115612 */

                window.angular.element(Insider.dom('#btn-proceed-to-passenger').nodes[0]).click();
            });

        /* OPT-19572 START */
        sQuery(document).off('click.ins' + campId, '.ins-success-button-' + campId)
            .on('click.ins' + campId, '.ins-success-button-' + campId, function () {
                self.reset();

                /* OPT-88933 START */
                Insider.dom('body > .ng-isolate-scope').removeClass('ng-hide');

                setTimeout(function () {
                    Insider.dom('body > .ng-isolate-scope').addClass('ng-hide');
                }, 7500);
                /* OPT-88933 END */

                if (Insider.dom(boxSelector).length >= 4 || isSecondRowExists) { /* OPT-114529 */
                    /* OPT*33422 START-END */
                    /* OPT-112286 START */
                    if (spApi.popupToShow === 'basic') {
                        self.clickToDesiredIndex(1); /* OPT-114529 */

                        setTimeout(function () {
                            self.clickToDesiredIndex(boxLength + 1); /* OPT-114529 */

                            setTimeout(function () {
                                self.triggerProceedPassenger();
                            }, 3000); /* OPT-48048 START-END */
                        }, 4000); /* OPT-48048 START-END */
                        /* OPT-112286 END */
                    } else if (spApi.popupToShow === 'value') {
                        self.clickToDesiredIndex(valueIndex); /* OPT-114529 */

                        setTimeout(function () {
                            self.clickToDesiredIndex(valueIndex + boxLength); /* OPT-114529 */

                            setTimeout(function () {
                                self.triggerProceedPassenger();
                            }, 3000); /* OPT-48048 START-END */
                        }, 4000); /* OPT-48048 START-END */
                    } else if (spApi.popupToShow === 'extra') {
                        self.clickToDesiredIndex(extraIndex); /* OPT-114529 */

                        setTimeout(function () {
                            self.clickToDesiredIndex(extraIndex + boxLength); /* OPT-114529 */

                            setTimeout(function () {
                                self.triggerProceedPassenger();
                            }, 3000); /* OPT-48048 START-END */
                        }, 4000); /* OPT-48048 START-END */
                    }
                } else {
                    /* OPT-112286 START */
                    if (spApi.popupToShow === 'basic') {
                        self.clickToDesiredIndex(1); /* OPT-114529 */

                        Insider.fns.onElementLoaded('#btn-proceed-to-passenger', function () {
                            setTimeout(function () {
                                self.triggerProceedPassenger();
                            }, 1750); /* OPT-39626 */
                        }).listen();
                        /* OPT-112286 END */
                    } else if (spApi.popupToShow === 'value') {
                        self.clickToDesiredIndex(valueIndex); /* OPT-114529 */

                        Insider.fns.onElementLoaded('#btn-proceed-to-passenger', function () {
                            setTimeout(function () {
                                self.triggerProceedPassenger();
                            }, 1750); /* OPT-39626 */
                        }).listen();
                    } else if (spApi.popupToShow === 'extra') {
                        self.clickToDesiredIndex(extraIndex); /* OPT-114529 */

                        Insider.fns.onElementLoaded('#btn-proceed-to-passenger', function () {
                            setTimeout(function () {
                                self.triggerProceedPassenger();
                            }, 1750); /* OPT-39626 */
                        }).listen();
                    }
                }
            });
        /* OPT-19572 END */
    };

    /* OPT-114529 START */
    self.clickToDesiredIndex = function (indexNumber) {
        Insider.dom(boxSelector + ':eq(' + indexNumber + ')').click();
    };
    /* OPT-114529 END */

    self.triggerProceedPassenger = function () {
        window.angular.element(Insider.dom('#btn-proceed-to-passenger').nodes[0]).click();
    };

    self.fareType = function () {
        return Insider.dom('.fare-and-services-body-container.ng-scope.selected:eq(1) .ng-binding').text().substr(0, 5);
    };

    // OPT-9055 start
    self.getServicesHtml = function (services) {
        var serviceHtml = '';

        services.forEach(function (item) {
            serviceHtml += '<div class="ins-service-area">' +
                (item.icon ? ('<img src="' + item.icon + '"></img>') : '') +
                '<span>' + item.text.replace('@price', /* OPT-14977 start */ Insider.systemRules.call('getCurrency') /* OPT-14977 end */ +
                    ' ' + spApi.insPriceDifference) +
                '</span>' +
                '</div>';
        });

        return serviceHtml;
    };
    // OPT-9055 end
    self.getPriceDifference = function () {
        var optionLength = Insider.dom('.right-section .fare-and-services-body-container.ng-scope').length; /* OPT-114089 */

        if (isSecondRowExists) { /* OPT-114529 */
            if (spApi.popupToShow === 'value') {
                return self.calculatePrice(valueIndex, boxLength + valueIndex) || /* OPT-114529 */
                    (optionLength === 6 ? self.calculatePrice(1, 4) : self.calculatePrice(2, 6)); /* OPT-114089 */
                /* OPT-113365 START */
            } else if (spApi.popupToShow === 'basic') {
                return self.calculatePrice(1, boxLength + 1); /* OPT-114529 */
            }
            /* OPT-113365 END */

            return self.calculatePrice(extraIndex, boxLength + extraIndex) || /* OPT-114529 */
                (optionLength === 6 ? self.calculatePrice(2, 5) : self.calculatePrice(3, 7)); /* OPT-114089 */
            /* OPT-113365 START */
        } else if (spApi.popupToShow === 'basic') {
            return self.calculatePrice(1);
            /* OPT-113365 END */
        } else if (spApi.popupToShow === 'value') {
            return self.calculatePrice(valueIndex) || /* OPT-114529 */
                (optionLength === 3 ? self.calculatePrice(1) : self.calculatePrice(2)); /* OPT-114089 */

        } else if (spApi.popupToShow === 'extra' && spApi.inBoundFare === 'Value') {
            return self.calculatePrice(extraIndex) || /* OPT-114529 */
                (optionLength === 3 ? self.calculatePrice(2) : self.calculatePrice(3)); /* OPT-114089 */
        }
    };

    self.calculatePrice = function (inboundFareIndex, outBondFareIndex) {
        var priceDifference = 0;

        /* OPT-12259 START*/
        Insider.dom('.right-section .fare-and-services-body-container.ng-scope ').each(function (index, element) {
            if (index === inboundFareIndex || index === outBondFareIndex) {
                priceDifference += parseInt(Insider.dom('.currency-value:not([class*="ins-original-price-c1534"]):not([class*="ins-original-price-c1496"])', element)
                    .text()) || 0; /* OPT-43740 */
            }
        });

        Insider.dom('.right-section .fare-and-services-body-container.ng-scope.selected ').each(function (index, element) {
            priceDifference -= parseInt(Insider.dom('.currency-value:not([class*="ins-original-price-c1534"]):not([class*="ins-original-price-c1496"])', element)
                .text()) || 0; /* OPT-43740 */
        });
        /* OPT-12259 START*/

        /* OPT-18199 start */
        if (priceDifference < 0) {
            priceDifference = priceDifference * -1;
        }
        /* OPT-18199 end */

        return priceDifference * self.getNumberOfPassengers();
    };

    self.getNumberOfPassengers = function () {
        var flightInfo = JSON.parse(sessionStorage['IBE.SEARCH_CRITERIA']);
        var totalPassengers = parseInt(flightInfo.adult || 0) + parseInt(flightInfo.child || 0);

        return totalPassengers;
    };

    self.setPopupCookie = function () {
        sQuery.cookie('ins-popup-showed', 1, {
            path: '/',
            domain: '.' + partner_site.host,
            expires: 30
        });
    };
    //OPT-6467 start

    if (!(Insider.fns.parse(Insider.storage.localStorage.get('ins-user-behaviors') || '{}').infantNumber > 0)) { /* OPT-98472 */
        self.construct();
    }
    //OPT-6467 end
})({});