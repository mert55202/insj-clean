const currency = Insider.systemRules.call('getCurrency'); /* OPT-130973 */
var COMMON = {
    eurekaMainWrapperSelector: '.ins-preview-wrapper-' + camp.id + ' .ins-eureka-main-wrapper',
    maxResultCount: Number('#{{Rows}}') * Number('#{{Columns}}'),
};

var templateConfig = {
    CONFIG: {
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
        maxVisibleRowCount: 2,
        numberOfRows: Number('#{{Rows}}'),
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
        transparentOverlay: 'ins-transparent-overlay',
        usedFacet: 'ins-used-facet',
        clonedFacet: 'ins-cloned-facet',
    },
    ELEMENTS: {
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
    },
    ATTRIBUTES: {
        productId: 'ins-product-id',
        product: 'ins-product',
    },
    EVENTS: {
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
        sliderBlur: 'blur.ins:eureka:slider:blur:' + camp.id,
        sliderFocusOut: 'focusout.ins:eureka:slider:focusout:' + camp.id,
    },
};

var templateInit = function () {
    var Eureka = new Insider.campaign.eureka(templateConfig);
    /* OPT-130973 START */
    const { eurekaSearchInputId, previewWrapper } = templateConfig.ELEMENTS;
    const documentDir = Insider.dom('html').attr('dir') === 'rtl' ? 'rtl' : 'ltr';

    templateConfig.CONFIG.templateAlignment = documentDir === 'rtl' ? 'right' : 'left';

    Eureka.feedHandler.facetModule.__proto__.changeSliderValueByInput = function ($target, config) {
        if (!$target.val() || isNaN($target.val())) {
            return;
        }

        var $slider = $target.closest(this.elements.facetSlider);
        var $sliderProgress = $slider.find(this.elements.sliderProgress);
        var minInputValue = parseInt($slider.find(this.elements.sliderInput).first().val());
        var maxInputValue = parseInt($slider.find(this.elements.sliderInput).last().val());
        var $minSlider = $slider.find(this.elements.sliderElementMin);
        var $maxSlider = $slider.find(this.elements.sliderElementMax);
        var minValue = parseInt($minSlider.attr('min'));
        var maxValue = parseInt($maxSlider.attr('max'));

        if (config.type === 'min' && minInputValue > maxInputValue) {
            $target.val(maxInputValue);
            minInputValue = maxInputValue;
        } else if (config.type === 'max' && maxInputValue < minInputValue) {
            $target.val(minInputValue);
            maxInputValue = minInputValue;
        }

        if (minInputValue < minValue) {
            minInputValue = minValue;
        }

        if (maxInputValue > maxValue) {
            maxInputValue = maxValue;
        }

        var leftPosition = ((minInputValue - minValue) / (maxValue - minValue) * 100).toString() + '%';
        var rightPosition = (100 - (maxInputValue - minValue) / (maxValue - minValue) * 100).toString() + '%';

        if (documentDir === 'ltr') {
            $sliderProgress.css({ left: leftPosition, right: rightPosition });
        } else {
            $sliderProgress.css({ left: rightPosition, right: leftPosition });
        }

        $minSlider.val(minInputValue);
        $maxSlider.val(maxInputValue);
    };
    
    Eureka.feedHandler.facetModule.__proto__._generateBasicListFacets = function ($clonedFacetItem) {
        var $listRow = $clonedFacetItem.find(this.elements.listButton);
        var $listGroup = $listRow.parent();
        var customCategories = [
            'YENI SEZON',
            'YILBAŞI IŞILTISI',
            'KOLEKSİYON',
            'İNDİRİM',
            'Elbiseler',
        ];
    
        $listGroup.find(this.elements.listButton).remove();
        
        customCategories.forEach(function (item) {
            var $newClonedRow = $listRow.first().clone();
    
            $newClonedRow.find('div > div').text(item);
    
            $listGroup.append($newClonedRow);
        });
};

    Eureka.feedHandler.facetModule.__proto__.changeSliderValue = function ($target, config) {
        var maxValue = $target.attr('max');
        var minValue = $target.attr('min');
        var minMaxGap = (maxValue - minValue) / 10;
        var $draggable = $target.closest(this.elements.draggableSlider);
        var $maxSlider = $draggable.find(this.elements.sliderElementMax);
        var $minSlider = $draggable.find(this.elements.sliderElementMin);
        var $sliderProgress = $draggable.find(this.elements.sliderProgress);
        var inputMaxValue = config.type === 'min' ? $maxSlider.val() : $target.val();
        var inputMinValue = config.type === 'min' ? $target.val() : $minSlider.val();
        var sliderValue = $target.val();
        var sliderInput = $target.closest(this.elements.facetSlider).find(this.elements.sliderInput)[config.order]();

        if (inputMaxValue - inputMinValue < minMaxGap) {
            var value = config.type === 'min' ? inputMaxValue : inputMinValue;

            $target.val(parseInt(value) + (config.type === 'min' ? -minMaxGap : minMaxGap));
        } else {
            var leftPosition = ((inputMinValue - minValue) / (maxValue - minValue) * 100).toString() + '%';
            var rightPosition = (100 - (inputMaxValue - minValue) / (maxValue - minValue) * 100).toString() + '%';

            if (documentDir === 'ltr') {
                $sliderProgress.css({ left: leftPosition, right: rightPosition });
            } else {
                $sliderProgress.css({ left: rightPosition, right: leftPosition });
            }

            sliderInput.val(sliderValue);
        }
    };

    Eureka.feedHandler.facetModule.__proto__._generateSliderFacets = function (generateFacetsConfig) {
        var $sliderGroup = generateFacetsConfig.$clonedFacetGroup.find(this.elements.facetSlider);
        var $sliderProgress = $sliderGroup.find(this.elements.sliderProgress);
        var $minInput = $sliderGroup.find(this.elements.sliderInput).first();
        var $maxInput = $sliderGroup.find(this.elements.sliderInput).last();
        var $minSlider = $sliderGroup.find(this.elements.sliderElementMin);
        var $maxSlider = $sliderGroup.find(this.elements.sliderElementMax);
        var aggregationMinValue = generateFacetsConfig.aggregation.items[0].min;
        var aggregationMaxValue = generateFacetsConfig.aggregation.items.at(-1).max;
        var inputMinValue = aggregationMinValue;
        var inputMaxValue = aggregationMaxValue;
        var currencySymbol = generateFacetsConfig.aggregation.suffixUnit
            || this.config.campaign.currencyFormatRules[currency].symbol;

        $sliderGroup.find(this.elements.inputPrefix + ' ' + this.elements.span).text(currencySymbol);

        $minInput.closest(this.elements.sliderInputContainer).removeClass(this.classes.invalidInput);
        $maxInput.closest(this.elements.sliderInputContainer).removeClass(this.classes.invalidInput);

        if (generateFacetsConfig.isCurrenFacetApplied) {
            var enteredValues = Object
                .values(this.config.appliedFiltersMap[generateFacetsConfig.aggregation.label].values)[0]
                .split('-');

            inputMinValue = parseInt(inputMinValue < aggregationMinValue ? aggregationMinValue : enteredValues[0]);
            inputMaxValue = parseInt(inputMaxValue > aggregationMaxValue ? aggregationMaxValue : enteredValues[1]);
        }

        $minSlider.attr('min', aggregationMinValue);
        $minSlider.attr('max', aggregationMaxValue);
        $minSlider.attr('value', inputMinValue);
        $maxSlider.attr('min', aggregationMinValue);
        $maxSlider.attr('max', aggregationMaxValue);
        $maxSlider.attr('value', inputMaxValue);
        $minInput.attr('value', inputMinValue);
        $maxInput.attr('value', inputMaxValue);

        $sliderProgress.css(
            documentDir === 'ltr' ? 'left' : 'right',
            ((inputMinValue - aggregationMinValue) / (aggregationMaxValue - aggregationMinValue) * 100).toString() + '%'
        );
        $sliderProgress.css(
            documentDir === 'ltr' ? 'right' : 'left',
            (100 - (inputMaxValue - aggregationMinValue) / (aggregationMaxValue - aggregationMinValue) * 100)
                .toString() + '%'
        );
    };
    /* OPT-130973 END */

    Eureka.init();
};

/* OPT-157644 START */
((self) => {
    'use strict';

    Insider.eventManager.once(`submit.eureka:search:${ camp.id }`, '.search-container', (event) => {
        event.preventDefault();

        const searchValue = (Insider.dom(event.currentTarget).find('input').val() ?? '').trim();

        self.redirectSearch(searchValue);
    });

    Insider.eventManager.once(`click.search:button:${ camp.id }`, '.search-form__input-field__btn-search', (event) => {
        event.preventDefault();

        const searchValue = (Insider.dom('#insider-search-input').val() ?? '').trim();

        self.redirectSearch(searchValue);
    });

    self.redirectSearch = (searchValue) => {
        const redirectUrl = `https://${ Insider.fns.parseURL().hostname }/${ Insider.systemRules.call('getLocale').replace('_', '-') }/IQ/search?q=${ searchValue }`;

        window.location.href = encodeURI(redirectUrl);
    };

})({});
/* OPT-157644 END */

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














