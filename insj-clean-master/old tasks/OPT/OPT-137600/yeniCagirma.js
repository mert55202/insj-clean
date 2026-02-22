/* OPT-137600 START */
const builderId = {
    web: 1295,
    tablet: 1296,
    mobile: 1297,
}[Insider.browser.getPlatform()];
const leadCollectionVariationId = 2589;

if (Insider.fns.isFunction(Insider.__external.customLeadCollection137600)) {
    Insider.__external.customLeadCollection137600(builderId, leadCollectionVariationId);
} else {
    Insider.logger.log('Insider.__external.customLeadCollection137600 is not a function');
}

false;
/* OPT-137600 END */