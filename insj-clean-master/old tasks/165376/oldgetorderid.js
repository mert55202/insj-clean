/* SRTR-24241 START */
return !Insider.fns.isNull(Insider.storage.localStorage.get('paid-products')) + '_' +
  Insider.fns.isArray(Insider.storage.localStorage.get('paid-products')) + '_' +
  !Insider.fns.isEmptyArray(Insider.storage.localStorage.get('paid-products')) + '_' +
  window.location.href + '_' + window.navigator.userAgent + '+' + Insider.dateHelper.now();
/* SRTR-24241 END */