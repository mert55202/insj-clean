/* OPT-182061 START */
((self) => {
    'use strict';

    const builderId = 152;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const goals = {
        button: 29,
        noneButton: 31,
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        customSlickList: `ins-custom-slick-list-${ variationId }`,
        customSection: `ins-custom-section-${ variationId }`,
        customSectionImage: `ins-custom-section-image-${ variationId }`,
        customImage: `ins-custom-image-${ variationId }`,
        customImageButton: `ins-custom-image-button-${ variationId }`,
        customDots: `ins-custom-show-${ variationId }`,
        editedElement: `ins-custom-edited-element-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        customTop130: `ins-custom-top-130-${ variationId }`,
        customTop30: `ins-custom-top-30-${ variationId }`,
        customTop50: `ins-custom-top-50-${ variationId }`,
        customTop200: `ins-custom-top-200-${ variationId }`,
        partnerDotColors: 'dotinactiveWhite50dotactiveMagentaarrowsWhite',
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        dotesContainer: '.BannerSlider_bannerSliderSection__80Drh .SlickDots_slick-dots-container__Wl2A3',
        dots: '.BannerSlider_bannerSliderSection__80Drh  .SlickDots_dots-list-item__4sQ1M',
        slickList: '.BannerSlider_bannerSliderSection__80Drh .slick-list',
        firstSection: '.BannerSlider_bannerSliderSection__80Drh .slick-slide:nth-child(1)',
        secondSection: '.BannerSlider_bannerSliderSection__80Drh .slick-slide:nth-child(2)',
        thirdSection: '.BannerSlider_bannerSliderSection__80Drh .slick-slide:nth-child(3)',
        fifthSection: '.BannerSlider_bannerSliderSection__80Drh .slick-slide:nth-child(5)',
        sixthSection: '.BannerSlider_bannerSliderSection__80Drh .slick-slide:nth-child(6)',
        slideImage: '.BannerSlider_bannerSliderSection__80Drh img[src="https://images.telkom.co.za/1440/backend-files/2024-12/mob-hmpg.png"]',
        primeImage: '.BannerSlider_bannerSliderSection__80Drh img[src="https://images.telkom.co.za/1440/backend-files/2024-12/mobile-campaignpage-amazon_pvme_0.png"]',
        colspan9: '.col-span-9',
        sectionImage: '.BannerSlider_bannerSliderSection__80Drh .slick-slide .col-span-10:last img',
        image: '.BannerSlider_bannerSliderSection__80Drh .ImageSection_root_container__hHwBb img',
        imageButton: '.BannerSlider_bannerSliderSection__80Drh .ImageSection_root_container__hHwBb .flex.flex-row',
    });

    self.init = () => {
        if (variationId && (Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.editSlider();
                self.setEvents();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper, slickList, section, sectionImage, image, imageButton, goal,
            customTop130, customTop30, customTop50, customTop200, dotesContainer } = selectors;
        const { customSlickList, customSection, customSectionImage, customImage, customImageButton,
            editedElement, goal: goalClass, customTop130: customTop130Class, customTop30: customTop30Class,
            customTop50: customTop50Class, customTop200: customTop200Class, partnerDotColors } = classes;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
        Insider.dom(slickList).removeClass(customSlickList);
        Insider.dom(section).removeClass(customSection);
        Insider.dom(sectionImage).removeClass(customSectionImage);
        Insider.dom(image).removeClass(customImage);
        Insider.dom(imageButton).removeClass(customImageButton);
        Insider.dom(editedElement).removeClass(editedElement);
        Insider.dom(goal).removeClass(goalClass);
        Insider.dom(customTop130).removeClass(customTop130Class);
        Insider.dom(customTop30).removeClass(customTop30Class);
        Insider.dom(customTop50).removeClass(customTop50Class);
        Insider.dom(customTop200).removeClass(customTop200Class);
        Insider.dom(dotesContainer).addClass(partnerDotColors);
    };

    self.buildCSS = () => {
        const { customSlickList, customSectionImage, customImage, customImageButton, customDots, customTop130,
            customTop30, customTop50, customTop200 } = selectors;

        const customStyle =
        `${ customSlickList }  {
            height: 650px !important;
        }
        ${ customTop130 }  {
            position: relative !important;
            top: -130px !important;
            z-index:3 !important;
            padding-top: 0 !important;
        }
        ${ customTop30 }  {
            padding-top: 0 !important;
            position: relative !important;
            top: -30px !important;
        }
        ${ customTop50 }  {
            position: relative !important;
            top: -50px !important;
            z-index: 3 !important;
            padding-top: 0 !important;
        }
        ${ customTop200 }  {
            position: relative !important;
            top: -200px !important;
            z-index: 3 !important;
            padding-top: 0 !important;
        }
        ${ customSectionImage } {
            height: 300px !important;
        }
        ${ customImage } {
            height: 600px !important;
        }
        ${ customImageButton } {
            position: relative !important;
            top: -100px !important;
            left: 0px !important;
        }
        ${ customDots } {
            display: block !important;
            position: relative !important;
            left: 1rem !important;
            top: -30px !important;
        }
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.editSlider = () => {
        const { slickList, section, sectionImage, image, imageButton, dotesContainer, firstSection, thirdSection,
            fifthSection, sixthSection, secondSection, colspan9 } = selectors;
        const { customSlickList, customSection, customSectionImage, customImage, customImageButton,
            goal, customDots, partnerDotColors, customTop130, customTop30, customTop50, customTop200 } = classes;

        Insider.dom(slickList).addClass(`${ customSlickList } ${ goal }`);
        Insider.dom(section).addClass(customSection);
        Insider.dom(sectionImage).addClass(customSectionImage);
        Insider.dom(image).addClass(customImage);
        Insider.dom(imageButton).addClass(customImageButton);
        Insider.dom(dotesContainer).addClass(customDots).removeClass(partnerDotColors);
        Insider.dom(`${ firstSection } ${ colspan9 },${ thirdSection } ${ colspan9 }`).addClass(customTop130);
        Insider.dom(`${ fifthSection } ${ colspan9 }`).addClass(customTop30);
        Insider.dom(`${ sixthSection } ${ colspan9 }`).addClass(customTop50);
        Insider.dom(`${ secondSection } ${ colspan9 }`).addClass(customTop200);

        self.setImages();
    };

    self.setImages = () => {
        const { slideImage, primeImage } = selectors;
        const { editedElement, customImageButton } = classes;

        const $slideImage = Insider.dom(slideImage);
        const $primeImg = Insider.dom(primeImage);
        const currentStyle = $slideImage.attr('style') ?? '';
        const primeCurrentStyle = $primeImg.attr('style') ?? '';

        $slideImage.attr('style', `${ currentStyle } height:600px !important`).addClass(editedElement);
        $primeImg.attr('style', `${ primeCurrentStyle } height:650px !important; object-fit: inherit !important`)
            .removeClass(customImageButton).addClass(editedElement);
    };

    self.setEvents = () => {
        const { button, noneButton } = goals;
        const { dotesContainer, goal } = selectors;

        Insider.eventManager.once(`click.send:custom:goals:${ variationId }`, `${ goal }, ${ dotesContainer }`,
            (event) => {
                const $linkElement = event.target.closest('a');
                let goalId = 0;

                if ($linkElement) {
                    goalId = button;
                } else {
                    goalId = noneButton;
                }

                Insider.utils.opt.sendCustomGoal(builderId, goalId, true);
            });
    };

    return self.init();
})({});
/* OPT-182061 END */