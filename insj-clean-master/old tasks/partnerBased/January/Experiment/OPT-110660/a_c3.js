spApi.showBasicFarePopUp = function (builderId) { /* OPT-24438 START END */
    'use strict';

    /* OPT-21240 Start */
    var self = {}; /* OPT-40496 */
    var variationId = spApi.userSegments[builderId];
    var campaign = spApi.getCamp(variationId).camp;
    var clickEventTag = 'click.ins' + variationId;
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var isLanguageSuitable = spApi.checkCampaignLanguage(campaign); /* OPT-26086 START - END */

    self.init = function () {
        if ((Insider.systemRules.call('isOnProductPage') || Insider.systemRules.call('isOnCategoryPage')) && isLanguageSuitable) { /* OPT-89133 */
            if (isControlGroup) {
                spApi.showCustomCamp(campaign);
            } else {
                self.reset();
                self.setFareSelectionClick();

                if (sQuery('#btn-proceed-to-passenger').exists()) {
                    self.setUserSelectedFareTypes();
                    self.setPopupType();

                }
            }
        }
    };

    self.reset = function () {
        sQuery('.ins-proceed-to-user-info-page').remove(); /* OPT-22445 Start-End*/
    };

    self.setFareSelectionClick = function () {
        sQuery(document).off(clickEventTag + '-1').on(clickEventTag + '-1',
            '.flight-fares-section .fare-and-services-body-container:visible', function () {
                if (sQuery.cookie('ins-fare-popup-showed') !== '1') { /* OPT-26086 START - END */
                    setTimeout(function () {
                        self.setUserSelectedFareTypes();
                        self.waitForConfirmButton();
                    }, 1000);
                }
            });
    };
    /* OPT-21240 End */

    self.setUserSelectedFareTypes = function () {
        spApi.inBoundFare = Insider
            .dom('.right-section .fare-and-services-body-container.ng-scope.selected:eq(0) .fare-and-services-header')
            .text().slice(0, 5); /* OPT-40496 */
        spApi.outBoundFare = Insider
            .dom('.right-section .fare-and-services-body-container.ng-scope.selected:eq(1) .fare-and-services-header')
            .text().slice(0, 5); /* OPT-40496 */
    };

    /* OPT-21240 Start */
    self.waitForConfirmButton = function () {
        var waitForConfirmButton = setInterval(function () {
            if (sQuery('#btn-proceed-to-passenger').exists()) {
                self.setPopupType();

                self.reset();

                if (spApi.popupVersion !== 'noPopup' && sQuery.cookie('ins-fare-popup-showed') === null) {
                    self.addFakePassengerDetailsButton();
                }

                clearInterval(waitForConfirmButton);
            }
        }, 100);

        setTimeout(function () {
            clearInterval(waitForConfirmButton);
        }, 60000);
    };

    self.addFakePassengerDetailsButton = function () {
        var parent = sQuery('#btn-proceed-to-passenger').closest('.button-block');

        parent.append('<div class="ins-proceed-to-user-info-page" style="position: absolute;width: 91%;' +
            'height: 42px;cursor: pointer;z-index: 999999;opacity: 0;">' +
            '<button class="ins-custom-continue-button" style="width: 100%;height: 100%;z-index: 9999999;"></button>' +
            '</div>');

        self.setFakeButtonClick();
    };

    self.setFakeButtonClick = function () {
        sQuery(document).off(clickEventTag + '-2').on(clickEventTag + '-2', '.ins-custom-continue-button', function () {
            if (sQuery.cookie('ins-fare-popup-showed') !== '1') { /* OPT-26086 START - END */
                window.scrollTo(0, 0);

                self.setPopupType();
                self.checkPopupShowConditions();
                /* self.reset();    Start-End*/

                if (isControlGroup) { /* OPT-24438 START END */
                    setTimeout(function () {
                        angular.element(document.querySelectorAll('#btn-proceed-to-passenger')[0]).click();
                    }, 500);
                }
            }
        });
    };
    /* OPT-21240 End */

    self.setPopupType = function () {
        var inPopupControl = false;
        var outPopupControl = false;
        var outBoundFareAllText = sQuery('.right-section.right-section-body.ng-isolate-scope:first ' +
            '.fare-and-services-body-container.ng-scope tr td .ng-binding').text(); /* OPT-19127 START-END */

        if (spApi.outBoundFare === '') { // one-way
            if (spApi.inBoundFare === 'Basic' || spApi.inBoundFare === 'Basiq' || spApi.inBoundFare === 'أساسي' ||
                spApi.inBoundFare === 'اساسي') { /* OPT-24438 START END */
                spApi.popupVersion = 'value';

                /* OPT-19127 START */
                if ((outBoundFareAllText.indexOf('Value') < 0 && outBoundFareAllText.indexOf('Valeu') < 0) && /* OPT-72298 */
                    outBoundFareAllText.indexOf('Écono') < 0 && outBoundFareAllText.indexOf('توفير') < 0) {/* OPT-24438 START-END */
                    spApi.popupVersion = 'noPopup';

                    inPopupControl = true;
                }
                /* OPT-19127 END */
            } else if (spApi.inBoundFare === 'Value' || spApi.inBoundFare === 'Écono' ||
                spApi.inBoundFare === 'توفير' || spApi.inBoundFare === 'Valeu') { /* OPT-72298 */
                spApi.popupVersion = 'extra';

                /* OPT-19127 START */
                if (outBoundFareAllText.indexOf('Extra') < 0 && outBoundFareAllText.indexOf('اكسترا') < 0) { /* OPT-24438 START-END */
                    spApi.popupVersion = 'noPopup';

                    inPopupControl = true;
                }
                /* OPT-19127 END */
            } else {
                spApi.popupVersion = 'noPopup';
            }
        } else { // two-way
            var inBoundFareAllText = sQuery('.right-section.right-section-body.ng-isolate-scope:last ' +
                '.fare-and-services-body-container.ng-scope tr td .ng-binding').text(); /* OPT-19127 START-END */

            if (spApi.inBoundFare === 'Extra' || spApi.outBoundFare === 'Extra' || spApi.outBoundFare === 'اكستر') { /* OPT-24438 START-END */
                spApi.popupVersion = 'noPopup';
            } else if ((spApi.inBoundFare === 'Value' && spApi.outBoundFare === 'Value') ||
                (spApi.inBoundFare === 'Valeu' && spApi.outBoundFare === 'Valeu') || /* OPT-72298 */
                (spApi.inBoundFare === 'Écono' && spApi.outBoundFare === 'Écono') ||
                (spApi.inBoundFare === 'توفير' && spApi.outBoundFare === 'توفير') ||
                (spApi.inBoundFare === 'توفير' && spApi.outBoundFare === 'توفير')) {
                spApi.popupVersion = 'extra';

                /* OPT-19127 START */
                if (inBoundFareAllText.indexOf('Extra') < 0 && inBoundFareAllText.indexOf('اكسترا') < 0) { /* OPT-24438 START-END */
                    spApi.popupVersion = 'noPopup';

                    outPopupControl = true;
                }
                /* OPT-19127 END */
            } else if ((spApi.inBoundFare === 'Basic' && spApi.outBoundFare === 'Basic') ||/* OPT-24438 START */
                (spApi.inBoundFare === 'Basiq' && spApi.outBoundFare === 'Basiq') ||
                (spApi.inBoundFare === 'أساسي' && spApi.outBoundFare === 'أساسي') ||
                (spApi.inBoundFare === 'اساسي' && spApi.outBoundFare === 'اساسي')) {
                spApi.popupVersion = 'value';

                /* OPT-19127 START */
                if (((inBoundFareAllText.indexOf('Value') < 0 && inBoundFareAllText.indexOf('Valeu') < 0) && /* OPT-72298 */
                    inBoundFareAllText.indexOf('Économique') < 0 && inBoundFareAllText.indexOf('توفير') < 0 &&
                    inBoundFareAllText.indexOf('توفير') < 0 && inBoundFareAllText.indexOf('توفير') < 0 &&
                    inBoundFareAllText.indexOf('توفير') < 0) ||
                    ((outBoundFareAllText.indexOf('Value') < 0 && outBoundFareAllText.indexOf('Valeu') < 0) && /* OPT-72298 */
                    outBoundFareAllText.indexOf('Économique') < 0 && outBoundFareAllText.indexOf('توفير') < 0 &&
                    outBoundFareAllText.indexOf('توفير') < 0 &&
                    outBoundFareAllText.indexOf('توفير') < 0 && outBoundFareAllText.indexOf('توفير') < 0)) { /* OPT-24438 END */
                    spApi.popupVersion = 'noPopup';

                    outPopupControl = true;
                }
                /* OPT-19127 END */
            } else {
                spApi.popupVersion = 'noPopup';
            }
        }

        if (inPopupControl || outPopupControl) {
            spApi.popupVersion = 'noPopup';
        }
    }; //edited by wathek

    self.checkPopupShowConditions = function () {
        if (
            spApi.popupVersion !== 'noPopup' &&
            isLanguageSuitable && /* OPT-26086 START - END */
            spApi.storageData('Check-the-aircraft') === null /* OPT-17544 */
        ) {
            spApi.showCustomCamp(campaign);
        } else {
            return false;
        }
    };

    self.init();
};

true;