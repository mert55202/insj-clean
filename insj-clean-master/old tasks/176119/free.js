/* OPT-137763 START */
Insider.__external.SendTriggerPushByIdOPT137763 = function (pushId) {
    this.push = Insider.webPush.campaigns.filter(function (campaign) {
        return campaign.id.toString() === pushId.toString();
    })[0];

    this.otherSettings = this.push.otherSettings || {};
    this.enums = {
        secondaryButtonType: 2,
        prefix: 'ins-wp-',
        displayed: 'step1-displayed',
        defaultAttributes: 'default-attributes',
        defaultAttributesPrefix: 'd_',
        customAttributesPrefix: 'c_',
        singlePushEndpoint: 'https://carrier.useinsider.com/v2/web-push/single-push',
    };

    Insider.worker.pm({
        type: 'getPushStorageData',
        success: function (pushStorageData) {
            if (pushStorageData.insdrSubsId) {
                this.pushStorageData = pushStorageData;

                this.send();
            }
        }.bind(this)
    });
};

Insider.__external.SendTriggerPushByIdOPT137763.prototype = {
    constructor: Insider.__external.SendTriggerPushByIdOPT137763,

    send() {
        if (this.otherSettings.frameVisibilityChange) {
            Insider.eventManager.once(
                `visibilitychange.${ this.push.id }`,
                document,
                this.visibilityChangeHandler.bind(this)
            );
        } else {
            this.request();
        }

        return true;
    },

    visibilityChangeHandler() {
        if (document.hidden) {
            setTimeout(this.request.bind(this), this.otherSettings.frameVisibilityChangeTime);

            return true;
        }

        return false;
    },

    request() {
        if (this.getStorage(this.push.id) || !this.hasValidPushLinks(this.push)) {
            return false;
        }

        Insider.request.post({
            url: this.enums.singlePushEndpoint,
            headers: {
                'Content-Type': 'application/json',
                'partner': Insider.partner.name,
            },
            data: Insider.fns.stringify({
                partner: Insider.partner.name,
                campId: this.push.id,
                userId: Insider.getUserId(),
                token: this.pushStorageData.insdrSubsId,
                browser: Insider.browser.getBrowserNameForWebPushToken(),
                title: this.parsePushContent(this.push.title).content,
                description: this.parsePushContent(this.push.description).content,
                link: this.parsePushContent(this.push.link).content,
                image: this.parsePushContent(this.push.image).content,
                buttonFirstUrl: this.parsePushContent(this.push.buttonFirstUrl).content,
                buttonSecondUrl: this.parsePushContent(this.push.buttonSecondUrl).content,
                banner: this.parsePushContent(this.push.banner).content,
            }),
        });

        this.updateStorageData(this.push.id, Insider.dateHelper.addDay(this.push.ct));

        return true;
    },

    getStorage(pushId) {
        return Insider.storage.get(this.enums.prefix + pushId);
    },

    hasValidPushLinks(push) {
        return !this.isEmptyLink(push.link) && this.hasValidButtonSettings(push);
    },

    isEmptyLink(link) {
        return Insider.fns.isEmptyString(this.parsePushContent(link).content);
    },

    hasValidButtonSettings(push) {
        if (!push.ebs) {
            return true;
        }

        return !(
            this.isEmptyLink(push.buttonFirstUrl)
            || this.isSecondaryActionButtonActive(push.bt)
            && this.isEmptyLink(push.buttonSecondUrl)
        );
    },

    isSecondaryActionButtonActive(buttonType) {
        return buttonType === this.enums.secondaryButtonType;
    },

    parsePushContent(content) {
        let attributeExist = false;
        const placeholderMatcher = /{([^}]*)}/g;
        const dynamicParameterList = content.match(placeholderMatcher);

        if (Insider.webPush.webPush.settings.webPushDynamicContent && dynamicParameterList) {
            dynamicParameterList.forEach(function (parameter) {
                const dynamicParameter = parameter.replace(/[{}]/g, '').split('|');
                let attributeKey = dynamicParameter[0];
                let replaceValue = dynamicParameter[1];
                const defaultAttributes = Insider.storage.get(this.enums.defaultAttributes);
                const customAttributes = Insider.storageAccessor.customAttributes();
                let attributes = {};

                if (Insider.fns.startsWith(attributeKey, this.enums.defaultAttributesPrefix)) {
                    attributeKey = attributeKey.substr(this.enums.defaultAttributesPrefix.length);
                    attributes = defaultAttributes;
                } else if (Insider.fns.startsWith(attributeKey, this.enums.customAttributesPrefix)) {
                    attributeKey = attributeKey.substr(this.enums.customAttributesPrefix.length);
                    attributes = customAttributes;
                } else {
                    attributes = Insider.fns.assign(defaultAttributes, customAttributes);
                }

                if (attributes && attributes[attributeKey]) {
                    replaceValue = decodeURIComponent(attributes[attributeKey]);
                    attributeExist = true;
                }

                content = this.getParameter(content, parameter, replaceValue);
            }.bind(this));
        }

        return { content, attributeExist };
    },

    getParameter(content, parameterName, parameterValue) {
        return content.replace(parameterName, parameterValue || '');
    },

    updateStorageData(pushId, expires) {
        const value = {
            viDa: Insider.dateHelper.now()
        };

        value[this.enums.displayed] = true;

        Insider.storage.update({ name: this.enums.prefix + pushId, value, expires });

        return true;
    },
};
Insider.__external.ajaxListener = (callback) => {
    'use strict';

    const oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob'
                && this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(url, this.response, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};

Insider.__external.ajaxListener((url, response, method) => {
    if (method === 'POST' && url.includes('token-collector')) {
        setTimeout(() => {
            const pushId = 101;

            if (Insider.webPush.campaigns.find((campaign) => campaign.id === pushId)) {
                new Insider.__external.SendTriggerPushByIdOPT137763(pushId);
            }
        }, 1250);
    }
});
/* OPT-137763 END */

/* OPT-176119 START */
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
            this.payload.insider_id = this.userId;
        }
    },
    checkRequest() {
        if (this.requestInterval === false || !this.hasRequestSent()) {
            this.sendRequest();
        }
    },
    hasRequestSent() {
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

                this.dispatchEvent(responseData);
            },
            error: (error) => {
                Insider.logger.log(`[Error][OPT-176119] Contact Profile: ${ error }`);
            }
        });
    },
    dispatchEvent(data) {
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
    attributes: ['em', 'pn'],
});
/* OPT-176119 END */