/* OPT-158319 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 5079 : 5080; /* OPT-183317 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const wheelOfFortuneBuilderId = isMobile ? 5083 : 5084; /* OPT-183317 */
    const wheelOfFortuneVariationId =
            Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(wheelOfFortuneBuilderId));

    const isTextVisible = false;

    const classes = {
        sliceImage: `ins-slice-image-${ wheelOfFortuneVariationId }`,
        customSliceText: `ins-slice-text-${ wheelOfFortuneVariationId }`,
        style: `ins-custom-style-${ wheelOfFortuneVariationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        wheelSlice: `.ins-preview-wrapper-${ wheelOfFortuneVariationId } .ins-inner-slice:visible`,
        sliceText: `.ins-preview-wrapper-${ wheelOfFortuneVariationId } .ins-slice-text:visible`,
        iconWrapper: `.ins-icon-container-${ variationId }`
    });

    const wheelSliceConfig = {
        6: [
            {
                image: 'Line1-1728026818',
                text: '',
            },
            {
                image: 'Line2-1728026870',
                text: '',
            },
            {
                image: 'Line3-1728026899',
                text: '',
            },
            {
                image: 'Line6-1728026987',
                text: '',
            },
            {
                image: 'Line%205-1728026947',
                text: '',
            },
            {
                image: 'Line4-1728026929',
                text: '',
            },
        ],
        8: [
            {
                image: 'line_1-1737084598',
                text: '',
            },
            {
                image: 'line_2-1737084637',
                text: '',
            },
            {
                image: 'line_3-1737084671',
                text: '',
            },
            {
                image: 'line_4-1737084758',
                text: '',
            },
            {
                image: 'line_5-1737084786',
                text: '',
            },
            {
                image: 'line_6-1737084815',
                text: '',
            },
            {
                image: 'line_7-1737084843',
                text: '',
            },
            {
                image: 'line_8-1737084867',
                text: '',
            },
        ],
    };

    self.init = () => {
        if (wheelOfFortuneVariationId) {
            self.showCampaign();
            self.setEvent();

            return true;
        }
    };

    self.showCampaign = () => {
        Insider.fns.onElementLoaded(selectors.wheelSlice, () => {
            self.reset();
            self.buildCSS();
            self.setHTML();
        }).listen();
    };

    self.reset = () => {
        const { style, sliceImage, sliceText, customSliceText } = selectors;

        Insider.dom(`${ style }, ${ sliceImage }`).remove();
        Insider.dom(sliceText).removeClass(customSliceText);
    };

    self.buildCSS = () => {
        const { sliceImage, customSliceText, wheelSlice } = selectors;

        const wheelSliceCount = Insider.dom(wheelSlice).length;

        const style =
        `${ sliceImage } {
            /* OPT-172364 START */
            width: ${ wheelSliceCount === 6 ? 100 : 80 }% !important;
            left: ${ wheelSliceCount === 6 ? 0 : 31 }px;
            top: ${ wheelSliceCount === 6 ? -75 : -45 }px;
            /* OPT-172364 END */
            position: relative;
        }
        ${ customSliceText } {
            position: absolute !important;
            top: 0 !important;
            left: 33% !important;
            word-wrap: break-word;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.setHTML = () => {
        const { wheelSlice, sliceText } = selectors;
        const { sliceImage, customSliceText } = classes;

        const wheelSliceCount = Insider.dom(wheelSlice).length;

        Insider.dom(wheelSlice).accessNodes(($node, index) => {
            const imageSrc = 'https://web-image.useinsider.com/fptshop/defaultImageLibrary/';
            const imageHTML = `
            <img class="${ sliceImage }" src="${ imageSrc }${ wheelSliceConfig[wheelSliceCount][index].image }.png"/>`;

            Insider.dom($node).prepend(imageHTML);

            if (isTextVisible) {
                Insider.dom($node).find(sliceText).addClass(customSliceText)
                    .text(wheelSliceConfig[wheelSliceCount][index].text);
            }
        });

    };

    self.setEvent = () => {
        Insider.eventManager.once(`click.icon:button:${ variationId }`, selectors.iconWrapper, () => {
            self.showCampaign();
        });
    };

    return self.init();
})({});
/* OPT-158319 END */