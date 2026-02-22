/* OPT-178145 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 3597 : 3596;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const config = {
        socialProofItems: [
            {
                imageLink: 'https://web-image.useinsider.com/colinstr/defaultImageLibrary/Kamp_3-1734619805.png',
                redirectLink: 'https://www.colins.com.tr/c/aksesuar-1?specs=17745'
            },
            {
                imageLink: 'https://web-image.useinsider.com/colinstr/defaultImageLibrary/Kamp_4-1734619806.png',
                redirectLink: 'https://www.colins.com.tr/c/all-products-1?specs=7,231'
            },
            {
                imageLink: 'https://web-image.useinsider.com/colinstr/defaultImageLibrary/kamp_1-1734619805.png',
                redirectLink: 'https://www.colins.com.tr/c/all-products-1?specs=231'
            },
            {
                imageLink: 'https://web-image.useinsider.com/colinstr/defaultImageLibrary/kamp_2-1734619805.png',
                redirectLink: ' https://www.colins.com.tr/c/3-al-1-bedava-1081'
            },
            {
                imageLink: 'https://web-image.useinsider.com/colinstr/defaultImageLibrary/Kamp_5-1734619806.png',
                redirectLink: 'https://www.colins.com.tr/c/tum-urunler-1?specs=7,231'
            },
        ]
    };
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        bullet: `ins-custom-bullet-${ variationId }`,
        bannerContainer: `ins-custom-banner-container-${ variationId }`,
        bulletContainer: `ins-custom-bullet-container-${ variationId }`,
        mainWrapper: `ins-preview-wrapper-${ variationId }`,
        bannerLink: `ins-custom-banner-link-${ variationId }`,
        bannerImage: `ins-custom-banner-image-${ variationId }`,
        active: `ins-active-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: `.ins-preview-wrapper-${ variationId } .ins-eureka-body.ins-lock-screen`
    });

    self.init = () => {
        if (Insider.campaign.segmentRuleValid(Insider.campaign.get(variationId))) {
            Insider.fns.onElementLoaded(selectors.appendLocation, () => {
                self.reset();
                self.buildCSS();
                self.buildHtml();
                self.setEvents();
            }).listen();

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, bannerLink, active, bullet, bulletContainer, bannerImage } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
            position: relative;
            width: 25%;
        }
        ${ bannerLink } {
            display: none;
        }
        ${ bannerImage } {
            width: 80%;
        }
        ${ active } {
            display: block !important;
        }
        ${ bullet } {
            display: inline-block;
            width: 12px;
            height: 12px;
            margin: 5px;
            border-radius: 50% !important;
            background-color: #ccc;
            cursor: pointer;
            margin-top: -24px;
        }
        ${ bullet }${ active } {
            background-color: #000000 !important;
        }
        ${ bulletContainer } {
            display: flex !important;
            justify-content: center;
            align-items: center;
            width: 80%;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { wrapper, bannerContainer, bulletContainer } = classes;

        const outerHtml =
        `<div class="${ wrapper }">
            <div class="${ bannerContainer }">
            </div>
            <div class="${ bulletContainer }">
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).after(outerHtml);

        self.setBanners();
        self.setBullets();
    };

    self.setBanners = () => {
        config.socialProofItems.forEach((element, index) => {
            const { redirectLink, imageLink } = element;
            const { bannerLink, active, bannerImage } = classes;

            const customBanner =
            `<a href="${ redirectLink }" data-index="${ index }" class="${ bannerLink } ${ index === 0 ? active : '' }">
                <img class="${ bannerImage }" src="${ imageLink }" alt="" />
            </a>`;

            Insider.dom(selectors.bannerContainer).append(customBanner);
        });
    };

    self.setBullets = () => {
        const { bullet, active } = classes;

        config.socialProofItems.forEach((element, index) => {
            const customBanner =
            `<label class="${ bullet } ${ index === 0 ? active : '' }" data-image-url="${ element.imageLink }"
                data-index="${ index }"></label>`;

            Insider.dom(selectors.bulletContainer).append(customBanner);
        });
    };

    self.setEvents = () => {
        const { active } = classes;
        const { bullet, active: activeSelector } = selectors;

        Insider.eventManager.once(`${ isMobile ? 'touchend' : 'click' }.bullet:navigation:${ variationId }`,
            bullet, (event) => {
                const $currentTarget = Insider.dom(event.currentTarget);

                Insider.dom(activeSelector).removeClass(active);
                $currentTarget.addClass(active);
                Insider.dom(`[data-index="${ $currentTarget.data('index') }"]`)
                    .addClass(active);
            });
    };

    return self.init();
})({});
/* OPT-178145 END */