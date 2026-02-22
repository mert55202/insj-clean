// Helpers - start
function formatPrice(options) {
    /**
     * @param {string} activeCurrency
     * @returns {object}
     */
    function getCurrencyRule (activeCurrency) {
        return (
            typeof camp.currencyFormatRules === 'string'
                ? Insider.fns.parse(camp.currencyFormatRules)
                : camp.currencyFormatRules
        )[activeCurrency];
    }

    var currency = options.currency || Insider.systemRules.call('getCurrency');
    var currencyRule = getCurrencyRule(currency);
    var currencySymbol = options.currencySymbol || currencyRule.symbol;

    if (typeof currencyRule.decimalCount === 'string') {
        currencyRule.decimalCount = parseInt(currencyRule.decimalCount);
    }

    /**
     * @param {number} currentPrice
     * @param {number} floatingPrice
     * @returns {string}
     */
    function addDigitToSinglePrice(currentPrice, floatingPrice) {
        var decimalPrice = currentPrice.toString();

        if (decimalPrice.length === 1 && !floatingPrice && currencyRule.decimalCount === 2) {
            decimalPrice += currencyRule.decimalSeparator + '00';
        }

        return decimalPrice;
    }

    if (!currencyRule) {
        return addDigitToSinglePrice(options.price, 0) + ' ' + currency;
    }

    currencyRule.alignment = currencyRule.alignment.toString();
    var price = options.price.toString();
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

    if ((currencyRule.decimalCount === -1 && !floatingPrice) || !currencyRule.decimalCount) {
        return currencyRule.alignment === '1'
            ? addDigitToSinglePrice(basePrice, 0) + ' ' + currencySymbol
            : currencySymbol + ' ' + addDigitToSinglePrice(basePrice, 0);
    }

    floatingPrice = Number(basePrice.split(currencyRule.thousandSeparator).join('') + '.' + floatingPrice)
        .toFixed(currencyRule.decimalCount !== -1 ? currencyRule.decimalCount : 2)
        .split('.')[1] || '';

    if (currencyRule.alignment === '1') {
        return addDigitToSinglePrice(basePrice, floatingPrice) + currencyRule.decimalSeparator +
            floatingPrice + ' ' + currencySymbol;
    }

    return currencySymbol + ' ' + addDigitToSinglePrice(basePrice, floatingPrice) +
        currencyRule.decimalSeparator + floatingPrice;
}

function eurekaEvents(settings) {
    var viewedProducts = [];

    return {
        /**
         * @TODO: Method will be deleted with this task -> SD-63172
         * @returns {boolean}
         */
        isABV2: function () {
            return Insider.fns.getParameter('v') === 'v2';
        },

        /**
         * @param {string} searchQuery
         * @param {string} pageCount
         * @param {string} categoryName
         * @returns {string}
         */
        getSearchEndpoint: function (searchQuery, pageCount, categoryName) {
            var endPoint = settings.searchBaseUrl +
                '?partnerName=' + Insider.partner.name +
                '&locale=' + settings.locale +
                '&q=' + encodeURIComponent(searchQuery) +
                '&size=' + settings.maxResultCount +
                '&userId=' + settings.userId +
                '&page=' + pageCount;

            if (categoryName) {
                endPoint += '&filter=[category][=][' + encodeURIComponent(categoryName) + ']';
            }

            if (settings.isRelatedSearchActive) {
                endPoint += '&autoComplete=true';
            }

            return endPoint;
        },

        /**
         * @returns {boolean}
         */
        isTemplateInitable: function () {
            if (
                !this.getSearchEndpoint
                || !settings.currency
                || (Insider.dom(settings.selectedElement).length < 1 && !this.isABV2())
            ) {
                this.hideTemplate();

                return false;
            }

            return true;
        },


        /**
         * @returns {string}
         */
        getUserBasedEndpoint: function () {
            return settings.recommendationBaseUrl + camp.predictiveFeedSettings.partnerId + '/' + settings.locale +
                '/user/' + settings.userId +
                '?details=true&size=' + settings.maxRecommendationResultCount +
                '&currency=' + settings.currency;
        },

        /**
         * @param {string} endPoint
         * @param {function} callback
         * @returns {void}
         */
        sendRequest: function (endPoint, callback) {
            Insider.request.get({
                url: endPoint,
                parse: true,
                success: function (response) {
                    callback(response);
                },
            });
        },

        /**
         * @param {string} appendClass
         * @param {array<object>} data
         * @param {string} searchQuery
         * @returns {void}
         */
        generateProductHtml: function (appendClass, data, searchQuery) {
            var productElement = Insider.dom(settings.eurekaMainWrapperSelector).find(settings.firstItemBox).clone();

            Insider.dom(settings.eurekaMainWrapperSelector).find(appendClass + ' ' + settings.itemBox).remove();

            for (var index = 0; index < data.length; index++) {
                Insider
                    .dom(settings.eurekaMainWrapperSelector)
                    .find(settings.eurekaBody)
                    .append(this.dynamicReplacement(productElement, data[index]));
            }

            this.changeSectionTitle(appendClass, searchQuery);
            this.showTemplate();
            this.sendGoogleAnalyticsEvent();
        },

        /**
         * @param {HTMLElement} productElement
         * @param {object} item
         * @param {string} item.name
         * @param {string} item.category
         * @param {string} item.url
         * @param {string} item.image_url
         * @param {string} item.item_id
         * @param {number} item.original_price
         * @param {number} item.price
         * @returns {string}
         */
        dynamicReplacement: function (productElement, item) {
            var productName = item.name.length > 30 ? item.name.slice(0, 30) + '...' : item.name;
            var productCategory = (item.category || []).pop();

            productElement.find(settings.productBox).attr('href', item.url);
            productElement.find(settings.imageBox).css('background-image', 'url("' + item.image_url + '")');
            productElement.find(settings.productName).text(productName);
            productElement.find(settings.productCategory).text(productCategory);
            productElement.find(settings.productPrice).text(this.getDiscountedPrice(item));
            productElement.find(settings.productOriginalPrice).text(this.getOriginalPrice(item));
            productElement.find(settings.addToCartButton).attr('ins-product-id', item.item_id);
            productElement.find(settings.addToCartButton).attr('ins-product', JSON.stringify(item));

            if (item.price[settings.currency] === item.original_price[settings.currency]) {
                productElement.find(settings.productOriginalPrice).addClass(settings.templateHideClass);
                productElement.find(settings.discountBadgeContainer).addClass(settings.templateHideClass);
            } else {
                productElement.find(settings.productOriginalPrice).removeClass(settings.templateHideClass);
                productElement.find(settings.discountBadgeContainer).removeClass(settings.templateHideClass);

                this.addDiscountBadgesettings(item, productElement);
            }

            return productElement.nodes[0].outerHTML;
        },

        /**
         * @param {object} item
         * @param {number} item.original_price
         * @returns {number|string}
         */
        getOriginalPrice: function (item) {
            if (!item.original_price) {
                return '';
            }

            var originalPrice = item.original_price[settings.currency];

            return typeof originalPrice === 'string' ? originalPrice : formatPrice({ price: originalPrice });
        },

        /**
         * @param {object} item
         * @param {number} item.price
         * @param {number} item.original_price
         * @returns {string}
         */
        getDiscountedPrice: function (item) {
            var salePrice = '';
            var itemPrice = item.price[settings.currency];
            var originalPrice = item.original_price[settings.currency];

            if (itemPrice || originalPrice) {
                salePrice = parseInt(itemPrice) ? itemPrice : originalPrice;
            }

            return formatPrice({ price: salePrice });
        },

        /**
         * @param {object} item
         * @param {number} item.original_price
         * @param {number} item.price
         * @param {HTMLElement} itemContainer
         * @param {function} itemContainer.find
         * @returns {void}
         */
        addDiscountBadgesettings: function (item, itemContainer) {
            var originalPrice = item.original_price[settings.currency] || 0;
            var discountedPrice = item.price[settings.currency] || 0;
            var discountAmount = this.getDiscountAmount(originalPrice, discountedPrice, settings.discountType);

            itemContainer.find(settings.discountPercentage).text(discountAmount);

            if (settings.discountType === 'fixedamount') {
                itemContainer.find(settings.percentageIcon).hide();
            }
        },

        /**
         * @param {number} originalPrice
         * @param {number} discountedPrice
         * @param {string} discountType
         * @returns {number}
         */
        getDiscountAmount: function (originalPrice, discountedPrice, discountType) {
            var discountAmount;

            if (discountType === 'percentage') {
                discountAmount = (((originalPrice - discountedPrice) * 100) / originalPrice).toFixed(2);
            } else {
                discountAmount = formatPrice({ price: originalPrice - discountedPrice });
            }

            return Math.round(discountAmount);
        },

        /**
         * @param {string} appendClass
         * @param {string} searchQuery
         * @returns {void}
         */
        changeSectionTitle: function (appendClass, searchQuery) {
            var numberOfCharacter = 35;
            var searchQueryText = searchQuery.length > numberOfCharacter ?
                searchQuery.slice(0, numberOfCharacter) + '...' :
                searchQuery;

            Insider
                .dom(settings.eurekaMainWrapperSelector)
                .find(appendClass + ' ' + settings.titleSpan)
                .text(searchQueryText);
        },

        /**
         * @returns {boolean}
         */
        sendGoogleAnalyticsEvent: function () {
            if (
                typeof ga !== 'function' ||
                typeof ga.getAll !== 'function' ||
                !settings.isGoogleAnalyticsEnhanceIntegrationActive
            ) {
                return false;
            }

            ga('create', ga.getAll()[0].get('trackingId'));
            ga('require', 'ec');
            ga('set', 'currencyCode', settings.currency);

            var eventName = 'Insider - ' +
                Insider.campaign.decryptCampaignName(Insider.campaign.get(camp.id).campName) +
                ' - ' +
                camp.id;

            this.googleAnalyticsPageViewEvent(eventName);
            this.googleAnalyticsClickEvent(eventName);

            return true;
        },

        /**
         * @param {string} eventName
         * @returns {void}
         */
        googleAnalyticsPageViewEvent: function (eventName) {
            viewedProducts.forEach(function (item) {
                var product = this.getFormattedProduct(item);

                product.list = eventName;
                ga('ec:addImpression', product);
            }.bind(this));

            ga('ec:setAction', 'detail');
            ga('send', 'pageview');
        },

        /**
         * @param {object} item
         * @param {string} item.item_id
         * @param {string} item.name
         * @param {array} item.category
         * @param {object} item.product_attributes
         * @param {string} item.product_attributes.brand
         * @param {number} item.position
         * @returns {object}
         */
        getFormattedProduct: function (item) {
            return {
                id: item.item_id,
                name: item.name,
                category: (item.category || [])[0] || '',
                brand: (item.product_attributes || {}).brand || '',
                position: item.position,
            };
        },

        /**
         * @param {string} eventName
         * @returns {void}
         */
        googleAnalyticsClickEvent: function (eventName) {
            var clickEventPrefix = 'click.ins-eureka:click:event:ga:' + camp.id;

            Insider.eventManager.once(clickEventPrefix, settings.itemBox, function (event) {
                var productId = Insider
                    .dom(event.currentTarget)
                    .find(settings.addToCartButton)
                    .attr('ins-product-id') || '';
                var item = Insider.fns.find(viewedProducts, 'item_id', productId)[0] || {};
                var product = this.getFormattedProduct(item);

                ga('ec:addProduct', product);
                ga('ec:setAction', 'click', { list: eventName });
                ga('send', 'event', 'UX', 'click', 'Results', {});
            }.bind(this));
        },

        /**
         * @param {object} data
         * @param {array<object>} data.suggest
         * @returns {boolean}
         */
        getRelatedSearchFromSearchResponse: function (data) {
            var relatedWords = (data.suggest || []);

            if (relatedWords.length < 1) {
                this.manageRelatedSearchAreaVisibility(true);

                return false;
            }

            this.generateRelatedSearchHtml(relatedWords);

            return true;
        },

        /**
         * @param {array} relatedWords
         * @returns {void}
         */
        generateRelatedSearchHtml: function (relatedWords) {
            var relatedSearchList = Insider.dom(settings.eurekaMainWrapperSelector).find(settings.relatedSearchList);
            var firstRelatedSearchElement = Insider
                .dom(settings.eurekaMainWrapperSelector)
                .find(settings.relatedSearchItem + ':first')
                .clone();

            Insider.dom(settings.eurekaMainWrapperSelector).find(settings.relatedSearchItem).remove();

            relatedWords.forEach(function (word) {
                relatedSearchList
                    .append(eurekaEvents().dynamicReplacementForRelatedSearch(firstRelatedSearchElement, word));
            });

            this.manageRelatedSearchAreaVisibility(false);
        },

        /**
         * @param {HTMLElement} relatedSearchHtml
         * @param {function} relatedSearchHtml.find
         * @param {array} relatedSearchHtml.nodes
         * @param {string} relatedWord
         * @returns {string}
         */
        dynamicReplacementForRelatedSearch: function (relatedSearchHtml, relatedWord) {
            relatedSearchHtml.find('.ins-editable-text').text(relatedWord);

            return relatedSearchHtml.nodes[0].outerHTML;
        },

        /**
         * @param {boolean} value
         * @returns {void}
         */
        manageRelatedSearchAreaVisibility: function (value) {
            var action = value === true ? 'addClass' : 'removeClass';

            Insider.dom(settings.relatedSearchWrapper)[action](settings.templateHideClass);
            Insider.dom(settings.searchResultWrapper)[action](settings.adjustBodyHeight);
            Insider.dom(settings.itemBox)[action](settings.adjustProductHeight);
        },

        /**
         * @returns {void}
         */
        hideTemplate: function () {
            Insider.dom(settings.contentWrapper).addClass(settings.templateHideClass);
            Insider.dom(settings.previewWrapper).hide();
            Insider.dom(settings.body).removeClass(settings.lockScreen);
        },

        /**
         * @returns {void}
         */
        showTemplate: function () {
            Insider.dom(settings.notificationContent).show();
            Insider.dom(settings.contentWrapper).removeClass(settings.templateHideClass);
            Insider.dom(settings.previewWrapper).show();
            Insider.dom(settings.body).addClass(settings.lockScreen);
            Insider.dom(settings.searchResultWrapper).removeClass(settings.templateHideClass);
        },

        /**
         * @returns {void}
         */
        hideAllSection: function () {
            Insider.dom(settings.searchResultWrapper).addClass(settings.templateHideClass);
        },

        /**
         * @param {object} response
         * @param {array<object>} response.data
         * @returns {boolean}
         */
        validateAPIResponse: function (response) {
            return !Insider.fns.isUndefined(response) &&
                !Insider.fns.isUndefined(response.data) &&
                !Insider.fns.isEmptyArray(response.data);
        },

        /**
         * @param {string} query
         * @returns {string}
         */
        validateSearchQuery: function (query) {
            return query.length > 1 ? query : '';
        },

        /**
         * @param {array<object>} data
         * @returns {void}
         */
        generateMoreProductsHtml: function (data) {
            var productElement = Insider.dom(settings.eurekaMainWrapperSelector).find(settings.firstItemBox).clone();

            for (var index = 0; index < data.length; index++) {
                Insider.dom(settings.eurekaMainWrapperSelector)
                    .find(settings.body)
                    .append(this.dynamicReplacement(productElement, data[index]));
            }
        },
    };
}

// Helpers - end
(function (self) {
    self.currency = Insider.systemRules.call('getCurrency', '');
    self.locale = Insider.systemRules.call('getLocale');
    self.userId = Insider.storage.get('spUID', 'localStorage', true) || 'insiderTestUserId';

    var eurekaMainWrapperSelector = '.ins-preview-wrapper-' + camp.id + ' .ins-eureka-main-wrapper';
    var ELEMENTS = {
        eurekaSearchInputClasses: 'insider-search ins-edit-mode-active',
        eurekaSearchInputId: 'insider-search-input',
        eurekaSearchInput: '.insider-search.ins-edit-mode-active',
        // NOTE: The fallback is for AB v2
        selectedElement: (camp.locationConfig.relativePosition || {}).element || '#template-container',
        categoryName: '.ins-category-name',
        sideBar: '.ins-side-bar-content',
        searchInput: '.insider-search',
        selectedCategory: '.ins-selected-category',
        firstCategoryName: '.ins-category-name:first',
        sidebarWrapper: eurekaMainWrapperSelector + ' .ins-sidebar-filters-wrapper',
        elementContent: '.ins-element-content',
        editableElement: '.ins-editable.ins-element-editable',
        input: 'input',
    };

    var CLASSES = {
        disabled: 'ins-disabled',
        selectedCategory: 'ins-selected-category',
        allowScroll: 'ins-allow-scroll',
    };

    var CONFIG = {
        maxResultCount: Number('#{{Results Per Column}}') * Number('#{{Layout Columns}}'),
        isOnAPISide: camp.id !== 0,
        margin: 15,
        marginTop: 10,
        extraSpace: 10,
        extraProduct: 1,
        defaultSearchQuery: 'recommended products for you',
        numberOfRows: Number('#{{Results Per Column}}'),
        numberOfColumns: Number('#{{Layout Columns}}'),
        filterSelection: '#{{Filter Selection}}',
        productHeight: Number('#{{Product Area.Height}}'),
        templateAlignment: '#{{Template Alignment}}',
    };

    var userBasedConfig = {
        isRequestSent: false,
        products: [],
        showedProductsNumber: CONFIG.maxResultCount,
        filteredProducts: {},
        categoryNames: [],
        lastShowedCategory: ''
    };

    var SETTINGS = {
        eurekaMainWrapperSelector: eurekaMainWrapperSelector,
        previewWrapper: '.ins-preview-wrapper-' + camp.id,
        contentWrapper: '.ins-content-wrapper-' + camp.id,
        notificationContent: eurekaMainWrapperSelector + ' .ins-notification-content',
        searchResultWrapper: eurekaMainWrapperSelector + ' .ins-search-result-wrapper',
        templateHideClass: 'ins-eureka-hide',
        firstItemBox: '.ins-eureka-box-item:first',
        itemBox: '.ins-eureka-box-item',
        title: '.section-title-container',
        eurekaBody: eurekaMainWrapperSelector + ' .ins-eureka-body',
        addToCartButton: '.ins-add-to-cart-wrapper',
        titleSpan: '.ins-eureka-section-title span',
        percentageIcon: '.ins-percentage-icon',
        productBox: '.ins-product-box',
        imageBox: '.ins-image-box',
        productName: '.ins-product-name-text',
        productCategory: '.ins-product-category-text',
        showMoreButton: '.ins-show-more-button',
        productPrice: '.ins-product-price',
        productOriginalPrice: '.ins-product-discount',
        discountBadgeContainer: '.ins-discount-badge-container',
        discountPercentage: '.ins-discount-percentage',
        relatedSearchWrapper: eurekaMainWrapperSelector + ' .ins-related-searches-wrapper',
        relatedSearchList: eurekaMainWrapperSelector + ' ul.ins-related-searches-list',
        relatedSearchItem: eurekaMainWrapperSelector + ' li.ins-related-search-item',
        adjustBodyHeight: 'ins-adjust-body-height',
        adjustProductHeight: 'ins-adjust-product-height',
        lockScreen: 'ins-lock-screen',
        body: eurekaMainWrapperSelector + ' .ins-eureka-body',
        recommendationBaseUrl: 'https://recommendation.api.useinsider.com/',
        searchBaseUrl: 'https://search.api.useinsider.com/search/v1',
        maxRecommendationResultCount: 48,
        discountType: '#{{Discount Type}}',
        isGoogleAnalyticsEnhanceIntegrationActive: '#{{GA Enhanced Integration}}' === 'true',
        isRelatedSearchActive: '#{{Related Searches}}' === 'block',
        currency: self.currency,
        locale: self.locale,
        userId: self.userId,
        attributes: {
            productId: 'ins-product-id',
            product: 'ins-product',
        },
        maxResultCount: CONFIG.maxResultCount,
        pageCount: 'ins-page-count',
        setPosition: function () { self.helpers.setPosition(); },
    };

    var searchType = {
        userBased: 'userBased',
        searchApi: 'searchApi'
    };

    var showMoreButtonSettings = {
        maxPageCount: 'ins-max-page-count',
        pageCount: 'ins-page-count'
    };
    var eurekaEventsHelper = eurekaEvents(SETTINGS);

    self.feed = {
        /**
         * @param {string} searchQuery
         * @param {string} category
         * @returns {void}
         */
        getDataFromPredictive: function (searchQuery, category) {
            var pageCount = Insider.dom(SETTINGS.showMoreButton).attr(showMoreButtonSettings.pageCount);

            self.feed.generateTemplateByPredictiveData({
                endpoint: eurekaEventsHelper.getSearchEndpoint(searchQuery, pageCount, category),
                query: searchQuery,
                section: SETTINGS.searchResultWrapper,
                type: searchType.searchApi,
                isCategoryExist: Boolean(category)
            });
        },

        /**
         * @param {object} configurations
         * @param {string} configurations.endpoint
         * @param {string} configurations.query
         * @param {string} configurations.section
         * @param {string} configurations.type
         * @param {boolean} configurations.isCategoryExist
         * @returns {void}
         */
        generateTemplateByPredictiveData: function (configurations) {
            eurekaEventsHelper.sendRequest(
                configurations.endpoint,
                /**
                 * @param {object} response
                 * @param {array<object>} response.data
                 * @param {number} response.maxPageCount
                 * @returns {void}
                 */
                function (response) {
                    if (eurekaEventsHelper.validateAPIResponse(response)) {
                        var data = response.data;

                        if (configurations.type === searchType.userBased) {
                            userBasedConfig.products = response.data;
                            data = response.data.slice(0, CONFIG.maxResultCount);

                            self.feed.filterUserBasedProducts(response.data);
                        } else if (configurations.type === searchType.searchApi) {
                            Insider.dom(SETTINGS.showMoreButton)
                                .attr(showMoreButtonSettings.maxPageCount, response.maxPageCount);

                            if (!configurations.isCategoryExist) {
                                self.feed.getCategoryNamesFromSearchResponse(response);
                            }

                            if (SETTINGS.isRelatedSearchActive) {
                                eurekaEventsHelper.getRelatedSearchFromSearchResponse(response);
                            }

                            self.feed.showMoreButtonVisibility(SETTINGS.type);
                        }

                        if (!CONFIG.isOnAPISide) {
                            data = data.map(function (product) {
                                product.url = 'javascript:void(0);';

                                return product;
                            });
                        }

                        eurekaEventsHelper.generateProductHtml(configurations.section, data, configurations.query);
                        eurekaEventsHelper.showTemplate();
                        self.helpers.setPosition();
                    } else {
                        eurekaEventsHelper.hideTemplate();
                    }
                }
            );
        },

        /**
         * @param {object} data
         * @param {array<object>} data.facets
         * @returns {void}
         */
        getCategoryNamesFromSearchResponse: function (data) {
            var facets = [];

            if (!Insider.fns.isEmptyArray(data.facets)) {
                var categoryFacet = data.facets.filter(function (facet) { return facet.field == 'category'; });

                facets = (categoryFacet[0].values || []).slice(0, 5);
            }

            if (facets.length > 0) {
                var categoryNames = facets.map(function (product) {
                    return product.name;
                });

                self.feed.generateCategoriesHtml(categoryNames);
            } else {
                Insider.dom(ELEMENTS.categoryName).hide();
            }
        },

        /**
         * @param {array<object>} data
         * @returns {void}
         */
        filterUserBasedProducts: function (data) {
            var products = {};

            data.forEach(function (product) {
                if (!(product.category || [])[0]) {
                    return;
                }

                if (!products[(product.category || [])[0]]) {
                    products[(product.category || [])[0]] = [];
                }

                products[(product.category || [])[0]].push(product);
            });

            userBasedConfig.filteredProducts = products;
            userBasedConfig.categoryNames = Object.keys(products).slice(0, 5);

            self.feed.generateCategoriesHtml(userBasedConfig.categoryNames);
        },

        /**
         * @param {array} categoryNames
         * @returns {void}
         */
        generateCategoriesHtml: function (categoryNames) {
            var sideBarElement = Insider.dom(eurekaMainWrapperSelector).find(ELEMENTS.sideBar);
            var categoryElement = Insider.dom(eurekaMainWrapperSelector)
                .find(ELEMENTS.firstCategoryName)
                .removeClass(CLASSES.selectedCategory)
                .show()
                .clone();

            Insider.dom(eurekaMainWrapperSelector).find(ELEMENTS.categoryName).remove();

            categoryNames.forEach(function (categoryName) {
                sideBarElement.append(self.feed.dynamicReplacementForCategories(categoryElement, categoryName));
            });
        },

        /**
         * @param {HTMLElement} categoryHtml
         * @param {string} categoryName
         * @returns {string}
         */
        dynamicReplacementForCategories: function (categoryHtml, categoryName) {
            categoryHtml.find(ELEMENTS.editableElement).text(categoryName);

            return categoryHtml.nodes[0].outerHTML;
        },

        /**
         * return {boolean | void}
         */
        getUserBasedProducts: function () {
            if (userBasedConfig.isRequestSent) {
                eurekaEventsHelper.generateProductHtml(
                    SETTINGS.searchResultWrapper,
                    userBasedConfig.products.slice(0, CONFIG.maxResultCount),
                    CONFIG.defaultSearchQuery
                );

                self.feed.generateCategoriesHtml(userBasedConfig.categoryNames);

                return true;
            }

            self.feed.generateTemplateByPredictiveData({
                endpoint: eurekaEventsHelper.getUserBasedEndpoint(),
                query: CONFIG.defaultSearchQuery,
                section: SETTINGS.searchResultWrapper,
                type: searchType.userBased
            });

            userBasedConfig.isRequestSent = true;
        },

        /**
         * @param {string} searchQuery
         * @param {string} type
         * @returns {void}
         */
        getMoreProductsToShow: function (searchQuery, type) {
            var categoryName = Insider.dom(ELEMENTS.selectedCategory).text().trim();
            var productsToShow = userBasedConfig.showedProductsNumber + CONFIG.maxResultCount;
            var products = (userBasedConfig.products || []).slice(userBasedConfig.showedProductsNumber, productsToShow);

            if (type === searchType.searchApi) {
                var pageCount = Insider.dom(SETTINGS.showMoreButton).attr(showMoreButtonSettings.pageCount)

                eurekaEventsHelper.sendRequest(
                    eurekaEventsHelper.getSearchEndpoint(searchQuery, pageCount, categoryName),
                    function (response) {
                        if (eurekaEventsHelper.validateAPIResponse(response)) {
                            eurekaEventsHelper.generateMoreProductsHtml(response.data);

                            self.feed.showMoreButtonVisibility(searchType.searchApi);
                        } else {
                            eurekaEventsHelper.hideTemplate();
                        }
                    }
                );
            } else {
                if (categoryName) {
                    products = (userBasedConfig.filteredProducts[categoryName] || [])
                        .slice(userBasedConfig.showedProductsNumber, productsToShow);
                }

                userBasedConfig.showedProductsNumber = productsToShow;

                eurekaEventsHelper.generateMoreProductsHtml(products);
            }

            Insider.dom(SETTINGS.eurekaBody).addClass(CLASSES.allowScroll);
            Insider.dom(SETTINGS.eurekaBody).animate({
                scrollTop: Insider.dom(SETTINGS.itemBox).length * (CONFIG.productHeight + CONFIG.marginTop)
            });

            self.feed.showMoreButtonVisibility(type);
        },

        /**
         * @param {string} type
         * @returns {void}
         */
        showMoreButtonVisibility: function (type) {
            var pageCount = Number(Insider.dom(SETTINGS.showMoreButton).attr(showMoreButtonSettings.pageCount));
            var maxPageCount = Number(Insider.dom(SETTINGS.showMoreButton).attr(showMoreButtonSettings.maxPageCount));
            var productsNumber = Insider.dom(SETTINGS.itemBox).length;
            var selectedCategory = Insider.dom(ELEMENTS.selectedCategory).text().trim();

            if (
                (type === searchType.userBased && productsNumber >= 48) ||
                (type === searchType.userBased && selectedCategory &&
                    productsNumber >= (((userBasedConfig.filteredProducts[selectedCategory] || []).length))) ||
                (type === searchType.searchApi && pageCount === maxPageCount) ||
                (type === searchType.searchApi && productsNumber >= 99)
            ) {
                Insider.dom(SETTINGS.showMoreButton + ' ' + ELEMENTS.elementContent).addClass(CLASSES.disabled);
            } else {
                Insider.dom(SETTINGS.showMoreButton + ' ' + ELEMENTS.elementContent).removeClass(CLASSES.disabled);
            }
        },

        /**
         * @param {string} searchQuery
         * @param {string} categoryName
         * @returns {void}
         */
        getCategoriesProducts: function (searchQuery, categoryName) {
            if (userBasedConfig.lastShowedCategory !== categoryName) {
                userBasedConfig.showedProductsNumber = CONFIG.maxResultCount;
            }

            userBasedConfig.lastShowedCategory = categoryName;

            if (searchQuery) {
                self.helpers.resetShowMoreButtonSettings();
                self.feed.getDataFromPredictive(searchQuery, categoryName);
            } else {
                eurekaEventsHelper.generateProductHtml(
                    SETTINGS.searchResultWrapper,
                    userBasedConfig.filteredProducts[categoryName].slice(0, CONFIG.maxResultCount),
                    CONFIG.defaultSearchQuery
                );

                self.feed.showMoreButtonVisibility(searchType.userBased);
            }
        },

        /**
         * @param {string} searchQuery
         * @returns {void}
         */
        prepareMoreProductsToShow: function (searchQuery) {
            if (searchQuery) {
                var pageCount = Number(Insider.dom(SETTINGS.showMoreButton).attr(showMoreButtonSettings.pageCount));

                Insider.dom(SETTINGS.showMoreButton).attr(showMoreButtonSettings.pageCount, ++pageCount);

                self.feed.getMoreProductsToShow(searchQuery, searchType.searchApi);
            } else {
                self.feed.getMoreProductsToShow(CONFIG.defaultSearchQuery, searchType.userBased);
            }
        }
    };

    self.helpers = {
        /**
         * @returns {boolean}
         */
        setPosition: function () {
            // @TODO: v2 check will be removed with this task -> SD-63172
            if (Insider.dom(ELEMENTS.selectedElement).length < 1 || eurekaEventsHelper.isABV2()) {
                return false;
            }

            var alignment = CONFIG.templateAlignment;
            var left = Insider.dom(ELEMENTS.selectedElement).offset().left;

            if (alignment === 'right') {
                left = left +
                    Insider.dom(ELEMENTS.selectedElement).outerWidth() -
                    Insider.dom(SETTINGS.previewWrapper).width();
            } else if (alignment === 'center') {
                left = left +
                    (Insider.dom(ELEMENTS.selectedElement).outerWidth() / 2) -
                    (Insider.dom(SETTINGS.previewWrapper).width() / 2);
            }

            var top = Insider.dom(ELEMENTS.selectedElement).offset().top +
                Insider.dom(ELEMENTS.selectedElement).outerHeight() +
                CONFIG.margin;

            Insider.dom(SETTINGS.previewWrapper).css({ left: left + 'px', top: top + 'px' });
        },

        /**
         * @returns {void}
         */
        setTemplateCss: function () {
            /**
             * @property {number} measures.productWidth
             * @property {number} measures.productHeight
             * @property {number} measures.productMarginTop
             * @property {number} measures.productMarginLeft
             * @property {number} measures.nameSectionMargin
             * @property {number} measures.nameSectionHeight
             * @property {number} measures.showMoreButtonHeight
             * @type {object}
             */
            var measures = {
                productWidth: Insider.dom(SETTINGS.firstItemBox).outerWidth(),
                productHeight: Insider.dom(SETTINGS.firstItemBox).outerHeight(),
                productMarginTop: self.helpers.getMarginValue(SETTINGS.firstItemBox, 'top'),
                productMarginLeft: self.helpers.getMarginValue(SETTINGS.firstItemBox, 'left'),
                nameSectionMargin: self.helpers.getMarginValue(SETTINGS.title, 'top'),
                nameSectionHeight: Insider.dom(SETTINGS.title).outerHeight(),
                showMoreButtonHeight: Insider.dom(SETTINGS.showMoreButton).outerHeight() || 40
            };

            Insider.dom(SETTINGS.eurekaBody).css({
                width: self.helpers.calculateTemplateWidth(measures) + 'px',
                'max-height': self.helpers.calculateTemplateMaximumHeight(measures) + 'px'
            });
            Insider
                .dom(SETTINGS.searchResultWrapper + ',' + ELEMENTS.sidebarWrapper + ',' + SETTINGS.notificationContent)
                .css('height', self.helpers.calculateTemplateHeight(measures) + 'px');
            Insider.dom(SETTINGS.relatedSearchWrapper).css('width', self.helpers.relatedSearchWidth() + 'px');
        },

        /**
         * @param {string} selector
         * @param {string} position
         * @returns {number}
         */
        getMarginValue: function (selector, position) {
            return parseFloat(Insider.dom(selector).css('margin-' + position)) || 0;
        },

        /**
         * @returns {boolean}
         */
        manipulatePartnerSearchInput: function () {
            Insider.dom(ELEMENTS.eurekaSearchInput).removeClass(ELEMENTS.eurekaSearchInputClasses);

            var targetElement = '';
            var appendFormat = '';
            var inputSelector = 'input[type=text],input[type=search]';
            var partnerSearchMainElement = '';
            var isInputSearchExists = Insider.dom(ELEMENTS.selectedElement + inputSelector).exists();
            var selectedElement = ELEMENTS.selectedElement;

            if (eurekaEventsHelper.isABV2()) {
                selectedElement = SETTINGS.body;
            }

            if (isInputSearchExists || Insider.dom(selectedElement).exists()) {
                partnerSearchMainElement = Insider.dom(selectedElement);
            } else {
                Insider.eventManager.dispatch('eureka:position:error');

                return false;
            }

            Insider.eventManager.dispatch('eureka:position:success');

            if (partnerSearchMainElement.parent().length > 0) {
                targetElement = partnerSearchMainElement.parent();
                appendFormat = 'prepend';
            }

            var clonedSearchWrapper = Insider.dom(partnerSearchMainElement).clone();
            var clonedSearchInput = clonedSearchWrapper.nodes[0].tagName === 'INPUT'
                ? clonedSearchWrapper
                : clonedSearchWrapper.find(inputSelector);

            clonedSearchInput.addClass(ELEMENTS.eurekaSearchInputClasses);
            clonedSearchInput.attr('id', ELEMENTS.eurekaSearchInputId);

            if (appendFormat) {
                partnerSearchMainElement.remove();

                Insider.dom(targetElement)[appendFormat](clonedSearchWrapper);
                ELEMENTS.selectedElement = '#' + ELEMENTS.eurekaSearchInputId;
            }
        },

        /**
         * @returns {void}
         */
        hideRelatedSearchArea: function () {
            Insider.dom(SETTINGS.relatedSearchWrapper).addClass(SETTINGS.templateHideClass);
        },

        /**
         * @returns {void}
         */
        showTemplate: function () {
            Insider.dom(SETTINGS.contentWrapper).removeClass(SETTINGS.templateHideClass);
        },

        /**
         * @returns {void}
         */
        resetShowMoreButtonSettings: function () {
            Insider.dom(SETTINGS.showMoreButton).attr(showMoreButtonSettings.pageCount, 1);
            Insider.dom(SETTINGS.showMoreButton + ' ' + ELEMENTS.elementContent).removeClass(CLASSES.disabled);
        },

        /**
         * @param {Event} event
         * @returns {void}
         */
        controlDomClicks: function (event) {
            var eventTargetElement = event.target;

            if (eventTargetElement.id === ELEMENTS.eurekaSearchInputId) {
                return;
            }

            var isClickedOnTemplate = Insider.dom(eventTargetElement).parents(SETTINGS.previewWrapper).exists();
            var isTemplateVisible = Insider.dom(eurekaMainWrapperSelector + ':visible').length > 0;
            var isClickedOnAddToCart = Insider.dom(eventTargetElement).parents(SETTINGS.addToCartButton).exists();

            if ((!isClickedOnTemplate && isTemplateVisible) || isClickedOnAddToCart) {
                eurekaEventsHelper.hideTemplate();
            }
        },

        /**
         * @param {object} measures
         * @param {number} measures.productWidth
         * @param {number} measures.numberOfColumns
         * @param {number} measures.productMarginLeft
         * @param {number} measures.numberOfColumns
         * @returns {number}
         */
        calculateTemplateWidth: function (measures) {
            return (measures.productWidth * CONFIG.numberOfColumns) +
                (measures.productMarginLeft * (CONFIG.numberOfColumns + CONFIG.extraProduct)) + CONFIG.extraSpace;
        },

        /**
         * @param {object} measures
         * @param {number} measures.productHeight
         * @param {number} measures.numberOfRows
         * @param {number} measures.productMarginTop
         * @param {number} measures.numberOfRows
         * @returns {number}
         */
        calculateTemplateMaximumHeight: function (measures) {
            return (measures.productHeight * CONFIG.numberOfRows) +
                (measures.productMarginTop * CONFIG.numberOfRows) +
                CONFIG.marginTop;
        },

        /**
         * @param {object} measures
         * @param {number} measures.productHeight
         * @param {number} measures.numberOfRows
         * @param {number} measures.productMarginTop
         * @param {number} measures.numberOfRows
         * @param {number} measures.nameSectionMargin
         * @param {number} measures.nameSectionHeight
         * @param {number} measures.showMoreButtonHeight
         * @returns {number}
         */
        calculateTemplateHeight: function (measures) {
            return (measures.productHeight * CONFIG.numberOfRows) +
                (measures.productMarginTop * CONFIG.numberOfRows) + measures.nameSectionMargin +
                measures.nameSectionHeight + measures.showMoreButtonHeight + CONFIG.marginTop;
        },

        /**
         * @returns {number}
         */
        relatedSearchWidth: function () {
            return Insider.dom(SETTINGS.searchResultWrapper).outerWidth() +
                Insider.dom(ELEMENTS.sidebarWrapper).outerWidth();
        },

        /**
         * @param {string} keyword
         * @returns {void}
         */
        triggerSearch: function (keyword) {
            var searchQuery = eurekaEventsHelper.validateSearchQuery(keyword);

            if (searchQuery) {
                eurekaEventsHelper.hideAllSection();
                self.feed.getDataFromPredictive(searchQuery, '');
                self.helpers.resetShowMoreButtonSettings();
            } else {
                self.helpers.hideRelatedSearchArea();
                self.feed.getUserBasedProducts();
            }
        }
    };

    self.setEventListeners = function () {
        var events = {
            keydown: 'keydown.' + camp.id,
            searchClick: 'click.ins:eureka:search:related-search:' + camp.id,
            focus: 'focus.ins:eureka:search:user:based:' + camp.id,
            showMoreClick: 'click.ins:eureka:show:more:button:' + camp.id,
            categoryClick: CONFIG.filterSelection + '.ins:eureka:category:name:click:' + camp.id,
            addToCartClick: 'click.ins:eureka:add:to:cart:' + camp.id,
            click: 'click.' + eurekaMainWrapperSelector,
            scroll: 'scroll.' + eurekaMainWrapperSelector,
            resize: 'resize.' + eurekaMainWrapperSelector
        };
        var showMoreButtonSelector = SETTINGS.showMoreButton + ' ' + ELEMENTS.elementContent + ':not(".ins-disabled")';

        Insider.eventManager
            .off(events.keydown, ELEMENTS.searchInput)
            .on(events.keydown, ELEMENTS.searchInput, Insider.fns.debounce(function () {
                self.helpers.triggerSearch(Insider.dom(this).val());
            }, 500));

        Insider.eventManager
            .off(events.searchClick, SETTINGS.relatedSearchItem)
            .on(events.searchClick, SETTINGS.relatedSearchItem, function () {
                var searchQuery = Insider.dom(this).text().trim();

                Insider.dom(ELEMENTS.searchInput).val(searchQuery);
                self.helpers.triggerSearch(searchQuery);
            });

        if (CONFIG.isOnAPISide) {
            Insider.eventManager
                .off(events.focus, ELEMENTS.searchInput)
                .on(events.focus, ELEMENTS.searchInput, function () {
                    var searchQuery = Insider.dom(this).val();

                    if (searchQuery === '') {
                        self.helpers.hideRelatedSearchArea();
                        self.feed.getUserBasedProducts();
                    }
                });

            Insider.eventManager
                .off(events.showMoreClick, showMoreButtonSelector)
                .on(events.showMoreClick, showMoreButtonSelector, function () {
                    var searchQuery = Insider.dom(ELEMENTS.searchInput).val();

                    self.feed.prepareMoreProductsToShow(searchQuery);
                });

            Insider.eventManager
                .off(events.categoryClick, ELEMENTS.categoryName)
                .on(events.categoryClick, ELEMENTS.categoryName, function () {
                    var categoryName = Insider.dom(this).text().trim();
                    var searchQuery = Insider.dom(ELEMENTS.searchInput).val();

                    Insider.dom(ELEMENTS.categoryName).removeClass(CLASSES.selectedCategory);

                    Insider.dom(this).addClass(CLASSES.selectedCategory);

                    self.feed.getCategoriesProducts(searchQuery, categoryName);
                });

            Insider.eventManager
                .off(events.addToCartClick, SETTINGS.addToCartButton)
                .on(events.addToCartClick, SETTINGS.addToCartButton, function () {
                    var product = JSON.parse(Insider.dom(this).attr('ins-product') || '{}');

                    Insider.systemRules.call('spAddToCart')
                        .addToBasket(product.item_id, undefined, { product: product });
                });

            Insider.eventManager.off(events.click).on(events.click, self.helpers.controlDomClicks);
            Insider.eventManager.off(events.scroll).on(events.scroll, eurekaEventsHelper.hideTemplate);
            Insider.eventManager.off(events.resize).on(events.resize, window, eurekaEventsHelper.hideTemplate);

            /* OPT-106874 START */
            Insider.eventManager.once('scroll.ins:scroll:check:' + camp.id, window, Insider.fns.throttle(function () {
                if (Insider.dom(window).scrollTop() <= 60
                    && Insider.dom('.site-header__content-block-sitewide-banner').exists()) {
                    Insider.dom(SETTINGS.previewWrapper).css('top', '373.812px');
                } else {
                    Insider.dom(SETTINGS.previewWrapper).css('top', '283.812px');
                }
            }));
            /* OPT-106874 END */
        } else {
            self.helpers.hideRelatedSearchArea();
            self.feed.getUserBasedProducts();
        }
    };

    self.init = function () {
        if (!eurekaEventsHelper.isTemplateInitable()) {
            return false;
        }

        self.helpers.setTemplateCss();
        self.helpers.setPosition();
        eurekaEventsHelper.hideTemplate();
        self.helpers.manipulatePartnerSearchInput();

        Insider.dom(SETTINGS.previewWrapper).css('opacity', 'unset'); /* OPT-106874 */

        // Prevent events while initialize
        setTimeout(function () {
            self.setEventListeners();
        }, 2 * 1000);
    };

    self.init();

    Insider.eventManager.on('framelessInited' + camp.id, self.init);
})({});