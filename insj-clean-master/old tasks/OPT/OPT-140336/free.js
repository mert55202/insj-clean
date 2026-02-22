/* OPT-132005 START */
const ucdAttributesStorageName = 'ins-ucd-attributes-132005';

if (!Insider.storage.localStorage.get(ucdAttributesStorageName)) {
    fetch('https://cronus.useinsider.com/api/inone/get-contact-profile', {
        method: 'post',
        headers: {
            'content-type': 'application/json',
        },
        body: JSON.stringify({
            partner_name: Insider.partner.name,
            insider_id: Insider.getUserId(),
            attributes: ['c_fl_inscrito', 'c_fl_aprovado', 'c_fl_matriculado', 'c_score_classe'] /* OPT-134459 */
        })
    })
        .then((response) => response.json())
        .then((JSONresponse) => {
            if (JSONresponse.data.attributes) {
                Insider.storage.localStorage.set({
                    name: ucdAttributesStorageName,
                    value: JSONresponse.data.attributes,
                    expires: 10,
                });
            } else {
                Insider.logger.log('No data for user OPT-132005');
            }
        })
        .catch(() => {
            Insider.logger.log('Request failed OPT-132005');
        });
}
/* OPT-132005 END */

/* OPT-134102 Start */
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
/* OPT-134102 End */

/* OPT-139393 START */
Insider.__external.xhrListener = function (callback) {
    'use strict';

    var oldSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.send = function (sendData) {
        this.addEventListener('readystatechange', function () {
            if (this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(this.responseURL, this.responseText, sendData);
            }
        });

        oldSend.apply(this, arguments);
    };
};
/* OPT-139393 END */