/* OPT-186369 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 148 : 149;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isFirstVariation = Insider.campaign.getFirstVariationByBuilderId(builderId).vi === variationId;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        dollarSign: `ins-custom-dollar-sign-${ variationId }`,
        changedElement: `ins-changed-element-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        textGrey: `ins-custom-text-grey-${ variationId }`,
        controller: `ins-controller-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        productPrices: '.price-item',
        listingProducts: '.card-product',
    });

    self.init = () => {
        if ((variationId &&
            Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            if (!Insider.campaign.isControlGroup(variationId) ) {
                self.showCampaign();
                self.listenElement();
            }

            return true;
        }
    };

    self.showCampaign = () => {
        self.reset();
        self.buildCSS();
        self.buildHtml();
    };

    self.reset = () => {
        const { style, dollarSign, changedElement } = selectors;

        Insider.dom(`${ style }, ${ dollarSign }`).remove();
        Insider.dom(changedElement).removeClass(classes.changedElement);
    };

    self.buildCSS = () => {
        const { dollarSign, textGrey, changedElement } = selectors;

        const customStyle =
        `${ dollarSign } {
            font-size: 15px;
            vertical-align: top;
            position: relative;
            top: -5px;
        }
        ${ textGrey } {
            color: #918f8f !important;
            right: -10px !important;
        }
        @media (max-width: 670px) {
            ${ changedElement } {
                font-size: 15px !important;
            }
            ${ dollarSign } {
                font-size: 13px !important;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { dollarSign, changedElement, goal, textGrey } = classes;
        const { listingProducts, productPrices } = selectors;

        const $priceElements = Insider.dom(listingProducts);

        $priceElements.each((index, element) => {
            Insider.dom(element).find(productPrices).each((index2, element2) => {
                const $currentElement = Insider.dom(element2);
                const priceValue = $currentElement.text().match(/\$?([\d.]+)/)?.[1];

                if (index2 % 2 === 0) {
                    const priceDollarBadge = isFirstVariation ? priceValue :
                        `<span class="${ dollarSign } ${ goal }">$</span>${ priceValue } `;

                    $currentElement.html('').html(priceDollarBadge).addClass(`${ changedElement } ${ goal }`);
                } else {
                    if (priceValue) {
                        const discountDollarBadge = isFirstVariation ? '' :
                            `<span class="${ dollarSign } ${ textGrey } ${ goal }">$</span>`;

                        $currentElement.before(discountDollarBadge).html('').html(priceValue)
                            .addClass(`${ changedElement } ${ goal }`);
                    }
                }
            });
        });
    };

    self.listenElement = () => {
        const { listingProducts, productPrices, controller } = selectors;

        Insider.fns.onElementLoaded(`${ listingProducts } ${ productPrices }:not(${ controller })`,
            Insider.fns.debounce(($node) => {
                $node.addClass(classes.controller);

                self.showCampaign();
                self.listenElement();
            }, 666)).listen();
    };

    return self.init();
})({});
/* OPT-186369 END */