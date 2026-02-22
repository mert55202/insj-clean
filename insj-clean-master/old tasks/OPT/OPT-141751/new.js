/* OPT-141751 START */
((self) => {
    'use strict';

    const builderId = 1013;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    let swiper;
    let autoRollingInterval;
    let time = 0;
    let hasPaused = false;
    let activeIndex = 0;
    const timeInterval = 5500;

    const config = [
        {
            imageUrl: 'https://image.useinsider.com/samsungseda/defaultImageLibrary/samsung1-1700000026.jpeg',
            title: 'The New Title',
            subTitle: 'The new subtitle',
            buttonText: 'Saiba mais',
            buttonUrl: 'https://www.samsung.com/br/lifestyle-tvs/the-frame/',
            indicatorText: 'The Frame',
            brightness: 'light'
        },
        {
            imageUrl: 'https://image.useinsider.com/samsungseda/defaultImageLibrary/samsung1-1700000026.jpeg',
            title: 'Conheça a The Frame',
            subTitle: '',
            buttonText: 'Saiba mais',
            buttonUrl: 'https://www.samsung.com/br/lifestyle-tvs/the-frame/',
            indicatorText: 'The Frame',
            brightness: 'light'
        },
        {
            imageUrl: 'https://image.useinsider.com/samsungseda/defaultImageLibrary/samsung2-1700000041.jpeg',
            title: 'Eco Troca',
            subTitle: 'A troca que o planeta agradece',
            buttonText: 'Trocar agora',
            buttonUrl: 'https://www.samsung.com/br/ecotroca/',
            indicatorText: 'Eco Troca',
            brightness: 'dark'
        },
    ];

    const classes = {
        customWrapper: `ins-custom-wrapper-${ variationId }`,
        slideImage: `ins-slide-image-${ variationId }`,
        slideInfo: `ins-slide-info-${ variationId }`,
        slideTitle: `ins-slide-title-${ variationId }`,
        slideSubtitle: `ins-slide-subtitle-${ variationId }`,
        slideButton: `ins-slide-button-${ variationId }`,
        indicatorContainer: `ins-indicator-container-${ variationId }`,
        indicatorLabel: `ins-label-indicator-${ variationId }`,
        indicatorWrap: `ins-indicator-wrap-${ variationId }`,
        indicatorControl: `ins-indicator-control-${ variationId }`,
        indicatorListWrap: `ins-indicator-list-wrap-${ variationId }`,
        indicatorList: `ins-indicator-list-${ variationId }`,
        indicatorLabelWrap: `ins-label-wrap-${ variationId }`,
        indicator: `ins-indicator-${ variationId }`,
        indicatorLabelLine: `ins-indicator-label-line-${ variationId }`,
        labelLineFilled: `ins-label-line-filled-${ variationId }`,
        indicatorText: `ins-indicator-text-${ variationId }`,
        play: `ins-play-button-${ variationId }`,
        pause: `ins-pause-button-${ variationId }`,
        hide: `ins-display-none-${ variationId }`,
        whiteColor: `ins-white-color-${ variationId }`,
        darkBackground: `ins-dark-background-${ variationId }`,
        lightBackground: `ins-light-background-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.ho-g-home-kv-carousel',
        activeSlide: `.${ classes.customWrapper } .swiper-slide-active`,
        leftArrow: `.${ classes.customWrapper } .swiper-button-prev`,
        rightArrow: `.${ classes.customWrapper } .swiper-button-next`,
    });

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.appendLocation, () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.buildCss();
                    self.buildHtml();
                    self.setSwiper();
                    self.setEvents();
                    self.autoRolling();
                    self.setSliderColors();
                }

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.reset = () => {
        const { customWrapper, style } = selectors;

        Insider.dom(`${ customWrapper }, ${ style }`).remove();
    };

    self.buildCss = () => {
        const { slideImage, slideInfo, slideTitle, slideSubtitle, slideButton, indicatorContainer, indicatorLabel,
            indicatorWrap, indicatorControl, indicatorListWrap, indicatorList, indicatorLabelWrap, indicator,
            indicatorLabelLine, labelLineFilled, indicatorText, customWrapper, rightArrow, leftArrow, play,
            pause, hide, whiteColor, darkBackground, lightBackground } = selectors;

        const style =
        `${ customWrapper } {
            position: relative;
            max-width: 1440px;
            margin: 0 auto;
        }
        ${ slideInfo } {
            position: absolute;
            top: 56px;
            left: 88px;
            width: 620px;
        }
        ${ slideTitle } {
            font-size: 38px;
            font-family: 'SamsungSharpSans',arial,sans-serif;
            font-weight: bold;
            line-height: 1.2;
            color: currentColor;
            word-wrap: break-word;
        }
        ${ slideSubtitle } {
            margin-top: 14px;
            font-size: 14px;
            line-height: 1.33;
            color: currentColor;
            word-wrap: break-word;
        }
        ${ slideImage } {
           width: 100%;
        }
        ${ slideButton } {
            margin-top: 16px;
            color: #000 !important;
            background-color: #fff !important;
            padding: 10px 24px 11px 24px;
            border-radius: 20px;
            transition-property: color,background-color,border-color,border-bottom-color;
            transition-duration: .2s;
            transition-timing-function: cubic-bezier(0.33,0,0.3,1);
            font-family: 'SamsungOne',arial,sans-serif;
            font-size: 14px;
            font-weight: bold;
            line-height: 19px;
            white-space: nowrap;
            text-decoration: none;
            display: -webkit-inline-box;
        }
        ${ indicatorContainer } {
            position: absolute;
            left: 50%;
            bottom: 0;
            width: 100%;
            max-width: 1440px;
            height: 80px;
            -webkit-transform: translateX(-50%);
            transform: translateX(-50%);
            z-index: 600;
        }
        ${ indicatorLabel } {
            position: absolute;
            left: 50%;
            -webkit-transform: translateX(-50%);
            transform: translateX(-50%);
            top: 4px;
            background-color: transparent !important;
        }
        ${ indicatorWrap } {
            display: inline-block;
            white-space: nowrap;
        }
        ${ indicatorControl } {
            width: 16px;
            height: 16px;
            vertical-align: middle;
        }
        ${ indicatorListWrap } {
            height: 56px;
            white-space: nowrap;
            display: inline-block;
            direction: ltr;
            vertical-align: middle;
        }
        ${ indicatorList } {
            display: -webkit-box;
            display: -ms-flexbox;
            display: flex;
            -webkit-box-align: end;
            -ms-flex-align: end;
            align-items: flex-end;
            height: 43px;
        }
        ${ indicator } {
            display: -webkit-inline-box;
            display: -ms-inline-flexbox;
            display: inline-flex;
            -webkit-box-align: end;
            -ms-flex-align: end;
            align-items: flex-end;
            width: 160px;
            min-height: 30px;
            margin-right: 16px;
            cursor: pointer;
        }
        ${ indicatorLabelWrap } {
            display: inline-block;
            position: relative;
            width: 100%;
            margin-bottom: 13px;
        }
        ${ indicatorLabelLine } {
            background-color: rgba(255,255,255,0.25);
            position: absolute;
            left: 0;
            bottom: 0;
            width: 100%;
            height: 2px;
            background: rgba(0,0,0,0.2);
        }
        ${ labelLineFilled } {
            background-color: #ffffff;
            position: absolute;
            left: 0;
            width: 100%;
            height: 100%;
            -webkit-transform-origin: left;
            transform-origin: left;
            -webkit-transform: scaleX(0);
            transform: scaleX(0);
            opacity: 0;
        }
        ${ indicatorText } {
            color: #000000;
            opacity: 0;
            -webkit-transition-duration: .2s;
            transition-duration: .2s;
            width: 100%;
            display: inline-block;
            padding-top: 5px;
            padding-bottom: 6px;
            font-family: 'SamsungOne',arial,sans-serif;
            font-size: 14px;
            font-weight: bold;
            line-height: 19px;
            text-align: center;
        }
        ${ indicator }:hover ${ indicatorText } {
            opacity: 1;
        }
        ${ rightArrow }, ${ leftArrow } {
            width: 56px !important;
            height: 56px !important;
            padding: 8px !important;
        }
        ${ rightArrow } {
            right: 0 !important;
        }
        ${ leftArrow } {
            left: 0 !important;
        }
        ${ rightArrow }:after,
        ${ leftArrow }:after {
            display: none !important;
        }
        ${ rightArrow }:hover circle, ${ leftArrow }:hover circle {
            fill: #1c1c1c !important;
            fill-opacity: 1 !important;
        }
        ${ play } {
            width: 100%;
            height: 100%;
        }
        ${ pause } {
            width: 100%;
            height: 100%;
        }
        ${ hide } {
            display: none !important;
        }
        ${ whiteColor } {
            color: #ffffff !important;
            fill: #ffffff !important;
        }
        ${ darkBackground } {
            background: #000000 !important;
        }
        ${ lightBackground } {
            background-color: rgba(255,255,255,0.45) !important;
        }
        @media screen and (min-width: 768px) and (max-width: 1440px) {
            ${ slideInfo } {
                top: 3.88888889vw;
                left: 6.11111111vw;
                width: 43.05555556vw;
            }
            ${ slideTitle } {
                font-size: 2.63888889vw;
            }
            ${ slideSubtitle } {
                margin-top: 0.97222222vw;
                font-size: .97222222vw;
            }
            ${ slideButton } {
                margin-top: 1.11111111vw;
                padding: 0.69444444vw 1.66666667vw 0.76388889vw 1.66666667vw;
                border-radius: 1.38888889vw;
                font-size: .97222222vw;
                line-height: 1.31944444vw;
            }
            ${ indicatorContainer } {
                height: 5.55555556vw;
            }
            ${ indicatorLabel } {
                top: 0.27777778vw;
            }
            ${ indicatorControl } {
                width: 1.11111111vw;
                height: 1.11111111vw;
            }
            ${ indicatorListWrap } {
                height: 3.88888889vw;
            }
            ${ indicatorList } {
                height: 2.98611111vw;
            }
            ${ indicator } {
                width: 11.11111111vw;
                min-height: 2.08333333vw;
                margin-right: 1.11111111vw;
            }
            ${ indicatorLabelWrap } {
                margin-bottom: 0.90277778vw;
            }
            ${ indicatorText } {
                padding-top: 0.34722222vw;
                padding-bottom: 0.41666667vw;
                line-height: 1.31944444vw;
                font-size: .97222222vw;
            }
            ${ rightArrow }, ${ leftArrow }{
                width: 3.88888889vw !important;
                height: 3.88888889vw !important;
                padding: 0.55555556vw !important;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { customWrapper, indicatorContainer, indicatorLabel, indicatorWrap, indicatorControl, indicatorListWrap,
            indicatorList, play, pause, hide, join } = classes;

        const html =
        `<div class="swiper ${ customWrapper } ${ join }">
            <div class="swiper-wrapper">
                ${ self.addSlides() }
            </div>
            <div class="swiper-pagination"></div>
            <div class="swiper-button-prev">
                <svg width="40" height="40" viewBox="0 0 40 40" focusable="false" aria-hidden="true">
                    <g fill="none" fill-rule="evenodd">
                        <g>
                            <circle cx="20" cy="20" r="20" style="
                            fill: #000;
                            fill-opacity: .45;
                            stroke: #fff;
                            stroke-opacity: .15;
                            -webkit-transition: fill .1s cubic-bezier(0.4,0,0.2,1),fill-opacity .1s cubic-bezier(0.4,0,0.2,1);
                            transition: fill .1s cubic-bezier(0.4,0,0.2,1),fill-opacity .1s cubic-bezier(0.4,0,0.2,1);">
                            </circle>
                            <g fill-rule="nonzero">
                                <path d="M15.179 3.173L16.043 4.077 7.765 12 16.043 19.923 15.179 20.827 5.957 12z" transform="translate(8 8)"
                                style="fill: #fff; fill-opacity: .95;"></path>
                            </g>
                        </g>
                    </g>
                </svg>
            </div>
            <div class="swiper-button-next">
                <svg width="40" height="40" viewBox="0 0 40 40" focusable="false" aria-hidden="true">
                    <g fill="none" fill-rule="evenodd">
                        <g>
                            <circle cx="20" cy="20" r="20" style="
                            fill: #000;
                            fill-opacity: .45;
                            stroke: #fff;
                            stroke-opacity: .15;
                            -webkit-transition: fill .1s cubic-bezier(0.4,0,0.2,1),fill-opacity .1s cubic-bezier(0.4,0,0.2,1);
                            transition: fill .1s cubic-bezier(0.4,0,0.2,1),fill-opacity .1s cubic-bezier(0.4,0,0.2,1);"></circle>
                            <g fill-rule="nonzero">
                                <path d="M7.957 4.077L8.821 3.173 18.043 12 8.821 20.827 7.957 19.923 16.235 12z" transform="translate(8 8)"
                                 style="fill: #fff; fill-opacity: .95;"></path>
                            </g>
                        </g>
                    </g>
                </svg>
            </div>
            <div class="${ indicatorContainer }">
                <div class="${ indicatorLabel }">
                    <div class="${ indicatorWrap }">  
                        <div class="${ indicatorListWrap }">
                            <div class="${ indicatorList }">
                                ${ self.addIndicators() }
                            </div>
                        </div>
                        <button class="${ indicatorControl }">
                            <svg class="play ${ play } ${ hide }" focusable="false" aria-hidden="true">
                                <use xlink:href="#play-bold" href="#play-bold"></use>
                            </svg>
                            <svg class="pause ${ pause }" focusable="false" aria-hidden="true">
                                <use xlink:href="#pause-bold" href="#pause-bold"></use>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).after(html).addClass(hide);
    };

    self.addSlides = () => {
        const { slideImage, slideInfo, slideTitle, slideSubtitle, slideButton, whiteColor, darkBackground } = classes;
        let slideHtml = '';

        config.forEach((slide) => {
            slideHtml +=
            `<div class="swiper-slide">
                <img class="${ slideImage }" src="${ slide.imageUrl }">
                <div class="${ slideInfo }">
                    <h2 class="${ slideTitle } ${ slide.brightness === 'dark' ? whiteColor : '' }">${ slide.title }</h2>
                    <p class="${ slideSubtitle } ${ slide.brightness === 'dark' ? whiteColor : '' }">${ slide.subTitle }</p>
                    <a an-ca="content click" an-ac="feature" an-la="launch promotion:buy now" 
                    class="${ slideButton } ${ slide.brightness === 'light' ? `${ whiteColor } ${ darkBackground }` : '' }" 
                    href="${ slide.buttonUrl }">${ slide.buttonText }</a>
                </div>
            </div>`;
        });

        return slideHtml;
    };

    self.addIndicators = () => {
        const { indicator, indicatorLabelWrap, indicatorLabelLine, labelLineFilled, indicatorText } = classes;

        let indicatorsHtml = '';

        config.forEach((slide) => {
            indicatorsHtml +=
            `<button class="${ indicator }">
                <span class="${ indicatorLabelWrap }">
                    <span class="${ indicatorLabelLine }">
                        <span class="${ labelLineFilled }"></span>
                    </span>
                    <span class="${ indicatorText }">${ slide.indicatorText }</span>
                </span>
            </button>`;
        });

        return indicatorsHtml;
    };

    self.setSwiper = () => {
        swiper = new Swiper(selectors.customWrapper, {
            allowClick: true,
            allowSlideNext: true,
            allowSlidePrev: true,
            allowTouchMove: true,
            animating: false,
            effect: 'fade',
            loop: true
        });
    };

    self.setEvents = () => {
        const { customWrapper, leftArrow, rightArrow, play, pause, indicator, labelLineFilled, indicatorContainer
        } = selectors;

        Insider.eventManager.once(`mouseover.slider:${ variationId }`, customWrapper, () => {
            clearInterval(autoRollingInterval);

            self.setPlayPauseVisibility('pause');
        });

        Insider.eventManager.once(`mouseout.slider:${ variationId }`, customWrapper, () => {
            if (!hasPaused) {
                self.autoRolling();

                self.setPlayPauseVisibility('play');
            }
        });

        Insider.eventManager.once(`mouseover.indicators:${ variationId }`, indicatorContainer, () => {
            if (!hasPaused) {
                self.autoRolling();

                self.setPlayPauseVisibility('play');
            }
        });

        Insider.eventManager.once(`click.arrows:${ variationId }`, `${ leftArrow }, ${ rightArrow }`, (event) => {
            if (Insider.dom(event.target).closest(leftArrow).exists()) {
                swiper.slidePrev();
            } else {
                swiper.slideNext();
            }

            !hasPaused && self.autoRolling();
        });

        Insider.eventManager.once(`click.play:pause:${ variationId }`, `${ play }, ${ pause }`, (event) => {
            if (Insider.dom(event.target).closest('svg').hasClass(classes.pause)) {
                hasPaused = true;

                clearInterval(autoRollingInterval);

                self.setPlayPauseVisibility('pause');
            } else {
                hasPaused = false;
                self.autoRolling();

                self.setPlayPauseVisibility('play');
            }
        });

        Insider.eventManager.once(`click.indicator:${ variationId }`, indicator, (event) => {
            swiper.slideTo(Insider.dom(event.target).closest(indicator).index() + 1);
        });

        swiper.on('slideChange', () => {
            setTimeout(() => {
                self.setSliderColors();
            }, 50);

            time = 0;

            Insider.dom(labelLineFilled).css('transform', `scaleX(${ time / timeInterval })`);

            !hasPaused && self.autoRolling();
        });
    };

    self.setPlayPauseVisibility = (action) => {
        const { hide } = classes;
        const { play, pause } = selectors;

        const $play = Insider.dom(play);
        const $pause = Insider.dom(pause);

        if (action === 'play') {
            $play.addClass(hide);
            $pause.removeClass(hide);
        } else {
            $play.removeClass(hide);
            $pause.addClass(hide);
        }
    };

    self.autoRolling = () => {
        const { activeSlide, labelLineFilled } = selectors;

        const $labelLineFilled = Insider.dom(labelLineFilled);

        setTimeout(() => {
            activeIndex = Insider.dom(activeSlide).attr('data-swiper-slide-index');
            $labelLineFilled.css('opacity', 0);
            Insider.dom(`${ labelLineFilled }:eq(${ activeIndex })`).css('opacity', 1);
        }, 50);

        clearInterval(autoRollingInterval);
        autoRollingInterval = setInterval(() => {
            if (time >= timeInterval) {
                swiper.slideNext();

                time = 0;

                clearInterval(autoRollingInterval);

                self.autoRolling();

                activeIndex = Insider.dom(activeSlide).attr('data-swiper-slide-index');

                $labelLineFilled.css('opacity', 0);
                Insider.dom(`${ labelLineFilled }:eq(${ activeIndex })`).css('opacity', 1);
            }

            $labelLineFilled.css('transform', `scaleX(${ time / timeInterval })`);

            time += 10;
        }, 10);
    };

    self.setSliderColors = () => {
        const { play, pause, indicatorText, activeSlide, labelLineFilled, indicatorLabelLine } = selectors;
        const { whiteColor, darkBackground, lightBackground } = classes;

        const $indicatorText = Insider.dom(indicatorText);
        const $playAndPause = Insider.dom(`${ play }, ${ pause }`);
        const $labelLine = Insider.dom(indicatorLabelLine);
        const $labelLineFilled =  Insider.dom(labelLineFilled);

        const isDark = config[Insider.dom(activeSlide).attr('data-swiper-slide-index')].brightness === 'dark';

        if (isDark) {
            $indicatorText.addClass(whiteColor);
            $playAndPause.addClass(whiteColor);
            $labelLine.addClass(lightBackground);
            $labelLineFilled.removeClass(darkBackground);
        } else {
            $indicatorText.removeClass(whiteColor);
            $playAndPause.removeClass(whiteColor);
            $labelLine.removeClass(lightBackground);
            $labelLineFilled.addClass(darkBackground);
        }
    };

    self.init();
})({});
/* OPT-141751 END */