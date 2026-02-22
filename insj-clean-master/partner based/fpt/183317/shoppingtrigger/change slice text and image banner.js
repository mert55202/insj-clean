/* OPT-158319 START */
((self) => {
    'use strict';

    const wheelOfFortuneBuilderId = 10075; /* OPT-183317 */
    const wheelOfFortuneVariationId =
            Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(wheelOfFortuneBuilderId));

    const isTextVisible = false; /* OPT-169577 */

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
        closeButton: '#close-button-1543162318000, #close-button-1502352480979'
    });

    const wheelSliceConfig = {
        8: [
            {
                image: 'https://web-image.useinsider.com/bambooairways/defaultImageLibrary/slide%201-1740317089.png',
                text: '',
            },
            {
                image: 'https://web-image.useinsider.com/bambooairways/defaultImageLibrary/slide%202-1740317113.png',
                text: '',
            },
            {
                image: 'https://web-image.useinsider.com/bambooairways/defaultImageLibrary/slide%201-1740317089.png',
                text: '',
            },
            {
                image: 'https://web-image.useinsider.com/bambooairways/defaultImageLibrary/slide%202-1740317113.png',
                text: '',
            },
            {
                image: 'https://web-image.useinsider.com/bambooairways/defaultImageLibrary/slide%201-1740317089.png',
                text: '',
            },
            {
                image: 'https://web-image.useinsider.com/bambooairways/defaultImageLibrary/slide%202-1740317113.png',
                text: '',
            },
            {
                image: 'https://web-image.useinsider.com/bambooairways/defaultImageLibrary/slide%201-1740317089.png',
                text: '',
            },
            {
                image: 'https://web-image.useinsider.com/bambooairways/defaultImageLibrary/slide%202-1740317113.png',
                text: '',
            },
        ],
    };

    self.init = () => {
        if (wheelOfFortuneVariationId) {
            self.showCampaign();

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
            const imageSrc = 'https://web-image.useinsider.com/fptshop/defaultImageLibrary/'; /* OPT-169577 */
            const imageHTML = `
            <img class="${ sliceImage }" src="${ imageSrc }${ wheelSliceConfig[wheelSliceCount][index].image }.png"/>`;

            Insider.dom($node).prepend(imageHTML);

            if (isTextVisible) {
                Insider.dom($node).find(sliceText).addClass(customSliceText)
                    .text(wheelSliceConfig[wheelSliceCount][index].text);
            }
        });

    };


    return self.init();
})({});
/* OPT-158319 END */