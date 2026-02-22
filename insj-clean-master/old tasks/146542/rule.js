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
        /* OPT-146542 START */
        partnerFlightToName: '[name="to_flight_search"]:first .from_code',
        toCityFullName: '[name="to_flight_search"]:first .from_airport',
        partnerFlightFromName: '[name="from_flight_search"]:first .from_code',
        fromCityFullName: '[name="from_flight_search"]:first .from_airport',
        departureDate: '[name="dpFromDate"]',
        toDate: '[name="dpToDate"]',
        passengerInput: '.passenger-input',
        /* OPT-146542 END */
        partnerCarouselImage: 'app-search-flight .banner_search_div #carouselExampleCaptions .carousel-item img',
        fromflightSearch: '[name="dpFromDate"]',
        toflightSearch: '[name="dptToDate"]',
        partnerCarouselItem: 'app-search-flight .banner_search_div #carouselExampleCaptions .carousel-item',
        partnerCarouselSection: 'app-search-flight section.search-landing',
        partnerCarouselExampleCaptions: 'app-search-flight .banner_search_div #carouselExampleCaptions',
        partnerLetsFlyButton: '.lets_fly_button',
        partnerFlightsTab: '.flights_tab',
        passengerSelectButton: '.btn.btn-primary.botton-Ok',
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
                    setTimeout(() => {
                        Insider.fns.onElementLoaded(selectors.partnerFlightsTab, () => {
                            self.reset();
                            self.buildCSS();
                            self.buildHTML();
                        }).listen();
                    }, 2000);
                }

                return true;
            }
        }

        return false;
    };

    self.setEvents = () => {
        const eventType = Insider.browser.isDesktop() ? 'click' : 'touchend';

        const { partnerFlightForm, partnerLetsFlyButton, partnerFlightToName,
            lastFlightItem, oneWayFlightForm, multiCityFlightForm, partnerFlightFromName, departureDate,
            toDate, passengerInput, passengerSelectButton, toCityFullName, fromCityFullName } = selectors; /* OPT-140508 */

        Insider.eventManager.once(`${ eventType }.lets:fly:${ variationId }`,
            `${ partnerLetsFlyButton }, ${ passengerSelectButton }`, () => {
                if (!Insider.dom(multiCityFlightForm).exists() &&
                (!Insider.dom(partnerFlightForm).hasClass('ng-invalid') ||
                !Insider.dom(oneWayFlightForm).hasClass('ng-invalid'))) { /* OPT-140508 */

                    /* OPT-146542 START */
                    const data = {
                        toCity: Insider.dom(partnerFlightToName).text().trim(),
                        toCityFullName: Insider.dom(toCityFullName).text().trim(),
                        cityFrom: Insider.dom(partnerFlightFromName).text().trim(),
                        fromCityFullName: Insider.dom(fromCityFullName).text().trim(),
                        departureDate: self.setDateFormat(Insider.dom(departureDate).val()),
                        returnDate: self.setDateFormat(Insider.dom(toDate).val() ?? ''),
                        passenger: Insider.dom(passengerInput).val().split(',')
                    };
                    /* OPT-146542 END */

                    self.setStorage(data);
                }
            });

        /* OPT-146542 START */
        Insider.eventManager.once(`${ eventType }.send:join:${ variationId }`, lastFlightItem, (event) => {
            if (!(Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {}).joined) {
                Insider.campaign.info.storeJoinLog(variationId);
            } else {
                Insider.campaign.custom.storeJoinLog(variationId);
            }

            window.location.href = Insider.dom(event.currentTarget).attr('href');
        });
        /* OPT-146542 END */
    };

    self.setStorage = (data) => {
        const { toCity, cityFrom, departureDate, returnDate, passenger, toCityFullName, fromCityFullName } = data;

        if (toCity !== '' && toCity !== 'Departure' && toCity !== 'Destination' && toCity !== 'الوجهة') {
            let storageData = Insider.storage.localStorage.get(storageName) || [];

            /* OPT-146542 START */
            const currency = Insider.systemRules.call('getCurrency');
            const passengerData = {
                adultCount: '0',
                childCount: '0',
                infantCount: '0',
            };

            passenger.forEach((item) => {
                if (item.includes('Adult') || item.includes('بالغ') || item.includes('بالغين')) {
                    passengerData.adultCount = String(item.trim().split(' ')[0]);
                } else if (item.includes('Child') || item.includes('طفل') || item.includes('الأطفال')) {
                    passengerData.childCount = String(item.trim().split(' ')[0]);
                } else if (item.includes('Infant') || item.includes('رضيع') || item.includes('الرضع')) {
                    passengerData.infantCount = String(item.trim().split(' ')[0]);
                }
            });

            const twoWaySearchUrl =  `https://www.flyadeal.com/${ isArabic ? 'ar' : 'en' }/search-flight?origin1=${ cityFrom }&destination1=${ toCity }&departure1=${ departureDate }&adt1=${ passengerData.adultCount }&chd1=${ passengerData.childCount }&inf1=${ passengerData.infantCount }&currency=${ currency }&source=airtrfx&origin2=${ toCity }&destination2=${ cityFrom }&departure2=${ returnDate }&adt2=${ passengerData.adultCount }&chd2=${ passengerData.childCount }&inf2=${ passengerData.infantCount }&utm_source=Insider&utm_medium=Homepage&utm_campaign=Recent_Searched_Routes_${ isArabic ? 'ar' : 'en' }`;
            const oneWaySearchUrl =  `https://www.flyadeal.com/${ isArabic ? 'ar' : 'en' }/search-flight?origin1=${ cityFrom }&destination1=${ toCity }&departure1=${ departureDate }&adt1=${ passengerData.adultCount }&chd1=${ passengerData.childCount }&inf1=${ passengerData.infantCount }&currency=${ currency }&utm_source=Insider&utm_medium=Homepage&utm_campaign=Recent_Searched_Routes_${ isArabic ? 'ar' : 'en' }`;

            const newData = {
                name: toCity, /* OPT-142011 */
                cityFrom,
                toCityFullName,
                fromCityFullName,
                departureDate,
                returnDate,
                passenger: passengerData,
                url: Insider.dom('[value="fight_search_return"]').hasClass('mat-button-toggle-checked') ?
                    twoWaySearchUrl : oneWaySearchUrl
            };
            /* OPT-146542 END */

            storageData = storageData.filter((flight) => flight.name !== toCity) || []; /* OPT-142011 */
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

    /* OPT-146542 START */
    self.setDateFormat = (date) => {
        let formattedDate = '';

        const months = {
            Jan: '01',
            Feb: '02',
            Mar: '03',
            Apr: '04',
            May: '05',
            Jun: '06',
            Jul: '07',
            Aug: '08',
            Sep: '09',
            Oct: '10',
            Nov: '11',
            Dec: '12'
        };

        if (date) {
            const newdate = date.split(',')[0].split(' ');

            formattedDate = `${ newdate[2] }-${ months[newdate[1]] }-${ newdate[0] }`;
        }

        return formattedDate;
    };
    /* OPT-146542 END */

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
                font-size: ${ Insider.browser.isMobile() ? '13' : '16' }px;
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
            lastFlightItems += `<div href="${ flight.url }" class="${ lastFlightItem } ">
                ${ flight.fromCityFullName } ${ isArabic ? 'إلى' : 'to' } ${ flight.toCityFullName }</div>`; /* OPT-146542 */
        });

        const outerHTML =
        `<div class="${ wrapper }">
            <!-- <div class="${ recentHeader } ">  ${ headerText } </div> OPT-140508 --->
            <div class="${ lastFlightsWrapper }"> ${ lastFlightItems } </div>
        </div>`;

        Insider.browser.isMobile() ? Insider.dom(selectors.flightSearchGroup).after(outerHTML) :
            Insider.dom(selectors.flightSearchGroup).append(outerHTML); /* OPT-140508 */
    };

    return self.init();
})({});
/* OPT-136268 END */