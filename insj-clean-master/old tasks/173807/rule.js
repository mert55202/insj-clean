/* OPT-172795 START */
Insider.__external.addCarouselVideo173807 = (config) => {
    'use strict';

    const self = {};

    const { builderId, imageConfig, targetProducts } = config;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isMobile = Insider.browser.isMobile();

    const classes = {
        popupContainer: `ins-video-popup-container-${ variationId }`,
        popupCloseButton: `ins-video-popup-close-${ variationId }`,
        popupWrapper: `ins-video-wrapper-${ variationId }`,
        customStyle: `ins-custom-style-${ variationId }`,
        noTransfrom: `ins-custom-no-transform-${ variationId }`,
        partnerLoadingIcon: 'loading-spinner'
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        carouselWrapper: '#carousel-wrapper-ProductInfoImageGalleryComponent',
        getIndexedThumbnail: (index) => `.product-images [data-swiper-slide-index="${ index }"] img`,
        getPopupIndexedThumbnail: (index) => `.modal-dialog [data-swiper-slide-index="${ index }"] img`,
        getAdjustedImage: (index) => `.ins-image-change-${ variationId }-index-${ index }`,
        displayImageWrapper: '.product-images__media',
        displayedImage: '.product-images__media img',
        activeDisplay: '.product-images__thumbs-wrapper--mobile .carousel-container .swiper-slide-active:visible',
        swiperArrow: '.swiper__arrow--image',
        activeSlide: '.product-images__thumbs-item--active',
        thumbail: '.swiper-slide',
        adjustedImageGeneral: `[class*=ins-image-change-${ variationId }-index-]`,
        variantList: '.variant-selector',
        partnerPopup: '.modal-dialog',
        partnerPopupCloseButton: '.modal-dialog .gallery-zoom-dialog__close',
        partnerVariantChange: '.variants-list__item, .product-color-variant-selector__grid-item:visible, .custom-select__dropdown-item',
        partnerSwiperPagination: '.swiper-pagination:visible',
        visibleImage: 'div[data-swiper-slide-index="1"].swiper-slide-active img',
        activeImage: '.ins-image-change-c769-index-1:visible'
    });

    const eventToListen = !Insider.dom(selectors.partnerSwiperPagination).exists() ? 'click' : 'touchend';

    const goalIds = {
        addToCart: 323,
        transaction: 324
    };

    self.init = () => {
        self.reset();
        self.setCSS();
        self.adjustPartnerThumbnails();
        self.prepareDisplayedImages();
        self.setCarouselEvents();
        self.setEvents();
    };

    self.reset = () => {
        const { popupContainer, adjustedImageGeneral, displayedImage, customStyle, partnerPopupCloseButton,
            popupCloseButton } = selectors;

        if (Insider.__external.variantChangeObserver172795) {
            Insider.__external.variantChangeObserver172795.disconnect();
        }

        Insider.dom(`${ popupContainer }, ${ adjustedImageGeneral }, ${ customStyle }`).remove();
        Insider.dom(displayedImage).show();

        Insider.eventManager.off(`${ eventToListen }.init:video:popup:${ variationId }`, displayedImage);
        Insider.eventManager.off(`touchstart.swipe:start:popup:${ variationId }`, displayedImage);
        Insider.eventManager.off(`orientationchange.orientation:change:${ variationId }`, window);
        Insider.eventManager.off(`${ eventToListen }.close:video:popup:${ variationId }`, popupCloseButton);
        Insider.eventManager.off(`${ eventToListen }.galerry:close:${ variationId }`, partnerPopupCloseButton);
    };

    self.setCSS = () => {
        const { popupContainer, popupCloseButton, popupWrapper, noTransfrom } = selectors;

        const style = `
        ${ popupContainer } {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 2147483647;
            display: flex;
            justify-content: center;
            align-items: center;
            background-color: rgba(0, 0, 0, 0.5);
            padding-top: 30px;
        }
        ${ popupWrapper } {
            position: relative;
            background-color: white;
            padding: 24px 20px;
        }
        ${ popupCloseButton } {
            display: flex;
            justify-content: flex-end;
            width: 100%;
            background-color: rgb(255, 255, 255);
            position: absolute;
            top: -40px;
            right: 0px; 
            border-bottom: 1px solid rgb(194, 194, 194);
            padding: 13px 20px;
            cursor: pointer;
        }
        ${ noTransfrom } {
            transform: none !important;
        }
        `;

        Insider.dom('head').append(`<style class="${ classes.customStyle }">${ style }</style>`);
    };

    self.adjustPartnerThumbnails = () => {
        const { getIndexedThumbnail, getPopupIndexedThumbnail, partnerPopup } = selectors;

        Insider.fns.keys(imageConfig).forEach((key) => {
            Insider.dom(partnerPopup).exists() ?
                self.setNewImageAttributes(getPopupIndexedThumbnail(key), imageConfig[key]) :
                self.setNewImageAttributes(getIndexedThumbnail(key), imageConfig[key]);
        });

    };

    self.prepareDisplayedImages = () => {
        const { partnerPopup } = selectors;

        if (!isMobile || window.innerWidth > window.innerHeight || Insider.dom(partnerPopup).exists()) {
            const { displayedImage, getAdjustedImage, displayImageWrapper } = selectors;
            const $displayedImage = Insider.dom(displayedImage);

            Insider.fns.keys(imageConfig).forEach((key) => {
                const imageClone = $displayedImage.clone().addClass(getAdjustedImage(key).replace('.', '')).hide();

                if (imageConfig[key].isVideo) {
                    imageClone.attr('data-video', imageConfig[key].videoUrl);
                }

                Insider.dom(displayImageWrapper).append(imageClone);
                self.setNewImageAttributes(getAdjustedImage(key), imageConfig[key]);
                self.handleDisplayedImageState();
            });
        }
    };

    self.handleDisplayedImageState = () => {
        const { displayedImage, carouselWrapper, thumbail, activeSlide, adjustedImageGeneral, getAdjustedImage,
            displayImageWrapper } = selectors;

        const index = Insider.dom(`${ carouselWrapper } ${ activeSlide }`).
            parents(thumbail).data('swiper-slide-index');

        if (imageConfig[index]?.isVideo) {
            Insider.dom(displayImageWrapper).addClass(classes.noTransfrom);
        } else {
            Insider.dom(displayImageWrapper).removeClass(classes.noTransfrom);
        }

        if (imageConfig[index]) {
            Insider.dom(displayedImage).hide();
            Insider.dom(`${ displayedImage }${ getAdjustedImage(index) }`).show();
        } else {
            Insider.dom(displayedImage).show();
            Insider.dom(adjustedImageGeneral).hide();
        }
    };

    self.setNewImageAttributes = (selector, changeConfig) => {
        const { imageUrl, videoUrl, isVideo } = changeConfig;

        Insider.dom(selector).attr({
            'data-src': imageUrl,
            'data-srcset': imageUrl,
            'src': imageUrl,
            'srcset': imageUrl,
        });

        if (isVideo) {
            Insider.dom(selector).attr('data-video', videoUrl);
        }
    };

    self.setCarouselEvents = () => {
        const { swiperArrow, carouselWrapper, thumbail, partnerPopup } = selectors;

        Insider.eventManager.once(`${ eventToListen }.swiper:image:change:${ variationId }`,
            `${ carouselWrapper } ${ thumbail }, ${ swiperArrow }, ${ partnerPopup }, ${ thumbail }`, () => {
                setTimeout(self.handleDisplayedImageState, isMobile ? 150 : 0);

                Insider.campaign.custom.storeJoinLog(variationId);
                Insider.campaign.custom.updateCampaignCookie({ joined: true }, variationId);

                self.adjustVideo(); /* OPT-173807 */
            });
    };

    /* OPT-173807 START */
    self.adjustVideo = () => {
        const { activeImage, visibleImage } = selectors;

        setTimeout(() => {
            Insider.fns.onElementLoaded(activeImage, () => {
                const videoUrl = Insider.dom(visibleImage).attr('data-video');

                if (videoUrl) {
                    self.buildHTML(videoUrl);
                }
            }).listen();
        }, 333);

    };
    /* OPT-173807 END */

    self.setEvents = () => {
        const { displayedImage, popupCloseButton, popupContainer, partnerPopupCloseButton, partnerPopup,
            partnerVariantChange, partnerSwiperPagination, partnerLoadingIcon, activeDisplay, variantList } = selectors;
        const { addToCart } = goalIds;
        let touchStartX = 0;
        let touchStartY = 0;

        if (!Insider.browser.isDesktop()) {
            Insider.eventManager.once(`touchstart.swipe:start:popup:${ variationId }`,
                `${ displayedImage }, ${ activeDisplay }`, (event) => {
                    touchStartX = event.touches[0].clientX;
                    touchStartY = event.touches[0].clientY;
                });

            Insider.eventManager.once(`orientationchange.orientation:change:${ variationId }`, window, () => {
                setTimeout(self.init, 1500);
            });

            Insider.eventManager.once(`${ eventToListen }.galerry:close:${ variationId }`, partnerPopupCloseButton,
                () => {
                    if (!Insider.dom(popupContainer).exists()) {
                        setTimeout(self.init, 250);
                    }
                });
        }

        Insider.eventManager.once(`${ eventToListen }.init:video:popup:${ variationId }`,
            `${ displayedImage }, ${ activeDisplay }`, (event) => {
                if (!Insider.dom(partnerSwiperPagination).exists() ||
                    (Math.abs(touchStartX - event.changedTouches[0].clientX) < 5 &&
                    Math.abs(touchStartY - event.changedTouches[0].clientY) < 5)) {

                    const videoUrl = Insider.dom(event.currentTarget).attr('data-video') ||
                        Insider.dom(event._originalTarget).find('img').attr('data-video');
                    const isClickOnPopup = Insider.dom(event._originalTarget).parents(partnerPopup).exists();

                    if (videoUrl) {
                        if (!isClickOnPopup) {
                            Insider.fns.onElementLoaded(partnerPopupCloseButton, () => {
                                Insider.dom(partnerPopupCloseButton).click();
                            }).listen();
                        }

                        self.buildHTML(videoUrl);
                    } else if (Insider.dom(partnerSwiperPagination).exists() && !isClickOnPopup) {
                        Insider.fns.onElementLoaded(`${ partnerPopup } img`, () => {
                            Insider.utils.opt.sendCustomGoal(builderId, goalIds.transaction, true);

                            self.init();
                        }).listen();
                    }
                }
            }, { passive: false });

        Insider.fns.onElementLoaded(popupCloseButton, () => {
            Insider.eventManager.once(`${ eventToListen }.close:video:popup:${ variationId }`, popupCloseButton,
                (event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    event.stopImmediatePropagation();

                    Insider.dom(popupContainer).remove();
                }, { passive: false });
        }).listen();

        Insider.eventManager.once(`cart:count:update.target:item:${ variationId }`, (event) => {
            if (Insider.fns.has(targetProducts, event?.detail?.product?.id)) {
                Insider.utils.opt.sendCustomGoal(builderId, addToCart, true);
            }
        });

        Insider.eventManager.once(`${ eventToListen }.variant:change:${ variationId }`, partnerVariantChange, () => {
            Insider.fns.onElementLoaded(partnerLoadingIcon, () => {
                if (Insider.__external.variantChangeObserver172795) {
                    Insider.__external.variantChangeObserver172795.disconnect();
                }

                Insider.__external.variantChangeObserver172795 = new MutationObserver(() => {
                    if (!Insider.dom(partnerLoadingIcon).exists()) {
                        self.reset();
                    }
                });

                Insider.__external.variantChangeObserver172795
                    .observe(Insider.dom(variantList).getNode(0), { childList: true, subtree: true });
            }).listen();
        });
    };

    self.buildHTML = (videoUrl) => {
        const { popupContainer, popupCloseButton, popupWrapper } = classes;

        const html = `
            <div class="${ popupContainer }">
                <div class="${ popupWrapper }">
                    <div class="${ popupCloseButton }">
                        &#x2715
                    </div>
                    <iframe width="315" height="${ Math.min((window.innerHeight - 100), 500) }"
                    src="${ videoUrl }"
                    title="YouTube video player"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen>
                    </iframe>
                </div>
            </div>
        `;

        Insider.dom('body').append(html);
    };

    self.init();
};

true;
/* OPT-172795 END */