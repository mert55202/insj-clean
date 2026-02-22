/* OPT-119101 START */
(() => {
    'use strict';

    const payloadInformation = {
        builderIds: {
            desktop: 86,
            mobile: 87
        },
        config: {
            badgeText: 'BEST SELLER',
            visibleSkuIds: ['K22303', 'KEC200', 'K22613', 'KEC203', 'K23712'],
            isNeedBorder: false,
        },
    };

    if (Insider.fns.isFunction(Insider.__external.buildBadgeForSpecificBuilderIds119101)) {
        Insider.__external.buildBadgeForSpecificBuilderIds119101(payloadInformation);
    } else {
        Insider.logger.log('Insider.__external.buildBadgeForSpecificBuilderIds119101 is not a function.');
    }
})();

false;
/* OPT-119101 END */

/* OPT-119101 START */
(() => {
    'use strict';

    const payloadInformation = {
        builderIds: {
            desktop: 88,
            mobile: 89
        },
        config: {
            badgeText: 'NEW IN',
            visibleSkuIds: ['K31728', 'K31507', 'K31402', 'K31513', 'K31608', 'K31304', 'K31729', 'K31406', 'K31512',
                'K31424', 'K31616', 'K31425', 'K31617', 'K31439'],
            isNeedBorder: false,
        },
    };

    if (Insider.fns.isFunction(Insider.__external.buildBadgeForSpecificBuilderIds119101)) {
        Insider.__external.buildBadgeForSpecificBuilderIds119101(payloadInformation);
    } else {
        Insider.logger.log('Insider.__external.buildBadgeForSpecificBuilderIds119101 is not a function.');
    }
})();

false;
/* OPT-119101 END */

/* OPT-119101 START */
Insider.__external.buildBadgeForSpecificBuilderIds119101 = ({ builderIds, config }) => {
    ((self) => {
        'use strict';

        const isDesktop = Insider.browser.isDesktop();
        const builderId = isDesktop ? builderIds.desktop : builderIds.mobile;
        const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

        const classes = {
            style: `ins-badge-style-${ variationId }`,
            wrapper: `ins-badge-wrapper-${ variationId }`,
            join: `sp-custom-${ variationId }-1`,
            partnerItemImage: 'uk-inline',
            partnerItem: 'bc-product-card'
        };

        const selectors = Object.keys(classes).reduce((createdSelector, key) => {
            createdSelector[key] = `.${ classes[key] }`;

            return createdSelector;
        }, {
            partnerItemLink: `.${ classes.partnerItemImage } a`,
        });

        self.init = () => {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCss();
                self.buildHtml();
            }

            Insider.campaign.custom.show(variationId);
        };

        self.reset = () => {
            Insider.dom(`${ selectors.wrapper }, ${ selectors.style }`).remove();
        };

        self.buildCss = () => {
            const { wrapper } = selectors;

            const addBasketStyle =
            `${ wrapper } {
                font-family: inherit;
                color: #000;
                position: absolute;
                top: 4px;
                left: 5px;
                font-size: ${ isDesktop ? '14px;' : '12px;' }
                ${ config.isNeedBorder ? `border: 1px solid black;
                padding: 0px 2px;
                border-radius: 5px;` : '' }
            }`;

            Insider.dom('<style>').addClass(classes.style).html(addBasketStyle).appendTo('head');
        };

        self.buildHtml = () => {
            const addBasketHtmlStructure =
            `<div class="${ classes.wrapper }">${ config.badgeText }</div>`;

            self.addHtml(addBasketHtmlStructure);
        };

        self.addHtml = (html) => {
            const { partnerItemImage, partnerItem, partnerItemLink } = selectors;

            const itemListShowInformation = Insider.utils.getDataFromIO('listing', 'items').filter((eachItemObject) =>
                config.visibleSkuIds.includes(eachItemObject.id.slice(0, config.visibleSkuIds[0].length)));

            Insider.dom(partnerItem).accessNodes((item) => {
                const $item = Insider.dom(item);

                itemListShowInformation.forEach((itemInformation) => {
                    if (itemInformation.url === $item.find(partnerItemLink).attr('href')) {
                        $item.addClass(classes.join);

                        $item.find(partnerItemImage).append(html);
                    }
                });

            });
        };

        variationId && self.init();
    })({});
};

true;
/* OPT-119101 END */