/* OPT-144136 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 927 : 928;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const imageConfig = {
        '82Z0066': {
            src: 'https://image.useinsider.com/melvita/defaultImageLibrary/82Z0066-1701335292.png',
            url: 'https://jp.melvita.com/items/82Z0066.html',
            goalId: 238
        },
        '82Z0036': {
            src: 'https://image.useinsider.com/melvita/defaultImageLibrary/82Z0036-1701335289.png',
            url: 'https://jp.melvita.com/items/82Z0036.html',
            goalId: 239
        },
        '80J0009': {
            src: 'https://image.useinsider.com/melvita/defaultImageLibrary/80J0009-1701335286.png',
            url: 'https://jp.melvita.com/items/80J0009.html',
            goalId: 240
        },
        '80J0007': {
            src: 'https://image.useinsider.com/melvita/defaultImageLibrary/80J0007-1701335283.png',
            url: 'https://jp.melvita.com/items/80J0007.html',
            goalId: 241
        },
        '8YZ0002': {
            src: 'https://image.useinsider.com/melvita/defaultImageLibrary/8YZ0002-1701335278.png',
            url: 'https://jp.melvita.com/items/8YZ0002.html',
            goalId: 242
        },
    };

    const textConfig = {
        header: 'こちらの商品もご一緒にいかがでしょうか'
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-wrapper-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        container: `ins-container-${ variationId }`,
        imageContainer: `ins-image-container-${ variationId }`,
        productImage: `ins-product-image-${ variationId }`,
        textMessage: `ins-text-message-${ variationId }`,
        productWrapper: `ins-product-wrapper-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        productContainer: '.item-list',
    });

    self.init = () => {
        if (variationId) {
            if (Insider.systemRules.call('getCartCount') > 0) {
                Insider.fns.onElementLoaded(selectors.productContainer, () => {
                    if (!Insider.campaign.isControlGroup(variationId)) {
                        self.reset();
                        self.buildCSS();
                        self.buildHtml();
                        self.setEvents();
                    }

                    Insider.campaign.custom.show(variationId);
                }).listen();
            }
        }
    };

    self.reset = () => {
        const { style, wrapper, container } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ container }`).remove();
    };

    self.buildCSS = () => {
        const { textMessage, container, wrapper } = selectors;

        const customStyle =
        `${ textMessage } {
            color: #3f2a2e;
            font-family: TB Gothic;
            font-size: 25px;
            font-weight: 900;
            text-align: center;
        }
        ${ container } {
            display: flex;
            grid-template-columns: 1fr 1fr;
        }
        @media only screen and (max-width: 968px) {
            ${ wrapper }{
                margin-top: 25px;
            }
            ${ container } {
                display: grid !important;
                grid-template-columns: 1fr 1fr;
            }
            ${ textMessage } {
                font-size: 14px !important;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { wrapper, container, textMessage, productWrapper } = classes;
        const { productContainer, productWrapper: productWrapperSelector } = selectors;
        const { header } = textConfig;

        const outerHtml =
        `<div class="${ wrapper }">
            <div class="${ textMessage }"> ${ header } </div>
            <div class="${ container }">
                ${ self.buildProductHtml() }
            </div>
        </div>`;

        Insider.dom(productContainer).addClass(productWrapper);

        Insider.dom(productWrapperSelector).after(outerHtml);
    };

    self.buildProductHtml = () => {
        const { imageContainer, productImage, goal } = classes;
        let productHtml = '';

        Insider.fns.objectValues(imageConfig).forEach((item) => {
            productHtml +=
            `<div class="${ imageContainer } ${ goal }" id="${ item.goalId }" >
                <a href="${ item.url }"> 
                    <img src="${ item.src }" alt="" class="${ productImage }">
                </a>
            </div>`;
        });

        return productHtml;
    };

    self.setEvents = () => {
        const { imageContainer } = selectors;

        Insider.eventManager.once(`click.product:image:${ variationId }`, imageContainer, (event) => {
            const goalId = Number(Insider.dom(event._originalTarget).attr('id'));

            Insider.utils.opt.sendCustomGoal(builderId, goalId, true);
        });

        Insider.eventManager.once(`cart:amount:update.${ variationId }`, () => {
            self.init();
        });
    };

    self.init();
})({});
/* OPT-144136 END */