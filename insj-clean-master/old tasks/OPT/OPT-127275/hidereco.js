/* OPT-127275 START */
const partnerRecommenderSelector = '.middle-teaser > div:has(.promo-data)';

Insider.fns.onElementLoaded(partnerRecommenderSelector, () => {
    Insider.dom(partnerRecommenderSelector).addClass('ins-element-hided').hide();
}).listen();

true;
/* OPT-127275 END */