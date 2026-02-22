/* OPT-136268 START */
((self) => {
    'use strict';

    const currentLanguage = Insider.systemRules.call('getLang');
    const builderId = {
        web: {
            en_US: 42,
            ar_AR: 44
        },
        mobile: {
            en_US: 43,
            ar_AR: 45
        }
    }[Insider.browser.getPlatform()][currentLanguage];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isArabic = currentLanguage === 'ar_AR';
    const storageName = `ins-last-5-search-${ variationId }`;
    const storageValue = Insider.storage.localStorage.get(storageName) || [];
    const headerText = isArabic ? 'البحث عن رحلات الطيران الأخيرة' : 'Your Recent Flights Search';

    const classes = {
        style: `ins-style-${ variationId }`,
        wrapper: `ins-wrapper-${ variationId }`,
        recentHeader: `ins-header-text-${ variationId }`,
        lastFlightsWrapper: `ins-last-flight-wrapper-${ variationId }`,
        lastFlightItem: `ins-last-flight-item-${ variationId }`,
        expandHeight: `ins-height-changed-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        partnerFlightForm: '#searchReturnFlight',
        partnerFlightToName: '.second_return .from_airport',
        partnerCarouselImage: 'app-search-flight .banner_search_div #carouselExampleCaptions .carousel-item img',
        partnerCarouselItem: 'app-search-flight .banner_search_div #carouselExampleCaptions .carousel-item',
        partnerCarouselSection: 'app-search-flight section.search-landing',
        partnerCarouselExampleCaptions: 'app-search-flight .banner_search_div #carouselExampleCaptions',
        partnerLetsFlyButton: '.lets_fly_button',
        partnerFlightsTab: '.flights_tab',
    });

    self.init = () => {
        if (variationId) {
            self.setEvents();

            if (storageValue.length >= 3) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    Insider.fns.onElementLoaded(selectors.partnerFlightsTab, () => {
                        self.reset();
                        self.buildCSS();
                        self.buildHTML();
                    }).listen();
                }

                return true;
            }
        }

        return false;
    };

    self.setEvents = () => {
        const eventType = Insider.browser.isDesktop() ? 'click' : 'touchend';

        const { partnerFlightForm, partnerLetsFlyButton, partnerFlightToName, lastFlightItem } = selectors;
        const { lastFlightItem: lastFlightItemClass } = classes;

        Insider.eventManager.once(`${ eventType }.lets:fly:${ variationId }`,
            `${ partnerLetsFlyButton }, ${ lastFlightItem }`, (event) => {
                if (Insider.dom(event.target).hasClass(lastFlightItemClass)) {
                    self.setStorage(Insider.dom(event.target).text().trim());
                } else {
                    if (!Insider.dom(partnerFlightForm).hasClass('ng-invalid')) {
                        self.setStorage(Insider.dom(partnerFlightToName).text().trim());
                    }
                }

            });
    };

    self.setStorage = (cityName) => {
        if (cityName !== '') {
            let storageData = Insider.storage.localStorage.get(storageName) || [];
            const storageCityName = (isArabic ? 'رحلات-إلى' : 'Flights To ') + cityName;

            const newData = {
                name: storageCityName,
                url: isArabic ? `https://flights.flyadeal.com/ar/رحلات-إلى-${ cityName.toLowerCase() }`
                    : `https://flights.flyadeal.com/en/flights-to-${ cityName.toLowerCase() }`
            };

            storageData = storageData.filter((flight) => flight.name !== storageCityName) || [];
            storageData.unshift(newData);

            if (storageData.length > 5) {
                storageData.pop();
            }

            Insider.storage.localStorage.set({
                name: storageName,
                value: storageData,
                expires: 30
            });
        }

    };

    self.reset = () => {
        const { style, wrapper, partnerCarouselImage, partnerCarouselSection } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
        Insider.dom(`${ partnerCarouselImage }, ${ partnerCarouselSection }`).removeClass(classes.expandHeight);
    };

    self.buildCSS = () => {
        const { style, expandHeight: expandHeightClass } = classes;
        const { wrapper, recentHeader, lastFlightsWrapper, lastFlightItem, expandHeight, partnerCarouselImage,
            partnerCarouselSection, partnerCarouselItem, partnerCarouselExampleCaptions } = selectors;

        const customStyle =
            `${ wrapper } {
                display: flex;
                flex-direction: column;
                width: 100%;
                max-width: 1172px;
                margin: 0 auto;
            }
            ${ recentHeader } {
                margin-bottom: 10px;
                color: #ffffff;
                font-family: inherit;
                font-weight: 600;
                font-size: 1.2rem;
                text-align: ${ isArabic ? 'right' : 'left' };
            }
            ${ lastFlightsWrapper } {
                display: flex;
                flex-wrap: wrap;
                gap: 15px;
            }
            ${ lastFlightItem }, ${ lastFlightItem }:hover {
                background-color: white;
                color: #522D6D !important;
                text-decoration: none;
                padding: 8px 5px;
                font-family: inherit;
                box-shadow: 2px 6px 8px #16161a2e;
                border-radius: 4px;
            }
            @media (min-width: 320px) and (max-width: 767px) {
                ${ partnerCarouselItem }${ expandHeight }, ${ partnerCarouselExampleCaptions }${ expandHeight },
                ${ partnerCarouselSection }${ expandHeight }, ${ partnerCarouselImage }${ expandHeight } {
                    height: 850px !important;
                }
            }
            `;

        Insider.dom('<style>').addClass(style).html(customStyle).appendTo('head');
        Insider.dom(`${ partnerCarouselImage }, ${ partnerCarouselSection }, ${ partnerCarouselItem }`)
            .addClass(expandHeightClass);
    };

    self.buildHTML = () => {
        const { wrapper, recentHeader, lastFlightsWrapper, lastFlightItem } = classes;

        let lastFlightItems = '';

        (Insider.storage.localStorage.get(storageName) || []).map((flight) => {
            lastFlightItems += `<a href="${ flight.url }" target="_blank" 
                class="${ lastFlightItem }">${ flight.name }</a>`;
        });

        const outerHTML =
        `<div class="${ wrapper } ${ classes.goal }">
            <div class="${ recentHeader }">  ${ headerText } </div>
            <div class="${ lastFlightsWrapper }"> ${ lastFlightItems } </div>
        </div>`;

        Insider.dom(selectors.partnerFlightsTab).after(outerHTML);
    };

    return self.init();
})({});
/* OPT-136268 END */