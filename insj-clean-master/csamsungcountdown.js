/* OPT-208427 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 70 : 73;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-countdown-style-${ variationId }`,
        wrapper: `ins-countdown-wrapper-${ variationId }`,
        slider: `ins-countdown-slider-${ variationId }`,
        slide: `ins-countdown-slide-${ variationId }`,
        countdown: `ins-countdown-timer-${ variationId }`,
        timeBox: `ins-countdown-time-box-${ variationId }`,
        message: `ins-countdown-message-${ variationId }`,
        button: `ins-countdown-button-${ variationId }`,
        closeButton: `ins-countdown-close-${ variationId }`,
        active: `ins-countdown-active-${ variationId }`,
        goal: `sp-countdown-${ variationId }-1`
    };

    const config = {
        slides: [
            {
                id: 1,
                message: 'Offres flash ! Ne manquez pas votre chance de faire des économies.',
                buttonText: 'Voir tout',
                buttonLink: 'https://example.com/flash-offers',
                endDate: '2025-12-31 23:59:59', // Bitiş tarihi (YYYY-MM-DD HH:MM:SS)
                backgroundColor: '#000000',
                textColor: '#ffffff',
                countdownLabels: {
                    days: 'Days',
                    hours: 'Hours',
                    minutes: 'Minutes',
                    seconds: 'Seconds'
                }
            },
            {
                id: 2,
                message: 'Promotion spéciale ! Dernière chance pour profiter de nos réductions.',
                buttonText: 'Découvrir',
                buttonLink: 'https://example.com/special-promo',
                endDate: '2025-12-25 18:00:00', // Bitiş tarihi
                backgroundColor: '#000000',
                textColor: '#ffffff',
                countdownLabels: {
                    days: 'Days',
                    hours: 'Hours',
                    minutes: 'Minutes',
                    seconds: 'Seconds'
                }
            },
            {
                id: 3,
                message: 'Vente privée ! Accès exclusif aux meilleures offres du moment.',
                buttonText: 'Accéder',
                buttonLink: 'https://example.com/private-sale',
                endDate: '2025-12-28 12:00:00', // Bitiş tarihi
                backgroundColor: '#000000',
                textColor: '#ffffff',
                countdownLabels: {
                    days: 'Days',
                    hours: 'Hours',
                    minutes: 'Minutes',
                    seconds: 'Seconds'
                }
            }
        ],
        autoSlideInterval: 100000000, // 10 saniye sonra otomatik geçiş
        showCloseButton: true,
        closeButtonText: '×'
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.cod03-delivery-location-selector'
    });

    let currentSlideIndex = 0;
    let countdownIntervals = [];
    let autoSlideInterval = null;
    let isDragging = false;
    let startX = 0;
    let currentX = 0;
    let startTranslateX = 0;

    self.init = () => {
        /*if (variationId && Insider.campaign.get(variationId ?? 0)?.hus ?
            Insider.storage.get('ucd-segment-data')?.[builderId] : variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {*/

        // Önce eski kampanyayı kaldır
        self.reset();
        
        self.setEvents();
        self.buildCampaign();
        //}*/

        return true;
        //}
    };

    self.setEvents = () => {
        const { closeButton, button, slide } = selectors;

        // Close button event
        if (config.showCloseButton) {
            Insider.eventManager.once(`click.close:${ variationId }`, closeButton, () => {
                self.reset();
            });
        }

        // Button click events
        Insider.eventManager.once(`click.button:${ variationId }`, button, ({ currentTarget }) => {
            const $button = Insider.dom(currentTarget);
            const slideId = $button.data('slide-id');
            const slideConfig = config.slides.find((slide) => slide.id === slideId);

            if (slideConfig && slideConfig.buttonLink) {
                window.open(slideConfig.buttonLink, '_blank');
            }
        });

        // Auto slide interval
        autoSlideInterval = setInterval(() => {
            self.nextSlide();
        }, config.autoSlideInterval);

        // Swipe/Touch events
        self.setSwipeEvents();
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        // Clear all intervals
        countdownIntervals.forEach((interval) => clearInterval(interval));
        countdownIntervals = [];

        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
            autoSlideInterval = null;
        }

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCampaign = () => {
        self.buildCSS();
        self.buildHTML();
        self.startCountdowns();
    };

    self.buildCSS = () => {
        const { wrapper, slider, slide, countdown, timeBox, message, button, closeButton, active } = selectors;

        const customStyle = `
            ${ wrapper } {
                position: relative;
                width: 100%;
                height: 60px;
                z-index: 999;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                overflow: hidden;
                background: #000000;
            }
            
            ${ slider } {
                display: flex;
                width: 300%;
                height: 100%;
                transition: transform 0.3s ease-out;
            }
            
            ${ slider }.dragging {
                transition: none;
            }
            
            ${ slide } {
                width: 33.333%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 0 50px;
                position: relative;
            }
            
            ${ countdown } {
                display: flex;
                gap: 6px;
                align-items: center;
                padding: 0 50px;
            }
            
            ${ timeBox } {
                background: #ffffff;
                border-radius: 4px;
                padding: 8px 12px;
                text-align: center;
                min-width: 50px;
                color: #000000;
                font-weight: bold;
                font-size: 16px;
                line-height: 1;
            }
            
            ${ timeBox } .label {
                font-size: 10px;
                font-weight: normal;
                margin-top: 2px;
                text-transform: uppercase;
            }
            
            ${ message } {
                flex: 0.8;
                text-align: center;
                font-weight: bold;
                font-size: 13px;
                padding: 0 15px;
                max-width: 300px;
            }
            
            ${ button } {
                background: #ffffff;
                color: #000000;
                border: none;
                border-radius: 18px;
                width: 98px;
                height: 36px;
                font-weight: bold;
                cursor: pointer;
                font-size: 12px;
                transition: background-color 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
                margin-right: 30px;
            }
            
            ${ button }:hover {
                background: #f0f0f0;
            }
            
            ${ closeButton } {
                position: absolute;
                top: 10px;
                right: 15px;
                background: none;
                border: none;
                color: #ffffff;
                font-size: 18px;
                cursor: pointer;
                font-weight: bold;
                opacity: 0.7;
                transition: opacity 0.3s ease;
            }
            
            ${ closeButton }:hover {
                opacity: 1;
            }
            
            @media (max-width: 768px) {
                ${ wrapper } {
                    height: auto;
                    position: relative;
                    padding: 20px;
                }
                
                ${ slider } {
                    height: auto;
                }
                
                ${ slide } {
                    flex-direction: column;
                    padding: 20px;
                    gap: 15px;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    height: auto;
                    min-height: 200px;
                }
                
                ${ countdown } {
                    order: 1;
                    padding: 0;
                    gap: 6px;
                    justify-content: center;
                }
                
                ${ message } {
                    order: 2;
                    font-size: 14px;
                    padding: 0;
                    margin: 0;
                    max-width: none;
                    flex: none;
                }
                
                ${ button } {
                    order: 3;
                    width: 120px;
                    height: 40px;
                    font-size: 12px;
                    margin-right: 0;
                    margin-top: 10px;
                }
                
                ${ timeBox } {
                    padding: 8px 12px;
                    min-width: 50px;
                    font-size: 16px;
                }
                
                ${ closeButton } {
                    top: 15px;
                    right: 20px;
                }
            }
        `;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, slider, slide, countdown, timeBox, message, button, closeButton, goal } = classes;

        let slidesHTML = '';

        config.slides.forEach((slideConfig) => {
            const labels = slideConfig.countdownLabels;

            slidesHTML += `
                <div class="${ slide }" data-slide-id="${ slideConfig.id }" style="background-color: ${ slideConfig.backgroundColor }; color: ${ slideConfig.textColor };">
                    ${ config.showCloseButton ? `<button class="${ closeButton }">${ config.closeButtonText }</button>` : '' }
                    
                    <div class="${ countdown }">
                        <div class="${ timeBox }">
                            <div class="days">00</div>
                            <div class="label">${ labels.days }</div>
                        </div>
                        <div class="${ timeBox }">
                            <div class="hours">00</div>
                            <div class="label">${ labels.hours }</div>
                        </div>
                        <div class="${ timeBox }">
                            <div class="minutes">00</div>
                            <div class="label">${ labels.minutes }</div>
                        </div>
                        <div class="${ timeBox }">
                            <div class="seconds">00</div>
                            <div class="label">${ labels.seconds }</div>
                        </div>
                    </div>
                    
                    <div class="${ message }">
                        ${ slideConfig.message }
                    </div>
                    
                    <button class="${ button }" data-slide-id="${ slideConfig.id }">
                        ${ slideConfig.buttonText }
                    </button>
                </div>
            `;
        });

        const outerHtml = `
            <div class="${ wrapper } ${ goal }">
                <div class="${ slider }">
                    ${ slidesHTML }
                </div>
            </div>
        `;

        Insider.dom(selectors.appendLocation).after(outerHtml);
    };

    self.startCountdowns = () => {
        config.slides.forEach((slideConfig, index) => {
            self.startCountdown(index, slideConfig.endDate);
        });
    };

    self.startCountdown = (slideIndex, endDateString) => {
        const slide = Insider.dom(selectors.slide).eq(slideIndex);
        const daysEl = slide.find('.days');
        const hoursEl = slide.find('.hours');
        const minutesEl = slide.find('.minutes');
        const secondsEl = slide.find('.seconds');

        const updateCountdown = () => {
            const now = new Date();
            const endDate = new Date(endDateString);
            const timeLeft = Math.max(0, Math.floor((endDate - now) / 1000));

            const days = Math.floor(timeLeft / (24 * 3600));
            const hours = Math.floor((timeLeft % (24 * 3600)) / 3600);
            const minutes = Math.floor((timeLeft % 3600) / 60);
            const seconds = timeLeft % 60;

            daysEl.text(days.toString().padStart(2, '0'));
            hoursEl.text(hours.toString().padStart(2, '0'));
            minutesEl.text(minutes.toString().padStart(2, '0'));
            secondsEl.text(seconds.toString().padStart(2, '0'));

            if (timeLeft <= 0 || days <= 0) {
                clearInterval(countdownIntervals[slideIndex]);
                // Countdown bittiğinde veya gün 0'a düştüğünde slide'ı gizle
                slide.fadeOut();
            }
        };

        // İlk güncelleme
        updateCountdown();

        // Her saniye güncelle
        countdownIntervals[slideIndex] = setInterval(updateCountdown, 1000);
    };

    self.setSwipeEvents = () => {
        const { wrapper, slider } = selectors;

        // Mouse events with Insider event manager
        Insider.eventManager.on(`mousedown.swipe:start:${ variationId }`, wrapper, (e) => {
            isDragging = true;
            startX = e.clientX;
            startTranslateX = -currentSlideIndex * 33.333;
            Insider.dom(wrapper).css('cursor', 'grabbing');
            Insider.dom(slider).addClass('dragging');
            e.preventDefault();
        });

        Insider.eventManager.on(`mousemove.swipe:drag:${ variationId }`, wrapper, Insider.fns.throttle((e) => {
            if (!isDragging) {
                return;
            }

            currentX = e.clientX;
            const diffX = currentX - startX;
            const newTranslateX = startTranslateX + (diffX / window.innerWidth) * 100;

            // Allow infinite scrolling
            const clampedTranslate = newTranslateX;

            Insider.dom(slider).css('transform', `translateX(${ clampedTranslate }%)`);
        }, 16)); // 60fps throttle

        Insider.eventManager.on(`mouseup.swipe:end:${ variationId }`, wrapper, () => {
            if (!isDragging) {
                return;
            }

            isDragging = false;
            Insider.dom(wrapper).css('cursor', 'grab');
            Insider.dom(slider).removeClass('dragging');

            const diffX = currentX - startX;
            const threshold = 50; // Minimum drag distance to change slide

            if (Math.abs(diffX) > threshold) {
                if (diffX > 0) {
                    self.prevSlide();
                } else if (diffX < 0) {
                    self.nextSlide();
                } else {
                    self.goToSlide(currentSlideIndex);
                }
            } else {
                self.goToSlide(currentSlideIndex);
            }
        });

        Insider.eventManager.on(`mouseleave.swipe:leave:${ variationId }`, wrapper, () => {
            if (isDragging) {
                isDragging = false;
                Insider.dom(wrapper).css('cursor', 'grab');
                Insider.dom(slider).removeClass('dragging');
                self.goToSlide(currentSlideIndex);
            }
        });

        // Touch events with Insider event manager
        Insider.eventManager.on(`touchstart.swipe:touch:start:${ variationId }`, wrapper, (e) => {
            isDragging = true;
            startX = e.touches[0].clientX;
            startTranslateX = -currentSlideIndex * 33.333;
            Insider.dom(slider).addClass('dragging');
            e.preventDefault();
        });

        Insider.eventManager.on(`touchmove.swipe:touch:drag:${ variationId }`, wrapper, Insider.fns.throttle((e) => {
            if (!isDragging) {
                return;
            }

            currentX = e.touches[0].clientX;
            const diffX = currentX - startX;
            const newTranslateX = startTranslateX + (diffX / window.innerWidth) * 100;

            // Allow infinite scrolling
            const clampedTranslate = newTranslateX;

            Insider.dom(slider).css('transform', `translateX(${ clampedTranslate }%)`);
            e.preventDefault();
        }, 16)); // 60fps throttle

        Insider.eventManager.on(`touchend.swipe:touch:end:${ variationId }`, wrapper, () => {
            if (!isDragging) {
                return;
            }

            isDragging = false;
            Insider.dom(slider).removeClass('dragging');

            const diffX = currentX - startX;
            const threshold = 50;

            if (Math.abs(diffX) > threshold) {
                if (diffX > 0) {
                    self.prevSlide();
                } else if (diffX < 0) {
                    self.nextSlide();
                } else {
                    self.goToSlide(currentSlideIndex);
                }
            } else {
                self.goToSlide(currentSlideIndex);
            }
        });

        // Set initial cursor
        Insider.dom(wrapper).css('cursor', 'grab');
    };

    self.nextSlide = () => {
        currentSlideIndex = (currentSlideIndex + 1) % config.slides.length;
        self.goToSlide(currentSlideIndex);
    };

    self.prevSlide = () => {
        currentSlideIndex = currentSlideIndex === 0 ? config.slides.length - 1 : currentSlideIndex - 1;
        self.goToSlide(currentSlideIndex);
    };

    self.goToSlide = (index) => {
        const slider = Insider.dom(selectors.slider);
        const translateX = -index * 33.333;

        slider.css('transform', `translateX(${ translateX }%)`);
        currentSlideIndex = index;
    };

    return self.init();
})({});
/* OPT-208427 END */
