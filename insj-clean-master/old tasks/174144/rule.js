/* OPT-135636 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 277 : 276;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const campaignJoined = (Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || []).joined || false;
    const productStorageName = 'ins-filter-product-list-135636';
    const filterStorageName = 'ins-filter-storage-135636';
    const productArray = [];
    const goalConfig = {
        'Vegane Kosmetik': {
            clickGoalId: 177, /* OPT-174144 */
            url: 'https://marionnaud.ch/de/parfum/damenparfum/c/1100?q=::roundelCategory:Vegan%2520Roundel&page=0&size=20&sort=ranking',
            addToCartGoalId: 84,
            productWrapper: '.product-grid__product-item',
            loadMoreSelector: '.content-list v-slot-assigned-content'
        },
        'Natürlich': {
            clickGoalId: 85,
            url: 'https://marionnaud.ch/de/parfum/damenparfum/c/1100?q=::roundelCategory:Green-Beauty&page=0&size=20&sort=ranking',
            addToCartGoalId: 87,
            productWrapper: '.product-grid__product-item',
            loadMoreSelector: '.content-list v-slot-assigned-content'
        },
        'Best seller': {
            clickGoalId: 88,
            url: 'https://marionnaud.ch/de/parfum/damenparfum/c/1100?q=::roundelCategory:Bestsellerlabel&page=0&size=20&sort=ranking',
            addToCartGoalId: 89,
            productWrapper: '.product-grid__product-item',
            loadMoreSelector: '.content-list v-slot-assigned-content'
        },
        'Finden Sie das perfekte Parfüm': {
            clickGoalId: 90,
            url: 'https://marionnaud.ch/de/fragrance-finder',
            addToCartGoalId: 91,
            productWrapper: '.product-grid__product-item',
            loadMoreSelector: '.ff-results-fragrances'
        },
        'Refills': {
            clickGoalId: 92,
            url: 'https://marionnaud.ch/de/parfum/damenparfum/c/1100?q=::roundelCategory:Refillables%2520Roundel&page=0&size=20&sort=ranking',
            addToCartGoalId: 93,
            productWrapper: '.product-grid__product-item',
            loadMoreSelector: '.content-list v-slot-assigned-content'
        },
        'Exclusivity': {
            clickGoalId: 94,
            url: 'https://marionnaud.ch/de/parfum/damenparfum/c/1100?q=::roundelCategory:Attribute2&page=0&size=20&sort=ranking',
            addToCartGoalId: 95,
            productWrapper: '.product-grid__product-item',
            loadMoreSelector: '.content-list v-slot-assigned-content'
        }
    };

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.setEvents();
                self.listenExitIntent();
            }

            return true;
        }
    };

    self.setEvents = () => {
        const currentURL = Insider.fns.parseURL().rawHref;
        const eventType = isMobile ? 'pointerup' : 'click';
        let matchingConfig = Insider.fns.objectValues(goalConfig).find((configItem) => configItem.url === currentURL);

        Insider.eventManager.once(`${ eventType }.custom:search:keywords`,
            `.ins-preview-wrapper-${ variationId } .ins-element-link`, (event) => {
                const buttonText = event.target.parentNode.lastElementChild.innerText.trim() ||
                    event.target.parentNode.lastElementChild.text().trim();

                self.sendCustomGoal(goalConfig[buttonText].clickGoalId);
            });

        if (matchingConfig || currentURL.includes('/fragrance-finder/family/')) {
            matchingConfig = Insider.fns.isUndefined(matchingConfig) ? goalConfig['Finden Sie das perfekte Parfüm']
                : matchingConfig;

            self.productFetcher(matchingConfig);
            self.listenMoreButton(matchingConfig);

            Insider.eventManager.once(`cart:amount:update.${ variationId }`, () => {
                const productList = (Insider.storageAccessor.cartProductList().productList || []);
                /* OPT-174186 START */
                const lastAddedProduct = (productList.pop() ?? {}).url.match(/BP_(\d+)/);

                if (Insider.fns.has(productArray, lastAddedProduct[0]) ||
                    Insider.fns.has(Insider.storage.localStorage.get(productStorageName) ?? [], lastAddedProduct[0])) {

                    self.sendCustomGoal(matchingConfig.addToCartGoalId);
                }
                /* OPT-174186 END */
            });
        } else if (Insider.systemRules.call('isOnProductPage') && campaignJoined) {
            Insider.eventManager.once(`cart:amount:update.${ variationId }`, () => {
                const productList = (Insider.storageAccessor.cartProductList().productList || []);
                const storedClickId = (Insider.storage.localStorage.get(filterStorageName) || []);

                if ((Insider.storage.localStorage.get(productStorageName) || [])
                    .includes(`BP_${ ((productList.pop() || {}).id) }`)) {

                    self.sendCustomGoal(storedClickId);
                }
            });
        }
    };

    self.listenExitIntent = () => {
        if (campaignJoined) {
            if (isMobile) {
                Insider.utils.onFastScroll(() => {
                    self.sendCustomGoal(96);
                });
            } else {
                Insider.utils.onExitIntended(variationId, () => {
                    self.sendCustomGoal(96);
                });
            }
        }
    };

    self.productFetcher = (config) => {
        Insider.fns.onElementLoaded(config.productWrapper, () => {
            Insider.dom(config.productWrapper).accessNodes((item) => {
                const dataCode = item.getAttribute('data-base-code');
                const itemCode = item.getAttribute('data-item');
                const baseProductCode = item.getAttribute('data-base-product-code') ?
                    item.getAttribute('data-base-product-code').split('BP_')[1] : null;

                if (config.clickGoalId === 90) {
                    productArray.push(itemCode);
                } else {
                    productArray.push(dataCode, baseProductCode);
                }

                self.setStorage(productStorageName, productArray);
                self.setStorage(filterStorageName, config.addToCartGoalId);
            });
        }).listen();
    };

    self.listenMoreButton = (config) => {
        const observer = new MutationObserver(() => {
            self.productFetcher(config);
        });

        observer.disconnect();
        Insider.fns.onElementLoaded(config.loadMoreSelector, () => {
            observer.observe(Insider.dom(config.loadMoreSelector).getNode(0), {
                childList: true,
            });
        }).listen();
    };

    self.sendCustomGoal = (goalId) => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
        }
    };

    self.setStorage = (storageName, dataSet) => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: dataSet,
            expires: 14
        });
    };

    return self.init();
})({});
/* OPT-135636 END */