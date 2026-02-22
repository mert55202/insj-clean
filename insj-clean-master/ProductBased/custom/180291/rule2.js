/* OPT-180291 START */
(() => {
    'use strict';

    const builderId = 545;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const selectors =  {
        rezervasyonYapTopButtonSelector: '.reservation.sidebar-button',
        bizSiziArayalimButtonSelector: '.bottom-button a[title="BİZ SİZİ ARAYALIM"]',
        canliDestekButtonSelector: '.bottom-button a[title="CANLI DESTEK"]',
        rezervasyonYapBottomButtonSelector: '.button.make-reservation',
    };
    const goals =  {
        bizSiziArayalimButton: 10,
        rezervasyonYapTopButton: 11,
        rezervasyonYapBottomButton: 12,
        canliDestekButton: 13,
        bizSiziArayalimTopToRezervasyonYapBottom: 14,
        rezervasyonYapTopToRezervasyonYapBottom: 15,
        BizSiziArayalimBottomToRezervasyonYapBottom: 16,
    };

    const { bizSiziArayalimButton, rezervasyonYapTopButton, rezervasyonYapBottomButton, canliDestekButton,
        bizSiziArayalimTopToRezervasyonYapBottom, rezervasyonYapTopToRezervasyonYapBottom,
        BizSiziArayalimBottomToRezervasyonYapBottom } = goals;
    const { rezervasyonYapTopButtonSelector, bizSiziArayalimButtonSelector, rezervasyonYapBottomButtonSelector,
        canliDestekButtonSelector } = selectors;

    Insider.eventManager.once(`click.action:custom:goals:${ variationId }`, `${ rezervasyonYapTopButtonSelector },
    ${ bizSiziArayalimButtonSelector }, ${ rezervasyonYapBottomButtonSelector }, ${ canliDestekButtonSelector }`,
    (event) => {
        let goalid = 0;

        if (event.currentTarget.matches(rezervasyonYapTopButtonSelector)) {
            goalid = rezervasyonYapTopButton;
        } else if (event.currentTarget.matches(bizSiziArayalimButtonSelector)) {
            goalid = bizSiziArayalimButton;
        } else if (event.currentTarget.matches(canliDestekButtonSelector)) {
            goalid = bizSiziArayalimButton;
        } else if (event.currentTarget.matches(rezervasyonYapBottomButtonSelector)) {
            if (Insider.storage.localStorage.get(`sp-goal-${ variationId }-${ bizSiziArayalimButton }`)) {
                goalid = bizSiziArayalimTopToRezervasyonYapBottom;
            } else if (Insider.storage.localStorage.get(`sp-goal-${ variationId }-${ rezervasyonYapTopButton }`)) {
                goalid = rezervasyonYapTopToRezervasyonYapBottom;

                Insider.utils.opt.sendCustomGoal(builderId, rezervasyonYapTopToRezervasyonYapBottom, true);
            } else if (Insider.storage.localStorage.get(`sp-goal-${ variationId }-${ canliDestekButton }`)) {
                goalid = BizSiziArayalimBottomToRezervasyonYapBottom;
            } else {
                goalid = rezervasyonYapBottomButton;
            }

            Insider.utils.opt.sendCustomGoal(builderId, goalid, true);
        }
    });

    /* ZEN-202540 START */
    Insider.eventManager.once(`click.action:rezervasyon:send:123:${ variationId }`,
        '.reservation.sidebar-button:first, [title="CANLI DESTEK"]', () => {
            Insider.utils.opt.sendCustomGoal(builderId, 7, true);
        });
    Insider.eventManager.once(`click.action:cart:goal:${ variationId }`, '.button.make-reservation', () => {
        Insider.utils.opt.sendCustomGoal(builderId, 8, true);
    });
    /* ZEN-202540 END */
})();

true;
/* OPT-180291 END */