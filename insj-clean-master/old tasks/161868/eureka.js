var COMMON = {
    eurekaMainWrapperSelector: '.ins-preview-wrapper-' + camp.id + ' .ins-eureka-main-wrapper',
    maxResultCount: 1 * Number('#{{Columns}}'),
};

var templateConfig = {
    CONFIG: {
        suggestionLayout: { width: 0, top: 0, left: 0 },
        isSuggestionActive: '#{{Search Suggestions}}' === 'block',
        locale: Insider.systemRules.call('getLocale'),
        campaign: camp,
        maxResultCount: COMMON.maxResultCount,
        isOnAPISide: camp.id !== 0,
        isOnPreviewTab: camp.id === 0 && typeof window.ActionBuilder === 'undefined',
        isOnDesignTab: camp.id === 0 && typeof window.ActionBuilder !== 'undefined',
        templateMargin: 15,
        searchResultPadding: 48,
        noResultImageHeight: 208,
        paginationHeight: 32,
        maxVisibleRowCount: 1,
        numberOfRows: 1,
        numberOfColumns: Number('#{{Columns}}'),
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
        isPaginationActive: '#{{Product Showcase}}' === 'pagination',
        isLoadMoreActive: '#{{Product Showcase}}' === 'load more',
        scrollableAggregations: ['category', 'brand_name'],
        isGAEnhanceIntegrationActive: '#{{GA Enhanced Integration}}' === 'true',
        badgeStatus: '#{{Discount Badge}}' === 'block',
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        clonedDefaultFacetList: {},
        scrollableFacets: {},
        isDictionaryLoaded: false,
        aggregations: [],
        ratingStatus: '#{{Rating}}' === 'flex',
        maximumRating: '#{{Maximum Rating}}',
        ratingFilledState: '#{{Filled State}}',
        ratingEmptyState: '#{{Empty State}}',
        ratingSize: '#{{Rating Size}}',
    },
    CLASSES: {
        suggestionInvisible: 'ins-suggestion-invisible',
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
        transparentOverlay: 'ins-transparent-overlay',
        usedFacet: 'ins-used-facet',
        clonedFacet: 'ins-cloned-facet',
        ButtonShow: 'ins-show-button'
    },
    ELEMENTS: {
        suggestionItem: '.ins-suggestion-item',
        suggestionWrapper: '.ins-eureka-suggestion-wrapper',
        eurekaMainWrapperSelector: COMMON.eurekaMainWrapperSelector,
        previewWrapper: '.ins-preview-wrapper-' + camp.id,
        contentWrapper: '.ins-content-wrapper-' + camp.id,
        notificationContent: COMMON.eurekaMainWrapperSelector + ' .ins-notification-content',
        searchResultWrapper: COMMON.eurekaMainWrapperSelector + ' .ins-search-result-wrapper',
        resultWrapper: '.ins-search-result-wrapper',
        sidebarFilter: '.ins-sidebar-filters-wrapper',
        noResultImage: '.no-result-container',
        firstItemBox: '.ins-eureka-box-item:first',
        itemBox: '.ins-eureka-box-item',
        title: '.section-title-container',
        usedFacet: '.ins-used-facet',
        clonedFacet: '.ins-cloned-facet',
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
        sortButton: '.ins-sort-container .ins-dropdown-container .ins-dropdown-button',
        itemsPerPageButton: '.ins-items-per-page .ins-dropdown-container .ins-dropdown-button',
        dropdownButton: '.ins-dropdown-button',
        sortingDropdownWrapper: '.ins-sort-container .ins-dropdown-wrapper',
        itemsPerPageDropdownWrapper: '.ins-items-per-page .ins-dropdown-wrapper',
        dropdownItem: '.ins-dropdown-item',
        dropdownText: '.ins-dropdown-text',
        sortDropdownItem: '.ins-sort-container .ins-dropdown-item',
        itemsPerPageDropdownItem: '.ins-items-per-page .ins-dropdown-item',
        facetSearch: '.ins-facet-search-input',
        appliedFiltersContainer: '.ins-sidebar-applied-filters',
        appliedFilterChip: '.ins-sidebar-applied-filters .ins-facet-checkbox-chip',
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
        redirectionWrapper: '.ins-section-redirection-wrapper',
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
        noResultTextContainer: '.no-result-text-container .ins-editable-text',
        searchbarContainer: '.ins-facet-search-container',
        productLoader: '.ins-product-loader',
        ratingRadio: '#ins-rating-radio',
        appliedFilterName: '.applied-filter-name',
        appliedFilterValues: '.applied-filter-values',
        scrollEnabled: '.ins-scroll-enabled',
        defaultListButton: '#ins-slide-page-0 .ins-facet-item-list',
        resultListButton: '#ins-slide-page-1 .ins-facet-item-list',
        noResultListButton: '#ins-slide-page-2 .ins-facet-item-list',
        sliderPages: COMMON.eurekaMainWrapperSelector + ' .ins-slider-page',
        defaultPage: COMMON.eurekaMainWrapperSelector + ' #ins-slide-page-0',
        resultPage: COMMON.eurekaMainWrapperSelector +  ' #ins-slide-page-1',
        noResultPage: COMMON.eurekaMainWrapperSelector +  ' #ins-slide-page-2',
        activeState: COMMON.eurekaMainWrapperSelector + ' .ins-slider-page.ins-active-slide',
        dynamicSearchInput: '.ins-dynamic-input',
        range: '[data-ins-facet-style="range"] span.ins-editable',
        ratingWrapper: '.ins-eureka-product-rating',
        clearButton: '.search-template__clear',
        viewAll: '.ins-view-all',
        customColor: '.ins-custom-color',
        inputId: '#insider-search-input',
        searchSuggestion: '.ins-search-suggestion',
        /* OPT-162726 START */
        customTrendingSearches: '.ins-custom-trending-searches',
        searchIcon: '.search-template__input-container .search',
        /* OPT-162726 END */

    },
    ATTRIBUTES: {
        productId: 'ins-product-id',
        product: 'ins-product',
    },
    EVENTS: {
        keyup: 'keyup.ins:eureka:search:bar:' + camp.id,
        suggestionClick: 'ins:eureka:suggestion:click:' + camp.id,
        keydown: 'keydown.ins:eureka:search:bar:' + camp.id,
        searchInputClick: 'ins:eureka:search:input:' + camp.id,
        searchInputPaste: 'paste.ins:eureka:search:input:' + camp.id,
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
        checkboxScroll: 'scroll.ins:checkbox:create:item:' + camp.id,
        searchResultScroll: 'scroll.ins:eureka:search:result:scroll:' + camp.id,
        windowScroll: 'scroll.ins:eureka:window:scroll:' + camp.id,
        resize: 'resize.ins:eureka-window' + camp.id,
        click: 'click.ins:eureka-click' + camp.id,
        dynamicSearchKeyup: 'keyup.ins:eureka:dynamic:search:text:' + camp.id,
        sliderFacetInput: 'input.ins:eureka:slider:facet:input:' + camp.id,
        sliderFocusOut: 'focusout.ins:eureka:slider:focusout:' + camp.id,
    },
    FEATURES: {
        isFontAwesomeEnabled: true,
        isAutoSlideSearchEnabled: true,
    },
};

/* OPT-162726 START */
const setEvents = () => {
    const { inputId, previewWrapper, clearButton, viewAll, searchSuggestion,
        customTrendingSearches, listButton, searchInput, searchIcon } = templateConfig.ELEMENTS;
    const { hide, ButtonShow } = templateConfig.CLASSES;

    Insider.eventManager.once(`click.view:all:${ camp.id }`, `${ viewAll }, ${ searchIcon }`, () => {
        const searchValue = Insider.dom(inputId).val();

        window.location.href = `https://www.clarev.com/pages/search?q=${ searchValue }`;
    });

    Insider.utils.opt.ajaxListener((url, response, method) => {
        if (method === 'GET' && Insider.fns.has(url, '/api/web/search') && response) {
            const { status, data } = Insider.fns.parse(response);

            if (status === 'Success') {
                Insider.dom(`${ viewAll } span`).text(data?.navigation?.totalItems ?? 0);
            }
        }

        if (method === 'GET' && Insider.fns.has(url, '/api/web/default') && response) {
            const { status, data } = Insider.fns.parse(response);

            if (status === 'Success') {
                data.categories.pop();

                data.categories.forEach((category) => {
                    Insider.dom(customTrendingSearches).append(`<li>${ category }</li>`);
                });
            }
        }
    });

    Insider.eventManager.once(`click.categories:redirect:${ camp.id }`, `${ customTrendingSearches } li`, (event) => {
        const clickedValue = event.target.innerText;

        Insider.dom(`${ listButton }:contains(${ clickedValue })`).click();
    });

    Insider.eventManager.once(`input.search:input:${ camp.id }`, inputId, () => {
        const searchValue = Insider.dom(inputId).val();
        const $searchSuggestion =  Insider.dom(searchSuggestion);
        const $clearButton =  Insider.dom(clearButton);

        if (searchValue.length < 2) {
            $searchSuggestion.addClass(hide);
            $clearButton.removeClass(ButtonShow);
        } else {
            $searchSuggestion.removeClass(hide);
            $clearButton.addClass(ButtonShow);
        }
    });

    Insider.eventManager.once(`click.clear:input:${ camp.id }`, clearButton, () => {
        Insider.dom(searchSuggestion).addClass(hide);
        Insider.dom(searchInput).val('');
    });
};
/* OPT-162726 END */

const templateInit = function () {
    var Eureka = new Insider.campaign.eureka(templateConfig);

    Eureka.init();

    /* OPT-162726 START */
    setEvents();

    Eureka.feedHandler.productHandler.__proto__.dynamicReplacement = function
    dynamicReplacement($product, product, isSearch) {
        const productCategory = product.category ?? [];
        const url = isSearch ? `${ product.url }?ins_eu=${ Insider.fns.encode(Insider.fns.stringify({
            productId: product.item_id,
            campaignId: this.config.campaign.id,
        })) }` : product.url;
        const color = (JSON.parse(product?.product_attributes?.material ?? '{}')[0]) ?? '';
        const { imageBox, productBox, productName, productCategory: thisProductCategory, productPrice,
            productOriginalPrice, addToCartButton, customColor } = this.elements;
        const { item_id, image_url, name, price } = product;
        const { productId, product: thisAttributesProduct } = this.attributes;

        $product.attr('data-product-id', item_id);
        $product.find(productBox).attr('href', url);
        $product.find(imageBox).css('background-image', `url("${ image_url }")`);
        $product.find(productName).text(product.name).attr('title', name);
        $product.find(thisProductCategory).text(productCategory[productCategory.length - 1]);
        $product.find(productPrice)
            .text(this.priceModule.getSalePriceText(price[Insider.systemRules.call('getCurrency')]));
        $product.find(productOriginalPrice).text(this.priceModule.getDiscountedPrice(product));
        $product.find(addToCartButton).attr(productId, item_id);
        $product.find(addToCartButton).attr(thisAttributesProduct, JSON.stringify(product));
        $product.find(customColor).text(color);

        this.priceModule.addDiscountBadgeElements({ item: product, itemContainer: $product });

        return $product.getNode(0)?.outerHTML;
    };
    /* OPT-162726 END */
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

Insider.eventManager.on('framelessInited' + camp.id, templateInit);