/* OPT-172318 START */
((self) => {
    'use strict';

    const isDesktop =  Insider.browser.isDesktop();
    const builderId =  isDesktop ? 22 : 23;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = {
        /* OPT-177479 START */
        searchImageUrl: 'https://web-image.useinsider.com/zsazsazsu/defaultImageLibrary/Search-1734424983.png',
        closeButtonImage: 'https://web-image.useinsider.com/zsazsazsu/defaultImageLibrary/X-1734425087.png',
        closeButtonMobileImage: 'https://web-image.useinsider.com/zsazsazsu/defaultImageLibrary/x-mobile-1734425228.png',
        inputPlaceholder: 'Evine keyif katacak ürünleri bul',
        /* OPT-177479 END */
        logo: 'https://web-image.useinsider.com/zsazsazsu/defaultImageLibrary/Logo-1728909382.png',
        mobileCloseText: 'Kapat'
    };

    const classes = {
        customInput: `ins-custom-input-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        searchWrapper: `ins-eureka-search-wrapper-${ variationId }`,
        eurekaSearchInput: `ins-eureka-search-input-${ variationId }`,
        searchContainer: `ins-eureka-search-container-${ variationId }`,
        header: `ins-eureka-header-${ variationId }`,
        closeWrapper: `ins-eureka-close-wrapper-${ variationId }`,
        mainContainer: `ins-eureka-main-container-${ variationId }`,
        history: `ins-eureka-history-wrapper${ variationId }`,
        closeText: `ins-eureka-close-text-${ variationId }`,
        closeButtonDesktop: `ins-eureka-close-button-desktop-${ variationId }`,
        closeButtonMobile: `ins-eureka-close-button-mobile-${ variationId }`,
        /* OPT-177479 START */
        locked: `ins-locked-${ variationId }`,
        closed: `ins-closed-${ variationId }`,
        active: 'active',
        /* OPT-177479 END */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        eurekaWrapper: `.ins-preview-wrapper-${ variationId }`,
        searchAppendLocation: `.ins-notification-content-${ variationId }`,
        body: 'body',
        mobileInput: '.ins-dynamic-input',
        mobileEurekaSearchButton: '[id*=wrap-search-button]',
        mobileBackButton: '.ins-back-button',
        closeEventSelector: `.${ classes.closeWrapper } img`,
        /* OPT-177479 START */
        contentWrapper: `.ins-content-wrapper-${ variationId }`,
        searchInput: '#insider-search-input',
        facetItemBoxContainer: `.ins-preview-wrapper-${ variationId } .ins-facet-item-checkbox-container`,
        filterPage: `.ins-preview-wrapper-${ variationId } #ins-slide-page-3`,
        collapseButton: `.ins-preview-wrapper-${ variationId } .ins-facet-collapse-button`,
        /* OPT-177479 END */
        /* OPT-179506 START */
        facetItemListContainer: `.ins-preview-wrapper-${ variationId } .ins-facet-item-list-container`,
        priceWrapper: '.ins-prices-wrapper',
        eurekaHide: '.ins-eureka-hide',
        filterButton: '.ins-filter-button',
        /* OPT-179506 END */
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(Number(variationId))) {
                self.reset();
                self.buildCSS();

                Insider.fns.onElementLoaded(selectors.eurekaWrapper, ($element) => {
                    /* OPT-177479 START */
                    self.mutationObserver();
                    /*self.recursiveFunction();*/
                    /* OPT-177479 END */
                    self.facetItemRecursive(); /* OPT-179506 */

                    self.buildEurekaSearch($element);
                }).listen();
            }

            self.buildHTML();

            return true;
        }

    };

    self.reset = () => {
        const { style, customInput, mainContainer } = selectors;

        Insider.dom(`${ style }, ${ customInput }, ${ mainContainer }`).remove();

        /* OPT-177479 START */
        if (Insider.__external.eurekaInputObserver177479) {
            Insider.__external.eurekaInputObserver177479.disconnect();
        }
        /* OPT-177479 END */
    };

    self.buildCSS = () => {
        const { customInput, searchWrapper, eurekaSearchInput, searchContainer,
            header, closeWrapper, mainContainer, closeText, closeButtonDesktop, closeButtonMobile } = selectors;

        const customStyle =
        `${ customInput } {
            position: fixed;
            width: 100px;
            height: 30px;
            top: 20px;
            left: 150px;
            z-index: 2147483646;
            opacity: 0;
            cursor: pointer;
        }
        ${ searchWrapper } {
            border-bottom: 1px solid gray;
            padding-bottom: 12px; /* OPT-177479 */
            display: flex !important;
            flex-direction: column;
            gap: 4rem;
        }
        ${ eurekaSearchInput } {
            outline: none;
            width: 100%;
        }
        ${ eurekaSearchInput }::-webkit-input-placeholder {
            font-size: 24px;
        }
        ${ searchContainer } {
            display: flex !important;
        }
        ${ header } {
            display: flex !important;
            justify-content: center;
            align-items: center;
        }
        ${ closeWrapper } {
            display: flex !important;
            align-items: center;
            position: absolute;
            top: 1rem;
            right: 1rem;
            cursor: pointer;
        }
        ${ mainContainer } {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            width: 60%;
            margin-top: 10px;
            font-family: 'PlusJakartaSans-Medium'; /* OPT-177479 */
        }
        ${ closeText } {
            font-family: 'PlusJakartaSans-Medium'; /* OPT-177479 */
            font-size: 12px;
            display: none !important;
        }
        ${ closeButtonDesktop } {
            display: block !important;
        }
        ${ closeButtonMobile } {
            display: none !important;
        }
        @media screen and (max-width: 1199px) {
            ${ customInput } {
                position: fixed;
                width: 30px;
                height: 30px;
                top: 2%;
                left: 65px;
                z-index: 100;
                opacity: 0;
                cursor: pointer;
            }
            ${ mainContainer } {
                width: 80% !important; 
                margin: auto;
            }
            ${ eurekaSearchInput }::-webkit-input-placeholder {
                font-size: 12px !important;
            }
            ${ closeText } {
                display: block !important;
                font-size: 18px;
                font-weight: bold;
            }
            ${ closeWrapper } {
                left: 1rem;
                top: 1rem;
                right: unset;
            }
            ${ header } {
                visibility: hidden;
            }
            ${ searchWrapper } {
                gap: 1.5rem;
                padding-bottom: .5rem;
            }
            ${ closeButtonMobile } {
                display: block !important;
            }
            ${ closeButtonDesktop } {
                display: none !important;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { customInput } = classes;

        const outerHtml = `<input class="${ customInput }" type="text" />`;

        Insider.dom('body').append(outerHtml);
    };

    self.buildEurekaSearch = () => {
        const { searchWrapper, eurekaSearchInput, searchContainer, header,
            closeWrapper, mainContainer, closeText,
            closeButtonMobile, closeButtonDesktop } = classes;
        const { inputPlaceholder, searchImageUrl, logo,
            closeButtonImage, mobileCloseText, closeButtonMobileImage } = config;

        const eurekaSearchWrapper = `
        <div class="${ mainContainer }">
            <div class="${ searchWrapper }">
                <div class="${ header }">
                    <img src="${ logo }" alt="logo" />
                </div>
                    <div class="${ searchContainer }">
                        <input class="${ eurekaSearchInput }" type="text" placeholder="${ inputPlaceholder }" />
                        <img src="${ searchImageUrl }" alt="search" />
                    </div>
                <div class="${ closeWrapper }">
                    <img src="${ closeButtonImage }" class="${ closeButtonDesktop }" alt="close"/>
                    <img src="${ closeButtonMobileImage }" class="${ closeButtonMobile }" alt="closeMobile"/>
                    <div class="${ closeText }">${ mobileCloseText }</div>
                </div>
            </div>
            <ul class="history">
            </ul>
        </div>`;

        Insider.dom(selectors.searchAppendLocation).prepend(eurekaSearchWrapper);

        self.setSearchEvents();
    };

    self.setSearchEvents = () => {
        const { eurekaSearchInput, body, customInput, closeEventSelector, mobileInput, filterButton,
            mobileEurekaSearchButton, mobileBackButton, searchInput, searchContainer, eurekaWrapper } = selectors; /* OPT-177479 */

        const enterEvent = new KeyboardEvent('keydown', {
            key: 'Enter',
            code: 'Enter',
            keyCode: 13,
            charCode: 13,
            which: 13,
            bubbles: true
        });

        const touchEndEvent = new Event('touchend', {
            bubbles: true,
            cancelable: true,
            detail: {
                touches: [],
                targetTouches: [],
            },
        });

        Insider.eventManager.once(`keydown.ins:search:eureka:${ variationId }`, eurekaSearchInput,
            Insider.fns.debounce(() => {
                const $input = Insider.dom(isDesktop ? customInput : mobileInput);

                const currentSearchValue = Insider.dom(eurekaSearchInput).val();

                $input.val(currentSearchValue);

                if (isDesktop) {
                    Insider.dom(customInput).getNode(0)?.dispatchEvent(enterEvent);
                } else {
                    Insider.dom(mobileEurekaSearchButton).getNode(0)?.dispatchEvent(touchEndEvent);
                }
            }, 1000));

        Insider.eventManager.once(`click.eureka:close:button:${ variationId }`, closeEventSelector, () => {
            if (isDesktop) {
                Insider.dom(body).click();
            } else {
                Insider.dom(eurekaWrapper).hide();
            }
        });

        /* OPT-177479 START */
        Insider.eventManager.once(`keydown.eureka:search:redirect:${ variationId }`, eurekaSearchInput,
            ({ target, key }) => {
                if (key === 'Enter') {
                    window.location.href = `https://www.zsazsazsu.com.tr/list/?search_text=${ target.value }`;
                }
            });

        Insider.eventManager.once(`touchend.eureka:search:icon:${ variationId }`, `${ searchContainer } img`,
            () => {
                const inputValue = Insider.dom(eurekaSearchInput).val();

                window.location.href = `https://www.zsazsazsu.com.tr/list/?search_text=${ inputValue }`;
            });

        Insider.fns.onElementLoaded(searchInput, ($element) => {
            $element.attr('autocomplete', 'off');
        }).listen();
        /* OPT-177479 END */

        /* OPT-179506 START */
        Insider.eventManager.once(`touchend.filter:button:${ variationId }`, filterButton, () => {
            const { facetItemBoxContainer, facetItemListContainer } = selectors;
            const { closed: closedClass } = classes;

            setTimeout(() => {
                Insider.dom(`${ facetItemBoxContainer }:visible, ${ facetItemListContainer }:visible`)
                    .addClass(closedClass).hide();
            }, 50);
        });
        /* OPT-179506 END */
    };

    /* OPT-177479 START */
    self.mutationObserver = () => {
        const { eurekaWrapper, contentWrapper } = selectors;
        const { locked } = classes;

        const $mutationElement = Insider.dom(contentWrapper);

        Insider.__external.eurekaInputObserver177479 = new MutationObserver(Insider.fns.debounce(() => {
            const $body = Insider.dom('body');

            if (Insider.dom(`${ eurekaWrapper }:visible`).exists()) {
                $body.addClass(locked).css('overflow', 'hidden');
            } else {
                $body.removeClass(locked).css('overflow', 'auto');
            }
        }, 300));

        if ($mutationElement.exists()) {
            if (Insider.fns.isObjectInstance(Insider.__external.eurekaInputObserver177479)) {
                Insider.__external.eurekaInputObserver177479.observe($mutationElement.getNode(0), {
                    attributes: true,
                });
            } else {
                Insider.logger.log(`Insider.__external.eurekaInputObserver177479 not defined, vid:${ variationId }`);
            }
        }
    };

    self.recursiveFunction = () => {
        const { facetItemBoxContainer, collapseButton, closed, facetItemListContainer } = selectors; /* OPT-179506 */
        const { closed: closedClass, active } = classes;

        /* OPT-179506 START */
        const notClosedSelector = `:visible:has(:not(${ closed }))`;

        Insider.fns.onElementLoaded(
            `(${ facetItemBoxContainer })${ notClosedSelector }, (${ facetItemListContainer })${ notClosedSelector }`,
            () => {
                Insider.dom(`${ facetItemBoxContainer }:visible, ${ facetItemListContainer }:visible`)
                    .addClass(closedClass).hide();
                /* OPT-179506 END */

                Insider.dom(`${ collapseButton }:visible`).addClass(active);

                /* self.recursiveFunction(); */
            }).listen();
    };
    /* OPT-177479 END */

    /* OPT-179506 START */
    self.facetItemRecursive = () => {
        const { closed, priceWrapper, eurekaHide } = selectors;

        Insider.fns.onElementLoaded(`${ priceWrapper }:has(${ eurekaHide }):has(:not(${ closed }))`, () => {
            Insider.dom(`${ priceWrapper }:has(${ eurekaHide })`).addClass(classes.closed)
                .css('display', 'none', 'important');

            self.facetItemRecursive();
        }).listen();
    };
    /* OPT-179506 END */

    return self.init();
})({});
/* OPT-172318 END */