/* SRTR-20273 START */
Insider.fns.onElementLoaded('[id*="headlessui-dialog-panel"]', () => { /* OPT-146330 */
    Insider.__external.isOnRegSuccessPageSrtr20273 = true;

    if (Insider.__external.isOnRegSuccessPageSrtr20273 === true) {
        setTimeout(function () {
            Insider.eventManager.once('init-manager:re-initialize.srtr20273', function () {
                delete Insider.__external.isOnRegSuccessPageSrtr20273;
            });
        }, 500);
    }
}).listen();

return Insider.__external.isOnRegSuccessPageSrtr20273 === true;
/* SRTR-20273 END */