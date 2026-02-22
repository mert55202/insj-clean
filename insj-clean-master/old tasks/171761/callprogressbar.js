/* OPT-168249 START */
const config = {
    tierInformations: [
        /* OPT-171761 START */
        {
            minimumPrice: 0,
            maximumPrice: 499,
            couponPrice: 0,
            prizeText: 'คุณจะได้รับ Starbucks e-Coupon มูลค่า {{couponPrice}} บาท',
            nexTierText: 'เพิ่มเบี้ยประกันอีก {{leftToNexTier}} บาทเพื่อรับสิทธิ์'
        },
        /* OPT-171761 END */
        {
            minimumPrice: 500,
            maximumPrice: 999,
            couponPrice: 100,
            prizeText: 'คุณจะได้รับ Starbucks e-Coupon มูลค่า {{couponPrice}} บาท',
            nexTierText: 'ซื้อเพิ่มอีก {{leftToNexTier}} บาทเพื่อรับ Starbucks e-Coupon มูลค่า {{nexTierPrice}} บาท'
        },
        {
            minimumPrice: 1000,
            maximumPrice: 2999,
            couponPrice: 200,
            prizeText: 'คุณจะได้รับ Starbucks e-Coupon มูลค่า {{couponPrice}} บาท',
            nexTierText: 'ซื้อเพิ่มอีก {{leftToNexTier}} บาทเพื่อรับ Starbucks e-Coupon มูลค่า {{nexTierPrice}} บาท'
        },
        {
            minimumPrice: 3000,
            maximumPrice: 'no limit',
            couponPrice: 300,
            prizeText: 'คุณจะได้รับ Starbucks e-Coupon มูลค่า {{couponPrice}} บาท',
            nexTierText: ''
        },
    ],
    builderId: Insider.browser.isDesktop() ? 305 : 306, /* OPT-171761 */
    progressBarColor: '#00B050',
    tripCondition: 'Single Trip',
    confirmationPrizeText: 'คุณจะได้รับ Starbucks e-coupon มูลค่า {{prize}} บาท ภายใน 45 วัน ทาง SMS', /* OPT-171761 */
};

if (Insider.fns.isFunction(Insider.__external.showProgressBarCampaign168249)) {
    Insider.__external.showProgressBarCampaign168249(config);
} else {
    Insider.logger.log('showProgressBarCampaign168249 is not a function');
}
/* OPT-168249 END */