/* OPT-209717 START */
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

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        hide: `ins-custom-hide-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        bannerRow: `ins-custom-banner-row-${ variationId }`,
        bannerItem: `ins-custom-banner-item-${ variationId }`,
        bannerItemImage: `ins-custom-banner-item-image-${ variationId }`,
        carouselWrapper: `ins-custom-carousel-wrapper-${ variationId }`,
        prevButton: `ins-custom-prev-button-${ variationId }`,
        nextButton: `ins-custom-next-button-${ variationId }`
    };

    const config = [
        'https://media.savers.co.uk/medias/sys_master/payment-icons/h39/h1f/11440212967454/mastercard/mastercard.png',
        'https://media.savers.co.uk/medias/sys_master/payment-icons/hb5/h6d/11440213164062/maestro/maestro.png',
        'https://media.savers.co.uk/medias/sys_master/payment-icons/ha4/h6a/11440213098526/visa/visa.png',
        'https://media.savers.co.uk/medias/sys_master/payment-icons/h4d/h6a/11440213065758/applepay/applepay.png',
        'https://media.savers.co.uk/medias/sys_master/payment-icons/hf5/h69/11440213032990/amex/amex.png'
    ];

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.product-add-to-cart__klarna-info:eq(1)'
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId ?? 0).hus ?
            Insider.storage.get('ucd-segment-data')?.[builderId] : variationId) {
            Insider.fns.onElementLoaded(selectors.appendLocation, () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                        self.reset();
                        self.buildCSS();
                        self.buildHtml();
                }

                Insider.campaign.custom.show(variationId);
            }).listen();
        } 
    };

    self.reset = () => {
        const { style, goal, container } = selectors;

        Insider.dom(`${ style }, ${ goal }, ${ container }`).remove();
    };

    self.buildCSS = () => {
        const { container, bannerRow, bannerItem, bannerItemImage } = selectors;

        const customStyle = `
            ${ container } {
                display: flex;
                align-items: center;
                margin: 10px 0;
                justify-content: flex-end;
                border-top: 1px solid #c0c0c0;
                padding-top: 19px;
            }
            ${ bannerRow } {
                display: flex;
                align-items: center;
                gap: 15px;
                flex-wrap: wrap;
                justify-content: flex-end;
            }
            ${ bannerItem } {
                display: flex;
                align-items: center;
                justify-content: center;
                height: 30px;
                transition: opacity 0.3s ease;
            }
            ${ bannerItem }:hover {
                opacity: 0.8;
            }
            ${ bannerItemImage } {
                height: 100%;
                width: auto;
                max-width: 50px;
                object-fit: contain;
            }
            @media (max-width: 768px) {
                ${ container } {
                    justify-content: center;
                }
                ${ bannerRow } {
                    gap: 10px;
                    justify-content: center;
                }
                ${ bannerItem } {
                    height: 25px;
                }
                ${ bannerItemImage } {
                    max-width: 40px;
                }
            }
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { bannerItem, bannerItemImage, goal, container, bannerRow }= classes;

        const paymentIcons = config.map((imageUrl) => `
            <div class="${ bannerItem } ${ goal }">
                <img src="${ imageUrl }" alt="Payment method" class="${ bannerItemImage }" />
            </div>
        `).join('');

        const htmlContent = `
            <div class="${ container }">
                <div class="${ bannerRow }">
                    ${ paymentIcons }
                </div>
            </div>
        `;

        Insider.dom(selectors.appendLocation).prepend(htmlContent);
    };

    self.init();
})({});
/* OPT-209717 END */