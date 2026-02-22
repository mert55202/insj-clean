/* OPT-141824 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const platform = isDesktop ? 'desktop' : 'mobile';
    const builderId = isDesktop ? 1217 : 1218;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    let currentIndex = 1;
    let rollingInterval;
    let slideNumbers;

    const goalIds = {
        banner1: 215,
        banner2: 216,
        banner3: 217,
        banner4: 218
    };

    const classes = {
        customWrapper: `ins-custom-wrapper-${ variationId }`,
        sliderWrapper: `ins-slider-wrapper-${ variationId }`,
        slider: `ins-slider-${ variationId }`,
        sliderSlide: `ins-slider-slide-${ variationId }`,
        leftArrow: `ins-left-arrow-${ variationId }`,
        rightArrow: `ins-right-arrow-${ variationId }`,
        sliderNavigation: `ins-slider-navigation-${ variationId }`,
        dotNavigation: `ins-dot-navigation-${ variationId }`,
        activeDot: `ins-active-dot-${ variationId }`,
        transitionNone: `ins-transition-none-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.cont-wrap'
    });

    const config = {
        arrowRight: isDesktop ? 'https://image.useinsider.com/lgecokr/defaultImageLibrary/img_Right_48-1699526832.png' :
            'https://image.useinsider.com/lgecokr/defaultImageLibrary/img_Right_24-1699526932.png',
        arrowLeft: isDesktop ? 'https://image.useinsider.com/lgecokr/defaultImageLibrary/img_left_48-1699526850.png' :
            'https://image.useinsider.com/lgecokr/defaultImageLibrary/img_Left_24-1699526946.png',
        slideImages: {
            desktop: [
                'https://image.useinsider.com/lgecokr/defaultImageLibrary/인사이더배너(결제완료창)_PC-1693996209.jpeg',
                'https://image.useinsider.com/lgecokr/defaultImageLibrary/Banner_PC_insider_v2_231012-1697162124.jpeg',
                'https://image.useinsider.com/lgecokr/defaultImageLibrary/Banner_PC_Cooking_Secret-1699317280.png',
                'https://image.useinsider.com/lgecokr/defaultImageLibrary/Banner_PC_Relay_Event-1699318050.jpeg'
            ],
            mobile: [
                'https://image.useinsider.com/lgecokr/defaultImageLibrary/%EC%9D%B8%EC%82%AC%EC%9D%B4%EB%8D%94%EB%B0%B0%EB%84%88%28%EA%B2%B0%EC%A0%9C%EC%99%84%EB%A3%8C%EC%B0%BD%29_M-1693996212.jpeg',
                'https://image.useinsider.com/lgecokr/defaultImageLibrary/Banner_MO_insider_v2_231012-1697162129.jpeg',
                'https://image.useinsider.com/lgecokr/defaultImageLibrary/Banner_MO_Cooking_Secret-1699317303.png',
                'https://image.useinsider.com/lgecokr/defaultImageLibrary/Banner_MO_Relay_Event-1699318060.jpeg'
            ]
        }[platform],
        slideLinks: [
            'https://www.lge.co.kr/benefits/exhibitions/detail-PE00370002',
            'https://www.lge.co.kr/benefits/event/detail-EV00006552',
            'https://www.lge.co.kr/benefits/event/detail-EV00006611',
            'https://www.lge.co.kr/benefits/event/detail-EV00006641'
        ],
        rollingInterval: 5
    };

    const isMultipleSlide = config.slideImages.length > 1;

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.appendLocation, () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.buildCss();
                    self.buildHtml();
                    self.setEvents();

                    if (isMultipleSlide) {
                        self.detectActiveDot();
                        self.autoRolling();
                    }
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
        const { customWrapper, sliderWrapper, slider, sliderSlide, leftArrow, rightArrow, sliderNavigation,
            dotNavigation, activeDot, transitionNone } = selectors;

        const style =
        `${ customWrapper } {
            max-width: ${ isDesktop ? '1380px;' : '500px;' }
            margin: 0 auto;
        }
        ${ sliderWrapper } {
            width: 100%;
            height:  ${ isDesktop ? '180px;' : '120px;' }
            overflow: hidden;
            position: relative;
        }
        ${ slider } {
            height: 100%;
            display: flex;
            transition: transform 0.5s ease-in-out;
            transform: translateX(-100%);
        }
        ${ transitionNone } {
            transition-property: none;
            transition: all 0s;
        }
        ${ sliderSlide } {
            background-position: left;
            background-repeat: no-repeat;
            background-size: cover;
            flex: 0 0 100%;
            height: ${ isDesktop ? '180px;' : '120px;' }
            cursor: pointer;
        }
        ${ leftArrow }, ${ rightArrow } {
            position: absolute;
            transform: translateY(-50%);
            top: 50%;
            width: ${ isDesktop ? '48px;' : '24px;' }
            cursor: pointer;
        }
        ${ leftArrow } img, ${ rightArrow } img {
            width: 100%;
        }
        ${ leftArrow } {
            left: ${ isDesktop ? '10px;' : '0' }
        }
        ${ rightArrow } {
            right: ${ isDesktop ? '10px;' : '0' }
        }
        ${ sliderNavigation } {
            display: flex;
            width: 100%;
            justify-content: center;
            gap: ${ isDesktop ? '8px;' : '4px;' }
            margin: ${ isDesktop ? '10px 0;' : '8px 0;' }
        }
        ${ dotNavigation } {
            ${ isDesktop ? `
            width: 8px;
            height: 8px;
            border-radius: 4px;` : `
            width: 6px;
            height: 6px;
            border-radius: 3px;` }
            background-color: rgba(0, 0, 0, 0.2);
            transition: all 0.2s ease-in-out;
        }
        ${ activeDot } {
            ${ isDesktop ? `
            width: 24px;
            height: 8px;
            border-radius: 4px;` : `
            width: 18px;
            height: 6px;
            border-radius: 3px;` }
            background-color: #000000;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { customWrapper, sliderWrapper, slider, leftArrow, rightArrow, sliderNavigation, join } = classes;
        const { arrowLeft, arrowRight } = config;

        const html =
        `<div class="${ customWrapper } ${ join }">
            <div class="${ sliderWrapper }">
                <div class="${ slider }">
                    ${ self.addSlides() }
                </div>
                ${ isMultipleSlide ? `
                <div class="${ leftArrow }"><img src="${ arrowLeft }"></div>
                <div class="${ rightArrow }"><img src="${ arrowRight }"></div>` : '' }
            </div>
            ${ isMultipleSlide ? `
            <div class="${ sliderNavigation }">
                ${ self.addNavigationDots() }
            </div>` : '' }
        </div>`;

        Insider.dom(selectors.appendLocation).before(html);
    };

    self.addSlides = () => {
        const { sliderSlide } = classes;
        const { slideImages } = config;
        let slidesHtml = '';

        slideImages.forEach((image, index) => {
            slidesHtml +=
            `<div class="${ sliderSlide }" ins-slide-index="${ index + 1 }" 
            style="background-image:url(${ self.arrangeUrl(image) })"></div>`;
        });

        slidesHtml =
        `<div class="${ sliderSlide }" style="background-image:url(${ self.arrangeUrl(
            slideImages[slideImages.length - 1]) })"></div>${ slidesHtml }`;

        slidesHtml += `<div class="${ sliderSlide }" style="background-image:url(${ self.arrangeUrl(slideImages[0]) })">
        </div>`;

        return slidesHtml;
    };

    self.arrangeUrl = (text) => text.replace('(', '%28').replace(')', '%29');

    self.addNavigationDots = () => {
        const { dotNavigation } = classes;
        let navigationHtml = '';

        config.slideImages.forEach(() => {
            navigationHtml += `<div class="${ dotNavigation }"></div>`;
        });

        return navigationHtml;
    };

    self.setEvents = () => {
        const { leftArrow, rightArrow, slider } = selectors;
        const { transitionNone } = classes;

        /*Insider.eventManager.once(`click.left:arrow:${ variationId }`, leftArrow, () => {
            self.moveSlide('left');
            self.autoRolling();
        });

        Insider.eventManager.once(`click.right:arrow:${ variationId }`, rightArrow, () => {
            self.moveSlide('right');
            self.autoRolling();
        });*/

        Insider.eventManager.once(`click.arrow:slide:${ variationId }`, `${ leftArrow }, ${ rightArrow }`, (event) => {
            const slideDirection = event.currentTarget.className.includes('left') ? 'left' : 'right';

            self.moveSlide(slideDirection);
            self.autoRolling();
        });

        if (isDesktop) {
            Insider.eventManager.once(`mousedown.slider:slide:${ variationId }`, slider, (event) => {
                const firstX = event.clientX;
                let currentTransform =  self.getTransform();
                const $slider = Insider.dom(slider);

                Insider.eventManager.once(`mousemove.close:button:${ variationId }`, window, (event2) => {
                    $slider.addClass(transitionNone);

                    event2.preventDefault();

                    isMultipleSlide && self.setInstantTransform(currentTransform + event2.clientX - firstX);
                });

                Insider.eventManager.once(`mouseup.close:button:${ variationId }`, window, (event3) => {
                    Insider.eventManager.off(`mousemove.close:button:${ variationId }`, window);
                    Insider.eventManager.off(`mouseup.close:button:${ variationId }`, window);

                    currentTransform = self.getTransform();

                    if (isMultipleSlide) {
                        if (firstX < event3.clientX) {
                            self.moveSlide('left', true);
                        } else if (firstX > event3.clientX) {
                            self.moveSlide('right', true);
                        } else {
                            const slideIndex = Number(Insider.dom(event3.target).attr('ins-slide-index'));

                            self.sendCustomGoal(slideIndex);

                            window.location.href = config.slideLinks[slideIndex];
                        }

                        $slider.removeClass(transitionNone);
                    }
                });
            });

            Insider.eventManager.once(`mouseover.slider:${ variationId }`, slider, () => {
                clearInterval(rollingInterval);
            });

            Insider.eventManager.once(`mouseout.slider:${ variationId }`, slider, () => {
                self.autoRolling();
            });

        } else {
            Insider.eventManager.once(`touchstart.slider:slide:${ variationId }`, slider, (event) => {
                const firstX = event.touches[0].clientX;
                let currentTransform =  self.getTransform();
                const $slider = Insider.dom(slider);

                clearInterval(rollingInterval);

                Insider.eventManager.once(`touchmove.close:button:${ variationId }`, window, (event2) => {
                    $slider.addClass(transitionNone);

                    event2.preventDefault();

                    isMultipleSlide && self.setInstantTransform(currentTransform + event2.touches[0].clientX - firstX);

                    clearInterval(rollingInterval);
                });

                Insider.eventManager.once(`touchend.close:button:${ variationId }`, window, (event3) => {
                    Insider.eventManager.off(`touchmove.close:button:${ variationId }`, window);
                    Insider.eventManager.off(`touchend.close:button:${ variationId }`, window);

                    currentTransform = self.getTransform();

                    if (isMultipleSlide) {
                        if (firstX < event3.changedTouches[0].clientX) {
                            self.moveSlide('left', true);
                        } else if (firstX > event3.changedTouches[0].clientX) {
                            self.moveSlide('right', true);
                        } else {
                            const slideIndex = Number(Insider.dom(event3.target).attr('ins-slide-index'));

                            self.sendCustomGoal(slideIndex);

                            window.location.href = config.slideLinks[slideIndex];
                        }

                        $slider.removeClass(transitionNone);

                        self.autoRolling();
                    }
                });
            });
        }
    };

    self.moveSlide = (direction, dragging) => {
        const { transitionNone } = classes;
        const { slider } = selectors;

        slideNumbers = Insider.dom(selectors.sliderSlide).length;

        const $slider = Insider.dom(slider);
        const isLeft = direction === 'left' ? 'left' : 'right';

        const borderCheck = isLeft ? currentIndex > 1 : currentIndex < slideNumbers - 2;
        const indexOperation = isLeft ? currentIndex-=1 : currentIndex
        if (isLeft) {
            if (borderCheck) {
                currentIndex -= 1;

                self.setTransform();
            } else if (currentIndex === 1 && !dragging) {
                $slider.addClass(transitionNone);
                currentIndex = slideNumbers - 1;

                self.setTransform();

                currentIndex -= 1;

                setTimeout(() => {
                    $slider.removeClass(transitionNone);

                    self.setTransform();
                }, 50);
            } else if (currentIndex === 1 && dragging) {
                currentIndex -= 1;

                self.setTransform();

                currentIndex = slideNumbers - 2;

                setTimeout(() => {
                    $slider.addClass(transitionNone);

                    self.setTransform();
                }, 500);
            }
        } else {
            if (borderCheck) {
                currentIndex += 1;

                self.setTransform();
            } else if (currentIndex === slideNumbers - 2 && !dragging) {
                $slider.addClass(transitionNone);
                currentIndex = 0;

                self.setTransform();

                currentIndex += 1;

                setTimeout(() => {
                    $slider.removeClass(transitionNone);

                    self.setTransform();
                }, 50);
            } else if (currentIndex === slideNumbers - 2 && dragging) {
                currentIndex += 1;

                self.setTransform();

                currentIndex = 1;

                setTimeout(() => {
                    $slider.addClass(transitionNone);

                    self.setTransform();
                }, 500);
            }
        }

        self.detectActiveDot();
    };

    self.setTransform = () => {
        Insider.dom(selectors.slider).css('transform', `translateX(${ -100 * (currentIndex) }%)`);
    };

    self.detectActiveDot = () => {
        const { dotNavigation } = selectors;
        const { activeDot } = classes;

        setTimeout(() => {
            Insider.dom(dotNavigation).removeClass(activeDot);

            Insider.dom(`${ dotNavigation }:eq(${ currentIndex - 1 })`).addClass(activeDot);
        }, 100);
    };

    self.autoRolling = () => {
        clearInterval(rollingInterval);

        rollingInterval = setInterval(() => {
            Insider.dom(selectors.rightArrow).click();
        }, config.rollingInterval * 1000);
    };

    self.getTransform = () => Number(Insider.dom(selectors.slider).css('transform').substring(
        Insider.dom(selectors.slider).css('transform').indexOf('(') + 1,
        Insider.dom(selectors.slider).css('transform').lastIndexOf(')')
    ).split(',')[4] || 0);

    self.setInstantTransform = (amount) => {
        Insider.dom(selectors.slider).css('transform', `translateX(${ amount }px)`);
    };

    self.sendCustomGoal = (goal) => {
        const goalId = goalIds[`banner${ goal }`] || 0;

        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
        }
    };

    self.init();
})({});
/* OPT-141824 END */