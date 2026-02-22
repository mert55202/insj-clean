/* OPT-147758 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 3001 : 3002; /* OPT-148499 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');
    const isOnCartPage = Insider.systemRules.call('isOnCartPage');
    const isSafari = Insider.browser.name === 'Safari';
    let selectorIndex = -1;
    let defaultCtaButtonText = '';

    const storageNames = {
        campaignJoinedFromUCD: 'ins-profile-147758',
        couponCode: `ins-coupon-code-${ variationId }`,
        campaign: `sp-camp-${ variationId }`
    };

    const eventNames = {
        changeProductOptions: `${ isDesktop ? 'click' : 'touchend' }.change:product:option:${ variationId }`,
        addToCartButton: `${ isDesktop ? 'click' : 'touchend' }.add:to:cart:${ variationId }`,
    };

    const config = {
        /* OPT-148499 START */
        neededProductIds: ['SM-X910NZAAMEA', 'SM-X910NZEAMEA', 'SM-X916BZAAMEA', 'SM-X916BZEAMEA', 'SM-X916BZEEMEA', 'SM-X916BZEIMEA', 'SM-X916BZAEMEA', 'SM-X916BZAIMEA', 'SM-X810NZAAMEA', 'SM-X810NZEAMEA', 'SM-X816BZAAMEA', 'SM-X816BZEAMEA', 'SM-X710NZAAMEA', 'SM-X710NZAEMEA', 'SM-X710NZEAMEA', 'SM-X710NZEEMEA', 'SM-X716BZAAMEA', 'SM-X716BZAEMEA', 'SM-X716BZEAMEA', 'SM-X716BZEEMEA'],
        ctaText: 'Copy Code & Add to Cart',
        genericCode: 'TESTCODE',
        /* OPT-148499 END */
        productPageTotalSummaryText: 'Copy code and get up to an extra AED 300 off',
        buttonText: ' and copy code',
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        backgroundColor: `ins-add-background-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        mount: `ins-custom-mount-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        ctaWrapper: '.hubble-product__total-cta-wrap',
        productOptionsContainer: '.hubble-product__options-content',
        redeemCodeWrapper: 'div#js-add-promo-voucher-wrapper',
        redeemCodeInput: 'input#promocode',
        redeemCodeButton: 'button.btn.btn-default.btn-apply-voucher.submit-promo-code',
        /* OPT-148499 START */
        appendLocation: ['.hubble-price-bar__price-total-text', '.s-total-price'],
        addToCart: ['.price-bar-cart-btn', '.addon-continue-btn'],
        /* OPT-148499 END */
    });

    self.init = () => {
        //if (variationId && (self.isButtonExists() || isOnCartPage)) {
            self.reset();
            self.buildCampaign();
        //}
    };

    self.isButtonExists = () => {
        const { buttonText } = config;
        const addToCartTexts = ['Continue', 'Add to cart', `Continue${ buttonText }`, `Add to cart${ buttonText }`];

        if (isOnProductPage) {
            return selectors.addToCart.every((selector, index) => {
                const $addToCart = Insider.dom(selector);

                if ($addToCart.exists() && Insider.fns.has(addToCartTexts, $addToCart.text().trim())) {
                    if (!defaultCtaButtonText) {
                        defaultCtaButtonText = $addToCart.text().trim();
                    }

                    selectorIndex = index;

                    return true;
                }
            });
        }
    };

    self.reset = () => {
        const { backgroundColor } = classes;
        const { style, wrapper, redeemCodeButton } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();

        if (isOnCartPage) {
            Insider.dom(redeemCodeButton).removeClass(backgroundColor);
        }
    };

    self.buildCampaign = () => {
        const { redeemCodeWrapper, addToCart, productOptionsContainer } = selectors;
        const { neededProductIds, ctaText } = config;

        if (isOnProductPage) {
            //if (neededProductIds.includes(Insider.systemRules.call('getCurrentProduct').id)) {
                const $addToCart = Insider.dom(addToCart[selectorIndex]);

                if (!isControlGroup) {
                    self.buildCSS();
                    self.buildHTML();

                    /* OPT-148499 START */
                    self.listenText();
                    // self.listenSecondCta();
                    /* OPT-148499 END */

                    const { changeProductOptions, addToCartButton } = eventNames;

                    Insider.eventManager.once(changeProductOptions, productOptionsContainer, () => {
                        setTimeout(() => {
                            $addToCart.removeClass(classes.goal);

                            self.init();
                        }, 2000);

                    });

                    Insider.eventManager.once(`click.send:force:join:${ variationId }`, addToCart[0], (event) => {
                        if (Insider.fns.has(neededProductIds, $addToCart.data('modelcode')) &&
                            !Insider.dom(event.currentTarget).hasClass(classes.goal)) {
                            Insider.campaign.custom.storeJoinLog(variationId);
                            Insider.campaign.custom.updateCampaignCookie({
                                joined: true
                            }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
                        }
                    });

                    if (isSafari) {
                        Insider.eventManager.once(addToCartButton, addToCart[selectorIndex], () => {
                            if (!Insider.storageAccessor.customAttributes().is_campaign_joined) {
                                setTimeout(() => {
                                    $addToCart.removeClass(classes.goal);

                                    Insider.logger.log('API Initialized OPT-147758');

                                    Insider.eventManager.dispatch('init-manager:re-initialize');
                                }, 1000);

                            }
                        });
                    }

                    /* OPT-148499 START */
                    const $buttons = Insider.dom(`${ addToCart[0] }, ${ addToCart[1] }`);

                    if (Insider.fns.has(neededProductIds, $buttons.data('modelcode'))) {

                        Insider.dom(addToCart[0]).text(ctaText);

                        setTimeout(() => {
                            Insider.dom(addToCart[0]).addClass(classes.goal);
                        }, 2000);
                    }
                    /* OPT-148499 END */
                }

                Insider.campaign.custom.show(variationId);
            //}
        } else if (isOnCartPage) {
            const { campaign, campaignJoinedFromUCD } = storageNames;

            Insider.fns.onElementLoaded(redeemCodeWrapper, () => {
                if (Insider.storage.localStorage.get(campaign)?.joined) {
                    self.pasteCodeToRedeem();
                }

                if (isSafari) {
                    setTimeout(() => {
                        if (Insider.storage.session.get(campaignJoinedFromUCD)) {
                            self.pasteCodeToRedeem();
                        }
                    }, 4500);
                }

            }).listen();
        }
    };

    self.buildCSS = () => {
        const { wrapper } = selectors;
        const customStyle =
        `${ wrapper } {
            margin-top: 4px;
            font-size: .83333333vw;
            font-weight: bold;
            text-align: right; /* OPT-148499 */
            letter-spacing: 0;
        }
        @media screen and (min-width: 1470px) {
            ${ wrapper } {
                font-size: 12px;
            }
        }
        @media screen and (max-width: 534px) {
            ${ wrapper } {
                font-size: 2.9vw !important;
                text-align: left; /* OPT-148499 */
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = ($element) => {
        const { wrapper, goal, wrapper: wrapperSelector } = classes;
        const { productPageTotalSummaryText } = config;
        const { appendLocation } = selectors;

        Insider.dom(wrapperSelector).remove();

        const outerHTML = `<p class="${ wrapper } ${ goal }">${ productPageTotalSummaryText }</p>`;

        Insider.dom($element || appendLocation[0]).after(outerHTML);
    };

    /* OPT-148499 START */
    self.listenText = () => {
        const { appendLocation, mount, addToCart, wrapper } = selectors;
        const { goal, mount: mountClass } = classes;

        Insider.fns.onElementLoaded(`${ appendLocation[0] }:visible:has(:not(${ mount }))`, ($element) => {
            Insider.dom($element).addClass(mountClass);

            if (Insider.fns.has(config.neededProductIds, Insider.systemRules.call('getCurrentProduct').id)) {
                Insider.dom(wrapper).remove();

                self.buildHTML(appendLocation[0]);

                Insider.dom(addToCart[0]).text(config.ctaText).addClass(goal);
            }

            self.listenText();
        }).listen();
    };

    /* self.listenSecondCta = () => {
        const { appendLocation, mount, addToCart, wrapper } = selectors;
        const { goal, mount: mountClass } = classes;

        Insider.fns.onElementLoaded(`${ appendLocation[1] }:visible:has(:not(${ mount }))`, ($element) => {
            Insider.dom($element).addClass(mountClass);

            Insider.dom(wrapper).remove();

            self.buildHTML(appendLocation[1]);

            Insider.dom(addToCart[1]).text(config.ctaText).addClass(goal);

            self.listenSecondCta();
        }).listen();
    }; */
    /* OPT-148499 END */

    self.pasteCodeToRedeem = () => {
        const { redeemCodeInput, redeemCodeButton, backgroundColor } = selectors;

        insider_object?.basket.line_items?.some((item) => {
            if (config.neededProductIds.includes(item.product.id)) {
                if (!isControlGroup) {
                    Insider.dom(redeemCodeInput).val(config.genericCode);
                    Insider.dom(redeemCodeButton).removeAttr('disabled').addClass(backgroundColor)
                        .css('background-color', 'rgb(33, 137, 255)', 'important');
                }

                Insider.campaign.custom.show(variationId);

                return true;
            }
        });
    };

    setTimeout(self.init, 2000);
})({});
/* OPT-147758 END */