/* OPT-174623 START */
((self) => {
    'use strict';

    const platform = Insider.browser.getPlatform();
    const builderId = {
        web: 3251,
        mobile: 3252,
        tablet: 3253,
    }[platform];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    /* OPT-177084 START */
    const config = {
        socialProofItems: [
            {
                text: 'Sevilen ürün!! <span>{{ count }} kişi </span>  favoriledi!!!',
                icon: 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/favori-u%CC%88ru%CC%88n-1733749876.png',
                multiplyOriginalValue: 5,
                addToOriginalValue: 5,
                minimum: 0,
                random: true,
                tip: ''
            },
            {
                text: 'Acele et hediyeli üründe son <span>{{ count }} adet </span> kaldı!!!',
                icon: 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/hediyeli-u%CC%88ru%CC%88n-1733749913.png',
                multiplyOriginalValue: 5,
                addToOriginalValue: 2,
                minimum: 0,
                random: true,
                tip: ''
            },
            {
                text: 'Sınırlı Sayıda Kampanya Son <span>{{ count }} gün </span>',
                icon: 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/kampanyal%C4%B1-1733749934.png',
                multiplyOriginalValue: 5,
                addToOriginalValue: 5,
                minimum: 0,
                random: true,
                tip: ''
            },
            {
                text: 'Popüler ürün!! Son 6 Saatte <span>{{ count }} kişi </span> görüntüledi',
                icon: 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/popu%CC%88ler-u%CC%88ru%CC%88n-1733750287.png',
                multiplyOriginalValue: 6,
                addToOriginalValue: 3,
                minimum: 0,
                random: true,
                tip: ''
            },
            {
                text: 'Acele et son 8 saatte <span>{{ count }}+ adet </span> ürün satıldı',
                icon: 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/sat%C4%B1n-alma-1733750297.png',
                multiplyOriginalValue: 7,
                addToOriginalValue: 8,
                minimum: 0,
                random: true,
                tip: ''
            },
            {
                text: '<span>{{ count }} kişini </span> sepetinde, tükenmeden al',
                icon: 'https://web-image.useinsider.com/petihtiyac/defaultImageLibrary/Sepet-1733749982.png',
                multiplyOriginalValue: 2,
                addToOriginalValue: 3,
                minimum: 0,
                random: false,
                tip: 'sepet'
            },
        ]
    };
    /* OPT-177084 END */

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        socialProofItem: `ins-social-proof-item-${ variationId }`,
        socialProofText: `ins-social-proof-text-${ variationId }`,
        icon: `ins-icon-${ variationId }`,
        textIn: `ins-text-in-${ variationId }`,
        textOut: `ins-text-out-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendTo: '#cart-wrapper'
    });

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.appendTo, () => {
                setTimeout(() => {
                    if (!Insider.campaign.isControlGroup(variationId)) {
                        self.reset();
                        self.buildCSS();
                        self.sendAbacusRequest();
                        self.setEvents();
                    }

                    Insider.campaign.custom.show(variationId);
                }, 1000);
            }).listen();
        }
    };

    self.sendAbacusRequest = () => {
        Insider.request.post({
            url: 'https://abacus.api.useinsider.com/view-stats',
            headers: {
                'Content-Type': 'text/plain'
            },
            data: btoa(Insider.fns.stringify({
                partner: Insider.partner.name,
                campId: variationId,
                isUniqueView: false,
                daily: true,
                instant: true,
                rv: {},
                ms: {},
                noi: {},
                uniqueId: Insider.systemRules.call('getCurrentProduct').id,
            })),
            success: (response) => {
                if (response.body) {
                    /* OPT-177084 START */
                    self.buildHTML();

                    const data = Insider.fns.parse(response.body);

                    config.socialProofItems.forEach((item) => {
                        if (item.tip === '') {
                            self.setItems(data?.daily, item);
                        }
                    });
                    /* OPT-177084 END */
                }
            },
            error: (error) => {
                Insider.logger.log(`Error ${ error } sending request to Abacus API: ${ variationId }`);
            }
        });

        /* OPT-177084 START */
        Insider.request.post({
            url: 'https://abacus.api.useinsider.com/get-purchase-stats',
            headers: {
                'Content-Type': 'text/plain'
            },
            data: btoa(Insider.fns.stringify({
                partner: Insider.partner.name,
                campId: variationId,
                isUniqueView: false,
                basket: true,
                instant: true,
                rv: {},
                ms: {},
                noi: {},
                uniqueId: Insider.systemRules.call('getCurrentProduct').id,
            })),
            success: (response) => {
                if (response.body) {
                    self.buildHTML();

                    const data = Insider.fns.parse(response.body);

                    config.socialProofItems.forEach((item) => {
                        if (item.tip === 'sepet') {
                            self.setItems(data?.inBasketCount, item);
                        }
                    });
                }
            },
            error: (error) => {
                Insider.logger.log(`Error ${ error } sending request to Abacus API: ${ variationId }`);
            }
        });
        /* OPT-177084 END */
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { container, wrapper, socialProofItem, socialProofText, textIn, textOut, icon } = selectors;

        const customStyle =
        `${ wrapper }  {
            width: 100%;
            height: 30px;
            overflow: hidden;
            position: relative;
            font-size: 24px;
            text-align: center;
            font-weight: bold;
            background-color: #ffffff;
        }
        ${ container } {
            margin:0;
	        overflow: hidden;
        }
        ${ socialProofItem } {
            font-weight: 400;
            height: 30px;
            display: inline-block;
            display: none;
        }
        ${ socialProofText } {
            font-size: 12px;
            height: 30px;
            color: #000000;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        ${ socialProofText } span {
            color: #522680 !important;
            margin: 0 5px !important;
        }
        ${ icon } {
            height: 32px;
            width: 32px;
        }
        ${ textIn } {
            display: block;
	        animation: textIn .5s ease;
        }
        ${ textOut } {
            animation: textOut .5s ease;
        }
        @keyframes textIn{
            0%{
                transform: translateY(100%);
            }
            100%{
                transform: translateY(0%);
            }
        }
        @keyframes textOut{
            0%{
                transform: translateY(0%);
            }
            100%{
                transform: translateY(-100%);

            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    /* OPT-177084 START */
    self.buildHTML = () => {
        const { container, wrapper, goal, close } = classes;

        const outerHTML =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ container }"></div>
            <div class="${ close }">${ config.closeButton }</div>
	    </div>`;

        Insider.dom(selectors.appendTo).before(outerHTML);
    };

    self.setItems = (daily, item) => {
        const { socialProofItem, socialProofText, icon } = classes;

        const { multiplyOriginalValue, addToOriginalValue, minimum, text, random, icon: itemIcon } = item;
        let dailyView = 0;

        if (!random) {
            dailyView = daily * multiplyOriginalValue + addToOriginalValue;
        } else {
            dailyView = (Math.floor(Math.random() * (10 - 5 + 1)) + 10) * multiplyOriginalValue + addToOriginalValue;
        }

        if (dailyView > minimum) {
            const slideItem =
            `<div class=${ socialProofItem }>
                <div class=${ socialProofText }>
                    <span class="${ icon }"><img src="${ itemIcon }" width="32" height="32"></span>${ text.replace('{{ count }}', dailyView) }
                </div>
            </div>`;

            Insider.dom(selectors.container).before(slideItem);
        }
    };
    /* OPT-177084 END */

    self.setEvents = () => {
        const { container, socialProofItem } = selectors;
        const { textIn, textOut } = classes;

        Insider.fns.onElementLoaded(container, () => {
            const $txts = Insider.dom(socialProofItem);
            const txtsLength = $txts.nodes.length;
            let index = 0;
            const textInTimer = 3000;
            const textOutTimer = 2800;

            (() => {
                const animateText = () => {
                    $txts.removeClass(`${ textIn } ${ textOut }`);
                    Insider.dom($txts.nodes[index]).addClass(textIn);

                    setTimeout(() => {
                        Insider.dom($txts.nodes[index]).addClass(textOut);
                    }, textOutTimer);

                    setTimeout(() => {
                        index = (index === txtsLength - 1) ? 0 : index + 1;
                        animateText();
                    }, textInTimer);
                };

                animateText();
            })();
        }).listen();
    };

    self.init();
})({});
/* OPT-174623 END */