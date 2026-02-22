/* OPT-136268 START */
((self) => {
    'use strict';

    const currentLanguage = Insider.systemRules.call('getLang');
    const builderId = {
        web: {
            en_US: 3839,
            ar_AR: 3837
        },
        mobile: {
            en_US: 3838,
            ar_AR: 3836
        }
    }[Insider.browser.getPlatform()][currentLanguage];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isArabic = currentLanguage === 'ar_AR';
    const storageName = `ins-last-3-search-${ variationId }`; /* OPT-139227 */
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
        partnerFlightToName: '[name="to_flight_search"] .from_airport',
        partnerCarouselImage: 'app-search-flight .banner_search_div #carouselExampleCaptions .carousel-item img',
        partnerCarouselItem: 'app-search-flight .banner_search_div #carouselExampleCaptions .carousel-item',
        partnerCarouselSection: 'app-search-flight section.search-landing',
        partnerCarouselExampleCaptions: 'app-search-flight .banner_search_div #carouselExampleCaptions',
        partnerLetsFlyButton: '.lets_fly_button',
        partnerFlightsTab: '.flights_tab',
        /* OPT-140508 START */
        oneWayFlightForm: '#searchOneWayFlight',
        multiCityFlightForm: '#searchMultiCityFlight',
        flightSearchGroup: '.mat-button-toggle-group'
        /* OPT-140508 END */
    });

    self.init = () => {
        if (variationId) {
            self.setEvents();

            if (storageValue.length >= 1) { /* OPT-139227 */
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

        const { partnerFlightForm, partnerLetsFlyButton, partnerFlightToName,
            lastFlightItem, oneWayFlightForm, multiCityFlightForm } = selectors; /* OPT-140508 */
        const { lastFlightItem: lastFlightItemClass } = classes;

        Insider.eventManager.once(`${ eventType }.lets:fly:${ variationId }`,
            `${ partnerLetsFlyButton }, ${ lastFlightItem }`, (event) => {
                if (Insider.dom(event.target).hasClass(lastFlightItemClass)) {
                    self.setStorage(Insider.dom(event.target).text().trim());
                } else {
                    if (!Insider.dom(multiCityFlightForm).exists() &&
                    (!Insider.dom(partnerFlightForm).hasClass('ng-invalid') ||
                    !Insider.dom(oneWayFlightForm).hasClass('ng-invalid'))) { /* OPT-140508 */
                        self.setStorage(Insider.dom(partnerFlightToName).text().trim());
                    }
                }

            });
    };

    self.setStorage = (cityName) => {
        if (cityName !== '') {
            let storageData = Insider.storage.localStorage.get(storageName) || [];
            /* const storageCityName = (isArabic ? ' رحلات إلى ' : 'Flights To ') + cityName; OPT-142011 */

            const newData = {
                name: cityName, /* OPT-142011 */
                url: isArabic ? `https://flights.flyadeal.com/ar/رحلات-إلى-${ cityName.toLowerCase() }?utm_source=Insider&utm_medium=Homepage&utm_campaign=Recent_Searched_Routes_ar`
                    : `https://flights.flyadeal.com/en/flights-to-${ cityName.toLowerCase() }?utm_source=Insider&utm_medium=Homepage&utm_campaign=Recent_Searched_Routes_en`
            };

            storageData = storageData.filter((flight) => flight.name !== cityName) || []; /* OPT-142011 */
            storageData.unshift(newData);

            if (storageData.length > 3) { /* OPT-139227 */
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
                /* OPT-142011 START */
                /* flex-wrap: wrap; */
                padding: 5px 0;
                gap: 20px;
                margin-right: 20px;
                /* OPT-142011 END */
            }
            ${ lastFlightItem }, ${ lastFlightItem }:hover {
                /* OPT-142011 START */
                text-decoration: none;
                padding: 8px 16px;
                background: #cdde00;
                border-radius: 20px;
                color: #522d6d;
                font-size: 16px;
                font-weight: 600;
                height: 38px;
                text-transform: uppercase;
                cursor: pointer;
                align-items: center;
                display: flex;
                justify-content: center;
                /* OPT-142011 END */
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
            <!-- <div class="${ recentHeader }">  ${ headerText } </div> OPT-140508 --->
            <div class="${ lastFlightsWrapper }"> ${ lastFlightItems } </div>
        </div>`;

        Insider.browser.isMobile() ? Insider.dom(selectors.flightSearchGroup).after(outerHTML) :
            Insider.dom(selectors.flightSearchGroup).append(outerHTML); /* OPT-140508 */
    };

    return self.init();
})({});
/* OPT-136268 END */