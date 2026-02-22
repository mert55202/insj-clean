/* OPT-62028 START */
(function (self) {
    self.init = function () {
        self.setEvents();
    };

    self.setEvents = function () {
        if (Insider.fns.hasParameter('/broadband/maxis-fibre/')) {
            Insider.__external.ajaxListener(function (url, response, method) {
                if (url.indexOf('/bin/api/sas') > -1 && method === 'POST') {
                    var email = Insider.dom('#textfield-418375225').val();

                    if (Insider.fns.validateEmail(email)) {
                        var userData = {
                            email: email,
                            phoneNumber: '+' + Insider.dom('#textfield2079640712').val()
                        };

                        self.sendDataToContactList(userData, 103);
                    }
                }
            });
        } else if (Insider.fns.hasParameter('devices/commerce-form/')) {
            Insider.__external.ajaxListener(function (url, response, method) {
                if (url.indexOf('/bin/api/sas') > -1 && method === 'POST') {
                    var email = Insider.dom('#textfield228121918').val();

                    if (Insider.fns.validateEmail(email)) {
                        var userData = {
                            email: email,
                            phoneNumber: '+' + Insider.dom('#textfield-1560458645').val()
                        };

                        self.sendDataToContactList(userData, 105);
                    }
                }
            });
        }
    };

    self.sendDataToContactList = function (data, contactListId) {
        window.insider_object = window.insider_object || {};

        window.insider_object = {
            user: {
                email: data.email,
                phone_number: data.phoneNumber,
                list_id: [contactListId],
                email_optin: true,
                gdpr_optin: true

            }
        };

        setTimeout(function () {
            Insider.initializeHitAPI();
        }, 300);
    };

    self.init();
})({});
/* OPT-62028 END */

var data = {
    is_frameless: true,
    form_data: [{
        type: 'text',
        id: '3066149087069',
        options: [{
            id: 'answer',
            text: encodeURIComponent(JSON.stringify({
                user: user,
                survey: survey
            })),
            type: 'text'
        }],
        text: 'UData',
        required_question: 'false',
    }],
    uid: Insider.getUserId(),
    campaign_id: Number(variationId),
    source: location.href,
    coupon_action: {
        type: 'none',
        coupon_code: ''
    }
};

Insider.request.post({
    url: 'https://carrier.useinsider.com/v1/form/save-questionnaire/maxis',
    method: 'POST',
    timeout: 0,
    headers: {
        'Accept': '*/*',
        'Accept-Language': 'tr-TR,tr;q=0.8,en-US;q=0.5,en;q=0.3',
        'Content-Type': 'application/json',
        'Pragma': 'no-cache',
        'Cache-Control': 'no-cache'
    },
    data: JSON.stringify(data)
});

Insider.__external.sendCustomGoal = function (builderId, goalId, checkGoalExistence) {
    var goalOfCamp = Insider.goalBuilder.getGoalBuildersByBuilderId(builderId)[goalId];
    var variationId = Insider.campaign.userSegment.get()[builderId];
    var storageNameOfGoal = 'sp-goal-' + variationId + '-' + goalId;

    if (typeof goalOfCamp === 'undefined' ||
        (checkGoalExistence && Insider.storage.get(storageNameOfGoal, 'localStorage', true) !== null)) {
        return false;
    }
    goalOfCamp.goalList[0]['selectorString'] = 'true';
    Insider.goalBuilder.addGoalTracking();
};

