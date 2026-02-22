/* SRTR-21047 START */
return  Insider.fns.isArray(Insider.storage.localStorage.get('paid-products')) + '_' +
  window.location.pathname + '_' + Insider.dateHelper.now();
/* SRTR-21047 END */


/*deneme amaçlı*/
/* SRTR-19731 START */
return Insider.fns.isArray(Insider.storage.localStorage.get('paid-products')) + '_' +
  Insider.systemRules.call('isUserLoggedIn') + '_' + Insider.storageAccessor.totalCartAmount() + '_' +
  Insider.browser.name + '_' + window.location.href + '_' + Insider.dateHelper.now();
/* SRTR-19731 END */