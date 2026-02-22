/* OPT-92693 START */
(function (self) {
    'use strict';

    /* OPT-118081 START */
    var language = Insider.systemRules.getLang();
    var builderId = {
        en_US: 5001, /* OPT-119564 */
        it_IT: 5185,
        es_ES: 5195,
        fr_FR: 5196
    }[language];
    /* OPT-118081 END */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isCairoRoute = Insider.utils.getDataFromDataLayer('currentPage').indexOf('CAI') > -1;
    var isE5Hub = Insider.utils.getDataFromDataLayer('carrierCode').indexOf('E5') > -1;
    /* OPT-94262 START */
    var isSeatSelected = ((Insider.storage.get('ins-user-behaviors') || {}).isSeatSelected || false);
    /* OPT-94262 END */
    var specificSeatNumbers = {};
    var seatLabelsHTML = '';
    var totalSeatsNumber = 0;

    var classes = {
        headingMargin: 'ins-heading-margin-' + variationId,
        seatLabel: 'ins-seat-label-' + variationId,
        rowGapMargin: 'ins-row-gap-' + variationId,
        firstFligt: 'ins-first-flight-' + variationId,
        customStyle: 'ins-custom-style-' + variationId,
        /* OPT-115280 START */
        popupImage: 'ins-popup-image-' + variationId,
        popupSeatPrice: 'ins-popup-seat-price-' + variationId,
        popupSeatNumber: 'ins-popup-seat-number-' + variationId,
        /* OPT-116641 START */
        popupWrapper: 'ins-adjust-popup-wrapper-' + variationId,
        joinClass: 'sp-custom-' + variationId + '-1',
        /* OPT-116641 END */
        /* OPT-115280 END */
        hideItem: 'ins-hide-item-' + variationId,
        /* OPT-127706 START */
        positionChanged: 'ins-position-changed-' + variationId,
        positionTopZero: 'ins-position-top-zero-' + variationId
        /* OPT-127706 END */
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    /* OPT-118081 START */
    var labelTexts = {
        /* OPT-119564 START */
        en_US: [
            'Extra Legroom',
            'First ones to leave',
            'Sit together',
            'Lowest price',
            'Exit row',
            'Exit rows',
            'Early exit',
        ],
        /* OPT-119564 END */
        it_IT: [
            'Spazio extra per le gambe',
            'I primi a partire',
            'Sedetevi insieme',
            'File delle uscite di sicurezza',
            'Prezzo più basso'
        ],
        es_ES: [
            'Espacio para las piernas',
            'Primeros en salir',
            'Sentarse juntos',
            'Filas de salida de emergencia',
            'El precio más bajo'
        ],
        fr_FR: [
            'Plus de place pour les jambes',
            'Sièges à l’avant',
            'S\'asseoir ensemble',
            'Issues de secours',
            'Petit prix'
        ]
    }[language];

    var imageLinks = [
        'https://image.useinsider.com/airarabia/defaultImageLibrary/exit-rows-1677513530.jpeg',
        'https://image.useinsider.com/airarabia/defaultImageLibrary/extra-legroom-1677518657.jpeg',
        'https://image.useinsider.com/airarabia/defaultImageLibrary/first-ones-to-leave-1677518859.jpeg'
    ];
    var seatImages = {
        /* OPT-119564 START */
        en_US: {
            'Exit rows': imageLinks[0],
            'Exit row': imageLinks[0],
            'Extra Legroom': imageLinks[1],
            'First ones to leave': imageLinks[2]
        },
        /* OPT-119564 END */
        it_IT: {
            'File delle uscite di sicurezza': imageLinks[0],
            'Spazio extra per le gambe': imageLinks[1],
            'I primi a partire': imageLinks[2]
        },
        es_ES: {
            'Filas de salida de emergencia': imageLinks[0],
            'Espacio para las piernas': imageLinks[1],
            'Primeros en salir': imageLinks[2]
        },
        fr_FR: {
            'Issues de secours': imageLinks[0],
            'Plus de place pour les jambes': imageLinks[1],
            'Sièges à l’avant': imageLinks[2]
        }
    }[language];

    var selectedFares = Insider.storage.localStorage.get('ins-selected-fares-opt-100482') || {
        departure: 'basic',
        returning: 'basic'
    };
    /* OPT-118081 END */

    self.init = function () {
        totalSeatsNumber = Insider.dom('.row-number').length;

        if (!isCairoRoute && !isE5Hub && (((selectedFares.departure === 'basic' || selectedFares.departure === 'lite' ||
            selectedFares.returning === 'basic' || selectedFares.returning === 'lite') && /* OPT-118081 */
            (totalSeatsNumber === 28 || totalSeatsNumber === 34 || totalSeatsNumber === 36)) ||/* OPT-115280 */
            (selectedFares.departure === 'premium' || selectedFares.returning === 'premium'))) { /* OPT-126412 */
            self.setSeatNumbers(totalSeatsNumber);

            if (!Insider.campaign.isControlGroup(variationId)
                && (selectedFares.departure === 'basic' || selectedFares.departure === 'lite' /* OPT-118081 */
                || selectedFares.departure === 'premium')) { /* OPT-126412 */
                self.reset();
                self.setSeatLabels(totalSeatsNumber);
                self.setCSS();
            }

            (selectedFares.departure === 'basic' || selectedFares.departure === 'lite'
                || selectedFares.departure === 'premium') &&
                Insider.fns.hasParameter('extras/seats') && Insider.campaign.custom.show(variationId); /* OPT-126412 */

            self.setEvents(); /* OPT-118081 */
        }
    };

    /* OPT-118081 START */
    self.detectFlightFare = function () {
        selectedFares = Insider.storage.localStorage.get('ins-selected-fares-opt-100482') || {
            departure: 'basic',
            returning: 'basic'
        };

        var fareSelections = {
            departure: true,
            returning: true
        };
        var activeWay = (Insider.dom('.ico.ng-scope').attr('ng-if') || '')
            .indexOf('outbound') > -1 ? 'departure' : 'returning';

        Object.keys(selectedFares).forEach(function (flight) {
            if (selectedFares[flight] === 'lite' || selectedFares[flight] === 'basic'
                || selectedFares[flight] === 'premium') { /* OPT-126412 */
                fareSelections[flight] = true;
            } else {
                fareSelections[flight] = false;
            }
        });

        return fareSelections[activeWay];
    };
    /* OPT-118081 END */

    self.setSeatNumbers = function (seatNumber) {
        if (seatNumber === 28) { /* OPT-94262 */
            specificSeatNumbers = {
                1: {
                    labelText: labelTexts[0], /* OPT-118081 */
                    topMargin: '174px'
                },
                2: {
                    labelText: labelTexts[1], /* OPT-118081 */
                    topMargin: '237px' /* OPT-99506 */
                },
                6: {
                    labelText: labelTexts[2], /* OPT-118081 */
                    topMargin: '399px' /* OPT-99506 */
                },
                11: {
                    labelText: language === 'en_US' ? labelTexts[5] : labelTexts[3], /* OPT-119564 */
                    topMargin: '594px' /* OPT-99506 */
                },
                13: {
                    labelText: language === 'en_US' ? labelTexts[3] : labelTexts[4], /* OPT-125588 */
                    topMargin: '689px' /* OPT-99506 */
                }
            };
        } else if (seatNumber === 34) { /* OPT-121769 */
            specificSeatNumbers = {
                1: {
                    labelText: labelTexts[0], /* OPT-118081 */
                    topMargin: '172px'
                },
                2: {
                    labelText: labelTexts[1], /* OPT-118081 */
                    topMargin: '240px' /* OPT-99506 */
                },
                /* OPT-96011 START */
                4: {
                    labelText: (language === 'fr_FR' ? labelTexts[2] : labelTexts[3]), /* OPT-118081 */
                    topMargin: '334px' /* OPT-99506 */
                },
                /* OPT-96011 END */
                8: {
                    labelText: language === 'fr_FR' ? labelTexts[3] : labelTexts[2], /* OPT-118081 */
                    topMargin: '492px' /* OPT-99506 */
                },
                /* OPT-119564 13: {
                    labelText: language === 'en_US' ? labelTexts[3] : labelTexts[4],  OPT-119564 
                    topMargin: '688px'  OPT-99506 
                }*/
                17: {
                    labelText: language === 'en_US' ? labelTexts[4] : labelTexts[3], /* OPT-119564 */
                    topMargin: '820px', /* OPT-119564 */
                },
                18: {
                    labelText: language === 'en_US' ? labelTexts[3] : labelTexts[4], /* OPT-119564 */
                    topMargin: '883px', /* OPT-119564 */
                },
                /* OPT-121769 START */
                23: {
                    labelText: language === 'en_US' ? labelTexts[4] : labelTexts[3],
                    topMargin: '1077px',
                },
                24: {
                    labelText: language === 'en_US' ? labelTexts[3] : labelTexts[4],
                    topMargin: '1139px',
                }
                /* OPT-121769 END */
            };

            /* OPT-119564 START */
            if (language === 'en_US') {
                specificSeatNumbers[4].labelText = labelTexts[6];
            }
            /* OPT-119564 END */
        } else if (seatNumber === 36) { /* OPT-121769 */
            specificSeatNumbers = {
                1: {
                    labelText: labelTexts[0], /* OPT-118081 */
                    topMargin: '172px'
                },
                2: {
                    labelText: labelTexts[1], /* OPT-118081 */
                    topMargin: '240px' /* OPT-99506 */
                },
                /* OPT-96011 START */
                4: {
                    labelText: (language === 'fr_FR' ? labelTexts[2] : labelTexts[3]), /* OPT-118081 */
                    topMargin: '334px' /* OPT-99506 */
                },
                /* OPT-96011 END */
                8: {
                    labelText: language === 'fr_FR' ? labelTexts[3] : labelTexts[2], /* OPT-118081 */
                    topMargin: '492px' /* OPT-99506 */
                },
                13: {
                    labelText: language === 'en_US' ? labelTexts[3] : labelTexts[4], /* OPT-119564 */
                    topMargin: '688px' /* OPT-99506 */
                },
                17: {
                    labelText: language === 'en_US' ? labelTexts[4] : labelTexts[3], /* OPT-119564 */
                    topMargin: '853px' /* OPT-99506 */
                },
                18: {
                    labelText: language === 'en_US' ? labelTexts[3] : labelTexts[4], /* OPT-119564 */
                    topMargin: '913px' /* OPT-99506 */
                },
                /* OPT-121769 START */
                27: {
                    labelText: language === 'en_US' ? labelTexts[4] : labelTexts[3],
                    topMargin: '1239px',
                },
                28: {
                    labelText: language === 'en_US' ? labelTexts[3] : labelTexts[4],
                    topMargin: '1300px',
                }
                /* OPT-121769 END */
            };

            /* OPT-119564 START */
            if (language === 'en_US') {
                specificSeatNumbers[4].labelText = labelTexts[6];
            }
        /* OPT-119564 END */
        /* OPT-126412 START */
        } else if (seatNumber === 37) {
            specificSeatNumbers = {
                1: {
                    labelText: 'Premium Seats',
                    topMargin: '172px'
                },
                5: {
                    labelText: 'Extra Legroom',
                    topMargin: '303px'
                },
                6: {
                    labelText: 'First ones to leave',
                    topMargin: '366px'
                },
                10: {
                    labelText: 'Exit rows',
                    topMargin: '528px'
                },
                12: {
                    labelText: 'Sit together',
                    topMargin: '624px'
                },
                15: {
                    labelText: 'Lowest price',
                    topMargin: '754px'
                }
            };
        }
        /* OPT-126412 END */
    };

    self.reset = function () {
        Insider.dom(selectors.customStyle + ',' + selectors.seatLabel).remove();

        Insider.dom(selectors.rowGapMargin).removeClass(classes.rowGapMargin); /* ek */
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

        /* OPT-126412 START */
        if (totalSeatsNumber === 37) {
            for (var i = 1; i < 5; i++) {
                Insider.dom('.seats-row.row-' + i).accessNodes(function (node) {
                    Insider.dom(node).find('span:visible:eq(1)').addClass(classes.hideItem);
                });
            }

            Insider.dom('.seats-row.row-4').hide();
        }
        /* OPT-126412 END */

        Insider.dom('section .Y').append(seatLabelsHTML);
    };

    self.setCSS = function () {
        var style =
            selectors.seatLabel + ' {' +
            'position: absolute;' +
            'right: 5px;' +
            'font-size: 12px;' +
            'font-weight: bold;' +
            'width: 94%;' +
            'display: flex;' +
            'color: #FF9566;' + /* OPT-96011 */
            'justify-content: center;' +
            'white-space: nowrap;' + /* OPT-118081 */
            '}' +
            selectors.rowGapMargin + ' {' +
            'margin-top: 30px;' +
            '}' +
            /* OPT-115280 START */
            selectors.popupImage + ' {' +
            'max-width: 200px;' +
            'margin-bottom: 3px;' +
            '}' +
            selectors.popupSeatPrice + ' {' +
            'display: flex !important;' +
            '}' +
            selectors.popupSeatNumber + ':after {' +
            'content: " - ";' +
            '}' +
            /* OPT-116641 START */
            selectors.popupWrapper + ' {' +
            'opacity: 1 !important;' +
            'min-width: max-content !important;' + /* OPT-125588 */
            '}' +
            /* OPT-126412 START */
            selectors.hideItem + ' {' +
                'opacity: 0 !important;' +
                'cursor: default !important;' +
            '}' +
            /* OPT-126412 END */
            /* OPT-127706 START */
            selectors.positionTopZero + ' {' +
                'top: 0 !important' +
            '}';
        /* OPT-127706 END */
        /* OPT-116641 END */
        /* OPT-115280 END */

        Insider.dom('<style>').addClass(classes.customStyle).html(style).appendTo('head');
    };

    /* OPT-94262 START */
    self.setEvents = function () {
        /* OPT-97784 START */
        Insider.eventManager.once('click.next:sector:' + variationId,
            '[translate="lbl_extra_nextSector"], .radio > label', function () {
                setTimeout(function () {

                    totalSeatsNumber = Insider.dom('.row-number').length;

                    if (((totalSeatsNumber === 28 || totalSeatsNumber === 34 || totalSeatsNumber === 36)
                        || (selectedFares.departure === 'premium' || selectedFares.returning === 'premium')) && /* OPT-126412 */
                        self.detectFlightFare() === true) {/* OPT-118081 */
                        if (!Insider.campaign.isControlGroup(variationId)) {
                            self.reset();
                            self.setSeatNumbers(totalSeatsNumber);
                            self.setSeatLabels();
                            self.setCSS();
                        }

                        Insider.fns.hasParameter('extras/seats') && Insider.campaign.custom.show(variationId); /* OPT-126412 */
                    }
                }, 3000);
            });
        /* OPT-97784 END */

        /* OPT-115280 START */
        /* OPT-116641 START */
        Insider.dom('.seat').addClass(classes.joinClass);
        /* OPT-116641 END */

        if (Insider.fns.hasParameter('/extras/seats/')) {
            Insider.fns.onElementLoaded('#aircraft-modal-map', function () {
                /* OPT-118081 START */
                Insider.eventManager.once('mouseover.ins:seat11' + variationId, '.seat-available', function (e) {
                    if (self.detectFlightFare() === false) {
                        self.reset();
                    } else {
                        setTimeout(function () {
                            var $seat = Insider.dom(e._originalTarget);
                            var $addedNode = $seat.parents('.seats-row').find('.tooltip');
                            var $tooltipArrow = $addedNode.find('.tooltip-arrow'); /* OPT-127706 */
                            var currentRowIndex = Number($seat.attr('id').slice(0, -1)) || 0;
                            /* OPT-118081 END */
                            var currentArea = Object.entries(specificSeatNumbers).reverse()
                                .find(function (specificSeatNumber) {
                                    return currentRowIndex >= specificSeatNumber[0];
                                });

                            var currentAreaLabel = (currentArea[1] || {}).labelText || '';
                            /* OPT-119564 START */

                            totalSeatsNumber = Insider.dom('.row-number').length;
                            var exitRowTexts = ['File delle uscite di sicurezza', 'Filas de salida de emergencia',
                                'Issues de secours', 'Exit row', 'Exit rows'];
                            /* OPT-119564 END */

                            $addedNode.addClass(classes.popupWrapper); /* OPT-116641 */
                            $addedNode.find('.seat-number').addClass(classes.popupSeatNumber);
                            $addedNode.find('.seat-price').addClass(classes.popupSeatPrice);

                            /* OPT-119564 START */
                            if (exitRowTexts.indexOf(currentAreaLabel) > -1 && totalSeatsNumber === 28) {
                                return;
                            }
                            /* OPT-119564 END */

                            seatImages[currentAreaLabel] && !$addedNode.find(selectors.popupImage).exists() /* OPT-118081 */
                                && $addedNode.prepend('<img class="' + classes.popupImage + '" src="' + (seatImages[currentAreaLabel]) + '" />');

                            /* OPT-127706 START */
                            if ($addedNode.find(selectors.popupImage).exists()) {
                                var tooltipArrowPosition = Math.abs($addedNode.nodes[0].getBoundingClientRect().y
                                    - e.clientY);

                                if (tooltipArrowPosition < 10) {
                                    tooltipArrowPosition = 10;
                                }

                                $addedNode.addClass(classes.positionChanged + ' ' + classes.positionTopZero);
                                $tooltipArrow.addClass(classes.positionChanged)
                                    .css('top', tooltipArrowPosition, 'important');
                            }
                            /* OPT-127706 END */
                        }, 250);
                    }
                });
            }).listen();
        }

        /* OPT-115280 END */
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

    self.init();
})({});

false; /* OPT-126412 */
/* OPT-92693 END */