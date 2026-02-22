/* OPT-143448 START */
((self) => {
    'use strict';

    const builderId = 3895;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const goalIdList = {
        'İlgili Kategoriler': 477,
        'Marka': 478,
        'Malzeme': 479,
        'Fiyat': 480,
        'Renk': 481,
        'Boyut': 482,
        'Form': 483,
        'Özellikler': 484,
        'Hediye Seçenekleri': 485,
        'Ürün detay sayfası': 486
    };

    self.init = () => {
        if (variationId) {
            self.setEvents();

            return true;
        }

        return false;
    };

    self.setEvents = () => {
        Insider.eventManager.once(`click.filter:buttons:${ variationId }`, '.filters .head', (event) => {
            const clickedFilter = Insider.dom(event.target).closest('.head').find('.filterTypeText').text().trim();

            goalIdList[clickedFilter] && self.sendCustomGoal(goalIdList[clickedFilter]);
        });

        Insider.eventManager.once(`click.product:${ variationId }`, '.plpProduct', (event) => {
            if (Insider.dom(event.target).closest('a').hasClass('productItem')) {
                self.sendCustomGoal(goalIdList['Ürün detay sayfası']);
            }
        });
    };

    self.sendCustomGoal = (goalId) => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
        }
    };

    return self.init();
})({});
/* OPT-143448 END */