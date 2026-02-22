/* OPT-172638 START */
(() => {
    'use strict';

    const versusStorageName = 'insiderVersusData';

    const fetchListener = (callback) => {
        const originalFetch = window.fetch;

        // Arrow function yerine normal function kullanarak arguments'a erişiyoruz
        window.fetch = function () {
            const fetch = originalFetch.apply(this, arguments); // arguments burada artık çalışacak
            let url = '';

            fetch.then((response) => {
                response = response.clone();
                url = response.url || '';

                return new Response(response.body).text();
            }).then((responseBody) => {
                callback(url, responseBody);
            });

            return fetch;
        };
    };

    fetchListener((url) => {
        if (Insider.fns.has(url, '/order/customer?userId') ||
            (Insider.fns.has(url, 'https://api.kotsovolos.gr/stagesap-azure-orders-service/v2/orders/') &&
            Insider.fns.has(url, '/customer'))) {
            setTimeout(() => {
                Insider.storage.localStorage.remove(versusStorageName);
            }, 333);
        }
    });

    if (Insider.systemRules.call('getCartCount') === 0) {
        setTimeout(() => {
            Insider.storage.localStorage.remove(versusStorageName);
        }, 777);
    }
})();
/* OPT-172638 END */