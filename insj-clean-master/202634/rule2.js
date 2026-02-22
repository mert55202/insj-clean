/* OPT-202634 START */
((self) => {
    'use strict';

    const builderId = 483;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isFirstVariation = Insider.campaign.getFirstVariationByBuilderId(builderId)?.vi === variationId;
    const isThirdVariation = Insider.campaign.getVariationsByBuilderId(builderId)[3]?.vi === variationId;

    const config = {
        arrowImage: 'https://web-image.useinsider.com/savers/defaultImageLibrary/Vector-1756725495.png',
        transitionSpeed: 300
    };

    const classes = {
        hide: `ins-hide-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
        arrow: `ins-custom-arrow-${ variationId }`,
        slideActive: `ins-slide-active-${ variationId }`,
        sliderSlide: `ins-slider-slide-${ variationId }`,
        customSlider: `ins-custom-slider-${ variationId }`,
        arrowPrev: `ins-custom-arrow-prev-${ variationId }`,
        arrowNext: `ins-custom-arrow-next-${ variationId }`,
        sliderWrapper: `ins-slider-wrapper-${ variationId }`,
        thumbnailItem: `ins-thumbnail-item-${ variationId }`,
        arrowImage: `ins-custom-arrow-image-${ variationId }`,
        sliderContainer: `ins-slider-container-${ variationId }`,
        thumbnailActive: `ins-thumbnail-active-${ variationId }`,
        thumbnailWrapper: `ins-thumbnail-wrapper-${ variationId }`,
        thumbnailNavArrow: `ins-thumbnail-nav-arrow-${ variationId }`,
        arrowContainer: `ins-custom-arrow-container-${ variationId }`,
        thumbnailContainer: `ins-thumbnail-container-${ variationId }`,
        thumbnailNavArrowNext: `ins-thumbnail-nav-arrow-next-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        productImages: '.product-images-grid__carousel .swiper-slide:not(.swiper-slide-duplicate) img',
        originalCarousel: '.product-images-grid__images-wrapper',
        swiperWrapper: '.swiper-wrapper'
    });

    let isAnimating = false;
    let $productImages = Insider.dom(selectors.productImages);
    let imageNodes = $productImages.nodes ?? [...$productImages];
    let slideCount = imageNodes.length ?? 0;

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId)?.hus
            ? Insider.storage.get('ucd-segment-data')[builderId] : variationId) {
            self.showCampaign();

            return true;
        }
    };

    self.showCampaign = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();

            Insider.fns.onElementLoaded(selectors.swiperWrapper, () => {
                self.buildCSS();
                self.hideOriginalCarousel();
                self.createCustomSlider();
                self.setArrow();
                self.setEvents();
                self.setActiveSlide(0);
                self.goToSlide(0);
            }).listen();
        }
    };

    self.reset = () => {
        const { style, arrowContainer, customSlider, hide, productImages: productImagesSelector } = selectors;

        Insider.dom(`${ style }, ${ arrowContainer }, ${ customSlider }`).remove();
        Insider.dom(hide).removeClass(classes.hide);

        $productImages = Insider.dom(productImagesSelector);
        imageNodes = $productImages.nodes ?? [...$productImages];
        slideCount = imageNodes.length ?? 0;

        isAnimating = false;
    };

    self.buildCSS = () => {
        const { customSlider, sliderContainer, sliderWrapper, sliderSlide, thumbnailContainer, thumbnailItem,
            thumbnailActive, arrowContainer, arrow, arrowPrev, arrowNext, arrowImage, thumbnailWrapper,
            thumbnailNavArrow, hide, slideActive } = selectors;
        const customStyle =
        `${ customSlider } {
            position: relative;
            width: 100%;
            margin: 0 auto;
            overflow: hidden;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        ${ hide } {
            display: none !important;
        }
        ${ sliderContainer } {
            position: relative;
            width: 100%;
            height: 350px;
        }
        ${ sliderWrapper } {
            display: flex;
            transition: transform ${ config.transitionSpeed }ms ease-in-out;
            height: 100%;
            gap: 0;
            justify-content: flex-start;
            width: 100%;
        }
        ${ sliderSlide } {
            min-width: ${ isFirstVariation ? '96%' : '100%' };
            height: 100%;
            position: relative;
            flex-shrink: 0;
            opacity: 0.7;
            transition: opacity 0.3s ease;
        }
        ${ sliderSlide }:last-child {
            min-width: 100%;
        }
        ${ isFirstVariation ? `
        ${ sliderSlide }:last-child {
            max-width: 90% !important;
        }` : '' }
        ${ slideActive } {
            opacity: 1 !important;
        }
        ${ sliderSlide } img {
            width: 100%;
            height: 100%;
            object-fit: fill;
        }
        ${ arrowContainer } {
            display: flex;
            align-items: center;
            justify-content: space-between;
            position: absolute;
            top: 50%;
            left: 0;
            right: 0;
            z-index: 10;
            width: 95%;
            margin: 0px 11px;
            pointer-events: none;
            transform: translateY(-50%);
        }
        ${ arrow } {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            background: rgba(255, 255, 255, 0.9);
            border: none;
            border-radius: 0;
            cursor: pointer;
            pointer-events: auto;
            transition: all 0.3s ease;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            position: relative;
            transform: none;
        }
        ${ arrow }:hover {
            background: #fff;
            transform: scale(1.1);
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        }
        ${ arrowPrev }, ${ arrowNext } {
            transform: none;
        }
        ${ arrowPrev } img {
            transform: rotate(180deg);
        }
        ${ arrowNext } img {
            transform: rotate(0deg);
        }
        ${ arrowImage } {
            width: 12px;
            height: 20px;
            transition: none;
        }
        ${ customSlider }:hover ${ arrow } {
            opacity: 1;
        }
        ${ arrow } {
            opacity: 0.7;
        }
        ${ thumbnailContainer } {
            display: flex;
            justify-content: center;
            gap: 5px;
            padding: 0 20px;
            position: relative;
            align-items: center;
            width: 100%;
            max-width: 280px;
            margin: 0 auto;
            margin-top: -35px
        }
        ${ thumbnailWrapper } {
            display: flex;
            gap: 5px;
            overflow: hidden;
            width: 240px;
            scrollbar-width: none;
            -ms-overflow-style: none;
            justify-content: center;
        }
        ${ thumbnailWrapper }::-webkit-scrollbar {
            display: none;
        }
        ${ thumbnailContainer }::-webkit-scrollbar {
            display: none;
        }
        ${ thumbnailItem } {
            width: 32px;
            height: 32px;
            border: 2px solid #ddd;
            border-radius: 0;
            overflow: hidden;
            cursor: pointer;
            transition: all 0.3s ease;
            flex-shrink: 0;
        }
        ${ thumbnailItem }:hover {
            border-color: #007bff;
            transform: scale(1.05);
        }
        ${ thumbnailActive } {
            border-color: #007bff;
            box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.3);
        }
        ${ thumbnailItem } img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        ${ thumbnailNavArrow } {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 30px;
            height: 30px;
            background: rgba(255, 255, 255, 0.9);
            border: 1px solid #ddd;
            border-radius: 0;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            position: relative;
            top: auto;
            transform: none;
            z-index: 5;
            margin-left: 10px;
            flex-shrink: 0;
        }
        ${ thumbnailNavArrow }:hover {
            background: #fff;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }
        ${ isThirdVariation ? `
        ${ thumbnailNavArrow }:hover {
            transform: rotate(90deg) scale(1.1);
        }` : `
        ${ thumbnailNavArrow }:hover {
            transform: scale(1.1);
        }` }
        ${ thumbnailNavArrow } img {
            width: 8px;
            height: 14px;
        }
        ${ isThirdVariation ? `
            ${ thumbnailContainer } {
                position: absolute;
                left: 20px;
                top: 50%;
                transform: translateY(-50%);
                flex-direction: column;
                max-width: 40px;
                margin: 0;
                padding: 0;
                z-index: 15;
            }
            ${ thumbnailWrapper } {
                flex-direction: column;
                width: 40px;
                height: 240px;
                overflow-y: auto;
                overflow-x: hidden;
                gap: 8px;
            }
            ${ thumbnailItem } {
                width: 40px;
                height: 40px;
                border-radius: 4px;
            }
            ${ thumbnailNavArrow } {
                width: 30px;
                height: 40px;
                margin: 5px 0 0 0;
                transform: rotate(90deg);
            }
            ${ thumbnailNavArrow } img {
                transform: rotate(0deg);
            }
            ${ arrowPrev } {
                visibility: hidden !important;
            }` : '' }
            ${ slideCount <= 1 ? `
                ${ sliderSlide }:last-child {
                    max-width: 90% !important;
                }
                ${ sliderSlide } img {
                    max-width: 90%;
                    margin: 0 auto;
                    display: block;
                }
                ${ thumbnailContainer } {
                    display: none !important;
                }
         }` : '' }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.hideOriginalCarousel = () => {
        const { originalCarousel, swiperWrapper } = selectors;

        Insider.dom(`${ originalCarousel }, ${ swiperWrapper }`).addClass(classes.hide);
    };

    self.createCustomSlider = () => {
        const { goal, customSlider, sliderContainer, sliderWrapper, thumbnailContainer, thumbnailWrapper } = classes;

        const sliderHTML =
        `<div class="${ customSlider } ${ goal }">
                <div class="${ sliderContainer }">
                    <div class="${ sliderWrapper }">${ self.generateSlidesHTML(imageNodes) }</div>
                </div>
                ${ !isFirstVariation ? `
                <div class="${ thumbnailContainer }">
                    <div class="${ thumbnailWrapper }">${ self.generateThumbnailsHTML(imageNodes) }</div>
                    ${ imageNodes.length > 5 ? self.generateThumbnailNavButton() : '' }
                </div>
                ` : '' }
            </div>`;

        Insider.dom(selectors.originalCarousel).after(sliderHTML);
    };

    self.generateSlidesHTML = (images) => {
        const { sliderSlide, thumbnailActive } = classes;

        return images.map((image, index) => {
            const src = image.src ?? image.getAttribute('src');
            const activeClass = index === 0 ? ` ${ thumbnailActive }` : '';

            return `<div class="${ sliderSlide }${ activeClass }" data-index="${ index }">
                        <img src="${ src }" alt="Slide ${ index + 1 }">
                    </div>`;
        }).join('');
    };

    self.generateThumbnailsHTML = (images) => {
        const { thumbnailItem, thumbnailActive } = classes;

        return images.map((image, index) => {
            return `<div class="${thumbnailItem}${index === 0 ? ` ${thumbnailActive}` : ''}" data-index="${index}">
                        <img src="${image.src ?? image.getAttribute('src')}">
                    </div>`;
        }).join('');
    };

    self.generateThumbnailNavButton = () => {
        const { thumbnailNavArrow, thumbnailNavArrowNext } = classes;

        return `<button class="${ thumbnailNavArrow } ${ thumbnailNavArrowNext }">
            <img src="${ config.arrowImage }">
        </button>`;
    };

    self.setArrow = () => {
        if (slideCount > 1) {
            const { arrowContainer, arrow, arrowPrev, arrowNext, arrowImage: arrowImageClass } = classes;
            const { arrowImage } = config;

            const builtArrow = `
                <div class="${ arrowContainer }">
                    <button class="${ arrow } ${ arrowPrev }">
                        <img src="${ arrowImage }" class="${ arrowImageClass }">
                    </button>
                    <button class="${ arrow } ${ arrowNext }">
                        <img src="${ arrowImage }" class="${ arrowImageClass }">
                    </button>
                </div>
            `;

            Insider.dom(selectors.customSlider).append(builtArrow);
        }
    };

    self.setEvents = () => {
        const { arrowPrev, arrowNext, thumbnailNavArrowNext } = classes;
        const { arrow, customSlider, thumbnailItem, thumbnailNavArrow, productImages } = selectors;

        Insider.eventManager.once(`click.arrow:${ variationId }`, arrow, ({ currentTarget }) => {
            if (!isAnimating) {
                const { classList } = currentTarget;
                const currentActiveIndex = self.getActiveSlideIndex();

                if (classList.contains(arrowPrev)) {
                    self.goToSlide(currentActiveIndex - 1);
                } else if (classList.contains(arrowNext)) {
                    self.goToSlide(currentActiveIndex + 1);
                }
            }
        });

        let startX = 0;
        let endX = 0;

        Insider.eventManager.once(`touchstart.slider:${ variationId }`, customSlider, ($element) => {
            startX = $element.touches[0].clientX;
        });

        Insider.eventManager.once(`visibilitychange.ins:refresh:${ variationId }`, document, () => {
            self.showCampaign();
        });

        Insider.eventManager.once(`touchend.slider:${ variationId }`, customSlider, ($element) => {
            endX = $element.changedTouches[0].clientX;
            const difference = startX - endX;

            if (Math.abs(difference) > 50 && slideCount > 1) {
                const $currentProductImages = Insider.dom(productImages);
                const $currentImageNodes = $currentProductImages.nodes ?? [...$currentProductImages];
                const currentSlideCount = $currentImageNodes.length ?? 0;

                if (currentSlideCount !== slideCount) {
                    slideCount = currentSlideCount;
                }

                const currentActiveIndex = self.getActiveSlideIndex();

                if (difference > 0) {
                    self.goToSlide(currentActiveIndex + 1);
                } else {
                    self.goToSlide(currentActiveIndex - 1);
                }
            }
        });

        let isDragging = false;
        let startPos = 0;

        Insider.eventManager.once(`mousedown.slider:${ variationId }`, customSlider, ($element) => {
            isDragging = true;
            startPos = $element.clientX;
        });

        Insider.eventManager.once(`mousemove.slider:${ variationId }`, customSlider, ($element) => {
            if (isDragging) {
                const difference = startPos - $element.clientX;

                if (Math.abs(difference) > 50 && slideCount > 1) {
                    const $currentProductImages = Insider.dom(selectors.productImages);
                    const $currentImageNodes = $currentProductImages.nodes ?? [...$currentProductImages];
                    const currentSlideCount = $currentImageNodes.length ?? 0;

                    if (currentSlideCount !== slideCount) {
                        slideCount = currentSlideCount;
                    }

                    const currentActiveIndex = self.getActiveSlideIndex();

                    if (difference > 0) {
                        self.goToSlide(currentActiveIndex + 1);
                    } else {
                        self.goToSlide(currentActiveIndex - 1);
                    }

                    isDragging = false;
                }
            }
        });

        Insider.eventManager.once(`mouseup.slider:${ variationId }`, customSlider, () => isDragging = false);

        if (!isFirstVariation) {
            Insider.eventManager.once(`click.thumbnail:${ variationId }`, thumbnailItem, ({ currentTarget }) => {
                if (!isAnimating) {
                    const targetIndex = parseInt(currentTarget.getAttribute('data-index'), 10);

                    self.goToSlide(targetIndex);
                }
            });

            Insider.eventManager.once(`click.thumbnailNav:${ variationId }`, `${ thumbnailNavArrow }`,
                ({ currentTarget }) => {
                    if (!isAnimating) {
                        if (currentTarget.classList.contains(thumbnailNavArrowNext)) {
                            self.navigateThumbnails('next');
                        }
                    }
                });
        }
    };

    self.getActiveSlideIndex = () => {
        const $activeSlide = Insider.dom(`${ selectors.sliderSlide }.${ classes.slideActive }`);

        if ($activeSlide.exists()) {
            return parseInt($activeSlide.attr('data-index'), 10);
        }

        return 0;
    };

    self.setActiveSlide = (index) => {
        const { sliderSlide, thumbnailItem } = selectors;
        const { slideActive, thumbnailActive } = classes;

        Insider.dom(sliderSlide).removeClass(slideActive);
        Insider.dom(`${sliderSlide}[data-index="${index}"]`).addClass(slideActive);

        if (!isFirstVariation) {
            const $thumbnailItems = Insider.dom(thumbnailItem);
            const $activeThumbnail = Insider.dom(`${thumbnailItem}[data-index="${index}"]`);

            if ($thumbnailItems.length && $activeThumbnail.length) {
                $thumbnailItems.removeClass(thumbnailActive);
                $activeThumbnail.addClass(thumbnailActive);
                self.scrollToActiveThumbnail(index);
            }
        }
    };

    self.goToSlide = (targetIndex) => {
        const $currentProductImages = Insider.dom(selectors.productImages);
        const $currentImageNodes = $currentProductImages.nodes ?? [...$currentProductImages];
        const currentSlideCount = $currentImageNodes.length ?? 0;
        const { sliderWrapper } = selectors;

        if (!isAnimating) {
            if (currentSlideCount !== slideCount) {
                slideCount = currentSlideCount;
                isAnimating = false;

                const wrapper = document.querySelector(sliderWrapper);

                if (wrapper) {
                    wrapper.style.transform = 'translateX(0%)';
                }
            }

            let actualIndex = targetIndex;

            if (targetIndex < 0) {
                actualIndex = slideCount - 1;
            } else if (targetIndex >= slideCount) {
                actualIndex = 0;
            }

            const currentActiveIndex = self.getActiveSlideIndex();

            if (actualIndex === currentActiveIndex) {
                return;
            }

            isAnimating = true;
            const translateX = isFirstVariation ? -(actualIndex * 96) : -(actualIndex * 100);
            const wrapper = document.querySelector(sliderWrapper);

            if (wrapper) {
                wrapper.style.transform = `translateX(${ translateX }%)`;

                self.setActiveSlide(actualIndex);

                setTimeout(() => {
                    isAnimating = false;
                }, config.transitionSpeed);
            } else {
                isAnimating = false;
            }
        }
    };

    self.navigateThumbnails = (direction) => {
        const thumbnailWrapper = document.querySelector(selectors.thumbnailWrapper);

        if (thumbnailWrapper) {
            const { scrollTop, scrollHeight, clientHeight, scrollLeft, scrollWidth, clientWidth } = thumbnailWrapper;

            if (isThirdVariation) {
                const scrollAmount = 48;
                const currentScroll = scrollTop ?? 0;

                if (direction === 'next') {
                    if (currentScroll >= scrollHeight - clientHeight) {
                        thumbnailWrapper.scrollTo({ top: 0, behavior: 'smooth' });
                    } else {
                        thumbnailWrapper.scrollTo({ top: currentScroll + scrollAmount, behavior: 'smooth' });
                    }
                }
            } else {
                const scrollAmount = 37;
                const currentScroll = scrollLeft ?? 0;

                if (direction === 'next') {
                    if (currentScroll >= scrollWidth - clientWidth) {
                        thumbnailWrapper.scrollTo({ left: 0, behavior: 'smooth' });
                    } else {
                        thumbnailWrapper.scrollTo({ left: currentScroll + scrollAmount, behavior: 'smooth' });
                    }
                }
            }
        }
    };

    self.scrollToActiveThumbnail = (index) => {
        const thumbnailWrapper = document.querySelector(selectors.thumbnailWrapper);

        if (thumbnailWrapper) {
            const { offsetHeight, offsetWidth } = thumbnailWrapper;
            const activeThumbnail = thumbnailWrapper.querySelector(`[data-index="${ index }"]`);
            const { offsetHeight: activeThumbnailHeight, offsetWidth: activeThumbnailWidth } = activeThumbnail;

            if (activeThumbnail) {
                if (isThirdVariation) {
                    const thumbnailTop = thumbnailElement.offsetTop;
                    const wrapperHeight = wrapperElement.clientHeight;
                    const thumbnailHeight = thumbnailElement.offsetHeight;
                    
                    wrapperElement.scrollTo({
                        top: thumbnailTop - (wrapperHeight / 2) + (thumbnailHeight / 2),
                        behavior: 'smooth'
                    });
                } else {
                    const thumbnailLeft = thumbnailElement.offsetLeft;
                    const wrapperWidth = wrapperElement.clientWidth;
                    const thumbnailWidth = thumbnailElement.offsetWidth;
                    
                    wrapperElement.scrollTo({
                        left: thumbnailLeft - (wrapperWidth / 2) + (thumbnailWidth / 2),
                        behavior: 'smooth'
                    });
                }
            }
        }
    };

    return self.init();
})({});
/* OPT-202634 END */