/* OPT-145085 START */
((self) => {
    'use strict';

    const platform = Insider.browser.getPlatform();
    const builderId = {
        web: 101,
        tablet: 0,
        mobile: 102,
    }[platform];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const goalIds = {
        property_inquiry_confirmation: 11,
        project_inquiry_confirmation: 12
    };

    const popupSelector = '#inquiry-iframe';

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.setMutationObserver();
            }

            return true;
        }
    };

    self.setMutationObserver = () => {
        if (Insider.dom(popupSelector).exists()) {
            Insider.__external.mutationObserver145085 && Insider.__external.mutationObserver145085.disconnect();

            Insider.__external.mutationObserver145085 = new MutationObserver(() => {
                self.sendCustomGoal();
            });

            Insider.__external.mutationObserver145085.observe(
                Insider.dom(popupSelector).closest('div').getNode(0), {
                    attributes: true,
                    childList: true,
                    characterData: true,
                    subtree: true
                });
        }
    };

    self.sendCustomGoal = () => {
        const inquiryInformation = ((Insider.dom(popupSelector).getNode(0).contentWindow || {}).dataLayer || [])
            .find((data) => data.property_inquiry_confirmation || data.project_inquiry_confirmation) || {};

        if (Insider.fns.keys(inquiryInformation).length > 0) {
            let goalId = 0;

            if (inquiryInformation.property_inquiry_confirmation) {
                goalId = goalIds.property_inquiry_confirmation;
            } else {
                goalId = goalIds.project_inquiry_confirmation;
            }

            Insider.utils.opt.sendCustomGoal(builderId, goalId, true);
        }
    };

    return self.init();
})({});
/* OPT-145085 END */


/* OPT-145350 START */
const builderId = 824;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (!Insider.campaign.isControlGroup(variationId)) {
    Insider.dom('div:contains(Безопасная онлайн оплата):last').parent().addClass('ins-hide-element');
}

true;
/* OPT-145350 END */