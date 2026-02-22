/* OPT-149084 START */
((self) => {
    'use strict';

    const builderId = 2260;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-is-pages-seen-${ variationId }`; /* OPT-181242 */

    const classes = {
        elementEdited: `ins-element-edited-${ variationId }`,
        firstBannerButton: `ins-first-banner-button-${ variationId }`,
        firstBannerImage: `ins-first-banner-image-${ variationId }`,
        secondBannerImage: `ins-second-banner-image-${ variationId }`,
        thirdBannerImage: `ins-third-banner-image-${ variationId }`,
        colorChanged: `ins-color-changed-${ variationId }`, /* OPT-152981 */
        goal: `sp-custom-${ variationId }`,
        style: `ins-custom-style-${ variationId }`
    };

    const { firstBannerImage, secondBannerImage, thirdBannerImage } = classes;

    const config = {
        firstBanner: {
            title: 'Quality You Can Trust',
            text: 'Stapled booklets that showcase your brand in style.',
            buttonText: 'Shop Booklets',
            redirectUrl: 'https://www.instantprint.co.uk/stapled-booklets',
            imageUrl: 'https://web-image.useinsider.com/instantprint/defaultImageLibrary/stitched-booklets-banner-1737619488.jpeg', /* OPT-181242 */
            headerColor: '#000000', // Set the color for the first banner's H2 and P
            className: firstBannerImage
        },
        secondBanner: {
            title: 'NEW Lower Flag Prices',
            text: 'Spread your message far and wide for less',
            buttonText: 'Shop Now',
            redirectUrl: 'https://www.instantprint.co.uk/flags',
            imageUrl: 'https://web-image.useinsider.com/instantprint/defaultImageLibrary/flag-hp-banner-1737619488.jpeg', /* OPT-181242 */
            headerColor: '#000000', // Set the color for the second banner's H2 and P
            className: secondBannerImage
        },
        thirdBanner: {
            title: 'New Year, New Opportunities',
            text: 'Make this your best year yet with high quality print.',
            buttonText: 'Shop Now',
            redirectUrl: 'https://www.instantprint.co.uk/largeformat',
            imageUrl: 'https://web-image.useinsider.com/instantprint/defaultImageLibrary/new-year-get-ahead-1737619488.jpeg', /* OPT-181242 */
            headerColor: '#ffffff', // Set the color for the third banner's H2 and P
            className: thirdBannerImage
        },
        pageUrls: ['/stapled-booklets', '/perfect-bound-booklets', '/thread-sewn-booklets', '/wire-bound-booklets',
            '/notebooks', '/diaries'] /* OPT-181242 */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        bannerImage: '#banner-image',
        carouselIndicators: '.carousel-indicators',
        firstCarouselButton: 'button#carouselButton-1',
        carouselInner: '.carousel-inner',
        lastButton: '.carousel-indicators li:eq(3)',
        lastBanner: '.carousel-item:eq(3)',
        header: 'h2',
        paragraph: 'p',
        button: '.btn',
        aTag: 'a'
    });

    self.init = () => {
        if (variationId) {
            /* OPT-181242 START */
            self.checkPages();

            if (Insider.storage.localStorage.get(storageName)) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.setCSS();

                    setTimeout(() => {
                        self.manipulateDOM();
                        self.setEvent();
                    }, 1000);
                }

                return true;
            }
            /* OPT-181242 END */
        }
    };

    /* OPT-181242 START */
    self.checkPages = () => {
        if (config.pageUrls.some((url) => Insider.fns.has(Insider.fns.parseURL().pathname, url) )) {
            if (!Insider.storage.localStorage.get(storageName)) {
                Insider.storage.localStorage.set({
                    name: storageName,
                    value: true,
                    expires: 14
                });
            }
        }
    };
    /* OPT-181242 END */

    self.reset = () => {
        const { firstBannerImage: firstImage, secondBannerImage: secondImage, thirdBannerImage: thirdImage,
            elementEdited: elementEditedSelector, colorChanged: colorChangedSelector } = selectors;
        const { elementEdited, colorChanged } = classes;
        const { style } = selectors;

        Insider.dom(firstImage).removeClass(firstBannerImage);
        Insider.dom(secondImage).removeClass(secondBannerImage);
        Insider.dom(thirdImage).removeClass(thirdBannerImage);
        Insider.dom(elementEditedSelector).removeClass(elementEdited);
        Insider.dom(colorChangedSelector).removeClass(colorChanged); /* OPT-152981 */
        Insider.dom(style).remove();
    };

    self.setCSS = () => {
        const { firstBannerImage: firstImage, secondBannerImage: secondImage, thirdBannerImage: thirdImage,
            firstBannerButton, colorChanged } = selectors; /* OPT-152981 */
        const { firstBanner, secondBanner, thirdBanner } = config;

        const styleText =
        `${ firstImage } {
            background-image: url(${ firstBanner.imageUrl }) !important;
        }
        ${ secondImage } {
            background-image: url(${ secondBanner.imageUrl }) !important;
        }
        ${ thirdImage } {
            background-image: url(${ thirdBanner.imageUrl }) !important;
        }
        ${ firstImage }, ${ secondImage }, ${ thirdImage } {
            background-size: cover;
            background-repeat: no-repeat;
        }
        ${ firstBannerButton } {
            background : #ee7475 !important;
            border: none !important;
        }
        /* Apply the headerColor to both h2 and p for each banner */
        ${ firstImage } h2, ${ firstImage } p {
             color: ${ firstBanner.headerColor } !important;
        }
        ${ secondImage } h2, ${ secondImage } p {
             color: ${ secondBanner.headerColor } !important;
        }
        ${ thirdImage } h2, ${ thirdImage } p {
             color: ${ thirdBanner.headerColor } !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.manipulateDOM = () => {
        const { bannerImage, carouselIndicators, carouselInner, lastButton, lastBanner, header, paragraph, button,
            aTag, firstCarouselButton } = selectors;
        const { elementEdited, firstBannerButton, goal, colorChanged } = classes;
        const otherTasksClassName = '.sp-custom-180-1698327615945-9';

        Insider.dom(`${ carouselIndicators }, ${ carouselInner }`).addClass(elementEdited);
        Insider.dom(`${ lastButton }, ${ lastBanner }`).remove();

        Insider.dom(bannerImage).accessNodes((element, index) => {
            const currentBannerData = Insider.fns.objectValues(config)[index];
            const { title, text, buttonText, redirectUrl, className } = currentBannerData;
            const $banner = Insider.dom(element);

            $banner.addClass(`${ goal } ${ className }`);
            /* OPT-152981 START*/
            $banner.find(header).text(title).addClass(colorChanged);
            $banner.find(paragraph).text(text).addClass(colorChanged);
            /* OPT-152981 END*/
            $banner.find(button).text(buttonText);
            $banner.find(aTag).attr('href', redirectUrl);
        });

        Insider.dom(firstCarouselButton).removeClass(otherTasksClassName).addClass(firstBannerButton);
    };

    self.setEvent = () => {
        Insider.eventManager.once(`click.banner:button:${ variationId }`, selectors.firstCarouselButton, () => {
            window.location.href = config.firstBanner.redirectUrl;
        });
    };

    return self.init();
})({});
/* OPT-149084 END */