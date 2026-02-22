/* OPT-161304 START */
(() => {
    'use strict';

    const xmlHttpRequestOpenFunction = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (...args) {
        if (Insider.fns.has(args[1], 'https://eureka.api.useinsider.com/api/web/search?')) {
            this.addEventListener('readystatechange', function () {
                if (this.readyState === 4 && this.status === 200) {
                    let response = Insider.fns.parse(this.responseText ?? this.response ?? '{}');

                    if (response.data) {
                        const { data } = response;
                        const isQueryProductCode = Insider.fns.getParameterFromUrl(this.responseURL, 'q')
                            === response?.data?.items?.[0]?.itemProperties?.item_card?.product_attributes?.urun_kodu;

                        if (isQueryProductCode) {
                            data.aggregations = data?.aggregations.slice(-1);
                            data?.items.splice(1);
                            data?.sortings.splice(1);

                            data.navigation = {
                                totalPages: 1,
                                currentPage: 1,
                                totalItems: 1,
                                itemPerPage: 1
                            };
                        }

                        response = Insider.fns.stringify(response);

                        Object.defineProperties(this, {
                            response: {
                                configurable: true,
                                get: () => response
                            },
                            responseText: {
                                configurable: true,
                                get: () => response
                            }
                        });
                    }
                }
            });
        }

        return xmlHttpRequestOpenFunction.apply(this, args);
    };
})();

true;
/* OPT-161304 END */