/* OPT-127149 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 741 : 742;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    let appendSelector = '';
    let isShown = false;
    let matchedConfirmOfferNumber = 0;
    const bannersTitle = 'Ваши промокоды';

    const images = {
        offers: {
            offer1: 'https://image.useinsider.com/royalcanin/defaultImageLibrary/Offer1-1687378468.png',
            offer2: 'https://image.useinsider.com/royalcanin/defaultImageLibrary/Offer2-1687378508.png',
            offer3: 'https://image.useinsider.com/royalcanin/defaultImageLibrary/Offer3-1687378549.png',
            offer4: 'https://image.useinsider.com/royalcanin/defaultImageLibrary/Offer4-1687378588.png',
        },
        confirmOffers: {
            offer1: 'https://image.useinsider.com/royalcanin/defaultImageLibrary/Offer1_Confirm-1687378488.png',
            offer2: 'https://image.useinsider.com/royalcanin/defaultImageLibrary/Offer2_Confirm-1687378529.png',
            offer3: 'https://image.useinsider.com/royalcanin/defaultImageLibrary/Offer3_Confirm-1687378567.png',
            offer4: 'https://image.useinsider.com/royalcanin/defaultImageLibrary/Offer4_Confirm-1687378607.png',
        }
    };

    const redirectUrls = {
        vetcentr: 'https://vetcentr.ru/',
        bkvet: 'https://bkvet.ru/',
    };

    const productList = {
        offer1: [
            'Medium Puppy (Медиум паппи)',
            'Mini Puppy (Мини паппи)',
            'Maxi Puppy (Макси паппи)',
            'Giant Puppy (Джайнт паппи)',
            'X-Small Puppy (Икс-смол паппи)',
            'Giant Junior (Джайнт юниор)',
            'German Shepherd Puppy (Немецкая овчарка паппи)',
            'Labrador Retriever Puppy (Лабрадор ретривер Паппи)',
            'Yorkshire Terrier Puppy (Йоркширский терьер паппи)',
            'Mini Starter Mother & Babydog (Мини стартер мазэ энд бэбидог)',
            'Giant Starter Mother & Babydog (Джайнт Джайнт стартер мазэ энд бэбидог)',
            'Chihuahua Puppy (Чихухуа паппи)',
            'Medium Starter Mother & babydog (Медиум стартер мазэ энд бэбидог)',
            'Rottweiler puppy (Ротвейлер паппи)',
            'Maxi Starter mother & babydog (Макси стартер мазэ энд бэбидог)',
            'Kitten (Киттен)',
            'Maine Coon Kitten (Мейн кун киттен)',
            'Kitten (Киттен), в соусе',
            'Kitten (Киттен), в желе',
            'Mother & Babycat (Мазер энд Бэбикет)',
            'Kitten Sterilised (Киттен Cтерилайзд)',
            'British Shorthair Kitten (Британская короткошерстная киттен)',
            'Sphynx Kitten (Киттен Сфинкс)',
            'Мультипак 20 штук: Kitten в соусе и желе (10+10)',
            'Мультипак 10 штук: Kitten в соусе и желе (5+5)',
            'Persian Kitten (Персиан киттен)',
        ],
        offer2: [
            'Gastrointestinal Fibre Response',
            'Gastrointestinal',
            'Gastrointestinal Moderate Calorie',
            'Gastrointestinal Kitten',
            'Gastrointestinal Hairball',
            'Gastrointestinal Low Fat',
            'Gastrointestinal',
            'Gastrointestinal Low Fat Small Dog',
        ],
        offer3: [
            'Hypoallergenic',
            'Hypoallergenic Small Dog',
            'Sensitivity Control',
            'Sensitivity Control Chicken with Rice (в соусе)',
            'Hypoallergenic',
            'Skin & Coat',
        ],
        offer4: [
            'Urinary S/O',
            'Renal',
            'Neutered Satiety Balance',
            'Diabetic',
            'Hepatic',
            'Urinary S/O Moderate Calorie',
            'Hepatic',
            'Satiety Weight Management',
            'Renal',
            'Urinary S/O',
            'Diabetic',
            'Neutered Adult Medium Dogs',
            'Neutered Adult Small Dogs',
            'Mini Adult (Мини эдалт)',
            'Maxi Adult (Макси эдалт)',
            'Medium Adult (Медиум эдалт)',
            'Giant Adult (Джайнт эдалт)',
            'Pomeranian Adult (Померанский шпиц эдалт)',
            'X-Small Adult (Икс-смол эдалт)',
            'Labrador Retriever (Лабрадор ретривер эдалт)',
            'Yorkshire Terrier Adult (Йорширский терьер эдалт)',
            'German Shepherd (Немецкая овчарка эдалт)',
            'Chihuahua (Чихуахуа эдалт)',
            'Yorkshire Terrier 8+ (Йоркширский терьер эдалт 8+ лет)',
            'Pug (Мопс эдалт)',
            'French Bulldog Adult (Французский бульдог эдалт)',
            'Maxi Ageing 8+ (Макси эйджинг 8+)',
            'Dachshund Adult (Такса эдалт)',
            'Medium Adult 7+ (Медиум эдалт 7+)',
            'Miniature Schnauzer Adult (Миниатюрный Шнауцер эдалт)',
            'Maxi Adult 5+ (Макси эдалт 5+)',
            'Rottweiler (Ротвейлер эдалт)',
            'Golden Retriever Adult (Золотистый (голден) ретривер эдалт)',
            'Cocker Adult (Кокер эдалт)',
            'Mini Indoor Adult (Мини индор эдалт)',
            'Bulldog Adult (Бульдог эдалт)',
            'Boxer Adult (Боксер эдалт)',
            'Sterilised (Стерилайзд), в желе',
            'Sterilised 7+ (Стерилайзд+7)',
            'Sterilised 37 (Стерилайзд 37)',
            'Sterilised (Стерилайзд), в соусе',
            'Maine Coon Adult (Мейн кун эдалт)',
            'British Shorthair Adult (Британская короткошерстная эдалт)',
            'Sensible 33 (Сенсибл 33)',
            'Ageing Sterilised 12+ (Эйджинг Стерилайзд 12+)',
            'Savour Exigent (Сэйвор экзиджент)',
            'Indoor 27 (Индор 27)',
            'Instinctive (Инстинктив), в желе',
            'Instinctive (Инстинктив), в соусе',
            'British Shorthair Adult (Британская короткошерстная эдалт), в соусе',
            'Fit 32 (Фит 32)',
            'Indoor 7+ (Индор 7+)',
            'Sphynx Adult (Сфинкс эдалт)',
            'Protein Exigent (Протеин Экзиджент)',
            'Indoor Long Hair (Индор Лонг Хэйр)',
            'Persian Adult (Персиан эдалт)',
            'Siberian Adult (Сибирская эдалт)',
            'Indoor Appetite Control (Индор Апетайт Контрол)',
            'Siamese Adult (Сиамиз эдалт)',
        ]
    };

    const pages = {
        isProductPage: Insider.systemRules.call('isOnProductPage'),
        isAccountOrderPage: Insider.fns.hasParameter('/account/orders'),
        isConfirmationPage: Insider.fns.hasParameter('/shop/confirmation'),
    };

    const isMatched = {
        offer1: false,
        offer2: false,
        offer3: false,
        offer4: false,
    };

    const classes = {
        wrapper: `ins-custom-wrapper-${ variationId }`,
        bannerContainer: `ins-banner-container-${ variationId }`,
        titleContainer: `ins-title-container-${ variationId }`,
        column: `ins-column-${ variationId }`,
        banner: `ins-banner-${ variationId }`,
        image: `ins-product-image-${ variationId }`,
        link1: `ins-product-link-1-${ variationId }`,
        link2: `ins-product-link-2-${ variationId }`,
        style: `ins-pop-up-style-${ variationId }`,
        custom: `sp-custom-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes[key] }`;

        return accumulator;
    }, {
        partnerProductPageAppend: isDesktop ? '.product-column > div.col-md-5:has(.buy-method-box) > div:first' :
            '.product-column > div.w-full:has(:not(.hidden.Quantity)):has(.buy-method-box) > div:eq(1):not(.hidden)',
        partnerAccountPageAppend: '.order-list-container .card-container:last',
        partnerConfirmationPageAppend: '.product-summary',
        partnerAccountPageProductRow: '.order__listing .card-container > .row:not(.bg-rc-f6) .row',
        partnerAccountPageProductName: '.ui-text-overflow-line2',
        partnerConfirmPageProductItem: '.product-summary__products__item .product-line-item',
        partnerConfirmPageProductName: '.item-title:first span',
        partnerProductPageProductName: '.product-detail .detailHeader h1',
    });

    if (pages.isProductPage) {
        appendSelector = selectors.partnerProductPageAppend;
    } else if (pages.isAccountOrderPage) {
        appendSelector = selectors.partnerAccountPageAppend;
    } else if (pages.isConfirmationPage) {
        appendSelector = selectors.partnerConfirmationPageAppend;
    }

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(appendSelector, () => {
                if (self.checkMatchedValues()) {
                    self.setCampaign();
                }
            }).listen();
        }
    };

    self.checkMatchedValues = () => {
        const { isProductPage, isAccountOrderPage, isConfirmationPage } = pages;
        const { partnerAccountPageProductRow, partnerAccountPageProductName, partnerConfirmPageProductItem,
            partnerConfirmPageProductName, partnerProductPageProductName } = selectors;

        if (isProductPage) {
            const currentProductName = decodeURIComponent(Insider.dom(partnerProductPageProductName).text().trim());

            return Object.keys(productList).some((offerName) => {
                if ((`${ productList[offerName].toString() },`).includes(`${ currentProductName },`)) {
                    isMatched[offerName] = true;

                    return true;
                }
            });
        } else if (isAccountOrderPage || isConfirmationPage) {
            const itemSelector = isAccountOrderPage ? partnerAccountPageProductRow : partnerConfirmPageProductItem;
            const nameSelector = isAccountOrderPage ? partnerAccountPageProductName : partnerConfirmPageProductName;

            Object.keys(productList).forEach((offerName) => {
                Insider.dom(itemSelector).nodes.forEach((item) => {
                    if (!isMatched[offerName]) {
                        const currentName = Insider.dom(item).find(nameSelector).text().trim();

                        if (productList[offerName].toString().includes(`${ currentName },`)) {
                            isMatched[offerName] = true;

                            matchedConfirmOfferNumber++;
                        }
                    }
                });
            });

            return matchedConfirmOfferNumber;
        }
    };

    self.setCampaign = () => {
        if (!isControlGroup) {
            self.reset();
            self.addCustomStyle();
            self.addCustomHtml();
            self.setEvents();
        }

        self.showCampaign();
    };

    self.reset = () => {
        const { wrapper, style } = selectors;

        Insider.dom(`${ wrapper }, ${ style }`).remove();
    };

    self.addCustomStyle = () => {
        const { wrapper, bannerContainer, column, titleContainer, link1, link2 } = selectors;
        const { style } = classes;
        const { isProductPage, isConfirmationPage, isAccountOrderPage } = pages;
        const isLandScape = window.innerHeight < window.innerWidth;
        const isDesktopProductPage = isDesktop && isProductPage;
        const isMobileConfirmationPage = !isDesktop && isConfirmationPage;

        const confirmOffer = {
            link1Height: '40px;',
            link1Top: '-92%;',
            link1Right: '-62%;',
            link1Width: '30%;',
            link2Height: '42px;',
            link2Top: '-63%;',
            link2Right: '-30%;',
            link2Width: '32%;',
        };

        if (isDesktop) {
            if (matchedConfirmOfferNumber === 4) {
                confirmOffer.link1Height = isAccountOrderPage ? '28px;' : '20px;';
                confirmOffer.link1Top = isAccountOrderPage ? '-99%;' : '-112%;';

                confirmOffer.link2Height = isAccountOrderPage ? '33px;' : '25px;';
                confirmOffer.link2Top = isAccountOrderPage ? '-72%;' : '-85%;';
            } else if (isConfirmationPage && matchedConfirmOfferNumber === 3) {
                confirmOffer.link1Height = '24px;';
                confirmOffer.link1Top = '-104%;';

                confirmOffer.link2Height = '30px;';
                confirmOffer.link2Top = '-74%;';
            } else if (isProductPage) {
                confirmOffer.link1Width = '25%;';
                confirmOffer.link1Height = '35px;';
                confirmOffer.link1Top = '-100%;';
                confirmOffer.link1Right = '-70%;';

                confirmOffer.link2Width = '25%;';
                confirmOffer.link2Height = '35px;';
                confirmOffer.link2Top = '-70%;';
                confirmOffer.link2Right = '-44%;';
            }
        } else {
            if (isProductPage) {
                confirmOffer.link1Top = !isLandScape ? '-144px;' : '-152px;';
                confirmOffer.link1Right = !isLandScape ? '-69%;' : '-70%;';
                confirmOffer.link1Width = !isLandScape ? '27%;' : '25%;';
                confirmOffer.link1Height = !isLandScape ? '35px;' : '40px;';

                confirmOffer.link2Top = !isLandScape ? '-106px;' : '-113px;';
                confirmOffer.link2Right = !isLandScape ? '-69%;' : '-70%;';
                confirmOffer.link2Width = !isLandScape ? '27%;' : '25%;';
                confirmOffer.link2Height = !isLandScape ? '40px;' : '44px;';
            } else {
                confirmOffer.link1Top = '-155px;';
                confirmOffer.link1Right = '-62%;';
                confirmOffer.link1Width = '30%;';
                confirmOffer.link1Height = '40px;';

                confirmOffer.link2Top = '-112px;';
                confirmOffer.link2Right = '-63%;';
                confirmOffer.link2Width = '30%;';
            }
        }

        const customStyle =
        `${ wrapper } {
            width: ${ isDesktopProductPage ? '96% !important;' : '100% !important;' }
            margin: 20px auto 0 !important;
            padding-left: ${ (isDesktop || isLandScape || isProductPage ||
                isMobileConfirmationPage) ? '0px;' : '30px;' }
        }
        ${ bannerContainer } {
            display: ${ isDesktop ? 'inline-flex;' : 'inline-block;' }
        }
        ${ titleContainer } {
            font-size: ${ isDesktop ? '17px;' : '16px;' }
            font-weight: 300;
            color: #e2001a;
            margin-top: 30px;
            padding-left: 2px;
            padding-bottom: 5px;
        }
        ${ column } {
            padding: ${ isDesktop ? '5px;' : '0;' }
        }
        ${ column }:first-child {
            padding-left: 0;
        }
        ${ column }:last-child {
            padding-right: 0;
        }
        ${ link1 } {
            width: ${ confirmOffer.link1Width }
            height: ${ confirmOffer.link1Height }
            top: ${ confirmOffer.link1Top }
            right: ${ confirmOffer.link1Right }
            margin-bottom: ${ isDesktop ? '-50px;' : '-35px;' }
            position: relative;
            cursor: pointer;
            display: ${ isDesktop ? 'inline-flex;' : 'inline-block;' }
        }
        ${ link2 } {
            width: ${ confirmOffer.link2Width }
            height: ${ confirmOffer.link2Height }
            top: ${ confirmOffer.link2Top }
            right: ${ confirmOffer.link2Right }
            margin-bottom: -50px;
            position: relative;
            cursor: pointer;
            display: ${ isDesktop ? 'inline-flex;' : 'block;' }
        }
        @media screen and (min-width: 1199px) and (max-width: 1300px) {
            ${ link1 } {
                height: ${ isProductPage ? '30px;' : confirmOffer.link1Height }
                top: ${ isProductPage ? '-102%;' : confirmOffer.link1Top }
            }
            ${ link2 } {
                height: ${ isProductPage ? '32px;' : confirmOffer.link2Height }
                top: ${ isProductPage ? '-73%;' : confirmOffer.link2Top }
            }
        }
        @media screen and (min-width: 1199px) and (max-width: 1250px) {
            ${ link1 } {
                height: ${ isProductPage ? '25px;' : confirmOffer.link1Height }
                top: ${ isProductPage ? '-105%;' : confirmOffer.link1Top }
            }
            ${ link2 } {
                height: ${ isProductPage ? '30px;' : confirmOffer.link2Height }
                top: ${ isProductPage ? '-75%;' : confirmOffer.link2Top }
            }
        }`;

        Insider.dom('<style>').addClass(style).html(customStyle).appendTo('head');
    };

    self.addCustomHtml = () => {
        const { custom, wrapper, bannerContainer, titleContainer } = classes;
        const { isProductPage } = pages;

        const titleHtml = isProductPage ? '' :
            `<div class="${ titleContainer }">
                <div>${ bannersTitle }</div>
            </div>`;

        const customHtml =
        `<div class="${ wrapper } ${ custom }">
            ${ titleHtml }
            <div class="${ bannerContainer }">
                ${ self.setBannerHtml() }
            </div>
        </div>`;

        isProductPage ? Insider.dom(appendSelector).append(customHtml) : Insider.dom(appendSelector).after(customHtml);
    };

    self.setBannerHtml = () => {
        const { column, image, link1, link2, banner } = classes;
        let bannerHtml = '';

        if (pages.isProductPage) {
            Object.keys(isMatched).some((offerName, index) => {
                if (isMatched[offerName]) {
                    bannerHtml =
                    `<div class="${ column } ${ banner }-${ index }">
                        <img class="${ image }" src="${ images.offers[offerName] }">
                        <div class="${ link1 }"></div>
                        <div class="${ link2 }"></div>
                    </div>`;

                    return true;
                }
            });
        } else {
            Object.keys(isMatched).forEach((offerName, index) => {
                if (isMatched[offerName]) {
                    bannerHtml +=
                    `<div class="${ column } ${ banner }-${ index }">
                        <img class="${ image }" src="${ images.confirmOffers[offerName] }">
                        <div class="${ link1 }"></div>
                        <div class="${ link2 }"></div>
                    </div>`;
                }
            });
        }

        return bannerHtml;
    };

    self.setEvents = () => {
        const eventType = isDesktop ? 'click' : 'touchstart';
        const { link1, link2, column } = selectors;
        const { vetcentr, bkvet } = redirectUrls;
        const offerGoalIds = [369, 370, 371, 372];
        const confirmOfferGoalIds = [373, 374, 375, 376];

        Insider.eventManager.once(`${ eventType }.redirect:link:${ variationId }`, `${ link1 }, ${ link2 }`,
            (event) => {
                const currentRedirectLink = event.target.className.includes('link-1') ? vetcentr : bkvet;

                setTimeout(() => {
                    window.location.href = currentRedirectLink;
                }, 750);
            });

        Insider.eventManager.once(`${ eventType }.banner:${ variationId }`, column, (event) => {
            const currentOfferBannerIndex = ((Insider.dom(event.target).parents(column).nodes[0] || {})
                .className || '').split('-').pop();
            const goalId = pages.isProductPage ? offerGoalIds[currentOfferBannerIndex] :
                confirmOfferGoalIds[currentOfferBannerIndex];

            currentOfferBannerIndex && self.sendGoal(goalId);
        });
    };

    self.sendGoal = (goalId) => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
        }
    };

    self.showCampaign = () => {
        if (!isShown) {
            Insider.campaign.custom.show(variationId);

            isShown = true;
        }
    };

    self.init();
})({});

false;
/* OPT-127149 END */