/* OPT-118693 START */
((self) => {
    'use strict';

    const pageURLs = ['campanha/dia-das-maes', 'campanha/dia-das-maes-lembrancinhas',
        'campanha/dia-das-maes-necessaire', 'campanha/dia-das-maes-sabonetes', 'campanha/dia-das-maes-espelhos',
        'campanha/dia-das-maes-difusor', 'campanha/dia-das-maes-bloquinho-de-anotacoes', 'campanha/dia-das-maes-velas',
        'campanha/dia-das-maes-roupas-e-calcados', 'campanha/dia-das-maes-bolsas-e-acessorios',
        'campanha/dia-das-maes-quadros', 'campanha/dia-das-maes-luminarias',
        'campanha/dia-das-maes-quadros-e-luminarias', 'campanha/dia-das-maes-canecas', 'campanha/dia-das-maes-kit-spa',
        'campanha/dia-das-maes-relicario', 'campanha/dia-das-maes-pingentes', 'campanha/dia-das-maes-camiseta',
        'campanha/dia-das-maes-albuns'];
    const visitStorageName = 'ins-page-visit-count-118693';
    const purchaseStorageName = 'ins-user-purchased-118693';
    const hasUserPurchased = Insider.storage.localStorage.get(purchaseStorageName) || false;
    const isOnAfterPayment = Insider.systemRules.call('isOnAfterPaymentPage');
    let visitCount = Insider.storage.localStorage.get(visitStorageName) || 0;

    self.init = () => {
        self.checkSpecificURLs();
        isOnAfterPayment && self.setStorage(purchaseStorageName, true, 10);

        return visitCount >= 3 && !hasUserPurchased;
    };

    self.checkSpecificURLs = () => {
        pageURLs.every((url) => {
            if (Insider.fns.hasParameter(url)) {
                self.setStorage(visitStorageName, ++visitCount, 60);

                return false;
            }

            return true;
        });
    };

    self.setStorage = (storageName, storageValue, expireDay) => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: storageValue,
            expires: expireDay
        });
    };

    return self.init();

})({});
/* OPT-118693 END */