/* OPT-108294 START */
(function (self) {
    'use strict';

    var systemLanguage = Insider.systemRules.getLang();
    var isMobile = Insider.browser.isMobile();
    var builderId = {
        en_SA: isMobile ? 1191 : 1190,
        ar_SA: isMobile ? 1193 : 1192
    }[systemLanguage];
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var lastSeenTime = Insider.storage.localStorage.get('ins-last-seen-time-OPT-108294') ||
        Insider.dateHelper.getTime();
    var currentTime = Insider.dateHelper.getTime();
    var hasSmartphone;
    var timeCondition;

    var campaignCondition = Insider.storage.localStorage.get('ins-campaign-condition-OPT-108294') || false;
    var phonesInCart = Insider.storage.localStorage.get('ins-phones-in-cart-OPT-108294') || [];

    self.init = function () {
        timeCondition = self.hasEnoughTimePassed(lastSeenTime, currentTime);
        self.checkNewPhones();
        self.directCheckPhones();
        self.setBrowserEvent();
        self.checkPhonesInCartPage();
    };

    self.hasEnoughTimePassed = function (previous, current) {
        return (((current - previous) / 1000) / 60) >= 30;
    };

    self.checkNewPhones = function () {
        Insider.eventManager.once('cart:amount:update.cart:update:108294', function () {
            self.directCheckPhones();
        });
    };

    self.directCheckPhones = function () {
        Insider.utils.cart.getCartProductStorage().forEach(function (item) {
            if (item.url.indexOf('smartphones') || item.url.indexOf('Mobil')) {
                hasSmartphone = true;

                self.setBrowserEvent();

                var isExist = phonesInCart.some(function (item2) {
                    return item.id === item2.id;
                });

                if (!isExist) {
                    phonesInCart.push(item);
                    self.setLocalStorage('ins-phones-in-cart-OPT-108294', phonesInCart);

                    timeCondition = false;
                    self.setLocalStorage('ins-has-provide-time-condition-OPT-108294', timeCondition);

                    campaignCondition = false;
                    self.setLocalStorage('ins-campaign-condition-OPT-108294', campaignCondition);
                }
            } else {
                timeCondition = false;
                self.setLocalStorage('ins-has-provide-time-condition-OPT-108294', timeCondition);

                campaignCondition = false;
                self.setLocalStorage('ins-campaign-condition-OPT-108294', campaignCondition);
            }
        });

        if (Insider.systemRules.call('isOnCartPage') && hasSmartphone && campaignCondition) {
            Insider.campaign.info.show(variationId);
        }

        if (!hasSmartphone) {
            campaignCondition = false;

            self.setLocalStorage('ins-campaign-condition-OPT-108294', campaignCondition);
        }
    };

    self.setBrowserEvent = function () {
        Insider.eventManager.once('visibilitychange.window:' + variationId, window, function () {
            if (window.document.hidden) {
                lastSeenTime = Insider.dateHelper.getTime();
                self.setLocalStorage('ins-last-seen-time-OPT-108294', lastSeenTime);
            } else {
                currentTime = Insider.dateHelper.getTime();
                lastSeenTime = Insider.storage.localStorage.get('ins-last-seen-time-OPT-108294');
                timeCondition = self.hasEnoughTimePassed(lastSeenTime, currentTime);
                self.setLocalStorage('ins-has-provide-time-condition-OPT-108294', timeCondition);

                if (timeCondition && hasSmartphone) {
                    campaignCondition = true;
                    self.setLocalStorage('ins-campaign-condition-OPT-108294', campaignCondition);
                }
                self.checkPhonesInCartPage();
            }
        });
    };

    self.setLocalStorage = function (name, value) {
        Insider.storage.localStorage.set({
            name: name,
            value: value,
            expires: Insider.dateHelper.addDay(365)
        });
    };

    self.checkPhonesInCartPage = function () {
        if (Insider.systemRules.call('isOnCartPage') && !isMobile) {
            Insider.fns.onElementLoaded('.cart-product-list li[data-pvisubtype]', function () {
                Insider.dom('.cart-product-list li[data-pvisubtype]').accessNodes(function (element) {
                    if (Insider.dom(element).attr('data-pvisubtype') === 'smartphone') {
                        hasSmartphone = true;
                    }
                });
            }).listen();

            campaignCondition = Insider.storage.localStorage.get('ins-campaign-condition-OPT-108294') || false;

            if (hasSmartphone && campaignCondition) {
                Insider.campaign.info.show(variationId);
            }

            if (!hasSmartphone) {
                campaignCondition = false;

                self.setLocalStorage('ins-campaign-condition-OPT-108294', campaignCondition);
            }
        }
    };

    !Insider.campaign.isControlGroup(variationId) && self.init();
})({});

false;
/* OPT-108294 END */