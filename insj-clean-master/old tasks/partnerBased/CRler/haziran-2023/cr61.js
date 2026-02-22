/* OPT-126409 START */
Insider.__external.addCustomTag126409 = (config) => {
    'use strict';

    const self = {};
    const { builderId, productIdList } = config;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isMobile = Insider.browser.isMobile();

    const pages = {
        isOnProductPage: Insider.systemRules.call('isOnProductPage'),
        isOnCategoryPage: Insider.systemRules.call('isOnCategoryPage'),
        isOnCartPage: Insider.systemRules.call('isOnCartPage'),
    };

    const classes = {
        wrapper: `ins-wrapper-${ variationId }`,
        text: `ins-badge-text-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        custom: `sp-custom-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((accumulator, key) => (
        accumulator[key] = `.${ classes[key] }`, accumulator
    ), {
        partnerProductPageProductImageArea: 'aside.product-detail__sidebar.product-detail__sheet__column',
        partnerCategoryPageProductItem: '.product--teaser',
        partnerCartPageProductImageArea: '.commerce-cart--table [data-title="Product"]',
    });

    self.init = () => {
        if (variationId && self.isDesiredProductExists()) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.addCustomStyle();
                self.addCustomHtml();
            }

            return true;
        }
    };

    self.isDesiredProductExists = () => {
        const { isOnProductPage, isOnCategoryPage, isOnCartPage } = pages;

        if (isOnProductPage) {
            return productIdList.has(Insider.systemRules.call('getCurrentProduct').id);
        } else if (isOnCategoryPage) {
            return Insider.dom(selectors.partnerCategoryPageProductItem).nodes
                .some((item) => productIdList.has(Insider.dom(item).attr('data-product-id')));
        } else if (isOnCartPage) {
            return Insider.systemRules.call('getPaidProducts').some((item) => productIdList.has(item.id));
        }
    };

    self.reset = () => {
        Insider.dom(selectors.wrapper).remove();
    };

    self.addCustomStyle = () => {
        const { isOnProductPage, isOnCategoryPage, isOnCartPage } = pages;
        const { wrapper } = selectors;
        const marginValue = isOnProductPage ? '0;' : '5px;';
        const widthValue = isOnCartPage && isMobile ? '115px;' : '150px;';

        const customStyle =
        `${ wrapper } {
            position: ${ isOnCartPage ? 'relative;' : 'absolute;' }
            color: white;
            font-weight: bold;
            background-color: #E4772C;
            width: ${ isOnCategoryPage ? '110px;' : widthValue }
            margin: ${ isOnCartPage ? '5px 0;' : marginValue }
            padding: 3px 8px 1px 10px;
            line-height: 20px;
            border-radius: 40px;
            z-index: 2;
            text-align: center;
            letter-spacing: inherit;
            font-family: inherit;
            font-size: ${ (isMobile || isOnCategoryPage) ? 'inherit;' : 'initial;' }
        }
        @media (max-width: 400px) {
            ${ wrapper } {
                width: initial;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.addCustomHtml = () => {
        const { wrapper, custom, text } = classes;
        const { partnerProductPageProductImageArea, partnerCategoryPageProductItem,
            partnerCartPageProductImageArea } = selectors;
        const { isOnProductPage, isOnCategoryPage, isOnCartPage } = pages;
        const badgeText = 'BESTSELLER';

        const customHtml =
        `<div class="${ wrapper } ${ custom }">
            <div class="${ text }">
                <span>${ badgeText }</span>
            </div>
        </div>`;

        if (isOnProductPage) {
            Insider.dom(partnerProductPageProductImageArea).prepend(customHtml);
        } else if (isOnCategoryPage) {
            Insider.dom(partnerCategoryPageProductItem).nodes.forEach((item) => {
                if (productIdList.has(Insider.dom(item).attr('data-product-id'))) {
                    Insider.dom(item).prepend(customHtml);
                }
            });
        } else if (isOnCartPage) {
            Insider.systemRules.call('getPaidProducts').forEach((item, index) => {
                if (productIdList.has(item.id)) {
                    Insider.dom(partnerCartPageProductImageArea).eq(index).prepend(customHtml);
                }
            });
        }
    };

    return self.init();
};

true;
/* OPT-126409 END */

/* OPT-126409 START */
if (Insider.fns.isFunction(Insider.__external.addCustomTag126409)) {
    Insider.__external.addCustomTag126409({
        builderId: Insider.browser.isDesktop() ? 1858 : 1859,
        productIdList: new Set(['27', '29', '36', '111', '132', '167', '171', '185', '200', '245', '246']),
    });
} else {
    Insider.logger.log('Insider.__external.addCustomTag126409 is not a function');
}
/* OPT-126409 END */

/* OPT-126409 START */
if (Insider.fns.isFunction(Insider.__external.addCustomTag126409)) {
    Insider.__external.addCustomTag126409({
        builderId: Insider.browser.isDesktop() ? 1860 : 1861,
        productIdList: new Set(['27', '29', '36', '111', '132', '167', '171', '185', '200', '245', '246']),
    });
} else {
    Insider.logger.log('Insider.__external.addCustomTag126409 is not a function');
}
/* OPT-126409 END */

/* OPT-126409 START */
if (Insider.fns.isFunction(Insider.__external.addCustomTag126409)) {
    Insider.__external.addCustomTag126409({
        builderId: Insider.browser.isDesktop() ? 1862 : 1863,
        productIdList: new Set(['27', '29', '36', '111', '132', '167', '171', '185', '200', '245', '246']),
    });
} else {
    Insider.logger.log('Insider.__external.addCustomTag126409 is not a function');
}
/* OPT-126409 END */

{
    "conditions": [{
      "delay": 4000,
      "listenUrlChange": true,
      "srtr": 19401
    }, {
      "delay": 3000,
      "element": [{
        "selector": ".product-image-zoom",
        "checkType": "exists"
      }],
      "OPT": 127225
    }, {
      "delay": 3000,
      "element": [{
        "selector": ".product-preview",
        "checkType": "exists"
      }],
      "srtr": 19401
    }, {
      "delay": 3000,
      "element": [{
        "selector": ".subTotal .amount",
        "checkType": "exists"
      }],
      "srtr": 19401
    }, {
      "delay": 3000,
      "element": [{
        "selector": ".e2CartPageTemplate .allEmpty:visible",
        "checkType": "exists"
      }],
      "srtr": 19401
    }, {
      "delay": 3000,
      "element": [{
        "selector": ".cx-product-container",
        "checkType": "exists"
      }],
      "srtr": 19401
    }]
  }