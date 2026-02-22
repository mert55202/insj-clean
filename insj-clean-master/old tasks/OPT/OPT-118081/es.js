/* OPT-92693 START */
(function (self) {
    'use strict';

    var builderId = 4809; /* OPT-114621 */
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
                    labelText: 'Espacio para las piernas',
                    topMargin: '178px'
                },
                2: {
                    labelText: 'Primeros en salir',
                    topMargin: '240px'
                },
                6: {
                    labelText: 'Sentarse juntos',
                    topMargin: '402px'
                },
                11: {
                    labelText: 'Filas de salida de emergencia',
                    topMargin: isChrome ? '591px' : '588px'
                },
                13: {
                    labelText: 'El precio más bajo',
                    topMargin: isChrome ? '693px' : '686px'
                }
            };
        } else if (seatNumber === 36) {
            specificSeatNumbers = {
                1: {
                    labelText: 'Espacio para las piernas',
                    topMargin: '176px'
                },
                2: {
                    labelText: 'Primeros en salir',
                    topMargin: '240px'
                },
                4: {
                    labelText: 'Filas de salida de emergencia',
                    topMargin: isChrome ? '331px' : '329px'
                },
                8: {
                    labelText: 'Sentarse juntos',
                    topMargin: isChrome ? '497px' : '494px'
                },
                13: {
                    labelText: 'El precio más bajo',
                    topMargin: isChrome ? '692px' : '689px'
                },
                17: {
                    labelText: 'Filas de salida de emergencia',
                    topMargin: isChrome ? '850px' : '842px'
                },
                18: {
                    labelText: 'El precio más bajo',
                    topMargin: isChrome ? '917px' : '910px'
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