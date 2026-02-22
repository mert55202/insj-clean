// Helpers
function formatPrice (price) {
    var currency = spApi.getCurrency();
    var currencyRule = spApi.currencyFormatRules[currency];

    if (!currencyRule) {
        return price + ' ' + currency;
    }

    price = price.toFixed(2);
    currencyRule.alignment = currencyRule.alignment.toString();
    var splittedPrice = price.toString().split('.');
    var floatingPrice = splittedPrice[1] || '';
    var basePrice = splittedPrice[0] || '';
    var formattedPrice = [];
    var percentile = 0;

    for (var i = (basePrice.length - 1); i >= 0; i--) {
        if (percentile > 0 && percentile % 3 === 0) {
            formattedPrice.push(currencyRule.thousandSeparator);
            percentile = 0;
        }
        formattedPrice.push(basePrice[i]);
        percentile++;
    }
    basePrice = formattedPrice.reverse().join('');

    if (!floatingPrice || currencyRule.decimalCount === -1) {
        return currencyRule.alignment === '1' ?
            basePrice + ' ' + currencyRule.symbol : currencyRule.symbol + ' ' + basePrice;
    }

    if (currencyRule.decimalCount !== -1) {
        floatingPrice = floatingPrice.split('').slice(0, currencyRule.decimalCount).join('');
    }

    if (currencyRule.alignment === '1') {
        return basePrice + currencyRule.decimalSeparator + floatingPrice + ' ' + currencyRule.symbol;
    }

    return currencyRule.symbol + ' ' + basePrice + currencyRule.decimalSeparator + floatingPrice;
}

function setAfterClickText (element, selector) {
    var afterClickText = sQuery('[data-after-click-text]').attr('data-after-click-text') || '';

    sQuery(element).find(sQuery(selector)).text(afterClickText);
}
// Helpers - end
(function (self) {
    var currency = spApi.getCurrency() || '';
    var isOnCartPage = spApi.isOnCartPage();
    var isOnProductPage = spApi.isOnProductPage();
    var currentProduct = (isOnProductPage && spApi.getCurrentProduct()) || {};
    var cartProductStorage = spApi.getCartProductStorage() || [];
    var paidProducts = (isOnCartPage && spApi.getPaidProducts()) || [];
    var spUID = spApi.storageData('spUID');
    var viewedProducts = [];

    self.feedSettings = camp.predictiveFeedSettings;
    self.smartRecommenderMainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';
    self.editableAfterClickText = '.ins-editable-after-click-text';
    self.isRecoFeedTypeSystemRule = self.feedSettings.feedType === 'systemRule';
    self.rightToLeftLangList = [
        'ar_AE',
        'ar_AR',
        'ar_EG',
        'ar_ME',
        'ar_SA',
        'fa_FA',
        'ur_UR'
    ];
    self.products = {};

    self.feed = {
        getRecommendationFeed: function () {
            return spApi.systemRuleRecommendationFeed || self.feedSettings.endpoints;
        },

        getProductFeedEndpoint: function () {
            var recommendationFeed = self.feed.getRecommendationFeed();
            var categoryList = [];

            if (!recommendationFeed) {
                return false;
            }

            var endpoint = (recommendationFeed.serviceUrl + recommendationFeed[self.feedSettings.feedSource])
                .replace('{userId}', spUID)
                .replace('{partnerId}', self.feedSettings.pId)
                .replace('{size}', self.feedSettings.feedSize);

            if (isOnProductPage && typeof currentProduct.id !== 'undefined') {
                if (
                    (!self.isRecoFeedTypeSystemRule &&
                        [
                            'similarViewed',
                            'similarBought',
                            'mostValuableOfCat',
                            'mostValuableOfPartner'
                        ].indexOf(self.feedSettings.feedSource) > -1) ||
                    self.isRecoFeedTypeSystemRule
                ) {
                    endpoint = endpoint.replace('{itemId}', currentProduct.id);
                    categoryList = (currentProduct.cats || []);
                }
            } else if (spApi.isOnCategoryPage() &&
                self.feed.applyFeedTypesCondition(
                    [
                        'userBased',
                        'mostPurchased',
                        'mostViewed',
                        'mostViewedOfCat',
                        'mostBoughtOfCat',
                        'mixedStrategy',
                        'highestDiscounted',
                        'trendingProducts',
                        'newArrivals',
                        'mostValuableOfCat',
                        'mostValuableOfPartner'
                    ],
                    ['mostViewedOfCat', 'mostBoughtOfCat']
                )
            ) {
                categoryList = spApi.getCategories();
            } else if (isOnCartPage &&
                paidProducts.length > 0 &&
                self.feed.applyFeedTypesCondition(
                    [
                        'userBased',
                        'mostViewed',
                        'mostPurchased',
                        'similarViewed',
                        'similarBought',
                        'mixedStrategy',
                        'checkoutRecommendation',
                        'mostValuableOfPartner'
                    ],
                    ['similarViewed', 'similarBought']
                )
            ) {
                endpoint = self.endpoint.generateEndpointItemId(endpoint, paidProducts);

                if (!endpoint) {
                    self.helpers.manageTemplateVisibility('hide');
                    return '';
                }

                var productCategories = JSON.parse(spApi.storageData('prodCats') || '[]');

                sQuery.each(productCategories, function (index, value) {
                    if ((paidProducts[0] || {}).id == value.id) {
                        categoryList = value.cat.split('|');
                    }
                });
            }

            if (self.feedSettings.feedSource === 'mixedStrategy') {
                var mixedStrategies = '';
                var mixedStrategyUrlMappings = {
                    userBased: 'ub',
                    mostViewed: 'mvop',
                    mostPurchased: 'mpop',
                    similarViewed: 'vtv',
                    similarBought: 'btb',
                    mostViewedOfCat: 'mvoc',
                    mostBoughtOfCat: 'mpoc',
                    manualMerchandising: 'pd',
                    newArrivals: 'naop',
                    trendingProducts: 'tpop',
                    highestDiscounted: 'hdop'
                };
                var productIds = [];

                sQuery.each(self.feedSettings.mixedProducts, function (index, item) {
                    mixedStrategies += '"' + mixedStrategyUrlMappings[item.strategyName] + '"';
                    if (index < self.feedSettings.mixedProducts.length - 1) {
                        mixedStrategies += ',';
                    }

                    if (item.strategyName === 'manualMerchandising') {
                        productIds.push(item.value);
                    }
                });

                endpoint = endpoint.replace('{productIds}', productIds.join(','));
                endpoint = endpoint.replace('{mixedStrategies}', mixedStrategies);
            }

            if (self.feedSettings.feedSource === 'manualMerchandising') {
                endpoint = endpoint
                    .replace('{productId}', self.feedSettings.manualProducts.join(','))
                    .replace(/{currency}/g, currency);
            }

            if (self.feedSettings.feedSource === 'locationBased') {
                endpoint = self.endpoint.getLocationBasedEndPoint(endpoint);
            }

            if (self.isRecoFeedTypeSystemRule) {
                endpoint = self.feed.generateFilterQueryString(endpoint);
            }

            if (
                (typeof self.feedSettings.hyperParameter === 'boolean' && self.feedSettings.hyperParameter) ||
                String(self.feedSettings.hyperParameter) === 'true'
            ) {
                endpoint += '&userId=' + spUID + '&hp=1';
            }

            endpoint = self.endpoint.createCategoryInfo(endpoint, categoryList);

            return self.helpers.replaceUnUsedUrlParameters(endpoint);
        },

        getDynamicFilterValue: function (filter) {
            if (filter.attribute.type === 'productAttribute') {
                var attribute = (spApi.productAttributes.filter(function (attribute) {
                    return attribute.attributeName === filter.attribute.displayName;
                })[0] || {});

                try {
                    return [eval(attribute.attributeJs)];
                } catch (e) {
                    spApi.conLog('Syntax Error Detected In Product Attributes : ' + attribute);

                    return [];
                }
            } else if (filter.attribute.type === 'defaultAttribute' && filter.attribute.attributeName === 'category') {
                return (spApi.getCurrentProduct().cats || []);
            }

            return false;
        },

        /**
         * @param {string} attributeName
         * @param {string} filterOperator
         * @param {Array} filterValues
         * @returns {string}
         */
        getDynamicFilterQueryString: function (attributeName, filterOperator, filterValues) {
            var filterString = '';

            filterValues.forEach(function (filterValue) {
                filterString += '&filter=' +
                    '[' + attributeName + ']' +
                    '[' + filterOperator + ']' +
                    '[' + encodeURIComponent(filterValue) + ']';
            });

            return filterString;
        },

        generateFilterQueryString: function (endpoint) {
            var filterUrl = '';
            var additionalQueryString = '';

            if ((self.feedSettings.filters || []).length > 0) {
                sQuery.each(self.feedSettings.filters, function(index, filter) {
                    var currentOperator = filter.operator.operator;
                    var filterOperator = currentOperator === '||' ? '=' : currentOperator;

                    if (filter.type === 'standartFilter') {
                        var filterValue = currentOperator === '||' ? filter.value.replace(/,/g, '||') : filter.value;

                        if (filter.attribute.attributeName === 'day_limit') {
                            additionalQueryString += '&dayLimit' + filterOperator + encodeURIComponent(filterValue);
                        } else if (filter.attribute.attributeType === 'Boolean' && filterOperator === '!=') {
                            filterUrl += '&filter=[' + filter.attribute.attributeName + '][=][false]';
                        } else {
                            filterUrl += '&filter=' +
                                '[' + filter.attribute.attributeName + ']' +
                                '[' + filterOperator + ']' +
                                '[' + encodeURIComponent(filterValue) + ']';
                        }
                    } else {
                        var productAttributeValue = self.feed.getDynamicFilterValue(filter);

                        if (productAttributeValue.length > 0) {
                            filterUrl += self.feed.getDynamicFilterQueryString(
                                filter.attribute.attributeName,
                                filterOperator,
                                productAttributeValue
                            );
                        }

                    }
                });
            }

            if (isOnProductPage) {
                filterUrl += '&filter=[item_id][!=][' + currentProduct.id + ']';
            }

            if (isOnCartPage) {
                sQuery.each(cartProductStorage, function (index, product) {
                    filterUrl += '&filter=[item_id][!=][' + product.id + ']';
                });
            }

            endpoint += filterUrl + additionalQueryString;
            endpoint = endpoint.replace(/{currency}/g, currency);
            endpoint = endpoint.replace('{language}', encodeURIComponent(spApi.getLocale()));

            return endpoint;
        },

        applyFeedTypesCondition: function (systemRulesFeedSources, xmlFeedSources) {
            return (!self.isRecoFeedTypeSystemRule && xmlFeedSources.indexOf(self.feedSettings.feedSource) > -1) ||
                (self.isRecoFeedTypeSystemRule && systemRulesFeedSources.indexOf(self.feedSettings.feedSource) > -1);
        },

        getProductsFromPredictive: function (endpoint, callback) {
            self.helpers.manageTemplateVisibility('hide');

            if (endpoint) {
                sQuery.ajax({
                    type: 'get',
                    url: endpoint,
                    success: function (response) {
                        if (self.helpers.insufficientProductCount(response)) {
                            return false;
                        }

                        self.helpers.manageTemplateVisibility('show');

                        if (self.isRecoFeedTypeSystemRule) {
                            callback(response.data);
                        } else {
                            callback(response);
                        }
                    }
                });
            }
        },

        prepareProducts: function (data) {
            if (window.self !== window.top) {
                self.helpers.manageTemplateVisibility('hide');
            }

            var productHtml = sQuery(self.smartRecommenderMainWrapper)
                .find('.ins-web-smart-recommender-box-item:first')
                .clone()[0].outerHTML;

            sQuery(self.smartRecommenderMainWrapper).find('.ins-web-smart-recommender-box-item').remove();

            var addToCartButtonId = 1508331698331;

            sQuery(data).each(function (index, item) {
                if (index == self.feedSettings.feedSize) {
                    return false;
                }

                sQuery(self.smartRecommenderMainWrapper).find('.ins-web-smart-recommender-body').append(
                    self.feed.dynamicReplacement(productHtml, item, self.helpers.getSalePrice(item), addToCartButtonId)
                );

                addToCartButtonId++;
                viewedProducts.push(item.item_id);
            });
        },

        dynamicReplacement: function (productHtml, item, salePrice, addToCartButtonId) {
            var itemContainer = sQuery(productHtml);

            if (self.isRecoFeedTypeSystemRule) {
                self.feed.manageDynamicAttributes(item, itemContainer);

                itemContainer.find('.ins-product-box').attr('href', camp.id !== 0 ? item.url : 'javascript:void(0);');
                itemContainer.find('.ins-image-box').css('background-image', 'url("' + item.image_url + '")');
                itemContainer.find('.ins-product-name').text(item.name);
                itemContainer.find('.ins-product-price').text(self.helpers.getSalePriceText(salePrice));
                itemContainer.find('.ins-product-discount').text(self.helpers.getDiscountedPrice(item));
                itemContainer.find('.ins-discount-percentage').text('-' + self.helpers.getDiscountPercentage(item));
                itemContainer.find('.ins-product-discount')
                    .css('display', self.helpers.getOriginalPriceVisibility(item, salePrice));
                itemContainer.find('.ins-add-to-cart-wrapper').attr('ins-product-id', item.item_id);
                itemContainer.html(itemContainer.html().replace('1508331698331', addToCartButtonId.toString()));

                self.helpers.checkDiscountPercentage(itemContainer, item);

                return itemContainer[0].outerHTML;
            }

            itemContainer.find('.ins-product-box').attr('href', camp.id !== 0 ? item.item_url : 'javascript:void(0);');
            itemContainer.find('.ins-image-box').css('background-image', 'url("' + item.item_image + '")');
            itemContainer.find('.ins-product-name').text(item.item_name);
            itemContainer.find('.ins-product-price').text(self.helpers.getSalePriceText(salePrice));
            itemContainer.find('.ins-product-discount').text(self.helpers.getDiscountedPrice(item));
            itemContainer.find('.ins-discount-percentage').text('-' + self.helpers.getDiscountPercentage(item));
            itemContainer.find('.ins-product-discount')
                .css('display', self.helpers.getOriginalPriceVisibility(item, salePrice));
            itemContainer.find('.ins-add-to-cart-wrapper').attr('ins-product-id', item.item_id);
            itemContainer.html(itemContainer.html().replace('1508331698331', addToCartButtonId.toString()));

            self.helpers.checkDiscountPercentage(itemContainer, item);

            return itemContainer[0].outerHTML;
        },

        manageDynamicAttributes: function (item, itemContainer) {
            var itemProductAttributes = item.product_attributes || {};

            if (camp.id === 0) {
                return false;
            }

            itemContainer.find('.ins-product-attributes-container .ins-product-attribute-wrapper').each(function () {
                var elementAttrName = sQuery(this).attr('data-element-name').replace('@', '');
                var attrValue = itemProductAttributes[elementAttrName];

                if (!attrValue) {
                    return this.style.setProperty('display', 'none', 'important');
                }

                var dynamicElement = sQuery(this).find('.ins-dynamic-element-tag');

                dynamicElement.html(
                    sQuery(dynamicElement).html().replace(new RegExp('@' + elementAttrName, 'g'), attrValue)
                );
            });
        }
    };

    self.endpoint = {
        createCategoryInfo: function (endpoint, categories) {
            if (categories.length === 0) {
                return endpoint.replace('categoryList=["{categoryList}"]', '');
            }

            return endpoint.replace('{categoryList}', encodeURIComponent(categories.join('", "')));
        },

        generateEndpointItemId: function (endpoint, paidProducts) {
            if (['similarBought', 'checkoutRecommendation'].indexOf(self.feedSettings.feedSource) > -1) {
                var itemIds = (paidProducts || []).map(function (product) {
                    return product.id;
                }).join();

                endpoint = endpoint.replace('{itemId}', itemIds);

                if (self.feedSettings.feedSource === 'checkoutRecommendation') {
                    var filterPrice = self.feedSettings.checkoutRecommendationCartValue - parseFloat(spApi.getTotalCartAmount());
                    if (filterPrice < 0) {
                        return false;
                    }
                    endpoint += '&filter=[price.' + currency + '][>=][' + filterPrice + ']';
                }

            } else {
                endpoint = endpoint.replace('{itemId}', (paidProducts[0] || {}).id);
            }

            return endpoint;
        },

        getLocationBasedEndPoint: function (endpoint) {
            var userLocation = JSON.parse(spApi.storageData('userLocation'));

            if (userLocation.country !== 'undefined') {
                endpoint = endpoint.replace('{country}', encodeURIComponent(userLocation.country));

                if (userLocation.city !== 'undefined') {
                    endpoint = endpoint.replace('{city}', encodeURIComponent(userLocation.city));
                }
            }

            return endpoint;
        }
    };

    self.helpers = {
        manageTemplateVisibility: function (action) {
            sQuery(self.smartRecommenderMainWrapper)[action]();
        },
        getSalePriceText: function (salePrice) {
            return typeof salePrice === 'string' ? salePrice : self.helpers.formatPrice(salePrice);
        },

        formatPrice: function (price) {
            var currencyRule = spApi.currencyFormatRules[currency];

            if (typeof currencyRule === 'undefined') {
                return price + ' ' + currency;
            }

            price = price.toString();
            var floatingPrice = (price.split('.') || [])[1] || '';
            var basePrice = (price.split('.') || [])[0] || '';
            var formattedPrice = [];
            var percentile = 0;

            for (var index = (basePrice.length - 1); index >= 0; index--) {
                if (percentile > 0 && percentile % 3 === 0) {
                    formattedPrice.push(currencyRule.thousandSeparator);
                    percentile = 0;
                }

                formattedPrice.push(basePrice[index]);
                percentile++;
            }

            basePrice = formattedPrice.reverse().join('');

            if((floatingPrice).toString().length === 1) {
              floatingPrice = (floatingPrice).toString() + '0'; 
            }
            
            if (!floatingPrice) {
                return currencyRule.alignment === '1' ?
                    (basePrice + ' ' + currencyRule.symbol) :
                    (currencyRule.symbol + ' ' + basePrice);
            }

            if (currencyRule.alignment === '1') {
                return basePrice + currencyRule.decimalSeparator + floatingPrice + ' ' + currencyRule.symbol;
            }

            return currencyRule.symbol + ' ' + basePrice + currencyRule.decimalSeparator + floatingPrice;
        },
        
        getSalePrice: function (item) {
            var salePrice = '';

            if (self.isRecoFeedTypeSystemRule && item.original_price && currency) {
                salePrice = isNaN(parseInt(item.original_price[currency])) ?
                    item.original_price[currency] :
                    item.price[currency];
            } else if (item.sale_price || item.item_price) {
                salePrice = isNaN(parseInt(item.sale_price)) ? item.item_price : item.sale_price;
            }

            return salePrice;
        },

        getDiscountedPrice: function (item) {
            var priceAttr = self.isRecoFeedTypeSystemRule ? 'original_price' : 'item_price';

            if (!item[priceAttr]) {
                return '';
            }

            var priceType = item[priceAttr];

            if (priceAttr === "original_price") {
                priceType = item[priceAttr][currency];
            }

            return typeof priceType === 'string' ? priceType : self.helpers.formatPrice(priceType);
        },

        getDiscountPercentage: function (item) {
            if (self.isRecoFeedTypeSystemRule) {
                return ((item.discount || {})[currency] || 0).toFixed(0);
            }

            var salePrice = self.helpers.getSalePrice(item) || 0;
            var discountedPrice = parseInt(self.helpers.getDiscountedPrice(item)) || 0;

            if (discountedPrice === 0) {
                return 0;
            }

            return (((discountedPrice - salePrice) / discountedPrice) * 100).toFixed(0);
        },

        replaceUnUsedUrlParameters: function (endpoint) {
            return endpoint.replace(
                /&productId={itemId}|categoryList=["{categoryList}"]&|&categoryList=["{categoryList}"]|&country={country}|&city={city}/gi,
                ''
            );
        },

        insufficientProductCount: function (response) {
            return self.helpers.checkRecommendedProductSize(response) ||
                self.helpers.checkIfProductNumberConsistency(response);
        },

        checkRecommendedProductSize: function (response) {
            return (typeof response === 'undefined' && response.length === 0) ||
                (typeof response.data !== 'undefined' && response.data.length < 1);
        },

        checkIfProductNumberConsistency: function (response) {
            var consistency = self.feedSettings.productConsistency;
            var data = response.data || response || [];

            return String(consistency) === 'true' && data.length < self.feedSettings.feedSize;
        },

        getOriginalPriceVisibility: function (item, salePrice) {
            var notDiscounted = self.isRecoFeedTypeSystemRule ? (item.original_price || {})[currency] === salePrice :
                parseFloat(item.item_price || 0) === parseFloat(salePrice || 0);

            return ('#{{Discount Price}}' === 'none' || notDiscounted) ? 'none' : 'inline-block';
        },

        checkDiscountPercentage: function (itemContainer, item) {
            if (self.helpers.getDiscountPercentage(item) <= 0) {
                return itemContainer.find('.ins-discount-badge').hide();
            }

            return itemContainer.find('.ins-discount-badge').css('display', 'flex');
        }
    };

    self.setEvents = function (recommenderSlider) {
        if (camp.id !== 0) {
            sQuery('.ins-add-to-cart-wrapper')
                .off('click.insRecoAddToCart')
                .on('click.insRecoAddToCart', function () {
                    var productId = sQuery(this).attr('ins-product-id');

                    spApi.spAddToCart().addToBasket(productId, undefined, { product : self.products[productId] });
                    setAfterClickText(this, self.editableAfterClickText);
                });
        } else {
            setTimeout(function () {
                window.ActionBuilder && ActionBuilder.eventManager.triggerManualEvent('notification.refreshElementList');
            }, 200);
        }

        sQuery(window)
            .off('resize.' + camp.id)
            .on('resize.' + camp.id, spApi.debounce(recommenderSlider.setDimensions.bind(recommenderSlider), 100)); 
 sQuery(document).trigger('recommendationViewEventCollection' + camp.id, JSON.stringify(viewedProducts));

        sQuery(document).trigger('recommendationViewEventCollection' + camp.id, JSON.stringify(viewedProducts));
    };

    self.sliderInit = function (callback) {
        var smartRecommenderSlider = {};
        var mainWrapper = sQuery(self.smartRecommenderMainWrapper);

        smartRecommenderSlider.elements = {
            mainWrapper: mainWrapper,
            wrapper: mainWrapper.find('.ins-web-smart-recommender-body-wrapper'),
            ul: mainWrapper.find('.ins-web-smart-recommender-body'),
            arrowWrapper: mainWrapper.find('.ins-slider-arrow-wrapper'),
            next: mainWrapper.find('.ins-slider-next'),
            prev: mainWrapper.find('.ins-slider-prev'),
            contentWrapper: mainWrapper.closest('.ins-content-wrapper'),
            productImageBox: mainWrapper.find('.ins-product-box .ins-image-box')
        };

        smartRecommenderSlider.settings = {
            betweenItemMargin: Number('#{{Product Margin}}') * 2,
            eachItemWidth: Number('#{{Product Area.Width}}') || 180,
            itemCount: sQuery(smartRecommenderSlider.elements.mainWrapper).find('.ins-web-smart-recommender-box-item').length,
            windowItemCount: Number('#{{Display Product Number}}'),
            numberOfRows: Number('#{{Number of Rows}}'),
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true'
        };

        smartRecommenderSlider.isMultipleRow = function () {
            return smartRecommenderSlider.settings.numberOfRows > 1;
        };

        smartRecommenderSlider.setDimensions = function () {
            var settings = smartRecommenderSlider.settings;
            var elements = smartRecommenderSlider.elements;
            var recommenderWrapperWidth = Number('#{{Size.Width}}') || elements.contentWrapper.width();
            var windowItemCount = settings.isResponsiveMode ?
                settings.windowItemCount :
                (recommenderWrapperWidth / (settings.eachItemWidth + settings.betweenItemMargin));
            var eachItemWidth = (recommenderWrapperWidth / windowItemCount) - settings.betweenItemMargin;

            smartRecommenderSlider.setSetting('windowItemCount', windowItemCount);
            smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

            elements.wrapper.width(recommenderWrapperWidth);
            elements.productImageBox.height('#{{Image Area.Height}}' || '200px');
            // Shows up images in here to prevent multiple image request on network
            elements.productImageBox.css('display', 'flex');
            elements.ul.find('.ins-web-smart-recommender-box-item').width(eachItemWidth);
            elements.ul.find('.ins-add-to-cart-wrapper').height('#{{Add to Cart Size.Height}}' || '30px');
            elements.ul.width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount);

            if ('#{{Add To Cart Button Image Checkbox}}' === 'true') {
                elements.ul.find('.ins-add-to-cart-wrapper').addClass('ins-add-to-cart-button-with-image');
                elements.ul.find('.ins-add-to-cart-wrapper')
                    .find('.ins-product-add-to-cart')
                    .parent()
                    .remove();
            }

            if (smartRecommenderSlider.isMultipleRow()) {
                elements.ul.width('100%').addClass('multiple-row');
                sQuery(smartRecommenderSlider.elements.arrowWrapper).remove();
                var maxVisibleProductCount = Math.floor(settings.windowItemCount) *
                    smartRecommenderSlider.settings.numberOfRows;

                elements.ul.find('.ins-web-smart-recommender-box-item').each(function (index, element) {
                    if (index >= maxVisibleProductCount) {
                        sQuery(element).attr('style', 'display: none !important');
                    }
                });
            }

            return smartRecommenderSlider;
        };

        smartRecommenderSlider.setSetting = function (key, value) {
            smartRecommenderSlider.settings[key] = value;
        };

        smartRecommenderSlider.construct = function () {
            smartRecommenderSlider.elements.wrapper.toggleClass(
                'ins-responsive-mode-active',
                smartRecommenderSlider.settings.isResponsiveMode
            );

            smartRecommenderSlider.elements.ul.attr('data-current', 0);
            smartRecommenderSlider.setArrowIcons();
            smartRecommenderSlider.setDimensions();
            smartRecommenderSlider.bindEvents();
            smartRecommenderSlider.checkRtlStatus();

            return smartRecommenderSlider;
        };

        smartRecommenderSlider.checkRtlStatus = function () {
            if (self.rightToLeftLangList.indexOf(spApi.getLang()) > -1) {
                smartRecommenderSlider.slideTo(
                    smartRecommenderSlider.settings.itemCount - smartRecommenderSlider.settings.windowItemCount
                );
            }
        };

        smartRecommenderSlider.setArrowIcons = function () {
            if (smartRecommenderSlider.isMultipleRow()) {
                return;
            }

            var arrowWrapper = smartRecommenderSlider.elements.arrowWrapper;
            var arrowWrapperClass = 'ins-arrow-with-border';
            arrowWrapper.removeClass('ins-arrow-with-background ins-arrow-with-border');

            if ('#{{Arrow Image Checkbox}}' === 'true') {
                arrowWrapperClass = 'ins-arrow-with-background';
            }

            arrowWrapper.addClass(arrowWrapperClass);
        };

        smartRecommenderSlider.checkArrowButtons = function () {
            var settings = smartRecommenderSlider.settings;
            var elements = smartRecommenderSlider.elements;
            var currentItem = elements.ul.attr('data-current');

            if (currentItem < settings.itemCount - settings.windowItemCount) {
                elements.next.show();
            } else if (!settings.isLoopActive) {
                elements.next.hide();
            }

            if (currentItem > 0) {
                elements.prev.show();
            } else if (!settings.isLoopActive) {
                elements.prev.hide();
            }
        };

        smartRecommenderSlider.bindEvents = function () {
            var settings = smartRecommenderSlider.settings;
            var elements = smartRecommenderSlider.elements;
            smartRecommenderSlider.checkArrowButtons();

            elements.prev.unbind();
            elements.next.unbind();

            elements.prev.click(function () {
                var currentItem = parseInt(elements.ul.attr('data-current'));
                var newCurrentItem = currentItem - settings.slidingItemCount;

                if (newCurrentItem + settings.slidingItemCount === 0) {
                    if (!settings.isLoopActive) {
                        return;
                    }

                    newCurrentItem = settings.itemCount - Math.floor(settings.windowItemCount);
                } else if (newCurrentItem < 0) {
                    newCurrentItem = 0;
                }

                smartRecommenderSlider.slideTo(newCurrentItem);
            }.bind(this));

            elements.next.click(function () {
                var currentItem = parseInt(elements.ul.attr('data-current'));
                var newCurrentItem = currentItem + settings.slidingItemCount;
                var windowItemCount = Math.floor(settings.windowItemCount);
                var itemCount = Math.floor(settings.itemCount);
                var emptyAreaCount = Math.abs(windowItemCount - settings.slidingItemCount);

                if (newCurrentItem + emptyAreaCount >= itemCount) {
                    if (!settings.isLoopActive) {
                        return;
                    }

                    newCurrentItem = 0;
                } else if (itemCount - newCurrentItem < windowItemCount) {
                    newCurrentItem = itemCount - windowItemCount;
                }

                smartRecommenderSlider.slideTo(newCurrentItem);
            }.bind(this));
        };

        smartRecommenderSlider.slideTo = function (newCurrentItem) {
            var settings = smartRecommenderSlider.settings;
            var elements = smartRecommenderSlider.elements;
            var newPosition = newCurrentItem * (settings.eachItemWidth + settings.betweenItemMargin);

            elements.ul.attr('data-current', newCurrentItem);
            elements.ul.css('transform', 'translateX(-' + newPosition + 'px)');

            smartRecommenderSlider.checkArrowButtons();
        };

        smartRecommenderSlider.construct();

        if (callback instanceof Function) {
            callback(smartRecommenderSlider);
        }

        return smartRecommenderSlider;
    };

    self.init = function () {
        var endpoint = self.feed.getProductFeedEndpoint();

        if (!endpoint || !currency) {
            sQuery('.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper').hide();

            return false;
        }

        sQuery(self.smartRecommenderMainWrapper)
            .find('.ins-web-smart-recommender-body')
            .css('transform', 'unset');

        self.feed.getProductsFromPredictive(endpoint, function (data) {
            self.products = data.reduce(function (acc, nextProduct) {
                acc[nextProduct.item_id] = nextProduct;

                return acc;
            }, {});
            self.feed.prepareProducts(data);

            if(camp.id !== 0 ){
                spApi.setRecommendationEngine(data, camp.id); /* OPT-12451 START-END */
            }
            
            sQuery('.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper').show();

            self.setEvents(self.sliderInit());
             /* OPT-16645 - START */
            sQuery('.main-category-part li').off('click.ins' + camp.id).on('click.ins' + camp.id, function() {
            	sQuery('.ins-web-smart-recommender-body-wrapper.ProductSales').removeClass('hide');
            });
            /* OPT-16645 - END */
        });
    };

    self.init();

    sQuery(document).on('framelessInited' + camp.id, self.init);
})({});

















































































