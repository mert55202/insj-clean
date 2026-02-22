/* OPT-158319 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 5081 : 5082; /* OPT-183317 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const wheelOfFortuneBuilderId = isMobile ? 5083 : 5084; /* OPT-183317 */
    const wheelOfFortuneVariationId = Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(wheelOfFortuneBuilderId));

    const isTextVisible = false; /* OPT-169577 */

    const classes = {
        sliceImage: `ins-slice-image-${wheelOfFortuneVariationId}`,
        customSliceText: `ins-slice-text-${wheelOfFortuneVariationId}`,
        style: `ins-custom-style-${wheelOfFortuneVariationId}`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${classes[key]}`, createdSelector
    ), {
        wheelSlice: `.ins-preview-wrapper-${wheelOfFortuneVariationId} .ins-inner-slice:visible`,
        sliceText: `.ins-preview-wrapper-${wheelOfFortuneVariationId} .ins-slice-text:visible`,
        bannerWrapper: `.ins-preview-wrapper-${variationId}`
    });

    const wheelSliceConfig = {
        6: [
            { image: 'slice1-1722590480', text: '' },
            { image: 'slice2-1722590512', text: '' },
            { image: 'slice3-1722590538', text: '' },
            { image: 'slice4-1722590568', text: '' },
            { image: 'slice5-172259059', text: '' },
            { image: 'slice6-1722590617', text: '' },
        ],
        8: [
            { image: 'LINE1-1728029760', text: '' },
            { image: 'LINE2-1728029970', text: '' },
            { image: 'LINE3-1728030000', text: '' },
            { image: 'LINE4-1728030023', text: '' },
            { image: 'LINE5-1728030043', text: '' },
            { image: 'LINE6-1728030058', text: '' },
            { image: 'LINE7-1728030077', text: '' },
            { image: 'LINE8-1728030100', text: '' },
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
            self.reset(); // Reset to remove old elements
            self.buildCSS(); // Build CSS styles again
            self.setHTML(); // Reinsert images
        }).listen();
    };

    self.reset = () => {
        const { style, sliceImage, sliceText, customSliceText } = selectors;
        Insider.dom(`${style}, ${sliceImage}`).remove(); // Remove old images and styles
        Insider.dom(sliceText).removeClass(customSliceText); // Reset any custom text styling
    };

    self.buildCSS = () => {
        const { sliceImage, customSliceText, wheelSlice } = selectors;
        const wheelSliceCount = Insider.dom(wheelSlice).length;

        const style = `
            ${sliceImage} {
                width: 80% !important;
                position: relative;
                left: ${wheelSliceCount === 6 ? -31 : 31}px;
                top: -45px;
            }
            ${customSliceText} {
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
            const imageSrc = `https://${wheelSliceCount === 6 ? '' : 'web-'}image.useinsider.com/fptshop/defaultImageLibrary/`;
            const imageHTML = `<img class="${sliceImage}" src="${imageSrc}${wheelSliceConfig[wheelSliceCount][index].image}.png"/>`;

            Insider.dom($node).prepend(imageHTML);

            if (isTextVisible) {
                Insider.dom($node).find(sliceText).addClass(customSliceText).text(wheelSliceConfig[wheelSliceCount][index].text);
            }
        });
    };

    self.setEvent = () => {
        Insider.eventManager.once(`click.banner:button:${variationId}`, selectors.bannerWrapper, () => {
            self.showCampaign(); // Show campaign only once but allow full image creation
        });
    };

    return self.init();
})({});
/* OPT-158319 END */
