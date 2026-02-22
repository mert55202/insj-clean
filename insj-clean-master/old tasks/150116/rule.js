/* OPT-149579 START */
((self) => {
    'use strict';

    const builderId = {
        web: 1190,
        mobile: 1191,
        tablet: 1192
    }[Insider.browser.getPlatform()];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const currencyText = 'RM'; /* OPT-150596 */

    /* ZEN-151759 START */
    const productUrls = [
        'https://store.hotlink.com.my/#postpaidPlans', /* OPT-150596 */
        'https://store.hotlink.com.my/plandetails?intention=newline&plan=57467318_57471198&plantype=postpaidPlans',
        'https://store.hotlink.com.my/plandetails?intention=switchtohotlink&plan=57467318_57471198&plantype=postpaidPlans',
        'https://store.hotlink.com.my/plandetails?intention=newline&plan=4361057_4360937&plantype=postpaidPlans',
        'https://store.hotlink.com.my/plandetails?intention=switchtohotlink&plan=4361057_4360937&plantype=postpaidPlans',
        'https://store.hotlink.com.my/plandetails?intention=newline&plan=57198808_57198698&plantype=postpaidPlans',
        'https://store.hotlink.com.my/plandetails?intention=switchtohotlink&plan=57198808_57198698&plantype=postpaidPlans'
    ];
    /* ZEN-151759 END */

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        /* ZEN-151759 START */
        wrapper2: `ins-custom-wrapper2-${ variationId }`,
        wrapper3: `ins-custom-wrapper3-${ variationId }`,
        /* ZEN-151759 END */
        /* OPT-150596 START */
        plpWrapper: `ins-wrapper-plp-${ variationId }`,
        priceListText: `ins-price-value-plp-${ variationId }`,
        discountPrice: `ins-discounted-price-${ variationId }`,
        /* OPT-150596 END */
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        priceText: '.price-value span span:eq(0)',
        popUpText: '.maxis-black:visible span span:not(.maxis-bold):lt(2)',
        appendLocation: '.price-value',
        planName: '.plan-name',
        popUpPrice: '.product-price-column',
        /* OPT-150116 START */
        appendLocation2: '.product-price-column .react-label',
        appendLocation3: '.align-items-end .col-5 .react-label',
        appendLocationMobile2: '.align-items-end',
        appendLocationMobile3: '.cart-details-mobile .react-label:eq(1)',
        popupArrow: '.mobile-cart.maxis-bold .cursor-pointer',
        /* OPT-150116 END */
        /* OPT-150596 START */
        priceList: '#plan-prepaid:has(.product-background-postpaidPlans) .hos-plan-card:not(:eq(0))',
        priceListPlanName: '.card-title',
        priceListWrapper: '.price.postpaid-plan-price',
        priceListValue: '.price-value'
        /* OPT-150596 END */
    });

    self.init = () => {
        if (variationId) {
            self.reset();

            if (Insider.fns.has(productUrls, window.location.href)) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.buildCSS();

                    if (!Insider.fns.has(window.location.href, productUrls[0])) { /* OPT-150596 */
                        self.setEvents();
                    }

                    self.buildCampaign();
                }

                return true;
            }
        }
    };

    self.reset = () => {
        const { style, wrapper, wrapper2, wrapper3, plpWrapper, discountPrice, priceListText } = selectors;
        const { discountPrice: discountedPriceClass, priceListText: priceListTextClass } = classes;

        /* OPT-150596 START */
        Insider.dom(`${ style }, ${ wrapper }, ${ wrapper3 }, ${ wrapper2 }, ${ plpWrapper }`).remove();
        Insider.dom(discountPrice).removeClass(discountedPriceClass);
        Insider.dom(priceListText).removeClass(priceListTextClass);
        /* OPT-150596 END */
    };

    self.buildCSS = () => {
        const { wrapper, wrapper2, wrapper3, plpWrapper, priceListText } = selectors; /* OPT-150596 */

        const customStyle =
        `${ wrapper } { 
            text-align: center;
            width: 55%;
            position: absolute;
            top: 25px;
            left: 10%;
            text-decoration: line-through;
        }
        /* OPT-150596 START */
        ${ plpWrapper } {
            position: absolute;
            text-decoration: line-through;
            top: 30px;
            left: 18px;
            color: #ffffff;
        }
        ${ priceListText } {
            top: 19% !important;
            left: 5px !important;
        }
        /* OPT-150596 END */
        @media screen and (min-width: 768px) {
            ${ wrapper } {
                width: 62%;
                top: 50px;
            }
        }
        @media screen and (min-width: 1000px) {
            ${ wrapper } {
                width: 70%;
                top: 45px;
                left: ${ Insider.systemRules.getLang() === 'en_US' ? '20' : '21' }%;
            }
        }
        <!-- ZEN-151759 START -->
        ${ wrapper2 } { 
            position: absolute;
            font-size: 24px;
            text-decoration: line-through;
            font-weight: normal;
        }
        @media screen and (min-width: 768px) {
            ${ wrapper2 } {
                width: 62%;
                top: 50px;
            }
        }
        @media screen and (min-width: 1000px) {
            ${ wrapper2 } {
                width: 40%;
                top: -10px;
                text-decoration: line-through;
                font-weight: normal;
                position: absolute;
                font-size: 14px;
            }
        }
        ${ wrapper3 } { 
            position: relative;
            top: 14px;
            left: 0%;
            text-decoration: line-through;
            font-weight: normal;
            font-size: 14px;
        }
        @media screen and (min-width: 768px) {
            ${ wrapper3 } {
                width: 62%;
                top: 12px;
            }
        }
        @media screen and (min-width: 1000px) {
            ${ wrapper3 } {
                top: -10px;
                left: 5%;
                text-decoration: line-through;
                font-weight: normal;
                position: absolute;
                font-size: 14px;
            }
        }
        <!-- ZEN-151759 END -->
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    /* OPT-150116 START */
    self.setEvents = () => {
        Insider.eventManager.once(`click.popup:arrow:${ variationId }`, selectors.popupArrow, () => {
            self.init();
        });

        Insider.eventManager.once(`resize.flip:screen:${ variationId }`, window, () => {
            self.init();
        });
    };
    /* OPT-150116 END */

    self.buildCampaign = () => {
        const { priceText, planName } = selectors;

        Insider.fns.onElementLoaded(priceText, () => {
            const mainPrice =  Number(Insider.dom(planName).text().slice(-2));
            const $originalPrice = Insider.dom(priceText);
            const discountedPrice = mainPrice - 10;

            $originalPrice.text(discountedPrice).addClass(classes.goal);
            self.buildHTML(mainPrice);
            self.changePopUpPrices(discountedPrice);
            self.setObserver(discountedPrice);
        }).listen();

        self.buildTabListCampaign(); /* OPT-150596 */
    };

    self.buildHTML = (price) => {
        const { wrapper, wrapper2, wrapper3, goal } = classes;

        const outerHtml = `<span class="${ wrapper } ${ goal }">RM${ price }</span>`;
        /* ZEN-151759 START */
        const outerHtml2 = `<span class="${ wrapper2 } ${ goal }">RM${ price }</span>`;
        const outerHtml3 = `<span class="${ wrapper3 } ${ goal }">RM${ price }</span>`;
        const outerHtmlMob3 = `<span class="${ wrapper3 } ${ goal }">RM${ price }</span>`;
        /* ZEN-151759 END */

        Insider.dom(selectors.appendLocation).before(outerHtml);
        /* ZEN-151759 START */
        Insider.dom(selectors.appendLocation2).before(outerHtml2);
        Insider.dom(selectors.appendLocation3).before(outerHtml3);

        /* OPT-150116 START */
        if (Insider.browser.getPlatform() !== 'web') {
            if (Insider.browser.getPlatform() === 'tablet' && window.innerWidth < 1014) {
                Insider.dom(selectors.appendLocationMobile2).before(outerHtmlMob3);
            } else if (Insider.browser.getPlatform() === 'mobile') {
                Insider.dom(selectors.appendLocationMobile2).before(outerHtmlMob3);
            }

            Insider.dom(selectors.appendLocationMobile3).after(outerHtmlMob3);
        }
        /* OPT-150116 END */
    };

    self.changePopUpPrices = (discountedPrice) => {
        Insider.dom(selectors.popUpText).accessNodes((node) => {
            const $price = Insider.dom(node);

            $price.text(discountedPrice).addClass(classes.goal);
        });
    };

    self.setObserver = (discountedPrice) => {
        const { popUpPrice } = selectors;
        const observer = new MutationObserver(() => {
            self.changePopUpPrices(discountedPrice);
        });

        observer.disconnect();

        if (Insider.dom(popUpPrice).exists()) {
            observer.observe(Insider.dom(popUpPrice).nodes[0], {
                childList: true,
            });
        }
    };

    /* OPT-150596 START */
    self.buildTabListCampaign = () => {
        const { priceList, priceListPlanName, priceListValue, priceListWrapper } = selectors;
        const { priceListText, discountPrice } = classes;

        if (Insider.systemRules.call('isOnCategoryPage')) {
            Insider.fns.onElementLoaded(priceList, () => {
                Insider.dom(`${ priceListValue }:not(:eq(0))`).addClass(priceListText);

                Insider.dom(priceList).accessNodes((node) => {
                    const originalPrice = Number(Insider.dom(priceListPlanName, node).text().slice(-2));
                    const discountedPrice = originalPrice - 10;

                    self.buildHTMLForListItem(Insider.dom(priceListWrapper, node).getNode(0), originalPrice);

                    Insider.dom(`${ priceListValue } span`, node).text(discountedPrice).addClass(discountPrice);
                });

                self.sendJoinGoal();
            }).listen();
        }
    };

    self.buildHTMLForListItem = (node, price) => {
        const { plpWrapper, goal } = classes;

        Insider.dom(node).append(`<span class="${ plpWrapper } ${ goal }">${ currencyText }${ price }</span>`);
    };

    self.sendJoinGoal = () => {
        Insider.eventManager.once(`pointerup.go:to:plan:${ variationId }`, selectors.priceList, ({ isPrimary }) => {
            if (isPrimary) {
                Insider.campaign.custom.storeJoinLog(variationId);

                Insider.campaign.custom.updateCampaignCookie({
                    joined: true
                }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
            }
        });
    };
    /* OPT-150596 END */

    return self.init();
})({});
/* OPT-149579 END */