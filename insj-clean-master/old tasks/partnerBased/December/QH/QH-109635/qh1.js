/* OPT-102934 START */
(function (self) {
    var taskNumber = 'opt102934';
    var storageName = 'ins-custom-attribute-' + taskNumber;
    var isProductPage = Insider.systemRules.call('isOnProductPage');
    var isCategoryPage = Insider.systemRules.call('isOnCategoryPage');
    var currentProduct = Insider.systemRules.call('getCurrentProduct');
    var currentTime = Insider.dateHelper.getTime();
    var isAddedToCart = false;
    var categories = '';
    var attributesObject = Insider.storage.localStorage.get(storageName) ||
    {
        productPage: {},
        categoryPage: {},
        visitedProducts: [],
        paymentPage: {}
    };

    self.init = function () {
        self.visitedProducts();
        self.setTimeProduct();
        self.setPaymentPage();
        self.setSearch();
        self.setEvents();
        isProductPage && self.productPageAttributes();
    };

    self.visitedProducts = function () {
        if (isProductPage) {
            var visitedData = attributesObject.visitedProducts;

            visitedData.push(currentProduct);

            self.setStorage();
        }
    };

    self.setStorage = function () {
        Insider.storage.localStorage.set({
            name: storageName,
            value: attributesObject,
            expires: 360
        });
    };

    self.setTimeProduct = function () {
        if (isCategoryPage) {
            attributesObject.categoryPage[currentTime] = Insider.systemRules.call('getCategories').join('/');

            self.setStorage();
        }
    };

    self.setPaymentPage = function () {
        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            attributesObject.paymentPage['payment_page'] = true;
            attributesObject.paymentPage['payment_time'] = currentTime;

            self.setStorage();
        }
    };

    self.setSearch = function () {
        if (Insider.fns.hasParameter('/arama/?s=')) {
            attributesObject.productPage['search'] = true;

            self.setStorage();
        }
    };

    self.setEvents = function () {
        var eventName = Insider.browser.isMobile() ? 'touchstart' : 'click';
        var eventParameters = [
            {
                name: eventName + '.share:buy:' + taskNumber,
                target: '.psh-link-cta',
                value: 'paylas_kazan',
                pageType: 'product'
            },
            {
                name: eventName + '.campaign:tab:' + taskNumber,
                target: '[data-target="#pdp-promos"], [data-title="Kampanyalar"]',
                value: 'kampanya_tabina_tiklayanlar',
                pageType: 'product'
            },
            {
                name: eventName + '.show:comment:' + taskNumber,
                target: '.pdp-acc-trg.pdpCallReview',
                value: 'yorumlari_gorenler',
                pageType: 'product'
            },
            {
                name: eventName + '.show:comment:number:' + taskNumber,
                target: '#ratings-summary',
                value: 'yorum_sayisina_tiklayanlar',
                pageType: 'product'
            },
            {
                name: eventName + '.additional:warranty:' + taskNumber,
                target: '.pew-items button',
                value: 'ek_garanti_secenler',
                pageType: 'product'
            },
            {
                name: eventName + '.product:description:' + taskNumber,
                target: '[data-title="Ürün Açıklaması"] .pdp-desc-title, [data-title="Ürün Açıklaması"] .link-down',
                value: 'urun_aciklamasi_goruntuleyen',
                pageType: 'product'
            },
            {
                name: eventName + '.technical:specification:' + taskNumber,
                target: '[data-title="Teknik Özellikler"]',
                value: 'urun_ozelliklerine_bakan',
                pageType: 'product'
            },
            {
                name: eventName + '.payment:choose:' + taskNumber,
                target: '[data-title="Ödeme Seçenekleri"]',
                value: 'odeme_seceneklerine_bakan',
                pageType: 'product'
            },
            {
                name: eventName + '.other:seller:' + taskNumber,
                target: '.pdp-sellers-items .pds-title',
                value: 'satici_degistiren',
                pageType: 'product'
            },
            {
                name: eventName + '.ask:questions:' + taskNumber,
                target: '[data-target="#modal-ask-to-seller"]',
                value: 'saticiya_soru_soranlar',
                pageType: 'product'
            },
            {
                name: eventName + '.campaign:tab:change:' + taskNumber,
                target: '.js-campaign-tab-click',
                value: 'kampanya_arasi_gecis',
                pageType: 'category'
            },
            {
                name: eventName + '.change:filter:' + taskNumber,
                target: '.input.checkbox input, .input.checkbox a',
                value: 'filtre_kullananlar',
                pageType: 'category'
            },
        ];

        eventParameters.forEach(function (event) {
            Insider.eventManager.once(event.name, event.target, function () {
                if (event.pageType === 'product') {
                    attributesObject.productPage[event.value] = true;

                    self.setStorage();
                } else if ( event.pageType === 'category') {
                    attributesObject.categoryPage[event.value] = true;

                    self.setStorage();
                }
            });
        });

        if (isProductPage) {
            Insider.eventManager.once('cart:amount:update.cart:update:' + taskNumber, function () {
                var productList = Insider.storageAccessor.cartProductList().productList || [];

                isAddedToCart = productList.some(function (product) {
                    return product.id === currentProduct.id;
                });

                categories = isAddedToCart ? '-' : (currentProduct.cats || []).join('/');

                attributesObject.productPage['gezilen_urunu_eklemeyenler'] = categories;

                self.setStorage();

            });

            Insider.eventManager.once(eventName + '.support:help:' + taskNumber, '#canliDestekButton', function () {
                attributesObject.productPage['canli_destege_tiklayanlar'] = true;
                attributesObject.productPage['canli_destek_sku'] = currentProduct.id;

                self.setStorage();
            });

        }

        Insider.eventManager.once(eventName + '.login:button:' + taskNumber, '[title="Üye Olmadan Devam Et"]',
            function () {
                if (Insider.fns.hasParameter('/login/checkout')) {
                    attributesObject.paymentPage['uye_girisi_yapmayanlar'] = true;

                    self.setStorage();
                }
            });

        Insider.eventManager.once(eventName + '.link:down:' + taskNumber, '.link-down', function () {
            attributesObject.paymentPage['sepette_kampanya_gorenler'] = true;

            self.setStorage();
        });

        Insider.eventManager.once(eventName + '.link:down:check:' + taskNumber, '.promotionCheckbox', function () {
            attributesObject.paymentPage['sepette_kampanya_secenler'] = true;
            attributesObject.paymentPage['sepette_kampanya_gorenler'] = true;

            self.setStorage();
        });

    };

    self.productPageAttributes = function () {
        categories = isAddedToCart ? '-' : (currentProduct.cats || []).join('/');

        attributesObject.productPage['gezilen_urunu_eklemeyenler'] = categories;
        attributesObject.productPage['product_list'] = {};
        attributesObject.productPage.product_list[currentTime] = Insider.systemRules.call('getCategories').join('/');

        self.setStorage();
    };

    self.init();
})({});
/* OPT-102934 END */

/* OPT-103864 START */
Insider.__external.sendCustomGoal = function (builderId, goalId, checkGoalExistence) {
    var goalOfCamp = Insider.goalBuilder.getGoalBuildersByBuilderId(builderId)[goalId];
    var variationId = Insider.campaign.userSegment.get()[builderId];
    var storageNameOfGoal = 'sp-goal-' + variationId + '-' + goalId;

    if (typeof goalOfCamp === 'undefined' ||
        (checkGoalExistence && Insider.storage.get(storageNameOfGoal, 'localStorage', true) !== null)) {
        return false;
    }

    goalOfCamp.goalList[0]['selectorString'] = 'true';
    Insider.goalBuilder.addGoalTracking();
};
/* OPT-103864 END */