/* OPT-144808 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 1850 : 1851;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        row: `ins-category-banner-row-${ variationId }`,
        item: `ins-category-banner-item-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.page-wrapper .list__header',
    });

    const bannerConfig = [
        {
            url: 'https://www.evidea.com/yilbasi-hediyeleri/',
            text: 'Yeni Yıl Hediye Önerileri',
            image: 'https://image.useinsider.com/evidea/defaultImageLibrary/Yeni-Y%E2%94%80%E2%96%92l-Hediye-O%E2%95%A0%C3%AAnerileri-AER1102-1671545623.jpeg',
            goalId: 79
        },
        {
            url: 'https://www.evidea.com/hediye-paketine-uygun-annelere-hediyeler/',
            text: 'Anneler İçin Hediyeler',
            image: 'https://image.useinsider.com/evidea/defaultImageLibrary/anne-1628810309.jpeg',
            goalId: 80
        },
        {
            url: 'https://www.evidea.com/hediye-paketine-uygun-babalara-hediyeler/',
            text: 'Babalar İçin Hediyeler',
            image: 'https://image.useinsider.com/evidea/defaultImageLibrary/baba-1628810389.jpeg',
            goalId: 81
        },
        {
            url: 'https://www.evidea.com/hediye-paketine-uygun-cocuklara-hediyeler/',
            text: 'Çocuklar İçin Hediyeler',
            image: 'https://image.useinsider.com/evidea/defaultImageLibrary/%C3%A7ocuk-1628810404.jpeg',
            goalId: 82
        },
        {
            url: 'https://www.evidea.com/hediye-paketine-uygun-100-tl-alti-hediyeler/',
            text: '100 TL Ve Altı Hediyeler',
            image: 'https://image.useinsider.com/evidea/defaultImageLibrary/100-tl-alti-1640258689.jpeg',
            goalId: 83
        },
        {
            url: 'https://www.evidea.com/hediye-paketine-uygun-100-200tl-arasi-hediyeler/',
            text: '100 - 200 TL Arası Hediyeler',
            image: 'https://image.useinsider.com/evidea/defaultImageLibrary/100-200-arasi-1640258736.jpeg',
            goalId: 84
        },
        {
            url: 'https://www.evidea.com/hediye-paketine-uygun-200tl-uzeri-hediyeler/',
            text: '200 TL Ve Üzeri Hediyeler',
            image: 'https://image.useinsider.com/evidea/defaultImageLibrary/200-tl-uzeri-1640258780.jpeg',
            goalId: 85
        },
    ];

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.appendLocation, () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.setCss();
                    self.buildHtml();
                    self.setEvent();
                }

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.reset = () => {
        const { wrapper, style } = selectors;

        Insider.dom(`${ wrapper }, ${ style }`).remove();
    };

    self.setCss = () => {
        const { wrapper, row, item } = selectors;

        const bannerStyle =
        `${ wrapper } {
            margin: 10px auto 10px auto !important;
            width: 100%;
            max-width: 1300px;
            overflow-x: scroll;
        }
        ${ row } {
            display: flex;
            flex-direction: row;
            flex-wrap: nowrap;
            justify-content: space-between;
            align-items: baseline;
        }
        ${ item } {
            margin: 0px 10px;
        }
        ${ item } a {
            display: block;
            text-decoration: none;
        }
        ${ item } img {
            max-width: none;
            border-radius: 50%;
            width: 126px;
        }
        ${ item } div {
            text-align: center;
            margin-top: 5px;
            width: 126px;
        }
        @media screen and (max-width: 1100px) {
            ${ wrapper } {
                overflow-x: auto;
            }
            ${ item } img {
                width: 75px;
            }
            ${ item } div {
                width: 75px;
                font-size: 12px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(bannerStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { wrapper, row, goal } = classes;

        const bannerHtml =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ row }">
                ${ self.createStoryItem() }
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).after(bannerHtml);
    };

    self.createStoryItem = () => {
        let itemHtml = '';

        bannerConfig.forEach((rowItem) => {
            const { url, text, image, goalId } = rowItem;

            itemHtml +=
            `<div class="${ classes.item }" goal-id="${ goalId }">
                <a href="${ url }">
                    <img src="${ image }">
                    <div class="${ url }">${ text }</div>
                </a>
            </div>`;
        });

        return itemHtml;
    };

    self.setEvent = () => {
        const eventName = isDesktop ? 'click' : 'touchend';

        Insider.eventManager.once(`${ eventName }.custom:story:${ variationId }`, `${ selectors.item }`, (event) => {
            Insider.utils.opt
                .sendCustomGoal(builderId, Insider.dom(event['_originalTarget']).attr('goal-id') || 0, true);
        });
    };

    return self.init();
})({});
/* OPT-144808 END */