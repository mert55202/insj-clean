(function (self) {
    /* OPT-125524 START */
    self.triggerFunctions = function () {
        Insider.fns.onElementLoaded('.journey-select_list_item', function () {
            self.init();
            self.setMutationObserver();
        }).listen();
    };
    /* OPT-125524 END */

    self.init = function () {
        self.builderId = 2981; /* OPT-125524 */
        self.variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(self.builderId);
        self.maxValue = 99999999999;
        self.cheapestGoingFlight = '';
        self.cheapestReturningFlight = '';
        self.message = 'Your #flyforless flight';
        /* OPT-44025 Start */
        self.goingFlightSelector = '.journey-selector-outbound';
        self.returningFlightSelector = '.journey-selector-inbound';
        self.flightRowSelector = '.journey-select_list .journey_inner';
        /* OPT-44025 End */

        self.reset();
        self.getCheapestFlights();
        self.setCSS();/* OPT-125524 */

        /* OPT-44025 Start */
        if ((self.cheapestGoingFlight !== '' &&
            Insider.dom(self.goingFlightSelector + ' ' + self.flightRowSelector).length > 1) ||
            (self.cheapestReturningFlight !== '' &&
            Insider.dom(self.returningFlightSelector + ' ' + self.flightRowSelector).length > 1)) { /* OPT-125524 */
            Insider.campaign.custom.show(self.variationId);

            if (!Insider.campaign.isControlGroup(self.variationId)) {
                self.addHtml();
                self.setCssClass(); /* OPT-48747 Start-End */
            }
        }
        /* OPT-44025 End */
    };

    self.reset = function () {
        Insider.dom('.ins-custom-hover-' + self.variationId).removeClass('ins-custom-hover-' + self.variationId);
        Insider.dom('.ins-custom-row-' + self.variationId).removeClass('ins-custom-row-' + self.variationId);
        Insider.dom('.ins-opened-border-css-' + self.variationId).removeClass('ins-opened-border-css-' + self.variationId);
        Insider.dom('.ins-custom-border').remove();
        Insider.dom('.ins-custom-style').remove(); /* OPT-125524 */
    };
    // OPT-8754 start
    self.getCheapestFlights = function () {

        if (self.isMultipleFlightsPresent(self.goingFlightSelector)) {
            self.getFlightRows('GoingFlight', self.goingFlightSelector + ' ' + self.flightRowSelector);

            if (sQuery('.journey-selector').length > 1 && self.isMultipleFlightsPresent(self.returningFlightSelector)) { /* OPT-44025 Start-End */
                self.maxValue = 99999999999;

                self.getFlightRows('ReturningFlight', self.returningFlightSelector + ' ' + self.flightRowSelector);
            }
        } else {
            self.reset();
        }
    };

    self.isMultipleFlightsPresent = function (parentSelector) {
        return Insider.dom(parentSelector + ' .journey_price .price').length > 1; /* OPT-44025 Start-End */
    };

    // OPT-8754 end
    self.getFlightRows = function (flightType, rowSelector) {
        sQuery(rowSelector).each(function (index, element) {

            if (Insider.dom(element).has('.journey-soldout_message').length === 0) { /* OPT-44025 Start-End */
                var price = Insider.dom('.price', element).text();
                var time = sQuery.trim((sQuery('.journey-schedule_duration_time', element).text()
                    .replace(/[^0-9]+/g, ''))); /* OPT-44025 Start-End */

                if (spApi.getLang() === 'ar_AR') {
                    setTimeout(function () {
                        sQuery('.ins-custom-border').addClass('arabic');
                    }, 1000);

                    self.message = 'أفضل عرض لرحلتك';
                }

                /* OPT-125524 START */
                if (Insider.systemRules.call('getLang') === 'en_US') {
                    setTimeout(function () {
                        Insider.dom('.ins-custom-border').addClass('english');
                    }, 1000);

                    self.message = 'here is your best deal';
                }
                /* OPT-125524 END */

                var flightComparisonNumber = parseFloat(price +
                    (time.length === 2 && time.slice(-1) !== 0 ? time.slice(0, 1) + '0' + time.slice(1) : time));

                if (self.maxValue > flightComparisonNumber) {
                    self.maxValue = flightComparisonNumber;

                    // OPT-8754 start
                    if (flightType === 'GoingFlight') {
                        self.cheapestGoingFlight = this;
                    } else if (flightType === 'ReturningFlight') {
                        self.cheapestReturningFlight = this;
                    }
                } else if (self.maxValue === flightComparisonNumber) {
                    if (flightType === 'GoingFlight') {
                        self.cheapestGoingFlight = '';
                    } else if (flightType === 'ReturningFlight') {
                        self.cheapestReturningFlight = '';
                    }
                }
                // OPT-8754 end
            }
        });
    };

    /* OPT-125524 START */
    self.setCSS = function () {
        var style =
        '.ins-border-text {' +
            'animation: blinker 1s step-start infinite;' +
        '}' +
        '@keyframes blinker {' +
            '50% {' +
                'opacity: 0;' +
            '}' +
        '}';

        Insider.dom('<style>').addClass('ins-custom-style').html(style).appendTo('head');
    };
    /* OPT-125524 END */

    self.addHtml = function () {
        Insider.dom(self.cheapestGoingFlight).addClass('ins-custom-row-' + self.variationId);
        Insider.dom(self.cheapestReturningFlight).addClass('ins-custom-row-' + self.variationId);
        Insider.dom('.ins-custom-row-' + self.variationId).addClass('ins-custom-hover-' + self.variationId);

        Insider.dom('.ins-custom-hover-' + self.variationId).prepend(
            '<div class="ins-custom-border">' +
                '<p class="ins-border-text">' + self.message + '<p>' +
            '</div>'
        );
    };

    /* OPT-48747 Start */
    self.setCssClass = function () {
        var customRowSelector = '.ins-custom-row-' + self.variationId;
        var borderElement = Insider.dom(customRowSelector + ' .ins-custom-border');
        var openRowCssClass = 'ins-opened-border-css-' +
            ((Insider.systemRules.call('getLang') === 'ar_AR') ? 'arabic-' : 'english-') + self.variationId;

        Insider.eventManager.off('click.price:button:' + self.variationId)
            .on('click.price:button:' + self.variationId, '.journey_price_button', function () {
                if (Insider.dom(customRowSelector).parent().find('.journey_fares_button-close').exists()) {
                    setTimeout(function () {
                        borderElement.addClass(openRowCssClass);
                    }, 500);
                } else if (Insider.dom('.' + openRowCssClass).exists()) {
                    borderElement.removeClass(openRowCssClass);
                }
            });

        Insider.eventManager.off('mousedown.close:button:' + self.variationId)
            .on('mousedown.close:button:' + self.variationId, '.journey_fares_button-close',
                function () {
                    Insider.dom('.' + openRowCssClass).exists() && borderElement.removeClass(openRowCssClass);
                });
    };
    /* OPT-48747 End */

    /* OPT-125524 START */
    self.setMutationObserver = function () {
        if (Insider.dom('notification-container').exists()) {
            var mutationObserver = new MutationObserver(function () {
                setTimeout(function () {
                    self.init();
                }, 1500);
            });

            mutationObserver.observe(Insider.dom('notification-container').nodes[0],
                {
                    attributes: true,
                    childList: true,
                    characterData: true,
                    subtree: true
                });
        }
    };

    self.triggerFunctions();
    /* OPT-125524 END */
})({});

false;