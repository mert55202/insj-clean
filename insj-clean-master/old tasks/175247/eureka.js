
debugger;
window.eurekaAdvanceJSInit8790 = () => {
    isTriggered = true;
/* OPT-171856 END */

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
            /* OPT-163725 START */
            searchIconUrl: '/_ui/responsive/theme-mavi/images/icons/allicons.svg#header-search',
            closeIconUrl: '/_ui/responsive/theme-mavi/images/icons/allicons.svg#close-menu',
            icoAttribute: 'xlink:href'
            /* OPT-163725 END */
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
            clonedFacet: 'ins-cloned-facet'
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
            insiderInput:  '#insider-search-input',
            /* OPT-158144 START */
            eurekaInput: '#ins-eureka-input-place > input',
            clearButton: '.ins-clear-input-button',
            closeButton: '.ins-close-input-button',
            searchIcon: '.ins-search-button',
            appendPlace: '#ins-eureka-input-place',
            /* OPT-158144 END */
            /* OPT-163725 START */
            paginationWrapper: '#wrap-pagination-container-1605095394',
            paginationButton: '.ins-page-button',
            seaarchIco: '.ins-search-icon use',
            closeIco: '.ins-close-input-button use'
            /* OPT-163725 END */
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
            sliderFocusOut: 'focusout.ins:eureka:slider:focusout:' + camp.id,
        },
        FEATURES: {
            isFontAwesomeEnabled: true,
            isAutoSlideSearchEnabled: true,
        },
    };

    /* OPT-158144 START */
    const partnerElements = {
        searchButton: '.header__menu--search-button:last',
        searchOverlay: '.searchBox__overlay',
    };

    const appendEureka = () => {
        const { insiderInput, appendPlace } = templateConfig.ELEMENTS;

        Insider.fns.onElementLoaded(insiderInput, ($element) => {
            $element.appendTo(appendPlace);
        }).listen();
    };

    const setEvents = () => {
        const { searchButton, searchOverlay } = partnerElements;
        const { insiderInput, eurekaInput, clearButton, closeButton, searchIcon, previewWrapper, sortButton, dropdownItem
        } = templateConfig.ELEMENTS;

        Insider.eventManager.once(`pointerup.click:search:button:${ camp.id }`, searchButton, (event) => {
            if (event.isPrimary) {
                Insider.dom(searchOverlay).hide();
                Insider.dom(insiderInput).click().focus();
            }
        });

        Insider.eventManager.once(`input.search:input:change:${ camp.id }`, eurekaInput, (event) => {
            Insider.dom(clearButton)
                .css('visibility', Insider.dom(event.currentTarget).val() === '' ? 'hidden' : 'visible' );
        });

        Insider.eventManager.once(`click.clear:input:button:${ camp.id }`, clearButton, () => {
            Insider.dom(eurekaInput).val('').click();
            Insider.dom(clearButton).css('visibility', 'hidden');
        });

        Insider.eventManager.once(`click.close:button:${ camp.id }`, closeButton, () => {
            Insider.dom(previewWrapper).css('display', 'none');
        });

        Insider.eventManager.once(`keydown.press:enter:${ camp.id }`, eurekaInput, (event) => {
            if (event.keyCode === 13) {
                window.open(`https://www.mavi.com/search/?text=${ Insider.dom(eurekaInput).val() }`, '_self');
            }
        });

        Insider.eventManager.once(`click.search:icon:${ camp.id }`, searchIcon, () => {
            window.open(`https://www.mavi.com/search/?text=${ Insider.dom(eurekaInput).val() }`, '_self');
        });

        /* OPT-162174 START */
        Insider.eventManager.once(`click.sorting:${ camp.id }`, sortButton, () => {
            !Insider.dom(dropdownItem).find('span').exists() && Insider.dom(dropdownItem).prepend('<span></span>');
        });
        /* OPT-162174 END */
    };
    /* OPT-158144 END */

    const templateInit = function () {
        var Eureka = new Insider.campaign.eureka(templateConfig);

        /* OPT-175247 START */
        Eureka.positionModule.__proto__.manipulatePartnerSearchInput = function manipulatePartnerSearchInput() {
            if (Insider.dom(this.elements.eurekaSearchInput).exists()) {
                Insider.dom(this.elements.eurekaSearchInput).val('');

                return;
            }

            Insider.dom(this.elements.eurekaSearchInput).removeClass(this.classes.searchInput);

            // when dom refresh and partners input id change track default selected element
            if (this.config.defaultSelectedElement) {
                this.elements.selectedElement = this.config.defaultSelectedElement;
            } else {
                this.config.defaultSelectedElement = this.elements.selectedElement;
            }

            const selectedSelector = this.elements.selectedElement.split(',')[0];
            const $selectedInput = Insider.dom(`${ selectedSelector } ${ 'input:visible' }`);
            const $selected = $selectedInput.exists() ? $selectedInput : Insider.dom(selectedSelector);

            if (
                !$selected.exists()
                || $selected.getNode(0, {}).tagName !== 'INPUT'
                || $selected.length > 1
            ) {
                return;
            }

            const $clonedSearchInput = $selected.addClass(this.classes.searchInput).clone();

            $selected.before($clonedSearchInput.attr('id', this.elements.eurekaSearchInputId).val(''));

            $selected.hide();

            this.elements.selectedElement = `#${ this.elements.eurekaSearchInputId }`;
        };
        /* OPT-175247 END */

        /* OPT-162174 START */
        Eureka.feedHandler.feedModule.__proto__._getAggregationPayload = function _getAggregationPayload () {
            const searchQuery = Insider.dom(`${ COMMON.eurekaMainWrapperSelector } ${ this.elements.eurekaSearchInput }`)
                .val();
            let isContainsArraySplitter = false;
            let aggregationPayload = Insider.fns.keys(this.config.appliedFiltersMap).map(function (key) {
            const currentFilter = this.config.appliedFiltersMap[key];

            Insider.fns.keys(currentFilter.values).forEach((value) => {
                if (value.indexOf(',') > -1) {
                    isContainsArraySplitter = true;
                }
            });

            return `${ currentFilter.field }~${ Insider.fns.keys(currentFilter.values).join('~') }`;
        }.bind(this));
        
        if (
            searchQuery.toLowerCase() === 'kot pantolon' 
            || searchQuery.toLowerCase() === 'jean pantolon'
        ) {
            if (!Insider.fns.isEmptyString(aggregationPayload)) {
                aggregationPayload.push('category~Jean');
            }
        }

        if (!isContainsArraySplitter) {
            aggregationPayload = aggregationPayload.toString();
        }

        return { aggregationPayload, isContainsArraySplitter };
        };
        /* OPT-162174 END */

        Eureka.init();

     

        /* OPT-174413 START */
        Insider.eventManager.once(`click.custom:show:eureka:${ camp.id }`, '.header__menu--search-button',
            () => {
                Eureka.positionModule.showTemplate();
                Eureka.positionModule.showOverlay(false);
                Eureka.feedHandler.getDefaultStateProducts();
            });
        /* OPT-174413 END */

        /* OPT-158144 START */
        appendEureka();
        setEvents();
        /* OPT-158144 END */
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

    /* OPT-163725 START */
    const { displayNone } = templateConfig.CLASSES;
    const { paginationWrapper, pagination, paginationButton, seaarchIco, closeIco } = templateConfig.ELEMENTS;
    const { searchIconUrl, closeIconUrl, icoAttribute } = templateConfig.CONFIG;

    Insider.dom(seaarchIco).attr(icoAttribute, searchIconUrl);
    Insider.dom(closeIco).attr(icoAttribute, closeIconUrl);

    /*if (Insider.__external.paginationObserver163725) {
        Insider.__external.paginationObserver163725.disconnect();
    }

    Insider.__external.paginationObserver163725 = new MutationObserver(() => {
        if (Insider.dom(paginationButton).length === 1) {
            Insider.dom(paginationWrapper).addClass(displayNone);
        } else {
            Insider.dom(paginationWrapper).removeClass(displayNone);
        }
    });

    Insider.__external.paginationObserver163725.observe(Insider.dom(pagination).getNode(0), {
        childList: true
    });*/
    /* OPT-163725 END */
};

window.eurekaAdvanceJSInit8790();









