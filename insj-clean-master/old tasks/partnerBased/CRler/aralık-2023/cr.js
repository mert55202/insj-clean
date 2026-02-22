/* OPT-144039 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 145 : 146; /* OPT-145228 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-custom-hide-${ variationId }`,
        banner: `ins-custom-banner-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        bannerText: '.banner-text',
        bannerImageVisible: '.banner-img.visible-xs',
        bannerImageHidden: '.banner-img.hidden-xs'
    });
    /* OPT-145228 START */
    const config = {
        utmSourceCheck: 'Pfx_DTH_FB',
        utmCampaignCheck: [
            'LA_1-2Percent_Lead_Website_Oct2023_Test',
            'LA_4Percent_ActivatedRefresh'
        ],
        imageLinks: {
            mobile: 'https://image.useinsider.com/airtelindia/defaultImageLibrary/prompt-and-professional-service-guaranteed-1702050830.jpeg',
            desktop: 'https://image.useinsider.com/airtelindia/defaultImageLibrary/Variant_1%201263%20%20X%20342-1702307475.png'
        }
    };
    /* OPT-14528 END */

    self.init = () => {
        const { utmSourceCheck, utmCampaignCheck } = config;

        if (variationId && Insider.fns.hasParameter(`utm_source=${ utmSourceCheck }`) &&
            utmCampaignCheck.some((element) => Insider.fns.getParameter('utm_campaign').includes(`${ element }`))) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.changeBanner();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { bannerImage, bannerText, style } = selectors;
        const { banner, hide } = classes;

        Insider.dom(style).remove();

        Insider.dom(`${ bannerImage }, ${ bannerText }`).removeClass(hide);
        Insider.dom(bannerText).parent().removeClass(banner);
    };

    self.buildCSS = () => {
        const { hide, banner } = selectors;
        const { mobile, desktop } = config.imageLinks;

        const customStyle =
        `${ hide } {
            display: none !important;
        }
        ${ banner } {
            background-image: url(${ isDesktop ? desktop : mobile });
            background-repeat: no-repeat;
            height: ${ isDesktop ? '400px' : '430px' };
            display: flex;
            justify-content: center;
            ${ isDesktop ? 'max-width: 1260px !important;' : '' }
            margin: 0 auto;
            background-size: ${ isDesktop ? 'contain;' : 'cover;' }
        }
        @media (max-width: 1000px) and (orientation:landscape) {
            ${ banner } {
                background-image: url(${ desktop });
                background-size: contain;
                height:230px;
            }
        }
        @media (max-width: 360px) {
            ${ banner } {
                height: 400px;
            }
        }
        @media (min-width: 400px) and (max-width: 429px) {
            ${ banner } {
                height: 460px;
            }
        }
        @media (min-width: 430px) and (max-width: 450px) {
            ${ banner } {
                height: 475px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.changeBanner = () => {
        const { bannerImageVisible, bannerImageHidden, bannerText } = selectors;
        const { hide, banner, goal } = classes;

        Insider.dom(`${ bannerImageVisible }, ${ bannerImageHidden }, ${ bannerText }`).addClass(hide);
        Insider.dom(bannerText).parent().addClass(`${ banner } ${ goal }`);
    };

    self.init();
})({});
/* OPT-144039 END */