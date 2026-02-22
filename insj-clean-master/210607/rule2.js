/* OPT-210607 START */
((self) => {
    'use strict';

    self.getBuilderId = () => {
        let id;

        if (typeof customRuleDetail !== 'undefined') {
            id = Number(customRuleDetail?.builderId);
        }

        if (!id) {
            id = typeof arguments !== 'undefined' && Number(arguments?.[0]);
        }

        return id;
    };

    const builderId = self.getBuilderId();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');

    const config = {
        badgeText: 'leve 3 + 10%off',
        listname: 'seloDescontoProductList_OPT-210607',
    };

    const classes = {
        style: `ins-style-${ variationId }`,
        hidden: `ins-hidden-${ variationId }`,
        wrapper: `ins-wrapper-${ variationId }`,
        categoryBadge: `ins-category-badge-${ variationId }`,
        productBadge: `ins-product-badge-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        badgeContainere: '[data-fs-card-similarity="true"]',
        appendLocation: '.flags_stamps-container__aR_8x:eq(3)',
        categoryProductCart: '[data-fs-product-grid="true"] li',
        moreItemsButton: '[data-fs-product-gallery-pagination="bottom"]',
        nativeProductPageBadge: '[data-fs-card-similarity="true"] span',
        sortSelect: '#sort-select',
        productContainer: '.styles_product-card-custom__gU8Fn',
        filterButtons: '.filter-header__controls button, .selectedFilters__list--item, .selectedFilters > button, .sort-list button, .button-layout-product-grid',
        flagsProductFlag: '.flags_productFlag__TlGMM',
        styleReleaseTagContainer: '.style_releaseTag-container__product-card__V2x_4',
    });

    self.init = () => {
        if (Insider.campaign.get(variationId ?? 0)?.hus ?
            Insider.storage.get('ucd-segment-data')?.[builderId] : variationId) {
            if (isOnProductPage) {
                self.checkList();
            } else {
                self.listenProductContainer();
            }

            self.setEvents();
        }
    };

    self.checkList = () => {
        const productIds = self.collectProductIds();

        if (!Insider.fns.isEmptyArray(productIds)) {
            const params = new URLSearchParams({
                partner: Insider.partner.name,
                list_name: config.listname,
                ids: productIds.join(',')
            });

            Insider.request.get({
                url: `https://falcon.useinsider.com/api/v1/list-checker/check?${ params.toString() }`,
                success(response) {
                    if (!Insider.fns.isEmptyArray(response?.data)) {
                        self.buildCampaign(response?.data);
                    }
                },
                error(error) {
                    Insider.logger.log(`${ error } - variationId: ${ variationId }`);
                },
                parse: true
            });
        }
    };

    self.collectProductIds = () => {
        const currentProductId = [Insider.systemRules.call('getCurrentProduct').id].filter(String);

        if (isOnProductPage) {
            return currentProductId;
        }

        const categoryProductIds = [];

        Insider.dom(selectors.categoryProductCart).accessNodes((productElement) => {
            const productId = Insider.dom(productElement).find('article').data('fs-product-card-sku');

            if (productId) {
                categoryProductIds.push(productId);
            }
        });

        return categoryProductIds;
    };

    self.buildCampaign = (matchedProducts) => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            self.buildHTML(matchedProducts);
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        const { style, wrapper, hide } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
        Insider.dom(hide).removeClass(classes.hide);
    };

    self.buildCSS = () => {
        const { hidden, wrapper, categoryBadge, productBadge } = selectors;

        const customStyle =
        `${ hidden } {
            display: none !important;
        }
        ${ wrapper } {
            cursor: pointer;
            z-index: 8;
            display: flex;
            justify-content: center;
            align-items: center;
            text-align: center;
            vertical-align: middle;
            
        }
        ${ categoryBadge } {
            width: 169px !important;
            height: 16;
            border-width: 0.5px;
            angle: 0 deg;
            opacity: 1;
            top: 158px;
            left: 74px;
            background: #FEEDE4;
            border: 0.5px solid #C4C4C4;
            text-align: center;
            text-transform: uppercase;
            display: flex;
            justify-content: center;
            align-items: center;
            font-family: Roboto;
            font-weight: 700;
            font-size: 9px;
            line-height: 141%;
        }
        ${ productBadge } {
            z-index: 0;
            width: 150px;
            height: 25px;
            position: absolute;
            top: 10px;
            right: 0;
            padding: 4px 8px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = (matchedProducts) => {
        const { badgeContainere, appendLocation, nativeProductPageBadge, flagsProductFlag,
            styleReleaseTagContainer } = selectors;
        const { hidden, goal, wrapper, categoryBadge, productBadge } = classes;
        const $badgeContainere = Insider.dom(badgeContainere);

        const outerHtml =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ goal } ${ isOnProductPage ? productBadge : categoryBadge }">
                ${ config.badgeText }
            </div>
        </div>`;

        if (isOnProductPage) {
            $badgeContainere.append(outerHtml);

            Insider.dom(nativeProductPageBadge).addClass(hidden);
        } else {
            matchedProducts.forEach((id) => {
                const $productContainer = Insider.dom(`[data-fs-product-card-sku="${ id }"]`);
                const $location = $productContainer.find(badgeContainere);

                $productContainer.addClass(nativeProductPageBadge);
                $productContainer.find(appendLocation).append(outerHtml);
                $location.find('p').addClass(hidden);
                $location.find('span').addClass(hidden);
                $productContainer.find(flagsProductFlag).addClass(hidden);
                $productContainer.find(styleReleaseTagContainer).addClass(hidden);
            });
        }
    };

    self.listenProductContainer = () => {
        setTimeout(() => {
            Insider.fns.onElementLoaded(selectors.categoryProductCart, () => {
                setTimeout(() => {
                    self.checkList();
                }, 2000);
            }).listen();
        }, 500);
    };

    self.setEvents = () => {
        const { moreItemsButton, sortSelect, filterButtons, wrapper } = selectors;

        Insider.eventManager.once(`pointerup.re:build:and:redirect:${ variationId }`,
            `${ moreItemsButton }, ${ filterButtons }, ${ wrapper }`, ({ button }) => {
                if (button === 0) {
                    self.listenProductContainer();
                }
            });

        Insider.eventManager.once(`change.sort:select:${ variationId }`, sortSelect, self.listenProductContainer);

        if (!Insider.browser.isDesktop()) {
            Insider.eventManager.once(`orientationchange.check:orientation:change:${ variationId }`, window,
                self.listenProductContainer);
        }

        Insider.eventManager.once(`resize.init:resize:${ variationId }`, window, Insider.fns.debounce(() => {
            self.listenProductContainer();
        }, 1500));
    };

    self.init();
})({});
/* OPT-210607 END */