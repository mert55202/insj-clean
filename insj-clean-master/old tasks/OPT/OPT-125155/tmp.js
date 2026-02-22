// Helpers - start
function formatPrice(price, currency) {
    currency = currency || spApi.getCurrency();
    var currencyRule = camp.currencyFormatRules[currency];

    if (!currencyRule) {
        return price + ' ' + currency;
    }

    price = price.toString();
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

    if (typeof currencyRule.decimalCount === 'string') {
        currencyRule.decimalCount = parseInt(currencyRule.decimalCount);
    }

    if (!floatingPrice) {
        return currencyRule.alignment === '1' ?
            basePrice + ' ' + currencyRule.symbol :
            currencyRule.symbol + ' ' + basePrice;
    }

    if (currencyRule.decimalCount !== -1) {
        while (floatingPrice.length < currencyRule.decimalCount) {
            floatingPrice += '0';
        }
    } else {
        floatingPrice = Number(basePrice + '.' + floatingPrice).toFixed(2).toString().split('.')[1] || '';
    }

    if (currencyRule.alignment === '1') {
        return basePrice + currencyRule.decimalSeparator + floatingPrice + ' ' + currencyRule.symbol;
    }

    return currencyRule.symbol + ' ' + basePrice + currencyRule.decimalSeparator + floatingPrice;
}

function setAfterClickText(element, selector) {
    var afterClickText = sQuery('[data-after-click-text]').attr('data-after-click-text') || '';

    sQuery(element).find(sQuery(selector)).text(afterClickText);
}

function priceHelper() {
    var currency = spApi.getCurrency() || '';

    return {
        /**
         * @param {number} discount
         * @returns {string}
         */
        getDiscountPercentage: function (discount) {
            return ((discount || {})[currency] || 0).toFixed(0);
        },

        /**
         * @param {object} item
         * @returns {number|string}
         */
        getSalePrice: function (item) {
            if (item.original_price && currency) {
                return isNaN(parseInt(item.original_price[currency])) ?
                    item.original_price[currency] :
                    item.price[currency];
            }

            return '';
        },

        /**
         * @param {object} item
         * @returns {number|string}
         */
        getDiscountedPrice: function (item) {
            if (!item.original_price) {
                return '';
            }

            var priceType = item.original_price[currency];

            return typeof priceType === 'string' ? priceType : formatPrice(priceType);
        },

        /**
         * @param {object} item
         * @returns {number}
         */
        getDiscountAmount: function (item) {
            var originalPrice = item.original_price[currency] || 0;
            var discountedPrice = item.price[currency] || 0;
            var discountAmount = originalPrice - discountedPrice;

            return discountAmount > 0 ? formatPrice(discountAmount) : 0;
        },

        /**
         * @param {object} itemContainer
         * @param {object} item
         */
        addDiscountBadgeElements: function (itemContainer, item) {
            if ('#{{Discount Type}}' !== 'percentage') {
                itemContainer.find('.ins-discount-percentage').text(this.getDiscountAmount(item));
                itemContainer.find('.ins-percentage-icon').hide();
            } else {
                itemContainer.find('.ins-discount-percentage').text(this.getDiscountPercentage(item.discount));
                itemContainer.find('.ins-percentage-icon').show();
            }

            if (this.getDiscountPercentage(item.discount) <= 0) {
                itemContainer.find('.ins-discount-badge').hide();
            } else {
                itemContainer.find('.ins-discount-badge').css('display', 'flex');
            }
        },

        /**
         * @param {number} originalPrice
         * @param {string|number} salePrice
         * @returns {string}
         */
        getOriginalPriceVisibility: function (originalPrice, salePrice) {
            var notDiscounted = (originalPrice || {})[currency] === salePrice;

            return ('#{{Discount Price}}' === 'none' || notDiscounted) ? 'none' : 'inline-block';
        },

        /**
         * @param {string|number} salePrice
         * @returns {string}
         */
        getSalePriceText: function (salePrice) {
            return typeof salePrice === 'string' ? salePrice : formatPrice(salePrice);
        }
    };
}

function predictiveFeedHelper(config) {
    var predictiveFeedSettings = camp.predictiveFeedSettings;
    var PriceHelper = new priceHelper();
    var currency = spApi.getCurrency() || '';
    var viewedProducts = [];
    var products = {};

    return {
        /**
         * @param {function} callback
         * @returns {boolean}
         */
        templateInit: function (callback) {
            var endpoint = recommendationEndPointGenerator(predictiveFeedSettings).getProductFeedEndpoint();

            if (!endpoint || !currency) {
                this.manageTemplateVisibility('hide');

                return false;
            }

            sQuery(config.smartRecommenderMainWrapper)
                .find(config.recommendationBody)
                .css('transform', 'unset');

            this.generateTemplate(endpoint, callback);

            return true;
        },

        /**
         * @param {string} endpoint
         * @param {function} callback
         */
        generateTemplate: function (endpoint, callback) {
            this.getProductsFromPredictive(endpoint, function (data) {
                products = data.reduce(function (accumulator, nextProduct) {
                    accumulator[nextProduct.item_id] = nextProduct;

                    return accumulator;
                }, {});

                data = data.length > predictiveFeedSettings.feedSize ?
                    data.slice(0, predictiveFeedSettings.feedSize) : data;

                this.prepareProducts(data);

                this.manageTemplateVisibility('show');

                callback();
            }.bind(this));
        },

        /**
         * @param {string} endpoint
         * @param {function} callback
         */
        getProductsFromPredictive: function (endpoint, callback) {
            this.manageTemplateVisibility('hide');

            sQuery.ajax({
                type: 'GET',
                url: endpoint,
                success: function (response) {
                    if (this.insufficientProductCount(response)) {
                        return false;
                    }

                    this.manageTemplateVisibility('show');

                    callback(response.data);
                }.bind(this)
            });
        },

        /**
         * @param {string} action
         */
        manageTemplateVisibility: function (action) {
            sQuery(config.smartRecommenderMainWrapper)[action]();

            /* OPT-33535 Start */
            if (action === 'show') {
                Insider.dom('.ins-preview-wrapper-' + camp.id).css({
                    width: '86%',
                    margin: '0px auto'
                });

                typeof selectAddedWishList === 'function' && selectAddedWishList();
            }
            /* OPT-33535 End */
        },

        /**
         * @param {object} response
         * @returns {boolean}
         */
        insufficientProductCount: function (response) {
            return this.checkRecommendedProductSize(response) ||
                this.checkProductNumberConsistency(response);
        },

        /**
         * @param {object} response
         * @param {Array<Object>} response.data
         * @returns {boolean}
         */
        checkRecommendedProductSize: function (response) {
            return (typeof response === 'undefined' && response.length === 0) ||
                (typeof response.data !== 'undefined' && response.data.length < 1);
        },

        /**
         * @param {object} response
         * @param {Array<Object>} response.data
         * @returns {boolean}
         */
        checkProductNumberConsistency: function (response) {
            var consistency = predictiveFeedSettings.productConsistency;
            var data = response.data || response || [];

            return String(consistency) === 'true' && data.length < predictiveFeedSettings.feedSize;
        },

        /**
         * @param {Array<Object>} data
         */
        prepareProducts: function (data) {
            if (window.self !== window.top) {
                this.manageTemplateVisibility('hide');
            }

            var productHtml = sQuery(config.smartRecommenderMainWrapper)
                .find(config.productWrapper + ':first').clone()[0].outerHTML;
            var addToCartButtonId = 1508331698331;

            sQuery(config.smartRecommenderMainWrapper).find(config.productWrapper).remove();

            sQuery(data).each(function (index, item) {
                sQuery(config.smartRecommenderMainWrapper)
                    .find(config.recommendationBody)
                    .append(this.dynamicReplacement(productHtml, item, addToCartButtonId));

                addToCartButtonId++;
                viewedProducts.push(item.item_id);
            }.bind(this));
        },

        /**
         * @param {string} productHtml
         * @param {object} item
         * @param {string} item.url
         * @param {string} item.image_url
         * @param {string} item.name
         * @param {number} item.original_price
         * @param {string} item.item_id
         * @param {number} addToCartButtonId
         * @returns {string}
         */
        dynamicReplacement: function (productHtml, item, addToCartButtonId) {
            var itemContainer = sQuery(productHtml);
            var salePrice = PriceHelper.getSalePrice(item);

            this.manageDynamicAttributes(item, itemContainer);
            PriceHelper.addDiscountBadgeElements(itemContainer, item);

            itemContainer.find('.ins-product-box').attr('href', camp.id !== 0 ? item.url : 'javascript:void(0);');
            itemContainer.find('.ins-image-box').css('background-image', 'url("' + item.image_url + '")');
            itemContainer.find('.ins-product-name').text(item.name);
            itemContainer.find('.ins-product-price').text(PriceHelper.getSalePriceText(salePrice));
            itemContainer.find('.ins-product-discount').text(PriceHelper.getDiscountedPrice(item));
            itemContainer.find('.ins-product-discount')
                .css('display', PriceHelper.getOriginalPriceVisibility(item.original_price, salePrice));
            itemContainer.find('.ins-add-to-cart-wrapper').attr('ins-product-id', item.item_id);
            itemContainer.html(itemContainer.html().replace('1508331698331', addToCartButtonId));

            /* OPT-33535 Start */
            itemContainer.find('.ins-add-to-cart-button').attr({
                'data-code': item.item_id,
                'data-qty': 1,
                'data-user-not-logged': !spApi.isUserLoggedIn()
            });

            var starRating = Math.round(((item || {}).product_attributes || {}).product_stars);

            if (starRating) {
                for (var star = 0; star < starRating; star++) {
                    itemContainer.find('.icon-star01:eq(' + star + ')').css('color', '#FCBC3D');
                }
            } else {
                itemContainer.find('.icon-star01').css('color', '');
            }

            itemContainer.find('.ins-stars span').text('(' + ((item || {}).product_attributes || {})
                .product_number_of_review + ')' || '');

            if (((item || {}).product_attributes || {}).product_promotion) {
                itemContainer.find('.ins-promotion-tag').text(item.product_attributes.product_promotion);
            } else {
                itemContainer.find('.ins-promotion-tag').css('opacity', 0);
            }

            if (((item || {}).product_attributes || {}).product_onlywatsons_img_url) {
                itemContainer.find('.ins-exclusive-sale')
                    .attr('src', item.product_attributes.product_onlywatsons_img_url).css('display', 'inline');
            } else {
                itemContainer.find('.ins-exclusive-sale').css('display', 'none');
            }

            itemContainer.find('.like a').attr('data-code', item.item_id);
            /* OPT-33535 End */

            return itemContainer[0].outerHTML;
        },

        /**
         * @param {object} item
         * @param {object} item.product_attributes
         * @param {object} itemContainer
         * @returns {boolean}
         */
        manageDynamicAttributes: function (item, itemContainer) {
            if (camp.id === 0) {
                return false;
            }

            var itemProductAttributes = item.product_attributes || {};

            itemContainer.find(config.productAttributeWrapper).each(function () {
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

            return true;
        },

        /**
         * @param {object} recommenderSlider
         * @param {function} recommenderSlider.setDimensions
         */
        setEvents: function (recommenderSlider) {
            if (camp.id !== 0) {
                /*sQuery(config.smartRecommenderMainWrapper + ' .ins-add-to-cart-wrapper')
                    .off('click.add-to-cart-text')
                    .on('click.add-to-cart-text', function () {
                        var productId = sQuery(this).attr('ins-product-id');

                        spApi.spAddToCart().addToBasket(productId, undefined, { product : products[productId] });
                        setAfterClickText(this, templateConfig.editableAfterClickText);
                    });*/
            } else {
                setTimeout(function () {
                    window.ActionBuilder && ActionBuilder.eventManager.triggerManualEvent('notification.refreshElementList');
                }, 200);
            }

            sQuery(window)
                .off('resize.' + camp.id)
                .on('resize.' + camp.id, spApi.debounce(recommenderSlider.setDimensions.bind(recommenderSlider), 100));

            sQuery(document).trigger('recommendationViewEventCollection' + camp.id, JSON.stringify(viewedProducts));
        }
    };
}

function recommendationEndPointGenerator(feedSettings) {
    var isOnProductPage = spApi.isOnProductPage();
    var spUID = spApi.storageData('spUID');
    var isOnCartPage = spApi.isOnCartPage();
    var paidProducts = (isOnCartPage && spApi.getPaidProducts()) || [];
    var cartProductStorage = spApi.getCartProductStorage() || [];
    var currency = spApi.getCurrency() || '';
    var isNewApi = typeof Insider !== 'undefined';
    var currentProduct = (isOnProductPage && spApi.getCurrentProduct()) || {};
    var categoryPageAlgorithms = [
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
        'mostValuableOfPartner',
        'substituteProducts',
        'complementaryProducts'
    ];
    var cartPageAlgorithms = [
        'userBased',
        'mostViewed',
        'mostPurchased',
        'similarViewed',
        'similarBought',
        'mixedStrategy',
        'checkoutRecommendation',
        'mostValuableOfPartner',
        'substituteProducts',
        'complementaryProducts'
    ];

    return {
        /**
         * @returns {string|boolean}
         */
        getProductFeedEndpoint: function () {
            var recommendationFeed = spApi.systemRuleRecommendationFeed || feedSettings.endpoints;
            var categoryList = [];

            if (!recommendationFeed) {
                return false;
            }

            var endpoint = (recommendationFeed.serviceUrl + recommendationFeed[feedSettings.feedSource])
                .replace('{userId}', spUID)
                .replace('{partnerId}', feedSettings.pId)
                .replace('{size}', feedSettings.feedSize)
                .replace('{partnerName}', partnerName);

            var settings = this.generatePageTypeSettings(endpoint, categoryList);
            categoryList = settings.categoryList;
            endpoint = settings.endpoint;

            if (endpoint === '') {
                predictiveFeedHelper().manageTemplateVisibility('hide');

                return false;
            }

            endpoint = this.generateEndPointAccordingToFeedSource(endpoint);
            endpoint = this.generateFilterQueryString(endpoint);
            endpoint = this.generateEndPointByFeatures(endpoint);
            endpoint = this.createCategoryInfo(endpoint, categoryList);

            return this.replaceUnusedUrlParameters(endpoint);
        },

        generateEndPointByFeatures: function (endpoint) {
            if (this.isSettingTruthy('hyperParameter')) {
                endpoint += '&userId=' + spUID + '&hp=1';
            }

            if (this.isSettingTruthy('shuffleResults')) {
                endpoint += '&shuffle=true';
            }

            return endpoint;
        },

        /**
         * @param {string} setting
         * @returns {boolean}
         */
        isSettingTruthy: function (setting) {
            return (typeof feedSettings[setting] === 'boolean' && feedSettings[setting]) ||
                String(feedSettings[setting]) === 'true';
        },

        /**
         * @param {string} endpoint
         * @param {array} categoryList
         * @returns {object}
         */
        generatePageTypeSettings: function (endpoint, categoryList) {
            if (isOnProductPage && typeof currentProduct.id !== 'undefined') {
                endpoint = endpoint.replace('{itemId}', currentProduct.id);
                endpoint = endpoint.replace('{price}', currentProduct.price || 0);
                categoryList = (currentProduct.cats || []);
            } else if (spApi.isOnCategoryPage() && this.isAlgorithmSupported(categoryPageAlgorithms)) {
                categoryList = spApi.getCategories();
            } else if (isOnCartPage && this.isAlgorithmSupported(cartPageAlgorithms)) {
                endpoint = this.generateCartPageEndPoint(endpoint);

                var productCategories = JSON.parse(spApi.storageData('prodCats') || '[]');

                sQuery.each(productCategories, function (index, value) {
                    if ((paidProducts[0] || {}).id == value.id) {
                        categoryList = value.cat.split('|');
                    }
                });
            }

            if (this.shouldCategoryListBeEmpty()) {
                categoryList = [];
            }

            return {
                endpoint: endpoint,
                categoryList: categoryList
            };
        },

        /**
         * @param {string} endpoint
         * @returns {string}
         */
        generateEndPointAccordingToFeedSource: function (endpoint) {
            if (feedSettings.feedSource === 'mixedStrategy') {
                endpoint = this.generateMixedStrategyEndPoint(endpoint);
            } else if (feedSettings.feedSource === 'manualMerchandising') {
                endpoint = endpoint
                    .replace('{productId}', feedSettings.manualProducts.join(','))
                    .replace(/{currency}/g, currency);
            } else if (feedSettings.feedSource === 'locationBased') {
                endpoint = endpoint.getLocationBasedEndPoint(endpoint);
            }

            return endpoint;
        },

        /**
         * @param {array} pageSupportedAlgorithms
         * @returns {boolean}
         */
        isAlgorithmSupported: function (pageSupportedAlgorithms) {
            return pageSupportedAlgorithms.indexOf(feedSettings.feedSource) > -1;
        },

        /**
         * @param {string} endpoint
         * @returns {string}
         */
        generateCartPageEndPoint: function (endpoint) {
            var defaultValue = 0;
            var multipleItemIdAlgorithms = ['similarBought', 'checkoutRecommendation'];
            paidProducts = (paidProducts || []);

            if (multipleItemIdAlgorithms.indexOf(feedSettings.feedSource) > -1) {
                var itemIds = paidProducts.map(function (product) {
                    return product.id;
                }).join() || defaultValue;

                endpoint = endpoint.replace('{itemId}', itemIds);
                endpoint = endpoint.replace('{price}', (paidProducts[0] || {}).price || defaultValue);

                if (feedSettings.feedSource === 'checkoutRecommendation') {
                    var filterPrice = feedSettings.checkoutRecommendationCartValue - spApi.getTotalCartAmount();

                    if (filterPrice < 0) {
                        return '';
                    }

                    endpoint += '&filter=[price.' + currency + '][>=][' + filterPrice + ']';
                }
            } else {
                var firstPaidProduct = paidProducts[0] || {};

                endpoint = endpoint.replace('{itemId}', firstPaidProduct.id || defaultValue);
                endpoint = endpoint.replace('{price}', firstPaidProduct.price || defaultValue);
            }

            return endpoint;
        },

        /**
         * @param {string} endpoint
         * @returns {string}
         */
        generateMixedStrategyEndPoint: function (endpoint) {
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
                highestDiscounted: 'hdop',
                mostValuableOfPartner: 'mvpop',
                mostValuableOfCat: 'mvpoc'
            };
            var productIds = [];

            sQuery.each(feedSettings.mixedProducts, function (index, item) {
                mixedStrategies += '"' + mixedStrategyUrlMappings[item.strategyName] + '"';
                if (index < feedSettings.mixedProducts.length - 1) {
                    mixedStrategies += ',';
                }

                if (item.strategyName === 'manualMerchandising') {
                    productIds.push(item.value);
                }
            });

            endpoint = endpoint.replace('{productIds}', productIds.join(','));
            endpoint = endpoint.replace('{mixedStrategies}', mixedStrategies);

            return endpoint;
        },

        /**
         * @param {string} endpoint
         * @returns {string}
         */
        generateFilterQueryString: function (endpoint) {
            var filterUrl = '';
            var additionalQueryString = '';

            if ((feedSettings.filters || []).length > 0) {
                sQuery.each(feedSettings.filters, function (index, filter) {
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
                        var productAttributeValue = this.getDynamicFilterValue(filter);

                        if (productAttributeValue.length > 0) {
                            filterUrl += this.getDynamicFilterQueryString(
                                filter.attribute.attributeName,
                                filterOperator,
                                productAttributeValue
                            );
                        }
                    }
                }.bind(this));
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
            endpoint = endpoint.replace('{language}', spApi.getLocale());

            return endpoint;
        },

        /**
         * @param {object} filter
         * @param {object} filter.attribute
         * @returns {array}
         */
        getDynamicFilterValue: function (filter) {
            if (filter.attribute.type === 'productAttribute') {
                if (isNewApi) {
                    return [Insider.getCustomProductAttributes()[filter.attribute.displayName] || []];
                }

                // @TODO this part will be deleted when all partner passed to pandora
                var currentAttribute = (spApi.productAttributes.filter(function (attribute) {
                    return attribute.attributeName === filter.attribute.displayName;
                })[0] || {});

                try {
                    return [eval(currentAttribute.attributeJs)];
                } catch (e) {
                    spApi.conLog('Syntax Error Detected In Product Attributes : ' + currentAttribute);

                    return [];
                }
            } else if (filter.attribute.type === 'defaultAttribute' && filter.attribute.attributeName === 'category') {
                return (currentProduct.cats || []);
            }

            return [];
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

        /**
         * @returns {boolean}
         */
        shouldCategoryListBeEmpty: function () {
            var doesntNeedCategoryListAlgorithms = ['highestDiscounted', 'newArrivals', 'trendingProducts'];
            var isCategoryListUnnecessary = doesntNeedCategoryListAlgorithms.indexOf(feedSettings.feedSource) > -1;

            return isCategoryListUnnecessary && (isOnProductPage || isOnCartPage);
        },

        /**
         * @param {string} endpoint
         * @param {array} categories
         * @returns {string}
         */
        createCategoryInfo: function (endpoint, categories) {
            var needCategoryListAlgorithms = ['complementaryProducts', 'substituteProducts'];

            if (categories.length === 0) {
                if (needCategoryListAlgorithms.indexOf(feedSettings.feedSource) > -1) {
                    return endpoint.replace('categoryList=["{categoryList}"]', 'categoryList=[]');
                }

                return endpoint.replace('categoryList=["{categoryList}"]', '');
            }

            return endpoint.replace('{categoryList}', encodeURIComponent(categories.join('", "')));
        },

        /**
         * @param {string} endpoint
         * @returns {string}
         */
        replaceUnusedUrlParameters: function (endpoint) {
            return endpoint.replace(
                /&productId={itemId}|categoryList=["{categoryList}"]&|&categoryList=["{categoryList}"]|&country={country}|&city={city}/gi,
                ''
            );
        }
    };
}

function smartRecommenderSliderHelper(config) {
    var sliderConfig = config.sliderConfig;

    /**
     * @returns {object}
     */
    sliderConfig.setDimensions = function () {
        var settings = sliderConfig.settings;
        var elements = sliderConfig.elements;
        var recommenderWrapperWidth = Number('#{{Size.Width}}') || elements.contentWrapper.width();
        var windowItemCount = settings.isResponsiveMode ?
            settings.windowItemCount :
            (recommenderWrapperWidth / (settings.eachItemWidth + settings.betweenItemMargin));
        var eachItemWidth = (recommenderWrapperWidth / windowItemCount) - settings.betweenItemMargin;
        var currentItemIndex = elements.ul.attr('data-current') || 0;

        sliderConfig.setSetting('windowItemCount', windowItemCount);
        sliderConfig.setSetting('eachItemWidth', eachItemWidth);

        elements.wrapper.width(recommenderWrapperWidth);
        elements.productImageBox.height('#{{Image Area.Height}}' || '200px');
        // Shows up images in here to prevent multiple image request on network
        elements.productImageBox.css('display', 'flex');
        elements.ul.find(config.productWrapper).width(eachItemWidth);
        elements.ul.find('.ins-add-to-cart-wrapper').height('#{{Add to Cart Size.Height}}' || '30px');
        elements.ul.width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount);
        elements.ul.attr('data-current', currentItemIndex);

        if ('#{{Add To Cart Button Image Checkbox}}' === 'true') {
            elements.ul.find('.ins-add-to-cart-wrapper').addClass('ins-add-to-cart-button-with-image');
            elements.ul.find('.ins-add-to-cart-wrapper').find('.ins-product-add-to-cart').parent().remove();
        }

        sliderConfig.slideTo(currentItemIndex);

        return sliderConfig;
    };

    /**
     * @param {string} key
     * @param {*} value
     */
    sliderConfig.setSetting = function (key, value) {
        sliderConfig.settings[key] = value;
    };

    sliderConfig.checkRtlStatus = function () {
        if (commonHelper().partnerSiteIsRTL()) {
            sliderConfig.slideTo(sliderConfig.settings.itemCount - sliderConfig.settings.windowItemCount);
        }
    };

    sliderConfig.setArrowIcons = function () {
        if (sliderConfig.isMultipleRow()) {
            return;
        }

        var arrowWrapper = sliderConfig.elements.arrowWrapper;
        var arrowWrapperClass = 'ins-arrow-with-border';

        arrowWrapper.removeClass('ins-arrow-with-background ins-arrow-with-border');

        if ('#{{Arrow Image Checkbox}}' === 'true') {
            arrowWrapperClass = 'ins-arrow-with-background';
        }

        arrowWrapper.addClass(arrowWrapperClass);
    };

    sliderConfig.checkArrowButtons = function () {
        var settings = sliderConfig.settings;
        var elements = sliderConfig.elements;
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

    sliderConfig.bindMobileEvents = function () {
        var elements = sliderConfig.elements;

        sliderConfig.checkArrowButtons();

        elements.prev.unbind();
        elements.next.unbind();

        elements.prev.click(sliderConfig.slideToLeft.bind(this));
        elements.next.click(sliderConfig.slideToRight.bind(this));

        var element = sQuery(config.smartRecommenderMainWrapper + ' ' + config.recommendationBody);
        var events = sliderConfig.touchEvents;

        element.unbind('touchstart').on('touchstart', events.touchstart);
        element.unbind('touchmove').on('touchmove', events.touchmove);
    };

    sliderConfig.bindWebEvents = function () {
        var settings = sliderConfig.settings;
        var elements = sliderConfig.elements;
        sliderConfig.checkArrowButtons();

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

            sliderConfig.slideTo(newCurrentItem);
        });

        elements.next.click(function () {
            var current = parseInt(elements.ul.attr('data-current'));
            var next = current + settings.slidingItemCount;
            var windowItemCount = Math.floor(settings.windowItemCount);
            var itemCount = Math.floor(settings.itemCount);
            var emptyAreaCount = Math.abs(windowItemCount - settings.slidingItemCount);

            if (next + emptyAreaCount >= itemCount) {
                if (!settings.isLoopActive) {
                    return;
                }

                next = 0;
            } else if (itemCount - next < windowItemCount) {
                next = itemCount - windowItemCount;
            }

            sliderConfig.slideTo(next);
        });
    };

    sliderConfig.touchEvents = {
        touchstart: function (event) {
            var touch = event.originalEvent.touches[0];

            xDown = touch.clientX;
            yDown = touch.clientY;
        },
        touchmove: function (event) {
            if (!xDown || !yDown) {
                return;
            }

            var touch = event.originalEvent.touches[0];
            var xUp = touch.clientX;
            var yUp = touch.clientY;
            var xDiff = xDown - xUp;
            var yDiff = yDown - yUp;

            if (Math.abs(xDiff) > Math.abs(yDiff) && Math.abs(yDiff) < 10) {
                event.preventDefault();

                if (xDiff > 0) {
                    sliderConfig.slideToRight();
                } else {
                    sliderConfig.slideToLeft();
                }
            }

            xDown = null;
            yDown = null;
        }
    };

    sliderConfig.slideToLeft = function () {
        var settings = sliderConfig.settings;
        var currentItem = parseInt(sliderConfig.elements.ul.attr('data-current'));
        var newCurrentItem = currentItem - settings.slidingItemCount;

        if (newCurrentItem + settings.slidingItemCount === 0) {
            if (!settings.isLoopActive) {
                return;
            }

            newCurrentItem = settings.itemCount - Math.floor(settings.windowItemCount);
        } else if (newCurrentItem < 0) {
            newCurrentItem = 0;
        }

        sliderConfig.slideTo(newCurrentItem);
    };

    sliderConfig.slideToRight = function () {
        var settings = sliderConfig.settings;
        var currentItem = parseInt(sliderConfig.elements.ul.attr('data-current'));
        var newCurrentItem = currentItem + settings.slidingItemCount;
        var windowItemCount = Math.floor(settings.windowItemCount);
        var itemCount = Math.floor(settings.itemCount);
        var emptyAreaCount = Math.abs(windowItemCount - settings.slidingItemCount);

        if (newCurrentItem + emptyAreaCount >= itemCount) {
            if (!settings.isLoopActive) {
                newCurrentItem = itemCount - 1;
            } else {
                newCurrentItem = 0;
            }
        } else if (itemCount - newCurrentItem < windowItemCount) {
            newCurrentItem = itemCount - windowItemCount;
        }

        sliderConfig.slideTo(newCurrentItem);
    };

    /**
     * @param {number} newCurrentItem
     */
    sliderConfig.slideTo = function (newCurrentItem) {
        var settings = sliderConfig.settings;
        var elements = sliderConfig.elements;
        var newPosition = newCurrentItem * (settings.eachItemWidth + settings.betweenItemMargin);

        elements.ul.attr('data-current', newCurrentItem);
        elements.ul.css('transform', 'translateX(-' + newPosition + 'px)');

        sliderConfig.checkArrowButtons();
    };

    /**
     * @returns {boolean}
     */
    sliderConfig.isMultipleRow = function () {
        return sliderConfig.settings.numberOfRows > 1;
    };

    return sliderConfig;
}

function commonHelper() {
    return {
        partnerSiteIsRTL: function () {
            return ['ar_AE', 'ar_AR', 'ar_EG', 'ar_ME', 'ar_SA', 'fa_FA', 'ur_UR'].indexOf(spApi.getLang()) > -1;
        }
    };
}
// Helpers - end
var templateConfig = {
    smartRecommenderMainWrapper: '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper',
    recommendationBody: '.ins-web-smart-recommender-body',
    productWrapper: '.ins-web-smart-recommender-box-item',
    productAttributeWrapper: '.ins-product-attributes-container .ins-product-attribute-wrapper',
    editableAfterClickText: '.ins-editable-after-click-text'
};

var PredictiveFeedHelper = new predictiveFeedHelper(templateConfig);

var sliderInit = function (callback) {
    var mainWrapper = sQuery(templateConfig.smartRecommenderMainWrapper);

    templateConfig.sliderConfig = {
        elements: {
            wrapper: mainWrapper.find('.ins-web-smart-recommender-body-wrapper'),
            ul: mainWrapper.find('.ins-web-smart-recommender-body'),
            arrowWrapper: mainWrapper.find('.ins-slider-arrow-wrapper'),
            next: mainWrapper.find('.ins-slider-next'),
            prev: mainWrapper.find('.ins-slider-prev'),
            contentWrapper: mainWrapper.closest('.ins-content-wrapper'),
            productImageBox: mainWrapper.find('.ins-product-box .ins-image-box'),
            addToCartWrapper: mainWrapper.find('.ins-add-to-cart-wrapper'),
            productAttributesAndAddToCartWrapper: mainWrapper.find('.wrap-product-attributes-and-add-to-cart')
        },
        settings: {
            betweenItemMargin: Number('#{{Product Margin}}') * 2,
            eachItemWidth: Number('#{{Product Area.Width}}') || 180,
            itemCount: mainWrapper.find(templateConfig.productWrapper).length,
            windowItemCount: Number('#{{Display Product Number}}'),
            numberOfRows: Number('#{{Number of Rows}}'),
            isResponsiveMode: '#{{Responsive Design}}' === 'true',
            slidingItemCount: Number('#{{Sliding Number}}') || 1,
            isLoopActive: '#{{Slider Loop}}' === 'true'
        }
    };

    var smartRecommenderSlider = smartRecommenderSliderHelper(templateConfig);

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
        elements.ul.width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount);

        smartRecommenderSlider.setAddToCartDimensions(elements);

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

    smartRecommenderSlider.setAddToCartDimensions = function (elements) {
        var isAddToCartTextButtonActive = '#{{Add to Cart Button Type}}' === 'text_button';
        var classes = {
            textActive: 'ins-add-to-cart-text-button-active',
            iconActive: 'ins-add-to-cart-icon-button-active'
        };

        if (!isAddToCartTextButtonActive) {
            elements.productAttributesAndAddToCartWrapper
                .removeClass(classes.textActive)
                .addClass(classes.iconActive);
        } else {
            elements.productAttributesAndAddToCartWrapper
                .removeClass(classes.iconActive)
                .addClass(classes.textActive);
        }

        if ('#{{Add to Cart Size.Height}}') {
            elements.addToCartWrapper.height('#{{Add to Cart Size.Height}}');
        }

        if ('#{{Add to Cart Size.Width}}') {
            elements.addToCartWrapper.width('#{{Add to Cart Size.Width}}');
        }

        if ('#{{Add To Cart Button Image Checkbox}}' === 'true') {
            elements.addToCartWrapper.addClass('ins-add-to-cart-button-with-image');
            elements.addToCartWrapper.find('.add-to-cart-text').parent().remove();
            elements.addToCartWrapper.find('.ins-add-to-cart-icon').remove();
        }
    };

    smartRecommenderSlider.construct = function () {
        smartRecommenderSlider.elements.wrapper.toggleClass(
            'ins-responsive-mode-active',
            smartRecommenderSlider.settings.isResponsiveMode
        );

        smartRecommenderSlider.elements.ul.attr('data-current', 0);
        smartRecommenderSlider.setArrowIcons();
        smartRecommenderSlider.setDimensions();
        smartRecommenderSlider.bindWebEvents();
        smartRecommenderSlider.checkRtlStatus();

        return smartRecommenderSlider;
    };

    smartRecommenderSlider.construct();

    if (callback instanceof Function) {
        callback(smartRecommenderSlider);
    }

    return smartRecommenderSlider;
};

var init = function () {
    PredictiveFeedHelper.templateInit(function () {
        PredictiveFeedHelper.setEvents(sliderInit());
    });
};

init();

sQuery(document).on('framelessInited' + camp.id, init);

/* OPT-33535 Start */
var buttonClass = 'ins-buttons-' + camp.id;

Insider.dom('#ins-style-' + camp.id + ', .' + buttonClass).remove();

Insider.fns.onElementLoaded('.page_404_content .right', function (element) {
    element.append('<div class="' + buttonClass + '">' +
        '<div style="margin-left: 0px; !important"><a href="https://www.watsons.co.id/promo-promotion">' +
        '<img src="https://image.useinsider.com/watsonstw/defaultImageLibrary/weekly-special%403x-CaI5lRNTpV3A464ughN31577732820.png">' +
        '<p>Promotion</p>' +
        '</a></div>' +
        '<div><a href="https://www.watsons.co.id/myaccount-faq">' +
        '<img src="https://image.useinsider.com/watsonstw/defaultImageLibrary/q-a%403x-lfhk66uBSbsikjjaQp4C1577732807.png">' +
        '<p>FAQ</p>' +
        '</a></div>' +
        '<div><a href="https://www.watsons.co.id/contactUs">' +
        '<img src="https://image.useinsider.com/watsonstw/defaultImageLibrary/contactus%403x-uupOk4OLdjSguxm9Jly21577732768.png">' +
        '<p>Contact Us</p>' +
        '</a></div>' +
        '</div>');

    var editColorClass = 'ins-edit-color-' + camp.id;

    Insider.dom('.page_404_content .green-btn a').addClass(editColorClass).css({
        background: '#E600A0',
        border: '1px solid #E600A0'
    });

    Insider.dom('.' + editColorClass).text().indexOf('Back to') > -1 &&
        Insider.dom('.' + editColorClass).text().indexOf('Homepage') === -1 &&
        Insider.dom('.' + editColorClass).html(Insider.dom('.' + editColorClass).html()
            .replace('Home', 'Homepage').replace('<i class', '<i style="right: 9px;" class'));
}).listen();

Insider.dom('body').append('<style id="ins-style-' + camp.id + '"> .' + buttonClass + ' {text-align:center; cursor: pointer;}' +
    ' .' + buttonClass + ' a {float: left}' +
    ' .' + buttonClass + ' div {width: 67px; height: 98px; margin-left: 25px; float: left; margin-top: 15px; cursor: pointer;}' +
    ' .' + buttonClass + ' a img {width : 67px; height: 67px; cursor: pointer;}' +
    ' .' + buttonClass + ' p {color: #4b4b4b !important; margin-top: 5px !important; font-size: 12px !important; font-weight: normal !important; cursor: pointer;}' +
    '</style>');
/* OPT-33535 End */










