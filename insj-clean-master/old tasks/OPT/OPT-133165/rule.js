/* OPT-133165 START */
((self) => {
    'use strict';

    const builderId = 117;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        newSlider: `ins-new-slider-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
        newSlide: `ins-new-slide-${ variationId }`,
        newSlideImg: `ins-new-slide-${ variationId } img`,
        newSlideLink: `ins-new-slide-${ variationId } a`,
        hide: `ins-element-hide-${ variationId }`,
        swiper: 'swiper',
        swiperPagination: 'swiper-pagination',
        swiperWrapper: 'swiper-wrapper',
        swiperSlide: 'swiper-slide',
        pagination: 'swiper-pagination',
        prevButton: 'swiper-button-prev',
        nextButton: 'swiper-button-next',
        carouselWrapper: 'fg-carousel-wrapper',
        carouselWrapperClasses: 'image-fit fg-carousel-wrapper swiper',
        paginationClasses: 'fc-carousel-bullets swiper-pagination',
        nextSlide: 'swiper-slide-next',
        prevSlide: 'swiper-slide-prev',
        activeSlide: 'swiper-slide-active',
        activeBullet: 'swiper-pagination-bullet-active',
        bullet: 'fc-carousel-bullet',
        nextArrow: 'carousel-control-next',
        prevArrow: 'carousel-control-prev'
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '#article1843208 .row',
        nativeSwiper: '#article1843208 .row .swiper:first'
    });

    const config = {
        imageSrc: 'https://image.useinsider.com/karcher/defaultImageLibrary/image-20230810-071936%20%281%29-1692285417.png',
        imageLink: 'https://www.kaercher.com/tr/ev-bahce.html'
    };

    self.init = () => {
        if (variationId && Insider.segmentModules['newReturningUser']('new')) {
            Insider.fns.onElementLoaded(selectors.nativeSwiper, () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.buildCss();
                    self.cloneSwapperSlider();
                    self.setEvents();
                }

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.reset = () => {
        const { nativeSwiper, newSlider, style } = selectors;

        Insider.dom(nativeSwiper).removeClass(classes.hide);
        Insider.dom(`${ newSlider }, ${ style }`).remove();
    };

    self.buildCss = () => {
        const { newSlider, swiperPagination, activeBullet, bullet, hide } = selectors;
        const style =
        `${ newSlider } ${ swiperPagination } {
            width: 100% !important;
            text-align: center !important;
            position: relative !important;
        }
        ${ newSlider } ${ bullet } {
            display: inline-block!important;
            float: none!important;
            margin-right: 10px;
            vertical-align: middle;
            cursor: pointer;
            text-indent: -999px;
            width: 12px!important;
            height: 12px!important;
            overflow: hidden;
            -webkit-border-radius: 1000px;
            border-radius: 1000px;
            background: #fff;
            text-decoration: none;
            border: 1px solid #000;
            opacity: 1 !important;
        }
        ${ newSlider } ${ bullet }:last-child {
            margin-right: 0;
        }
        ${ newSlider } ${ activeBullet } {
            border: 8px solid #000 !important;
            background: #000 !important;
            text-decoration: none !important;
        }
        ${ hide } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.cloneSwapperSlider = () => {
        const { newSlider, carouselWrapperClasses, activeSlide, prevSlide, nextSlide, paginationClasses,
            newSlide, bullet, join, hide } = classes;
        const { carouselWrapper, swiperWrapper, swiperSlide, appendLocation, newSlideImg, newSlideLink,
            nativeSwiper } = selectors;
        const { imageLink, imageSrc } = config;

        setTimeout(() => {
            const $nativeSwiper = Insider.dom(nativeSwiper);
            const newWrapper = $nativeSwiper.clone().addClass(newSlider);

            Insider.dom(appendLocation).append(newWrapper);

            newWrapper.find(carouselWrapper).attr('class', carouselWrapperClasses);
            newWrapper.find(swiperWrapper).attr('style', '').attr('id', '')
                .append(newWrapper.find('.swiper-slide:last').clone().addClass(`${ newSlide } ${ join }`));
            newWrapper.find(newSlideImg).attr('src', imageSrc);
            newWrapper.find(newSlideLink).attr('href', imageLink);
            newWrapper.find(swiperSlide).removeClass(`${ nextSlide } ${ prevSlide } ${ activeSlide }`)
                .attr('aria-label', '');
            newWrapper.find('ul').attr('class', paginationClasses);
            newWrapper.find('li').remove();

            self.setSwiperObject();

            newWrapper.find('ul > span').addClass(bullet);

            Insider.dom(`${ nativeSwiper } img`).accessNodes((element, index) => {
                const $banner = Insider.dom(element);

                newWrapper.find(`img:eq(${ index })`).attr('src', $banner.attr('data-kjs-src') || $banner.attr('src'));
            });

            $nativeSwiper.addClass(hide);
        }, 1000);
    };

    self.setSwiperObject = () => {
        const { newSlider, swiperPagination, nextArrow, prevArrow } = selectors;

        new Swiper(newSlider, {
            pagination: {
                el: swiperPagination,
                clickable: true,
            },
            navigation: {
                nextEl: nextArrow,
                prevEl: prevArrow,
                type: 'bullets'
            },
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: true,
                waitForTransition: true
            },
            preloadImages: false,
        });
    };

    self.setEvents = () => {
        Insider.eventManager.once(`click.slide:item-${ variationId }`, selectors.newSlide, () => {
            if (!(Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {}).joined) {
                Insider.campaign.custom.storeJoinLog(variationId);

                Insider.campaign.updateCampaignCookie({
                    joined: true
                }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
            }
        });
    };

    self.init();
})({});

false;
/* OPT-133165 END */