/* OPT-168249 START */
const config = {
    tierInformations: [
        /* OPT-171761 START */
        {
            minimumPrice: 0,
            maximumPrice: 499,
            couponPrice: 0,
            prizeText: 'You will receive {{couponPrice}} Starbucks e-coupons',
            nexTierText: 'Spend {{leftToNexTier}} more to get Starbucks e-Coupon'
        },
        {
            minimumPrice: 500,
            maximumPrice: 999,
            couponPrice: 100,
            prizeText: 'You will receive {{couponPrice}} Starbucks e-coupons',
            nexTierText: 'Spend {{leftToNexTier}} more to get Starbucks e-Coupon'
        },
        {
            minimumPrice: 1000,
            maximumPrice: 2999,
            couponPrice: 200,
            prizeText: 'You will receive {{couponPrice}} Starbucks e-coupons',
            nexTierText: 'Spend {{leftToNexTier}} more to get Starbucks e-Coupon'
        },
        {
            minimumPrice: 3000,
            maximumPrice: 'no limit',
            couponPrice: 300,
            prizeText: 'You will receive {{couponPrice}} Starbucks e-coupons',
            nexTierText: ''
        },
    ],
    builderId: Insider.browser.isDesktop() ? 309 : 310,
    progressBarColor: '#00B050',
    tripCondition: 'Single Trip',
    confirmationPrizeText: 'You will receive {{prize}} in Starbucks e-coupons within 45 days via SMS',
    /* OPT-171761 END */
};

if (Insider.fns.isFunction(Insider.__external.showProgressBarCampaign168249)) {
    Insider.__external.showProgressBarCampaign168249(config);
} else {
    Insider.logger.log('showProgressBarCampaign168249 is not a function');
}
/* OPT-168249 END */