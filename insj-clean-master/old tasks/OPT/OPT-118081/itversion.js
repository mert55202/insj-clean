/* OPT-92693 START */
(function (self) {
    'use strict';

    var builderId = 5185; /* OPT-118081 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isCairoRoute = Insider.utils.getDataFromDataLayer('currentPage').indexOf('CAI') > -1;
    var isE5Hub = Insider.utils.getDataFromDataLayer('carrierCode').indexOf('E5') > -1;
    /* OPT-94262 START */
    var isSeatSelected = ((Insider.storage.get('ins-user-behaviors') || {}).isSeatSelected || false);
    /* OPT-94262 END */
    var specificSeatNumbers = {};
    var seatLabelsHTML = '';
    /* OPT-118081 START */
    var selectedFares = Insider.storage.localStorage.get('ins-selected-fares-opt-100482') || {};
    var fareSelections = {
        departure: true,
        returning: true
    };
    var activeWay = Insider.dom('.w-section > div:first').hasClass('highlighted') ? 'departure' : 'returning';

    Object.keys(selectedFares).forEach(function (flight) {
        if (selectedFares[flight] === 'lite' || selectedFares[flight] === 'basic') {
            fareSelections[flight] = true;
        } else {
            fareSelections[flight] = false;
        }
    });
    /* OPT-118081 END */
    /* OPT-116641 START */
    var seatEvent = dataLayer.reverse().find(function (data) {
        return data.event === 'extras-seats';
    }) || {};
    /* OPT-116641 END */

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
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    /* OPT-115280 START */
    var seatImages = {
        /* OPT-118081 START */
        'File delle uscite di sicurezza': 'https://image.useinsider.com/airarabia/defaultImageLibrary/exit-rows-1677513530.jpeg',
        'Spazio extra per le gambe': 'https://image.useinsider.com/airarabia/defaultImageLibrary/extra-legroom-1677518657.jpeg',
        'I primi a partire': 'https://image.useinsider.com/airarabia/defaultImageLibrary/first-ones-to-leave-1677518859.jpeg'
        /* OPT-118081 END */
    };
    /* OPT-115280 END */

    self.init = function () {
        /* OPT-94262 START */
        self.setEvents();
        /* OPT-94262 END */
        var totalSeatsNumber = Insider.dom('.row-number').length;

        if (!isCairoRoute && !isE5Hub && (seatEvent.outboundFare === 'Basic' || seatEvent.outboundFare === 'Lite') && /* OPT-118081 */
            (totalSeatsNumber === 28 || totalSeatsNumber === 34 || totalSeatsNumber === 36)) { /* OPT-115280 */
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
        if (seatNumber === 28) { /* OPT-94262 */
            specificSeatNumbers = {
                1: {
                    labelText: 'Spazio extra per le gambe', /* OPT-118081 */
                    topMargin: '174px'
                },
                2: {
                    labelText: 'I primi a partire', /* OPT-118081 */
                    topMargin: '237px' /* OPT-99506 */
                },
                6: {
                    labelText: 'Sedetevi insieme', /* OPT-118081 */
                    topMargin: '399px' /* OPT-99506 */
                },
                11: {
                    labelText: 'File delle uscite di sicurezza', /* OPT-118081 */
                    topMargin: '594px' /* OPT-99506 */
                },
                13: {
                    labelText: 'Prezzo più basso', /* OPT-118081 */
                    topMargin: '689px' /* OPT-99506 */
                }
            };
        } else if (seatNumber === 34 || seatNumber === 36) { /* OPT-115280 */
            specificSeatNumbers = {
                1: {
                    labelText: 'Spazio extra per le gambe', /* OPT-118081 */
                    topMargin: '172px'
                },
                2: {
                    labelText: 'I primi a partire', /* OPT-118081 */
                    topMargin: '240px' /* OPT-99506 */
                },
                /* OPT-96011 START */
                4: {
                    labelText: 'File delle uscite di sicurezza', /* OPT-118081 */
                    topMargin: '334px' /* OPT-99506 */
                },
                /* OPT-96011 END */
                8: {
                    labelText: 'Sedetevi insieme', /* OPT-118081 */
                    topMargin: '492px' /* OPT-99506 */
                },
                13: {
                    labelText: 'Prezzo più basso', /* OPT-118081 */
                    topMargin: '688px' /* OPT-99506 */
                },
                17: {
                    labelText: 'File delle uscite di sicurezza', /* OPT-118081 */
                    topMargin: '853px' /* OPT-99506 */
                },
                18: {
                    labelText: 'Prezzo più basso', /* OPT-118081 */
                    topMargin: '913px' /* OPT-99506 */
                }
            };
        }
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
        selectors.seatLabel + ' {' +
            'position: absolute;' +
            'right: 5px;' +
            'font-size: 12px;' +
            'font-weight: bold;' +
            'width: 94%;' +
            'display: flex;' +
            'color: #FF9566;' + /* OPT-96011 */
            'justify-content: center;' +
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
        '}';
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
                    var totalSeatsNumber = Insider.dom('.row-number').length;

                    if (totalSeatsNumber === 28 || totalSeatsNumber === 34 || totalSeatsNumber === 36 &&
                        (seatEvent.outboundFare === 'Basic' || seatEvent.outboundFare === 'Lite')) { /* OPT-118081 */
                        self.reset();
                        self.setSeatNumbers(totalSeatsNumber);
                        self.setSeatLabels();
                        self.setCSS();
                    }
                }, 2500);
            });
        /* OPT-97784 END */

        /* OPT-115280 START */
        /* OPT-116641 START */
        Insider.dom('.seat').addClass(classes.joinClass);

        Insider.__external.mutationObserver116641 && Insider.__external.mutationObserver116641.disconnect();
        /* OPT-116641 END */

        if (Insider.fns.hasParameter('/extras/seats/')) {

            Insider.fns.onElementLoaded('#aircraft-modal-map', function ($airCraftModel) {

                Insider.__external.mutationObserver116641 = new MutationObserver(function (mutationRecords) { /* OPT-116641 */
                    /* OPT-118081 START */
                    activeWay = Insider.dom('.w-section > div:first').hasClass('highlighted') ? 'departure' : 'returning';

                    if (fareSelections[activeWay] === false) {
                        self.reset();
                    } else {
                    /* OPT-END START */
                        mutationRecords.forEach(function (mutationRecord) {
                            mutationRecord.addedNodes.forEach(function (addedNode) {
                                if (Insider.dom(mutationRecord.target).hasClass('seats-row')) {
                                    var $addedNode = Insider.dom(addedNode);

                                    if ($addedNode.hasClass('tooltip')) {
                                        var currentRowIndex = Number((($addedNode.parents('.seats-row').attr('class') || '')
                                            .split(' ').find(function (rowClass) {
                                                return rowClass.startsWith('row-');
                                            }) || '').replace('row-', '')) || 0;

                                        var currentArea = Object.entries(specificSeatNumbers).reverse()
                                            .find(function (specificSeatNumber) {
                                                return currentRowIndex >= specificSeatNumber[0];
                                            });

                                        var currentAreaLabel = (currentArea[1] || {}).labelText || '';

                                        setTimeout(function () {
                                            $addedNode.addClass(classes.popupWrapper); /* OPT-116641 */
                                            $addedNode.find('.seat-number').addClass(classes.popupSeatNumber);
                                            $addedNode.find('.seat-price').addClass(classes.popupSeatPrice);
                                        }, 250);

                                        seatImages[currentAreaLabel] && $addedNode
                                            .prepend('<img class="'  + classes.popupImage + '" src="' + (seatImages[currentAreaLabel]) + '" />');
                                    }
                                }
                            });
                        });
                    }
                });

                Insider.__external.mutationObserver116641.observe($airCraftModel.nodes[0], /* OPT-116641 */
                    { childList: true, subtree: true });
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

    return self.init();
})({});
/* OPT-92693 END */

var language = Insider.systemRules.getLang();
var builderId = {
    'it_IT': 5185,
    'es_ES': 2157,
    'fr_FR': 2158
}[language];

var labelTexts = {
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
}