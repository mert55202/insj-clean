/* OPT-136515 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 896 : 895;

    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        swiperSlide: 'swiper-slide',
        swiperWrapper: 'swiper-wrapper',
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
        displayNone: `ins-display-none-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        prevButton: 'button[class*=product-list-quick-filters_prevBtn]',
        nextButton: 'button[class*=product-list-quick-filters_nextBtn]',
        mobileNativeFilter: 'a[class*=product-list-quick-filters_item]',
        mobileAppendLocation: '#scrollWrapper',
        desktopNativeFilter: '[class*=product-list-quick-filters_root]',
        desktopAppendLocation: 'div[class*=product-list_header]'
    });

    let filterList;
    let filtersWidth = 0;
    let $sliderWrapper;

    self.init = () => {
        //if (variationId) {
    //if (!Insider.campaign.isControlGroup(variationId)) {
        self.reset();
        self.getFilterList();
        self.setCss();
        self.buildHtml();
        self.calculateFilterWidth();
        self.setEvents();
        //self.buildHtml();
    //}
        //}
    };

    self.reset = () => {
        const { productFilter, style } = selectors;

        Insider.dom(`${ productFilter }, ${ style }`).remove();
    };

    self.getFilterList = () => {
        filterList = (((((((((Insider.fns.parse(Insider.dom('#__NEXT_DATA__').html()) || {}).props || {})
            .pageProps || {}).initialState || {}).products || {}).fetch || {}).data || {}).Filters || [])
            .find((section) => section.DisplayName === 'Ürün Çeşidi') || {}).Attributes || [];
    };

    self.buildHtml = () => {
        const { productFilter, join, filterLink } = classes;

        if (isMobile) {
            Insider.dom(selectors.mobileNativeFilter).addClass(classes.displayNone);
            filterList.forEach((filter) => {
                const filterHtml =
                `<a class="${ filterLink } ${ join }">${ filter.ValueText || '' }</a>`;

                Insider.dom(selectors.mobileAppendLocation).append(filterHtml);
            });
        } else {
            const clonedFilters = Insider.dom(selectors.desktopNativeFilter).clone();

            clonedFilters.addClass(`${ classes.filtersWrapper } ${ join }`);
            clonedFilters.find('.swiper').removeClass('swiper swiper-initialized swiper-horizontal swiper-pointer-events')
                .addClass(classes.slider);
            clonedFilters.find('.swiper-wrapper').removeClass('swiper-wrapper').addClass(classes.sliderWrapper);
            clonedFilters.find('.swiper-slide').remove();
            clonedFilters.find(selectors.prevButton).removeClass('swiper-button-disabled').addClass(classes.pointerEvents).removeAttr('disabled')

            filterList.forEach((filter) => {
                const filterHtml =
                `<div class="${ classes.sliderSlide } ${ productFilter } ${ join }">
                    <a class="${ filterLink }">${ filter.ValueText || '' }</a>
                </div>`;

                clonedFilters.find(selectors.sliderWrapper).append(filterHtml);
            });

            clonedFilters.find(`${ selectors.sliderSlide }:first`).addClass(classes.activeSlide);

            Insider.dom(selectors.desktopAppendLocation).after(clonedFilters);
        }
    };

    self.setEvents = () => {
        if (isMobile) {
            let startCoordinates = '';

            Insider.eventManager.once(`touchstart.slide:item-${ variationId }`, selectors.sliderSlide, (event) => {
                startCoordinates = `${ event.touches[0].clientX }, ${ event.touches[0].clientY }`;
            });

            Insider.eventManager.once(`touchend.slide:item-${ variationId }`, selectors.sliderSlide, (event) => {
                const endCoordinates = `${ event.changedTouches[0].clientX }, ${ event.changedTouches[0].clientY }`;

                if (startCoordinates === endCoordinates) {
                    self.searchFilter(event.target.textContent || '');
                }
            });
        } else {
            let startCoordinates = '';

            Insider.eventManager.once(`mousedown.slide:item-${ variationId }`, selectors.filterLink, (event) => {
                startCoordinates = `${ event.clientX }, ${ event.clientY }`;
            });

            Insider.eventManager.once(`mouseup.slide:item-${ variationId }`, selectors.filterLink, (event) => {
                const endCoordinates = `${ event.clientX }, ${ event.clientY }`;

                if (startCoordinates === endCoordinates) {
                    self.searchFilter(event.target.textContent || '');
                }
            });
            /*Insider.eventManager.once(`click.product:filter:button:${ variationId }`, selectors.filterLink,
                (event) => {
                    console.log('tıkladın')
                    event.preventDefault();
                    self.searchFilter(event.target.textContent || '');
                });*/

            Insider.eventManager.once(`mousedown.close:button:${ variationId }`, selectors.sliderWrapper, (event) => {
                $sliderWrapper = Insider.dom(selectors.sliderWrapper);
                $sliderWrapper.removeClass(classes.transition);
                const firstX = event.clientX;
                let currentTransform = Number($sliderWrapper.css('transform').substring(
                    $sliderWrapper.css('transform').indexOf('(') + 1,
                    $sliderWrapper.css('transform').lastIndexOf(')')
                ).split(',')[4] || 0);

                Insider.eventManager.once(`mousemove.close:button:${ variationId }`, window, (e) => {
                    e.preventDefault();

                    $sliderWrapper.css('transform', `translate3d(${ currentTransform + e.clientX - firstX }px, 0px, 0px)`,
                        'important');
                });

                Insider.eventManager.once(`mouseup.close:button:${ variationId }`, window, () => {
                    Insider.eventManager.off(`mousemove.close:button:${ variationId }`, window);
                    Insider.eventManager.off(`mouseup.close:button:${ variationId }`, window);
                    $sliderWrapper.addClass(classes.transition);
                    currentTransform = Number($sliderWrapper.css('transform').substring(
                        $sliderWrapper.css('transform').indexOf('(') + 1,
                        $sliderWrapper.css('transform').lastIndexOf(')')
                    ).split(',')[4] || 0);

                    const swiperContainerWidth = (Insider.dom('#scrollWrapper').getNode(0) || {})
                        .offsetWidth || 0;

                    if (currentTransform > 0) {
                        $sliderWrapper.css('transform', `translate3d(${ 0 }px, 0px, 0px)`, 'important');
                        Insider.dom(`${ selectors.filtersWrapper } ${ selectors.prevButton }`).addClass(classes.pointerEvents);
                    } else if (-currentTransform > filtersWidth - swiperContainerWidth) {
                        $sliderWrapper.css('transform', `translate3d(${ -filtersWidth + swiperContainerWidth }px, 0px, 0px)`, 'important');
                        Insider.dom(`${ selectors.filtersWrapper } ${ selectors.nextButton }`).addClass(classes.pointerEvents);
                    } else {
                        self.detectActiveSlide(currentTransform);

                        Insider.dom(`${ selectors.filtersWrapper } ${ selectors.prevButton }`).removeClass(classes.pointerEvents);
                        Insider.dom(`${ selectors.filtersWrapper } ${ selectors.nextButton }`).removeClass(classes.pointerEvents);
                    }
                });
            });

            Insider.eventManager.once(`click.next:button:${ variationId }`,
                `${ selectors.filtersWrapper } ${ selectors.nextButton }`, () => {
                    $sliderWrapper = Insider.dom(selectors.sliderWrapper);
                    $sliderWrapper.addClass(classes.transition);

                    const currentTransform = Number($sliderWrapper.css('transform').substring(
                        $sliderWrapper.css('transform').indexOf('(') + 1,
                        $sliderWrapper.css('transform').lastIndexOf(')')
                    ).split(',')[4] || 0);

                    const $activeSlide = Insider.dom(selectors.activeSlide);
                    const activeSlideWidth = (Insider.dom(selectors.activeSlide).getNode(0) || {}).offsetWidth || 0;
                    const swiperContainerWidth = (Insider.dom('#scrollWrapper').getNode(0) || {})
                        .offsetWidth || 0;
                    const nextSLideWidth = (Insider.dom(`${ selectors.sliderSlide }:eq(${ $activeSlide.index() + 1 })`)
                        .getNode(0) || {}).offsetWidth || 0;

                    Insider.dom(`${ selectors.filtersWrapper } ${ selectors.prevButton }`).removeClass(classes.pointerEvents);

                    if ((filtersWidth + (currentTransform - nextSLideWidth)) > swiperContainerWidth) {
                        $sliderWrapper.css('transform', `translate3d(${ currentTransform - activeSlideWidth }px, 0px, 0px)`, 'important');

                        Insider.dom(selectors.sliderSlide).removeClass(classes.prevSlide);
                        $activeSlide.removeClass(classes.activeSlide).addClass(classes.prevSlide);
                        Insider.dom(`${ selectors.sliderSlide }:eq(${ $activeSlide.index() + 1 })`)
                            .addClass(classes.activeSlide);
                    } else {
                        $sliderWrapper.css('transform', `translate3d(${ -filtersWidth + swiperContainerWidth }px, 0px, 0px)`, 'important');
                        Insider.dom(`${ selectors.filtersWrapper } ${ selectors.nextButton }`).addClass(classes.pointerEvents);
                    }
                });

            Insider.eventManager.once(`click.prev:button:${ variationId }`,
                `${ selectors.filtersWrapper } ${ selectors.prevButton }`, () => {
                    const currentTransform = Number($sliderWrapper.css('transform').substring(
                        $sliderWrapper.css('transform').indexOf('(') + 1,
                        $sliderWrapper.css('transform').lastIndexOf(')')
                    ).split(',')[4] || 0);
                    
                    $sliderWrapper.addClass(classes.transition);
                    const $prevSlide = Insider.dom(selectors.prevSlide);
                    const prevSlideWidth = ($prevSlide.getNode(0) || {}).offsetWidth || 0;

                    Insider.dom(`${ selectors.filtersWrapper } ${ selectors.nextButton }`).removeClass(classes.pointerEvents);
                        debugger;
                    if ((currentTransform - prevSlideWidth) < 0) {
                        $sliderWrapper.css('transform', `translate3d(${ currentTransform + prevSlideWidth }px, 0px, 0px)`, 'important');

                        Insider.dom(selectors.sliderSlide).removeClass(classes.activeSlide);
                        $prevSlide.removeClass(classes.prevSlide).addClass(classes.activeSlide);
                        Insider.dom(`${ selectors.sliderSlide }:eq(${ $prevSlide.index() - 1 })`)
                            .addClass(classes.prevSlide);

                        self.detectActiveSlide(currentTransform);removeClass
                    } else {
                        $sliderWrapper.css('transform', `translate3d(${ 0 }px, 0px, 0px)`, 'important');
                        console.log('kafam güzel')
                        Insider.dom(`${ selectors.filtersWrapper } ${ selectors.prevButton }`).addClass(classes.pointerEvents);
                    }
                });
        }
    };

    self.detectActiveSlide = (transform) => {
        let count = 0;
        let activeIndex = 0;

        for (let index = 0; index < Insider.dom(`${ selectors.sliderSlide }`).length; index++) {
            if (count < -transform) {
                count += (Insider.dom(`${ selectors.sliderSlide }:eq(${ index })`).getNode(0) || {}).offsetWidth || 0;

                activeIndex = index;
            }
        }

        Insider.dom(`${ selectors.sliderSlide }`).removeClass(`${ classes.activeSlide } ${ classes.prevSlide }`);

        Insider.dom(`${ selectors.sliderSlide }:eq(${ activeIndex })`).addClass(classes.activeSlide);
        Insider.dom(`${ selectors.sliderSlide }:eq(${ activeIndex - 1 })`).addClass(classes.prevSlide);

        count -= (Insider.dom(`${ selectors.sliderSlide }:eq(${ activeIndex })`).getNode(0) || {}).offsetWidth || 0;
        $sliderWrapper.css('transform', `translate3d(${ -count }px, 0px, 0px)`, 'important');
    };

    self.calculateFilterWidth = () => {
        filtersWidth = 0;

        Insider.dom(selectors.sliderSlide).accessNodes((element) => {
            filtersWidth += Insider.dom(element).getNode(0).offsetWidth;
        });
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

    self.setButtonGoals = () => {

    };

    self.setCss = () => {
        const { productFilter, filterLink, pointerEvents, displayNone, slider, sliderWrapper, transition } = selectors;

        let style =
        `${ productFilter } {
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
        }`;

        if (!isMobile) {
            style +=
            `${ filterLink }:hover {
                border-bottom: 1px solid #2b2b38;
            }`;
        }

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('body');
    };

    self.init();
})({});

false;
/* OPT-136515 END */