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
        bannerTitleImage: 'ins-notification-banner-title-image-' + variationId
    };

    var config = {
        titleImage: 'https://image.useinsider.com/casasbahia1/defaultImageLibrary/Ads%C4%B1z-1684842318.png',
        titleText: 'Veeem!',
        notificationCount: '2',
        bellIconImage: 'https://image.useinsider.com/casasbahia1/defaultImageLibrary/MicrosoftTeams-image-removebg-preview-1680033217.png',
        productImage: 'https://image.useinsider.com/casasbahia1/defaultImageLibrary/Ads%C4%B1z-1684842318.png',
        productLink: 'https://www.casasbahia.com.br/smartphone-samsung-galaxy-a14-4g-prata-128gb-4gb-ram-processador-octa-core-camera-tripla-traseira-selfie-de-13mp-tela-infinita-de-6-6-90hz-55058630/p/55058630',
        productTitle: 'Smartphone Samsung Galaxy A14 4G Prata 128GB, 4GB RAM, Processador Octa-Core, Câmera Tripla Traseira, Selfie de 13MP, Tela Infinita de 6.6" 90Hz',
        productPrice: 'Por R$ 999,00',
        productBadgeText: 'Eu quero!',
        productImage2: 'https://imgs.casasbahia.com.br/55056944/1g.jpg',
        productLink2: 'https://www.casasbahia.com.br/Telefones-Celulares/Smartphones/Android/smartphone-samsung-galaxy-a04e-preto-64gb-3gb-ram-processador-octa-core-bateria-de-5000mah-camera-traseira-dupla-tela-de-6-5-dual-chip-55056944.html?&idlojista=10037',
        productTitle2: 'Smartphone Samsung Galaxy A04e Preto 64GB, 3GB RAM, Processador Octa-Core, Bateria de 5000mAh, Câmera Traseira Dupla, Tela de 6.5", Dual Chip',
        productPrice2: 'Por R$ 719,10',
        productBadgeText2: 'Eu quero!'
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, { appendLocation: '.logo' });

    self.init = function () {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            self.buildHTML();
            self.setEvents();
        }
    };

    self.reset = function () {
        Insider.dom(selectors.bannerWrapper + ', ' + selectors.notificationBellWrapper + ', ' + selectors.style)
            .remove();
    };

    self.buildCSS = function () {
        var style =
        selectors.bannerWrapper + ' {' +
            'display: flex;' +
            'position: absolute;' +
            'top: 140% !important;' +
            'left: -20%;' +
            'z-index: 9999;' +
            'width: 380px;' +
        '}' +
        selectors.bannerContainer + ' {' +
            'display: flex;' +
            'flex-direction: column;' +
            'width: 985px;' +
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
            'width: 100%;' +
            'height: 60px;' +
            'border-radius: 8px 8px 0px 0px;' +
            'position: absolute;' +
        '}' +
        selectors.bannerBottomSection + ' {' +
            'display: flex;' +
            'width: 100%;' +
            'height: 90px;' +
        '}' +
        selectors.notificationBellWrapper + ' {' +
            'position: absolute;' +
            'top: 12px;' +
            'left: calc((100% - 1064px) / 2);' +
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
        '}' +
        selectors.bannerNotificationCount + ' {' +
            'position: absolute;' +
            'width: 18px;' +
            'height: 18px;' +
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
            'width: 60px;' +
            'border-radius: 15px;' +
            'top: 15px;' +
            'right: 15px;' +
            'background-color: #ed1a3b;' +
            'font-size: 10px;' +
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
            'display: flex;' +
            'border-radius: 10px 10px 0px 0px !important;' +
            'justify-content: center;' +
            'align-items: center;' +
            'height: 60px;' +
            'width: 100%;' +
            'background-color: #ed1a3b;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };  

    self.buildHTML = function () {
        var outerHTML =
        '<div class="' + classes.notificationBellWrapper + ' ' + classes.goal + '">' +
            '<div class="' + classes.bannerNotificationCount + ' ' +
                (isNotificationOpened ? classes.hideClass : '')  + '">' +
                config.notificationCount +
            '</div>' +
            '<img class="' + classes.bellIcon + '" src="' + config.bellIconImage + '"></img>' +
            '<div class="' + classes.bannerWrapper + ' ' + classes.hideClass + '">' +
                '<div class="' + classes.bannerContainer + '">' +
                    '<div class="' + classes.bannerTopSection + '">' +
                        '<img src="' + config.titleImage + '" class="' + classes.bannerTitleImage + '"></img>' +
                        '<div class="' + classes.bannerTitleText + '">' + config.titleText + '</div>' +
                        '<div class="' + classes.bannerTopNotch + '"></div>' +
                    '</div>' +
                    '<div class="' + classes.bannerBottomSection + '">' +
                        '<div class="' + classes.bannerLeftImageSection + '">' +
                            '<img class="' + classes.bannerProductImage + '" src="' + config.productImage + '"></img>' +
                        '</div>' +
                        '<a class="' + classes.bannerProductInfoSection + '" href="' + config.productLink + '">' +
                            '<div class="' + classes.bannerProductBadge + '">' + config.productBadgeText + '</div>' +
                            '<div class="' + classes.bannerProductTitle + '">' + config.productTitle + '</div>' +
                            '<div class="' + classes.bannerProductPrice + '">' + config.productPrice + '</div>' +
                        '</a>' +
                    '</div>' +
                    '<div class="' + classes.bannerBottomSection + '">' +
                        '<div class="' + classes.bannerLeftImageSection + '">' +
                            '<img class="' + classes.bannerProductImage + '" src="' + config.productImage2 + '"></img>' +
                        '</div>' +
                        '<a class="' + classes.bannerProductInfoSection + '" href="' + config.productLink2 + '">' +
                            '<div class="' + classes.bannerProductBadge + '">' + config.productBadgeText2 + '</div>' +
                            '<div class="' + classes.bannerProductTitle + '">' + config.productTitle2 + '</div>' +
                            '<div class="' + classes.bannerProductPrice + '">' + config.productPrice2 + '</div>' +
                        '</a>' +
                    '</div>' +
                '</div>' +
            '</div>' +
        '</div>';

        Insider.dom(selectors.appendLocation).append(outerHTML);
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.show:notification:banner:remove:count:badge:' + variationId,
            selectors.bellIcon + ', ' + selectors.bannerNotificationCount, function () {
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
    };

    self.init();
})({});

true;
/* OPT-125549 END */