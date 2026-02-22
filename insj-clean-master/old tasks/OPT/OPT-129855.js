/* OPT-129855 START */
var storageName = 'ins-user-has-completed-profile-129855';

if (Insider.fns.hasParameter('my-account') && Insider.dom('.profile:contains(Profilini tamamla)').exists()) {
    Insider.storage.localStorage.set({
        name: storageName,
        value: Insider.dom('.profile:contains(Profilini tamamla)').css('display') === 'none',
        expires: 365
    });
}

String(Insider.storage.localStorage.get(storageName) || false);
/* OPT-129855 END */