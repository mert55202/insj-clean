/* OPT-136515 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 917 : 895;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        activeSlide: `ins-active-slide-${ variationId }`,
        prevSlide: `ins-prev-slide-${ variationId }`,
        pointerEvents: `ins-pointer-event-${ variationId }`,
        productFilter: `ins-product-filter-${ variationId }`,
        filterLink: `ins-filter-link-${ variationId }`,
        transition: `ins-transition-${ variationId }`,
        filtersWrapper: `ins-filters-wrapper-${ variationId }`,
        sliderSlide: `ins-slider-slide-${ variationId }`,
        sliderWrapper: `ins-slider-wrapper-${ variationId }`,
        slider: `ins-slider-${ variationId }`,
        prevButton: `ins-prev-button-${ variationId }`,
        nextButton: `ins-next-button-${ variationId }`,
        displayNone: `ins-display-none-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        prevButtonNative: 'button[class*=product-list-quick-filters_prevBtn]',
        nextButtonNative: 'button[class*=product-list-quick-filters_nextBtn]',
        nativeFilter: `${ isMobile ? 'a[class*=product-list-quick-filters_item]' : '[class*=product-list-quick-filters_root]' }`,
        appendLocation: `${ isMobile ? '#scrollWrapper' : 'div[class*=product-list_header]' }`,
    });

    const filterList = [
        {
            ID: 22570,
            ValueText: 'Bel Çantası',
        },
        {
            ID: 27824,
            ValueText: 'Çanta İçi Düzenleyici',
        },
        {
            ID: 38338,
            ValueText: 'Çapraz Çanta',
        },
        {
            ID: 21117,
            ValueText: 'Cüzdan',
        },
        {
            ID: 19784,
            ValueText: 'El Çantası',
        },
        {
            ID: 20904,
            ValueText: 'Evrak Çantası',
        },
        {
            ID: 21152,
            ValueText: 'Kartlık',
        },
        {
            ID: 21257,
            ValueText: 'Laptop Çantası',
        },
        {
            ID: 26483,
            ValueText: 'Omuz Çantası',
        },
        {
            ID: 26122,
            ValueText: 'Pasaportluk',
        },
        {
            ID: 21918,
            ValueText: 'Plaj Çantası',
        },
        {
            ID: 21514,
            ValueText: 'Portföy',
        },
        {
            ID: 21591,
            ValueText: 'Portföy Çanta',
        },
        {
            ID: 22319,
            ValueText: 'Postacı Çantası',
        },
        {
            ID: 19825,
            ValueText: 'Sırt Çantası',
        },
        {
            ID: 362065,
            ValueText: 'Telefon Çantası',
        },
        {
            ID: 38322,
            ValueText: 'Telefon Kılıfı',
        },
        {
            ID: 22832,
            ValueText: 'Torba Çanta',
        },
        {
            ID: 22144,
            ValueText: 'Tote Çanta',
        }
    ];
    let filtersWidth = 0;
    let $sliderWrapper;
    let $sliderSlide;

    self.init = () => {
        if (variationId) {
            self.reset();

            if (Insider.fns.hasParameter('kadin-canta-c-1005')) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    Insider.fns.onElementLoaded(selectors.nativeFilter, () => {
                        self.setCss();
                        self.buildHtml();
                        self.calculateFilterWidth();
                        self.setEvents();
                    }).listen();
                }

                Insider.dom(selectors.nativeFilter).exists() && Insider.campaign.custom.show(variationId);
            }
        }
    };

    self.reset = () => {
        const { filtersWrapper, style } = selectors;

        Insider.dom(`${ filtersWrapper }, ${ style }`).remove();
    };

    self.setCss = () => {
        const { sliderSlide, filterLink, pointerEvents, displayNone, slider, sliderWrapper, transition,
            filtersWrapper } = selectors;

        let style =
        `${ sliderSlide } {
            width: auto!important;
            padding: 6px 20px;
        }
        ${ filterLink } {
            font-size: 14px;
            line-height: 20px;
            white-space: nowrap;
            position: relative;
            font-weight: 500;
            color: #2b2b38;
            ${ isMobile ? `
            padding-right: 32px;
            line-height: 38px;
            font-size: 14px;
            font-weight: 400;` : '' }
        }
        ${ pointerEvents } {
            pointer-events: none !important;
            color: rgba(16, 16, 16, 0.3) !important;
        }
        ${ displayNone } {
            display: none !important;
        }
        ${ slider } {
            margin-left: auto;
            margin-right: auto;
            position: relative;
            overflow: hidden;
            list-style: none;
            padding: 0;
            z-index: 1;
            touch-action: pan-y;
        }
        ${ sliderWrapper } {
            position: relative;
            width: 100%;
            height: 100%;
            z-index: 1;
            display: flex;
            transition-property: transform;
            box-sizing: content-box;
        }
        ${ transition } {
            transition: all 0.25s ease-in-out 0s;
        }
        ${ filtersWrapper } #scrollWrapper {
            width: 92% !important;
        }`;

        if (!isMobile) {
            style +=
            `${ filterLink }:hover {
                border-bottom: 1px solid #2b2b38;
            }`;
        }

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('body');
    };

    self.buildHtml = () => {
        const { join, filterLink, displayNone, filtersWrapper, slider, sliderWrapper, nextButton, pointerEvents,
            prevButton, sliderSlide, activeSlide } = classes;
        const { appendLocation, nativeFilter, prevButtonNative, nextButtonNative } = selectors;

        if (isMobile) {
            Insider.dom(nativeFilter).addClass(displayNone);

            filterList.forEach((filter) => {
                const filterHtml =
                `<a class="${ filterLink } ${ join }">${ filter.ValueText || '' }</a>`;

                Insider.dom(appendLocation).append(filterHtml);
            });
        } else {
            const $nativeFilter = Insider.dom(nativeFilter);
            const clonedFilters = $nativeFilter.clone();

            $nativeFilter.addClass(displayNone);
            clonedFilters.removeClass(displayNone);

            clonedFilters.addClass(`${ filtersWrapper } ${ join }`);
            clonedFilters.find('.swiper')
                .removeClass('swiper swiper-initialized swiper-horizontal swiper-pointer-events').addClass(slider);
            clonedFilters.find('.swiper-wrapper').removeClass('swiper-wrapper').addClass(sliderWrapper);
            clonedFilters.find('.swiper-slide').remove();
            clonedFilters.find(prevButtonNative).removeClass('swiper-button-disabled')
                .addClass(`${ pointerEvents } ${ prevButton }`).removeAttr('disabled');
            clonedFilters.find(nextButtonNative).removeClass('swiper-button-disabled')
                .addClass(nextButton).removeAttr('disabled');
            clonedFilters.find(nextButtonNative).addClass(nextButton);

            filterList.forEach((filter) => {
                const filterHtml =
                `<div class="${ sliderSlide } ${ join }">
                    <a class="${ filterLink }">${ filter.ValueText || '' }</a>
                </div>`;

                clonedFilters.find(selectors.sliderWrapper).append(filterHtml);
            });

            clonedFilters.find(`${ selectors.sliderSlide }:first`).addClass(activeSlide);

            Insider.dom(appendLocation).after(clonedFilters);
        }
    };

    self.calculateFilterWidth = () => {
        filtersWidth = 0;

        Insider.dom(selectors.sliderSlide).accessNodes((element) => {
            filtersWidth += Insider.dom(element).getNode(0).offsetWidth;
        });
    };

    self.setEvents = () => {
        const { prevButton, nextButton, sliderWrapper, sliderSlide, filterLink, activeSlide, prevSlide } = selectors;
        const { pointerEvents, transition } = classes;
        let clicked = false;

        $sliderSlide = Insider.dom(sliderSlide);

        if (isMobile) {
            let startCoordinates = '';

            Insider.eventManager.once(`touchstart.slide:item-${ variationId }`, filterLink, (event) => {
                startCoordinates = `${ event.touches[0].clientX }, ${ event.touches[0].clientY }`;
            });

            Insider.eventManager.once(`touchend.slide:item-${ variationId }`, filterLink, (event) => {
                const endCoordinates = `${ event.changedTouches[0].clientX }, ${ event.changedTouches[0].clientY }`;

                if (startCoordinates === endCoordinates) {
                    self.setButtonGoals(event.target.textContent || '');
                    self.searchFilter(event.target.textContent || '');
                }
            });
        } else {
            let startCoordinates = '';

            Insider.eventManager.once(`mousedown.slide:item-${ variationId }`, filterLink, (event) => {
                startCoordinates = `${ event.clientX }, ${ event.clientY }`;
            });

            Insider.eventManager.once(`mouseup.slide:item-${ variationId }`, filterLink, (event) => {
                const endCoordinates = `${ event.clientX }, ${ event.clientY }`;

                if (startCoordinates === endCoordinates) {
                    self.setButtonGoals(event.target.textContent || '');
                    self.searchFilter(event.target.textContent || '');
                    clicked = true;
                }
            });

            Insider.eventManager.once(`mousedown.close:button:${ variationId }`, sliderWrapper, (event) => {
                $sliderWrapper = Insider.dom(sliderWrapper);firstX
                $sliderWrapper.removeClass(transition);
                const firstX = event.clientX;
                let currentTransform =  self.getTransform();

                Insider.eventManager.once(`mousemove.close:button:${ variationId }`, window, (e) => {
                    e.preventDefault();

                    self.setTransform(currentTransform + e.clientX - firstX);
                });

                Insider.eventManager.once(`mouseup.close:button:${ variationId }`, window, () => {
                    Insider.eventManager.off(`mousemove.close:button:${ variationId }`, window);
                    Insider.eventManager.off(`mouseup.close:button:${ variationId }`, window);
                    $sliderWrapper = Insider.dom(sliderWrapper);
                    $sliderWrapper.addClass(transition);

                    const $prevButton =  Insider.dom(prevButton);
                    const $nextButton =  Insider.dom(nextButton);

                    currentTransform = self.getTransform();

                    const swiperContainerWidth = (Insider.dom('#scrollWrapper').getNode(0) || {})
                        .offsetWidth || 0;

                    if (currentTransform > 0) {
                        self.setTransform(0);

                        $prevButton.addClass(pointerEvents);
                    } else if (-currentTransform > filtersWidth - swiperContainerWidth) {
                        self.setTransform(-filtersWidth + swiperContainerWidth);

                        $nextButton.addClass(pointerEvents);
                    } else {
                        !clicked && self.detectActiveSlide(currentTransform);

                        $prevButton.removeClass(pointerEvents);
                        $nextButton.removeClass(pointerEvents);
                    }
                });
            });

            Insider.eventManager.once(`click.next:button:${ variationId }`, nextButton, () => {
                $sliderWrapper = Insider.dom(sliderWrapper);
                $sliderWrapper.addClass(transition);
                const $prevButton =  Insider.dom(prevButton);
                const $nextButton =  Insider.dom(nextButton);
                const currentTransform =  self.getTransform();
                const $activeSlide = Insider.dom(activeSlide);
                const activeSlideWidth = (Insider.dom(activeSlide).getNode(0) || {}).offsetWidth || 0;
                const swiperContainerWidth = (Insider.dom('#scrollWrapper').getNode(0) || {})
                    .offsetWidth || 0;
                const nextSLideWidth = (Insider.dom(`${ sliderSlide }:eq(${ $activeSlide.index() + 1 })`)
                    .getNode(0) || {}).offsetWidth || 0;

                $prevButton.removeClass(pointerEvents);

                if ((filtersWidth + (currentTransform - nextSLideWidth)) > swiperContainerWidth) {
                    self.setTransform(currentTransform - activeSlideWidth);
                    $sliderSlide.removeClass(classes.prevSlide);
                    $activeSlide.removeClass(classes.activeSlide).addClass(classes.prevSlide);
                    Insider.dom(`${ sliderSlide }:eq(${ $activeSlide.index() + 1 })`)
                        .addClass(classes.activeSlide);
                } else {
                    self.setTransform(-filtersWidth + swiperContainerWidth);
                    $nextButton.addClass(pointerEvents);
                }
            });

            Insider.eventManager.once(`click.prev:button:${ variationId }`, prevButton, () => {
                const currentTransform = self.getTransform();
                const $prevButton =  Insider.dom(prevButton);
                const $nextButton =  Insider.dom(nextButton);

                $sliderWrapper = Insider.dom(sliderWrapper);
                $sliderWrapper.addClass(transition);
                const $prevSlide = Insider.dom(prevSlide);
                const prevSlideWidth = ($prevSlide.getNode(0) || {}).offsetWidth || 0;

                $nextButton.removeClass(pointerEvents);

                if ((currentTransform - prevSlideWidth) < 0) {
                    self.setTransform(currentTransform + prevSlideWidth);
                    $sliderSlide.removeClass(classes.activeSlide);
                    $prevSlide.removeClass(classes.prevSlide).addClass(classes.activeSlide);
                    Insider.dom(`${ sliderSlide }:eq(${ $prevSlide.index() - 1 })`)
                        .addClass(classes.prevSlide);

                    self.detectActiveSlide(currentTransform);
                } else {
                    self.setTransform(0);
                    $prevButton.addClass(pointerEvents);
                }
            });
        }
    };

    self.setButtonGoals = (clickedFilter) => {
        const goalId = {
            'Çanta İçi Düzenleyici': 158,
            'Cüzdan': 132,
            'Bel Çantası': 129,
            'Çapraz Çanta': 131,
            'El Çantası': 133,
            'Evrak Çantası': 134,
            'Hobo Çanta': 149,
            'Kartlık': 135,
            'Laptop Çantası': 136,
            'Omuz Çantası': 137,
            'Pasaportluk': 138,
            'Plaj Çantası': 139,
            'Portföy': 140,
            'Portföy Çanta': 141,
            'Postacı Çantası': 142,
            'Sırt Çantası': 143,
            'Telefon Çantası': 144,
            'Telefon Kılıfı': 145,
            'Torba Çanta': 146,
            'Tote Çanta': 147
        }[clickedFilter] || 0;

        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            !!goalId && Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
        }
    };

    self.searchFilter = (filterText) => {
        const clickedFilter = filterList.find((filter) =>
            filter.ValueText === filterText);

        let url = window.location.href;

        if (url.includes('FilterIDList')) {
            const prevFilters = url.substring(
                url.indexOf('FilterIDList=') + 13,
                url.lastIndexOf('&') === -1 ? url.length : url.lastIndexOf('&')
            );

            const newFilters = `${ prevFilters }%3B${ clickedFilter.ID }`;

            url = url.replace(`FilterIDList=${ prevFilters }`, `FilterIDList=${ newFilters }&`);

            window.location.href = url;
        } else {
            window.location.href = `${ url }${ url.includes('?') ? '&' : '?' }FilterIDList=${ clickedFilter.ID }`;
        }
    };

    self.getTransform = () => Number($sliderWrapper.css('transform').substring(
        $sliderWrapper.css('transform').indexOf('(') + 1,
        $sliderWrapper.css('transform').lastIndexOf(')')
    ).split(',')[4] || 0);

    self.setTransform = (amount) => {
        $sliderWrapper.css('transform', `translate3d(${ amount }px, 0px, 0px)`, 'important');
    };

    self.detectActiveSlide = (transform) => {
        const { activeSlide, prevSlide, pointerEvents } = classes;
        const { sliderSlide, prevButton } = selectors;
        let count = 0;
        let activeIndex = 0;

        for (let index = 0; index < $sliderSlide.length; index++) {
            if (count < -transform) {
                count += (Insider.dom(`${ sliderSlide }:eq(${ index })`).getNode(0) || {}).offsetWidth || 0;

                activeIndex = index;
            }
        }

        $sliderSlide.removeClass(`${ activeSlide } ${ prevSlide }`);

        Insider.dom(`${ sliderSlide }:eq(${ activeIndex })`).addClass(activeSlide);
        Insider.dom(`${ sliderSlide }:eq(${ activeIndex - 1 })`).addClass(prevSlide);

        activeIndex === 0 && Insider.dom(prevButton).addClass(pointerEvents);

        count -= (Insider.dom(`${ sliderSlide }:eq(${ activeIndex })`).getNode(0) || {}).offsetWidth || 0;
        self.setTransform(-count);
    };

    self.init();
})({});

false;
/* OPT-136515 END */