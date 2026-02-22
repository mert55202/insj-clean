/* OPT-168249 START */
const config = {
    tierInformations: [
        {
            minimumPrice: 3000,
            maximumPrice: 3999,
            couponPrice: 300,
            prizeText: 'คุณจะได้รับ Starbucks e-Coupon มูลค่า {{couponPrice}} บาท',
            nexTierText: 'ซื้อเพิ่มอีก {{leftToNexTier}} บาทเพื่อรับ Starbucks e-Coupon มูลค่า {{nexTierPrice}} บาท'
        },
        {
            minimumPrice: 4000,
            maximumPrice: 4999,
            couponPrice: 400,
            prizeText: 'คุณจะได้รับ Starbucks e-Coupon มูลค่า {{couponPrice}} บาท',
            nexTierText: 'ซื้อเพิ่มอีก {{leftToNexTier}} บาทเพื่อรับ Starbucks e-Coupon มูลค่า {{nexTierPrice}} บาท'
        },
        {
            minimumPrice: 5000,
            maximumPrice: 5999,
            couponPrice: 500,
            prizeText: 'คุณจะได้รับ Starbucks e-Coupon มูลค่า {{couponPrice}} บาท',
            nexTierText: 'ซื้อเพิ่มอีก {{leftToNexTier}} บาทเพื่อรับ Starbucks e-Coupon มูลค่า {{nexTierPrice}} บาท'
        },
        {
            minimumPrice: 6000,
            maximumPrice: 6999,
            couponPrice: 600,
            prizeText: 'คุณจะได้รับ Starbucks e-Coupon มูลค่า {{couponPrice}} บาท',
            nexTierText: 'ซื้อเพิ่มอีก {{leftToNexTier}} บาทเพื่อรับ Starbucks e-Coupon มูลค่า {{nexTierPrice}} บาท'
        },
        {
            minimumPrice: 7000,
            maximumPrice: 7999,
            couponPrice: 700,
            prizeText: 'คุณจะได้รับ Starbucks e-Coupon มูลค่า {{couponPrice}} บาท',
            nexTierText: 'ซื้อเพิ่มอีก {{leftToNexTier}} บาทเพื่อรับ Starbucks e-Coupon มูลค่า {{nexTierPrice}} บาท'
        },
        {
            minimumPrice: 8000,
            maximumPrice: 8999,
            couponPrice: 800,
            prizeText: 'คุณจะได้รับ Starbucks e-Coupon มูลค่า {{couponPrice}} บาท',
            nexTierText: 'ซื้อเพิ่มอีก {{leftToNexTier}} บาทเพื่อรับ Starbucks e-Coupon มูลค่า {{nexTierPrice}} บาท'
        },
        {
            minimumPrice: 9000,
            maximumPrice: 'no limit',
            couponPrice: 900,
            prizeText: 'คุณจะได้รับ Starbucks e-Coupon มูลค่า {{couponPrice}} บาท',
            nexTierText: ''
        },
    ],
    builderId: Insider.browser.isDesktop() ? 307 : 308,
    progressBarColor: '#150F96',
    tripCondition: 'Annual Trip',
    confirmationPrizeText: 'คุณจะได้รับ Starbucks e-coupon มูลค่า {{prize}} บาททาง SMS ภายใน 45 วันทำการ',
};

if (Insider.fns.isFunction(Insider.__external.showProgressBarCampaign168249)) {
    Insider.__external.showProgressBarCampaign168249(config);
} else {
    Insider.logger.log('showProgressBarCampaign168249 is not a function');
}
/* OPT-168249 END */