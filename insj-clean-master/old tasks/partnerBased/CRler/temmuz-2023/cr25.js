/* OPT-130967 START */
const lastVisitStorageName = 'ins-last-visit-date';

if (!Insider.storage.session.get(lastVisitStorageName)) {
    Insider.storage.session.set({
        name: lastVisitStorageName,
        value: Insider.dateHelper.getISODateWithoutUTC(Insider.dateHelper.getTime())
    });
}

Insider.dateHelper.getISODateWithoutUTC(Insider.storage.session.get(lastVisitStorageName));
/* OPT-130967 END */