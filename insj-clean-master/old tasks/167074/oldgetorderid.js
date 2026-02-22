const salesLog = {
    name: 'ins-sales-log-tracking',
    browsers: {
        Opera: /opr\//i.test(navigator?.userAgent) || !!window.opr,
        Edge: /edg/i.test(navigator?.userAgent),
        Chrome: /chrome|chromium|crios/i.test(navigator?.userAgent),
        Firefox: /firefox|fxios/i.test(navigator?.userAgent),
        Safari: /safari/i.test(navigator?.userAgent),
        IE: /trident/i.test(navigator?.userAgent),
        UC: /ucbrowser/i.test(navigator?.userAgent),
        Samsung: /samsungbrowser/i.test(navigator?.userAgent)
    },
    getLocalStorage() {
        return Insider.storage.localStorage.get(this.name) || [];
    },
    reset() {
        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            setTimeout(() => {
                Insider.storage.localStorage.remove(this.name);
            }, 333);
        }
    },
    getBrowser() {
        this.keys = Insider.fns.keys(this.browsers);
        this.index = this.keys.findIndex((browser) => this.browsers[browser]);

        return this.keys[this.index] ?? 'Unknown';
    }
};

salesLog.reset();

return Insider.fns.stringify({
    url: window.location.href,
    logs: salesLog.getLocalStorage().slice(-5),
    cas: Insider.storageAccessor.totalCartAmount(),
    pps: (Insider.storageAccessor.paidProducts() || []).length,
    ca: Insider.systemRules.call('getTotalCartAmount'),
    pp: (Insider.systemRules.call('getPaidProducts') || []).length,
    isArr: Insider.fns.isArray(Insider.storage.localStorage.get('paid-products')),
    pt: Insider.utils.getDataFromIO('page', 'type').toLowerCase().trim(),
    time: Insider.dateHelper.now(),
    browser: salesLog.getBrowser()
});

/* SRTR-24621 START 
return !Insider.fns.isNull(Insider.storage.localStorage.get('paid-products')) + '_' +
  Insider.fns.isArray(Insider.storage.localStorage.get('paid-products')) + '_' +
  !Insider.fns.isEmptyArray(Insider.storage.localStorage.get('paid-products')) + '_' +
  window.location.href + '_' + window.navigator.userAgent + '+' + Insider.dateHelper.now();
SRTR-24621 END */