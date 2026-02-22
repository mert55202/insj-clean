spApi.buildCustomPopUp48048 = function (campaignConfig) {
    // 'use strict';
    var self = {};
    /* OPT-18199 Start */
    var originFlight;
    var destination;

    /* OPT-18199 End */

    self.construct = function () {
        self.reset();
        self.flightControl(); /* OPT-18199 Start End */

        if (sQuery.cookie('ins-fare-popup-showed') === null) {
            spApi.insPriceDifference = self.getPriceDifference();
            /* OPT-21240 Start */
            self.setEvents();
            self.flightControl();
            self.addPopup();
            /* OPT-21240 End */
            self.addOverlay();
            setTimeout(function () {
                self.setPopupCookie();
            }, 1000);
        }
    };
    self.reset = function () {
        sQuery('.ins-overlay').remove();
        sQuery('.ins-popup-container-' + campaignConfig.variationId).remove(); /* OPT-26086 START-END  */
        sQuery('.ins-proceed-to-passenger').remove();
    };
    /* OPT-18199 Start */
    self.flightControl = function () {
        originFlight = sQuery('.origin-flight-code:first').text().replace(/[A_Z-^/]/g, '');
        destination = sQuery('.destination-flight-code:first').text().replace(/[A_Z-^/]/g, '');

        if (spApi.popupVersion === 'extra' & (originFlight === 'KUL' || destination === 'KUL')) {
            campaignConfig.textLinkConfig.extra.services[1].text = '30 KG checked baggage';
        }
    };
    /* OPT-18199 End */
    self.addPopup = function () {
        var config = campaignConfig.textLinkConfig[spApi.popupVersion]; /* OPT-14977 naming change */

        if (typeof config === 'undefined') {
            return false;
        }

        if (!sQuery('.ins-popup-container-' + campaignConfig.variationId).exists()) {
            /* OPT-26086 START-END  */
            sQuery('body').append('<div class="ins-popup-container-' + campaignConfig.variationId +
                '" >' +
                '<div class="ins-popup-header">' + config.popupTitle.replace('@price', spApi.getCurrency() + ' ' +
                    spApi.insPriceDifference) + '</div>' +
                '<div class="ins-popup-body">' +
                self.getServicesHtml(config.services) +
                '</div>' +
                '<div class="ins-popup-footer">' +
                '<div class="ins-button ins-close-button-' + campaignConfig.variationId + '">' + /* OPT-19468 START-END */
                config.dontNeedButtonText +
                '</div>' +
                '<div class="ins-button ins-success-button-' + campaignConfig.variationId + ' sp-custom-' + campaignConfig.variationId + '-1">' + /* OPT-48048 START END */
                config.upgradeButtonText +
                '</div>' +
                '</div>' +
                '</div>');
        }

        if (campaignConfig.isAnimationActive === true) {
            sQuery('.ins-popup-container-' + campaignConfig.variationId).fadeIn('slow');
        }
    };
    self.addOverlay = function () {
        if (!sQuery('.ins-overlay').exists()) {
            sQuery('body').append('<div class="ins-overlay"></div>');
        }
    };
    self.setEvents = function () {
        sQuery(document).off('click.ins' + campaignConfig.variationId + '-2').on('click.ins' + campaignConfig.variationId + '-2', '.ins-close-button-' + campaignConfig.variationId,
            function () {
                /* OPT-19468 START-END */
                self.reset();
                angular.element(document.querySelectorAll('#btn-proceed-to-passenger')[0]).click();
            });
        /* OPT-19572 START */
        sQuery(document).off('click.ins' + campaignConfig.variationId, '.ins-success-button-' + campaignConfig.variationId)
            .on('click.ins' + campaignConfig.variationId, '.ins-success-button-' + campaignConfig.variationId, function () {
                self.reset();
                var boxSelector = '.right-section .fare-and-services-body-container.ng-scope';

                /* OPT-89133 START */
                var $loadAnimationElement = Insider.dom('body > .ng-isolate-scope');
                var hideClass = 'ng-hide';

                $loadAnimationElement.removeClass(hideClass);

                setTimeout(function () {
                    $loadAnimationElement.addClass(hideClass);
                }, 8500);
                /* OPT-89133 END */

                Insider.dom('body > .ng-isolate-scope').removeClass('ng-hide'); /* OPT-48048 START END */

                if (sQuery(boxSelector).length >= 3) {
                    /* 33422 START-END */
                    if (spApi.popupVersion === 'value') {
                        Insider.dom(boxSelector + ':eq(1)').click(); /* OPT-40496 */
                        setTimeout(function () {
                            Insider.dom(boxSelector + ':eq(4)').click(); /* OPT-40496 */
                            setTimeout(function () {
                                if (sQuery('.right-section .fare-and-services-body-container.ng-scope').exists()) {
                                    self.triggerProceedPassenger();
                                }
                            }, 3000); /* OPT-48048 START END */
                        }, 4000); /* OPT-48048 START END */
                    } else if (spApi.popupVersion === 'extra') {
                        Insider.dom(boxSelector + ':eq(2)').click(); /* OPT-40496 */
                        setTimeout(function () {
                            Insider.dom(boxSelector + ':eq(5)').click(); /* OPT-40496 */
                            setTimeout(function () {
                                if (sQuery('.right-section .fare-and-services-body-container.ng-scope').exists()) {
                                    self.triggerProceedPassenger();
                                }
                            }, 3000); /* OPT-48048 START END */
                        }, 4000); /* OPT-48048 START END */
                    }
                } else {
                    if (spApi.popupVersion === 'value') {
                        Insider.dom(boxSelector + ':eq(1)').click(); /* OPT-40496 */
                        sQuery('#btn-proceed-to-passenger').elementLoadComplete(function () {
                            setTimeout(function () {
                                if (sQuery('.right-section .fare-and-services-body-container.ng-scope').exists()) {
                                    self.triggerProceedPassenger();
                                }
                            }, 1750); /* OPT-39626 */
                        });
                    } else if (spApi.popupVersion === 'extra') {
                        Insider.dom(boxSelector + ':eq(2)').click(); /* OPT-40496 */
                        sQuery('#btn-proceed-to-passenger').elementLoadComplete(function () {
                            setTimeout(function () {
                                if (sQuery('.right-section .fare-and-services-body-container.ng-scope').exists()) {
                                    self.triggerProceedPassenger();
                                }
                            }, 1750); /* OPT-39626 */
                        });
                    }
                }
            });
        /* OPT-19572 END */
    };
    self.triggerProceedPassenger = function () {
        angular.element(document.querySelectorAll('#btn-proceed-to-passenger')[0]).click();
    };
    self.fareType = function () {
        return sQuery('.fare-and-services-body-container.ng-scope.selected:eq(1) .ng-binding').text().substr(0, 5);
    };
    // OPT-9055 start
    self.getServicesHtml = function (services) {
        var serviceHtml = '';

        sQuery.each(services, function () {
            serviceHtml += '<div class="ins-service-area">' +
                (this.icon ? ('<img src="' + this.icon + '"></img>') : '') +
                '<span>' + this.text.replace('@price', /* OPT-14977 start */ spApi.getCurrency() /* OPT-14977 end */ +
                    ' ' + spApi.insPriceDifference) +
                '</span>' +
                '</div>';
        });

        return serviceHtml;
    };
    // OPT-9055 end
    self.getPriceDifference = function () {
        if (sQuery('.right-section .fare-and-services-body-container.ng-scope ').length > 4) {
            if (spApi.popupVersion === 'value') {
                return self.calculatePrice(1, 4);
            }

            return self.calculatePrice(2, 5);
        } else if (spApi.popupVersion === 'value') {
            //if (spApi.inBoundFare === 'Value') { /* OPT-23140 start-end */
            return self.calculatePrice(1, 3);
            //} /* OPT-23140 start-end */
            //return self.calculatePrice(2, 5); /* OPT-23140 start-end */
            /* OPT-18199 start */
        } else if (spApi.popupVersion === 'extra' && (spApi.inBoundFare === 'Value') || spApi.inBoundFare === 'Écono' ||
            spApi.inBoundFare === 'توفير' || spApi.inBoundFare === 'توفير') {
            return self.calculatePrice(2, 3);
        } /* OPT-18199 end */
    };
    self.calculatePrice = function (inboundFareIndex, outBondFareIndex) {
        var priceDifference = 0;

        /* OPT-12259 START*/

        sQuery('.right-section .fare-and-services-body-container.ng-scope ').each(function (index, element) {
            if (index === inboundFareIndex || index === outBondFareIndex) {
                priceDifference += parseInt(sQuery('.currency-value.fare-value:visible:not([class*="ins-original-price-c1534"])', element).text()) ||
                    0; /* OPT-18199 start end */
            }
        });
        sQuery('.right-section .fare-and-services-body-container.ng-scope.selected ').each(function (index, element) {
            priceDifference -= parseInt(sQuery('.currency-value.fare-value:visible:not([class*="ins-original-price-c1534"])', element).text()) || 0; /* OPT-18199 start end */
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
        var totalPassengers = parseInt(flightInfo.adult || 0) +
            //parseInt(flightInfo.infant || 0) + /* OPT-23140 start-end */
            parseInt(flightInfo.child || 0);

        return totalPassengers;
    };
    self.setPopupCookie = function () {
        sQuery.cookie('ins-fare-popup-showed', 1, {
            path: '/',
            domain: '.' + partner_site.host,
            expires: campaignConfig.cookieExpires
        });
    };

    //OPT-6467 start
    if (!(Insider.fns.parse(Insider.storage.localStorage.get('ins-user-behaviors') || '{}').infantNumber > 0)) { /* OPT-98472 */
        self.construct();
    }
    //OPT-6467 end
};

true;