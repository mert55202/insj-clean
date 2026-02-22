/* OPT-176538 START */

const builderId = 3502;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
const campaignConditionText = '무선인터넷이용료';
const dayStorageName = `ins-closed-day-${ variationId }`;
const today = Insider.dateHelper.getDay();
const closeForADayGoalId = 324;

const selectors = {
    cardBody: '.card-body',
    toastContent: `.ins-custom-wrapper-${ variationId } > div:first`,
    closeButton: `.ins-close-button-${ variationId }`,
};


Insider.__external.ToastCampaignUtils176538 = function () {
    'use strict';

    this.builderId = 3502;
    this.variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(this.builderId);
    this.campaignConditionText = '무선인터넷이용료';
    this.dayStorageName = `ins-closed-day-${ this.variationId }`;
    this.today = Insider.dateHelper.getDay();
    this.closeForADayGoalId = 324;

    this.selectors = {
        cardBody: '.card-body',
        toastContent: `.ins-custom-wrapper-${ this.variationId } > div:first`,
        closeButton: `.ins-close-button-${ this.variationId }`,
    };
};

Insider.__external.ToastCampaignUtils176538.prototype.checkCampaignEligibility = function () {

    const lastClosedDay = Insider.storage.localStorage.get(dayStorageName);
    const isNewDay = !lastClosedDay || lastClosedDay !== today;
    const hasCampaignText = Insider.fns.has(Insider.dom(selectors.cardBody).text(), campaignConditionText);

    return isNewDay && hasCampaignText;
};

Insider.__external.ToastCampaignUtils176538.prototype.setEvents = function () {
    const { selectors: { toastContent, closeButton }, variationId, builderId, closeForADayGoalId, dayStorageName,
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
};

true;
/* OPT-176538 END */