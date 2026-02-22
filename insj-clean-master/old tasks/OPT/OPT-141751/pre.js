/* OPT-139864 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = 807;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);

    const classes = {
        style: `ins-stylesheet-${ variationId }`,
        displayNone: `ins-display-none-${ variationId }`,
        customImage: `ins-custom-image-${ variationId }`,
        customFirstImage: `ins-custom-first-image-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        partnerSliderContainer: '#home-kv-carousel-slide-',
        partnerFirstBannerImage: 'picture img',
        partnerFirstBannerSourceTag: 'picture source',
        partnerBannerMainImage: 'img.image-v2__main',
        partnerBannerPreviewImage: 'img.image-v2__preview',
        partnerBannerTitle: 'h2.home-kv-carousel__headline',
        partnerBannerSubTitle: 'p.home-kv-carousel__desc',
        partnerBannerButton: 'div.home-kv-carousel__cta-wrap a',
        partnerIndicatorList: '.indicator__list button:eq(',
        partnerIndicator: ') .indicator__dot-wrap > span:eq(1)',
        partnerIndicatorLabel: ') .indicator__label-wrap > span:eq(1)'
    });

    self.init = () => {
        if (variationId && !isControlGroup && isDesktop) {
            self.reset();
            self.buildCSS();
            self.adjustBanner();
        }
    };

    self.reset = () => {
        const { style, customFirstImage, customImage } = selectors;

        Insider.dom(`${ style }, ${ customFirstImage }, ${ customImage }`).remove();
    };

    self.buildCSS = () => {
        const style = `
        ${ selectors.displayNone } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.adjustBanner = () => {
        const { partnerSliderContainer, partnerFirstBannerImage, partnerFirstBannerSourceTag, partnerBannerMainImage,
            partnerBannerPreviewImage, partnerBannerTitle, partnerBannerSubTitle, partnerBannerButton, partnerIndicator,
            partnerIndicatorList, partnerIndicatorLabel } = selectors;
        const { displayNone } = classes;

        const sliderConfig = [
            {
                imageUrl: 'https://images.samsung.com/is/image/samsung/assets/in/Buds2-PF_banners-1440x344.jpg?imwidth=1536',
                title: 'Title 1',
                subTitle: 'Sub Title 1',
                buttonText: 'Button text 1',
                buttonUrl: 'https://www.samsung.com/br/monitors/?smart',
                indicatorText: 'Indicator text 1'
            },
            {
                imageUrl: 'https://images.samsung.com/is/image/samsung/assets/br/vacuum-cleaners/all-vacuum-cleaners/1kv_lavaeseca_aspirador_1440x344.jpg?imwidth=1536',
                title: 'Title 2',
                subTitle: 'Sub Title 2',
                buttonText: 'Button text 2',
                buttonUrl: 'https://www.samsung.com/br/monitors/?smart',
                indicatorText: 'Indicator text 2'
            },
            {
                imageUrl: 'https://images.samsung.com/is/image/samsung/assets/br/dishwashers/all-dishwashers/banner_pf_pc1440x344_v2.jpg?imwidth=2560',
                title: 'Title 3',
                subTitle: 'Sub Title 3',
                buttonText: 'Button text 3',
                buttonUrl: 'https://www.samsung.com/br/monitors/?smart',
                indicatorText: 'Indicator text 3'
            },
            {
                imageUrl: 'https://images.samsung.com/is/image/samsung/assets/br/refrigerators/all-refrigerators/banner_pf_ref_desk.png?imwidth=1536',
                title: 'Title 4',
                subTitle: 'Sub Title 4',
                buttonText: 'Button text 4',
                buttonUrl: 'https://www.samsung.com/br/monitors/?smart',
                indicatorText: 'Indicator text 4'
            },
            {
                imageUrl: 'https://images.samsung.com/is/image/samsung/assets/br/monitors/1207EcoTroca_TV_Monitor_Desk1440x344.jpg',
                title: 'Title 5',
                subTitle: 'Sub Title 5',
                buttonText: 'Button text 5',
                buttonUrl: 'https://www.samsung.com/br/monitors/?smart',
                indicatorText: 'Indicator text 5'
            }
        ];

        sliderConfig.forEach((item, index) => {
            if (!Insider.dom(`${ partnerSliderContainer + (index + 1) }`).exists()) {
                return;
            }

            if (index === 0) {
                const $cloneFirstImage = Insider.dom(`${ partnerSliderContainer + (index + 1) }:eq(1)`)
                    .find(partnerFirstBannerImage).clone();

                $cloneFirstImage.addClass(classes.customImage).attr('src', item.imageUrl);

                Insider.dom(`${ partnerSliderContainer + (index + 1) }`).find(partnerFirstBannerImage)
                    .attr('src', item.imageUrl).addClass(displayNone);
                Insider.dom(`${ partnerSliderContainer + (index + 1) }`).find(partnerFirstBannerSourceTag)
                    .attr('srcset', item.imageUrl).addClass(displayNone);

                $cloneFirstImage.appendTo(Insider.dom(`${ partnerSliderContainer + (index + 1) }`)
                    .find(`${ partnerFirstBannerImage }`).parents('picture:eq(0)'));
            } else {
                const $cloneImage = Insider.dom(`${ partnerSliderContainer + (index + 1) }`)
                    .find(partnerBannerMainImage).clone();

                $cloneImage.removeClass('image-v2__main').addClass(classes.customImage).attr('src', item.imageUrl);
                Insider.dom(`${ partnerSliderContainer + (index + 1) }`).find(partnerBannerMainImage)
                    .addClass(displayNone);
                Insider.dom(`${ partnerSliderContainer + (index + 1) }`).find(partnerBannerPreviewImage)
                    .addClass(displayNone);
                $cloneImage.appendTo(Insider.dom(`${ partnerSliderContainer + (index + 1) }`)
                    .find(partnerBannerMainImage).parent());
            }

            Insider.dom(`${ partnerSliderContainer + (index + 1) }`).find(partnerBannerTitle).text(item.title);
            Insider.dom(`${ partnerSliderContainer + (index + 1) }`).find(partnerBannerSubTitle).text(item.subTitle);
            Insider.dom(`${ partnerSliderContainer + (index + 1) }`).find(partnerBannerButton).text(item.buttonText)
                .attr('href', item.buttonUrl);
            Insider.dom(`${ partnerIndicatorList + index + partnerIndicator }`).text(item.indicatorText);
            Insider.dom(`${ partnerIndicatorList + index + partnerIndicatorLabel }`).text(item.indicatorText);
        });
    };

    self.init();
})({});

true;
/* OPT-139864 END */