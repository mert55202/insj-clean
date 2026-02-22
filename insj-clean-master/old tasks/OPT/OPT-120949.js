/* OPT-120949 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 868 : 869;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        customBanner: `ins-custom-banner-${ variationId }`,
        header: `ins-banner-header-${ variationId }`,
        title: `ins-banner-title-${ variationId }`,
        subtitle: `ins-sub-title-${ variationId }`,
        bannerBody: `ins-banner-body-${ variationId }`,
        bannerElement: `ins-banner-element-${ variationId }`,
        bannerImage: `ins-banner-image-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };
    const selectors = Object.keys(classes).reduce((accumulator, classesObjectKey) => {
        accumulator[classesObjectKey] = `.${ classes[classesObjectKey] }`;

        return accumulator;
    }, {});

    const config = {
        headerElements: {
            title: 'STREFA WYPRZEDAŻY',
            subtitle: 'Pełna oferta',
            subtitleLink: 'https://www.intersport.pl/sporty/?inne=1'
        },
        bodyElements: [
            {
                src: 'https://image.useinsider.com/intersportpl/defaultImageLibrary/190x190_sale_-01-1682931533.png',
                link: ''
            },
            {
                src: 'https://image.useinsider.com/intersportpl/defaultImageLibrary/190x190_sale_-02-1682931601.png',
                link: 'https://www.intersport.pl/sporty/?cenaDo=100'
            },
            {
                src: 'https://image.useinsider.com/intersportpl/defaultImageLibrary/190x190_sale_-03-1682931612.png',
                link: 'https://www.intersport.pl/sporty/?cenaDo=200'
            },
            {
                src: 'https://image.useinsider.com/intersportpl/defaultImageLibrary/190x190_sale_-04-1682931623.png',
                link: 'https://www.intersport.pl/sporty/?cenaDo=300'
            },
            {
                src: 'https://image.useinsider.com/intersportpl/defaultImageLibrary/190x190_sale_-05-1682931632.png',
                link: 'https://www.intersport.pl/sporty/?cenaDo=400'
            },
            {
                src: 'https://image.useinsider.com/intersportpl/defaultImageLibrary/190x190_sale_-06-1682931642.png',
                link: 'https://www.intersport.pl/sporty/?inne=1'
            }
        ]
    };

    self.init = () => {
        if (Insider.systemRules.call('isOnMainPage')) {
            if (!isControlGroup) {
                self.reset();
                self.setCSS();
                self.buildHTML();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { customBanner, style } = selectors;

        Insider.dom(`${ customBanner }, ${ style }`).remove();
    };

    self.setCSS = () => {
        const { customBanner, header, title, subtitle, bannerBody, bannerElement, bannerImage } = selectors;
        const style =
        `${ customBanner } {
            margin: 40px auto 20px;
            padding-right: 10px;
            padding-left: 10px;
            width: 100%;
        }
        ${ header } {
            display: flex;
            align-items: end;
            margin-bottom: 20px;
            color: #133b9c;
            font-weight: 600;
        }
        ${ title } {
            font-size: 28px;
            margin-bottom: -5px;
        }
        ${ subtitle } {
            text-decoration: underline;
            font-size: 12px;
            margin-left: 33px;
        }
        ${ bannerBody } {
            display: flex;
            width: 100%;
            gap: 10px;
        }
        ${ bannerElement } {
            flex: 1;
            aspect-ratio: 1;
        }
        ${ bannerImage } {
            width: 100%;
            height: 100%;
        }
        @media screen and (min-width: 1220px) {
            ${ customBanner } {
                width: 1200px;
            }
        }
        @media screen and (max-width: 1019px) {
            ${ customBanner } {
                margin: 30px auto 10px;
            }
        }
        @media screen and (max-width: 768px) {
            ${ customBanner } {
                margin: 12px auto -8px;
                padding: 0;
                width: calc(100% + 3px);
                margin-left: -2px;
            }
            ${ header } {
                margin-bottom: 10px;
            }
            ${ title } {
                font-size: 12px;
                margin-bottom: -2px;
            }
            ${ subtitle } {
                font-size: 8px;
                margin-left: 6px;
            }
            ${ bannerBody } {
                gap: 5px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = () => {
        const { customBanner, header, title, subtitle, bannerBody, join } = classes;
        const { headerElements } = config;

        const HTML =
        `<div class="${ customBanner }">
            <div class="${ header }">
                <div class="${ title }">${ headerElements.title }</div>
                <a class="${ subtitle } ${ join }" href="${ headerElements.subtitleLink }">
                    ${ headerElements.subtitle }
                </a>
            </div>
            <div class="${ bannerBody }">
            ${ self.innerHTML() }
            </div>
        </div>`;

        Insider.dom('section.main-slider:visible').after(HTML);
    };

    self.innerHTML = () => {
        const { bannerElement, bannerImage, join } = classes;
        const { bodyElements } = config;

        let bannerElements = '';

        bodyElements.forEach((element) => {
            bannerElements +=
            `<a class="${ bannerElement } ${ join }" href="${ element.link }">
                <img class="${ bannerImage }" src="${ element.src }" alt="">
            </a>`;
        });

        return bannerElements;
    };

    variationId && self.init();
})({});

false;
/* OPT-120949 END */