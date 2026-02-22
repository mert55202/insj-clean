/* OPT-126671 START */
const builderId = 1357;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (Number(variationId) === 2874) {
    const couponCode = 'GIFT20DS_DSE';

    if (Insider.fns.isFunction(Insider.__external.buildCouponWidget126671)) {
        Insider.__external.buildCouponWidget126671(variationId, couponCode);
    } else {
        Insider.logger.log('Insider.__external.buildCouponWidget126671 is not a function');
    }
}

true;
/* OPT-126671 END */


/* OPT-126671 START */
const builderId = 1348;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (Number(variationId) === 2847) {
    const couponCode = 'GIFT20TEL_DS';

    if (Insider.fns.isFunction(Insider.__external.buildCouponWidget126671)) {
        Insider.__external.buildCouponWidget126671(variationId, couponCode);
    } else {
        Insider.logger.log('Insider.__external.buildCouponWidget126671 is not a function');
    }
}

true;
/* OPT-126671 END */
