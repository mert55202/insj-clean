((self) => {
    const builderId = 350;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const { name: browserName } = Insider.browser;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        adjustMiniCart: `ins-adjust-mini-cart-${ variationId }`,
        adjustMiniCartRecommender: `ins-adjust-mini-cart-recommender-${ variationId }`,
        smartRecommenderWrapper: `ins-preview-wrapper-${ variationId }`,
        notificationContent: `ins-notification-content-${ variationId }` /* OPT-172589 */
    };

    const selectors = Object.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes[key] }`;

        return accumulator;
    }, {
        miniCart: '#miniCart',
        miniCartRecommender: '.minicart-recommendations',
        miniCartWrapper: '.minicart-wrapper',
        miniCartButtonOverlay: 'srg-cart-icon #srg-overlay-container',
    });

    self.init = () => {
        self.setEvents();
    };

    self.setEvents = () => {
        if (!Insider.__external.mutationObserver110106) {
            Insider.fns.onElementLoaded(selectors.miniCartButtonOverlay, ($miniCartButtonOverlay) => {
                Insider.__external.mutationObserver110106 =
                    new MutationObserver((mutationRecords) => setTimeout(() => {
                        ((mutationRecords[0] || {}).addedNodes || []).length > 0 && self.checkCartCount();
                    }, 1000));

                Insider.__external.mutationObserver110106.observe($miniCartButtonOverlay.nodes[0], { childList: true });
            }).listen();
        }

        Insider.eventManager.once(`cart:count:update.${ variationId }`, (event, details) => {
            !details.isAddedToCart && self.checkCartCount();
        });
    };

    self.checkCartCount = () => {
        setTimeout(() => {
            const cartProductCount = (Insider.storageAccessor.cartProductList().productList || []).length;

            self.reset(cartProductCount);

            if (cartProductCount > 0) {
                if (variationId && !isControlGroup) {
                    self.addCss();
                    self.adjustElements();
                }

                Insider.campaign.info.show(variationId);
            }
        }, 1500);
    };

    self.reset = (cartProductCount) => {
        const { smartRecommenderWrapper, style, miniCart, miniCartRecommender } = selectors;

        Insider.dom(`${ cartProductCount === 0 ? `${ smartRecommenderWrapper }, ` : '' }${ style }`).remove();

        if (cartProductCount === 0) {
            Insider.dom(miniCart).removeClass(classes.adjustMiniCart);
            Insider.dom(miniCartRecommender).removeClass(classes.adjustMiniCartRecommender);
        }
    };

    self.addCss = () => {
        const { adjustMiniCart, miniCartWrapper, adjustMiniCartRecommender, smartRecommenderWrapper } = selectors;

        const style =
        `${ adjustMiniCart } { 
            position: relative !important;
        }
        ${ adjustMiniCart } ${ smartRecommenderWrapper } { 
            width: ${ browserName === 'Firefox' ? 22 : 20 }rem !important;
        }
        ${ adjustMiniCart } ${ miniCartWrapper } { 
            max-width: calc(100% - ${ browserName === 'Firefox' ? 22 : 20 }rem);
        }
        ${ adjustMiniCartRecommender } { 
            opacity: 0;
            user-select: none;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.adjustElements = () => {
        const { miniCartRecommender, smartRecommenderWrapper, miniCart, notificationContent } = selectors; /* OPT-172589 */
        const { adjustMiniCart, adjustMiniCartRecommender } = classes;

        Insider.dom(miniCart).addClass(adjustMiniCart);

        Insider.fns.onElementLoaded(miniCartRecommender, ($miniCartRecommender) => {
            $miniCartRecommender.addClass(adjustMiniCartRecommender);

            setTimeout(() => {
                Insider.dom(notificationContent).removeAttr('style'); /* OPT-172589 */
            }, 777);
        }).listen();

        Insider.fns.onElementLoaded(smartRecommenderWrapper, ($smartRecommenderWrapper) => {
            browserName === 'Firefox' && $smartRecommenderWrapper.find('.ins-web-smart-recommender-body-wrapper')
                .css('transform', 'translateX(15px)');

            setTimeout(() => {
                Insider.dom(notificationContent).removeAttr('style'); /* OPT-172589 */
            }, 777);
        }).listen();
    };

    self.init();
})({});

false;