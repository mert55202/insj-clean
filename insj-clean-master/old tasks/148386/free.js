/* OPT-148386 START */
((self) => {
    'use strict';

    const currentLanguage = Insider.systemRules.call('getLang');
    const isArabic = currentLanguage === 'ar_AR';
    const storageName = 'ins-last-searched-flight-url-148386';

    const selectors =  {
        partnerFlightForm: '#searchReturnFlight',
        partnerFlightToName: '[name="to_flight_search"]:first .from_code',
        toCityFullName: '[name="to_flight_search"]:first .from_airport',
        partnerFlightFromName: '[name="from_flight_search"]:first .from_code',
        fromCityFullName: '[name="from_flight_search"]:first .from_airport',
        departureDate: '[name="dpFromDate"]',
        toDate: '[name="dpToDate"]',
        passengerInput: '.passenger-input',
        partnerCarouselImage: 'app-search-flight .banner_search_div #carouselExampleCaptions .carousel-item img',
        fromflightSearch: '[name="dpFromDate"]',
        toflightSearch: '[name="dptToDate"]',
        partnerCarouselItem: 'app-search-flight .banner_search_div #carouselExampleCaptions .carousel-item',
        partnerCarouselSection: 'app-search-flight section.search-landing',
        partnerCarouselExampleCaptions: 'app-search-flight .banner_search_div #carouselExampleCaptions',
        partnerLetsFlyButton: '.lets_fly_button',
        partnerFlightsTab: '.flights_tab',
        passengerSelectButton: '.btn.btn-primary.botton-Ok',
        oneWayFlightForm: '#searchOneWayFlight',
        multiCityFlightForm: '#searchMultiCityFlight',
        flightSearchGroup: '.mat-button-toggle-group'
    };

    self.init = () => {
        self.setEvents();
    };

    self.setEvents = () => {
        const eventType = Insider.browser.isDesktop() ? 'click' : 'touchend';

        const { partnerFlightForm, partnerLetsFlyButton, partnerFlightToName, oneWayFlightForm, multiCityFlightForm,
            partnerFlightFromName, departureDate, toDate, passengerInput, passengerSelectButton, toCityFullName,
            fromCityFullName } = selectors;

        Insider.eventManager.once(`${ eventType }.lets:fly:148386`,
            `${ partnerLetsFlyButton }, ${ passengerSelectButton }`, () => {
                if (!Insider.dom(multiCityFlightForm).exists() &&
                (!Insider.dom(partnerFlightForm).hasClass('ng-invalid') ||
                !Insider.dom(oneWayFlightForm).hasClass('ng-invalid'))) {
                    const data = {
                        toCity: Insider.dom(partnerFlightToName).text().trim(),
                        toCityFullName: Insider.dom(toCityFullName).text().trim(),
                        cityFrom: Insider.dom(partnerFlightFromName).text().trim(),
                        fromCityFullName: Insider.dom(fromCityFullName).text().trim(),
                        departureDate: self.setDateFormat(Insider.dom(departureDate).val() ?? ''),
                        returnDate: self.setDateFormat(Insider.dom(toDate).val() ?? ''),
                        passenger: (Insider.dom(passengerInput).val() ?? '').split(',')
                    };

                    self.setStorage(data);
                }
            });
    };

    self.setStorage = (data) => {
        const { toCity, cityFrom, departureDate, returnDate, passenger } = data;

        if (toCity !== '' && toCity !== 'Departure' && toCity !== 'Destination' && toCity !== 'الوجهة') {
            const currency = Insider.systemRules.call('getCurrency');
            const passengerData = {
                adultCount: '0',
                childCount: '0',
                infantCount: '0',
            };

            let { adultCount, childCount, infantCount } = passengerData;

            passenger.forEach((item) => {
                if (item.includes('Adult') || item.includes('بالغ') || item.includes('بالغين')) {
                    adultCount = String(item.trim().split(' ')[0]);
                } else if (item.includes('Child') || item.includes('طفل') || item.includes('الأطفال')) {
                    childCount = String(item.trim().split(' ')[0]);
                } else if (item.includes('Infant') || item.includes('رضيع') || item.includes('الرضع')) {
                    infantCount = String(item.trim().split(' ')[0]);
                }
            });

            const twoWaySearchUrl =  `https://www.flyadeal.com/${ isArabic ? 'ar' : 'en' }/search-flight?origin1=${ cityFrom }&destination1=${ toCity }&departure1=${ departureDate }&adt1=${ adultCount }&chd1=${ childCount }&inf1=${ infantCount }&currency=${ currency }&source=airtrfx&origin2=${ toCity }&destination2=${ cityFrom }&departure2=${ returnDate }&adt2=${ adultCount }&chd2=${ childCount }&inf2=${ infantCount }`;
            const oneWaySearchUrl =  `https://www.flyadeal.com/${ isArabic ? 'ar' : 'en' }/search-flight?origin1=${ cityFrom }&destination1=${ toCity }&departure1=${ departureDate }&adt1=${ adultCount }&chd1=${ childCount }&inf1=${ infantCount }&currency=${ currency }`;

            const url = Insider.dom('[value="fight_search_return"]').hasClass('mat-button-toggle-checked') ?
                twoWaySearchUrl : oneWaySearchUrl;

            Insider.storage.localStorage.set({
                name: storageName,
                value: url,
            });
        }

    };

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

    return self.init();
})({});
/* OPT-148386 END */