/* OPT-210771 START */
((self) => {
    'use strict';

    self.getBuilderId = () => {
        if (typeof customRuleDetail !== 'undefined' && customRuleDetail?.builderId) {
            return customRuleDetail.builderId;
        }

        if (typeof arguments !== 'undefined' && arguments.length) {
            return arguments[0];
        }

        return undefined;
    };
    const builderId = self.getBuilderId();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isVariationValid = Insider.campaign.get(variationId ?? 0)?.hus ?
        Insider.storage.get('ucd-segment-data')?.[builderId] : variationId;
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');
    const isDesktop = Insider.browser.isDesktop();
    const isTablet = Insider.browser.isTablet();
    const previewWrapper = `.ins-preview-wrapper-${ variationId }:visible`; /* OPT-211147 */

    const config = {
        badgeText: 'Sepette Tek Ürüne %25, 2+ Ürüne %30 İndirim',
        listCheckerName: 'productList_OPT210771',
        productIdHtmlAttribute: 'data-product-id',
        insertAction: 'before' /* OPT-211147 */
    };

    const classes = {
        style: `ins-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        badgeText: `ins-badge-text-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        /* OPT-211147 START */
        productSelector: `${ previewWrapper } ${ isDesktop ? '.ins-web-smart-recommender-box-item' : '.ins-mobile-web-smart-recommender-box-item' }`,
        desktopAppendLocation: `${ previewWrapper } .ins-custom-add-to-cart-wrapper`,
        mobileAppendLocation: `${ previewWrapper } #ins-layout-block-wrapper-16401899775512`
        /* OPT-211147 END */
    });

    self.init = () => {
        if (isVariationValid) {
            Insider.fns.onElementLoaded(previewWrapper, () => { /* OPT-211147 */
                setTimeout(() => {
                    if (!Insider.campaign.isControlGroup(variationId)) {
                        self.reset();
                        self.buildCSS();
                        self.buildHTML();
                    }
                }, 1000);
            }).listen();

            return true; /* OPT-211147 */
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, badgeText } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
            justify-content: flex-start;
            align-items: center;
            color: #000;
            z-index: 2;
            font-family: "Helvetica Neue", Arial, Helvetica, sans-serif !important;
            font-size: 9px !important;
            font-weight: 500;
            margin-top: 10px;
            line-height: normal;
        }
        ${ badgeText } {
            display: flex;
        }
        @media screen and (max-width: 1200px) {
            ${ wrapper } {
            ${ isOnProductPage ? 'margin-top: 10px !important;' : `justify-content: center !important;
                margin: 0 !important;` }
                font-size: 10px !important;
            ${ isTablet && isOnProductPage ? `bottom: unset !important;
                margin-top: 5px !important;
                right: 38% !important;` : '' }
            }
        }
        @media screen and (max-width: 1200px) and (orientation:landscape) {
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, badgeText: badgeTextClass } = classes;
        const { productSelector, desktopAppendLocation, mobileAppendLocation } = selectors;
        const { productIdHtmlAttribute, badgeText, insertAction } = config;

        Insider.dom(productSelector).accessNodes((element) => {
            const $product = Insider.dom(element);
            const productId = $product.attr(productIdHtmlAttribute).split('-')[0]; /* OPT-211147 */

            if (productId) {
                Insider.request.get({
                    url: `https://falcon.useinsider.com/api/v1/list-checker/check?partner=${ Insider.partner.name }&list_name=${ config.listCheckerName }&ids=${ productId }`,
                    parse: true,
                    success(response) {
                        const data = (response.data ?? []);

                        if (data.length) {
                            const outerHtml =
                            `<div class="${ wrapper }">
                                <span class="${ badgeTextClass }">${ badgeText }</span>
                            </div>`;

                            if (isDesktop) {
                                $product.find(desktopAppendLocation)[insertAction](outerHtml);
                            } else {
                                $product.find(mobileAppendLocation)[insertAction](outerHtml);
                            }
                        }
                    },
                    error() {
                        Insider.logger.log('Request failed OPT-210771');
                    }
                });
            }
        });
    };

    return self.init(); /* OPT-211147 */
})({});
/* OPT-210771 END */