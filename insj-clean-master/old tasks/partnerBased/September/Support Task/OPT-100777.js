/* OPT-86584 START */
var visitHistory = Insider.storage.cookie.get('ins-visit-history-86584') || [];

visitHistory.indexOf('https://percentil.fr/envoi_sans_sac') > -1
    && visitHistory.indexOf('https://percentil.fr/collecte-sac-form')  === -1;
/* OPT-86584 END */