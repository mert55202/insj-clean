/* OPT-164058 START */
((self) => {
    'use strict';

    const builderId = 6734;
    const leadBuilderId = 6963;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const leadVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(leadBuilderId);
    const sessionName = `ins-campaign-closed-${ variationId }`;

    const selectors = {
        yesButton: `.ins-preview-wrapper-${ variationId } .ins-element-link:contains("EVET")`,
        noButton: `.ins-preview-wrapper-${ variationId } .ins-element-link:contains("HAYIR")`,
    };

    self.init = () => {
        if (Insider.utils.getDataFromIO('user', 'custom')?.user_role.some((role) => role === 'ROLE_ADMIN') &&
        !Insider.storage.session.get(sessionName)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.setEvents();
            }

            return true;
        }
    };

    self.setEvents = () => {
        const { yesButton, noButton } = selectors;

        Insider.eventManager.once(`click.trigger:lead:${ variationId }`, `${ yesButton }, ${ noButton }`, (event) => {
            if (Insider.dom(event.currentTarget).find('div:contains("EVET")').length > 0) {
                Insider.campaign.webInfo.clearVisibleCampaignsByType('ON-PAGE');
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
                Insider.campaign.info.show(leadVariationId);
            }

            Insider.campaign.info.removeCampaign(variationId);

            Insider.storage.session.set({
                name: sessionName,
                value: true
            });
        });
    };

    return self.init();
})({});
/* OPT-164058 END */