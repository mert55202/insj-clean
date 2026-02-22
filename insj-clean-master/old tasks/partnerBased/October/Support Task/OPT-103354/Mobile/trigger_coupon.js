/* OPT-100729 START */
Insider.__external.ajaxListener(function (url, response, method) {
    if (url.indexOf('carrier.useinsider.com/v2/form/save-questionnaire/allnutrition') > -1) {
        setTimeout(function () {
            if (!Insider.campaign.shownCampaigns[4296] && !Insider.campaign.shownCampaigns[4288]) {
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
                var showPrefix = Insider.browser.isDesktop() ? 'webInfo' : 'info';

                Insider.campaign[showPrefix].show(Insider.browser.isDesktop() ? 4288 : 4296);
            }
        }, 600);
    }
});

true;
/* OPT-100729 END */

/* OPT-100729 START */
Insider.__external.ajaxListener(function (url, response, method) {
    if (url.indexOf('carrier.useinsider.com/v2/form/save-questionnaire/allnutrition') > -1) {
        setTimeout(function () {
            if (!Insider.campaign.shownCampaigns[4296] && !Insider.campaign.shownCampaigns[4288]) {
                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
                var showPrefix = Insider.browser.isDesktop() ? 'webInfo' : 'info';

                Insider.campaign[showPrefix].show(Insider.browser.isDesktop() ? 4288 : 4296);
            }
        }, 600);
    }
});

true;
/* OPT-100729 END */

/* OPT-98937 START */
Insider.__external.ajaxListener(function (url, response, method) {
    if (url.indexOf('carrier.useinsider.com/v2/form/save-questionnaire/allnutrition') > -1) {
        setTimeout(function () {
            /* OPT-103354 START */
            if (!Insider.campaign.shownCampaigns[4296]) {
                Insider.dom('.ins-preview-wrapper-4550, #ins-frameless-overlay').remove();
                /* OPT-103354 END */

                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
                Insider.campaign.info.show(4296);
            }

        }, 600);
    }
});

true;
/* OPT-98937 END */