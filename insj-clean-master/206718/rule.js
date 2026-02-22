/* OPT-206718 START */
((self) => {
    'use strict';

    self.getBuilderId = () => {
        let id;

        if (typeof customRuleDetail !== 'undefined') {
            id = Number(customRuleDetail?.builderId);
        }

        if (!id) {
            id = typeof arguments !== 'undefined' && Number(arguments?.[0]);
        }

        return id;
    };

    const builderId = self.getBuilderId();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const maxSliderItems = 7;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        hide: `ins-custom-hide-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        bannerRow: `ins-custom-banner-row-${ variationId }`,
        bannerItem: `ins-custom-banner-item-${ variationId }`,
        bannerItemImage: `ins-custom-banner-item-image-${ variationId }`,
        carouselWrapper: `ins-custom-carousel-wrapper-${ variationId }`,
        prevButton: `ins-custom-prev-button-${ variationId }`,
        nextButton: `ins-custom-next-button-${ variationId }`,
    };

    const config = [
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-1-1758175709.jpeg',
            goalId: 587,
            redirectUrl: 'https://www.evidea.com/marka/stanley/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-4-1758175709.jpeg',
            goalId: 81,
            redirectUrl: 'https://www.evidea.com/marka/philips/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-6-1758175709.jpeg',
            goalId: 583,
            redirectUrl: 'https://www.evidea.com/marka/tefal/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-2-1758175709.jpeg',
            goalId: 584,
            redirectUrl: 'https://www.evidea.com/marka/victorinox/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-7-1758175709.jpeg',
            goalId: 586,
            redirectUrl: 'https://www.evidea.com/marka/pasabahce/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-3-1758175709.jpeg',
            goalId: 79,
            redirectUrl: 'https://www.evidea.com/marka/kiwi/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-5-1758175709.jpeg',
            goalId: 80,
            redirectUrl: 'https://www.evidea.com/marka/schafer/',
        },
        /*{
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-1-1758175709.jpeg',
            goalId: 587,
            redirectUrl: 'https://www.evidea.com/marka/stanley/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-4-1758175709.jpeg',
            goalId: 81,
            redirectUrl: 'https://www.evidea.com/marka/philips/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-6-1758175709.jpeg',
            goalId: 583,
            redirectUrl: 'https://www.evidea.com/marka/tefal/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-2-1758175709.jpeg',
            goalId: 584,
            redirectUrl: 'https://www.evidea.com/marka/victorinox/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-7-1758175709.jpeg',
            goalId: 586,
            redirectUrl: 'https://www.evidea.com/marka/pasabahce/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-3-1758175709.jpeg',
            goalId: 79,
            redirectUrl: 'https://www.evidea.com/marka/kiwi/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-5-1758175709.jpeg',
            goalId: 80,
            redirectUrl: 'https://www.evidea.com/marka/schafer/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-1-1758175709.jpeg',
            goalId: 587,
            redirectUrl: 'https://www.evidea.com/marka/stanley/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-4-1758175709.jpeg',
            goalId: 81,
            redirectUrl: 'https://www.evidea.com/marka/philips/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-6-1758175709.jpeg',
            goalId: 583,
            redirectUrl: 'https://www.evidea.com/marka/tefal/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-2-1758175709.jpeg',
            goalId: 584,
            redirectUrl: 'https://www.evidea.com/marka/victorinox/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-7-1758175709.jpeg',
            goalId: 586,
            redirectUrl: 'https://www.evidea.com/marka/pasabahce/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-3-1758175709.jpeg',
            goalId: 79,
            redirectUrl: 'https://www.evidea.com/marka/kiwi/',
        },
        {
            bannerImage: 'https://web-image.useinsider.com/evidea/defaultImageLibrary/Artboard%201-5-1758175709.jpeg',
            goalId: 80,
            redirectUrl: 'https://www.evidea.com/marka/schafer/',
        },*/
    ];

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.landing-brands',
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId ?? 0).hus ?
            Insider.storage.get('ucd-segment-data')?.[builderId] : variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                Insider.fns.onElementLoaded(selectors.appendLocation, () => {
                    self.reset();
                    self.buildCSS();
                    self.buildHtml();
                    self.setEvents();
                }).listen();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { style, goal, container } = selectors;

        Insider.dom(`${ style }, ${ goal }, ${ container }`).remove();
    };

    self.buildCSS = () => {
        const { goal, hide, container, carouselWrapper, bannerRow, bannerItem, bannerItemImage, prevButton,
            nextButton } = selectors;
        const hasCarousel = config.length > maxSliderItems;

        const customStyle =
        `${ goal } p {
            justify-content: center !important;
            align-items: center !important;
            display: flex !important;
            margin: 0 !important;
        }
        ${ hide } {
            display: none !important;
        }
        ${ container } {
            position: relative;
            width: 100%;
            margin: 20px auto;
        }
        ${ carouselWrapper } {
            overflow: hidden;
            position: relative;
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        ${ bannerRow } {
            display: flex;
            justify-content: ${ hasCarousel || config.length === maxSliderItems ? 'space-between' : 'center' };
            align-items: center;
            width: 100%;
        }
        ${ bannerItem } {
            width: 125px;
            height: 125px;
            flex: 0 0 125px;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        ${ bannerItem }:hover {
            transform: scale(1.05);
        }
        ${ bannerItemImage } {
            width: 126px;
            height: 126px;
            display: block;
            object-fit: contain;
            pointer-events: none;
        }
        ${ prevButton }, ${ nextButton } {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: #000000;
            opacity: 0.5;
            color: #ffffff;
            border: none;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            cursor: pointer;
            z-index: 10;
            display: ${ hasCarousel ? 'flex' : 'none' };
            align-items: center;
            justify-content: center;
            font-size: 20px;
            transition: background 0.2s;
        }
        ${ prevButton }:hover, ${ nextButton }:hover {
            background: #000000;
            opacity: 0.8;
        }
        ${ prevButton } {
            left: -45px;
        }
        ${ nextButton } {
            right: -45px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { bannerItem, bannerItemImage, goal, prevButton, nextButton, carouselWrapper, bannerRow,
            container } = classes;
        const hasCarousel = config.length > maxSliderItems;
        const { prevArrow, nextArrow } = { prevArrow: '&#8249;', nextArrow: '&#8250;' };

        const bannerItems = config.map(({ goalId, bannerImage, redirectUrl }) => `
            <div class="${ bannerItem }" goal-id="${ goalId }">
                <img src="${ bannerImage }" class="${ bannerItemImage }" data-url="${ redirectUrl }">
            </div>
        `).join('');

        const htmlContent = `
            <div class="${ container } ${ goal }">
                ${ hasCarousel ? `<button class="${ prevButton }">${ prevArrow }</button>` : '' }
                <div class="${ carouselWrapper }">
                    <div class="${ bannerRow }">
                        ${ bannerItems }
                    </div>
                </div>
                ${ hasCarousel ? `<button class="${ nextButton }">${ nextArrow }</button>` : '' }
            </div>
        `;

        Insider.dom(selectors.appendLocation).before(htmlContent);
    };

    self.setEvents = () => {
        const { bannerItem, prevButton, nextButton } = selectors;
        const { hide } = classes;

        const hasCarousel = config.length > maxSliderItems;
        let currentIndex = 0;
        const $prevButton = Insider.dom(prevButton);
        const $nextButton = Insider.dom(nextButton);

        const updateCarousel = () => {
            if (hasCarousel) {
                const maxIndex = config.length - maxSliderItems;

                Insider.dom(bannerItem).accessNodes((item) => {
                    const $item = Insider.dom(item);

                    if ($item.index() < currentIndex || $item.index() >= currentIndex + 7) {
                        $item.addClass(hide);
                    } else {
                        $item.removeClass(hide);
                    }
                });

                if (currentIndex === 0) {
                    $prevButton.hide();
                } else {
                    $prevButton.show();
                }

                if (currentIndex >= maxIndex) {
                    $nextButton.hide();
                } else {
                    $nextButton.show();
                }
            }
        };

        updateCarousel();

        Insider.eventManager.once(`click.custom:buttons:${ variationId }`,
            `${ bannerItem }, ${ prevButton }, ${ nextButton }`, ({ target }) => {
                const $target = Insider.dom(target);

                if ($target.closest(bannerItem).exists()) {
                    const redirectUrl = $target.closest(bannerItem).find('img').attr('data-url');

                    Insider.utils.opt.sendCustomGoal(builderId, $target.attr('goal-id'), true);

                    if (redirectUrl) {
                        window.location.href = redirectUrl;
                    }
                } else if ($target.closest(prevButton).exists()) {
                    if (currentIndex > 0) {
                        currentIndex -= 1;

                        updateCarousel();
                    }
                } else if ($target.closest(nextButton).exists()) {
                    const maxIndex = config.length - 7;

                    if (currentIndex < maxIndex) {
                        currentIndex += 1;

                        updateCarousel();
                    }
                }
            });
    };

    self.init();
})({});
/* OPT-206718 END */