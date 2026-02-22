/* OPT-134397 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 455 : 454;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        customWrapper: `ins-custom-wrapper-${ variationId }`,
        innerWrapper: `ins-inner-wrapper-${ variationId }`,
        leftContainer: `ins-left-container-${ variationId }`,
        productName: `ins-product-name-${ variationId }`,
        productSizes: `ins-product-sizes-${ variationId }`,
        sizeTitle: `ins-size-title-${ variationId }`,
        sizeList: `ins-size-list-${ variationId }`,
        size: `ins-product-size-${ variationId }`,
        activeSize: `ins-active-size-${ variationId }`,
        disabledSize: `ins-disabled-size-${ variationId }`,
        selectedSize: `ins-selected-size-${ variationId }`,
        rightContainer: `ins-right-container-${ variationId }`,
        productPrices: `ins-product-prices-${ variationId }`,
        originalPrice: `ins-original-price-${ variationId }`,
        price: `ins-product-price-${ variationId }`,
        redColor: `ins-red-color-${ variationId }`,
        buttonGroup: `ins-button-group-${ variationId }`,
        addToCartButton: `ins-add-to-cart-button-${ variationId }`,
        addToWishlistButton: `ins-add-to-wishlist-button-${ variationId }`,
        wishlistIcon: `ins-wishlist-icon-${ variationId }`,
        showWrapper: `ins-show-wrapper-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        nativeAddToCartButton: '#button-addtocart',
        nativeWishlistButton: '[aria-label="save to wishlist"]',
        observerElement: '#product-form .list_option:first'
    });

    const product = Insider.systemRules.call('getCurrentProduct');

    self.init = () => {
        if (variationId && Insider.systemRules.call('isOnProductPage')) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setCss();
                self.buildHtml();
                self.showHideCustomWrapper();
                self.setEventListeners();
                self.setMutationObserver();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { customWrapper, style } = selectors;

        Insider.dom(`${ customWrapper }, ${ style }`).remove();
    };

    self.setCss = () => {
        const { customWrapper, innerWrapper, leftContainer, productName, sizeTitle, sizeList, size, activeSize,
            disabledSize, rightContainer, productPrices, originalPrice, price, buttonGroup, addToCartButton,
            addToWishlistButton, wishlistIcon, selectedSize, showWrapper, redColor } = selectors;

        const styleText =
        `${ customWrapper } {
            display: flex;
            justify-content: center;
            position: fixed;
            top: auto;
            left: 0;
            right: 0;
            bottom: 0;
            height: auto;
            width: ${ isMobile ? '100vw;' : '100%;' }
            padding: ${ isMobile ? '24px;' : '8px;' }
            overflow-y: auto;
            border-top: 1px solid rgba(0, 0, 0, 0.12);
            z-index: 9999;
            background: rgb(248, 248, 248);
            transition: transform 225ms cubic-bezier(0, 0, 0.2, 1) 0ms;
            transform: translateY(100%);
        }
        ${ innerWrapper } {
            display: flex;
            align-self: center;
            max-width: 1536px;
            justify-content: space-between;
            width: 100%;
        }
        ${ leftContainer } {
            width: calc(70% - 300px);
            margin-right: 12px;
            display: ${ isMobile ? 'none;' : 'flex;' }
            flex-direction: column;
        }
        ${ productName } {
            font-size: 1.875rem;
            line-height: 2.25rem;
            letter-spacing: -.25px;
            text-transform: uppercase;
            font-weight: 500;
            font-family: Oswald,sans-serif;
            margin-bottom: 8px;
        }   
        ${ sizeTitle } {
            color: #000000;
            font-weight: 600;
            font-size: .875rem;
            line-height: 1.375rem;
            margin-bottom: 6px;
        }
        ${ sizeList } {
            padding: 6px 6px 0px;
            display: flex;
            grid-template-columns: repeat(3, 1fr);
            gap: 8px;
        }
        ${ size } {
            font-weight: 400;
            font-size: .875rem;
            line-height: 1.375rem;
            border: 1px solid #e5e7eb;
            border-radius: 2px;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            height: 54px;
            position: relative;
            overflow: hidden;
            min-width: 60px;
            text-align: center;
            padding: 0 5px;
        }
        ${ activeSize } {
            border: 1px solid #000;
        }
        ${ disabledSize } {
            color: #c7c7c7;
        }
        ${ disabledSize }::after {
            background: #eaeaea;
            content: "";
            display: block;
            height: 200%;
            position: absolute;
            transform: rotate(48deg);
            width: 1px;
        }
        ${ rightContainer } {
            width: ${ isMobile ? '100%;' : '30%;' }
            display: flex;
            flex-direction: column;
            justify-content: end;
        }
        ${ productPrices } {
            display: ${ isMobile ? 'none;' : 'flex;' }
            padding-bottom: 8px;
        } 
        ${ originalPrice } {
            text-decoration-line: line-through;
            color: #9c9c9c;
            letter-spacing: -.25px;
            font-weight: 400;
            font-size: 1.5rem;
            line-height: 2rem;
            font-family: Oswald,sans-serif;
            margin-right: 5px;
        }
        ${ price } {
            color: #000000;
            letter-spacing: -.25px;
            font-weight: 400;
            font-size: 1.5rem;
            line-height: 2rem;
            font-family: Oswald,sans-serif;
        }
        ${ redColor } {
            color: #e80c0c !important;
        }
        ${ buttonGroup } {
            display: flex;
            gap: 8px;
        }
        ${ addToCartButton } {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 10px;
            color: #ffffff;
            font-size: 1rem;
            line-height: 1.5rem;
            padding: 0.75rem 2rem;
            width: 100%;
            background-color: #000000;
            border-radius: 0.375rem;
            font-weight: 500;
            font-family: Oswald,sans-serif;
            cursor: pointer;
        }
        ${ addToWishlistButton } {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0.75rem;
            border-radius: 0.375rem;
            background: #9C9C9C !important;
            cursor: pointer;
            width: 56px;
            height: 48px;
        }
        ${ wishlistIcon } {
            width: 14px;
        }
        ${ selectedSize } {
            font-weight: 400;
        }
        ${ showWrapper } {
            transform: translateY(0%) !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHtml = () => {
        const { customWrapper, innerWrapper, leftContainer, productName, productSizes, sizeTitle, sizeList,
            selectedSize, rightContainer, productPrices, originalPrice, price, buttonGroup, addToCartButton,
            addToWishlistButton, wishlistIcon, redColor, join } = classes;

        const config = {
            sizeTitle: 'Size',
            addToCart: 'ADD TO BAG'
        };

        const discountedPrice = product.originalPrice !== product.price ? `$${ product.originalPrice }` : '';

        const html =
        `<div class="${ customWrapper } ${ join }">
            <div class="${ innerWrapper }">
                <div class="${ leftContainer }">
                    <div class="${ productName }">${ decodeURIComponent(product.name) || '' }</div>
                    <div class="${ productSizes }">
                        <div class="${ sizeTitle }">${ config.sizeTitle }:&nbsp;<span class="${ selectedSize }"></span></div>
                        <div class="${ sizeList }">${ self.buildSizeOptions() }</div>
                    </div>
                </div>
                <div class="${ rightContainer }">
                    <div class="${ productPrices }">
                        <div class="${ originalPrice }">${ discountedPrice }</div>
                        <div class="${ price } ${ discountedPrice ? redColor : '' }">$${ product.price || '' }</div>
                    </div>
                    <div class="${ buttonGroup }">
                        <div class="${ addToCartButton } ${ join }">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_1555_370)">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M0.875 6.125H13.125V13.1225H0.875V6.125Z" fill="white" stroke="white" stroke-width="2"></path>
                                <path d="M3.49707 5.25C3.51875 2.33333 4.69084 0.875 7.01333 0.875C9.33582 0.875 10.4971 2.33333 10.4971 5.25" stroke="white" stroke-width="2"></path>
                                </g>
                                <defs>
                                <clipPath id="clip0_1555_370">
                                    <rect width="14" height="14" fill="white"></rect>
                                </clipPath>
                                </defs>
                            </svg>
                            ${ config.addToCart }
                        </div>
                        <div class="${ addToWishlistButton } ${ join }">
                            <img src="https://www.everlastboxing.com.au/cdn/shop/t/205/assets/icon-wishlist.svg?v=143009024333387083881679535505" class="${ wishlistIcon }"></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;

        Insider.dom('body').append(html);
    };

    self.buildSizeOptions = () => {
        let sizesHtml = '';

        Insider.dom('#product-form .list_option:first li').accessNodes((element) => {
            const $option = Insider.dom(element);

            sizesHtml += `<div class="${ classes.size } ${ $option.hasClass('out-stock') ? classes.disabledSize : '' }">${ $option.text().trim() }</div>`;
        });

        return sizesHtml;
    };

    self.showHideCustomWrapper = () => {
        const { nativeAddToCartButton, customWrapper } = selectors;

        const $addToCartButton = Insider.dom(nativeAddToCartButton).nodes[0];
        const $customWrapper = Insider.dom(customWrapper);

        if (Insider.fns.isFunction($addToCartButton.getBoundingClientRect)) {
            if (($addToCartButton.getBoundingClientRect().bottom || 0) - 85 <= 0) {
                $customWrapper.addClass(classes.showWrapper);
            } else {
                $customWrapper.removeClass(classes.showWrapper);
            }
        } else {
            Insider.logger.log('getBoundingClientRect is not a function');
        }
    };

    self.setEventListeners = () => {
        const { size, addToCartButton, addToWishlistButton, nativeAddToCartButton, nativeWishlistButton } = selectors;
        const eventType = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once(`${ eventType }.ins:product:size:${ variationId }`, size, (event) => {
            Insider.dom(`#product-form .list_option:first li:contains(${ event.target.textContent }):first`).click();
        });

        Insider.eventManager.once(`${ eventType }.ins:add:to:cart:${ variationId }`, addToCartButton, () => {
            Insider.dom(nativeAddToCartButton).click();
        });

        Insider.eventManager.once(`${ eventType }.ins:add:to:wishlist:${ variationId }`, addToWishlistButton, () => {
            Insider.dom(nativeWishlistButton).click();
        });

        Insider.eventManager.once(`scroll.sticky:add:to:cart:${ variationId }`, window, Insider.fns.debounce(() => {
            self.showHideCustomWrapper();
        }, 100));

        if (isMobile) {
            Insider.eventManager.once(`cart:count:update.cart:count:listener:${ variationId }`, ({ detail }) => {
                const isProductAdded = (detail || {}).isAddedToCart;
                const goalId = 52;

                if (isProductAdded) {
                    Insider.storage.localStorage.remove(`sp-goal-${ variationId }-${ goalId }`);

                    if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                        Insider.__external.sendCustomGoal(builderId, goalId, true);
                    } else {
                        Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
                    }
                }
            });
        }
    };

    self.setMutationObserver = () => {
        if (Insider.dom(selectors.observerElement).exists()) {
            Insider.__external.miniCartObserver134397 && Insider.__external.miniCartObserver134397.disconnect();

            Insider.__external.miniCartObserver134397 = new MutationObserver(() => {
                const activeSize = Insider.dom('#product-form .list_option:first li.item_option.active').text().trim();

                Insider.dom(selectors.selectedSize).text(Insider.dom('#product-form #value-size').text().trim());

                Insider.dom(selectors.size).removeClass(classes.activeSize);
                Insider.dom(`${ selectors.size }:contains(${ activeSize }):first`).addClass(classes.activeSize);
            });

            Insider.__external.miniCartObserver134397.observe(
                Insider.dom(selectors.observerElement).nodes[0],
                {
                    attributes: true,
                    childList: true,
                    characterData: true,
                    subtree: true
                });
        }
    };

    self.init();
})({});

false;
/* OPT-134397 END */