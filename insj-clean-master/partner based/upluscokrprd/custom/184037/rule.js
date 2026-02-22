/* OPT-184037 START */
Insider.__external.ToastCampaignUtils176538 = {

    builderId: 3502,
    variationId: Insider.campaign.userSegment.getActiveVariationByBuilderId(this.builderId),
    campaignConditionText: '무선인터넷이용료',
    dayStorageName: `ins-closed-day-${ this.variationId }`,
    today: Insider.dateHelper.getDay(),
    closeForADayGoalId: 324,
    selectors: {
        cardBody: '.card-body',
        toastContent: `.ins-custom-wrapper-${ this.variationId } > div:first`,
        closeButton: `.ins-close-button-${ this.variationId }`,
    },
    checkCampaignEligibility() {
        const { dayStorageName, today, selectors: { cardBody }, campaignConditionText } = this;

        const lastClosedDay = Insider.storage.localStorage.get(dayStorageName);
        const isNewDay = !lastClosedDay || lastClosedDay !== today;
        const hasCampaignText = Insider.fns.has(Insider.dom(cardBody).text(), campaignConditionText);

        return isNewDay && hasCampaignText;
    },
    setEvents() {
        const { variationId, builderId, selectors: { closeButton, toastContent }, closeForADayGoalId, dayStorageName,
            today } = this;

        Insider.eventManager.once(`touchend.send:join:goal:${ variationId }`,
            `${ toastContent } *:not(${ closeButton })`, () => {
                Insider.campaign.info.storeJoinLog(variationId);
            }
        );

        Insider.eventManager.once(`touchend.close:button:${ variationId }`, closeButton, (event) => {
            if (Insider.dom(event.currentTarget).index() === 0) {
                Insider.utils.opt.sendCustomGoal(builderId, closeForADayGoalId, false);

                Insider.storage.localStorage.set({
                    name: dayStorageName,
                    value: today,
                    expires: Insider.dateHelper.addDay(1),
                });
            } else {
                Insider.campaign.info.storeCloseLog(variationId);
                Insider.campaign.info.updateCampaignCookie(
                    {
                        closed: true,
                    },
                    variationId
                );
            }
        }
        );
    },
};

Insider.__external.ToastCampaignUtils176538.checkCampaignEligibility();
/* OPT-184037 END */