/* OPT-140547 START */
var conflictKeyword = 'recommenderConflict';
var isConflictedCampaignExist = !!Insider.__external[conflictKeyword];

Insider.__external[conflictKeyword] = true;

!isConflictedCampaignExist;
/* OPT-140547 END */


/* OPT-137106 START */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 2556 : 2566;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var showCampaign = false;

var productIds = ['SM-F731BLGAMEA', 'SM-F731BLIAMEA', 'SM-F731BZAAMEA', 'SM-F731BZEAMEA',
    'SM-F731BLGEMEA', 'SM-F731BLIEMEA', 'SM-F731BZAEMEA', 'SM-F731BZEEMEA', 'SM-F731BZUAMEA',
    'SM-F731BZBAMEA', 'SM-F731BZYAMEA', 'SM-F731BZGAMEA', 'SM-F731BZUEMEA', 'SM-F731BZBEMEA',
    'SM-F731BZYEMEA', 'SM-F731BZGEMEA', 'SM-R510NLVAMEA', 'SM-R510NZAAMEA', 'RF85A92W1AP'];

var soundBarComboTv990 = ['QA75QN900CUXZN', 'QA85QN800CUXZN', 'QA75QN800CUXZN', 'QA85QN900CUXZN'];
var soundBarComboTv930 = ['QA65QN700CUXZN', 'QA55QN700CUXZN', 'QA77S95CAUXZN', 'QA65S95CAUXZN',
    'QA55S95CAUXZN'];
var soundBarComboTv800 = ['QA77S90CAUXZN', 'QA65S90CAUXZN', 'QA55S90CAUXZN'];

var soundBarComboSound990 = ['HW-Q990C/ZN'];
var soundBarComboSound930 = ['HW-Q930C/ZN'];
var soundBarComboSound800 = ['HW-Q800C/ZN'];

if (variationId) {
    var checkCartProducts = function (data) {
        return data.some(function (product) {
            return Insider.systemRules.getPaidProducts().some(function (cartProduct) {
                return cartProduct.id === product.replace('/', '-');
            });
        });
    };

    if (checkCartProducts(productIds) ||
        (checkCartProducts(soundBarComboTv990) && checkCartProducts(soundBarComboSound990)) ||
        (checkCartProducts(soundBarComboTv930) && checkCartProducts(soundBarComboSound930)) ||
        (checkCartProducts(soundBarComboTv800) && checkCartProducts(soundBarComboSound800))) {
        showCampaign = true; /* OPT-140547 */
    }
}

showCampaign; /* OPT-140547 */
/* OPT-137106 END */



/* OPT-137106 START */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 2557 : 2569;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var showCampaign = false; /* OPT-140547 */

var productIds = ['SM-F946BLBDMEA', 'SM-F946BLBGMEA', 'SM-F946BLBHMEA', 'SM-F946BZEDMEA', 'SM-F946BZEGMEA',
    'SM-F946BZEHMEA', 'SM-F946BZKDMEA', 'SM-F946BZKGMEA', 'SM-F946BZKHMEA', 'SM-F946BZUDMEA', 'SM-F946BZUGMEA',
    'SM-F946BZUHMEA', 'SM-F946BZBDMEA', 'SM-F946BZBGMEA', 'SM-F946BZBHMEA', 'LS57CG952NMXUE', 'QA77S95CAUXZN',
    'QA65S95CAUXZN', 'QA55S95CAUXZN', 'QA77S90CAUXZN', 'QA65S90CAUXZN', 'QA55S90CAUXZN', 'HW-Q990C/ZN',
    'HW-Q930C/ZN', 'HW-Q800C/ZN', 'HW-Q700C/ZN', 'HW-Q600C/ZN'];

if (variationId) {
    Insider.systemRules.getPaidProducts().some(function (cartProducts) {
        productIds.some(function (product) {
            if (cartProducts.id === product.replace('/', '-')) {
                showCampaign = true; /* OPT-140547 */
            }
        });
    });
}

showCampaign; /* OPT-140547 */
/* OPT-137106 END */



/* OPT-137106 START */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 2558 : 2548;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var showCampaign = false; /* OPT-140547 */

var productIds = ['QA98QN90AAUXZN', 'SM-X910NZAAMEA', 'SM-X910NZEAMEA', 'SM-X916BZAAMEA', 'SM-X916BZEAMEA',
    'SM-X916BZEEMEA', 'SM-X916BZEIMEA', 'SM-X916BZAEMEA', 'SM-X916BZAIMEA', 'SP-LSP3BLAXZN', 'AR24TVFZJWK/GU', 'SP-LFF3CLAXXZN'];

if (variationId) {
    Insider.systemRules.getPaidProducts().some(function (cartProducts) {
        productIds.some(function (product) {
            if (cartProducts.id === product.replace('/', '-')) {
                showCampaign = true; /* OPT-140547 */
            }
        });
    });
}

showCampaign; /* OPT-140547 */
/* OPT-137106 END */


/* OPT-137106 START */
var isMobile = Insider.browser.isMobile();
var builderId = isMobile ? 2559 : 2549;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var showCampaign = false; /* OPT-140547 */

var productIds = ['SM-R930NZEAMEA', 'SM-R930NZKAMEA', 'SM-R940NZKAMEA', 'SM-R940NZSAMEA', 'SM-R960NZKAMEA',
    'SM-R960NZSAMEA', 'SM-R950NZKAMEA', 'SM-R950NZSAMEA', 'SM-R955FZKAXSG', 'SM-R955FZSAXSG', 'SM-R935FZEAXSG',
    'SM-R935FZKAXSG', 'SM-R945FZKAXSG', 'SM-R945FZSAXSG', 'SM-R965FZKAXSG', 'SM-R965FZSAXSG', 'SM-R960NZKHMEA',
    'VS20A95943N/SG', 'RF85A92W1AP', 'WW11BB904DGHGU'];

if (variationId) {
    Insider.systemRules.getPaidProducts().some(function (cartProducts) {
        productIds.some(function (product) {
            if (cartProducts.id === product.replace('/', '-')) {
                showCampaign = true; /* OPT-140547 */
            }
        });
    });
}

showCampaign; /* OPT-140547 */
/* OPT-137106 END */