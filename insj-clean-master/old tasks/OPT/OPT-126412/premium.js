/* OPT-92693 START */
(function (self) {
    'use strict';

    var builderId = 4031;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isCairoRoute = Insider.utils.getDataFromDataLayer('currentPage').indexOf('CAI') > -1;
    var isE5Hub = Insider.utils.getDataFromDataLayer('carrierCode').indexOf('E5') > -1;
    var isSeatSelected = ((Insider.storage.get('ins-user-behaviors') || {}).isSeatSelected || false); /* OPT-94262 */
    var is3OCode = Insider.utils.getDataFromDataLayer('carrierCode').indexOf('3O') > -1; /* OPT-118077 */
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var specificSeatNumbers = {};
    var seatLabelsHTML = '';

    var classes = {
        headingMargin: 'ins-heading-margin-' + variationId,
        seatLabel: 'ins-seat-label-' + variationId,
        rowGapMargin: 'ins-row-gap-' + variationId,
        firstFligt: 'ins-first-flight-' + variationId,
        customStyle: 'ins-custom-style-' + variationId,
        hideClass: 'ins-hide-class-' + variationId /* OPT-118077 */
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    self.init = function () {
        self.setEvents(); /* OPT-94262 */

        var totalSeatsNumber = Insider.dom('.row-number').length;

        if (spApi.inBoundFare === 'Basic' && !isCairoRoute && !isE5Hub && /* OPT-117278 */
            (totalSeatsNumber === 28 || totalSeatsNumber === 29 || totalSeatsNumber === 36)) { /* OPT-94262 */
            self.createCampaign(totalSeatsNumber);
        /* OPT-118077 START */
        } else if (totalSeatsNumber === 37 && is3OCode) {
            self.createCampaign(totalSeatsNumber);
            self.hidePremiumSeats();
        }
        /* OPT-118077 END */
    };

    /* OPT-118077 START */
    self.createCampaign = function (seatNumber) {
        if (!isControlGroup) {
            self.setSeatNumbers(seatNumber);
            self.reset();
            self.setSeatLabels();
            self.setCSS();
        }

        Insider.campaign.custom.show(variationId);

        return true;
    };
    /* OPT-118077 END */

    self.setSeatNumbers = function (seatNumber) {
        if (seatNumber === 28 || seatNumber === 29) { /* OPT-94262 */
            specificSeatNumbers = {
                1: {
                    labelText: 'Extra Legroom',
                    topMargin: '174px'
                },
                2: {
                    labelText: 'First ones to leave',
                    topMargin: '237px' /* OPT-99506 */
                },
                6: {
                    labelText: 'Sit together',
                    topMargin: '399px' /* OPT-99506 */
                },
                11: {
                    labelText: 'Exit rows',
                    topMargin: '594px' /* OPT-99506 */
                },
                13: {
                    labelText: 'Lowest price',
                    topMargin: '689px' /* OPT-99506 */
                }
            };
        } else if (seatNumber === 36) {
            specificSeatNumbers = {
                1: {
                    labelText: 'Extra Legroom',
                    topMargin: '172px'
                },
                2: {
                    labelText: 'First ones to leave',
                    topMargin: '240px' /* OPT-99506 */
                },
                /* OPT-96011 START */
                4: {
                    labelText: 'Early exit',
                    topMargin: '334px' /* OPT-99506 */
                },
                /* OPT-96011 END */
                8: {
                    labelText: 'Sit together',
                    topMargin: '492px' /* OPT-99506 */
                },
                13: {
                    labelText: 'Lowest price',
                    topMargin: '688px' /* OPT-99506 */
                },
                17: {
                    labelText: 'Exit row',
                    topMargin: '853px' /* OPT-99506 */
                },
                18: {
                    labelText: 'Lowest price',
                    topMargin: '913px' /* OPT-99506 */
                }
            };
        } else if (seatNumber === 37) {
            /* OPT-118077 START */
            specificSeatNumbers = {
                1: {
                    labelText: 'Premium Seats',
                    topMargin: '172px'
                },
                5: {
                    labelText: 'Extra Legroom',
                    topMargin: '335px'
                },
                6: {
                    labelText: 'First ones to leave',
                    topMargin: '399px'
                },
                10: {
                    labelText: 'Exit rows',
                    topMargin: '561px'
                },
                12: {
                    labelText: 'Sit together',
                    topMargin: '657px'
                },
                15: {
                    labelText: 'Lowest price',
                    topMargin: '786px'
                }
            };
        }
        /* OPT-118077 END */
    };

    self.reset = function () {
        Insider.dom(selectors.customStyle + ',' + selectors.seatLabel).remove();

        Insider.dom(selectors.rowGapMargin).removeClass(classes.rowGapMargin);
        Insider.dom('.seat').removeClass(classes.hideClass); /* OPT-118077 */
    };

    self.setSeatLabels = function () {
        seatLabelsHTML = ''; /* OPT-97784 */

        Object.keys(specificSeatNumbers).forEach(function (key) {
            Insider.dom('.seats-row.row-' + key).addClass(classes.rowGapMargin);

            seatLabelsHTML +=
            '<div class="' + classes.seatLabel + '" style="top:' + specificSeatNumbers[key].topMargin + ';">' +
            specificSeatNumbers[key].labelText +
            '</div>';
        });

        Insider.dom('section .Y').append(seatLabelsHTML);
    };

    self.setCSS = function () {
        var style =
        selectors.seatLabel + '{' +
            'position: absolute;' +
            'right: 5px;' +
            'font-size: 12px;' +
            'font-weight: bold;' +
            'width: 94%;' +
            'display: flex;' +
            'color: #FF9566;' + /* OPT-96011 */
            'justify-content: center;' +
        '}' +
        selectors.rowGapMargin + '{' +
            'margin-top: 30px;' +
        '}' +
        /* OPT-118077 START */
        selectors.hideClass + '{' +
            'visibility: hidden !important;' +
        '}';
        /* OPT-118077 END */

        Insider.dom('<style>').addClass(classes.customStyle).html(style).appendTo('head');
    };

    /* OPT-94262 START */
    self.setEvents = function () {
        /* OPT-97784 START */
        Insider.eventManager.once('click.next:sector:' + variationId,
            '[translate="lbl_extra_nextSector"], .radio > label', function () {
                setTimeout(function () {
                    /* OPT-117278 START */
                    self.reset();

                    var isOutBound = Number(Insider.dom('.radio-section.highlighted').attr('id'));
                    var totalSeatsNumber = Insider.dom('.row-number').length;

                    if ((!isOutBound && spApi.inBoundFare === 'Basic') ||
                        (isOutBound && spApi.outBoundFare === 'Basic')) {
                        if (totalSeatsNumber === 28 || totalSeatsNumber === 29 || totalSeatsNumber === 36) {
                            self.createCampaign(totalSeatsNumber);
                        }
                        /* OPT-117278 END */

                    /* OPT-118077 START */
                    } else if (totalSeatsNumber === 37 && is3OCode) {
                        self.createCampaign(totalSeatsNumber);
                        self.hidePremiumSeats();
                    }
                    /* OPT-118077 END */
                }, 2500);
            });
        /* OPT-97784 END */

        if (isSeatSelected) { /* OPT-97784 */
            if (typeof Insider.__external.sendCustomGoal === 'function') {
                if (Insider.systemRules.call('isOnAfterPaymentPage')) {
                    Insider.__external.sendCustomGoal(builderId, 345, true);
                }
            } else {
                Insider.logger.log('sendCustomGoal is not a function');
            }
        }
    };
    /* OPT-94262 END */

    /* OPT-118077 START */
    self.hidePremiumSeats = function () {
        !isControlGroup && Insider.dom('#1B, #1E, #2B, #2E, #3B, #3E').closest('.seat').addClass(classes.hideClass);
    };
    /* OPT-118077 END */

    return self.init();
})({});
/* OPT-92693 END */