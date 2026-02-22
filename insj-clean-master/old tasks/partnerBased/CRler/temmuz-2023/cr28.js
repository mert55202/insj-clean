//opt numarası eksik
(function (self) { // (self) => yapısı kullanılabilirdi eğer yüklemede hata yoksa.
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 116 : 115;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'ins-is-add-to-cart-123456'; //variation i
    const isAddToCart = Insider.storage.localStorage.get(storageName) || false;

    const classes = {
        mainWrapper: `ins-main-wrapper-${ variationId }`,
        productImage: `ins-product-image-${ variationId }`,
        productText: `ins-product-text-${ variationId }`,
        selectSize: `ins-select-size-${ variationId }`,
        addToCartButton: `ins-add-to-cart-button-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
        warningMessage: `ins-warning-message-${ variationId }`,
    };

    const selectors = {
        appendLocation: isMobile ? '.cart__items-wrapper' : '#cart',
        drawer: '.drawer',
    };

    Object.keys(classes).forEach((key) => {
        selectors[key] = `.${ classes[key] }`;
    });

    const config = {
        product: [
            {
                id: '42869017051300',
                img: 'https://cdn.shopify.com/s/files/1/0617/9894/0836/products/14-389217.jpg?v=1666467876',
                name: 'Active%20Core%20Crew%20Socks%203%20Pairs%20White',
                originalPrice: 20,
                price: 20,
                quantity: 1,
                size: 'S',
                url: 'https://reebok.com.au/products/active-core-crew-socks-3-pairs-white',
            },
            {
                id: '42869017084068',
                img: 'https://cdn.shopify.com/s/files/1/0617/9894/0836/products/14-389217.jpg?v=1666467876',
                name: 'Active%20Core%20Crew%20Socks%203%20Pairs%20White',
                originalPrice: 20,
                price: 20,
                quantity: 1,
                size: 'M',
                url: 'https://reebok.com.au/products/active-core-crew-socks-3-pairs-white?variant=42869017084068'
            },
            {
                id: '42869017116836',
                img: 'https://cdn.shopify.com/s/files/1/0617/9894/0836/products/14-389217.jpg?v=1666467876',
                name: 'Active%20Core%20Crew%20Socks%203%20Pairs%20White',
                originalPrice: 20,
                price: 20,
                quantity: 1,
                size: 'L',
                url: 'https://reebok.com.au/products/active-core-crew-socks-3-pairs-white?variant=42869017116836',
            },
            {
                id: '42869017149604',
                img: 'https://cdn.shopify.com/s/files/1/0617/9894/0836/products/14-389217.jpg?v=1666467876',
                name: 'Active%20Core%20Crew%20Socks%203%20Pairs%20White',
                originalPrice: 20,
                price: 20,
                quantity: 1,
                size: 'XL',
                url: 'https://reebok.com.au/products/active-core-crew-socks-3-pairs-white?variant=42869017149604',
            },
        ],
        imageSrc: 'https://image.useinsider.com/reebokau/defaultImageLibrary/ezgif.com-webp-to-jpg__2_-removebg-preview-1680787467.png',
        textContent: 'Complete the look with our Active Core Crew Socks 3 Pack',
        addToCartText: ' | ADD TO CART',
    };

    self.init = () => { //self init içinde variationid kontrolu yok, bu kontrolle beraber isOnCartPage kuralı da bir kere
        //kullanılmalı. Yine sistem kurallarını 1 kere çağırmak gerek, 2 kere çağırıyorsak getCartCount kuralını değişkene atamalı.
        if (Insider.systemRules.call('isOnCartPage') && Insider.systemRules.call('getCartCount') > 0 &&
            self.checkProductCategory()) {
            if (!Insider.campaign.isControlGroup(variationId) && !isAddToCart) {
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }

            Insider.campaign.custom.show(variationId);
        } else if (Insider.systemRules.call('isOnCartPage') && Insider.systemRules.call('getCartCount') === 0) {
            Insider.storage.localStorage.remove(storageName);
        }
    };

    self.checkProductCategory = () => {
        let includesCategoriesShoes = false;

        (((window.insider_object || {}).basket).line_items || []).some((eachProductInBasket) =>
            (eachProductInBasket.product.taxonomy || []).some((category) => {//ikinci some'a gerek yok, includes() fonksiyonu iş görecektir.

                if (category === 'Womens Shoes' || category === 'Shoes' || category === 'Mens Shoes') {
                    includesCategoriesShoes = true;

                    return true;
                }
            }));

        return includesCategoriesShoes;
    };

    self.buildCSS = () => {
        const { mainWrapper, selectSize, addToCartButton, productText, productImage, warningMessage } = selectors;

        const style =
        `${ mainWrapper } {
            display: ${ isMobile ? 'block;' : 'flex;' }
            gap: 10px;
            align-items: center;
            width: ${ isMobile ? '100%;' : 'max-content;' }
            background-color: #faf6ea;
            padding: 15px;
            position: relative;
            border-radius: 10px 10px 10px 10px;
            font-family: "Neue Plak", Helvetica, Arial, sans-serif;
            margin: ${ isMobile ? 'auto;' : '0px;' }
            margin-bottom: 30px;
        }
        @media only screen and (max-width: 1440px) { //media screenleri en alta koyuyoruz
            ${ mainWrapper }{
                width: 100%;
            }
        }
        @media only screen and (max-width: 1200px) {
            ${ mainWrapper }{
                width: 95%;
            }
        }
        ${ addToCartButton } {
            height: 33px;
            box-sizing: border-box;
            background: #e41d1b;
            color: #fff;
            cursor: pointer;
            font-size: ${ isMobile ? '13px;' : '15px;' }
            text-align: center;
            line-height: ${ isMobile ? '20px;' : '24px;' }
            padding: 5px;
            font-family: inherit;
        }
        ${ productImage } {
            position: absolute;
            width: 65px;
            top: ${ isMobile ? '0px;' : '-30px;' }
            left: ${ isMobile ? '0px;' : '0px;' }
        }
        ${ productImage } img{ //img'nin sağında bir boşluk olmalı
            width: 100px;
        }
        ${ productText } {
            font-family: inherit;
            margin-left: 80px;
            ${ isMobile ? `
            font-size: 15px;
            margin-bottom: 30px;` : '' }
            color: #244696;
        }
        ${ selectSize } {
            border-radius: 0px 0px 0px 0px;
            box-sizing: border-box;
            background: #fff;
            border: 1px solid #999;
            outline: none;
            height: 33px;
            width: ${ isMobile ? '150px;' : '164px;' }
            color: #0f0f0f;
            cursor: pointer;
            font-family: inherit;
            font-size: ${ isMobile ? '13px;' : '16px;' }
            font-style: initial;
            font-weight: initial;
            text-align: left;
            text-decoration: initial;
            line-height: 1.25;
        }
        ${ warningMessage } {
            color: red;
            font-size:12px;
        }
        @media only screen and (max-width: 321px) {
            ${ addToCartButton } {
                font-size: 11px;
                padding: 8px;
            }
            ${ selectSize } {
                width: 130px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('body');
    };

    self.buildHTML = () => {
        const { mainWrapper, productImage, productText, addToCartButton, selectSize, goal } = classes;
        //boşluk gereksiz.
        const { product, imageSrc, textContent, addToCartText } = config;

        const html =
        `<div class="${ mainWrapper }">
            <div class="${ productImage }">
                <img src="${ imageSrc }">
            </div>
            <div class="${ productText }">${ textContent }</div>
            ${ isMobile ? '<div style="display: flex; gap: 5px; justify-content: space-evenly;">' : '' } //instyle css kullanmıyoruz.
            <label>
                <select class="${ selectSize }" id="size"> // id olarak verilen attribute string verilmiş, özel bir sebebi yoksa başına ins- konur.
                    <option>Select size</option>
                    ${ self.sizeOptions.toString().replace(/,/g, '') }
                </select>
            </label>
            <div class="${ addToCartButton } ${ goal }">$${ product[0].price }${ addToCartText }</div>
            ${ isMobile ? '</div>' : '' }
        </div>`;

        Insider.dom(selectors.appendLocation).after(html);
    };

    self.sizeOptions = () => config.product.map((eachProduct) => `<option>${ eachProduct.size }</option>`);

    self.setEvents = () => {
        const { addToCartButton, productText, warningMessage, drawer } = selectors;
        const { product } = config;

        const mutationObserverClass = `ins-mutation-observer-${ variationId }`; //yukarıda classlarda tanımlamalı.
        const campaign = Insider.dom(selectors.mainWrapper); // campaign değil $campaign, mainWrapper ise yukarıda diğerleri gibi tanımlanıp, başındaki selectors kaldırılmalı.
        const cart = Insider.dom(drawer); // cart değil $cart
        const cartNode = cart.nodes[0];

        Insider.eventManager.on('click.ins:add:to:cart:button', addToCartButton, () => { //event adında :variationId eksik. Ayrıca mobil kampanya için click yerine 'touchend' olmalı. Bunun için kontrol eklenmeli.
            const selectedSize = Insider.dom('#size').val() || '';

            if (selectedSize !== 'Select size') {
                product.some((item, index) => {
                    if (item.size === selectedSize) {
                        self.requestAddToCart(product[index]);

                        return true;
                    }
                });
            } else {
                !Insider.dom(warningMessage).exists() && Insider.dom(productText).
                    prepend(`<div class="${ classes.warningMessage }">Please select size!`);
            }
        });

        Insider.eventManager.on('click.more:details', '#expand-details', () => { // mobil için touchend kontrolü eklenmeli.
            self.init();
        });

        if (Insider.systemRules.call('isOnAfterPaymentPage')) { //bu kod parçası bir eventin içinde değil o yüzden bu scope da alakasız.
            Insider.storage.localStorage.remove(storageName);
        }

        const mutationObserver = new window.MutationObserver(() => {//disconnect kısmı eksik
            campaign.css('display', 'none');
        });

        if (cart.exists() && !cart.hasClass(mutationObserverClass)) {
            cart.addClass(mutationObserverClass);

            mutationObserver.observe(cartNode, {
                attributes: true,
            });
        }
    };

    self.requestAddToCart = (sendProduct) => {
        Insider.systemRules.spAddToCart.addToBasket(sendProduct.id, false,
            { product: sendProduct });

        self.sendLogs(sendProduct.id);

        Insider.storage.localStorage.set({
            name: storageName,
            value: true,
            expires: 2
        });

        setTimeout(() => {
            window.location.reload();
        }, 1500);
    };

    self.sendLogs = (id) => {
        Insider.request.post({
            url: 'https://example.com/api/event/track',
            data: JSON.stringify({
                id: Insider.getUserId(),
                productId: id,
                type: 'add_to_cart',
            })
        });
    };

    setTimeout(() => self.init, 3000); // self init yalnız basına bırakılmalı, settimeout self init içinde kalmalı.
})({});

false;
//opt numarası eksik