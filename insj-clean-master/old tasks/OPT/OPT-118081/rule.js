/* OPT-92693 START */
(function (self) {
    'use strict';

    var builderId = 4810; /* OPT-114621 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isCairoRoute = Insider.utils.getDataFromDataLayer('currentPage').indexOf('CAI') > -1;
    var isE5Hub = Insider.utils.getDataFromDataLayer('carrierCode').indexOf('E5') > -1;
    /* OPT-94262 START */
    var isSeatSelected = ((Insider.storage.get('ins-user-behaviors') || {}).isSeatSelected || false);
    /* OPT-94262 END */
    var specificSeatNumbers = {};
    var seatLabelsHTML = '';

    var classes = {
        headingMargin: 'ins-heading-margin-' + variationId,
        seatLabel: 'ins-seat-label-' + variationId,
        rowGapMargin: 'ins-row-gap-' + variationId,
        firstFligt: 'ins-first-flight-' + variationId,
        customStyle: 'ins-custom-style-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    self.init = function () {
        /* OPT-94262 START */
        self.setEvents();
        /* OPT-94262 END */
        var totalSeatsNumber = Insider.dom('.row-number').length;

        if (!isCairoRoute && !isE5Hub &&
            (totalSeatsNumber === 28 || totalSeatsNumber === 29 || totalSeatsNumber === 36)) { /* OPT-94262 */
            self.setSeatNumbers(totalSeatsNumber);

            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setSeatLabels();
                self.setCSS();
            }

            Insider.campaign.custom.show(variationId);

            return true;
        }
    };

    self.setSeatNumbers = function (seatNumber) {
        /* OPT-114621 START */
        var isChrome = Insider.browser.name === 'Chrome';

        if (seatNumber === 28 || seatNumber === 29) {
            specificSeatNumbers = {
                1: {
                    labelText: 'Plus de place pour les jambes',
                    topMargin: '170px'
                },
                2: {
                    labelText: 'Sièges à l’avant',
                    topMargin: '240px'
                },
                6: {
                    labelText: 'S\'asseoir ensemble',
                    topMargin: '402px'
                },
                11: {
                    labelText: 'Issues de secours',
                    topMargin: isChrome ? '597px' : '592px'
                },
                13: {
                    labelText: 'Petit prix',
                    topMargin: isChrome ? '693px' : '688px'
                }
            };
        } else if (seatNumber === 36) {
            specificSeatNumbers = {
                1: {
                    labelText: 'Plus de place pour les jambes',
                    topMargin: '170px'
                },
                2: {
                    labelText: 'Sièges à l’avant',
                    topMargin: '242px'
                },
                4: {
                    labelText: 'S\'asseoir ensemble',
                    topMargin: '337px'
                },
                8: {
                    labelText: 'Issues de secours',
                    topMargin: '497px'
                },
                13: {
                    labelText: 'Petit prix',
                    topMargin: isChrome ? '692px' : '687px'
                },
                17: {
                    labelText: 'Issues de secours',
                    topMargin: isChrome ? '855px' : '847px'
                },
                18: {
                    labelText: 'Petit prix',
                    topMargin: isChrome ? '918px' : '909px'
                }
            };
        }
        /* OPT-114621 END */
    };

    self.reset = function () {
        Insider.dom(selectors.customStyle + ',' + selectors.seatLabel).remove();

        Insider.dom(selectors.rowGapMargin).removeClass(classes.rowGapMargin);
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
            /* OPT-114621 START */
            'text-align: center;' +
            'line-height: 12px;' +
            /* OPT-114621 END */
            'width: 94%;' +
            'display: flex;' +
            'color: #FF9566;' + /* OPT-96011 */
            'justify-content: center;' +
        '}' +
        selectors.rowGapMargin + '{' +
            'margin-top: 30px;' +
        '}';

        Insider.dom('<style>').addClass(classes.customStyle).html(style).appendTo('head');
    };

    /* OPT-94262 START */
    self.setEvents = function () {
        /* OPT-97784 START */
        Insider.eventManager.once('click.next:sector:' + variationId,
            '[translate="lbl_extra_nextSector"], .radio > label', function () {
                setTimeout(function () {
                    var totalSeatsNumber = Insider.dom('.row-number').length;

                    if (totalSeatsNumber === 28 || totalSeatsNumber === 29 || totalSeatsNumber === 36) {
                        self.reset();
                        self.setSeatNumbers(totalSeatsNumber);
                        self.setSeatLabels();
                        self.setCSS();
                    }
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

    return self.init();
})({});
/* OPT-92693 END */