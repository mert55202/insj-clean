/* OPT-139053 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 1132 : 1134;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-eureka-default-products-${ variationId }`;

    const selectors = {
        categoryText: '.ins-product-category-text',
        eurekaBody: `.ins-preview-wrapper-${ variationId } .ins-eureka-body`,
        searchInput: '#insider-search-input',
        eurekaBoxItem: '.ins-eureka-box-item'
    };

    self.init = () => {
        self.listenRequests();
        self.setEvent();

        setTimeout(() => {
            self.setMutationObserver();
        }, 1000);
    };

    self.listenRequests = () => {
        if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
            Insider.__external.ajaxListener((url, response, method) => {
                if (method === 'GET' && url.includes('eureka.api.useinsider.com/')) {
                    const productItems = (Insider.fns.parse(response || '{}').data || {}).items || [];

                    if (url.includes('default')) {
                        Insider.storage.localStorage.set({
                            name: storageName,
                            value: productItems,
                            expires: 30
                        });
                    }

                    setTimeout(() => {
                        self.setBrandNames(productItems);
                    }, 200);
                }
            });
        } else {
            Insider.logger.log('Insider.__external.ajaxListener is not a function');
        }
    };

    self.setBrandNames = (dataOfProducts) => {
        const { categoryText, eurekaBoxItem } = selectors;

        dataOfProducts.forEach((productItem) => {
            const productProperties = (productItem.itemProperties || {}).item_card
                || (productItem.itemProperties || {});

            Insider.dom(`${ eurekaBoxItem }[data-product-id=${ productProperties.item_id || '' }] 
                ${ categoryText } `).text(productProperties.brand || '');
        });
    };

    self.setEvent = () => {
        Insider.eventManager.once(`mousedown.search:input:${ variationId }`, selectors.searchInput, () => {
            setTimeout(() => {
                self.setBrandNames(Insider.storage.localStorage.get(storageName) || []);
            }, 200);
        });
    };

    self.setMutationObserver = () => {
        const { eurekaBody } = selectors;

        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                !mutation.addedNodes.length && self.setBrandNames(Insider.storage.localStorage.get(storageName) || []);
            });
        });

        if (Insider.dom(eurekaBody).exists()) {
            observer.observe(Insider.dom(eurekaBody).nodes[0],
                {
                    attributes: false,
                    childList: true,
                    characterData: false,
                    subtree: true
                });
        } else {
            Insider.logger.log(`${ eurekaBody } is not exists.`);
        }
    };

    self.init();
})({});

true;
/* OPT-139053 END */