/* OPT-168249 START */
const config = {
    tierInformations: [
        {
            minimumPrice: 3000,
            maximumPrice: 3999,
            couponPrice: 300,
            prizeText: 'You will receive {{couponPrice}} THB Starbucks e-coupons',
            nexTierText: 'Spend {{nexTierPrice}} THB more to get Starbucks e-Coupon'
        },
        {
            minimumPrice: 4000,
            maximumPrice: 4999,
            couponPrice: 400,
            prizeText: 'You will receive {{couponPrice}} THB Starbucks e-coupons',
            nexTierText: 'Spend {{nexTierPrice}} THB more to get Starbucks e-Coupon'
        },
        {
            minimumPrice: 5000,
            maximumPrice: 5999,
            couponPrice: 500,
            prizeText: 'You will receive {{couponPrice}} THB Starbucks e-coupons',
            nexTierText: 'Spend {{nexTierPrice}} THB more to get Starbucks e-Coupon'
        },
        {
            minimumPrice: 6000,
            maximumPrice: 6999,
            couponPrice: 600,
            prizeText: 'You will receive {{couponPrice}} THB Starbucks e-coupons',
            nexTierText: 'Spend {{nexTierPrice}} THB more to get Starbucks e-Coupon'
        },
        {
            minimumPrice: 7000,
            maximumPrice: 7999,
            couponPrice: 700,
            prizeText: 'You will receive {{couponPrice}} THB Starbucks e-coupons',
            nexTierText: 'Spend {{nexTierPrice}} THB more to get Starbucks e-Coupon'
        },
        {
            minimumPrice: 8000,
            maximumPrice: 8999,
            couponPrice: 800,
            prizeText: 'You will receive {{couponPrice}} THB Starbucks e-coupons',
            nexTierText: 'Spend {{nexTierPrice}} THB more to get Starbucks e-Coupon'
        },
        {
            minimumPrice: 9000,
            maximumPrice: 'no limit',
            couponPrice: 900,
            prizeText: 'You will receive {{couponPrice}} THB Starbucks e-coupons',
            nexTierText: ''
        },
    ],
    builderId: Insider.browser.isDesktop() ? 311 : 312,
    progressBarColor: '#150F96',
    tripCondition: 'Annual Trip',
    confirmationPrizeText: 'You will receive {{prize}} THB in Starbucks e-coupons within 45 days via SMS',
};

if (Insider.fns.isFunction(Insider.__external.showProgressBarCampaign168249)) {
    Insider.__external.showProgressBarCampaign168249(config);
} else {
    Insider.logger.log('showProgressBarCampaign168249 is not a function');
}
/* OPT-168249 END */