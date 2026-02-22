/* OPT-184133 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 1437 : 1438;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const { id, originalPrice } = Insider.systemRules.call('getCurrentProduct');

    const config = {
        skuIds: ['299302', '299301', '299303'],
        /* OPT-186621 START */
        prices: {
            299302: 166,
            299301: 104
        },
        /* OPT-186621 END */
        redirectionToSignUpGoalId: 289,
        backgroundColor: '#003057',
        textColor: '#ffffff',
        fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
        largeFontSize: '22px',
        smallFontSize: '15px', /* ZE-224878 */
        bannerOrdersWithLargeFontSize: ['1', '4'],
        banners: [
            {
                order: '1',
                text: 'AVAILABLE TO LICENSED ELECTRICIANS'
            },
            {
                order: '2',
                text: ' TRADE PRICE INC. GST'
            },
            {
                order: '3',
                text: 'TRADE PRICE EX. GST',
                discountPercentage: 25
            },
            {
                order: '4',
                text: 'SIGN UP TO BEACON TRADE',
                redirectionLink: 'https://www.beaconlighting.com.au/trade/customer/account/login/'
            },
            //{
                //order : '5',
                //text: ' TRADE EXCLUSIVE PRODUCT '
            //}
        ]
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        largeFontSize: `ins-large-font-size-${ variationId }`,
        smallFontSize: `ins-small-font-size-${ variationId }`,
        topBanner: `ins-top-banner-${ variationId }`,
        bannerWithLink: `ins-banner-with-link-${ variationId }`,
        bannerWithPrice: `ins-banner-with-price-${ variationId }`,
        priceRow: `ins-price-row-${ variationId }`,
        reducedSpacing: `ins-reduced-spacing-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        imgBannerFirst: '.fotorama__stage__frame.fotorama__active.fotorama_vertical_ratio.fotorama__loaded.fotorama__loaded--img:first',
        wishListButton: '.wishlist-button.product:visible:first',
        finalPrice: '.price-box.price-final_price:first',
        finalPriceLabel: '.price-final_price.tax.weee',
        productInfoContainer: '.product-info-price:visible:first',
        productInfoTab: '.product-info-tabs:first',
        tradePrice: '.trade-price-only:visible',
        infoIcon: '.benefits-row .benefits-link:first',
        deliveryBox: '.product-info-price.trade-price-only-product:visible:first',
        productMediaWrapper: '.fotorama__nav-wrap.fotorama__nav-wrap--horizontal:first',
        tradeBenefitsLabel: '.trade-benefits',
        productGalleryWrapper: '.product-gallery-wrapper-content .product-info-main > .product-info-price'
    });

    const { locale, currency } = {
        locale: Insider.systemRules.call('getLocale').replace('_', '-'),
        currency: Insider.systemRules.call('getCurrency')
    };

    const isTradeBenefitsExists = Insider.dom(selectors.tradeBenefitsLabel).exists();

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId).hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId && self.isCampaignEligible()) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.adjustPartnerElement();
                self.appendBanners();
                self.setEvents();

                /* ZEN-224878 START */
                Insider.fns.onElementLoaded(selectors.bannerWithPrice, function () {
                    Insider.dom(selectors.bannerWithPrice).attr('style', 'background-color: white !important; color: black !important;');
                }).listen();
                Insider.fns.onElementLoaded(selectors.bannerWithLink, function () {
                    Insider.dom(selectors.bannerWithLink).attr('style', 'color: white !important;');
                }).listen();
                /* ZEN-224878 END */
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.isCampaignEligible = () => Insider.fns.has(config.skuIds, id);

    self.reset = () => {
        const { style, wrapper, productGalleryWrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
        Insider.dom(productGalleryWrapper).removeClass(classes.reducedSpacing);
    };

    self.buildCSS = () => {
        const { wrapper, largeFontSize: largeFontSizeSelector, smallFontSize: smallFontSizeSelector, topBanner,
            bannerWithLink, bannerWithPrice, priceRow, reducedSpacing } = selectors;
        const { largeFontSize, smallFontSize, backgroundColor, fontFamily, textColor } = config;

        let customStyle =
        `${ wrapper } {
            display: flex;
            justify-content: center;
            align-items: center;
            text-align: center;
            background-color: ${ backgroundColor };
            color: ${ textColor };
            font-family: ${ fontFamily };
        }
        ${ largeFontSizeSelector } {
            font-size: ${ largeFontSize };
        }
        ${ smallFontSizeSelector } {
            font-size: ${ smallFontSize };
        }
        ${ topBanner } {
            position: absolute;
            top: 8px;
            width: 95%;
            margin: 0 auto;
            padding: 4px 1px;
            z-index: 10 !important;
        }
        ${ bannerWithLink } {
            padding: 4px 3px;
            transition: background-color 0.3s ease;
        }
        ${ bannerWithLink }:hover {
            background-color: ${ backgroundColor }dc;
        }
        a${ wrapper }:hover {
            text-decoration: unset;
            color: ${ textColor };
        }
        ${ reducedSpacing } {
            padding-bottom: 10px !important;
            margin-bottom: 5px !important;
        }
        @media screen and (max-width: 1199px) {
            ${ topBanner } {
                position: unset;
                margin-top: 15px;
                top: -75px;
            }
            ${ bannerWithPrice } {
                width: fit-content;
                padding: 0 8px;
                margin-bottom: 15px;
            }
        }
        @media screen and (max-width: 1199px) and (orientation: landscape) {
            ${ wrapper } {
                display: none !important;
            }
        }
        @media screen and (min-width: 1200px) {
            ${ topBanner } {
                top: 8px;
            }
        }`;

        if (isTradeBenefitsExists) {
            customStyle +=
            `@media screen and (max-width: 1199px) {
                ${ priceRow } {
                    height: fit-content;
                    padding: 3px;
                    margin: 0 5px 5px;
                }
            }`;
        } else {
            customStyle +=
            `${ priceRow } {
                display: inline-block;
                height: fit-content;
                padding: 3px;
                margin: 10px 2px;
            }
            @media screen and (max-width: 1199px) {
                ${ bannerWithPrice } {
                    margin-bottom: 15px;
                }
            }`;
        }

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.adjustPartnerElement = () => Insider.dom(selectors.productGalleryWrapper).addClass(classes.reducedSpacing);

    self.appendBanners = () => {
        const { wishListButton, finalPriceLabel, productInfoContainer, productInfoTab, tradePrice, deliveryBox,
            productMediaWrapper, finalPrice, infoIcon, imgBannerFirst } = selectors;

        const bannerLocations = [
            {
                order: '1',
                locationConfig: {
                    true: {
                        selectedElement: wishListButton,
                        insertAction: 'before'
                    },
                    false: {
                        selectedElement: productMediaWrapper,
                        insertAction: 'after'
                    }
                }[isDesktop]
            },
            {
                order: '2',
                locationConfig: {
                    selectedElement: isTradeBenefitsExists ? finalPrice : finalPriceLabel,
                    insertAction: 'insert-end'
                }
            },
            {
                order: '3',
                locationConfig: {
                    true: {
                        selectedElement: productInfoContainer,
                        insertAction: 'insert-end'
                    },
                    false: {
                        selectedElement: tradePrice,
                        insertAction: isDesktop ? 'after' : 'before'
                    }
                }[isTradeBenefitsExists]
            },
            {
                order: '4',
                locationConfig: {
                    true: {
                        selectedElement: productInfoTab,
                        insertAction: 'before'
                    },
                    false: {
                        selectedElement: isTradeBenefitsExists ? infoIcon : deliveryBox,
                        insertAction: 'after'
                    }
                }[isDesktop]
            },
            {
                order: '5',
                locationConfig: {
                    true: {
                        selectedElement: imgBannerFirst,
                        insertAction: 'before'
                    },
                    false: {
                        selectedElement: productMediaWrapper,
                        insertAction: 'after'
                    }
                }[isDesktop]
            }
        ];

        bannerLocations.forEach(({ order: currentOrder, locationConfig }) => {
            const { selectedElement, insertAction } = locationConfig;

            Insider.fns.onElementLoaded(selectedElement, ($selectedElement) => {
                const currentBanner =  config.banners.find(({ order }) => order === currentOrder);

                if (currentBanner) {
                    const { text, redirectionLink, discountPercentage } = currentBanner;

                    const bannerHtml = self.getBannerHtml({
                        dataOrder: currentOrder,
                        textContent: text,
                        redirectionLink,
                        discountPercentage
                    });

                    switch (insertAction) {
                        case 'before':
                            $selectedElement.before(bannerHtml);
                            break;
                        case 'insert-end':
                            $selectedElement.append(bannerHtml);
                            break;
                        case 'after':
                            $selectedElement.after(bannerHtml);
                            break;
                        default: break;
                    }
                }
            }).listen();
        });
    };

    self.getBannerHtml = ({ dataOrder, textContent, redirectionLink, discountPercentage }) => {
        const { wrapper, largeFontSize, smallFontSize, topBanner, bannerWithLink, bannerWithPrice, priceRow } = classes;
        const { prices } = config; /* OPT-186621 */

        const hasBannerLink = !Insider.fns.isUndefined(redirectionLink);
        const hasBannerPrice = !Insider.fns.isUndefined(discountPercentage);
        const tagName = hasBannerLink ? 'a' : 'div';
        /* OPT-186621 START */
        const bannerTextContent = hasBannerPrice ? `${ self.getFormattedPrice(prices[Number(id)] ? prices[Number(id)] :
            originalPrice * ((100 - discountPercentage) / 100)) } ${ textContent }` : textContent;
        /* OPT-186621 END */

        return `<${ tagName } class="${ wrapper } ${ hasBannerLink ? bannerWithLink : '' } ${ dataOrder === '2' ? priceRow : '' } 
            ${ dataOrder === '1' ? topBanner : '' } ${ hasBannerPrice ? bannerWithPrice : '' } 
            ${ Insider.fns.has(config.bannerOrdersWithLargeFontSize, dataOrder) ? largeFontSize : smallFontSize }" 
            ${ dataOrder === '2' ? 'style="margin-left: 4px; width: 11vw;"' : '' }
            ${ dataOrder === '5' ? 'style="z-index: 9999; position: relative;display: flex;height: 40px;font-size: 20px !important;"' : '' }
            ${ hasBannerLink ? `href="${ redirectionLink }"` : '' }> ${ bannerTextContent }
        </${ tagName }>`;
    };

    self.getFormattedPrice = (price) => {
        const formatter = new Intl.NumberFormat(locale, {
            style: 'currency',
            currency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        return formatter.format(price);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`pointerup.track:banner:clicks:${ variationId }`, selectors.wrapper,
            ({ isPrimary, currentTarget }) => {
                if (isPrimary) {
                    Insider.campaign.custom.storeJoinLog(variationId);
                    Insider.campaign.custom.updateCampaignCookie({
                        joined: true
                    }, Insider.campaign.custom.addCampaignIdPrefix(variationId));

                    if (Insider.dom(currentTarget).hasClass(classes.bannerWithLink)) {
                        Insider.utils.opt.sendCustomGoal(builderId, config.redirectionToSignUpGoalId, false);
                    }
                }
            });
    };

    self.init();
})({});
/* OPT-184133 END */