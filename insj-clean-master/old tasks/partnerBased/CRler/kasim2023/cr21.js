/* OPT-134496 START */
const builderId = Insider.browser.isDesktop() ? 674 : 675;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

const selectors = {
    brandBox: `.ins-brand-box-${ variationId }`,
    contentBrandBox: `.ins-content-brand-${ variationId }`,
    bodyTypeBox: `.ins-content-element-${ variationId }`,
    priceRangeText: `.ins-price-range-box-${ variationId }`,
};

const { brandBox, contentBrandBox, bodyTypeBox, priceRangeText } = selectors;

const goalsConfig = {
    'Toyota': 118,
    'Nissan': 119,
    'Mitsubishi': 121,
    'Dodge': 122,
    'Lexus': 123,
    'BMW': 124,
    'Mercedes Benz': 125,
    'Jeep': 126,
    'Audi': 127,
    '1 - 80k': 128,
    '21 - 149k': 130,
    '150 - above': 131,
    'SUV': 132,
    'Sedan': 133,
    'Hatchback': 134,
    'Coupe': 135,
    'Convertible': 136,
    'MPV': 137,
    'Pickup': 138,
    'VAN': 139,
};

variationId &&
    Insider.eventManager.once(`click.action:element:${ variationId }`, `${ brandBox }, ${ bodyTypeBox }`, (event) => {
        const $inStoryButton = Insider.dom(event['_originalTarget']);

        const clickedBrandName = $inStoryButton.find($inStoryButton.find(selectors.priceRangeText).exists() ?
            priceRangeText : contentBrandBox).text();
        
        $inStoryButton.find(priceRangeText).text() || $inStoryButton.find(contentBrandBox).text();

        if (Insider.fns.isFunction(Insider.utils.opt.sendCustomGoal)) {
            goalsConfig[clickedBrandName] &&
            Insider.utils.opt.sendCustomGoal(builderId, goalsConfig[clickedBrandName], false);
        } else {
            Insider.logger.log('Insider.utils.opt.sendCustomGoal is not a function');
        }
    });

true;
/* OPT-134496 END */