/* OPT-116672 START */
(() => {
    const language = Insider.systemRules.call('getLang');
    const isMobile = Insider.browser.isMobile();

    if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
        Insider.__external.ajaxListener((url, response, data) => {
            if (url.indexOf('/baskets/basket') > -1 && data !== 'null') {
                !(JSON.parse(data) || {}).quantity && setTimeout(() => {
                    isMobile ? window.location.reload() : Insider.eventManager.dispatch('init-manager:re-initialize');
                }, 1500);
            }
        });
    } else {
        Insider.logger.log('Insider.__external.ajaxListener is not a function');
    }

    return !Insider.fns.isEmptyArray((Insider.storage.get('ins-removed-products-116672') || {})[language] || []);
})();
/* OPT-116672 END */