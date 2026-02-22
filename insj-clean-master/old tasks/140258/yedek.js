/* OPT-146382 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 26 : 25;

    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = {
        closeButtonText: 'X',
        secondPageImageUrl: isDesktop ? 'https://image.useinsider.com/apolloenglishvn/defaultImageLibrary/page2-1703238005.png' :
            'https://image.useinsider.com/apolloenglishvn/defaultImageLibrary/df5598a6-be96-41b6-ad66-dd8844f17a95%20%281%29-1703494864.png'
    };

    const classes = {
        style: `ins-style-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        secondPageImage: `ins-second-page-image-${ variationId }`,
        previewWrapper: `ins-preview-wrapper-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        overlay: `#ins-frameless-overlay[data-camp-id="${ variationId }"]`,
        sliderContainer: `.${ classes.previewWrapper } .ins-slider-container`,
        contentContainer: `.${ classes.previewWrapper } .ins-notification-content`,
        inputs: '#ins-dynamic-input-17035731824280, #ins-dynamic-input-15452221711090, #ins-dynamic-input-17035731824281, #ins-dynamic-input-1703574159950'
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.listenMutations();
                self.setEvents();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, secondPageImage } = selectors;

        Insider.dom(`${ style }, ${ secondPageImage }`).remove();
    };

    self.listenMutations = () => {
        const { sliderContainer, contentContainer } = selectors;

        Insider.fns.onElementLoaded(sliderContainer, (element) => {
            Insider.__external.MutationObserver146382 && Insider.__external.MutationObserver146382.disconnect();

            Insider.__external.MutationObserver146382 = new MutationObserver((mutationsList, observer) => {
                mutationsList.forEach((mutation) => {
                    if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
                        const { style } = mutation.target;
                        const originalTransform = style.transform;
                        const oldValue = mutation.oldValue.match(/translate3d\(.*?\)/)?.[0] ?? '';

                        if (originalTransform && originalTransform !== oldValue) {
                            Insider.dom(contentContainer).remove();

                            self.buildCSS();
                            self.buildHTML();
                        }
                    }
                });
            });

            Insider.__external.MutationObserver146382.observe(Insider.dom(element).nodes[0],
                {
                    attributes: true,
                    attributeOldValue: true,
                    attributeFilter: ['style']
                });
        }).listen();
    };

    self.buildCSS = () => {
        const { closeButton, secondPageImage } = selectors;

        const customStyle =
        `${ closeButton } {
            position: absolute;
            top: 25%;
            right: 12%;
            font-size: 42px;
            font-weight: bold;
            color: transparent;
            cursor: pointer;
        }
        ${ secondPageImage } {
            position: relative;
            width: 100%;
            height: 100%;
        }
        @media (min-width: 320px) and (max-width: 1024px) {
            ${ closeButton } {
                top: 7%;
                right: 10%;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { closeButton, secondPageImage } = classes;
        const { closeButtonText, secondPageImageUrl } = config;

        const outerHtml =
        `<div class="${ secondPageImage }">
            <img src="${ secondPageImageUrl }">
            <div class="${ closeButton }">
                ${ closeButtonText }
            </div>
        </div>`;

        Insider.dom(selectors.previewWrapper).append(outerHtml);
    };

    self.setEvents = () => {
        const { closeButton, previewWrapper, overlay } = selectors;

        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.close:button:${ variationId }`, closeButton,
            () => {
                Insider.dom(`${ overlay }, ${ previewWrapper }`).remove();

                Insider.campaign.info.storeCloseLog(variationId);
            });
    };

    return self.init();
})({});
/* OPT-146382 END */