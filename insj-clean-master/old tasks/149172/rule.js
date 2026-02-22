/* OPT-149172 START */
((self) => {
    'use strict';

    const builderId = 891;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const classes = {
        style: `ins-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        hide: `ins-hide-${ variationId }`,
        leftArrow: `ins-left-arrow-${ variationId }`,
        rightArrow: `ins-right-arrow-${ variationId }`,
        activeCarouselClass: `ins-active-${ variationId }`
    };

    const config = {
        leftArrowImage: 'https://image.useinsider.com/freedomau/defaultImageLibrary/chevron-left-1706264482.png',
        rightArrowImage: 'https://image.useinsider.com/freedomau/defaultImageLibrary/chevron-right-1706264486.png',

    };

    const selectors = Insider.fns.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        productImage: '.cx-product-image.is-initialized',
        bullets: '.carousel-indicators.ng-star-inserted',
        carouselInner: '.carousel-inner',
        firstCarouselItem: '.carousel-item:first',
        carouselItem: '.carousel-item',
        product: '.plp-item',
        activeCarousels: '.carousel-inner .carousel-item.active ',
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setCarousel();
                self.setEvents();
                self.buildCSS();
            }

            return true;
        }

        return false;
    };

    self.reset = () => {
        const { style, wrapper, partnerCarouselImage, partnerCarouselSection, rightArrow, leftArrow } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ rightArrow }, ${ leftArrow }`).remove();
        Insider.dom(`${ partnerCarouselImage }, ${ partnerCarouselSection }`).removeClass(classes.expandHeight);
    };

    self.setCarousel = () => {
        const { rightArrow: rightArrowClass, leftArrow: leftArrowClass, goal, activeCarouselClass, hide } = classes;
        const { carouselInner, firstCarouselItem, bullets, product } = selectors;
        const { leftArrowImage, rightArrowImage } = config;

        const rightArrow = `<div class="${ rightArrowClass } ${ goal } ${ hide }"><img src="${ rightArrowImage }"></div>`;
        const leftArrow = `<div class="${ leftArrowClass } ${ goal } ${ hide }"><img src="${ leftArrowImage }""></div>`;

        document.querySelectorAll('.carousel.slide').forEach((element) => {
            element.removeAllListeners('mouseenter');
        });

        Insider.dom(product).accessNodes((element) => {
            Insider.dom(element).find(carouselInner).append(`${ leftArrow } ${ rightArrow }`);
            Insider.dom(element).find(firstCarouselItem).addClass(activeCarouselClass);
            Insider.dom(element).find(firstCarouselItem).removeClass('active');
        });

        Insider.dom(bullets).addClass(hide);
    };

    self.setEvents = () => {
        const { rightArrow, leftArrow, product, carouselItem, carouselInner } = selectors;
        const { rightArrow: rightArrowClass, activeCarouselClass } = classes;

        Insider.eventManager.once(`click.product:image:${ variationId }`,
            `${ rightArrow }, ${ leftArrow }`, (event) => {
                if (Insider.dom(event.currentTarget).hasClass(rightArrowClass)) {
                    const $carouselItems = Insider.dom(event.currentTarget).closest(product).find(carouselItem);

                    const maxCarouselCount = $carouselItems.length;
                    let activeControl = true;

                    $carouselItems.accessNodes((element) => {
                        if (Insider.dom(element).hasClass(activeCarouselClass) && activeControl) {
                            const activeIndex = Insider.dom(element).index();

                            if (activeIndex + 1 > maxCarouselCount - 1) {
                                $carouselItems.eq(0).addClass(activeCarouselClass);
                            } else {
                                $carouselItems.eq(activeIndex + 1).addClass(activeCarouselClass);
                            }

                            Insider.dom(element).removeClass(activeCarouselClass);
                            Insider.dom(element).removeClass('active');

                            activeControl = false;
                        }
                    });
                } else {
                    const $carouselItems = Insider.dom(event.currentTarget).closest(product)
                        .find(carouselItem);

                    const maxCarouselCount = $carouselItems.length;
                    let activeControl = true;

                    $carouselItems.accessNodes((element) => {
                        if (Insider.dom(element).hasClass(activeCarouselClass) && activeControl) {
                            const activeIndex = Insider.dom(element).index();

                            if (activeIndex - 1 < 0) {
                                $carouselItems.eq(maxCarouselCount - 1).addClass(activeCarouselClass);
                            } else {
                                $carouselItems.eq(activeIndex - 1).addClass(activeCarouselClass);
                            }

                            Insider.dom(element).removeClass(activeCarouselClass);
                            Insider.dom(element).removeClass('active');

                            activeControl = false;
                        }
                    });
                }
            });

        Insider.eventManager.once(`mouseover.hover:product:${ variationId }`, carouselInner, (event) => {
            Insider.dom(event.currentTarget).find(`${ leftArrow }, ${ rightArrow }`)
                .removeClass(classes.hide);
        });

        Insider.eventManager.once(`mouseout.leave:product:${ variationId }`, carouselInner, (event) => {
            Insider.dom(event.currentTarget).find(`${ leftArrow }, ${ rightArrow }`)
                .addClass(classes.hide);

        });
    };

    self.buildCSS = () => {
        const { style } = classes;
        const { hide, activeCarouselClass, leftArrow, rightArrow, activeCarousels } = selectors;

        const customStyle =
            `${ hide } {
                display: none !important;
            }
            ${ activeCarousels } {
                opacity: 0;
                visibility: hidden !important;
                z-index: 1;
            }
            ${ activeCarouselClass } {
                opacity: 1 !important;
                visibility: visible !important;
                z-index: 5 !important;
            }
            ${ leftArrow }, ${ rightArrow } {
                z-index: 999999;
                background-color: white;
                opacity: 0.8;
                position: absolute;
                top: 40%;
                height: 32px;
                width: 31px;
                cursor: pointer;
            }
            ${ rightArrow } {
                right: 0 !important;
            }`;

        Insider.dom('<style>').addClass(style).html(customStyle).appendTo('head');
    };

    return self.init();
})({});
/* OPT-149172 END */