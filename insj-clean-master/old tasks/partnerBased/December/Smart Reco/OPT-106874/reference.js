// Helpers - start
function formatPrice(price, currency) {
    currency = currency || spApi.getCurrency();
    var currencyRule = camp.currencyFormatRules[currency];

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
        return addDigitToSinglePrice(price, 0) + ' ' + currency;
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

    if ((currencyRule.decimalCount === -1 && !floatingPrice) || !currencyRule.decimalCount) {
        return currencyRule.alignment === '1' ?
            addDigitToSinglePrice(basePrice, 0) + ' ' + currencyRule.symbol :
            currencyRule.symbol + ' ' + addDigitToSinglePrice(basePrice, 0);
    }

    floatingPrice = Number(basePrice.split(currencyRule.thousandSeparator).join('') + '.' + floatingPrice)
        .toFixed(currencyRule.decimalCount !== -1 ? currencyRule.decimalCount : 2)
        .split('.')[1] || '';

    if (currencyRule.alignment === '1') {
        return addDigitToSinglePrice(basePrice, floatingPrice) + currencyRule.decimalSeparator +
            floatingPrice + ' ' + currencyRule.symbol;
    }

    return currencyRule.symbol + ' ' + addDigitToSinglePrice(basePrice, floatingPrice) +
        currencyRule.decimalSeparator + floatingPrice;
}

// Helpers - end
(function (self) {
    self.currency = Insider.systemRules.call('getCurrency', '');
    self.locale = Insider.systemRules.call('getLocale');
    self.userId = Insider.storage.get('spUID', 'localStorage', true) || 'insiderTestUserId';

    var eurekaMainWrapperSelector = '.ins-preview-wrapper-' + camp.id + ' .ins-eureka-main-wrapper';
    var ELEMENTS = {
        previewWrapper: '.ins-preview-wrapper-' + camp.id,
        contentWrapper: '.ins-content-wrapper-' + camp.id,
        notificationContent: eurekaMainWrapperSelector + ' .ins-notification-content',
        eurekaSearchInputClasses: 'insider-search ins-edit-mode-active',
        eurekaSearchInputId: 'insider-search-input',
        relatedSearchWrapper: eurekaMainWrapperSelector + ' .ins-related-searches-wrapper',
        relatedSearchList: eurekaMainWrapperSelector + ' ul.ins-related-searches-list',
        relatedSearchItem: eurekaMainWrapperSelector + ' li.ins-related-search-item',
        searchResultWrapper: eurekaMainWrapperSelector + ' .ins-search-result-wrapper',
        eurekaSearchInput: '.insider-search.ins-edit-mode-active',
        selectedElement: '.p-form.p-search-form:first fieldset',
        templateHideClass: 'ins-eureka-hide',
        firstItemBox: '.ins-eureka-box-item:first',
        itemBox: '.ins-eureka-box-item',
        title: '.section-title-container',
        showMoreButton: '.ins-show-more-button',
        body: eurekaMainWrapperSelector + ' .ins-eureka-body',
        addToCartButton: '.ins-add-to-cart-wrapper',
        categoryName: '.ins-category-name',
        sideBar: '.ins-side-bar-content',
        searchInput: '.insider-search',
        selectedCategory: '.ins-selected-category',
        firstCategoryName: '.ins-category-name:first',
        sidebarWrapper: eurekaMainWrapperSelector + ' .ins-sidebar-filters-wrapper',
        elementContent: '.ins-element-content',
        titleSpan: '.ins-eureka-section-title span',
        percentageIcon: '.ins-percentage-icon',
        productBox: '.ins-product-box',
        imageBox: '.ins-image-box',
        productName: '.ins-product-name-text',
        productCategory: '.ins-product-category-text',
        productPrice: '.ins-product-price',
        originalPrice: '.ins-product-discount',
        discountBadgeContainer: '.ins-discount-badge-container',
        discountPercentage: '.ins-discount-percentage',
        editableElement: '.ins-editable.ins-element-editable',
        editableText: '.ins-editable-text',
        input: 'input',
    };

    var CLASSES = {
        disabled: 'ins-disabled',
        selectedCategory: 'ins-selected-category',
        allowScroll: 'ins-allow-scroll',
    };

    var CONFIG = {
        searchBaseUrl: 'https://search.api.useinsider.com/search/v1',
        recommendationBaseUrl: 'https://recommendation.api.useinsider.com/',
        maxResultCount: Number('#{{Results Per Column}}') * Number('#{{Layout Columns}}'),
        maxRecommendationResultCount: 48,
        isOnAPISide: camp.id !== 0,
        margin: 15,
        marginTop: 10,
        defaultSearchQuery: 'recommended products for you',
        numberOfRows: Number('#{{Results Per Column}}'),
        numberOfColumns: Number('#{{Layout Columns}}'),
        filterSelection: '#{{Filter Selection}}',
        productHeight: Number('#{{Product Area.Height}}'),
        discountType: '#{{Discount Type}}',
        templateAlignment: '#{{Template Alignment}}',
        isGoogleAnalyticsEnhanceIntegrationActive: '#{{GA Enhanced Integration}}' === 'true',
        isRelatedSearchActive: '#{{Related Searches}}' === 'block',
    };

    var userBasedConfig = {
        isRequestSent: false,
        products: [],
        showedProductsNumber: CONFIG.maxResultCount,
        filteredProducts: {},
        categoryNames: [],
        lastShowedCategory: ''
    };

    var searchType = {
        userBased: 'userBased',
        searchApi: 'searchApi'
    };

    var showMoreButtonSettings = {
        maxPageCount: 'ins-max-page-count',
        pageCount: 'ins-page-count'
    };
    var viewedProducts = [];
    var topValue = ''; /* OPT-89097 */
    var redirectLink = 'https://www.philips.pl/c-w/search.html#q=';

    self.feed = {
        /**
         * @param {string} searchQuery
         * @param {string} categoryName
         * @returns {string}
         */
        getSearchEndpoint: function (searchQuery, categoryName) {
            var endPoint = CONFIG.searchBaseUrl +
                '?partnerName=' + Insider.partner.name +
                '&locale=' + self.locale +
                '&q=' + encodeURIComponent(searchQuery) +
                '&size=' + CONFIG.maxResultCount +
                '&userId=' + self.userId +
                '&page=' + Insider.dom(ELEMENTS.showMoreButton).attr(showMoreButtonSettings.pageCount);

            if (categoryName) {
                endPoint += '&filter=[category][=][' + categoryName + ']';
            }

            if (CONFIG.isRelatedSearchActive) {
                endPoint += '&autoComplete=true';
            }

            return endPoint;
        },

        /**
         * @returns {string}
         */
        getUserBasedEndpoint: function () {
            return CONFIG.recommendationBaseUrl + camp.predictiveFeedSettings.partnerId + '/' + self.locale +
                '/user/' + self.userId +
                '?details=true&size=' + CONFIG.maxRecommendationResultCount +
                '&currency=' + self.currency;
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
                }
            });
        },

        /**
         * @param {string} searchQuery
         * @param {string} category
         * @returns {void}
         */
        getDataFromPredictive: function (searchQuery, category) {
            self.feed.generateTemplateByPredictiveData({
                endpoint: self.feed.getSearchEndpoint(searchQuery, category),
                query: searchQuery,
                section: ELEMENTS.searchResultWrapper,
                type: searchType.searchApi,
                isCategoryExist: Boolean(category)
            });
        },

        /**
         * @param {object} settings
         * @param {string} settings.endpoint
         * @param {string} settings.query
         * @param {string} settings.section
         * @param {string} settings.type
         * @param {boolean} settings.isCategoryExist
         * @returns {void}
         */
        generateTemplateByPredictiveData: function (settings) {
            self.feed.sendRequest(
                settings.endpoint,
                /**
                 * @param {object} response
                 * @param {array<object>} response.data
                 * @param {number} response.maxPageCount
                 * @returns {void}
                 */
                function (response) {
                    if (self.helpers.validateAPIResponse(response)) {
                        var data = response.data;

                        if (settings.type === searchType.userBased) {
                            userBasedConfig.products = response.data;
                            data = response.data.slice(0, CONFIG.maxResultCount);

                            self.feed.filterUserBasedProducts(response.data);
                        } else if (settings.type === searchType.searchApi) {
                            Insider.dom(ELEMENTS.showMoreButton)
                                .attr(showMoreButtonSettings.maxPageCount, response.maxPageCount);

                            if (!settings.isCategoryExist) {
                                self.feed.getCategoryNamesFromSearchResponse(response);
                            }

                            if (CONFIG.isRelatedSearchActive) {
                                self.feed.getRelatedSearchFromSearchResponse(response);
                            }

                            self.feed.showMoreButtonVisibility(settings.type);
                        }

                        self.feed.generateProductHtml(settings.section, data, settings.query);

                        self.helpers.showTemplate();
                    } else {
                        self.helpers.hideTemplate();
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
            var facets = (((data.facets || []).length > 0 && data.facets[0].values) || []).slice(0, 5);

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
         * @param {object} data
         * @param {array<object>} data.suggest
         * @returns {boolean}
         */
        getRelatedSearchFromSearchResponse: function (data) {
            var relatedWords = (data.suggest || []);

            if (relatedWords.length < 1) {
                self.helpers.hideRelatedSearchArea();

                return false;
            }

            self.feed.generateRelatedSearchHtml(relatedWords);

            return true;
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
         * @param {array} relatedWords
         * @returns {void}
         */
        generateRelatedSearchHtml: function (relatedWords) {
            var relatedSearchList = Insider.dom(eurekaMainWrapperSelector).find(ELEMENTS.relatedSearchList);
            var firstRelatedSearchElement = Insider.dom(eurekaMainWrapperSelector)
                .find(ELEMENTS.relatedSearchItem + ':first')
                .clone();

            Insider.dom(eurekaMainWrapperSelector).find(ELEMENTS.relatedSearchItem).remove();

            relatedWords.forEach(function (word) {
                relatedSearchList.append(self.feed.dynamicReplacementForRelatedSearch(firstRelatedSearchElement, word));
            });
            self.helpers.showRelatedSearchArea();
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
         * @param {HTMLElement} relatedSearchHtml
         * @param {function} relatedSearchHtml.find
         * @param {array} relatedSearchHtml.nodes
         * @param {string} relatedWord
         * @returns {string}
         */
        dynamicReplacementForRelatedSearch: function (relatedSearchHtml, relatedWord) {
            relatedSearchHtml.find(ELEMENTS.editableText).text(relatedWord);

            return relatedSearchHtml.nodes[0].outerHTML;
        },

        /**
         * @param {string} appendClass
         * @param {array<object>} data
         * @param {string} searchQuery
         * @returns {void}
         */
        generateProductHtml: function (appendClass, data, searchQuery) {
            var productElement = Insider.dom(eurekaMainWrapperSelector).find(ELEMENTS.firstItemBox).clone();

            Insider.dom(eurekaMainWrapperSelector).find(appendClass + ' ' + ELEMENTS.itemBox).remove();

            for (var index = 0; index < data.length; index++) {
                var item = data[index];

                item.position = index + 1;

                viewedProducts.push(item);

                Insider.dom(eurekaMainWrapperSelector)
                    .find(ELEMENTS.body)
                    .append(self.feed.dynamicReplacement(productElement, item));
            }

            self.helpers.sendGoogleAnalyticsEvent();
            self.helpers.changeSectionTitle(appendClass, searchQuery);
            self.helpers.showTemplate();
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
            var productCategory = (item.category || [])[0];

            productElement.find(ELEMENTS.productBox).attr('href', item.url);
            productElement.find(ELEMENTS.imageBox).css('background-image', 'url("' + item.image_url + '")');
            productElement.find(ELEMENTS.productName).text(productName);
            productElement.find(ELEMENTS.productCategory).text(productCategory);
            productElement.find(ELEMENTS.productPrice).text(self.helpers.getDiscountedPrice(item));
            productElement.find(ELEMENTS.originalPrice).text(self.helpers.getOriginalPrice(item));
            productElement.find(ELEMENTS.addToCartButton).attr('ins-product-id', item.item_id);

            if (item.price[self.currency] === item.original_price[self.currency]) {
                productElement.find(ELEMENTS.originalPrice).addClass(ELEMENTS.templateHideClass);
                productElement.find(ELEMENTS.discountBadgeContainer).addClass(ELEMENTS.templateHideClass);
            } else {
                productElement.find(ELEMENTS.originalPrice).removeClass(ELEMENTS.templateHideClass);
                productElement.find(ELEMENTS.discountBadgeContainer).removeClass(ELEMENTS.templateHideClass);

                self.helpers.addDiscountBadgeElements(item, productElement);
            }

            return productElement.nodes[0].outerHTML;
        },

        /**
         * return {boolean | void}
         */
        getUserBasedProducts: function () {
            if (userBasedConfig.isRequestSent) {
                self.feed.generateProductHtml(
                    ELEMENTS.searchResultWrapper,
                    userBasedConfig.products.slice(0, CONFIG.maxResultCount),
                    CONFIG.defaultSearchQuery
                );

                self.feed.generateCategoriesHtml(userBasedConfig.categoryNames);

                return true;
            }

            self.feed.generateTemplateByPredictiveData({
                endpoint: self.feed.getUserBasedEndpoint(),
                query: CONFIG.defaultSearchQuery,
                section: ELEMENTS.searchResultWrapper,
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
                self.feed
                    .sendRequest(self.feed.getSearchEndpoint(searchQuery, categoryName), function (response) {
                        if (self.helpers.validateAPIResponse(response)) {
                            self.feed.generateMoreProductsHtml(response.data);

                            self.feed.showMoreButtonVisibility(searchType.searchApi);
                        } else {
                            self.helpers.hideTemplate();
                        }
                    });
            } else {
                if (categoryName) {
                    products = (userBasedConfig.filteredProducts[categoryName] || [])
                        .slice(userBasedConfig.showedProductsNumber, productsToShow);
                }

                userBasedConfig.showedProductsNumber = productsToShow;

                self.feed.generateMoreProductsHtml(products);
            }

            Insider.dom(ELEMENTS.body).addClass(CLASSES.allowScroll);

            Insider.dom(ELEMENTS.body).animate({
                scrollTop: Insider.dom(ELEMENTS.itemBox).length * (CONFIG.productHeight + CONFIG.marginTop)
            });

            self.feed.showMoreButtonVisibility(type);
        },

        /**
         * @param {array<object>} data
         * @returns {void}
         */
        generateMoreProductsHtml: function (data) {
            var productElement = Insider.dom(eurekaMainWrapperSelector).find(ELEMENTS.firstItemBox).clone();

            for (var index = 0; index < data.length; index++) {
                /* OPT-57298 START */
                var isProductExists = viewedProducts.some(function (product) {
                    return product.item_id === (data[index] || {}).item_id;
                });

                if (!isProductExists) {
                    viewedProducts.push(data[index]);
                }
                /* OPT-57298 END */

                Insider.dom(eurekaMainWrapperSelector)
                    .find(ELEMENTS.body)
                    .append(self.feed.dynamicReplacement(productElement, data[index]));
            }
        },

        /**
         * @param {string} type
         * @returns {void}
         */
        showMoreButtonVisibility: function (type) {
            var pageCount = Number(Insider.dom(ELEMENTS.showMoreButton).attr(showMoreButtonSettings.pageCount));
            var maxPageCount = Number(Insider.dom(ELEMENTS.showMoreButton).attr(showMoreButtonSettings.maxPageCount));
            var productsNumber = Insider.dom(ELEMENTS.itemBox).length;
            var selectedCategory = Insider.dom(ELEMENTS.selectedCategory).text().trim();

            if (
                (type === searchType.userBased && productsNumber >= 48) ||
                (type === searchType.userBased && selectedCategory &&
                    productsNumber >= (((userBasedConfig.filteredProducts[selectedCategory] || []).length))) ||
                (type === searchType.searchApi && pageCount === maxPageCount) ||
                (type === searchType.searchApi && productsNumber >= 99)
            ) {
                Insider.dom(ELEMENTS.showMoreButton + ' ' + ELEMENTS.elementContent).addClass(CLASSES.disabled);
            } else {
                Insider.dom(ELEMENTS.showMoreButton + ' ' + ELEMENTS.elementContent).removeClass(CLASSES.disabled);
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
                self.feed.generateProductHtml(
                    ELEMENTS.searchResultWrapper,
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
                var pageCount = Number(Insider.dom(ELEMENTS.showMoreButton).attr(showMoreButtonSettings.pageCount));

                Insider.dom(ELEMENTS.showMoreButton).attr(showMoreButtonSettings.pageCount, ++pageCount);

                self.feed.getMoreProductsToShow(searchQuery, searchType.searchApi);
            } else {
                self.feed.getMoreProductsToShow(CONFIG.defaultSearchQuery, searchType.userBased);
            }
        }
    };

    self.helpers = {
        /**
         * @param {object} item
         * @param {number} item.original_price
         * @param {number} item.price
         * @param {HTMLElement} itemContainer
         * @param {function} itemContainer.find
         * @returns {void}
         */
        addDiscountBadgeElements: function (item, itemContainer) {
            var originalPrice = item.original_price[self.currency] || 0;
            var discountedPrice = item.price[self.currency] || 0;
            var discountAmount = this.getDiscountAmount(originalPrice, discountedPrice, CONFIG.discountType);

            itemContainer.find(ELEMENTS.discountPercentage).text(discountAmount);

            if (CONFIG.discountType === 'fixedamount') {
                itemContainer.find(ELEMENTS.percentageIcon).hide();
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
                discountAmount = formatPrice(originalPrice - discountedPrice).toFixed(2);
            }

            return Math.round(discountAmount);
        },

        /**
         * @param {object} item
         * @param {number} item.price
         * @param {number} item.original_price
         * @returns {string}
         */
        getDiscountedPrice: function (item) {
            var salePrice = '';
            var itemPrice = item.price[self.currency];
            var originalPrice = item.original_price[self.currency];

            if (itemPrice || originalPrice) {
                salePrice = parseInt(itemPrice) ? itemPrice : originalPrice;
            }

            return formatPrice(salePrice);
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

            var priceType = item.original_price[self.currency];

            return typeof priceType === 'string' ? priceType : formatPrice(priceType);
        },

        /**
         * @returns {boolean}
         */
        setPosition: function () {
            if (Insider.dom(ELEMENTS.selectedElement).length < 1) {
                return false;
            }

            var alignment = CONFIG.templateAlignment;
            var left = Insider.dom(ELEMENTS.selectedElement).offset().left;

            if (alignment === 'right') {
                left = left +
                    Insider.dom(ELEMENTS.selectedElement).outerWidth() -
                    Insider.dom(ELEMENTS.previewWrapper).width();
            } else if (alignment === 'center') {
                left = left +
                    (Insider.dom(ELEMENTS.selectedElement).outerWidth() / 2) -
                    (Insider.dom(ELEMENTS.previewWrapper).width() / 2);
            }

            var top = Insider.dom(ELEMENTS.selectedElement).offset().top +
                Insider.dom(ELEMENTS.selectedElement).outerHeight() +
                CONFIG.margin;

            Insider.dom(ELEMENTS.previewWrapper).css({
                left: left + 'px',
                top: top + 'px'
            });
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
                productWidth: Insider.dom(ELEMENTS.firstItemBox).outerWidth(),
                productHeight: Insider.dom(ELEMENTS.firstItemBox).outerHeight(),
                productMarginTop: self.helpers.getMarginValue(ELEMENTS.firstItemBox, 'top'),
                productMarginLeft: self.helpers.getMarginValue(ELEMENTS.firstItemBox, 'left'),
                nameSectionMargin: self.helpers.getMarginValue(ELEMENTS.title, 'top'),
                nameSectionHeight: Insider.dom(ELEMENTS.title).outerHeight(),
                showMoreButtonHeight: Insider.dom(ELEMENTS.showMoreButton).outerHeight() || 40
            };

            Insider.dom(ELEMENTS.body).css({
                'width': self.helpers.calculateTemplateWidth(measures) + 'px',
                'max-height': self.helpers.calculateTemplateMaximumHeight(measures) + 'px'
            });
            Insider
                .dom(ELEMENTS.searchResultWrapper + ',' + ELEMENTS.sidebarWrapper + ',' + ELEMENTS.notificationContent)
                .css('height', self.helpers.calculateTemplateHeight(measures) + 'px');
            Insider.dom(ELEMENTS.relatedSearchWrapper).css('width', self.helpers.relatedSearchWidth() + 'px');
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

            if (Insider.dom(ELEMENTS.selectedElement + ' ' + inputSelector).exists()) {
                partnerSearchMainElement = Insider.dom(ELEMENTS.selectedElement);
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
            var clonedSearchInput = clonedSearchWrapper.find(ELEMENTS.input);

            clonedSearchInput.addClass(ELEMENTS.eurekaSearchInputClasses);
            clonedSearchInput.attr('id', ELEMENTS.eurekaSearchInputId);

            if (appendFormat) {
                partnerSearchMainElement.remove();

                Insider.dom(targetElement)[appendFormat](clonedSearchWrapper);
            }
        },

        /**
         * @param {string} query
         * @returns {string}
         */
        validateSearchQuery: function (query) {
            return query.length > 2 ? query : '';
        },

        /**
         * @param {object} response
         * @param {array<object>} response.data
         * @returns {boolean}
         */
        validateAPIResponse: function (response) {
            return typeof response !== 'undefined' && typeof response.data !== 'undefined' && response.data.length > 0;
        },

        /**
         * @returns {boolean}
         */
        isTemplateInitable: function () {
            if (!self.feed.getSearchEndpoint || !self.currency || Insider.dom(ELEMENTS.selectedElement).length < 1) {
                self.helpers.hideTemplate();

                return false;
            }

            return true;
        },

        /**
         * @param {string} appendClass
         * @param {string} searchQuery
         * @returns {void}
         */
        changeSectionTitle: function (appendClass, searchQuery) {
            var searchQueryText = searchQuery.length > 35 ? searchQuery.slice(0, 35) + '...' : searchQuery;

            Insider.dom(eurekaMainWrapperSelector)
                .find(appendClass + ' ' + ELEMENTS.titleSpan)
                .text('Polecane dla ciebie'); /* OPT-58897 */
        },

        /**
         * @returns {void}
         */
        hideTemplate: function () {
            Insider.dom(ELEMENTS.contentWrapper).addClass(ELEMENTS.templateHideClass);
        },

        /**
         * @returns {void}
         */
        showRelatedSearchArea: function () {
            Insider.dom(ELEMENTS.relatedSearchWrapper).removeClass(ELEMENTS.templateHideClass);
        },

        /**
         * @returns {void}
         */
        hideRelatedSearchArea: function () {
            Insider.dom(ELEMENTS.relatedSearchWrapper).addClass(ELEMENTS.templateHideClass);
        },

        /**
         * @returns {void}
         */
        showTemplate: function () {
            Insider.dom(ELEMENTS.contentWrapper).removeClass(ELEMENTS.templateHideClass);

            /* OPT-89097 START */
            topValue = (((((Insider.dom('.genericheaderpage.basepage.page') || {}).nodes || [])[0] || {})
                .offsetHeight || 120) - (((((Insider.dom('.breadcrumb.n04v3-breadcrumb.component-base') || {})
                .nodes || [])[0] || {}).offsetHeight || 0)).toString() + 'px');

            Insider.dom(ELEMENTS.previewWrapper).css('top', topValue);

            Insider.dom('.p-n02v3__mz').addClass('pv-expanded__search');
            /* OPT-89097 END */
        },

        /**
         * @returns {void}
         */
        hideAllSection: function () {
            Insider.dom(ELEMENTS.contentWrapper).addClass(ELEMENTS.templateHideClass);
        },

        /**
         * @returns {void}
         */
        resetShowMoreButtonSettings: function () {
            Insider.dom(ELEMENTS.showMoreButton).attr(showMoreButtonSettings.pageCount, 1);
            Insider.dom(ELEMENTS.showMoreButton + ' ' + ELEMENTS.elementContent).removeClass(CLASSES.disabled);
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

            var isClickedOnTemplate = Insider.dom(eventTargetElement).parents(ELEMENTS.previewWrapper).exists();
            var isTemplateVisible = Insider.dom(eurekaMainWrapperSelector + ':visible').length > 0;
            var isClickedOnAddToCart = Insider.dom(eventTargetElement).parents(ELEMENTS.addToCartButton).exists();

            if ((!isClickedOnTemplate && isTemplateVisible) || isClickedOnAddToCart) {
                self.helpers.hideTemplate();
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
                (measures.productMarginLeft * (CONFIG.numberOfColumns + 1));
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
            return Insider.dom(ELEMENTS.searchResultWrapper).outerWidth() +
                Insider.dom(ELEMENTS.sidebarWrapper).outerWidth();
        },

        /**
         * @returns {boolean}
         */
        sendGoogleAnalyticsEvent: function () {
            if (
                typeof ga !== 'function' ||
                typeof ga.getAll !== 'function' ||
                !CONFIG.isGoogleAnalyticsEnhanceIntegrationActive
            ) {
                return false;
            }

            ga('create', ga.getAll()[0].get('trackingId'));
            ga('require', 'ec');
            ga('set', 'currencyCode', self.currency);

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
         * @param {string} eventName
         * @returns {void}
         */
        googleAnalyticsClickEvent: function (eventName) {
            var clickEventPrefix = 'click.ins-eureka:click:event:ga:' + camp.id;

            Insider.eventManager.once(clickEventPrefix, ELEMENTS.itemBox, function (event) {
                var productId = Insider.dom(event.currentTarget)
                    .find(ELEMENTS.addToCartButton)
                    .attr('ins-product-id') || '';
                var item = Insider.fns.find(viewedProducts, 'item_id', productId)[0] || {};
                var product = this.getFormattedProduct(item);

                ga('ec:addProduct', product);
                ga('ec:setAction', 'click', {
                    list: eventName
                });
                ga('send', 'event', 'UX', 'click', 'Results', {});
            }.bind(this));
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
                position: item.position
            };
        },

        /**
         * @param {string} keyword
         * @returns {void}
         */
        triggerSearch: function (keyword) {
            var searchQuery = self.helpers.validateSearchQuery(keyword); /* OPT-89097 */

            if (searchQuery) {
                self.helpers.hideAllSection();
                self.feed.getDataFromPredictive(searchQuery, '');
                self.helpers.resetShowMoreButtonSettings();
            } else {
                self.helpers.hideRelatedSearchArea();
                self.feed.getUserBasedProducts();
            }
        }
    };

    self.setEventListeners = function () {
        Insider.eventManager
            .off('keydown.' + camp.id, ELEMENTS.searchInput)
            .on('keydown.' + camp.id, ELEMENTS.searchInput, Insider.fns.debounce(function (event) {
                /* OPT-89097 START */
                if (event.keyCode === 13) {
                    window.location = redirectLink + encodeURI(Insider.dom('.p-search-box.p-search-padding').val());
                } else {
                    self.helpers.triggerSearch(Insider.dom(this).val());
                }
                /* OPT-89097 END */

            }, 500));

        Insider.eventManager
            .off('click.ins:eureka:search:related-search:' + camp.id, ELEMENTS.relatedSearchItem)
            .on('click.ins:eureka:search:related-search:' + camp.id, ELEMENTS.relatedSearchItem, function () {
                var searchQuery = Insider.dom(this).text().trim();

                Insider.dom(ELEMENTS.searchInput).val(searchQuery);
                self.helpers.triggerSearch(searchQuery);
            });

        if (CONFIG.isOnAPISide) {
            Insider.eventManager
                .off('focus.ins:eureka:search:user:based:' + camp.id, ELEMENTS.searchInput)
                .on('focus.ins:eureka:search:user:based:' + camp.id, ELEMENTS.searchInput, function () {
                    var searchQuery = Insider.dom(this).val();

                    if (searchQuery === '') {
                        self.helpers.hideRelatedSearchArea();
                        self.feed.getUserBasedProducts();
                    }
                });

            Insider.eventManager
                .off(
                    'click.ins:eureka:show:more:button:' + camp.id,
                    ELEMENTS.showMoreButton + ' ' + ELEMENTS.elementContent + ':not(".ins-disabled")'
                )
                .on(
                    'click.ins:eureka:show:more:button:' + camp.id,
                    ELEMENTS.showMoreButton + ' ' + ELEMENTS.elementContent + ':not(".ins-disabled")',
                    function () {
                        var searchQuery = Insider.dom(ELEMENTS.searchInput).val();

                        self.feed.prepareMoreProductsToShow(searchQuery);
                    }
                );

            Insider.eventManager
                .off(CONFIG.filterSelection + '.ins:eureka:category:name:click:' + camp.id, ELEMENTS.categoryName)
                .on(
                    CONFIG.filterSelection + '.ins:eureka:category:name:click:' +
                    camp.id,
                    ELEMENTS.categoryName,
                    function () {
                        var categoryName = Insider.dom(this).text().trim();
                        var searchQuery = Insider.dom(ELEMENTS.searchInput).val();

                        Insider.dom(ELEMENTS.categoryName).removeClass(CLASSES.selectedCategory);

                        Insider.dom(this).addClass(CLASSES.selectedCategory);

                        self.feed.getCategoriesProducts(searchQuery, categoryName);
                    }
                );

            Insider.eventManager
                .off('click.ins:eureka:add:to:cart:' + camp.id, ELEMENTS.addToCartButton)
                .on('click.ins:eureka:add:to:cart:' + camp.id, ELEMENTS.addToCartButton, function () {
                    var productId = Insider.dom(this).attr('ins-product-id');

                    /* OPT-51960 STARTS */
                    var payload = {
                        product: (viewedProducts || []).find(function (viewProduct) {
                            return (viewProduct || {}).item_id === productId;
                        }),
                    };

                    if (productId && payload) {
                        Insider.systemRules.call('spAddToCart').addToBasket(productId, undefined, payload);
                    }
                    /* OPT-51960 ENDS */
                });

            Insider.eventManager
                .off('click.' + eurekaMainWrapperSelector)
                .on('click.' + eurekaMainWrapperSelector, self.helpers.controlDomClicks);

            /* Insider.eventManager
                 .off('scroll.' + eurekaMainWrapperSelector)
                 .on('scroll.' + eurekaMainWrapperSelector, self.helpers.hideTemplate);*/

            Insider.eventManager
                .off('resize.' + eurekaMainWrapperSelector)
                .on('resize.' + eurekaMainWrapperSelector, self.init);
        } else {
            self.helpers.hideRelatedSearchArea();
            self.feed.getUserBasedProducts();
        }

        /* OPT-85191 START */
        Insider.dom(ELEMENTS.previewWrapper).css('top', topValue); /* OPT-89097 */

        Insider.eventManager.once('mousedown.ins:eureka:events:85191',
            '.pv-icon-search, .p-close.p-square, .p-n02v3__m2bg.p-n02v3__miconbg', function (event) {
                var eventTarget = (event._originalTarget || {}).className || '';

                if (eventTarget.indexOf('pv-icon-search') > -1) {
                    event.preventDefault();
                } else if (eventTarget.indexOf('p-close p-square') > -1) {
                    Insider.dom(ELEMENTS.previewWrapper).css('top', topValue); /* OPT-89097 */

                    self.helpers.hideTemplate();
                } else if (eventTarget.indexOf('p-n02v3__m2bg p-n02v3__miconbg') > -1) {
                    self.helpers.hideTemplate();
                }
            });
        /* OPT-85191 END */
    };

    self.init = function () {
        if (!self.helpers.isTemplateInitable()) {
            return false;
        }

        self.helpers.setTemplateCss();

        self.helpers.setPosition();

        self.helpers.hideTemplate();

        Insider.dom(ELEMENTS.previewWrapper).css('opacity', 'unset'); /* OPT-85191 */

        self.helpers.manipulatePartnerSearchInput();

        // Prevent events while initialize
        setTimeout(function () {
            self.setEventListeners();
        }, 2 * 1000);
    };

    self.init();

    Insider.eventManager.on('framelessInited' + camp.id, self.init);
})({});

/* OPT-60218 START */
var redirectLink = 'https://www.philips.pl/c-w/search.html#q=';

typeof jQuery === 'function' && $('.p-icon-search.p-search').click(function (event) {
    event.stopImmediatePropagation(); /* OPT-89097 */

    window.location = redirectLink + encodeURI(Insider.dom('.p-search-box.p-search-padding').val());
});
/* OPT-60218 END */
