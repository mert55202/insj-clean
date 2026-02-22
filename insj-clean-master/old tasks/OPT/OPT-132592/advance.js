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
var COMMON = {
    eurekaMainWrapperSelector: '.ins-preview-wrapper-' + camp.id + ' .ins-eureka-main-wrapper',
};
var templateConfig = {
    CONFIG: {
        locale: Insider.systemRules.call('getLocale'),
        isMobile: true,
        campaign: camp,
        maxResultCount: 6,
        isOnAPISide: camp.id !== 0,
        isOnPreviewTab: camp.id === 0 && typeof window.ActionBuilder === 'undefined',
        isOnDesignTab: camp.id === 0 && typeof window.ActionBuilder !== 'undefined',
        templateMargin: 15,
        searchResultPadding: 48,
        noResultImageHeight: 208,
        paginationHeight: 32,
        maxVisibleRowCount: 2,
        numberOfRows: 3,
        numberOfColumns: 2,
        productWidth: Number('#{{Product Area.Width}') || 150,
        productHeight: Number('#{{Product Area.Height}}') || 290,
        templateAlignment: '#{{Template Alignment}}',
        resultPageSectionTitle: '@SuccessHeader',
        defaultPageSectionTitle: '@RecommendationHeader',
        sidebarWidth: Number('#{{Sidebar Width}}'),
        titleHeight: 24,
        appendProduct: false,
        isProductLoading: false,
        defaultStateConfig: {
            isRequestSent: false,
            products: [],
            categoryNames: ['Facet 1', 'Facet 2', 'Facet 3', 'Facet 4', 'Facet 5'],
            brandNames: ['Facet 1', 'Facet 2', 'Facet 3', 'Facet 4', 'Facet 5'],
            partnerResources: {},
        },
        appliedFiltersMap: {},
        sortingType: 'Relevancy',
        currentPage: 1,
        rowGap: 8,
        columnGap: 16,
        templateCornerOffset: 10,
        isPaginationActive: false,
        isLoadMoreActive: true,
        scrollableAggregations: ['category', 'brand_name'],
        isGAEnhanceIntegrationActive: '#{{GA Enhanced Integration}}' === 'true',
        badgeStatus: '#{{Discount Badge}}' === 'block',
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        clonedDefaultFacetList: {},
        scrollableFacets: {},
        isDictionaryLoaded: false,
        appliedFiltersMapCache: {},
        aggregations: [],
 isSearchAsYouTypeActive: '#{{Search As You Type}}' === 'true',
    },
    CLASSES: {
        active: 'active',
        show: 'show',
        bold: 'ins-bold',
        hide: 'ins-eureka-hide',
        disabled: 'ins-disabled',
        disabledSeparator: 'ins-disabled-seperator',
        activeSliderPage: 'ins-active-slide',
        invalidInput: 'ins-invalid-input',
        caretDown: 'fa-caret-down',
        caretUp: 'fa-caret-up',
        angleLeft: 'fa fa-angle-left',
        invisible: 'invisible',
        scrollEnabled: 'ins-scroll-enabled',
        displayNone: 'ins-display-none',
        facetShowMoreClick: 'ins-facet-show-more-click',
        searchInput: 'insider-search ins-edit-mode-active',
        lockScreen: 'ins-lock-screen',
        styleSheet: 'ins-eureka-style-sheet-' + camp.id,
        iconOverlay: 'ins-icon-overlay',
        head: 'head',
        transparentOverlay: 'ins-transparent-overlay',
        usedFacet: 'ins-used-facet',
        clonedFacet: 'ins-cloned-facet',
    },
    ELEMENTS: {
        closeTemplateButton: '.ins-back-button-wrapper',
        searchButton: '.ins-search-button-wrapper',
        scrollableArea: '.ins-scrollable-area',
        scrollableResults: '#ins-scrollable-results',
        clearInputButton: '.ins-clear-input',
        filterButton: '.ins-filter-button',
        sortingButton: '.ins-sort-button',
        pageCloseButton: '.ins-page-close-button-wrapper',
        filterPage: COMMON.eurekaMainWrapperSelector + ' #ins-slide-page-3',
        sortingPage: COMMON.eurekaMainWrapperSelector + ' #ins-slide-page-4',
        applyButton: '.ins-apply-button',
        eurekaMainWrapperSelector: COMMON.eurekaMainWrapperSelector,
        previewWrapper: '.ins-preview-wrapper-' + camp.id,
        contentWrapper: '.ins-content-wrapper-' + camp.id,
        notificationContent: '.ins-notification-content-' + camp.id,
        searchResultWrapper: COMMON.eurekaMainWrapperSelector + ' .ins-search-result-wrapper',
        resultWrapper: '.ins-search-result-wrapper',
        sidebarFilter: '.ins-sidebar-filters-wrapper',
        noResultImage: '.no-result-container',
        firstItemBox: '.ins-eureka-box-item:first',
        itemBox: '.ins-eureka-box-item',
        title: '.section-title-container',
        eurekaBody: '.ins-eureka-body',
        addToCartButton: '.ins-add-to-cart-wrapper',
        sectionTitle: '.ins-eureka-section-title',
        percentageIcon: '.ins-percentage-icon',
        productBox: '.ins-product-box',
        discountBadge: '.ins-discount-badge',
        imageBox: '.ins-image-box',
        upArrow: '.fa-caret-up',
        productName: '.ins-product-name-text',
        productCategory: '.ins-product-category-text',
        productPrice: '.ins-product-price',
        productOriginalPrice: '.ins-product-discount',
        discountBadgeContainer: '.ins-discount-badge-container',
        discountPercentage: '.ins-discount-percentage',
        adjustProductHeight: 'ins-adjust-product-height',
        lockScreen: 'ins-lock-screen',
        loadingContainer: COMMON.eurekaMainWrapperSelector + ' .ins-loading-container',
        body: COMMON.eurekaMainWrapperSelector + ' .ins-eureka-body',
        maxRecommendationResultCount: 48,
        discountType: '#{{Discount Type}}',
        pageCount: 'ins-page-count',
        eurekaSearchInputId: 'insider-search-input',
        eurekaSearchInput: '.insider-search.ins-edit-mode-active',
        selectedElement: (camp.locationConfig.relativePosition || {}).element || '#template-container',
        searchInput: '.insider-search',
        dynamicSearchInput: '.ins-dynamic-input',
        sidebarWrapper: COMMON.eurekaMainWrapperSelector + ' .ins-sidebar-filters-wrapper',
        elementContent: '.ins-element-content',
        editableElement: '.ins-editable',
        input: 'input',
        span: 'span',
        active: '.active',
        facetItem: '.ins-facet-item',
        collapseButton: '.ins-facet-collapse-button',
        clearAllButton: '.ins-facet-clear-all-button',
        listButton: '.ins-facet-item-list',
        checkboxButton: '.ins-facet-item-checkbox-row',
        rangeButton: '.ins-facet-item-range-row',
        rangeGroup: '.ins-facet-item-range-groups',
        rangeCheckbox: '#ins-range-checkbox',
        toggleButton: '.ins-toggle-action',
        toggleRow: '.ins-toggle-row',
        toggleCheckbox: '#ins-toggle-checkbox',
        sliderNextButton: '.ins-slider-input-container .ins-slider-next-button-container',
        inputPrefix: '.ins-input-prefix',
        ratingButton: '.ins-rating-row',
        sortButton: '.ins-sort-button',
        sortButtonText: '.ins-sort-button .ins-element-content',
        itemsPerPageButton: '.ins-items-per-page .ins-dropdown-container .ins-dropdown-button',
        dropdownButton: '.ins-dropdown-button',
        sortingDropdownWrapper: '.ins-sorting-wrapper',
        itemsPerPageDropdownWrapper: '.ins-items-per-page .ins-dropdown-wrapper',
        dropdownItem: '.ins-sorting-item',
        dropdownText: '.ins-dropdown-text',
        sortDropdownItem: '.ins-sorting-item',
        itemsPerPageDropdownItem: '.ins-items-per-page .ins-dropdown-item',
        facetSearch: '.ins-facet-search-input',
        appliedFiltersContainer: '.ins-applied-filters-container',
        appliedFilterChip: '.ins-facet-checkbox-chip',
        facetDescription: '.ins-facet-item-description',
        facetCounter: '.ins-counter',
        counterWrapper: '.ins-wrap-counter',
        appliedFilterClose: '.ins-facet-clear-cross',
        showMoreButton: '.ins-facet-show-more-button',
        showMoreButtonContainer: '.ins-facet-show-more-button-container',
        pageButton: '.ins-page-button',
        pageNavButton: '.ins-page-nav-button',
        paginationSeparator: '.ins-pagination-separator',
        paginationDots: '.ins-three-dots',
        listGroups: '.ins-facet-item-list-groups',
        dropdown: '.ins-dropdown',
        dropdownContent: '.ins-dropdown-wrapper',
        checkboxGroups: '.ins-facet-item-checkbox-groups',
        checkboxItemWrapper: 'ins-facet-item-checkbox-row-wrapper',
        checkboxInput: '#ins-facet-checkbox',
        facetSlider: '.ins-facet-item-slider-container',
        facetRating: '.ins-facet-item-rating-container',
        facetItemTitle: '.ins-facet-item-label-text',
        facetLabelWrapper: '.ins-facet-item-label-wrapper',
        paginationContainer: '.ins-pagination-container',
        pagination: '.ins-pagination',
        redirectionText: '.ins-eureka-redirection-text',
        redirectionWrapper: '.section-redirection-wrapper',
        itemsPerPage: '.ins-items-per-page',
        facetsList: '.ins-facets-list',
        facetItemLabel: '.ins-facet-item-label',
        appliedFilterGroup: '.ins-applied-filter-group',
        sliderElementMin: '.ins-draggable-slider .ins-slider-thumb-min',
        sliderElementMax: '.ins-draggable-slider .ins-slider-thumb-max',
        sliderProgress: '.ins-draggable-slider .ins-sliders-progress',
        draggableSlider: '.ins-draggable-slider',
        sliderInputContainer: '.ins-slider-input-container',
        sliderInput: '.ins-slider-input',
        noResultTextContainer: '.no-result-text-container',
        searchbarContainer: '.ins-facet-search-container',
        productLoader: '.ins-product-loader',
        ratingRadio: '#ins-rating-radio',
        appliedFilterName: '.applied-filter-name',
        appliedFilterValues: '.applied-filter-values',
        scrollEnabled: '.ins-scroll-enabled',
        defaultListButton: '#ins-slide-page-0 .ins-facet-item-list',
        resultListButton: '#ins-slide-page-3 .ins-facet-item-list',
        noResultListButton: '#ins-slide-page-2 .ins-facet-item-list',
        sliderPages: COMMON.eurekaMainWrapperSelector + ' .ins-slider-page',
        defaultPage: COMMON.eurekaMainWrapperSelector + ' #ins-slide-page-0',
        resultPage: COMMON.eurekaMainWrapperSelector +  ' #ins-slide-page-1',
        noResultPage: COMMON.eurekaMainWrapperSelector +  ' #ins-slide-page-2',
        activeState: COMMON.eurekaMainWrapperSelector + ' .ins-slider-page.ins-active-slide',
    },
    ATTRIBUTES: {
        productId: 'ins-product-id',
        product: 'ins-product',
    },
    EVENTS: {
        keydown: 'keydown.ins:eureka:search:bar:' + camp.id,
        searchInputClick: 'ins:eureka:search:input:' + camp.id,
        showMoreClick: 'ins:eureka:show:more:button:' + camp.id,
        addToCartClick: 'ins:eureka:add:to:cart:' + camp.id,
        collapseClick: 'ins:eureka:collapse:button:' + camp.id,
        clearAllClick: 'ins:eureka:clearAll:button:' + camp.id,
        listClick: 'ins:eureka:list:click:' + camp.id,
        defaultListClick: 'ins:eureka:default:list:click:' + camp.id,
        resultListClick: 'ins:eureka:result:list:click:' + camp.id,
        noResultListClick: 'ins:eureka:no:result:list:click:' + camp.id,
        checkboxClick: 'ins:eureka:checkbox:click:' + camp.id,
        facetSearch: 'keyup.ins:eureka:facet:search:' + camp.id,
        toggleClick: 'click.ins:eureka:toggle:click:' + camp.id,
        rangeClick: 'ins:eureka:range:click:' + camp.id,
        sliderNextButton: 'ins:eureka:slider:next:button:' + camp.id,
        sliderProgress: 'input.ins:eureka:slider:progress:' + camp.id,
        ratingClick: 'ins:eureka:rating:click:' + camp.id,
        sortClick: 'ins:eureka:sort:click:' + camp.id,
        itemsPerPageClick: 'ins:eureka:items:per:page:click:' + camp.id,
        sortingItemClick: 'ins:eureka:sorting:item:click:' + camp.id,
        itemsPerPageItemClick: 'ins:eureka:items:per:page:item:click:' + camp.id,
        appliedFilterCloseClick: 'ins:eureka:applied:filter:close:click:' + camp.id,
        pageClick: 'ins:eureka:page:click:' + camp.id,
        sliderInput: 'input.ins:eureka:slider:input:' + camp.id,
        pageNavClick: 'ins:eureka:page:nav:click:' + camp.id,
        searchResultScroll: 'scroll.ins:eureka:search:result:scroll:' + camp.id,
        checkboxScroll: 'scroll.ins:checkbox:create:item:' + camp.id,
        scrollableAreaScroll: 'scroll.ins:eureka:search:result:scroll:' + camp.id,
        resize: 'resize.ins:eureka-window' + camp.id,
        click: 'click.ins:eureka-click' + camp.id,
        closeTemplateClick: 'ins:eureka:close:template:click:' + camp.id,
        searchButtonClick: 'ins:eureka:search:button:click:' + camp.id,
        clearInputClick: 'ins:eureka:clear:input:click:' + camp.id,
        filterButtonClick: 'ins:eureka:filter:button:click:' + camp.id,
        sortingButtonClick: 'ins:eureka:sorting:button:click:' + camp.id,
        pageCloseClick: 'ins:eureka:page:close:click:' + camp.id,
        applyClick: 'ins:eureka:apply:click:' + camp.id,
        dynamicSearchKeyup: 'keyup.ins:eureka:dynamic:search:text:' + camp.id,
        sliderFacetInput: 'input.ins:eureka:slider:facet:input:' + camp.id,
        sliderFocusOut: 'focusout.ins:eureka:slider:focusout:' + camp.id,
    },
};

var templateInit = function () {
    var Eureka = new Insider.campaign.eureka(templateConfig);

    Eureka.init();
};

if (Insider.fns.isUndefined(Insider.campaign.eureka)) {
    Insider.request.script({
        charset: 'UTF-8',
        src: Insider.__external.EITRI_URL + 'ins-eureka.js',
        success: templateInit,
    });
} else {
    templateInit();
}

Insider.eventManager.once('framelessInited' + camp.id, templateInit);









