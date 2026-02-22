/* OPT-119858 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 2885 : 2884;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'ins-last-two-purchases-opt-119858';
    const storageData = Insider.storage.localStorage.get(storageName) || [];
    const addedImageClass = `ins-added-image-${ variationId }`;

    const partnerSelectors = {
        bigBannerElements: '.carousel-custom:eq(2) .slick-slide a',
        smallBannerElements: '.carousel-custom:eq(1) .slick-slide a'
    };

    const bannerConfig = {
        bigBanner: {
            BK: {
                image: 'https://image.useinsider.com/tiklagelsin/defaultImageLibrary/BK_BigKingMenu_TGOzel_960x380px2-1682029566.jpeg',
                href: 'https://www.tiklagelsin.com/kampanyalar/tiklagelsin-ozel-big-king-menu',
                goalId: 381
            },
            PP: {
                image: 'https://image.useinsider.com/tiklagelsin/defaultImageLibrary/PP_TG_MaxiPopchickenMenu_960x380px%20%281%29-1682029591.jpeg',
                href: 'https://www.tiklagelsin.com/kampanyalar/tiklagelsin-ozel-maxi-popchicken-menu',
                goalId: 382
            },
            AR: {
                image: 'https://image.useinsider.com/tiklagelsin/defaultImageLibrary/AR_TiklaGelsinKamp_BarbekuGurmeTavukMenu_960x380px_Lifestyle-1682029512.jpeg',
                href: 'https://www.tiklagelsin.com/kampanyalar/tiklagelsin-ozel-barbeku-gurme-tavuk-menu',
                goalId: 383
            }
        },
        smallBanner: {
            BK: {
                image: 'https://image.useinsider.com/tiklagelsin/defaultImageLibrary/_name%3Dimage001-1681785232.png',
                href: 'https://www.tiklagelsin.com/burger-king',
                title: 'Burger King®',
                goalId: 384
            },
            PP: {
                image: 'https://image.useinsider.com/tiklagelsin/defaultImageLibrary/_name%3Dimage006-1681785268.png',
                href: 'https://www.tiklagelsin.com/popeyes',
                title: 'Popeyes®',
                goalId: 386
            },
            AR: {
                image: 'https://image.useinsider.com/tiklagelsin/defaultImageLibrary/_name%3Dimage011-1681785311.png',
                href: 'https://www.tiklagelsin.com/arbys',
                title: 'Arby’s®',
                goalId: 387
            }
        }
    };

    self.init = () => {
        if (Insider.systemRules.call('isOnAfterPaymentPage')) {
            self.setPurchase();
        } else if (Insider.systemRules.call('isOnMainPage')) {
            const currentBrand = self.checkLastPurchases();

            if (variationId && currentBrand) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.changeBannerData(currentBrand);
                    self.setEvents();
                }

                return true;
            }
        }
    };

    self.setPurchase = () => {
        const newPurchases = Insider.systemRules.call('getPaidProducts') || [];

        newPurchases.length && storageData.unshift(newPurchases);

        if (storageData.length > 2) {
            storageData.pop();
        }

        Insider.storage.localStorage.set({
            name: storageName,
            value: storageData,
            expires: 365
        });
    };

    self.checkLastPurchases = () => {
        let doublePurchasedBrand = '';

        if (((storageData || [])[1] || []).length) {
            storageData.forEach((products, index) => {
                products.forEach((product) => {
                    const productBrand = ((product.cats || [])[0] || '');

                    index === 0 && (doublePurchasedBrand = productBrand);

                    doublePurchasedBrand !== productBrand && (doublePurchasedBrand = '');
                });
            });
        }

        return doublePurchasedBrand;
    };

    self.changeBannerData = (currentBrand) => {
        Insider.fns.onElementLoaded(partnerSelectors.bigBannerElements, ($element) => {
            const elementNodes = $element.nodes || [];
            const configPath = bannerConfig.bigBanner[currentBrand];

            if (elementNodes.length === 2) {
                elementNodes.forEach((item) => {
                    item.href = configPath.href;
                    ((item.children || [])[0] || {}).src = configPath.image;
                });

                $element.addClass(addedImageClass);
            }
        }).listen();

        Insider.fns.onElementLoaded(partnerSelectors.smallBannerElements, ($element) => {
            const elementNodes = $element.nodes || [];
            const configPath = bannerConfig.smallBanner[currentBrand];

            elementNodes.forEach((item, index) => {
                if (item.className !== addedImageClass
                        && (elementNodes.length === 2
                        || (elementNodes.length === 4 && (index === 0 || index === 2))
                        || (elementNodes.length === 7 && (index === 1 || index === 4)))) {
                    item.href = configPath.href;
                    ((item.children || [])[0] || {}).src = configPath.image;
                    ((item.children || [])[1] || {}).innerHTML = configPath.title;
                    item.className = addedImageClass;
                }
            });
        }).listen();
    };

    self.setEvents = () => {
        const eventType = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once(`${ eventType }.banner:click:${ variationId }`,
            `.${ addedImageClass }, .${ addedImageClass } .carousel-title`, (event) => {
                const siblingImageSrc = (((Insider.dom(event.target).siblings('img') || {}).nodes || [])[0] || {})
                    .currentSrc || '';
                let goalId = 0;
                let bannerType = '';
                let bannerBrand = '';

                Object.entries(bannerConfig).forEach((banner) => {
                    Object.entries(banner[1]).forEach((bannerData) => {
                        if (event.target.src === bannerData[1].image || siblingImageSrc === bannerData[1].image) {
                            goalId = bannerData[1].goalId;
                            [bannerType] = banner;
                            [bannerBrand] = bannerData;
                        }
                    });
                });

                event.preventDefault();
                event.stopPropagation();

                if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                    Insider.__external.sendCustomGoal(builderId, goalId, true);
                } else {
                    Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
                }

                window.location.href = bannerConfig[bannerType][bannerBrand].href;
            }, true);
    };

    return self.init();
})({});
/* OPT-119858 END */