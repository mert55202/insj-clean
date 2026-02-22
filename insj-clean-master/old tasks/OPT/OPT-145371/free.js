/* OPT-127470 START */
((self) => {
    const ucdAttributes = ['c_nl_today_en', 'c_nl_today_fr', 'c_nl_today_de', 'c_nl_today_it', 'c_nl_today_es',
        'c_nl_today_pt', 'c_nl_today_tr', 'c_nl_today_el', 'c_nl_today_hu', 'c_nl_today_ar',
        'c_nl_today_fa', 'c_nl_today_ru', 'c_nl_green_en', 'c_nl_next_en', 'c_nl_travel_en', 'c_nl_culture_en',
        'c_nl_watch_en', 'c_nl_watch_fr', 'c_nl_watch_de', 'c_nl_watch_it', 'c_nl_watch_es', 'c_nl_briefing_en'];

    const segmentStorage = {
        name: 'ins-dynamic-segments-127470',
        data: []
    };

    const segmentList = {
        c_nl_briefing_en: {
            status: false,
            id: 408959
        },
        c_nl_today_en: {
            status: false,
            id: 408898
        },
        c_nl_today_fr: {
            status: false,
            id: 408902
        },
        c_nl_today_de: {
            status: false,
            id: 408906
        },
        c_nl_today_it: {
            status: false,
            id: 408908
        },
        c_nl_today_es: {
            status: false,
            id: 408911
        },
        c_nl_today_pt: {
            status: false,
            id: 408914
        },
        c_nl_today_tr: {
            status: false,
            id: 408918
        },
        c_nl_today_el: {
            status: false,
            id: 408921
        },
        c_nl_today_hu: {
            status: false,
            id: 408926
        },
        c_nl_today_ar: {
            status: false,
            id: 408928
        },
        c_nl_today_fa: {
            status: false,
            id: 408933
        },
        c_nl_today_ru: {
            status: false,
            id: 408935
        },
        c_nl_green_en: {
            status: false,
            id: 408938
        },
        c_nl_next_en: {
            status: false,
            id: 408940
        },
        c_nl_travel_en: {
            status: false,
            id: 408942
        },
        c_nl_culture_en: {
            status: false,
            id: 408944
        },
        c_nl_watch_en: {
            status: false,
            id: 408946
        },
        c_nl_watch_fr: {
            status: false,
            id: 408949
        },
        c_nl_watch_de: {
            status: false,
            id: 408952
        },
        c_nl_watch_it: {
            status: false,
            id: 408954
        },
        c_nl_watch_es: {
            status: false,
            id: 408957
        }
    };

    self.init = () => {
        if ((Insider.storage.localStorage.get(segmentStorage.name) || {}).length > 0) { /* OPT-139575 */
            self.getAttributesFromUCD();
        }
    };

    self.getAttributesFromUCD = () => {
        fetch('https://cronus.useinsider.com/api/inone/get-contact-profile', {
            method: 'post',
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify({
                partner_name: Insider.partner.name,
                insider_id: Insider.getUserId(),
                attributes: ucdAttributes
            })
        }).then((response) => response.json())
            .then((JSONresponse) => {
                if (JSONresponse.success) {
                    for (const [key, value] of Object.entries(JSONresponse.data.attributes)) {
                        segmentList[key].status = value;
                    }
                }

                self.setSegments();
            })
            .catch(() => {
                Insider.logger.log('related ucd attributes could not found in profile');

                self.setSegments();
            });
    };

    self.setSegments = () => {
        for (const value in segmentList) {
            if (segmentList[value].status) {
                segmentStorage.data.push(segmentList[value].id);
            }
        }

        Insider.storage.localStorage.set({
            name: segmentStorage.name,
            value: segmentStorage.data,
            expires: Insider.dateHelper.addDay(1) /* OPT-139575 */
        });
    };

    self.init();
})({});
/* OPT-127470 END */

/* OPT-137221 START */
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
/* OPT-137221 END */

/* OPT-145371 START */
const advertSelector = '.ins-ghost';

Insider.fns.onElementLoaded(advertSelector, () => {
    Insider.dom(advertSelector).css('width', '0px', 'important');
}).listen();
/* OPT-145371 END */