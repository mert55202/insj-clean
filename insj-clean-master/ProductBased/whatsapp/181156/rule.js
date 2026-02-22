/* OPT-106312 START */
(function (self) {
    'use strict';

    self.init = function () {
        self.checkIfIneligible() && self.blockApi();
    };

    self.checkIfIneligible = function () {
        var hashedIneligibleIps = ['0c79a4b1a3d237676737511f3eedfa93', '49313bd8a16a70c6c9c1f4fd97678932',
            'e492df8d36f86fb89a2593bf4df3e826', 'd4f674b0750c60b0e8ac337bf652d4d3'];

        return hashedIneligibleIps.some(function (hashedIp) {
            return Insider.targetingModules.checkUserIp(hashedIp);
        });
    };

    self.blockApi = function () {
        Insider.addFreeStyle = function () {};
        Insider.initListeners = function () {};
        Insider.sendCartData = function () {};
        Insider.sendProductSalesStats = function () {};
        Insider.initializeHitAPI = function () {};
        Insider.loadPredictiveData = function () {};
        Insider.initWebPushOptIn = function () {};
        Insider.campaign.versus.populateVersusStorage = function () {};
        Insider.campaign.info.showCouponAssistant = function () {};
        Insider.initialized = true;
        Insider.triggerTestModule = function () {};
        Insider.campaign.architect.setSegments = function () {};
        Insider.campaign.architect.setChannelJoinStorage = function () {};
        Insider.showAllCampaigns = function () {};
        Insider.sendInitialLogs = function () {};
        Insider.storeSalesLogs = function () {};
        Insider.goalBuilder.addGoalTracking = function () {};
    };

    self.init();
})({});
/* OPT-106312 END */

/* ZEN-69843 START */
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
/* ZEN-69843 END */

/* OPT-105275 START */
Insider.__external.StoreHelloBarJoins105275 = function (builderId) {
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var storageName = 'ins-joined-hellobar-' + variationId + '-opt105275';
    var storage = !!Insider.storage.localStorage.get(storageName);

    if (!storage && (Insider.campaign.getCampaignStorage(variationId) || {}).joined) {
        storage = true;

        Insider.storage.localStorage.set({
            name: storageName,
            value: true,
            expires: 30,
        });
    }

    return storage;
};
/* OPT-105275 END */

/* OPT-157442 START */
Insider.__external.ajaxListenerWithPayload = (callback) => {
    const oldSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.send = function (data) {
        function handler() {
            if (this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(this.responseURL, this.responseText, data);
            }
        }

        this.removeEventListener('readystatechange', handler);
        this.addEventListener('readystatechange', handler.bind(this));

        oldSend.apply(this, arguments);
    };
};

(() => {
    'use strict';

    const storageName = 'ins-survey-answers-157442';
    const parameters =
    [
        'offres-pro/',
        'boutique-en-ligne/',
    ];

    const isListenerEligible = parameters.some((parameter) => Insider.fns.hasParameter(parameter));

    if (isListenerEligible) {
        if (Insider.fns.isFunction(Insider.__external.ajaxListenerWithPayload)) {
            Insider.__external.ajaxListenerWithPayload((url, response, data) => {
                if (Insider.fns.has(url, 'https://carrier.useinsider.com/v2/form/')) {
                    const parsedData = Insider.fns.parse(data ?? '{}');
                    const { options } = parsedData.form_data?.[0] ?? {};
                    const campId = parsedData?.campaign_id;

                    if (Insider.fns.isArray(options) && !Insider.fns.isUndefined(campId)) {
                        const builderId = Insider.campaign.getBuilderIdByVariationId(campId);
                        let attributeList = Insider.storage.localStorage.get(storageName) ?? {};

                        options.forEach((option) => {
                            const { id, text } = option;

                            attributeList = { ...attributeList, [`${ id }-${ builderId }`]: text };
                        });

                        Insider.storage.localStorage.set({
                            name: storageName,
                            value: attributeList
                        });
                    }
                }
            });
        } else {
            Insider.logger.log('ajaxListenerWithPayload is not a function.');
        }
    }
})();
/* OPT-157442 END */

/* OPT-181156 START */
Insider.__external.cp = {
    userId: Insider.getUserId(),
    storage: {
        name: 'ins-contact-profile',
        get() {
            return Insider.storage.localStorage.get(this.name) ?? {};
        },
        set(data, expires) {
            Insider.storage.localStorage.set({
                name: this.name,
                value: data,
                expires
            });
        }
    },
    init(payload, requestInterval) {
        this.payload = payload;
        this.requestInterval = requestInterval;

        if (!Insider.fns.isObject(this.payload.identifiers)) {
            if (Insider.fns.hasParameter('&profile_id')) {
                this.payload.insider_id = Insider.fns.getParameter('profile_id');
            } else {
                this.payload.insider_id = this.userId;
            }
        }
    },
    checkRequest() {
        if (this.requestInterval === false || !this.hasReqeustSent()) {
            this.sendRequest();
        }
    },
    hasReqeustSent() {
        return this.storage.get().iid === this.userId;
    },
    sendRequest() {
        Insider.request.post({
            url: `https://falcon.useinsider.com/api/v1/contact-profile/get/${ Insider.partner.name }`,
            headers: { 'Content-Type': 'application/json' },
            data: Insider.fns.stringify(this.payload),
            success: (response) => {
                const responseData = ((Insider.fns.parse(response.body) ?? {}).data ?? {});

                this.storage.set({
                    attributes: responseData?.attributes,
                    events: responseData?.events,
                    iid: this.userId,
                }, (this.requestInterval || Insider.dateHelper.addMinutes(3).getTime()));

                this.dipatchEvent(responseData);
            },
            error: (error) => {
                Insider.logger.log(`[Error][OPT-173222] Contact Profile: ${ error }`);
            }
        });
    },
    dipatchEvent(data) {
        Insider.eventManager.dispatch('contact-profile:sent', data);
    },
    getAttribute(attributeName) {
        this.checkRequest();

        return attributeName === '*' ? this.storage.get().attributes : this.storage.get().attributes?.[attributeName];
    },
    getEvent(eventName) {
        this.checkRequest();

        return eventName === '*' ? this.storage.get().events : this.storage.get().events?.[eventName];
    }
};

Insider.__external.cp.init({
    attributes: ['wbo']
});

(() => {
    'use strict';

    let whatsappOptin = false;
    const whatsappOptinStorageName = 'ins-whatsapp-optin-attribute-181156';

    if (Insider.fns.isObject(Insider.__external.cp)) {
        Insider.__external.cp.sendRequest();
        whatsappOptin = Insider.__external.cp.getAttribute('wbo');
    } else {
        Insider.logger.log('[Error][OPT-181156] Contact Profile: not defined');
    }

    if (!whatsappOptin) {
        Insider.storage.localStorage.set({
            name: whatsappOptinStorageName,
            value: {
                firstValue: false
            }
        });
    } else {
        const oldwhatsappOptin = Insider.storage.localStorage.get(whatsappOptinStorageName);

        if (!oldwhatsappOptin.firstValue) {
            Insider.storage.localStorage.set({
                name: whatsappOptinStorageName,
                value: {
                    firstValue: false,
                    secondValue: true
                }
            });
        }
    }
})();
/* OPT-181156 END */
