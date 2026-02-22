/* OPT-131940 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 3306 : 3305;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const currentProduct = Insider.systemRules.call('getCurrentProduct');

    const classes = {
        style: `ins-style-${ variationId }`,
        videoWrapper: `ins-video-wrapper-${ variationId }`,
        video: `ins-video-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        playButton: `ins-play-button-${ variationId }`,
        sidePlayButton: `ins-side-play-button-${ variationId }`,
        sideVideoWrapper: `ins-side-video-wrapper-${ variationId }`,
        sideVideo: `ins-side-video-${ variationId }`,
        hide: `ins-hide-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        /* OPT-136224 START */
        sideSwiperWrapper: '#thumbs .swiper-container',
        mainSwiperWrapper: '#content .swiper-container',
        mobileSwiperWrapper: '#sm-app .swiper-container',
        nextButton: '#content .next-button-activator',
        thumbVideo: '.sm-product-gallery-thumb.hasActive.thumb.video'
        /* OPT-136224 END */
    });

    self.init = (videoId) => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.addStyle();
                self.buildHTML(videoId);
                self.setEvents();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { videoWrapper, hide } = selectors;

        Insider.dom(videoWrapper).remove();
        Insider.dom(hide).removeClass(classes.hide);
    };

    self.addStyle = () => {
        const { video, playButton, hide, sidePlayButton, videoWrapper, sideVideoWrapper, sideVideo } = selectors;

        const style =
        `${ hide } {
            display: none !important;
        }
        /* OPT-136224 START */
        ${ videoWrapper }:hover {
            cursor: pointer !important;
        }
        ${ sidePlayButton } {
            -webkit-appearance: auto !important;
            visibility: visible !important;
            width: 100% !important;
            display: flex;
            justify-content: center;
            opacity: 0.5;
        }
        ${ sideVideo } {
            opacity: 0.5;
        }
        ${ sideVideoWrapper }.active ${ sideVideo } {
            opacity: 1 !important;
        }
        ${ sideVideoWrapper }:hover ${ sidePlayButton } {
            opacity: 1;
        }
        ${ sideVideoWrapper }.active {
            opacity: 1 !important;
        }
        ${ sideVideoWrapper }.active ${ sidePlayButton } {
            opacity: 1 !important;
        }
        /* OPT-136224 END */
        @media only screen and (min-width: 515px) {
            ${ video } {
                width: 85%;
            }
        }
        @media only screen and (max-width: 515px) {
            ${ playButton } {
                top: 0 !important;
                left: 0 !important;
                width: 100% !important;
                height: 85% !important;
                z-index: 99999 !important;
                visibility: visible !important;
                -webkit-appearance: auto !important;
                -webkit-tap-highlight-color: transparent;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = (videoId) => {
        const { videoWrapper, video, goal, playButton, sidePlayButton, sideVideoWrapper, sideVideo, hide } = classes;
        const { sideSwiperWrapper, mainSwiperWrapper, mobileSwiperWrapper, thumbVideo } = selectors;

        const videoUrl = `https://cdn.sportmaster.ru/upload/mdm/video/${ videoId }.mp4`;

        const videoHTML =
        `<div class="swiper-slide sm-video content-inner content-inner--video ${ videoWrapper }">
            <video src="${ videoUrl }" controls="controls" controlslist="nodownload" playsinline=""
                class="sm-video__content ${ video } ${ goal }">
            </video>
            <div type="button" class="sm-video__play sm-video__play--teaser
                ${ playButton } ${ goal }">
                ${ !isMobile ? `
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 60 60"
                    class="sm-video__play-icon sm-svg-icon">
                    <use xlink:href="#play.svg"></use>
                </svg>` : '' }
            </div>
        </div>`;

        /* OPT-136224 START */
        if (isMobile) {
            const { swiper } = Insider.dom(mobileSwiperWrapper).nodes[0];

            if (swiper) {
                swiper.addSlide(0, videoHTML);
                swiper.slideTo(1);
            }
        } else {
            const swiperMain = (Insider.dom(mainSwiperWrapper).nodes[0] || {}).swiper;
            const sideSwiper = (Insider.dom(sideSwiperWrapper).nodes[0] || {}).swiper;

            const smallVideoHTML =
            `<div class="swiper-slide sm-video content-inner content-inner--video ${ videoWrapper }
                ${ sideVideoWrapper }">
                <video src="${ videoUrl }" class="sm-video__content ${ goal } ${ sideVideo }"></video>
                <div type="button" class="sm-video__play sm-video__play--teaser
                    ${ sidePlayButton } ${ goal }">
                    ${ !isMobile ? `
                    <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44"
                        viewBox="0 0 60 60" class="icon sm-svg-icon"><use xlink:href="#play.svg"></use></svg>` : '' }
                </div>
            </div>`;

            if (swiperMain && sideSwiper) {
                swiperMain.addSlide(0, videoHTML);
                sideSwiper.addSlide(0, smallVideoHTML);
                swiperMain.slideTo(0);
            }

            Insider.dom(thumbVideo).addClass(hide);
        }

        setTimeout(() => {
            self.playVideo();
        }, 1500);
        /* OPT-136224 END */
    };

    self.setEvents = () => {
        const { video, playButton, sideVideoWrapper, sideSwiperWrapper, nextButton } =
            selectors; /* OPT-136224 */

        if (isMobile) {
            Insider.eventManager.once(`click.play:button:${ variationId }`, playButton, () => {
                const videoElements = Insider.dom(video).nodes || [];

                if (self.isVideoPlaying()) {
                    videoElements.forEach(($videoElement) => {
                        $videoElement.pause();
                    });
                } else {
                    videoElements.forEach(($videoElement) => {
                        $videoElement.play();
                    });
                }
            });
        } else {
            /* OPT-136224 START */
            Insider.eventManager.once(`click.out:side:click:side:video:${ variationId }`,
                `${ sideSwiperWrapper } .swiper-slide:has(:not(${ sideVideoWrapper })), ${ nextButton }`, () => {
                    self.pauseVideo();
                });
            /* OPT-136224 END */
        }
    };

    /* OPT-136224 START */
    self.playVideo = () => (Insider.dom(selectors.video).nodes[0] || { play: () => {} }).play();

    self.pauseVideo = () => (Insider.dom(selectors.video).nodes[0] || { pause: () => {} }).pause();
    /* OPT-136224 END */

    self.isVideoPlaying = () => !((Insider.dom(selectors.video).nodes[0] || {}).paused);

    Insider.request.post({
        url: 'https://cronus.useinsider.com/api/sportmaster/get-product-video-link',
        data: {
            productId: currentProduct.id,
        },
        success: (response) => {
            const { success, data } = JSON.parse(response.body || '{}');

            if (success) {
                self.init(data);
            }
        },
    });
})({});

false;
/* OPT-131940 END */