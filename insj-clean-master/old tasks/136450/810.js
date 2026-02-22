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
    var currencyRule = getCurrencyRule(currency) || {};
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
    var eurekaMainWrapperSelector = '.ins-preview-wrapper-' + camp.id + ' .ins-mobile-eureka-main-wrapper';
    var ELEMENTS = {
        eurekaSearchInputClasses: 'insider-search ins-edit-mode-active',
        eurekaSearchInputId: 'insider-search-input',
        searchResultWrapper: eurekaMainWrapperSelector + ' .ins-mobile-search-result-wrapper',
        searchWrapper: '.ins-mobile-search-result-wrapper',
        eurekaSearchInput: '.insider-search.ins-edit-mode-active',
        selectedElement: camp.locationConfig.relativePosition.element + ':visible',
        firstItemBox: '.ins-mobile-eureka-box-item:first',
        itemBox: '.ins-mobile-eureka-box-item',
        body: eurekaMainWrapperSelector + ' .ins-mobile-eureka-body',
        searchInput: '.insider-search',
        relatedSearchItem: eurekaMainWrapperSelector + ' li.ins-related-search-item',
        closeButton: '.ins-eureka-close-button-wrapper',
        onPageSearchInput: '.ins-dynamic-input'
    };
    var CLASSES = {
        allowScroll: 'ins-allow-scroll',
        lockScreen: 'ins-lock-screen',
        iconOverlay: 'ins-icon-overlay',
        body: 'body',
        head: 'head',
        styleSheet: 'ins-eureka-style-sheet-' + camp.id
    };
    var CONFIG = {
        searchBaseUrl: 'https://search.api.useinsider.com/search/v1',
        isOnAPISide: camp.id !== 0,
        marginTop: 10,
        defaultSearchQuery: 'recommended products for you',
        numberOfRows: 4,
        numberOfColumns: Number('#{{Layout Columns}}'),
        isRelatedSearchActive: '#{{Related Searches}}' === 'block',
        extraProduct: 1,
        initialHeight: window.outerHeight,
    };
    var eventNameSpaces = {
        keyDown: 'keydown.' + camp.id,
        click: 'click.ins:eureka:search:related-search:' + camp.id,
        inputTouchStart: 'touchstart.ins:eureka:search:user:based:' + camp.id,
        wrapperTouchStart: 'touchstart.ins:touch:start:eureka:' + camp.id,
        touchEnd: 'touchend.ins:touch:end:eureka:' + camp.id,
        closeButtonClick: 'click.ins:eureka:close:button:' + camp.id,
        orientationchange: 'orientationchange.ins:eureka:orientationchange:' + camp.id
    };
    var userBasedConfig = {
        isRequestSent: false,
        products: [],
        showedProductsNumber: CONFIG.numberOfRows,
        numberOfProducts: CONFIG.numberOfColumns === 2 ?
            CONFIG.numberOfRows : CONFIG.numberOfRows + CONFIG.extraProduct
    };
    var settings = {
        eurekaMainWrapperSelector: eurekaMainWrapperSelector,
        previewWrapper: '.ins-preview-wrapper-' + camp.id,
        contentWrapper: '.ins-content-wrapper-' + camp.id,
        notificationContent: '.ins-notification-content-' + camp.id,
        searchResultWrapper: eurekaMainWrapperSelector + ' .ins-mobile-search-result-wrapper',
        templateHideClass: 'ins-eureka-hide',
        firstItemBox: '.ins-mobile-eureka-box-item:first',
        itemBox: '.ins-mobile-eureka-box-item',
        title: '.ins-mobile-title-container',
        eurekaBody: eurekaMainWrapperSelector + ' .ins-mobile-eureka-body',
        addToCartButton: '.ins-add-to-cart-wrapper',
        titleSpan: '.ins-eureka-section-title span',
        percentageIcon: '.ins-percentage-icon',
        productBox: '.ins-product-box',
        imageBox: '.ins-image-box',
        productName: '.ins-product-name-text',
        productCategory: '.ins-product-category-text',
        productPrice: '.ins-product-price',
        productOriginalPrice: '.ins-product-original-price',
        discountBadgeContainer: '.ins-discount-badge-container',
        discountPercentage: '.ins-discount-percentage',
        relatedSearchWrapper: eurekaMainWrapperSelector + ' .ins-mobile-related-searches-wrapper',
        relatedSearchList: eurekaMainWrapperSelector + ' ul.ins-mobile-related-searches-list',
        relatedSearchItem: eurekaMainWrapperSelector + ' li.ins-related-search-item',
        adjustBodyHeight: 'ins-adjust-body-height',
        adjustProductHeight: 'ins-adjust-product-height',
        lockScreen: 'ins-lock-screen',
        body: 'body',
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
        maxResultCount: CONFIG.numberOfRows,
        pageCount: 'ins-page-count',
    };

    var searchType = { userBased: 'userBased', searchApi: 'searchApi' };
    var pageSettings = { maxPageCount: 1, pageCount: 1 };
    var touchValues = { swipeValue: 0, scrollValue: 0 };
    var eurekaEventsHelper = eurekaEvents(settings);

    self.feed = {
        /**
         * @param {string} searchQuery
         * @returns {void}
         */
        getDataFromPredictive: function (searchQuery) {
            self.feed.generateTemplateByPredictiveData({
                endpoint: eurekaEventsHelper.getSearchEndpoint(searchQuery, pageSettings.pageCount),
                query: searchQuery,
                section: ELEMENTS.searchResultWrapper,
                type: searchType.searchApi
            });
        },

        /**
         * @param {object} response
         * @param {array<object>} response.data
         * @param {number} response.maxPageCount
         * @param {object} settings
         * @param {string} settings.endpoint
         * @param {string} settings.query
         * @param {string} settings.section
         * @param {string} settings.type
         * @returns {void}
         */
        generateTemplateByPredictiveData: function (settings) {
            eurekaEventsHelper.sendRequest(
                settings.endpoint,
                function (response) {
                    if (eurekaEventsHelper.validateAPIResponse(response)) {
                        var data = response.data;

                        if (settings.type === searchType.userBased) {
                            userBasedConfig.products = response.data;
                            data = response.data.slice(0, userBasedConfig.numberOfProducts);
                        } else if (settings.type === searchType.searchApi) {
                            pageSettings.maxPageCount = response.maxPageCount;

                            if (CONFIG.isRelatedSearchActive) {
                                eurekaEventsHelper.getRelatedSearchFromSearchResponse(response);
                            }
                        }

                        if (!CONFIG.isOnAPISide) {
                            data = data.map(function (product) {
                                product.url = 'javascript:void(0);';

                                return product;
                            });
                        }

                        eurekaEventsHelper.generateProductHtml(settings.section, data, settings.query);
                        eurekaEventsHelper.showTemplate();

                        Insider.dom(CLASSES.body).addClass(CLASSES.lockScreen);
                    } else {
                        eurekaEventsHelper.hideTemplate();
                    }
                }
            );
        },

        /**
         * return {boolean | void}
         */
        getUserBasedProducts: function () {
            if (userBasedConfig.isRequestSent) {
                eurekaEventsHelper.generateProductHtml(
                    ELEMENTS.searchResultWrapper,
                    userBasedConfig.products.slice(0, userBasedConfig.numberOfProducts),
                    CONFIG.defaultSearchQuery
                );
            } else {
                self.feed.generateTemplateByPredictiveData({
                    endpoint: eurekaEventsHelper.getUserBasedEndpoint(),
                    query: CONFIG.defaultSearchQuery,
                    section: ELEMENTS.searchResultWrapper,
                    type: searchType.userBased
                });

                userBasedConfig.isRequestSent = true;
            }
        },

        /**
         * @param {string} searchQuery
         * @param {string} type
         * @returns {void}
         */
        getMoreProductsToShow: function (searchQuery, type) {
            var productsToShow = userBasedConfig.showedProductsNumber + userBasedConfig.numberOfProducts;
            var products = (userBasedConfig.products || []).slice(userBasedConfig.showedProductsNumber, productsToShow);

            if (type === searchType.searchApi) {
                eurekaEventsHelper.sendRequest(
                    eurekaEventsHelper.getSearchEndpoint(searchQuery, pageSettings.pageCount),
                    function (response) {
                        if (eurekaEventsHelper.validateAPIResponse(response)) {
                            eurekaEventsHelper.generateMoreProductsHtml(response.data);
                        } else {
                            eurekaEventsHelper.hideTemplate();
                        }
                    }
                );
            } else {
                userBasedConfig.showedProductsNumber = productsToShow;

                eurekaEventsHelper.generateMoreProductsHtml(products);
            }

            Insider.dom(ELEMENTS.body).addClass(CLASSES.allowScroll);
            Insider.dom(ELEMENTS.body).scrollTop(
                Insider.dom(ELEMENTS.itemBox).length *
                (Insider.dom(ELEMENTS.firstItemBox).height() + CONFIG.marginTop)
            );
        },

        /**
         * @param {string} searchQuery
         * @returns {void}
         */
        prepareMoreProductsToShow: function (searchQuery) {
            if (searchQuery) {
                if(pageSettings.pageCount !== pageSettings.maxPageCount) {
                    var pageCount = pageSettings.pageCount;

                    pageSettings.pageCount = ++pageCount;

                    self.feed.getMoreProductsToShow(searchQuery, searchType.searchApi);
                }
            } else {
                self.feed.getMoreProductsToShow(CONFIG.defaultSearchQuery, searchType.userBased);
            }
        }
    };

    self.helpers = {
        /**
         * @returns {boolean}
         */
        isTemplateInitable: function () {
            // @TODO: v2 check will be removed with this task -> SD-63172
            if (
                !eurekaEventsHelper.getSearchEndpoint
                || !self.currency
                || (Insider.dom(ELEMENTS.selectedElement).length < 1 && !eurekaEventsHelper.isABV2())
            ) {
                eurekaEventsHelper.hideTemplate();

                return false;
            }

            return true;
        },

        /**
         * @returns {boolean}
         */
        manipulatePartnerSearchInput: function () {
            Insider.dom(ELEMENTS.eurekaSearchInput).removeClass(ELEMENTS.eurekaSearchInputClasses);

            var targetElement = '';
            var appendFormat = '';
            var inputSelector = 'input[type=text],input[type=search]';
            var partnerSearchMainElement = Insider.dom(ELEMENTS.selectedElement);
            var isInputSearchExists = Insider.dom(ELEMENTS.selectedElement + ' ' + inputSelector).exists();
            var searchIconType = { input: false, icon: false };

            if (isInputSearchExists) {
                searchIconType.input = true;
            } else if (Insider.dom(ELEMENTS.selectedElement).children().length > 0 && !isInputSearchExists) {
                searchIconType.icon = true;
            } else {
                if (!eurekaEventsHelper.isABV2()) {
                    Insider.eventManager.dispatch('eureka:position:error');

                    return false;
                }
            }

            Insider.eventManager.dispatch('eureka:position:success');

            if (partnerSearchMainElement.parent().length > 0) {
                targetElement = partnerSearchMainElement.parent();
                appendFormat = 'prepend';
            }

            var clonedSearchWrapper = Insider.dom(partnerSearchMainElement).clone();

            if (searchIconType.input) {
                var clonedSearchInput = clonedSearchWrapper.find(inputSelector);

                clonedSearchInput.addClass(ELEMENTS.eurekaSearchInputClasses);
                clonedSearchInput.attr('id', ELEMENTS.eurekaSearchInputId);
            } else if (searchIconType.icon) {
                clonedSearchWrapper.append('<div class="' + CLASSES.iconOverlay + '"></div>');

                self.helpers.resetIconElements();
            }

            if (appendFormat) {
                partnerSearchMainElement.remove();

                Insider.dom(targetElement)[appendFormat](clonedSearchWrapper);
            }
        },

        /**
         * @returns {number}
         */
        getScrollTopValue: function () {
            return Insider.dom(ELEMENTS.body).scrollTop();
        },

        /**
         * @param {string} keyword
         * @returns {void}
         */
        triggerSearch: function (keyword) {
            var searchQuery = eurekaEventsHelper.validateSearchQuery(keyword);

            if (searchQuery) {
                pageSettings.pageCount = 1;

                eurekaEventsHelper.hideAllSection();
                self.feed.getDataFromPredictive(searchQuery);
            } else {
                eurekaEventsHelper.manageRelatedSearchAreaVisibility(true);
                self.feed.getUserBasedProducts();
            }
        },

        /**
         * @@param {Event} event
         * @returns {boolean}
         */
        isEndOfThePage: function (event) {
            return event.changedTouches[0].clientX > touchValues.swipeValue &&
                touchValues.scrollValue === self.helpers.getScrollTopValue();
        },

        /**
         * @returns {void}
         */
        resetIconElements: function () {
            Insider.dom('.' + CLASSES.styleSheet).remove();
            Insider.dom('.' + CLASSES.iconOverlay).remove();
        },

        /**
         * @returns {void}
         */
        addStyleSheet: function () {
            var inputSelector = '#' + ELEMENTS.eurekaSearchInputId;

            Insider.dom(CLASSES.head)
                .append('<style Class="' + CLASSES.styleSheet + '">' +
                    '.' + CLASSES.lockScreen + ' { overflow: hidden !important; height: 100% !important;} ' +
                    '.' + CLASSES.iconOverlay + '{height: 100%; width: 100%; position: absolute;' +
                    ' z-index: 99999; top: 0;}' + inputSelector +
                    ' {position: relative !important;}</style>');
        },

        /**
         * @param {number} height
         * @returns {void}
         */
        setNotifcationContentHeight: function (height) {
            if (CONFIG.isOnAPISide) {
                Insider.dom(settings.notificationContent).height(height);
            }
        }
    };

    self.setEventListeners = function () {
        if (CONFIG.isOnAPISide) {
            Insider.eventManager.once(eventNameSpaces.click, ELEMENTS.relatedSearchItem, function () {
                var searchQuery = Insider.dom(this).text().trim();

                Insider.dom(ELEMENTS.onPageSearchInput).val(searchQuery);

                self.helpers.triggerSearch(searchQuery);
            });

            Insider.eventManager
                .once(
                    eventNameSpaces.inputTouchStart,
                    '.' + CLASSES.iconOverlay + ' ,#' + ELEMENTS.eurekaSearchInputId,
                    Insider.fns.debounce(function () {
                        eurekaEventsHelper.manageRelatedSearchAreaVisibility(true);
                        self.feed.getUserBasedProducts();
                    }, 100)
                );

            Insider.eventManager
                .once(
                    eventNameSpaces.wrapperTouchStart,
                    ELEMENTS.searchResultWrapper,
                    Insider.fns.debounce(function (event) {
                        touchValues.swipeValue = event.changedTouches[0].clientX;
                        touchValues.scrollValue = self.helpers.getScrollTopValue();
                    }, 100)
                );

            Insider.eventManager
                .once(eventNameSpaces.touchEnd, ELEMENTS.searchResultWrapper, Insider.fns.debounce(function (event) {
                    if (self.helpers.isEndOfThePage(event)) {
                        var searchQuery = Insider.dom(ELEMENTS.onPageSearchInput).val();

                        self.feed.prepareMoreProductsToShow(searchQuery);
                    }
                }, 100));

            Insider.eventManager.once(eventNameSpaces.orientationchange, window, function () {
                CONFIG.initialHeight = window.outerHeight;

                self.helpers.setNotifcationContentHeight(CONFIG.initialHeight);
            });
        } else {
            eurekaEventsHelper.manageRelatedSearchAreaVisibility(true);

            self.feed.getUserBasedProducts();
        }

        Insider.eventManager
            .once(eventNameSpaces.keyDown, ELEMENTS.onPageSearchInput, Insider.fns.debounce(function () {
                self.helpers.triggerSearch(Insider.dom(this).val());
            }, 1000));

        Insider.eventManager
            .once(eventNameSpaces.closeButtonClick, ELEMENTS.closeButton, eurekaEventsHelper.hideTemplate);
    };

    self.init = function () {
        if (!self.helpers.isTemplateInitable()) {
            return false;
        }

        self.helpers.setNotifcationContentHeight(CONFIG.initialHeight);

        eurekaEventsHelper.hideTemplate();

        self.helpers.manipulatePartnerSearchInput();
        self.helpers.addStyleSheet();

        setTimeout(self.setEventListeners, 1000);
    };

    self.init();

    Insider.eventManager.on('framelessInited' + camp.id, self.init);
})({});
