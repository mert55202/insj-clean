/* OPT-64126 START */
var storageName = 'ins-abandonment-form-OPT64126';
var storageData = Insider.storage.localStorage.get(storageName) || {
    isView: false,
    isClick: false,
};

Insider.eventManager.once('click.ins:input:form:opt:64126',
    'a:contains("Ücretsiz Teklif Al"), a:contains("ÜCRETSİZ TEKLİF AL")',
    function () {
        Insider.fns.onElementLoaded('.free-form-offer', function () {
            storageData['isView'] = true;

            Insider.storage.localStorage.set({
                name: storageName,
                value: storageData,
                expires: 45
            });
        }).listen();
    });

Insider.eventManager.once('mousedown.ins:send:button:form:opt:64126',
    '.free-form-offer .event-offer-form-send-button, .free-form-offer #send_button, #send_button-footer',
    function (event) {
        if (event.button === 0) {
            Insider.fns.onElementLoaded('.success-form', function () {
                storageData['isClick'] = true;

                Insider.storage.localStorage.set({
                    name: storageName,
                    value: storageData,
                    expires: 45
                });
            }).listen();
        }
    });

!storageData.isClick && storageData.isView;
/* OPT-64126 END */