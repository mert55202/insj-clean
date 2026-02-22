/* OPT-90546 START */
if (typeof Insider.__external.ajaxListener === 'function') {
    Insider.__external.ajaxListener(function (url, response, method) {
        if (method === 'POST' && url.indexOf('/coupon/info') > -1) {
            Insider.storage.localStorage.set({
                name: 'ins-coupon-code-90546',
                value: (Insider.fns.parse(response) || {}).value || ''
            });
        }
    });
} else {
    Insider.logger.log('Insider.__external.ajaxListener is not a function.');
}

if (Insider.systemRules.call('isOnCouponPage') && Insider.fns.hasParameter('odeme')) {
    if (!Insider.storage.localStorage.get('ins-coupon-code-pasted-103595')) { /* OPT-103595 */
        Insider.dom('#giftcode').val(Insider.storage.localStorage.get('ins-coupon-code-90546'));

        /* OPT-103595 START */
        Insider.storage.localStorage.set({
            name: 'ins-coupon-code-pasted-103595',
            value: true
        });
    }
    /* OPT-103595 END */
}

true;
/* OPT-90546 END */

/* OPT-103595 START */
Insider.eventManager.once('click.copy:coupon:button:103595', '.ins-element-copy-to-clipboard-button', function (event) {
    Insider.storage.session.set({
        name: 'ins-coupon-code-opt-103595',
        value: Insider.dom(event.target).parents('.ins-element-copy-to-clipboard-button').attr('data-clipboard-text')
    });
});

if (Insider.systemRules.call('isOnCouponPage') && Insider.fns.hasParameter('odeme')
    && !Insider.storage.session.get('ins-coupon-code-pasted-103595')) {
    Insider.dom('#giftcode').val(Insider.storage.session.get('ins-coupon-code-opt-103595'));

    Insider.storage.session.set({
        name: 'ins-coupon-code-pasted-103595',
        value: true
    });
}
/* OPT-103595 END */
