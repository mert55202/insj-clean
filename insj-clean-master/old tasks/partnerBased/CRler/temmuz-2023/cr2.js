/* OPT-125549 START */
(function (self) {
    'use strict';

    var builderId = 3222;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isNotificationOpenedStorageName = 'ins-is-notification-opened-125549';
    var isNotificationOpened = Insider.storage.localStorage.get(isNotificationOpenedStorageName) || false;

    var classes = {
        style: 'ins-style-' + variationId,
        goal: 'sp-custom-' + variationId + '-1',
        hideClass: 'ins-hide-element-' + variationId,
        bellIcon: 'ins-notification-banner-bell-icon-' + variationId,
        bannerWrapper: 'ins-notification-banner-wrapper-' + variationId,
        bannerContainer: 'ins-notification-banner-container-' + variationId,
        bannerTopSection: 'ins-notification-banner-top-section-' + variationId,
        bannerBottomSection: 'ins-notification-banner-bottom-section-' + variationId,
        bannerLeftImageSection: 'ins-notification-banner-left-image-section-' + variationId,
        bannerProductInfoSection: 'ins-notification-banner-product-info-section-' + variationId,
        bannerProductTitle: 'ins-notification-banner-product-title-' + variationId,
        bannerProductPrice: 'ins-notification-banner-product-price-' + variationId,
        bannerProductImage: 'ins-notification-banner-product-image-' + variationId,
        bannerTitleText: 'ins-notification-banner-title-text-' + variationId,
        bannerProductBadge: 'ins-notification-banner-product-badge-' + variationId,
        notificationBellWrapper: 'ins-notification-bell-wrapper-' + variationId,
        bannerTopNotch: 'ins-notification-banner-top-notch-' + variationId,
        bannerNotificationCount: 'ins-notification-banner-notification-count-' + variationId,
        bannerTitleImage: 'ins-notification-banner-title-image-' + variationId,
        /* OPT-127253 START */
        productListWrapper: 'ins-product-list-wrapper-' + variationId,
        closeButton: 'ins-close-button-' + variationId,
        /* OPT-127253 END */
    };

    var config = {
        titleImage: 'https://image.useinsider.com/casasbahia1/defaultImageLibrary/teste-banner-notification-1687346134.png',
        titleText: 'Veeem!',
        bellIconImage: 'https://image.useinsider.com/casasbahia1/defaultImageLibrary/MicrosoftTeams-image-removebg-preview-1680033217.png',
    };

    /* OPT-127253 START */
    var productList = {
        product1: {
            image: 'https://image.useinsider.com/casasbahia1/defaultImageLibrary/Ads%C4%B1z-1684842318.png',
            link: 'https://www.casasbahia.com.br/smartphone-samsung-galaxy-a14-4g-prata-128gb-4gb-ram-processador-octa-core-camera-tripla-traseira-selfie-de-13mp-tela-infinita-de-6-6-90hz-55058630/p/55058630',
            name: 'Smartphone Samsung Galaxy A14 4G Prata 128GB, 4GB RAM, Processador Octa-Core, Câmera Tripla Traseira, Selfie de 13MP, Tela Infinita de 6.6" 90Hz',
            price: 'Por R$ 999,00',
            badgeText: 'Eu quero!',
        },
        product2: {
            image: 'https://imgs.casasbahia.com.br/55056944/1g.jpg',
            link: 'https://www.casasbahia.com.br/Telefones-Celulares/Smartphones/Android/smartphone-samsung-galaxy-a04e-preto-64gb-3gb-ram-processador-octa-core-bateria-de-5000mah-camera-traseira-dupla-tela-de-6-5-dual-chip-55056944.html?&idlojista=10037',
            name: 'Smartphone Samsung Galaxy A04e Preto 64GB, 3GB RAM, Processador Octa-Core, Bateria de 5000mAh, Câmera Traseira Dupla, Tela de 6.5", Dual Chip',
            price: 'Por R$ 719,10',
            badgeText: 'Eu quero!'
        },
        product3: {
            image: 'https://image.useinsider.com/casasbahia1/defaultImageLibrary/Ads%C4%B1z-1684842318.png',
            link: 'https://www.casasbahia.com.br/smartphone-samsung-galaxy-a14-4g-prata-128gb-4gb-ram-processador-octa-core-camera-tripla-traseira-selfie-de-13mp-tela-infinita-de-6-6-90hz-55058630/p/55058630',
            name: 'Smartphone Samsung Galaxy A14 4G Prata 128GB, 4GB RAM, Processador Octa-Core, Câmera Tripla Traseira, Selfie de 13MP, Tela Infinita de 6.6" 90Hz',
            price: 'Por R$ 999,00',
            badgeText: 'Eu quero!',
        },
        product4: {
            image: 'https://imgs.casasbahia.com.br/55056944/1g.jpg',
            link: 'https://www.casasbahia.com.br/Telefones-Celulares/Smartphones/Android/smartphone-samsung-galaxy-a04e-preto-64gb-3gb-ram-processador-octa-core-bateria-de-5000mah-camera-traseira-dupla-tela-de-6-5-dual-chip-55056944.html?&idlojista=10037',
            name: 'Smartphone Samsung Galaxy A04e Preto 64GB, 3GB RAM, Processador Octa-Core, Bateria de 5000mAh, Câmera Traseira Dupla, Tela de 6.5", Dual Chip',
            price: 'Por R$ 719,10',
            badgeText: 'Eu quero!'
        },
        product5: {
            image: 'https://image.useinsider.com/casasbahia1/defaultImageLibrary/Ads%C4%B1z-1684842318.png',
            link: 'https://www.casasbahia.com.br/smartphone-samsung-galaxy-a14-4g-prata-128gb-4gb-ram-processador-octa-core-camera-tripla-traseira-selfie-de-13mp-tela-infinita-de-6-6-90hz-55058630/p/55058630',
            name: 'Smartphone Samsung Galaxy A14 4G Prata 128GB, 4GB RAM, Processador Octa-Core, Câmera Tripla Traseira, Selfie de 13MP, Tela Infinita de 6.6" 90Hz',
            price: 'Por R$ 999,00',
            badgeText: 'Eu quero!',
        },
        product6: {
            image: 'https://imgs.casasbahia.com.br/55056944/1g.jpg',
            link: 'https://www.casasbahia.com.br/Telefones-Celulares/Smartphones/Android/smartphone-samsung-galaxy-a04e-preto-64gb-3gb-ram-processador-octa-core-bateria-de-5000mah-camera-traseira-dupla-tela-de-6-5-dual-chip-55056944.html?&idlojista=10037',
            name: 'Smartphone Samsung Galaxy A04e Preto 64GB, 3GB RAM, Processador Octa-Core, Bateria de 5000mAh, Câmera Traseira Dupla, Tela de 6.5", Dual Chip',
            price: 'Por R$ 719,10',
            badgeText: 'Eu quero!'
        },
        product7: {
            image: 'https://image.useinsider.com/casasbahia1/defaultImageLibrary/Ads%C4%B1z-1684842318.png',
            link: 'https://www.casasbahia.com.br/smartphone-samsung-galaxy-a14-4g-prata-128gb-4gb-ram-processador-octa-core-camera-tripla-traseira-selfie-de-13mp-tela-infinita-de-6-6-90hz-55058630/p/55058630',
            name: 'Smartphone Samsung Galaxy A14 4G Prata 128GB, 4GB RAM, Processador Octa-Core, Câmera Tripla Traseira, Selfie de 13MP, Tela Infinita de 6.6" 90Hz',
            price: 'Por R$ 999,00',
            badgeText: 'Eu quero!',
        },
        product8: {
            image: 'https://imgs.casasbahia.com.br/55056944/1g.jpg',
            link: 'https://www.casasbahia.com.br/Telefones-Celulares/Smartphones/Android/smartphone-samsung-galaxy-a04e-preto-64gb-3gb-ram-processador-octa-core-bateria-de-5000mah-camera-traseira-dupla-tela-de-6-5-dual-chip-55056944.html?&idlojista=10037',
            name: 'Smartphone Samsung Galaxy A04e Preto 64GB, 3GB RAM, Processador Octa-Core, Bateria de 5000mAh, Câmera Traseira Dupla, Tela de 6.5", Dual Chip',
            price: 'Por R$ 719,10',
            badgeText: 'Eu quero!'
        },
        product9: {
            image: 'https://image.useinsider.com/casasbahia1/defaultImageLibrary/Ads%C4%B1z-1684842318.png',
            link: 'https://www.casasbahia.com.br/smartphone-samsung-galaxy-a14-4g-prata-128gb-4gb-ram-processador-octa-core-camera-tripla-traseira-selfie-de-13mp-tela-infinita-de-6-6-90hz-55058630/p/55058630',
            name: 'Smartphone Samsung Galaxy A14 4G Prata 128GB, 4GB RAM, Processador Octa-Core, Câmera Tripla Traseira, Selfie de 13MP, Tela Infinita de 6.6" 90Hz',
            price: 'Por R$ 999,00',
            badgeText: 'Eu quero!',
        },
        product10: {
            image: 'https://imgs.casasbahia.com.br/55056944/1g.jpg',
            link: 'https://www.casasbahia.com.br/Telefones-Celulares/Smartphones/Android/smartphone-samsung-galaxy-a04e-preto-64gb-3gb-ram-processador-octa-core-bateria-de-5000mah-camera-traseira-dupla-tela-de-6-5-dual-chip-55056944.html?&idlojista=10037',
            name: 'Smartphone Samsung Galaxy A04e Preto 64GB, 3GB RAM, Processador Octa-Core, Bateria de 5000mAh, Câmera Traseira Dupla, Tela de 6.5", Dual Chip',
            price: 'Por R$ 719,10',
            badgeText: 'Eu quero!'
        },
    };
    /* OPT-127253 END */

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, { appendLocation: '.css-sq3vur' });

    self.init = function () {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCss();
            self.buildHtml();
            self.setEvents();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.bannerWrapper + ', ' + selectors.notificationBellWrapper + ', ' + selectors.style)
            .remove();
    };

    self.buildCss = function () {
        var style =
        selectors.bannerWrapper + ' {' +
            'display: flex;' +
            /* OPT-127253 START */
            'width: 390px;' +
            'left: 0;' +
            'top: 0 !important;' +
            'position: fixed;' +
            'z-index: 2147483647 !important;' +
            'height: 100%;' +
            'overflow: hidden;' +
        /* OPT-127253 END */
        '}' +
        selectors.bannerContainer + ' {' +
            'display: flex;' +
            'flex-direction: column;' +
            'position: relative;' +
            'margin: 0 auto;' +
        '}' +
        selectors.bannerContainer + '> div:nth-last-child(1) > div:nth-child(1) {' +
            'border-radius: 0px 0px 0px 10px;' +
        '}' +
        selectors.bannerContainer + '> div:nth-last-child(1) > a {' +
            'border-radius: 0px 0px 10px 0px;' +
        '}' +
        selectors.hideClass + ' {' +
            'display: none;' +
        '}' +
        selectors.bellIcon + ' {' +
            'width: 45px;' +
        '}' +
        selectors.bannerLeftImageSection + ' {' +
            'height: 100%;' +
            'width: 150px;' +
            'background-color: white;' +
        '}' +
        selectors.bannerProductInfoSection + ' {' +
            'display: flex !important;' +
            'position: relative !important;' +
            'flex-direction: column !important;' +
            'justify-content: center !important;' +
            'height: 100% !important;' +
            'width: 100% !important;' +
            'background-color: white !important;' +
            'color: white !important;' +
        '}' +
        selectors.bannerTitleText + ' {' +
            'color: #f0efea;' +
            'font-size: 19px;' +
            'font-family: Nunito;' +
            'font-weight: 800;' +
        '}' +
        selectors.bannerTitleImage + ' {' +
            'width: 100% !important;' +
            'height: inherit !important;' +
            'border-radius: 8px 8px 0px 0px;' +
        '}' +
        selectors.bannerBottomSection + ' {' +
            'display: flex;' +
            'width: 100%;' +
        '}' +
        selectors.notificationBellWrapper + ' {' +
            'position: absolute;' +
            'top: 5px;' +
            'left: calc((100% - 1180px) / 2);' +
        '}' +
        selectors.notificationBellWrapper + ':hover {' +
            'cursor: pointer;' +
        '}' +
        selectors.bannerProductTitle + ' {' +
            'text-align: left;' +
            'color: #ed1a3b !important;' +
            'font-weight: 700 !important;' +
            'font-size: 17px !important;' +
            'font-family: Nunito !important;' +
            'overflow: hidden;' +
            'display: -webkit-box !important;' +
            '-webkit-line-clamp: 2 !important;' +
            '-webkit-box-orient: vertical !important;' +
            'text-overflow: ellipsis !important;' +
            'margin-right: 75px;' +
        '}' +
        selectors.bannerProductPrice + ' {' +
            'font-size: 17px;' +
            'text-align: left;' +
            'color: #4a4a4a !important;' +
            'margin-left: -160px;' +
        '}' +
        selectors.bannerNotificationCount + ' {' +
            'position: absolute;' +
            'width: 20px;' +
            'height: 20px;' +
            'left: 25px;' +
            'background-color: #e71a3b;' +
            'text-align: center;' +
            'color: white;' +
            'border-radius: 50%;' +
        '}' +
        selectors.bannerProductImage + ' {' +
            'height: 100%;' +
            'padding: 5px;' +
        '}' +
        selectors.bannerProductBadge + ' {' +
            'position: absolute;' +
            'width: 75px;' +
            'height: 30px;' +
            'line-height: 30px;' +
            'border-radius: 5px;' +
            'top: 35px;' +
            'right: 10px;' +
            'background-color: #ed1a3b;' +
            'font-size: 14px;' +
            'text-align: center;' +
            'color: #f0efea !important' +
        '}' +
        selectors.bannerProductInfoSection + ':hover {' +
            'color: white;' +
        '}' +
        selectors.bannerTopNotch + ' {' +
            'position: absolute;' +
            'width: 40px;' +
            'height: 40px;' +
            'left: 10px;' +
            'z-index: -1;' +
            'background-color: #ed1a3b;' +
            'transform: translateY(-45%) rotate(45deg);' +
            '}' +
        selectors.bannerTopSection + ' {' +
            'border-radius: 10px 10px 0px 0px !important;' +
            'justify-content: center;' +
            'align-items: center;' +
            'width: 100%;' +
            'background-color: #ffffff;' +
            /* OPT-127253 START */
            'height: 200px;' +
            'display: inline-table;' +
            'text-align: center;' +
        '}' +
        selectors.productListWrapper + ' {' +
            'bottom: 0;' +
            'background: #fff;' +
            'overflow: scroll;' +
            'overflow-x: hidden;' +
            'height: auto;' +
        '}' +
        selectors.closeButton + ' {' +
            'top: -15px;' +
            'left: 390px;' +
            'font-size: 30px;' +
            'font-weight: bold;' +
            'position: fixed;' +
            'color: #000000;' +
        '}';
        /* OPT-127253 END */

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        var outerHTML =
        '<div class="' + classes.notificationBellWrapper + ' ' + classes.goal + '">' +
            '<div class="' + classes.bannerNotificationCount + ' ' +
                (isNotificationOpened ? classes.hideClass : '')  + '">' +
                Object.keys(productList).length + /* OPT-127253 */
            '</div>' +
            '<img class="' + classes.bellIcon + '" src="' + config.bellIconImage + '"></img>' +
            '<div class="' + classes.bannerWrapper + ' ' + classes.hideClass + '">' +
                /* OPT-127253 START */
                '<div>' +
                    '<div class="' + classes.closeButton + '">x</div>' +
                '</div>' +
                /* OPT-127253 END */
                '<div class="' + classes.bannerContainer + '">' +
                    '<div class="' + classes.bannerTopSection + '">' +
                        '<img src="' + config.titleImage + '" class="' + classes.bannerTitleImage + '"></img>' +
                        '<div class="' + classes.bannerTitleText + '">' + config.titleText + '</div>' +
                        '<div class="' + classes.bannerTopNotch + '"></div>' +
                    '</div>' +
                    /* OPT-127253 START */
                    '<div class="' + classes.productListWrapper + '">' +
                        self.setProductHtml() +
                    '</div>' +
                /* OPT-127253 END */
                '</div>' +
            '</div>' +
        '</div>';

        Insider.dom(selectors.appendLocation).append(outerHTML);
    };

    /* OPT-127253 START */
    self.setProductHtml = function () {
        var productsHtml = '';

        Object.values(productList).forEach(function (product) {
            productsHtml +=
            '<div class="' + classes.bannerBottomSection + '">' +
                '<div class="' + classes.bannerLeftImageSection + '">' +
                    '<img class="' + classes.bannerProductImage + '" src="' + product.image + '"></img>' +
                '</div>' +
                '<a class="' + classes.bannerProductInfoSection + '" href="' + product.link + '">' +
                    '<div class="' + classes.bannerProductBadge + '">' + product.badgeText + '</div>' +
                    '<div class="' + classes.bannerProductTitle + '">' + product.name + '</div>' +
                    '<div class="' + classes.bannerProductPrice + '">' + product.price + '</div>' +
                '</a>' +
            '</div>';
        });

        return productsHtml;
    };
    /* OPT-127253 END */

    self.setEvents = function () {
        Insider.eventManager.once('click.show:notification:banner:remove:count:badge:' + variationId,
            selectors.bellIcon + ', ' + selectors.bannerNotificationCount, function (event) {
                event.stopPropagation();
                var $banner = Insider.dom(selectors.bannerWrapper);
                var $notificationCount = Insider.dom(selectors.bannerNotificationCount);

                if ($banner.hasClass(classes.hideClass)) {
                    $banner.removeClass(classes.hideClass);
                } else {
                    $banner.addClass(classes.hideClass);
                }

                Insider.storage.set({
                    name: isNotificationOpenedStorageName,
                    value: true,
                    expires: 365
                });

                !$notificationCount.hasClass(classes.hideClass) && $notificationCount.addClass(classes.hideClass);
            });

        /* OPT-127253 START */
        Insider.eventManager.once('click.close:' + variationId, selectors.closeButton, function () {
            Insider.dom(selectors.bannerWrapper).addClass(classes.hideClass);
        });
        /* OPT-127253 END */
    };

    self.init();
})({});

true;
/* OPT-125549 END */