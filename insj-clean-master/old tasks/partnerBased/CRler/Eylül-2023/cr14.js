/* SRTR-13478 START */
(function () {
    if (!Insider.__external.isObservedDefinedSRTR13478) {
        Insider.__external.isObservedDefinedSRTR13478 = true;
        Insider.__external.oldUrlSRTR13478 = window.location.href;

        var observer = new MutationObserver(function (mutations) {
            mutations.forEach(function () {
                if (Insider.__external.oldUrlSRTR13478 !== window.location.href) {
                    Insider.__external.oldUrlSRTR13478 = window.location.href;
                    setTimeout(function () {
                        var pageSelectors = '.pageType-CategoryPage, .pageType-ProductPage, .pageType-CartPage';

                        if (!Insider.dom(pageSelectors).exists()) {
                            Insider.fns.onElementLoaded(pageSelectors, function () {
                                Insider.logger.log(pageSelectors + ' exists API Inited');

                                setTimeout(function () {
                                    Insider.eventManager.dispatch('init-manager:re-initialize');
                                }, 2000);
                            }).listen();
                        }

                        Insider.logger.log('Url changed API Inited');

                        Insider.eventManager.dispatch('init-manager:re-initialize');
                    }, 2000);
                }

            });

        });

        Insider.dom('head').nodes.forEach(function (element) {
            observer.observe(element, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeOldValue: true,
                characterData: true,
                characterDataOldValue: true
            });
        });
    }

})({});
/* SRTR-13478 START */

/* OPT-92545 START */
Insider.__external.ajaxListener = function (callback) {
    'use strict';

    var oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob' &&
                this.readyState === 4 && (this.status === 200 || this.status === 201) && typeof callback === 'function') {
                callback(url, this.response, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};

Insider.__external.ajaxListener(function (url, response, method) {
    if (url.indexOf('https://recommendationv2.api.useinsider.com/') > -1 && method === 'GET') { /* OPT-136149 */
        var recommendedProducts = (JSON.parse(response || '{}') || {}).data || [];
        var recommendedProductIds = recommendedProducts.map(function (product) {
            return product.item_id;
        });
        var desiredRecommenderSelector = '';

        recommendedProductIds.forEach(function (id) {
            desiredRecommenderSelector += '[data-recommended-items*=' + id + ']';
        });

        Insider.fns.onElementLoaded(desiredRecommenderSelector, function () {
            var eventLabel = 'category grid page';

            if (Insider.systemRules.call('isOnMainPage')) {
                eventLabel = 'homepage';
            } else if (Insider.systemRules.call('isOnProductPage')) {
                eventLabel = 'product detail page';
            }
            setTimeout(function () {
                Insider.dom(desiredRecommenderSelector).find('[ins-product-id]').nodes.forEach(function (element) {
                    var $addToCartElement = Insider.dom(element);
                    var productId = $addToCartElement.attr('ins-product-id');
                    var productInformation = recommendedProducts.filter(function (product) {
                        return product.item_id === productId;
                    })[0] || {};

                    if (Insider.fns.isObject(productInformation.product_attributes)) {
                        var isMultipleVariation = Number(productInformation.product_attributes.variation_count) > 1;
                        var partnerAddToCartHTML = '';

                        if (isMultipleVariation) {
                            partnerAddToCartHTML =
                            '<e2-action-button ' +
                                'class-modifier="button--primary add-to-bag button__text--truncated swiper-slide" ' +
                                'class="ins-element-link" ' +
                                'action-type="minipdp.SHOW_PRODUCT_DETAILS" ' +
                                'data-name="product-details-popup" ' +
                                'data-code="' + productId + '" ' +
                                'data-event-label="' + eventLabel + '" ' +
                                'data-product-list="' + eventLabel + '" ' +
                                'size="medium" ' +
                                'full-width ' +
                                'no-arrow>' +
                                '<span class="add-to-bag__button-text">' +
                                    '<i class="icon icon-basket"></i> In den Warenkorb' +
                                '</span>' +
                            '</e2-action-button>';
                        } else {
                            partnerAddToCartHTML =
                            '<e2-add-to-bag ' +
                                'show-as-popup ' +
                                'always-dispatch-event ' +
                                'data-category="' + (productInformation.product_attributes.data_category || '') + '" ' +
                                'data-list="' + eventLabel + '" ' +
                                'event-label="' + eventLabel + '" ' +
                                'product-code="' + productId + '" ' +
                                'product-qty="1"' +
                                'class-modifier="button--text-props-inherited" ' +
                                'class="ins-element-link">' +
                                '<span v-slot="in-stock" class="add-to-bag__button-text">' +
                                    '<i class="icon icon-basket"></i> In den Warenkorb' +
                                '</span>' +
                            '</e2-add-to-bag>';
                        }

                        $addToCartElement.parents('.ins-dynamic-wrap-area')
                            .find('.ins-product-attribute-wrapper').css('display', 'block');

                        $addToCartElement.parents('.ins-action-buttons-wrapper')
                            .find('e2-action-button, e2-add-to-bag').remove();

                        $addToCartElement.hide().before(partnerAddToCartHTML);
                    }
                });
            }, 500);
        }).listen();
    }
});
/* OPT-92545 END */

/* OPT-98936 START */
Insider.__external.isTargetFilter98936 = function () {
    'use strict';

    var isTargetFound = false;

    var config = {
        'pflege': ['Dr.Brandt', 'Viliv', 'Dr.Kitzinger', 'Ioma', 'Filorga', 'Helena Rubinstein', 'Givenchy', 'Codage', 'Tan Luxe', 'Skin 689', 'Erborian', 'American Crew', 'Touchland', 'Arcaya', 'Leaders', 'Marionnaud', 'Solait', 'Birkenstock', 'Estelle & Thild', 'Kenzoki', 'Teaology', 'Compagnie de Provence', 'Doers of London'],
        'damenduft': ['Givenchy', 'Maison Margiela', 'Loewe', 'All Saints', 'Kenzo', 'Furla', 'Azzaro Mademoiselle', 'Intimacy'],
        'make-up': ['Givenchy', 'Marionnaud', 'Estelle & Thild', 'By Terry', 'Exurbe', 'Tatti Lashes'],
        'haarpflege': ['Ouai', 'Elenature', 'The Insiders'],
        'others': ['Marionnaud', 'By Eloise', 'Cajoy', 'Sturmayr', 'Carrara', 'Starsmile']
    };
    var productInfo = JSON.parse(Insider.dom('e2-page-info').attr('page-info') || '{}') || {};

    var targetCategory = Object.keys(config).filter(function (key) {
        return (productInfo.pageCategory || '').toLowerCase().indexOf(key) > -1 ||
            (productInfo.pageTitle || '').toLowerCase().indexOf(key) > -1;
    })[0] || 'others';

    isTargetFound = config[targetCategory].filter(function (targetBrand) {
        return (productInfo.brandName || '').toLowerCase().indexOf(targetBrand.toLowerCase()) > -1;
    }).length > 0;

    return isTargetFound;
};
/* OPT-98936 END */
/* OPT-100348 Start */
Insider.__external.isProductBelongsToTargetCategory100348 = function (category) {
    'use strict';

    var config = {
        skincare: ['dr. brandt', 'viliv', 'dr. kitzinger', 'ioma', 'filorga', 'helena rubinstein', 'givenchy', 'codage', 'tan luxe', 'skin689', 'erborian', 'american crew', 'touchland', 'arcaya', 'leaders', 'marionnaud', 'solait', 'birkenstock', 'estelle & thild', 'kenzoki', 'teaology', 'compagnie de provence', 'doers of london'],
        fragnances: ['givenchy', 'maison margiela', 'loewe', 'allsaints', 'kenzo', 'furla', 'azzaro exklusiv',
            'intimacy'],
        makeup: ['givenchy', 'marionnaud', 'estelle & thild', 'by terry', 'exurbe', 'tatti lashes'],
        haircare: ['ouai', 'elénature', 'the insiders'],
        nails: [],
        accessories: [],
        other: ['marionnaud', 'by eloise', 'cajoy', 'sturmayr', 'carrara', 'starsmile']
    };

    var productBrand = Insider.dom('.product__title-brand-link:visible').text().trim();

    self.checkBrandList = function () {
        return config[category].indexOf(productBrand.toLowerCase()) > -1;
    };

    return self.checkBrandList();
};
/* OPT-100348 End */

/* OPT-125192 START */
Insider.__external.sendCustomGoal = (builderId, goalId, checkGoalExistence) => {
    const goalOfCamp = Insider.goalBuilder.getGoalBuildersByBuilderId(builderId)[goalId];
    const variationId = Insider.campaign.userSegment.get()[builderId];
    const storageNameOfGoal = `sp-goal-${ variationId }-${ goalId }`;

    if (typeof goalOfCamp === 'undefined' ||
        (checkGoalExistence && Insider.storage.get(storageNameOfGoal, 'localStorage', true) !== null)) {
        return false;
    }

    goalOfCamp.goalList[0]['selectorString'] = 'true';
    Insider.goalBuilder.addGoalTracking();
};
/* OPT-125192 END */