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
        acceptButton: `ins-accept-button-${ variationId }`,
        declineButton: `ins-decline-button-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        prevButton: 'button[class*=product-list-quick-filters_prevBtn]',
        nextButton: 'button[class*=product-list-quick-filters_nextBtn]'
    });

    const goalIds = {

    };

    let filterList;
    let filtersWidth = 0;

    self.init = () => {
        //if (variationId) {
            //if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.getFilterList();
                self.setCss();
                self.calculateFilterWidth();
                self.setEvents();
                //!isMobile && self.setMutationObserver();
                //self.buildHtml();
            //}
        //}
    };

    self.reset = () => {
        const { productFilter, style } = selectors;

        Insider.dom(`${ productFilter }, ${ style }`).remove();
    };

    self.getFilterList = () => {
        const { swiperSlide, productFilter, join, filterLink, activeSlide } = classes;

        Insider.dom('.swiper-slide').remove();
        Insider.dom('#scrollWrapper > a').remove();

        filterList = (((((((((Insider.fns.parse(Insider.dom('#__NEXT_DATA__').html()) || {}).props || {})
            .pageProps || {}).initialState || {}).products || {}).fetch || {}).data || {}).Filters || [])
            .find((section) => section.DisplayName === 'Ürün Çeşidi') || {}).Attributes || [];

        filterList.forEach((filter) => {
            if (isMobile) {
                const filterHtml =
                `<a class="${ filterLink }">${ filter.ValueText || '' }</a>`;

                Insider.dom('#scrollWrapper').append(filterHtml);
            } else {
                const filterHtml =
                `<div class="${ swiperSlide } ${ productFilter } ${ join }">
                    <a class="${ filterLink }">${ filter.ValueText || '' }</a>
                </div>`;

                Insider.dom('.swiper-wrapper').append(filterHtml);
            }
        });

        Insider.dom(`${ selectors.productFilter }:first`).addClass(activeSlide);
    };

    self.calculateFilterWidth = () => {
        filtersWidth = 0;

        Insider.dom(selectors.productFilter).accessNodes((element) => {
            filtersWidth += Insider.dom(element).nodes[0].offsetWidth;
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

    self.setEvents = () => {
        const eventType = isMobile ? 'touchend' : 'click';
        const { activeSlide, productFilter, nextButton, filterLink, prevButton } = selectors;
        const { prevSlide, pointerEvents } = classes;

        if (isMobile) {
            let startCoordinates = '';

            Insider.eventManager.once(`touchstart.slide:item-${ variationId }`, '.product-list-quick-filters_wrapper__atOJl', (event) => {
                startCoordinates = `${ event.touches[0].clientX }, ${ event.touches[0].clientY }`;
            });

            Insider.eventManager.once(`touchend.slide:item-${ variationId }`, '.product-list-quick-filters_wrapper__atOJl', (event) => {
                const endCoordinates = `${ event.changedTouches[0].clientX }, ${ event.changedTouches[0].clientY }`;

                if (startCoordinates === endCoordinates) {
                    self.searchFilter(event.target.textContent || '');
                }
            });
        } else {
            Insider.eventManager.once(`click.product:filter:button:${ variationId }`, filterLink,
                (event) => {
                    self.searchFilter(event.target.textContent || '');
                });
        }

        Insider.eventManager.once(`${ eventType }.product:next:button:${ variationId }`, nextButton, () => {
            //Insider.__external.mutationObserver132844 && Insider.__external.mutationObserver132844.disconnect();
            const $activeSlide = Insider.dom(activeSlide);
            const activeSlideWidth = $activeSlide.exists() ? ($activeSlide.getNode(0) || {}).offsetWidth || 0 : 0;
            const nextSLideWidth = (Insider.dom(`${ productFilter }:eq(${ $activeSlide.index() + 1 })`)
                .getNode(0) || {}).offsetWidth || 0;
            const $swiperWrapper = Insider.dom('.swiper-wrapper');
            const swiperContainerWidth = (Insider.dom('#scrollWrapper').getNode(0) || {})
                .offsetWidth || 0;
            const currentTransform = Number($swiperWrapper.css('transform').substring(
                $swiperWrapper.css('transform').indexOf('(') + 1,
                $swiperWrapper.css('transform').lastIndexOf(')')
            ).split(',')[4]);

            let count = 0;

            for (let index = 0; index < $activeSlide.index(); index++) {
                count += (Insider.dom(`${ selectors.productFilter }:eq(${ index })`).getNode(0) || {})
                    .offsetWidth || 0;
            }

            if ((filtersWidth + (currentTransform - activeSlideWidth - nextSLideWidth)) > swiperContainerWidth) {
                $swiperWrapper.css('transform', `translate3d(${ -count }px, 0px, 0px)`,
                    'important');

                Insider.dom(productFilter).removeClass(classes.activeSlide).removeClass(prevSlide);
                Insider.dom(`${ productFilter }:eq(${ $activeSlide.index() + 1 })`)
                    .addClass(classes.activeSlide);
                Insider.dom(`${ productFilter }:eq(${ $activeSlide.index() })`).addClass(prevSlide);
                Insider.dom(nextButton).removeClass(pointerEvents);
            } else {
                Insider.dom(productFilter).removeClass(classes.activeSlide).removeClass(prevSlide);
                Insider.dom(`${ productFilter }:eq(${ $activeSlide.index() + 1 })`)
                    .addClass(classes.activeSlide);
                Insider.dom(`${ productFilter }:eq(${ $activeSlide.index() })`)
                    .addClass(prevSlide);
                $swiperWrapper.css('transform', `translate3d(${ swiperContainerWidth - filtersWidth }px, 0px, 0px)`,
                    'important');
                Insider.dom(nextButton).addClass(pointerEvents);
            }

            //self.setMutationObserver();
        });

        Insider.eventManager.once(`${ eventType }.product:prev:button:${ variationId }`, prevButton, () => {
            //Insider.__external.mutationObserver132844 && Insider.__external.mutationObserver132844.disconnect();

            const $activeSlide = Insider.dom(activeSlide);
            const $prevSlide = Insider.dom(selectors.prevSlide);
            const prevSlideWidth = $prevSlide.exists() ? ($prevSlide.getNode(0) || {}).offsetWidth || 0 : 0;
            const $swiperWrapper = Insider.dom('.swiper-wrapper');
            const currentTransform = Number($swiperWrapper.css('transform').substring(
                $swiperWrapper.css('transform').indexOf('(') + 1,
                $swiperWrapper.css('transform').lastIndexOf(')')
            ).split(',')[4]);
            const $prevButton = Insider.dom(prevButton);

            $prevButton.removeClass('swiper-button-disabled').removeAttr('disabled');

            if (Insider.dom(nextButton).hasClass(pointerEvents)) {
                const activeIndex = $activeSlide.index();
                let offsetWidth = 0;

                for (let index = 0; index < activeIndex; index++) {
                    offsetWidth += (Insider.dom(`${ productFilter }:eq(${ index })`).getNode(0) || {})
                        .offsetWidth || 0;
                }

                $swiperWrapper.css('transform', `translate3d(${ -offsetWidth }px, 0px, 0px)`, 'important');

                Insider.dom(nextButton).removeClass(pointerEvents);
            } else if (currentTransform < -2) {
                $swiperWrapper.css('transform', `translate3d(${ currentTransform + prevSlideWidth }px, 0px, 0px)`,
                    'important');

                Insider.dom(productFilter).removeClass(classes.activeSlide).removeClass(prevSlide);
                Insider.dom(`${ productFilter }:eq(${ $activeSlide.index() - 1 })`)
                    .addClass(classes.activeSlide);
                Insider.dom(`${ productFilter }:eq(${ $activeSlide.index() - 2 })`)
                    .addClass(classes.prevSlide);
                $prevButton.removeClass(pointerEvents);
            } else {
                $prevButton.addClass(pointerEvents);
            }

            //self.setMutationObserver();
        });

        /*Insider.eventManager.once(`touchstart.close:button:${ 212331 }`, '#scrollWrapper', () => {
            const $swiperWrapper = Insider.dom('.swiper-wrapper');
            const currentTransform = Number($swiperWrapper.css('transform').substring(
                $swiperWrapper.css('transform').indexOf('(') + 1,
                $swiperWrapper.css('transform').lastIndexOf(')')
            ).split(',')[4]);
            let offsetWidth = 0;
            let activeIndex = 0;

            Insider.dom(selectors.productFilter).accessNodes((element, index) => {
                if (currentTransform < offsetWidth) {
                    offsetWidth -= (Insider.dom(element).getNode(0) || {}).offsetWidth || 0;
                    activeIndex = index;
                }
            });

            Insider.dom(selectors.productFilter).removeClass(classes.activeSlide).removeClass(classes.prevSlide);
            Insider.dom(`${ selectors.productFilter }:eq(${ activeIndex })`)
                .addClass(classes.activeSlide);
            Insider.dom(`${ selectors.productFilter }:eq(${ activeIndex - 1 })`)
                .addClass(classes.prevSlide);
         });*/
    };

    self.setMutationObserver = () => {
        Insider.__external.mutationObserver132844 = new MutationObserver(function () {
            //console.log('objserved');
            // Insider.eventManager.once(`mousemove.product:filter:button:${ 232 }`, 'body', () => {
            //     const $swiperWrapper = Insider.dom('.swiper-wrapper');
            //     const currentTransform = Number($swiperWrapper.css('transform').substring(
            //         $swiperWrapper.css('transform').indexOf('(') + 1,
            //         $swiperWrapper.css('transform').lastIndexOf(')')
            //     ).split(',')[4]);

            //     /*for (let transform = 0; transform <= currentTransform;) {
            //         offsetWidth += (Insider.dom(`${ selectors.productFilter }:eq(${ index })`).getNode(0) || {})
            //             .offsetWidth || 0;
            //     }*/

            //     let offsetWidth = 0;
            //     let activeIndex = 0;

            //     Insider.dom(selectors.productFilter).accessNodes((element, index) => {
            //         if (currentTransform < offsetWidth) {
            //             offsetWidth -= (Insider.dom(element).getNode(0) || {}).offsetWidth || 0;
            //             activeIndex = index;
            //         }
            //     });

            //     Insider.dom(selectors.productFilter).removeClass(classes.activeSlide).removeClass(classes.prevSlide);
            //     Insider.dom(`${ selectors.productFilter }:eq(${ activeIndex })`)
            //         .addClass(classes.activeSlide);
            //     Insider.dom(`${ selectors.productFilter }:eq(${ activeIndex - 1 })`)
            //         .addClass(classes.prevSlide);

            //     /*const $activeSlide = Insider.dom(selectors.activeSlide);
            //     const activeIndex = $activeSlide.index();

            //     for (let index = 0; index < activeIndex; index++) {
            //         offsetWidth += (Insider.dom(`${ selectors.productFilter }:eq(${ index })`).getNode(0) || {})
            //             .offsetWidth || 0;
            //     }*/

            //     $swiperWrapper.css('transform', `translate3d(${ offsetWidth }px, 0px, 0px)`, 'important');
            //     Insider.eventManager.off(`mousemove.product:filter:button:${ 232 }`, 'body');
            // });

            const $swiperWrapper = Insider.dom('.swiper-wrapper');

            const currentTransform = Number($swiperWrapper.css('transform').substring(
                $swiperWrapper.css('transform').indexOf('(') + 1,
                $swiperWrapper.css('transform').lastIndexOf(')')
            ).split(',')[4]);
            const swiperContainerWidth = (Insider.dom('#scrollWrapper').getNode(0) || {})
                .offsetWidth || 0;

            //$swiperWrapper.css('transform', `translate3d(${ currentTransform }px, 0px, 0px)`, 'important');
            
            //console.log(filtersWidth, -currentTransform + swiperContainerWidth);
            /*if (filtersWidth < -currentTransform) {
                console.log(-currentTransform);
                //$swiperWrapper.css('transform', `translate3d(${ swiperContainerWidth - filtersWidth }px, 0px, 0px)`, 'important');
            }*/

            let offsetWidth = 0;
            let activeIndex = 0;

            if (-currentTransform + swiperContainerWidth > filtersWidth) {
                //$swiperWrapper.css('transform', `translate3d(${ swiperContainerWidth - filtersWidth }px, 0px, 0px)`, 'important');
            } else {
                Insider.dom(selectors.productFilter).accessNodes((element, index) => {
                    if (currentTransform < offsetWidth) {
                        offsetWidth -= (Insider.dom(element).getNode(0) || {}).offsetWidth || 0;
                        activeIndex = index;
                    }

                    /*if (activeIndex === index) {
                        $swiperWrapper.css('transform', `translate3d(${ swiperContainerWidth - filtersWidth }px, 0px, 0px)`, 'important');
                    }*/

                    /*for (let index = 0; index < activeIndex; index++) {
                        offsetWidth += (Insider.dom(`${ selectors.productFilter }:eq(${ index })`).getNode(0) || {})
                            .offsetWidth || 0;
                    }*/

                    //$swiperWrapper.css('transform', `translate3d(${ offsetWidth }px, 0px, 0px)`, 'important');
                });
            }
            console.log(offsetWidth, activeIndex);

            Insider.dom(selectors.productFilter).removeClass(classes.activeSlide).removeClass(classes.prevSlide);
            Insider.dom(`${ selectors.productFilter }:eq(${ activeIndex })`)
                .addClass(classes.activeSlide);
            Insider.dom(`${ selectors.productFilter }:eq(${ activeIndex - 1 })`)
                .addClass(classes.prevSlide);
        });

        Insider.__external.mutationObserver132844.observe(
            Insider.dom('.swiper-wrapper').nodes[0],
            {
                attributes: true,
                childList: false,
                characterData: false,
                subtree: false
            });
    };

    self.setButtonGoals = () => {

    };

    self.setCss = () => {
        const { productFilter, filterLink, pointerEvents } = selectors;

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


Insider.eventManager.once(`mousedown.close:button:${ 1 }`, '#scrollWrapper > div > div:last', (event) => {
    const firstX = event.clientX;
    const $swiperWrapper = Insider.dom('#scrollWrapper > div > div:last');

    const currentTransform = Number($swiperWrapper.css('transform').substring(
        $swiperWrapper.css('transform').indexOf('(') + 1,
        $swiperWrapper.css('transform').lastIndexOf(')')
    ).split(',')[4] || 0);

    Insider.eventManager.once(`mousemove.close:button:${ 3 }`, window, (e) => {
        e.preventDefault();
        firstX - e.clientX;

        console.log(currentTransform, e.clientX - firstX );

        Insider.dom('#scrollWrapper > div > div:last').css('transform', `translate3d(${ currentTransform + e.clientX - firstX }px, 0px, 0px)`,
            'important');

    });

    Insider.eventManager.once(`mouseup.close:button:${ 2 }`, window, () => {
        console.log('up')
        Insider.eventManager.off(`mousemove.close:button:${ 3 }`, window);
        Insider.eventManager.off(`mouseup.close:button:${ 2 }`, window);

        const currentTransform = Number($swiperWrapper.css('transform').substring(
            $swiperWrapper.css('transform').indexOf('(') + 1,
            $swiperWrapper.css('transform').lastIndexOf(')')
        ).split(',')[4] || 0);

        if (currentTransform > 0) {
            Insider.dom('#scrollWrapper > div > div:last').css('transform', `translate3d(${ 0 }px, 0px, 0px)`,
            'important');
        }
    });
});

Insider.eventManager.off(`mousedown.close:button:${ 1 }`, '#scrollWrapper > div > div:last');
Insider.eventManager.off(`mousemove.close:button:${ 3 }`, window);
Insider.eventManager.off(`mouseup.close:button:${ 2 }`, window);