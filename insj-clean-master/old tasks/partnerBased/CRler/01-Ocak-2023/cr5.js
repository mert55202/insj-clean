/* OPT-147417 START */
((self) => {
    'use strict';

    const builderId = 1497;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        mainWrapper: `ins-custom-main-wrapper-${ variationId }`,
        headerWrapper: `ins-custom-header-wrapper-${ variationId }`,
        buttonWrapper: `ins-custom-button-wrapper-${ variationId }`,
        packageMainWrapper: `ins-custom-package-main-wrapper-${ variationId }`,
        packageWrapper: `ins-custom-package-wrapper-${ variationId }`,
        packageBadge: `ins-custom-package-badge-${ variationId }`,
        packageTitle: `ins-custom-package-title-${ variationId }`,
        packageDetails: `ins-custom-package-details-${ variationId }`,
        packageCost: `ins-custom-package-cost-${ variationId }`,
        packageCostSeparator: `ins-custom-package-cost-separator-${ variationId }`,
        marginCleaner: `ins-custom-margin-cleaner-${ variationId }`,
        controller: `ins-custom-controller-${ variationId }`,
        dotWrapper: `ins-custom-dot-wrapper-${ variationId }`,
        dot: `ins-slider-dot-${ variationId }`,
        activeDot: `ins-slider-dot-active-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        appendLocation: '.HomeV2__style__newProducts'
    });

    const config = {
        backgroundImage: 'https://my.telkomsel.com/src/static/images/shop/the/shop-mobile.png',
        badgeText: 'Berlangganan',
        headerText: 'Spesial Untuk Kamu',
        headerButtonText: 'Lihat Semua',
        rightArrowImage: 'https://my.telkomsel.com/src/static/images/chevron-right.png',
        redirectUrl: 'https://my.telkomsel.com/web/packages/featured'
    };

    const packages = [{
        packageName: 'Prime Video',
        packageExtras: {
            internet: '5 GB',
            days: '30 Hari'
        },
        packagePrice: 'Rp45.000',
        packageUrl: 'https://my.telkomsel.com/app/package-details/013dc4570e5f62f55fa5add57d9a45ba',
        isBadge: true
    }, {
        packageName: 'Disney+ Hotstar',
        packageExtras: {
            internet: '3 GB',
            days: '30 Hari'
        },
        packagePrice: 'Rp65.000',
        packageUrl: 'https://my.telkomsel.com/app/package-details/5e1fdd7658c02e0d14b3869bdaa68f7d',
        isBadge: false
    }, {
        packageName: 'Featured',
        packageExtras: {
            internet: '6 GB',
            days: '7 Hari'
        },
        packagePrice: 'Rp15.000',
        packageUrl: 'https://my.telkomsel.com/app/package-details/1f011beccb4a78cfd9c64c71c41d7e25',
        isBadge: false
    }, {
        packageName: 'WeTV',
        packageExtras: {
            internet: '3 GB',
            days: '30 Hari'
        },
        packagePrice: 'Rp44.000',
        packageUrl: 'https://my.telkomsel.com/app/package-details/c05ae25fdb7199c5aa83f5ead8deb3ca',
        isBadge: true
    }, {
        packageName: 'GamesMax Unlimited Weekly',
        packageExtras: {
            internet: '512 MB +Unlimited',
            days: '7 Hari'
        },
        packagePrice: 'Rp15.000',
        packageUrl: 'https://my.telkomsel.com/app/package-details/3a7dccd4e7105c348a35b98a02cba01f',
        isBadge: false
    }];

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.buildCampaign();
                self.setEvents();
                self.listenAppendElement();
            }

            return true;
        }
    };

    self.buildCampaign = () => {
        self.reset();
        self.buildCSS();
        self.createProductHTML();
        self.buildHTML();
        self.widthCorrector();
    };

    self.reset = () => {
        const { style, mainWrapper, appendLocation } = selectors;

        Insider.dom(`${ style }, ${ mainWrapper }`).remove();
        Insider.dom(appendLocation).removeClass(classes.marginCleaner);
    };

    self.buildCSS = () => {
        const { mainWrapper, packageMainWrapper, packageWrapper, packageTitle, packageBadge, packageDetails,
            packageCost, packageCostSeperator, headerWrapper, buttonWrapper, marginCleaner, dotWrapper,
            dot, activeDot } = selectors;

        const customStyle =
        `${ mainWrapper } {
            background-image: url(${ config.backgroundImage });
            font: 300 1.5rem/2.2rem Poppins,Arial,sans-serif;
            background-repeat: round;
            background-size: cover;
            text-decoration: none !important;
            position: relative;
        }
        ${ headerWrapper } {
            display: flex !important;
            flex-direction: row !important;
            padding: 1.8rem;
            padding-bottom: 0 !important;
            justify-content: space-between;
            font-weight: 700;
            font-size: 1.9rem;
            color: #0f2236;
        }
        ${ buttonWrapper } {
            display: flex;
            align-items: center;
            font-size: 14px;
            font-weight: 500;
            text-decoration: none !important;
            color: #181c21;
        }
        ${ buttonWrapper } > img {
            width: 13px;
            height: 13px;
            padding: 0 2px 0 2px;
        }
        ${ packageMainWrapper } {
            display: flex !important;
            margin: 1.8rem 0 0 1.5rem !important;
            padding-bottom: 3rem;
            color: #012;
            cursor: pointer;
            overflow: auto;
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
        ${ packageMainWrapper }::-webkit-scrollbar {
            display: none;
        }
        ${ packageMainWrapper } > a {
            text-decoration: none !important;
        }
        ${ packageWrapper } {
            border-radius: 16px;
            border: 1px solid var(--overlay-white, rgba(255, 255, 255, 0.5));
            background: #fafafb;
            margin-right: 1.5rem;
            display: flex !important;
            flex-direction: column !important;
            padding: 3.9rem 2rem 1.95rem 2rem;
            color: #012;
            position: relative;
        }
        ${ packageBadge } {
            font-family: Poppins,Arial,sans-serif;
            font-weight: 700;
            font-size: 1.2rem;
            padding: 0.5rem 1rem;
            color: #fff;
            border-radius: 0px 0px 10px 10px;
            background: linear-gradient(76deg, #ed0226 23.56%, #fda22b 154.04%),#b90024;
            position: absolute;
            top: 0;
            left: 1rem;
        }
        ${ packageTitle } {
            width: 65%;
            font-size: 1.4rem;
            margin-bottom: 0.5rem;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            color: var(--text-primary, #181c21);
            font-weight: 400;
            line-height: 18px;
            margin-top: 0.7rem;
        }
        ${ packageDetails } {
            display: flex;
            flex-direction: row;
            width: max-content;
            margin: 0.9rem 20px 0 0;
            font-size: 1.8rem;
            color: #181c21;
        }
        ${ packageDetails } > span:first-child {
            font-weight: 700;
        }
        ${ packageDetails } > span:last-child {
            font-weight: 600;
        }
        ${ packageCostSeperator } {
            position: relative;
            top: 2px;
            width: 1px;
            height: 1.5rem;
            margin-left: 0.5rem;
            margin-right: 0.5rem;
            background-color: #cccfd3;
        }
        ${ packageCost } {
            font: 300 1.5rem/2.2rem Poppins,Arial,sans-serif;
            line-height: 2.2rem;
            font-size: 14px;
            font-weight: 500;
            margin-top: 2.1rem;
            color: #181c21;
        }
        ${ marginCleaner } {
            margin-top: 0 !important;
        }
        ${ dotWrapper } {
            display: flex;
            position: absolute;
            bottom: 0;
            margin-left: 1.5rem;
            margin-bottom: 1rem;
        }
        ${ dot } {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background-color: #cccfd3;
            margin: 0 0.5rem;
            cursor: pointer;
        }
        ${ activeDot } {
            background-color: #ed0226;
            width: 16px;
            height: 6px;
            border-radius: 16px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.createProductHTML = () => {
        const { packageWrapper, packageBadge, packageDetails, packageCost, packageCostSeperator,
            packageTitle } = classes;

        let packageHtml = '';

        packages.forEach(({ packageUrl, packageName, packageExtras, packagePrice, isBadge }, index) => {
            packageHtml +=
            `<a data-url="${ packageUrl }">
                <div class="${ packageWrapper }" data-index="${ index }">
                    ${ isBadge ? `<div class="${ packageBadge }">${ config.badgeText }</div>` : '' }
                    <div class="${ packageTitle }">${ packageName }</div>
                    <div class="${ packageDetails }">
                        <span>${ packageExtras.internet }</span>
                        <span class="${ packageCostSeperator }"></span>
                        <span>${ packageExtras.days }</span>
                    </div>
                    <div class="${ packageCost }">${ packagePrice }</div>
                    <br>
                </div>
            </a>`;
        });

        return packageHtml;
    };

    self.buildHTML = () => {
        const { mainWrapper, headerWrapper, buttonWrapper, packageMainWrapper, marginCleaner, dotWrapper } = classes;
        const { headerText, headerButtonText, redirectUrl, rightArrowImage } = config;

        const packageHTML =
        `<div class="${ mainWrapper }">
            <div class="${ headerWrapper }">
                <div>${ headerText }</div>
                <a data-url="${ redirectUrl }" class="${ buttonWrapper }">
                    <div>${ headerButtonText }</div>
                    <img src="${ rightArrowImage }">
                </a>
            </div>
            <div class="${ packageMainWrapper }">
                ${ self.createProductHTML() }
            </div>
            <div class="${ dotWrapper }">
                ${ self.createDotHTML(packages.length) }
            </div>
        <div>`;

        Insider.dom(selectors.appendLocation).before(packageHTML).addClass(marginCleaner);
    };

    self.createDotHTML = (dotCount) => {
        const { dot, activeDot } = classes;

        let dotHtml = '';

        for (let index = 0; index < dotCount; index++) {
            const dotClass = `${ dot } ${ index === 0 ? activeDot : '' }`;

            dotHtml += `<div class="${ dotClass }" data-index="${ index }"></div>`;
        }

        return dotHtml;
    };

    self.widthCorrector = () => {
        const { packageMainWrapper, packageWrapper } = selectors;

        const wrapperWidth = Insider.dom(packageMainWrapper).width();
        const $lastItem = Insider.dom(packageWrapper).last().getNode(0) || {};

        Insider.dom($lastItem).css('margin-right', `${ wrapperWidth - $lastItem.offsetWidth || 0 }px`);
    };

    self.setEvents = () => {
        const { mainWrapper, packageMainWrapper, dot, activeDot } = selectors;

        Insider.eventManager.once(`click.send:join:goal:${ variationId }`, `${ mainWrapper } a`, (event) => {
            const redirectUrl = Insider.dom(event.currentTarget).attr('data-url') || '';

            Insider.campaign.custom.storeJoinLog(variationId);

            Insider.campaign.custom.updateCampaignCookie({
                joined: true
            }, Insider.campaign.custom.addCampaignIdPrefix(variationId));

            window.location.href = redirectUrl;
        });

        Insider.eventManager.once(`click.slide:products:${ variationId }`, dot, (event) => {
            const dotIndex = Insider.dom(event.currentTarget).attr('data-index') || '';

            self.scrollToPackage(dotIndex);
        });

        Insider.eventManager.once(`orientationchange.flip:screen:${ variationId }`, window, () => {
            setTimeout(() => {
                const activeSliderIndex = Insider.dom(activeDot).index() || 0;

                self.widthCorrector();
                self.scrollToPackage(activeSliderIndex);
            }, 150);
        });

        Insider.eventManager.once(`touchend.slide:products:${ variationId }`, packageMainWrapper, () => {
            setTimeout(() => {
                const $mostVisiblePackage = self.findCenterMostVisiblePackage();
                const scrollPackageIndex = Insider.dom($mostVisiblePackage).attr('data-index') || 0;

                self.scrollToPackage(scrollPackageIndex);
            }, 500);
        });
    };

    self.scrollToPackage = (index) => {
        const { packageWrapper, packageMainWrapper, dot } = selectors;

        const slideLeftAmount = ((Insider.dom(packageWrapper).getNode(index) || {}).offsetLeft || 0) - 13;

        Insider.dom(packageMainWrapper).animate({
            scrollLeft: slideLeftAmount
        }, 200);

        Insider.dom(dot).removeClass(classes.activeDot);
        Insider.dom(`${ dot }:eq(${ index })`).addClass(classes.activeDot);
    };

    self.findCenterMostVisiblePackage = () => {
        const { mainWrapper, packageWrapper } = selectors;

        const mainWrapperWidth = Insider.dom(mainWrapper).width();
        const windowCenter = mainWrapperWidth / 2;
        const tolerance = mainWrapperWidth < 450 ? 40 : 200;
        let centerMostElement = null;
        let centerMostDistance = Infinity;

        Insider.dom(packageWrapper).accessNodes((element) => {
            const boundingBox = element.getBoundingClientRect();
            const { left, right } = boundingBox;

            const isVisible = right > 0 && left < mainWrapperWidth;

            if (isVisible) {
                const elementCenter = (left + right) / 2;
                const distanceToCenter = Math.abs(elementCenter - windowCenter + tolerance);

                if (distanceToCenter < centerMostDistance) {
                    centerMostDistance = distanceToCenter;
                    centerMostElement = element;
                }
            }
        });

        return centerMostElement;
    };

    self.listenAppendElement = () => {
        const { appendLocation, controller } = selectors;

        Insider.fns.onElementLoaded(`${ appendLocation }:not(${ controller })`, Insider.fns.debounce(($node) => {
            $node.addClass(classes.controller);

            self.buildCampaign();
            self.listenAppendElement();
        }, 666)).listen();
    };

    return self.init();
})({});
/* OPT-147417 END */