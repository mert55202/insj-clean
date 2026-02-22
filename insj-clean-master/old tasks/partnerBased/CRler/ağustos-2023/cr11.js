/* OPT-117159 START */
((self) => {
    'use strict';

    const platform = Insider.browser.getPlatform();
    const builderId = {
        mobile: 822,
        web: 821,
        tablet: 823,
    }[platform];

    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const notificationConfig = {
        notificationText: '<strong>Log in</strong> om jouw voordeel te onthullen!',
        notificationLink: 'https://www.skihut.nl/mijn-account/inloggen.html',
        bellIcon: 'https://image.useinsider.com/skihut/defaultImageLibrary/image__10_-removebg-preview-1692048734.png'
    };

    const classes = {
        blurPrice: `ins-custom-blur-price-${ variationId }`,
        priceColor: `ins-custom-price-color-${ variationId }`,
        blurProductPrice: `ins-custom-product-blur-price-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        notificationWrapper: `ins-notification-wrapper-${ variationId }`,
        notificationLink: `ins-notification-link-${ variationId }`,
        bellIcon: `ins-bell-icon-${ variationId }`,
        closeButton: `ins-custom-close-button-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((campaignSelectors, key) => {
        campaignSelectors[key] = `.${ classes[key] }`;

        return campaignSelectors;
    }, {
        newPrice: '.newPrice',
        itemListCart: '.itemList.cart:visible .item',
        productsWrapper: '#productsWrapper .products tbody',
        oldPrice: '.price .priceOld:visible',
        insPreviewWrapper: '.ins-preview-wrapper',
        priceBlock: '.priceBlock',
        productPrice: '.productPrice'
    });

    self.init = () => {
        if (variationId && !Insider.fns.hasParameter('/inloggen.html') && !Insider.systemRules.call('isUserLoggedIn')) {
            if (!isControlGroup) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.addClasses();
                self.setEvents();
            }

            return true;
        }

        return false;
    };

    self.reset = () => {
        const { style, notificationWrapper } = selectors;

        Insider.dom(`${ style }, ${ notificationWrapper }`).remove();
    };

    self.buildCSS = () => {
        const isMobile = platform === 'mobile';
        const { blurPrice, priceColor, blurProductPrice, notificationWrapper, bellIcon,
            notificationLink, closeButton } = selectors;

        const style =
        `${ priceColor }, ${ blurPrice }, ${ blurProductPrice } {
            color: hsl(240deg 4.62% 62.18%) !important;
            background-color: #cacdcc;
            border-radius: 50px !important;
            filter: blur(3px);
        }
        ${ blurProductPrice } {
            padding: 0px 12px;
            display: inline-table;
            text-align: center;
        }
        ${ blurPrice } {
            text-align: center;
            padding: 5px 8px;
            font-size: ${ isMobile ? '10px' : '15px' } !important;
        }
        ${ notificationWrapper } {
            display: flex;
            width: ${ isMobile ? '90vw' : '325px' };
            padding:${ isMobile ? '14px' : '12px' };
            align-items: flex-start;
            gap: 15px;
            position: fixed;
            top: 10vh;"
            right: 10px;
            font-size: 15px;
            border-radius: 50px;
            background: #f0f1f7;
            z-index: 99999999999;
            box-shadow: 2px 1px 3px #0000005e;
        }
        ${ bellIcon } {
            height: 41px;
        }
        ${ notificationLink } {
            color: #000000 !important;
        }
        ${ closeButton } {
            width: 16px;
            height: 16px;
            font-size: 15px;
            color: #000;
            z-index: 999999999;
            margin-right: 12px;
            cursor: pointer;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = () => {
        const { bellIcon, notificationWrapper, notificationLink, goal, closeButton } = classes;

        const html =
        `<div class="${ notificationWrapper }">
            <img class="${ bellIcon }" src="${ notificationConfig.bellIcon }">
            <a href="${ notificationConfig.notificationLink }" target="_blank" class="${ notificationLink } ${ goal }">
                ${ notificationConfig.notificationText }
            </a>
            <div class="${ closeButton }">x</div>
        </div>`;

        Insider.dom('body').after(html);
    };

    self.addClasses = () => {
        const { newPrice, itemListCart, productsWrapper, oldPrice, insPreviewWrapper, priceBlock,
            productPrice } = selectors;
        const { blurPrice, priceColor, blurProductPrice } = classes;
        const isOnProductPage = Insider.systemRules.call('isOnProductPage');
        const priceWrapperSelector = isOnProductPage ? productPrice : priceBlock;
        const isOnCartPage = Insider.systemRules.call('isOnCartPage');

        if (isOnProductPage && Insider.dom(`${ priceWrapperSelector } ${ newPrice }`).exists()) {
            Insider.dom(`${ priceWrapperSelector } ${ newPrice }`).addClass(blurProductPrice);
            Insider.dom(`${ priceWrapperSelector } ${ newPrice } .price`).addClass(priceColor);
            Insider.dom('.fixedBottomWrapper__price').addClass(blurProductPrice)
        }

        if (!Insider.browser.isDesktop()) {
            Insider.fns.onElementLoaded(priceBlock, () => {
                Insider.dom(`${ priceBlock }:has(${ newPrice })`).accessNodes((node) => {
                    Insider.dom(newPrice, node).addClass(blurPrice);
                });
            }).listen();
        }

        Insider.fns.onElementLoaded(insPreviewWrapper, () => {
            setTimeout(() => {
                Insider.dom(insPreviewWrapper).accessNodes((node) => {
                    if (Insider.dom('.ins-product-discount:visible', node).exists()) {
                        Insider.dom('.ins-product-price', node).addClass(blurPrice)
                            .css('border-radius', '50px', 'important');
                    }
                });
            }, 500);
        }).listen();

        Insider.fns.onElementLoaded(itemListCart, () => {
            Insider.dom(itemListCart).accessNodes((node, index) => {
                if (Insider.dom('.offerText:visible', node).exists()) {
                    Insider.dom(`#CartRepeater_ProductPrice_${ index }`, node).addClass(blurPrice);
                    Insider.dom('#SubTotalPrice').addClass(blurPrice);
                    Insider.dom('#TotalPrice').addClass(blurPrice);
                }
            });
        }).listen();

        Insider.fns.onElementLoaded(productsWrapper, () => {    
            Insider.dom(`${ productsWrapper } > tr`).accessNodes((node) => {
                if (Insider.dom(oldPrice, node).exists()) {
                    Insider.dom('.totalPrice .price', node).addClass(blurPrice);
                    Insider.dom(isOnCartPage ? '.priceNew' : newPrice, node).addClass(blurPrice);
                }
            });

            if (isOnCartPage && Insider.dom(oldPrice).exists()) {
                Insider.dom('.subTotal span.price').addClass(blurPrice);
                Insider.dom('.finalPrice span.price').addClass(blurPrice);
            }
        }).listen();
    };

    self.setEvents = () => {
        const { closeButton, notificationWrapper } = selectors;

        Insider.eventManager.once(`click.close:button:${ variationId }`, closeButton, () => {
            Insider.dom(`${ notificationWrapper }`).remove();
        });
    };

    return self.init();
})({});
/* OPT-117159 END */

