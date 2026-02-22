/* OPT-177083 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 478 : 479;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const closeGoalId = 9;
    let productList = [];

    const storageNames = {
        categoryPage: `ins-category-page-${ variationId }`,
        totalPrice: `ins-total-price-${ variationId }`,
        sessionClose: `ins-session-close-${ variationId }`,
    };

    const config = {
        totalPriceLabel: 'Ukupna cena:',
        goToCart: 'Idite u korpu',
        closeButton: 'X',
        cartLink: 'https://komunamarket.rs/cart',
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        product: `ins-custom-product-${ variationId }`,
        productName: `ins-custom-product-name-${ variationId }`,
        productPrice: `ins-custom-product-price-${ variationId }`,
        productDetails: `ins-custom-product-details-${ variationId }`,
        pointerArrow: `ins-pointer-arrow-${ variationId }`,
        redirectContainer: `ins-redirect-container-${ variationId }`,
        infoContainer: `ins-info-container-${ variationId }`,
        totalPrice: `ins-total-price-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: 'button[aria-label="Cart"]',
    });

    self.init = () => {
        productList = Insider.storageAccessor.cartProductList()?.productList;

        if (Insider.campaign.segmentRuleValid(Insider.campaign.get(builderId))) {
            self.reset();
            self.listenCart();

            if (self.checkEligibilityToShow()) {
                self.showCampaign();
            }
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.listenCart = () => {
        Insider.eventManager.once(`cart:amount:update.cart:update:${ variationId }`, () => {
            productList = Insider.storageAccessor.cartProductList().productList;

            if (self.checkEligibilityToShow()) {
                self.showCampaign();
            }
        });
    };

    self.checkEligibilityToShow = () => {
        const { categoryPage, sessionClose } = storageNames;

        if (!Insider.fns.hasParameter('cart') && self.checkIsTotalPriceChanged()) {
            Insider.storage.localStorage.remove(categoryPage);
        }

        return (productList?.length > 0 && !Insider.systemRules.call('isOnCartPage') &&
                !Insider.storage.localStorage.get(categoryPage) &&
                !Insider.storage.session.get(sessionClose) &&
                ((Insider.dom(selectors.product)?.length / 2) !== productList?.length));
    };

    self.checkIsTotalPriceChanged = () => {
        const previousTotalPrice = Insider.storage.localStorage.get(storageNames.totalPrice);

        return previousTotalPrice > 0 && previousTotalPrice !== Insider.systemRules.call('getTotalCartAmount');
    };

    self.showCampaign = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.buildCSS();
            self.buildHTML();
            self.setEvents();
            self.setStorage('totalPrice');
        }

        Insider.campaign.custom.show(variationId);
    };

    self.buildCSS = () => {
        const { wrapper, container, product, productDetails, pointerArrow, productName, redirectContainer,
            infoContainer, closeButton, totalPrice } = selectors;

        const customStyle =
        `${ wrapper } {
            font-family: RocaTwo-Rg !important;
            display: flex;
            position: absolute;
            right: -16px;
            background: #fff;
            z-index: 9999;
            width: 290px;
            top: 55px;
            cursor: default;
            border-bottom-left-radius: 6px !important;
            border-bottom-right-radius: 6px !important;
        }
        ${ product } {
            display: flex;
            padding: 16px;
            width: 100%;
        }
        ${ product } img {
            width: 80px;
            height: 80px;
            aspect-ratio: 1 / 1 !important;
            margin-right: 15px;
        }
        ${ productDetails } {
            justify-content: start;
            display: flex;
            flex-direction: column;
            width: 100%;
            align-items: self-start;
            font-size: 14px;
            color: #000;
        }
        ${ pointerArrow } {
            position: absolute;
            top: -10px;
            right: 20px;
            width: 0;
            height: 0;
            border-left: 10px solid transparent;
            border-right: 10px solid transparent;
            border-bottom: 10px solid #fff;
        }
        ${ productName } {
            text-align: start;
        }
        ${ redirectContainer } {
            background: #004c37;
            color: #fff;
            height: 40px;
            display: flex;
            justify-content: center;
            align-items: center;
            border-bottom-left-radius: 5px !important;
            border-bottom-right-radius: 5px !important;
        }
        ${ infoContainer } {
            display: flex;
            justify-content: space-between;
            padding: 10px 16px;
            color: #000;
            border-bottom: solid 1px #E6E7EB !important;
        }
        ${ totalPrice } {
            font-size: 14px;
            font-weight: bold;
        }
        ${ closeButton } {
            cursor: pointer;
        }
        ${ container } {
            display: flex;
            width: 100%;
            flex-direction: column;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, container, product: productClass, productName, productPrice, goal, productDetails,
            pointerArrow, redirectContainer, infoContainer, totalPrice: totalPriceClass, closeButton } = classes;
        const { cartLink, goToCart, totalPriceLabel } = config;

        const totalPrice = productList.reduce((total, product) => total + (product.price * product.quantity), 0);
        const productsHtml = productList.map((product) => {
            const { img, name, price, quantity } = product;

            const productHtml =
            `<div class="${ productClass }">
                <img src="${ img }">
                <div class="${ productDetails }">
                    <div class="${ productName }">${ decodeURIComponent(name) }</div>
                    <div class="${ productPrice }">${ self.formatPrice(price * quantity) }</div>
                </div>
            </div>`;

            return productHtml;
        }).join('');

        const outerHtml =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ pointerArrow }"></div>
            <div class="${ container }">
                <div class="${ infoContainer }">
                    <div class="${ totalPriceClass }">
                        ${ totalPriceLabel } ${ self.formatPrice(totalPrice) }
                    </div>
                    <div class="${ closeButton }">
                        <svg fill="#000000" width="20px" height="20px" viewBox="-6 -6 24 24" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMinYMin" class="jam jam-close"><path d='M7.314 5.9l3.535-3.536A1 1 0 1 0 9.435.95L5.899 4.485 2.364.95A1 1 0 1 0 .95 2.364l3.535 3.535L.95 9.435a1 1 0 1 0 1.414 1.414l3.535-3.535 3.536 3.535a1 1 0 1 0 1.414-1.414L7.314 5.899z' /></svg>
                    </div>
                </div>
                ${ productsHtml }
                <a href="${ cartLink }" class="${ redirectContainer }">
                    ${ goToCart }
                </a>
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).append(outerHtml);
    };

    self.formatPrice = (price) => {
        const format = new Intl.NumberFormat('sr-RS', {
            style: 'currency',
            currency: 'RSD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

        return format.format(price);
    };

    self.setEvents = () => {
        const { redirectContainer, closeButton } = selectors;

        Insider.eventManager.once(`click.campaign:actions:${ variationId }`,
            `${ closeButton }, ${ redirectContainer }`, (event) => {
                const $target = Insider.dom(event.target);

                if ($target.parents(closeButton).is(closeButton) || $target.is(closeButton)) {
                    self.reset();
                    self.sendCloseGoal();
                    self.setStorage('closeSession', 'session');
                } else if ($target.parents(redirectContainer).is(redirectContainer) || $target.is(redirectContainer)) {
                    self.setStorage('categoryPage');
                }
            });
    };

    self.sendCloseGoal = () => {
        Insider.utils.opt.sendCustomGoal(builderId, closeGoalId, false);
    };

    self.setStorage = (storageValue, storageType = 'localStorage') => {
        const { categoryPage, totalPrice, sessionClose } = storageNames;

        const storageValueConfig = {
            categoryPage: { name: categoryPage, value: true },
            totalPrice: { name: totalPrice, value: Insider.systemRules.call('getTotalCartAmount') },
            closeSession: { name: sessionClose, value: true }
        };

        const storageConfig = storageValueConfig[storageValue];

        if (storageConfig) {
            Insider.storage[storageType].set(storageConfig);
        }
    };

    self.init();
})({});
/* OPT-177083 END */