/* OPT-153406 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 246 : 247;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-custom-hide-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        mainContainer: `ins-custom-main-container-${ variationId }`,
        mainWrapper: `ins-custom-main-wrapper-${ variationId }`,
        customImage: `ins-custom-product-image-${ variationId }`,
        productContainer: `ins-custom-product-container-${ variationId }`,
        videoContainer: `ins-custom-text-container-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        container: '.product-images__main__carousel .product-images__main__item:eq(1)',
        button: '.product-attribute__buttons:first button',
        /* OPT-156802 START */
        productImageVisible: '.product-images__main__item.visible',
        closeButton: '.product-images__main-button--close',
        videoVisible: '.product-images__main__item:eq(1).visible',
        productThumb: '.product-images__thumbs__item',
        productImages: '.product-images',
        mobilFirstProductImage: '.product-images__main__item:first picture img',
        goalClick: '.product-images__main__carousel.product-images__main__carousel--spacing-large',
        colorSwitch: '.product-attribute__button--color-swatch:eq(2)'
        /* OPT-156802 END */
    });

    const videoConfig = {
        videoSrc: 'https://player.vimeo.com/video/930624938?autoplay=1&loop=1&title=0&byline=0&portrait=0&autopause=0&muted=1',
        videoScript: 'https://player.vimeo.com/api/player.js'
    };

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                setTimeout(() => {
                    self.showCampaign();
                }, 500);
                self.setEvents();
            }

            return true;
        }
    };

    self.showCampaign = () => {
        self.reset();
        self.buildCSS();
        self.buildHTML();
    };

    self.reset = () => {
        const { style, mainContainer, videoContainer, hide } = selectors;

        Insider.dom(`${ style }, ${ mainContainer }, ${ videoContainer }`).remove();
        Insider.dom(hide).removeClass(classes.hide); /* OPT-156802 */
    };

    self.buildCSS = () => {
        const { mainWrapper, mainContainer, productContainer, hide, customImage } = selectors;

        const customStyle =
        `${ mainWrapper } {
            position: ${ isDesktop ? 'absolute' : 'relative' };
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }
        ${ mainContainer } {
            position: relative;
            visibility: inherit;
            opacity: 1 !important;
            left: inherit !important;
        }
        ${ productContainer } {
            width: 100%;
            height: 100%;
        }
        iframe #player .controls-wrapper {
            display: none;
          }
        ${ hide } {
            display: none !important;
        }
        @media (max-width: 767px) {
            ${ mainContainer } {
                width: 100%;
                height: 100%;
                z-index: -1;
                position: absolute !important;
            }
            ${ customImage } {
                z-index: -1;
                height: 100%;
                width: 100%;
            }
            ${ productContainer } {
                z-index: -1;
            };
        }`;
        /* OPT-156802 END */

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { mainContainer, mainWrapper, productContainer, videoContainer, hide, goal } = classes;
        const { container } = selectors;
        const { videoScript, videoSrc } = videoConfig;
        const $videoWrapper = Insider.dom(container);

        const outerHtml =
        `<div class="${ mainContainer } ${ goal }">
            <div class="${ mainWrapper }">
                <iframe class="${ productContainer }" src=${ videoSrc } frameborder="0" allow="autoplay;
                fullscreen; picture-in-picture; clipboard-write" allowfullscreen></iframe>
            </div>
            <script class="${ videoContainer }" src="${ videoScript }"></script>
        </div>`;

        isDesktop ? $videoWrapper.before(outerHtml) : $videoWrapper.before(outerHtml);
        $videoWrapper.addClass(hide);
    };

    self.setEvents = () => {
        /* OPT-156802 START */
        const { productThumb, mainContainer, productImages, closeButton, videoVisible, productImageVisible,
            goalClick, colorSwitch } = selectors;
        const { hide } = classes;

        Insider.eventManager.once(`click.open:galery:${ variationId }`, productThumb, () => {
            self.reset();

            if (Insider.dom(videoVisible).exist()) {
                Insider.dom(mainContainer).removeClass(hide);
            } else {
                Insider.dom(mainContainer).addClass(hide);
            }
        });

        Insider.eventManager.once(`click.close:galery:${ variationId }`,
            `${ productImageVisible }, ${ closeButton }`, () => {
                if (Insider.dom(selectors.colorSwitch).hasClass('selected')) {
                    self.showCampaign();
                }

                if (Insider.dom(productImages).hasClass('fullscreen')) {
                    self.reset();
                }
            });

        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.switch:color:${ variationId }`, colorSwitch,
            () => {
                setTimeout(() => {
                    self.showCampaign();
                }, 500);
            });

        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.send:goal:${ variationId }`, goalClick, () => {
            Insider.campaign.custom.storeJoinLog(variationId);

            Insider.campaign.custom.updateCampaignCookie({
                joined: true
            }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
        });
        /* OPT-156802 END */
    };

    return self.init();
})({});
/* OPT-153406 END */