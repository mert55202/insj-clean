/* OPT-180291 START */
((self) => {
    'use strict';

    const builderId = 544;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const selectors = {
        makeReservationTopButton: '.reservation.sidebar-button',
        callButton: '.bottom-button a[title="BİZ SİZİ ARAYALIM"]',
        liveSupportButton: '.bottom-button a[title="CANLI DESTEK"]',
        makeReservationBottomButton: '.button.make-reservation',
    };

    const goals = {
        callButton: 10,
        makeReservationTopButton: 11,
        makeReservationBottomButton: 12,
        liveSupportButton: 13,
        callToReservation: 14,
        reservationToReservation: 15,
        CallBottomToReservation: 16,
    };

    self.init = () => {
        self.setEvents();

        return true;
    };

    self.setEvents = () => {
        const { makeReservationTopButton: makeReservationTopButtonSelector,
            callButton: callButtonSelector, liveSupportButton: liveSupportButtonSelector,
            makeReservationBottomButton: makeReservationBottomButtonSelector } = selectors;
        const { callToReservation, reservationToReservation, CallBottomToReservation, makeReservationTopButton,
            callButton, liveSupportButton, makeReservationBottomButton } = goals;

        Insider.eventManager.once(`click.action:custom:goals:${ variationId }`,
            `${ makeReservationTopButtonSelector }, ${ callButtonSelector }, ${ makeReservationBottomButtonSelector }, ${ liveSupportButtonSelector }`,
            (event) => {
                let goalId = 0;

                if (event.currentTarget.matches(makeReservationTopButtonSelector)) {
                    goalId = makeReservationTopButton;
                } else if (event.currentTarget.matches(callButtonSelector)) {
                    goalId = callButton;
                } else if (event.currentTarget.matches(liveSupportButtonSelector)) {
                    goalId = liveSupportButton;
                } else if (event.currentTarget.matches(makeReservationBottomButtonSelector)) {
                    if (Insider.storage.localStorage.get(`sp-goal-${ variationId }-${ callButton }`)) {
                        self.sendGoal(callToReservation);
                    }

                    if (Insider.storage.localStorage.get(`sp-goal-${ variationId }-${ makeReservationTopButton }`)) {
                        self.sendGoal(reservationToReservation);
                    }

                    if (Insider.storage.localStorage.get(`sp-goal-${ variationId }-${ liveSupportButton }`)) {
                        self.sendGoal(CallBottomToReservation);
                    }
                    goalId = makeReservationBottomButton;
                }

                self.sendGoal(goalId);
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
    };

    self.sendGoal = (goalId) => {
        Insider.utils.opt.sendCustomGoal(builderId, goalId, true);
    };

    return self.init();
})({});
/* OPT-180291 END */