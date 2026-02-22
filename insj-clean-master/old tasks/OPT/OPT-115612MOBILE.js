/* OPT-47825 Start */
Insider.__external.buildCustomPopUpOpt47825 = function (campaignConfig) {
    'use strict';

    var self = {};
    var originFlight;
    var destination;
    var proceedButton = '#btn-proceed-to-passenger';
    var popupStorage = 'ins-popup-showed-' + campaignConfig.variationId;
    var boxSelector = '.fare-and-services-wrapper:visible';

    var classes = {
        popupContainer: 'ins-popup-container-' + campaignConfig.variationId,
        successButton: 'ins-success-button-' + campaignConfig.variationId,
        overlay: 'ins-overlay-' + campaignConfig.variationId
    };

    /* OPT-114529 START */
    var isLiteExists = Insider.dom('.fare-and-services-mobile-header:contains(Lite)').exists();
    var isSecondRowExists = Insider.dom('#section-1:visible').exists();
    var boxLength = Insider.dom('#section-0 ' + boxSelector).length;
    var valueIndex = isLiteExists ? 2 : 1;
    var extraIndex = isLiteExists ? 3 : 2;
    /* OPT-114529 END */

    self.construct = function () {
        self.reset();
        self.flightControl();

        if (Insider.storage.localStorage.get(popupStorage) === null) {
            Insider.__external.insPriceDifference = self.getPriceDifference();
            self.flightControl();
            self.addPopup();
            self.addOverlay();
            self.setPopupStorage();
            self.setEvents();

            /*if (Insider.__external.popupToShow === 'value' && !Insider.fns.hasParameter('reservations.airarabia')) {
                Insider.dom('.ins-service-area:last').remove();
            }  OPT-91648 */
        }
    };

    self.reset = function () {
        Insider.dom('.' + classes.popupContainer + ', .' + classes.overlay).remove();
    };

    self.flightControl = function () {
        var airports = Insider.systemRules.call('getCurrentProduct').name.split('-');

        originFlight = airports[0];
        destination = airports[1];

        if (Insider.__external.popupToShow === 'extra' && (originFlight === 'KUL' || destination === 'KUL')) {
            campaignConfig.textLinkConfig.extra.services[1].text = '30 KG checked baggage';
        }
    };

    self.getPriceDifference = function () {
        if (isSecondRowExists) { /* OPT-114529 */
            if (Insider.__external.popupToShow === 'value') {
                return self.calculatePrice(valueIndex, boxLength + valueIndex); /* OPT-114529 */
                /* OPT-113365 START */
            } else if (Insider.__external.popupToShow === 'basic') {
                return self.calculatePrice(1, boxLength + 1); /* OPT-114529 */
            }
            /* OPT-113365 END */

            return self.calculatePrice(extraIndex, boxLength + extraIndex); /* OPT-114529 */
            /* OPT-113365 START */
        } else if (Insider.__external.popupToShow === 'basic') {
            return self.calculatePrice(1); /* OPT-114529 */
            /* OPT-113365 END */
        } else if (Insider.__external.popupToShow === 'value') {
            return self.calculatePrice(valueIndex); /* OPT-114529 */
        } else if (Insider.__external.popupToShow === 'extra' && Insider.__external.inBoundFare === 'Value') {
            return self.calculatePrice(extraIndex); /* OPT-114529 */
        }
    };

    self.addPopup = function () {
        var config = campaignConfig.textLinkConfig[Insider.__external.popupToShow];

        if (typeof config === 'undefined') {
            return false;
        }

        if (!Insider.dom('.' + classes.popupContainer).exists()) {
            Insider.dom('body').append('<div class="' + classes.popupContainer + ' " >' +
                '<div class="ins-popup-header">' +
                config.popupTitle.replace('@price', Insider.systemRules.call('getCurrency') + ' ' +
                    Insider.__external.insPriceDifference) + '</div>' +
                '<div class="ins-popup-body">' + self.getServicesHtml(config.services) + '</div>' +
                '<div class="ins-popup-footer">' +
                '<div class="ins-button ins-close-button-' + campaignConfig.variationId + '">' +
                config.dontNeedButtonText + '</div><div class="ins-button ' + classes.successButton +
                ' sp-custom-' + campaignConfig.variationId + '-1">' +
                config.upgradeButtonText + '</div>' + '</div>' + '</div>');
        }

        if (campaignConfig.isAnimationActive === true) {
            Insider.dom('.' + classes.popupContainer).fadeIn('slow');
        }
    };

    self.addOverlay = function () {
        if (!Insider.dom('.' + classes.overlay).exists()) {
            Insider.dom('body').append('<div class="' + classes.overlay + '"></div>');
        }
    };

    self.fareType = function () {
        return Insider.dom('.checkBox-container input:checked').closest('.fare-and-services-mobile-container').eq(1)
            .find('.fare-and-services-mobile-header').text().substr(0, 5);
    };

    self.getServicesHtml = function (services) {
        var serviceHtml = '';

        services.forEach(function (service) {
            serviceHtml += '<div class="ins-service-area">' +
                (service.icon ? ('<img src="' + service.icon + '"></img>') : '') +
                '<span>' + service.text.replace('@price', Insider.systemRules.call('getCurrency') + ' ' +
                    Insider.__external.insPriceDifference) + '</span>' + '</div>';
        });

        return serviceHtml;
    };

    self.calculatePrice = function (inboundFareIndex, outBondFareIndex) {
        var priceDifference = 0;

        Insider.dom('.right-section .fare-and-services-mobile-container.ng-scope ')
            .accessNodes(function (node, index) {
                if (index === inboundFareIndex || index === outBondFareIndex) {
                    priceDifference += parseInt(Insider.dom('.currency-value:not([class*="ins-old-price"])', node)
                        .text()) || 0;
                }
            });

        Insider.dom('.checkBox-container input:checked').closest('.fare-and-services-mobile-container')
            .accessNodes(function (node) {
                priceDifference -= parseInt(Insider.dom('.currency-value:not([class*="ins-old-price"])', node)
                    .text()) || 0;
            });

        return Math.abs(priceDifference) * self.getNumberOfPassengers();
    };

    self.getNumberOfPassengers = function () {
        var flightInfo = Insider.storage.session.get('IBE.SEARCH_CRITERIA') || {};
        var totalPassengers = parseInt(flightInfo.adult || 0) + parseInt(flightInfo.child || 0);

        return totalPassengers;
    };

    self.setPopupStorage = function () {
        Insider.storage.localStorage.set({
            name: popupStorage,
            value: true,
            expires: campaignConfig.storageExpires
        });
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.close:popup:' + campaignConfig.variationId,
            '.ins-close-button-' + campaignConfig.variationId, /* OPT-92344 */
            function () {
                self.reset();
                self.setUserSelectedFareTypes();

                Insider.campaign.info.storeCloseLog('c3070');

                Insider.dom(proceedButton).click();
            });

        Insider.eventManager.once('touchend.upgrade:fare:' + campaignConfig.variationId,
            '.' + classes.successButton,
            function () {
                /* OPT-89328 START */
                Insider.campaign.custom.storeJoinLog(campaignConfig.variationId);

                Insider.campaign.custom.updateCampaignCookie({
                    joined: true
                }, Insider.campaign.custom.addCampaignIdPrefix(campaignConfig.variationId));
                /* OPT-89328 END */

                Insider.dom('body > .ng-isolate-scope').removeClass('ng-hide'); /* OPT-51455 */

                self.reset();

                if (isSecondRowExists) { /* OPT-114529 */
                    /* OPT-112286 START*/
                    if (Insider.__external.popupToShow === 'basic') {
                        /* OPT-114529 START */
                        self.clickToDesiredIndex(1);

                        setTimeout(self.clickToDesiredIndex(boxLength + 1), 2000);
                        /* OPT-114529 END */
                        /* OPT-112286 END*/
                    } else if (Insider.__external.popupToShow === 'value') {
                        /* OPT-114529 START */
                        self.clickToDesiredIndex(valueIndex);

                        setTimeout(self.clickToDesiredIndex(boxLength + valueIndex), 2000);
                        /* OPT-114529 END */
                    } else if (Insider.__external.popupToShow === 'extra') {
                        setTimeout(function () {
                            self.clickToDesiredIndex(extraIndex); /* OPT-114529 */
                        }, 1000);

                        setTimeout(function () {
                            self.clickToDesiredIndex(boxLength + extraIndex); /* OPT-114529 */
                        }, 3000);
                    }

                    setTimeout(function () {
                        self.setUserSelectedFareTypes();

                        Insider.dom(proceedButton).click();
                    }, 5000);
                } else {
                    /* OPT-112286 START */
                    if (Insider.__external.popupToShow === 'basic') {
                        self.clickToDesiredIndex(1); /* OPT-114529 */
                        /* OPT-112286 END */
                    } else if (Insider.__external.popupToShow === 'value') {
                        self.clickToDesiredIndex(valueIndex); /* OPT-114529 */
                    } else if (Insider.__external.popupToShow === 'extra') {
                        setTimeout(function () {
                            self.clickToDesiredIndex(extraIndex); /* OPT-114529 */
                        }, 1000);
                    }

                    Insider.fns.onElementLoaded(proceedButton, function () {
                        setTimeout(function () {
                            self.setUserSelectedFareTypes();

                            Insider.dom(proceedButton).click();
                        }, 3500); /* OPT-51455 */
                    }).listen();
                }
            });
    };

    /* OPT-114529 START */
    self.clickToDesiredIndex = function (indexNumber) {
        Insider.dom(boxSelector + ':eq(' + indexNumber + ')').click();
    };
    /* OPT-114529 END */

    self.setUserSelectedFareTypes = function () {
        var $boundFareSelector = Insider.dom('.checkBox-container input:checked')
            .closest('.fare-and-services-mobile-container').find('.fare-and-services-mobile-header');
        var boundFare = {
            inBound: $boundFareSelector.eq(0).text().slice(0, 5),
            outBound: $boundFareSelector.eq(1).text().slice(0, 5)
        };

        /* OPT-56138 Start */
        var liteBoundFares = ['Lite']; /* OPT-112286 */
        var basicBoundFares = ['Basic', 'Basiq', 'اساسي', 'Tarif'];
        var valueBoundFares = ['Value', 'Écono', 'توفير', 'VAL C'];
        var extraBoundFares = ['Extra', 'اكستر', 'EXTRA'];

        if (basicBoundFares.indexOf(boundFare.inBound) > -1) {
            boundFare.inBound = 'Basic';
        } else if (valueBoundFares.indexOf(boundFare.inBound) > -1) {
            boundFare.inBound = 'Value';
        } else if (liteBoundFares.indexOf(boundFare.inBound) > -1) { /* OPT-112286 */
            boundFare.inBound = 'Lite';
        } else if (extraBoundFares.indexOf(boundFare.inBound) > -1) {
            boundFare.inBound = 'Extra';
        }

        if (basicBoundFares.indexOf(boundFare.outBound) > -1) {
            boundFare.outBound = 'Basic';
        } else if (valueBoundFares.indexOf(boundFare.outBound) > -1) {
            boundFare.outBound = 'Value';
        } else if (liteBoundFares.indexOf(boundFare.outBound) > -1) { /* OPT-112286 */
            boundFare.outBound = 'Lite';
        } else if (extraBoundFares.indexOf(boundFare.outBound) > -1) {
            boundFare.outBound = 'Extra';
        }
        /* OPT-56138 End */

        Insider.storage.localStorage.set({
            name: 'ins-bound-fare-opt47825',
            value: boundFare
        });
    };

    self.construct();
};

true;
/* OPT-47825 End */