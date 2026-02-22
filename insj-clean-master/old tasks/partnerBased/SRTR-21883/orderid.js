/* prev order id */
return Insider.fns.isArray(Insider.storage.localStorage.get('paid-products')) + '_' +
  window.location.pathname + '_' + Insider.dateHelper.now();

/* new order id */

const salesLog = {
    name: 'ins-sales-log-tracking',
    getLocalStorage() {
        return Insider.storage.localStorage.get(this.name) || [];
    },
    reset() {
        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            setTimeout(() => {
                Insider.storage.localStorage.remove(this.name);
            }, 333);
        }
    }
};

salesLog.reset();

return Insider.fns.stringify({
    path: window.location.pathname,
    logs: salesLog.getLocalStorage(),
    cartAmount: Insider.storageAccessor.totalCartAmount() || 0,
    productCount: (Insider.storageAccessor.paidProducts() || []).length || 0,
    isArray: Insider.fns.isArray(Insider.storage.localStorage.get('paid-products'))
});