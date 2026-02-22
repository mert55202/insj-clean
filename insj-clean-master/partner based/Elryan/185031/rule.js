/* OPT-182816 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const language = Insider.systemRules.call('getLang');
    const threshold = 150000;
    const config = {
        ar_IQ: {
            builderId: isDesktop ? 42 : 44,
            badgeImageUrl: 'https://web-image.useinsider.com/elryan/defaultImageLibrary/arabic-1741004449.png'
        },
        en_US: {
            builderId: isDesktop ? 41 : 43,
            badgeImageUrl: 'https://web-image.useinsider.com/elryan/defaultImageLibrary/free%20delivery%20eng%20%281%29-1741004449.png'
        },
    }[language];

    const { builderId, badgeImageUrl } = config;

    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        badge: `ins-custom-badge-${ variationId }`,
        relative: `ins-custom-relative-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        sliderProduct: '.product-slider__slide',
        sliderPrice: '.price-regular, .cl-red',
        recommenderProduct: isDesktop ? '.ins-web-smart-recommender-box-item' : '.ins-mobile-web-smart-recommender-box-item',
        productPageImage: '.product-gallery__carousel',
        listingProducts: '.product-listing',
        listingProduct: '.product-listing .col-sm-6',
        price: 'div[data-element-name="Sale Price"] .ins-product-price',
        arrows: '.hooper-next, .hooper-prev',
        hooperSlide: '.hooper-slide',
    });

    self.init = () => {
        if (Insider.campaign.get(variationId ?? '').hus ? Insider.storage.get('ucd-segment-data')[builderId]
            : variationId) {
            if (Insider.systemRules.call('isOnCategoryPage')) {
                self.checkNewListingProducts();
            }

            self.createBadge();
            self.setEvents();

            return true;
        }
    };

    self.checkNewListingProducts = () => {
        const { listingProducts, listingProduct } = selectors;

        const $listingProducts = Insider.dom(listingProducts);

        if ($listingProducts.exists()) {
            let lastKnownChildCount = 0;

            if (Insider.__external.MutationObserver182816) {
                Insider.__external.MutationObserver182816.disconnect();
            }

            Insider.__external.MutationObserver182816 = new MutationObserver(Insider.fns.debounce((mutations) => {
                mutations.forEach(() => {
                    const currentChildCount = Insider.dom(listingProduct).length;

                    if (currentChildCount > lastKnownChildCount) {
                        self.createBadge();

                        lastKnownChildCount = currentChildCount;
                    }
                });
            }, 100));

            Insider.__external.MutationObserver182816.observe(
                $listingProducts.getNode(0),
                {
                    attributes: false,
                    childList: true,
                    characterData: false,
                    subtree: true
                });
        }
    };

    self.createBadge = () => {
        const { sliderProduct, recommenderProduct, productPageImage, listingProduct, hooperSlide, price,
            sliderPrice, badge } = selectors;

        self.reset();
        self.buildCSS();

        Insider.dom(`${ sliderProduct }, ${ recommenderProduct }, ${ productPageImage }, ${ listingProduct },
            ${ hooperSlide }`).accessNodes(($product) => {
            const $currentProduct = Insider.dom($product);

            if (($currentProduct.is(sliderProduct) &&
                    Number($currentProduct.find(sliderPrice).text().trim().replace(/\D/g, '')) > threshold) ||
                ($currentProduct.is(recommenderProduct) &&
                    Number($currentProduct.find(price).text().replace(/\D/g, '')) > threshold) ||
                ($currentProduct.is(productPageImage) &&
                    Insider.systemRules.call('getCurrentProduct').price > threshold) ||
                ($currentProduct.is(listingProduct) &&
                    Number($currentProduct.find(sliderPrice).text().trim().replace(/\D/g, '')) > threshold) ||
                ($currentProduct.is(hooperSlide) &&
                    Number($currentProduct.find(sliderPrice).text().trim().replace(/\D/g, '')) > threshold)) {
                self.buildHTML($product);
            }
        });

        Insider.fns.onElementLoaded(recommenderProduct, () => {
            setTimeout(() => {
                const $recommenderProduct = Insider.dom(recommenderProduct);

                $recommenderProduct.find(badge).remove();

                $recommenderProduct.accessNodes(($product) => {
                    if (Number(Insider.dom($product).find(price).text().replace(/\D/g, '')) > threshold) {
                        self.buildHTML($product);
                    }
                });
            }, 1000);
        }).listen();
    };

    self.reset = () => {
        const { style, badge, relative } = selectors;

        Insider.dom(`${ style }, ${ badge }`).remove();
        Insider.dom(relative).removeClass(classes.relative);
    };

    self.buildCSS = () => {
        const { badge, relative } = selectors;

        const isArabic = language === 'ar_IQ';

        const customStyle =
        `${ badge } {
            position: absolute;
            top: -5px;
            ${ isArabic ? 'right: -5px;' : 'left: -5px;' }
            width: 65px;
            height: 65px;
            z-index: 9999;
        }
        ${ relative } {
            position: relative !important;
        }
        @media only screen and (max-width: 1199px) {
            ${ badge } {
                top: 0;
                ${ isArabic ? 'right: 0;' : 'left: 0;' }
                width: 50px;
                height: 50px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = (currentSelector) => {
        const { badge, relative, goal } = classes;

        const outerHtml = `<img class="${ badge }" src="${ badgeImageUrl }">`;

        Insider.dom(currentSelector).addClass(`${ relative } ${ goal }`).append(outerHtml);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`click.load:to:products:${ variationId }`, selectors.arrows, () => {
            self.createBadge();
        });
    };

    return self.init();
})({});
/* OPT-182816 END */