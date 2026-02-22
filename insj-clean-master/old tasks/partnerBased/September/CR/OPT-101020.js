function triggerBaggageCampaign() {

    var self = {};
    var builderId = 843;
    var variationId = spApi.userSegmentsts[builderId];
  
     /*zen-70366*/
     var localeStorage = 'ins-from-insurance-button';

     setTimeout(function(){
            Insider.eventManager.once('click.insurance-button' + variationId , '.insurance-button'  ,function(){
                Insider.storage.localStorage.set({ name: localeStorage, value: true });
            });
     }, 5000);

    Insider.fns.onElementLoaded('.ins-style-wrapper-travel', function () {
        if(Insider.storage.localStorage.get(localeStorage)){
            Insider.dom('.ins-style-wrapper-travel').hide();
            Insider.dom('.ins-style-wrapper-743 .ins-style-wrapper-baggage').attr('style' , 'border-top:0px solid #C5C5C5;margin-top: 0px;')
            Insider.storage.localStorage.set({ name: localeStorage, value: false });
        }

    }).listen();
    /*zen-70366*/

    /* OPT-101020 START */
    Insider.fns.onElementLoaded('.ins-baggage-style-wrapper-' + variationId, function () {
        setTimeout(function () {
            var insurancePrice = parseInt(Insider.dom('.extrasDesc:contains(Insurance) .price').text());

            insurancePrice > 0 && (insurancePrice - 6) % 14 === 0 &&
                Insider.dom('.insurance-button').text('Service Added');
        }, 1500);
    }).listen();
    /* OPT-101020 END */

    var noBaggageText = 'No Baggage';
    var isCampaignShown = 'isBaggageBannerCampaignShown' + variationId;
    var clickEventName = 'click.ins' + variationId;

    self.construct = function () {
        spApi[isCampaignShown] = undefined;

        if (spApi.hasParameter('/extras/baggage/')) {
            self.waitBaggageInfoToShow();
            self.setEvents();
        } else {
            sQuery('.summery-panel-segments .summery-panel-content:visible').elementLoadComplete(function () {
                self.showCampaign(self.doesBaggageExist());
            }, {
                t: 50 * 1000
            });
        }
    };

    self.waitBaggageInfoToShow = function () {
        sQuery('.icon-baggage-gray ~ p:first').elementLoadComplete(function () {
            self.showCampaign(sQuery('.icon-baggage-gray ~ p:first').text() !== noBaggageText);
        }, {
            t: 50 * 1000
        });
    };

    self.doesBaggageExist = function () {
        var baggageParent = sQuery('.baggage-image').closest('.extras-main-item');
        var baggageExist = false;

        sQuery('.summery-panel-segments .summery-panel-content:visible', baggageParent).each(function () {
            var temp = sQuery.trim(sQuery(this).text()).split(',');
            
            sQuery(temp).each(function (index, text) {
                var baggage = sQuery.trim(text.split('X').pop());

                if (baggage !== noBaggageText) {
                    baggageExist = true;

                    return false;
                }
            });

            if (baggageExist) {
                return false;
            }

        });

        return baggageExist;
    };

    self.showCampaign = function (isExtraConditionValid) {
        var campaign = spApi.getCamp(variationId).camp;

        if (spApi[isCampaignShown] === undefined && spApi.checkCampaignLanguage(campaign) && isExtraConditionValid) {
            spApi[isCampaignShown] = true;

            spApi.showCustomCamp(campaign);
        }
    };

    self.setEvents = function () {
        self.setEventForBaggageSelection();
        self.setEventForFlightOption();
    };

    self.setEventForBaggageSelection = function () {
        sQuery(document).off(clickEventName, '.xs-baggage-edit')
            .on(clickEventName, '.xs-baggage-edit', function () {
                var baggageText = sQuery('.weight', this).text();

                self.showCampaign(baggageText !== 'No Bag');
            });
    };

    self.setEventForFlightOption = function () {
        var flightOption = '[ng-repeat="flight in flights.preferences"]';

        sQuery(document).off(clickEventName, flightOption)
            .on(clickEventName, flightOption, function () {
                sQuery('.icon-baggage-gray').elementLoadComplete(function () {
                    self.showCampaign(sQuery('.icon-baggage-gray ~ p:first').text() !== 'No Baggage');
                }, {
                    t: 50 * 1000
                });
            });
    };

    self.construct();
}

if (spApi.hasParameter('/service-app/ibe/reservation.html#') &&
    (spApi.hasParameter('/extras/') && !spApi.hasParameter('/baggage/'))) {
    /* the false condition is added intenationally, needs edit for baggage page */
    triggerBaggageCampaign();
}

false;