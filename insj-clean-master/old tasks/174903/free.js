/* OPT-172638 START */
((self) => {
    'use strict';

    const versusStorageName = 'insiderVersusData';
    const timerStorageName = 'ins-cart-update-time-172638';

    self.init = () => {
        self.checkFetch();
        self.setEvents();
        self.checkTime();
    };

    self.checkFetch = () => {
        const fetchListener = (callback) => {
            const originalFetch = window.fetch;

            window.fetch = function () {
                const fetch = originalFetch.apply(this, arguments);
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
                Insider.fns.has(url, '/customer')) || Insider.fns.has(url, 'lock/salesman') ) {
                setTimeout(() => {
                    Insider.storage.localStorage.remove(versusStorageName);
                }, 333);
            }
        });
    };

    self.setEvents = () => {
        Insider.eventManager.once('cart:amount:update.update:storage174903', () => {
            if (Insider.systemRules.getCartCount() > 0) {
                Insider.storage.localStorage.set({
                    name: timerStorageName,
                    value: new Date().toISOString()
                });
            } else {
                Insider.storage.localStorage.remove(timerStorageName);
            }

            self.checkTime();
        });
    };

    self.checkTime = () => {
        const lastCartUpdateTime = Insider.storage.localStorage.get(timerStorageName);

        clearInterval(Insider.__external.setAnimation174903);

        if (lastCartUpdateTime) {
            Insider.__external.setAnimation174903 = setInterval(() => {
                const startTime = new Date(lastCartUpdateTime);
                const currentTime = new Date();
                const elapsedTime = (currentTime - startTime) / (1000 * 60);

                if (elapsedTime >= 60) {
                    Insider.storage.localStorage.remove(versusStorageName);
                    Insider.storage.localStorage.remove(timerStorageName);
                    clearInterval(Insider.__external.setAnimation174903);
                } else {
                    console.log(`Geçen süre: ${ elapsedTime.toFixed(2) } dakika`);
                }
            }, 1000 * 60);
        }
    };

    self.init();
})({});
/* OPT-172638 END */