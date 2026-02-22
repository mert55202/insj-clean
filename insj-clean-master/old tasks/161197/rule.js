/* OPT-161197 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 3521 : 3522;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');
    const isOnCategoryPage = Insider.systemRules.call('isOnCategoryPage');

    const productByAmount = {
        'QE98QN990CTXTK': '35000',
        'QE98Q80CATXTK': '16000',
        'QE85QN900CTXTK': '18000',
        'QE75QN900CTXTK': '11250',
        'QE75QN800CTXTK': '8000',
        'QE65QN800CTXTK': '5750',
        'QE75QN700CTXTK': '5500',
        'QE65QN700CTXTK': '4000',
        'QE55QN700CTXTK': '3000',
        'QE77S95CATXTK': '7500',
        'QE65S95CATXTK': '4500 ',
        'QE77S90CATXTK': '7000',
        'QE65S90CATXTK': '4000 ',
        'QE55S90CATXTK': '3000',
        'QE85Q70DATXTK': '4500',
        'QE75Q70DATXTK': '3250',
    };

    const config = {
        header: 'Buy now and get {amount} TL Para Card Amount',
        subHeader: '*Para Card amount will be deliver after 14 Days'
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        header: `ins-custom-header-text-${ variationId }`,
        subHeader: `ins-custom-sub-header-text-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        productContainer: '.list__item.js-product-wrapper',
        badgeContainer: '.js-product-badge-container',
        pdpAppendLocation: '.chat-with-expert',
        mobileAppendLocation: '.highlights__media',
        offerProductGrid: '.offers-product-card-grid__name',
        productCard: '.offers-product-card-grid__item',
        skuCode: '.code'
    });

    self.init = () => {
        if (variationId) {
            self.checkSkuList(self.getProductIds());
        }
    };

    self.getProductIds = () => {
        const { productContainer, offerProductGrid, skuCode } = selectors;

        const productIds = [];

        if (isOnProductPage) {
            productIds.push(Insider.dom(skuCode).text().trim());
        } else if (isOnCategoryPage) {
            Insider.dom(productContainer).accessNodes((product) => {
                const productId = Insider.dom(product).attr('data-sku');

                if (productId) {
                    productIds.push(productId);
                }
            });
        } else {
            Insider.dom(offerProductGrid).accessNodes((product) => {
                const productId = Insider.dom(product).attr('data-modelcode');

                if (productId) {
                    productIds.push(productId);
                }
            });
        }

        return productIds;
    };

    self.checkSkuList = (productIds) => {
        const { pdpAppendLocation, mobileAppendLocation, productContainer, offerProductGrid } = selectors;

        const productSkuArray = Insider.fns.keys(productByAmount);

        if (!Insider.campaign.isControlGroup(variationId) &&
            productSkuArray.some((element) => Insider.fns.has(productIds, element))) {
            self.reset();
            self.buildCSS();

            if (isOnProductPage && Insider.fns.has(productSkuArray, productIds[0])) {
                self.buildHTML(isDesktop ? pdpAppendLocation : mobileAppendLocation, productIds[0]);

                Insider.campaign.custom.show(variationId);
            } else if (isOnCategoryPage) {
                self.showCampaign(productContainer, 'data-sku');
            } else {
                self.showCampaign(offerProductGrid, 'data-modelcode');
            }
        }
    };

    self.showCampaign = (productCard, attr) => {
        const productSkuArray = Insider.fns.keys(productByAmount);

        Insider.dom(productCard).accessNodes((product) => {
            const productId = Insider.dom(product).attr(attr);

            if (Insider.fns.has(productSkuArray, productId)) {
                self.buildHTML(product, productId);

                Insider.campaign.custom.show(variationId);
            }
        });
    };

    self.reset = () => {
        const { wrapper, style } = selectors;

        Insider.dom(`${ wrapper } , ${ style }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, subHeader, header } = selectors;

        let customStyle =
        `${ wrapper } {
            color: black;
            background-color: #dde1fe;
            font-weight: 700;
            text-align: center;
            padding: 2px 0px 2px 0px;
            margin: 0px;
            font-size: 12px;
            position: relative;
            border-radius: 18px 18px 0px 0px;
        }
        ${ header } {
            font-weight: bolder;
            font-size: 11px;
            text-align: left;
            padding-left: 18px;
            font-weight: 900;
        }
        ${ subHeader } {
            font-size: 9px;
            text-align: left;
            padding-left: 18px;
            font-weight: 300;
        }`;

        if (isOnProductPage) {
            customStyle += `
            ${ wrapper } {
                width: 60%;
                border-radius: 16px;
            }
            @media (max-width: 1200px) {
                ${ wrapper } {
                    width: 95% !important;
                    border-radius: 12px !important;
                    margin: 10px 10px 0px 10px;
                }
            }`;
        } else if (isOnCategoryPage) {
            customStyle += `
            ${ wrapper } {
                margin: 0 -16px;
                border-radius: 18px 18px 0px 0px;
            }`;
        } else {
            customStyle += `
            ${ wrapper } {
                margin: 0 -24px;
                border-radius: 18px 18px 0px 0px;
                margin-top: -24px;
            }`;
        }

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = (appendLocation, productId) => {
        const { wrapper, container, subHeader, header, goal } = classes;
        const { subHeader: subHeaderConfig, header: headerConfig } = config;
        const { badgeContainer, productCard } = selectors;

        const outerHtml =
            `<div class="${ wrapper } ${ goal }">
                <div class="${ container }">
                    <div class="${ header }">${ subHeaderConfig.replace('{amount}', productByAmount[productId]) }</div>
                    <div class="${ subHeader }">${ headerConfig }</div>
                </div>
            </div>`;

        if (isOnProductPage) {
            Insider.dom(appendLocation).parent()[isDesktop ? 'after' : 'before'](outerHtml);
        } else if (isOnCategoryPage) {
            Insider.dom(appendLocation).find(badgeContainer).prepend(outerHtml);
        } else {
            Insider.dom(appendLocation).closest(productCard).prepend(outerHtml);
        }
    };

    self.init();
})({});
/* OPT-161197 END */