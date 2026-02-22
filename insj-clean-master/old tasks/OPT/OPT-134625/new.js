/* OPT-132162 START */
(function (self) {
    'use strict';
    console.log('test');
    var isDesktop = Insider.browser.isDesktop();
    var eventType = isDesktop ? 'click' : 'touchend';
    var getLang = Insider.systemRules.call('getLang');
    var builderId = {
        ar_AR: isDesktop ? 3197 : 3199,
        en_US: isDesktop ? 3196 : 3447,
    }[getLang];
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);

    var classes = {
        style: 'ins-custom-style-' + variationId,
        wrapper: 'ins-custom-wrapper-' + variationId,
        popUpImage: 'ins-custom-pop-up-image-' + variationId,
        hide: 'ins-custom-hide-' + variationId,
        overlay: 'ins-custom-overlay-' + variationId,
        /* OPT-134625 START */
        buttonWrapper: 'ins-button-wrapper-' + variationId,
        positionRelative: 'ins-position-relative-' + variationId,
        /* OPT-134625 END */
        goal: 'sp-custom-' + variationId + '-1',
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        removeSeatButton: '.pax-seat_reset.ng-star-inserted',
        removedSeatParent: '.pax-seat',
        removedSeatLabel: '.seat-label.ng-star-inserted',
        bookingPassengers: '.pax-selector_item.ng-star-inserted',
        continueButton: '.amount-summary_container_actions'
    });

    var removedSeats = [];
    var userType = Insider.dom(selectors.bookingPassengers).length;
    var isPopUpShow = false;

    var popUpImages = {
        /* ZEN-123602 START */
        en_US: {
            oneSeat: 'https://image.useinsider.com/flyadeal/defaultImageLibrary/OneSeatRemove-1692019440.png',
            multipleSeat: 'https://image.useinsider.com/flyadeal/defaultImageLibrary/MultipleSeatsRemove-1692019459.png',
        },
        ar_AR: {
            oneSeat: 'https://image.useinsider.com/flyadeal/defaultImageLibrary/f3-11-flyadeal-user-journey-v2_popup-banner-500x500-px-copy-2-1692350933.jpeg',
            multipleSeat: 'https://image.useinsider.com/flyadeal/defaultImageLibrary/f3-11-flyadeal-user-journey-v2_popup-banner-500x500-px-2-ar-1692350907.jpeg',
        }
        /* ZEN-123602 END */
    };

    self.init = function () {
        if (variationId) {
            if (!isControlGroup) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.addButtonWrapper();
            }

            self.setEvents();
        }
    };

    self.reset = function () {
        isPopUpShow = false;

        Insider.dom(selectors.style + ', ' + selectors.wrapper + ', ' + selectors.overlay).remove();
    };

    self.buildCSS = function () {
        var customStyle =
        selectors.wrapper + ' {' +
            'display: flex;' +
        '}' +
        selectors.hide + ' {' +
            'display: none !important;' +
        '}' +
        selectors.popUpImage + ' {' +
            'position: fixed;' +
            'top: 50%;' +
            'left: 50%;' +
            'transform: translate(-50%, -50%);' +
            (isDesktop ? 'width: 500px;' +
            'height: 500px;' :
                'width:300px;' +
                'height:300px;') +
            'z-index: 99999;' +
        '}' +
        selectors.overlay + ' {' +
            'position: fixed;' +
            'display: block;' +
            'height: 100%;' +
            'top: 0;' +
            'left: 0;' +
            'right: 0;' +
            'bottom: 0;' +
            'background-color: rgba(0, 0, 0, 0.5);' +
            'z-index: 999;' +
            'opacity: 0.2;' +
        '}' +
        /* OPT-134625 START */
        selectors.buttonWrapper + ' {' +
            'z-index: 99;' +
            'position: absolute;' +
            'top: 0;' +
            'right: 0;' +
            'bottom: 0;' +
            'left: 0;' +
        '}' +
        selectors.positionRelative + ' {' +
            'position: relative;' +
        '}';
        /* OPT-134625 END */

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = function () {
        var outerHTML =
            '<div class="' + classes.wrapper + ' ' + classes.goal + ' ' + classes.hide + '">' +
                '<img class="' + classes.popUpImage + '" src="' + (userType === 1 ? popUpImages[getLang].oneSeat : popUpImages[getLang].multipleSeat) + '">' +
            '</div>' +
            '<div class="' + classes.overlay + ' ' + classes.hide + '"></div>';

        Insider.dom('body').append(outerHTML);
    };

    self.setEvents = function () {
        /*Insider.eventManager.once((isDesktop ? 'mousedown' : 'touchstart') + '.continue:payment:' + variationId,
            selectors.continueButton, function (event) {
                if (removedSeats.length > 0 && !isPopUpShow) {
                    event.preventDefault();
                    event.stopPropagation();

                    !isControlGroup && Insider.dom(selectors.wrapper + ', ' + selectors.overlay)
                        .removeClass(classes.hide);

                    Insider.campaign.custom.show(variationId);

                    isPopUpShow = true;
                }
            });*/

        Insider.eventManager.once(eventType + '.close:overlay:' + variationId,
            selectors.overlay + ', ' + selectors.wrapper, function () {
                Insider.dom(selectors.wrapper + ', ' + selectors.overlay ).addClass(classes.hide);

                Insider.campaign.custom.storeJoinLog(variationId);

                Insider.campaign.custom.updateCampaignCookie({
                    joined: true
                }, Insider.campaign.custom.addCampaignIdPrefix(variationId));

                removedSeats.splice(0, removedSeats.length);
            });

        Insider.eventManager.once(eventType + '.remove:seat:' + variationId, selectors.removeSeatButton,
            function (event) {
                var removedSeatText = Insider.dom(event.target).parent().find('.seat-label').text();

                if (removedSeats.indexOf(removedSeatText) < 0 && removedSeatText !== '') {
                    removedSeats.push(removedSeatText);
                }

                self.addButtonWrapper();
            });

        /* OPT-134625 START */
        Insider.eventManager.once(eventType + '.continue:button:wrapper' + variationId, selectors.buttonWrapper,
            function () {
                setTimeout(function () {
                    if (removedSeats.length > 0 && !isPopUpShow && !Insider.dom('.modal-dialog').exists()) {
                        !isControlGroup && Insider.dom(selectors.wrapper + ', ' + selectors.overlay)
                            .removeClass(classes.hide);

                        Insider.campaign.custom.show(variationId);

                        isPopUpShow = true;
                    }
                }, 1000);

                //Insider.dom(selectors.continueButton +  ' button').addClass(classes.positionRelative);
                Insider.dom(selectors.buttonWrapper).remove();
            });
        /* OPT-134625 END */
    };
    /* OPT-134625 START */
    self.addButtonWrapper = function () {
        Insider.fns.onElementLoaded(selectors.continueButton, function () {
            if (removedSeats.length > 0 && !isPopUpShow) {
                Insider.dom(selectors.continueButton).prepend('<div class="' + classes.buttonWrapper + '"></div>');
                Insider.dom(selectors.continueButton).addClass(classes.positionRelative);
                //Insider.dom(selectors.continueButton +  ' button').addClass(classes.positionRelative);
            }
        }).listen();
    };
    /* OPT-134625 END */

    self.init();
})({});

false;
/* OPT-132162 END */