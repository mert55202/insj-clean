/* OPT-143448 START */
((self) => {
'use strict';

const builderId = 4078; /* OPT-146062 */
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

/* OPT-146062 START */
const clickedClass = `ins-filter-clicked-${ variationId }`;
const filtersSelector =  '.filters .filterType a';

self.init = () => {
    if (variationId) {
        Insider.fns.onElementLoaded(filtersSelector, () => {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.hideFilters();
            }

            self.setEvents();

            Insider.campaign.custom.show(variationId);
        }).listen();
    }
};

self.hideFilters = () => {
    Insider.dom(filtersSelector).accessNodes((node, index) => {
        const $node = Insider.dom(node);

        if ((index < 3 && $node.attr('aria-expanded') === 'false') ||
            (index >= 3 && $node.attr('aria-expanded') === 'true')) {
            $node.addClass(clickedClass).click();
        }
    });
};
/* OPT-146062 END */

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

self.init();
})({});
/* OPT-143448 END */