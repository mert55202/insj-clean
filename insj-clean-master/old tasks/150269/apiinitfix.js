/* OPT-150269 START */
const isOnProductPage = Insider.systemRules.call('isOnProductPage');

if (isOnProductPage) {
    Insider.__external.isApiInit150269 = !Insider.__external.isApiInit150269;
}

isOnProductPage ? !Insider.__external.isApiInit150269 : true;
/* OPT-150269 END */

/* OPT-150269 START */
if (Insider.systemRules.call('isOnProductPage')) {
    Insider.__external.isApiInit150269 = !Insider.__external.isApiInit150269;

    !!Insider.__external.isApiInit150269;
}
/* OPT-150269 END */