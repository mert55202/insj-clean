/* SRTR-20109 START */
return Insider.fns.isArray(Insider.storage.localStorage.get('paid-products')) + '_' +
  window.location.pathname + '_' + Insider.dateHelper.now();
/* SRTR-20109 END */