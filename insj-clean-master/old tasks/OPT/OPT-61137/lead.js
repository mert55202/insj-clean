/* OPT-61137 START */
var subscribeSelector = Insider.browser.isMobile() ? '.ins-element-button div[id^="button"]:contains("Subscribe")' :
    '.ins-form-submit-button';

Insider.eventManager.once('click.ins:subsribe:form:opt:61137', subscribeSelector, function () {
    var visitorEmail = Insider.dom('.ins-adaptive-question [type="email"]').val();

    Insider.dom('input[placeholder="timestamp subscribed"]').val(new Date().toISOString());

    !Insider.fns.isNull(ometria) && Insider.fns.isObject(ometria) &&
        ometria.identify(visitorEmail) && Insider.fns.validateEmail(visitorEmail);
});

true;
/* OPT-61137 END */

/* OPT-61137 START */
var variations = {
    'research-interest-mobile': 295,
    'research-interest-desktop': 285,
    'purchase-abandon-mobile': 305,
    'purchase-abandon-desktop': 301
};
var variationName = '';

Object.keys(variations).some(function (variation) {
    if (Insider.storage.localStorage.get('sp-camp-' + variations[variation])) {
        variationName = variation;

        return true;
    }
});

variationName;
/* OPT-61137 END */