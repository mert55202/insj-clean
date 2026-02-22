/* OPT-132635 START */
((self) => {
    'use strict';

    /* OPT-135501 START */
    const deviceType = Insider.browser.getPlatform();

    const builderId = {
        web: 179,
        mobile: 180,
        tablet: 181
    }[deviceType];
    /* OPT-135501 END */

    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        boldText: `ins-bold-text-${ variationId }`, /* OPT-135501 */
        priceModification: `ins-price-modification-${ variationId }`,
        specialPriceModification: `ins-special-price-modification-${ variationId }`,
    };

    const variationName = {
        web: {
            c126: 'red',
            c132: 'red+bold',
        },
        mobile: {
            c128: 'red',
            c133: 'red+bold'
        },
        tablet: {
            c131: 'red',
            c134: 'red+bold',
        }
    }[deviceType][variationId];

    const isVariationBold = variationName === 'red+bold';

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => { /* OPT-135501 */
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        price: '.price',
        specialPrice: '.special-price .price',
        originalPrice: '.ins-original-price-text',
        discountPrice: '.ins-discount-price-text',
        priceContainer: '.ins-product-price-container',
        smartRecommender: '.ins-preview-wrapper',
        queryPrice: '.sqr-price',
        queryDiscountPrice: '.sqr-price.sqr-discount-price',
        queryNormalPrice: '.sqr-price.sqr-normal-price'
    });

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            self.domManipulation();
            self.setEvents();
        }
    };

    self.reset = () => {
        Insider.dom(`${ selectors.style }`).remove();
    };

    self.buildCSS = () => {
        const { priceModification, specialPriceModification, boldText } = selectors; /* OPT-135501 */

        const style =
        /* OPT-135501 START */
        `${ boldText } {
            font-weight: bold !important;
        }
        /* OPT-135501 END */
        ${ priceModification } { 
            color: red !important;
            ${ isVariationBold ? 'font-weight: bold !important;' : '' }  /* OPT-135501 */
        }
        ${ specialPriceModification } { 
            color: white !important; 
            background-color: red !important; ; 
            padding: 0.1rem 0.2rem 0.1rem 0.2rem !important; ;
            line-height: 150% !important; ;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.domManipulation = () => {
        const { price, specialPrice, specialPriceChildren, priceContainer, originalPrice, discountPrice,
            smartRecommender, } = selectors;
        const { priceModification, specialPriceModification } = classes;

        if (!Insider.systemRules.call('isOnCartPage')) {
            Insider.dom(price).accessNodes((item) => {
                Insider.dom(item).text(self.changePrice(item)).addClass(priceModification);
            });

            Insider.dom(specialPrice).accessNodes((item) => {
                Insider.dom(item).text(self.changePrice(item)).addClass(specialPriceModification);
            });

            Insider.dom(specialPriceChildren).accessNodes((item) => {
                Insider.dom(item).text(self.changePrice(item)).css('color', 'red');
            });

            Insider.fns.onElementLoaded(smartRecommender, () => {
                setTimeout(() => {
                    Insider.dom(priceContainer).accessNodes((item) => {
                        const $item = Insider.dom(item); /* OPT-135501 */
                        const titleCheck = $item.text().trim().slice(0, 7);

                        if ( titleCheck !== 'Normale' && titleCheck !== 'Aanbied') {
                            $item.text(self.changePrice(item)).css('color', 'red', 'important');
                            isVariationBold && $item.addClass(classes.boldText); /* OPT-135501 */
                        }
                    });
                }, 1000);
            }).listen();

            Insider.fns.onElementLoaded(smartRecommender, () => {
                setTimeout(() => {
                    Insider.dom(originalPrice).accessNodes((item) => {
                        Insider.dom(item).text(self.changePrice(item)).css('color', 'red', 'important');
                    });

                    Insider.dom(discountPrice).accessNodes((item) => {
                        const $item = Insider.dom(item); /* OPT-135501 */

                        $item.text(self.changePrice(item)).addClass(specialPriceModification)
                            .css('color', 'white', 'important'); /* OPT-135501 */

                        isVariationBold && $item.addClass(classes.boldText); /* OPT-135501 */

                    });
                }, 1000);
            }).listen();
        }
    };

    self.setEvents = () => {
        Insider.__external.searchMutationObserverOPTXXXX = new MutationObserver(() => {
            Insider.eventManager.dispatch('search');
        });
        Insider.eventManager.once('search.search', window, Insider.fns.debounce(() => {
            const { queryPrice, queryDiscountPrice, queryNormalPrice } = selectors;
            const { priceModification, specialPriceModification } = classes;

            Insider.dom(queryPrice).accessNodes((item) => {
                Insider.dom(item).text(self.changePrice(item)).addClass(priceModification);
            });

            Insider.dom(queryDiscountPrice).accessNodes((item) => {
                const $item = Insider.dom(item); /* OPT-135501 */

                $item.text(self.changePrice(item)).addClass(specialPriceModification)
                    .css('color', 'white', 'important'); /* OPT-135501 */

                isVariationBold && $item.addClass(classes.boldText); /* OPT-135501 */
            });

            Insider.dom(queryNormalPrice).accessNodes((item) => {
                Insider.dom(item).text(self.changePrice(item)).addClass(priceModification);
            });
        }, 100));

        Insider.fns.onElementLoaded('.sooqrSearchResults', () => {

            Insider.__external.searchMutationObserverOPTXXXX.observe(Insider.dom('.sooqrSearchResults').nodes[0], {
                childList: true,
                subtree: true
            });
        } ).listen();
    };

    self.changePrice = (element) => {
        const priceNode = Insider.dom(element).text().trim();
        const formattedPrice = priceNode.replace('€', '').replace(',00', ',-').replace(',99', ',-').trim();

        return formattedPrice;
    };

    self.init();
})({});

true;
/* OPT-132635 END */