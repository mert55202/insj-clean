/* OPT-49264 Start */
(function (self) {
    var builderId = Insider.browser.isTablet() ? 4234 : (Insider.browser.isMobile() ? 4233 : 4232);
    var variationId = Insider.campaign.userSegment.segments[builderId];
    var pushId = 2010;
    var locale = Insider.storage.cookie.get('AKAMAI_SAA_LOCALE_COOKIE') || 'en_UK';

    if (locale === 'en_UK') {
        pushId = 2010;
    } else if (locale === 'zh_CN') {
        pushId = 2097;
    } else if (locale === 'zh_TW') {
        pushId = 2099;
    } else if (locale === 'in_ID') {
        pushId = 2085;
    } else if (locale === 'ja_JP') {
        pushId = 2083;
    } else if (locale === 'ko_KR') {
        pushId = 2095;
    } else if (locale === 'th_TH') {
        pushId = 2101;
    } else if (locale === 'vi_VN') {
        pushId = 2103;
    } else if (locale === 'de_DE') {
        pushId = 2091;
    } else if (locale === 'fr_FR') {
        pushId = 2089;
    } else if (locale === 'it_IT') {
        pushId = 2093;
    } else if (locale === 'nl_NL') {
        pushId = 2087;
    } else if (locale === 'ru_RU') {
        pushId = 2105;
    } else if (locale === 'es_ES') {
        pushId = 2107;
    } else if (locale === 'pt_BR') {
        pushId = 2109;
    }

    var webpushTexts = {
        en_UK: {
            essential: {
                title: 'Complete your booking to {destinationCity}',
                description: 'Book with confidence now with complimentary rebooking, and fares from {lowestCurrency} {lowestFare}.',
                button: 'Book Now',
            },
            leisure: {
                title: 'Complete your booking to {destinationCity}',
                description: 'Book with confidence now with complimentary rebooking, and fares from {lowestCurrency} {lowestFare}.',
                button: 'Book Now',
            },
            na: {
                title: 'Complete your booking to {destinationCity}',
                description: 'Book with confidence now with complimentary rebooking, and fares from {lowestCurrency} {lowestFare}.',
                button: 'Book Now',
            },
            sell: {
                title: 'Complete your booking to {destinationCity}',
                description: 'Book with confidence now with complimentary rebooking, and fares from {lowestCurrency} {lowestFare}.',
                button: 'Book Now',
            },
        },
        zh_CN: {
            essential: {
                title: '完成您前往{destinationCity}的预订',
                description: '立即预订，享免费重新预订政策。票价从 {lowestCurrency} {lowestFare} 起。',
                button: '立即预订',
            },
            leisure: {
                title: '完成您前往{destinationCity}的预订',
                description: '立即预订，享免费重新预订政策。票价从 {lowestCurrency} {lowestFare} 起。',
                button: '立即预订',
            },
            na: {
                title: '完成您前往{destinationCity}的预订',
                description: '立即预订，享免费重新预订政策。票价从 {lowestCurrency} {lowestFare} 起。',
                button: '立即预订',
            },
            sell: {
                title: '完成您前往{destinationCity}的预订',
                description: '立即预订，享免费重新预订政策。票价从 {lowestCurrency} {lowestFare} 起。',
                button: '立即预订',
            },
        },
        zh_TW: {
            essential: {
                title: '完成訂位購票前往{destinationCity}',
                description: '安心購票，現在預訂可享免費更改機票的彈性，票價自 {lowestCurrency} {lowestFare} 起。',
                button: '立即預訂',
            },
            leisure: {
                title: '完成訂位購票前往{destinationCity}',
                description: '安心購票，現在預訂可享免費更改機票的彈性，票價自 {lowestCurrency} {lowestFare} 起。',
                button: '立即預訂',
            },
            na: {
                title: '完成訂位購票前往{destinationCity}',
                description: '安心購票，現在預訂可享免費更改機票的彈性，票價自 {lowestCurrency} {lowestFare} 起。',
                button: '立即預訂',
            },
            sell: {
                title: '完成訂位購票前往{destinationCity}',
                description: '安心購票，現在預訂可享免費更改機票的彈性，票價自 {lowestCurrency} {lowestFare} 起。',
                button: '立即預訂',
            },
        },
        in_ID: {
            essential: {
                title: 'Selesaikan pemesanan Anda ke {destinationCity}',
                description: 'Pesan dengan percaya diri sekarang dengan pemesanan ulang tanpa biaya, dan tarif mulai dari {lowestCurrency} {lowestFare}.',
                button: 'Pesan sekarang',
            },
            leisure: {
                title: 'Selesaikan pemesanan Anda ke {destinationCity}',
                description: 'Pesan dengan percaya diri sekarang dengan pemesanan ulang tanpa biaya, dan tarif mulai dari {lowestCurrency} {lowestFare}.',
                button: 'Pesan sekarang',
            },
            na: {
                title: 'Selesaikan pemesanan Anda ke {destinationCity}',
                description: 'Pesan dengan percaya diri sekarang dengan pemesanan ulang tanpa biaya, dan tarif mulai dari {lowestCurrency} {lowestFare}.',
                button: 'Pesan sekarang',
            },
            sell: {
                title: 'Selesaikan pemesanan Anda ke {destinationCity}',
                description: 'Pesan dengan percaya diri sekarang dengan pemesanan ulang tanpa biaya, dan tarif mulai dari {lowestCurrency} {lowestFare}.',
                button: 'Pesan sekarang',
            },
        },
        ja_JP: {
            essential: {
                title: '{destinationCity}への予約を完了する',
                description: '予約変更手数料が無料に。今予約して、安心してご旅行を。運賃は {lowestCurrency} {lowestFare} から。',
                button: '今すぐ予約',
            },
            leisure: {
                title: '{destinationCity}への予約を完了する',
                description: '予約変更手数料が無料に。今予約して、安心してご旅行を。運賃は {lowestCurrency} {lowestFare} から。',
                button: '今すぐ予約',
            },
            na: {
                title: '{destinationCity}への予約を完了する',
                description: '予約変更手数料が無料に。今予約して、安心してご旅行を。運賃は {lowestCurrency} {lowestFare} から。',
                button: '今すぐ予約',
            },
            sell: {
                title: '{destinationCity}への予約を完了する',
                description: '予約変更手数料が無料に。今予約して、安心してご旅行を。運賃は {lowestCurrency} {lowestFare} から。',
                button: '今すぐ予約',
            },
        },
        ko_KR: {
            essential: {
                title: '{destinationCity}행 항공편 예약하기',
                description: '변경 수수료 걱정없이 안심하고 예약하세요. 최저 운임 {lowestCurrency} {lowestFare} 부터 이용 가능합니다.',
                button: '지금 예약하기',
            },
            leisure: {
                title: '{destinationCity}행 항공편 예약하기',
                description: '변경 수수료 걱정없이 안심하고 예약하세요. 최저 운임 {lowestCurrency} {lowestFare} 부터 이용 가능합니다.',
                button: '지금 예약하기',
            },
            na: {
                title: '{destinationCity}행 항공편 예약하기',
                description: '변경 수수료 걱정없이 안심하고 예약하세요. 최저 운임 {lowestCurrency} {lowestFare} 부터 이용 가능합니다.',
                button: '지금 예약하기',
            },
            sell: {
                title: '{destinationCity}행 항공편 예약하기',
                description: '변경 수수료 걱정없이 안심하고 예약하세요. 최저 운임 {lowestCurrency} {lowestFare} 부터 이용 가능합니다.',
                button: '지금 예약하기',
            },
        },
        th_TH: {
            essential: {
                title: 'ทำการจองของคุณให้สำเร็จสำหรับไป {destinationCity}',
                description: 'จองด้วยความมั่นใจตอนนี้กับการจองใหม่โดยไม่มีค่าธรรมเนียมและราคาค่าโดยสารเริ่มต้น {lowestCurrency} {lowestFare}',
                button: 'จองตอนนี้',
            },
            leisure: {
                title: 'ทำการจองของคุณให้สำเร็จสำหรับไป {destinationCity}',
                description: 'จองด้วยความมั่นใจตอนนี้กับการจองใหม่โดยไม่มีค่าธรรมเนียมและราคาค่าโดยสารเริ่มต้น {lowestCurrency} {lowestFare}',
                button: 'จองตอนนี้',
            },
            na: {
                title: 'ทำการจองของคุณให้สำเร็จสำหรับไป {destinationCity}',
                description: 'จองด้วยความมั่นใจตอนนี้กับการจองใหม่โดยไม่มีค่าธรรมเนียมและราคาค่าโดยสารเริ่มต้น {lowestCurrency} {lowestFare}',
                button: 'จองตอนนี้',
            },
            sell: {
                title: 'ทำการจองของคุณให้สำเร็จสำหรับไป {destinationCity}',
                description: 'จองด้วยความมั่นใจตอนนี้กับการจองใหม่โดยไม่มีค่าธรรมเนียมและราคาค่าโดยสารเริ่มต้น {lowestCurrency} {lowestFare}',
                button: 'จองตอนนี้',
            },
        },
        vi_VN: {
            essential: {
                title: 'Hoàn tất đặt chỗ đến {destinationCity}',
                description: 'Đặt chỗ tự tin ngay bây giờ với ưu đãi được đặt lại miễn phí, với giá vé chỉ từ {lowestCurrency} {lowestFare}',
                button: 'Đặt ngay',
            },
            leisure: {
                title: 'Hoàn tất đặt chỗ đến {destinationCity}',
                description: 'Đặt chỗ tự tin ngay bây giờ với ưu đãi được đặt lại miễn phí, với giá vé chỉ từ {lowestCurrency} {lowestFare}',
                button: 'Đặt ngay',
            },
            na: {
                title: 'Hoàn tất đặt chỗ đến {destinationCity}',
                description: 'Đặt chỗ tự tin ngay bây giờ với ưu đãi được đặt lại miễn phí, với giá vé chỉ từ {lowestCurrency} {lowestFare}',
                button: 'Đặt ngay',
            },
            sell: {
                title: 'Hoàn tất đặt chỗ đến {destinationCity}',
                description: 'Đặt chỗ tự tin ngay bây giờ với ưu đãi được đặt lại miễn phí, với giá vé chỉ từ {lowestCurrency} {lowestFare}',
                button: 'Đặt ngay',
            },
        },
        de_DE: {
            essential: {
                title: 'Schliessen Sie Ihre Buchung nach {destinationCity} ab',
                description: 'Buchen Sie jetzt vertrauensvoll mit der Möglichkeit kostenlos umzubuchen und Tarifen ab {lowestCurrency} {lowestFare}.',
                button: 'Jetzt buchen',
            },
            leisure: {
                title: 'Schliessen Sie Ihre Buchung nach {destinationCity} ab',
                description: 'Buchen Sie jetzt vertrauensvoll mit der Möglichkeit kostenlos umzubuchen und Tarifen ab {lowestCurrency} {lowestFare}.',
                button: 'Jetzt buchen',
            },
            na: {
                title: 'Schliessen Sie Ihre Buchung nach {destinationCity} ab',
                description: 'Buchen Sie jetzt vertrauensvoll mit der Möglichkeit kostenlos umzubuchen und Tarifen ab {lowestCurrency} {lowestFare}.',
                button: 'Jetzt buchen',
            },
            sell: {
                title: 'Schliessen Sie Ihre Buchung nach {destinationCity} ab',
                description: 'Buchen Sie jetzt vertrauensvoll mit der Möglichkeit kostenlos umzubuchen und Tarifen ab {lowestCurrency} {lowestFare}.',
                button: 'Jetzt buchen',
            },
        },
        fr_FR: {
            essential: {
                title: 'Finalisez votre réservation vers {destinationCity}',
                description: 'Réservez en toute sérénité avec notre politique de modification gratuite, et nos tarifs dès {lowestCurrency} {lowestFare}',
                button: 'Réserver maintenant',
            },
            leisure: {
                title: 'Finalisez votre réservation vers {destinationCity}',
                description: 'Réservez en toute sérénité avec notre politique de modification gratuite, et nos tarifs dès {lowestCurrency} {lowestFare}',
                button: 'Réserver maintenant',
            },
            na: {
                title: 'Finalisez votre réservation vers {destinationCity}',
                description: 'Réservez en toute sérénité avec notre politique de modification gratuite, et nos tarifs dès {lowestCurrency} {lowestFare}',
                button: 'Réserver maintenant',
            },
            sell: {
                title: 'Finalisez votre réservation vers {destinationCity}',
                description: 'Réservez en toute sérénité avec notre politique de modification gratuite, et nos tarifs dès {lowestCurrency} {lowestFare}',
                button: 'Réserver maintenant',
            },
        },
        it_IT: {
            essential: {
                title: 'Completa la tua prenotazione per {destinationCity}',
                description: 'Prenotate in serenità grazie alla nostra riprenotazione gratuita e tariffe a partire da {lowestCurrency} {lowestFare}.',
                button: 'Prenotate ora',
            },
            leisure: {
                title: 'Completa la tua prenotazione per {destinationCity}',
                description: 'Prenotate in serenità grazie alla nostra riprenotazione gratuita e tariffe a partire da {lowestCurrency} {lowestFare}.',
                button: 'Prenotate ora',
            },
            na: {
                title: 'Completa la tua prenotazione per {destinationCity}',
                description: 'Prenotate in serenità grazie alla nostra riprenotazione gratuita e tariffe a partire da {lowestCurrency} {lowestFare}.',
                button: 'Prenotate ora',
            },
            sell: {
                title: 'Completa la tua prenotazione per {destinationCity}',
                description: 'Prenotate in serenità grazie alla nostra riprenotazione gratuita e tariffe a partire da {lowestCurrency} {lowestFare}.',
                button: 'Prenotate ora',
            },
        },
        nl_NL: {
            essential: {
                title: 'Rond uw boeking af naar {destinationCity}',
                description: 'Boek zonder zorgen met gratis omboeken, en tarieven vanaf {lowestCurrency} {lowestFare}.',
                button: 'Boek nu',
            },
            leisure: {
                title: 'Rond uw boeking af naar {destinationCity}',
                description: 'Boek zonder zorgen met gratis omboeken, en tarieven vanaf {lowestCurrency} {lowestFare}.',
                button: 'Boek nu',
            },
            na: {
                title: 'Rond uw boeking af naar {destinationCity}',
                description: 'Boek zonder zorgen met gratis omboeken, en tarieven vanaf {lowestCurrency} {lowestFare}.',
                button: 'Boek nu',
            },
            sell: {
                title: 'Rond uw boeking af naar {destinationCity}',
                description: 'Boek zonder zorgen met gratis omboeken, en tarieven vanaf {lowestCurrency} {lowestFare}.',
                button: 'Boek nu',
            },
        },
        ru_RU: {
            essential: {
                title: 'Завершите бронирование для перелета в {destinationCity}',
                description: 'Бронируйте уверенно и бесплатно вносите изменения при необходимости. Тарифы от {lowestCurrency} {lowestFare}.',
                button: 'Забронировать',
            },
            leisure: {
                title: 'Завершите бронирование для перелета в {destinationCity}',
                description: 'Бронируйте уверенно и бесплатно вносите изменения при необходимости. Тарифы от {lowestCurrency} {lowestFare}.',
                button: 'Забронировать',
            },
            na: {
                title: 'Завершите бронирование для перелета в {destinationCity}',
                description: 'Бронируйте уверенно и бесплатно вносите изменения при необходимости. Тарифы от {lowestCurrency} {lowestFare}.',
                button: 'Забронировать',
            },
            sell: {
                title: 'Завершите бронирование для перелета в  {destinationCity}',
                description: 'Бронируйте уверенно и бесплатно вносите изменения при необходимости. Тарифы от {lowestCurrency} {lowestFare}.',
                button: 'Забронировать',
            },
        },
        es_ES: {
            essential: {
                title: 'Complete su reserva a {destinationCity}',
                description: 'Reserve ahora con confianza, con cambios de reserva gratuitos y tarifas a partir de {lowestCurrency} {lowestFare}.',
                button: 'Reserve ahora',
            },
            leisure: {
                title: 'Complete su reserva a {destinationCity}',
                description: 'Reserve ahora con confianza, con cambios de reserva gratuitos y tarifas a partir de {lowestCurrency} {lowestFare}.',
                button: 'Reserve ahora',
            },
            na: {
                title: 'Complete su reserva a {destinationCity}',
                description: 'Reserve ahora con confianza, con cambios de reserva gratuitos y tarifas a partir de {lowestCurrency} {lowestFare}.',
                button: 'Reserve ahora',
            },
            sell: {
                title: 'Complete su reserva a {destinationCity}',
                description: 'Reserve ahora con confianza, con cambios de reserva gratuitos y tarifas a partir de {lowestCurrency} {lowestFare}.',
                button: 'Reserve ahora',
            },
        },
        pt_BR: {
            essential: {
                title: 'Conclua a sua reserva para {destinationCity}',
                description: 'Reserve com confiança agora com uma nova reserva gratuita e tarifas a partir de {lowestCurrency} {lowestFare}.',
                button: 'Agende agora',
            },
            leisure: {
                title: 'Conclua a sua reserva para {destinationCity}',
                description: 'Reserve com confiança agora com uma nova reserva gratuita e tarifas a partir de {lowestCurrency} {lowestFare}.',
                button: 'Agende agora',
            },
            na: {
                title: 'Conclua a sua reserva para {destinationCity}',
                description: 'Reserve com confiança agora com uma nova reserva gratuita e tarifas a partir de {lowestCurrency} {lowestFare}.',
                button: 'Agende agora',
            },
            sell: {
                title: 'Conclua a sua reserva para {destinationCity}',
                description: 'Reserve com confiança agora com uma nova reserva gratuita e tarifas a partir de {lowestCurrency} {lowestFare}.',
                button: 'Agende agora',
            },
        }
    };

    var title = webpushTexts[locale || 'en_UK'].na.title;
    var description = webpushTexts[locale || 'en_UK'].na.description;
    var pushURL = 'https://www.singaporeair.com/';
    var storageName = 'ins-last-booked-flight-49264';
    /* OPT-64181 START */
    var triggeredPushesStorageName = 'ins-triggered-pushes-64181';
    var triggeredPushes = Insider.storage.localStorage.get(triggeredPushesStorageName) || [];
    /* OPT-64181 END */

    self.init = function () {
        if (Insider.systemRules.call('isOnProductPage') || Insider.fns.hasParameter('flightsearch/searchFlight.form')) {
            self.trackTravel();
        } else if (!Insider.fns.hasParameter('/flightsearch')) {
            self.checkTravelFile();
        }

        self.sendGoal();
    };

    self.trackTravel = function () {
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = today.getFullYear();

        today = mm + '-' + dd + '-' + yyyy;
        
        var origin = window.flightOrigin || Insider.utils.getDataFromDataLayer('origin');
        var destination = window.flightDest || Insider.utils.getDataFromDataLayer('destination');
        var destinationCity = Insider.utils.getDataFromDataLayer('destination-city');
        var lowestFare = Insider.utils.getDataFromDataLayer('lowestFare');
        var lowestCurrency = Insider.utils.getDataFromDataLayer('currencyOfFares');
        var lowestTripType = Insider.utils.getDataFromDataLayer('typeOfTrip');
        var lowestDepartureDate = Insider.utils.getDataFromDataLayer('departureDate');
        var lowestArrivalDate = Insider.utils.getDataFromDataLayer('returnDate');
        var lowestLoggedDate = today;
        var lowestCabin = Insider.utils.getDataFromDataLayer('cabin');
        var url = Insider.systemRules.call('getCurrentProduct').url;

        if (url.indexOf('aws-') > -1) {
            url = url.replace('singaporeair.com', (window.partner_site.host || ''));
        }

        var departureDate = Insider.utils.getDataFromDataLayer('departureDate');
        var returnDate = Insider.utils.getDataFromDataLayer('returnDate');
        var pax = Insider.utils.getDataFromDataLayer('numOfAdults') + '-' +
            Insider.utils.getDataFromDataLayer('numOfChildren') + '-' +
            Insider.utils.getDataFromDataLayer('numOfInfants');
        var flightSummary = origin + '-' + destination + '-' + departureDate + '-' + returnDate + '-' + pax; /* OPT-64181 */

        Insider.storage.set({
            name: storageName,
            value: {
                origin: origin,
                destination: destination,
                destinationCity: destinationCity,
                lowestFare: lowestFare,
                lowestCurrency: lowestCurrency,
                lowestTripType: lowestTripType,
                lowestDepartureDate: lowestDepartureDate,
                lowestArrivalDate: lowestArrivalDate,
                lowestLoggedDate: lowestLoggedDate,
                lowestCabin: lowestCabin,
                url: url,
                /* OPT-64181 START */
                pushId: pushId,
                flightSummary: flightSummary,
                /* OPT-64181 END */
            },
            expires: 7
        });
    };

    self.checkTravelFile = function () {
        var lastBookingData = Insider.storage.get(storageName) || {};

        if (!Insider.fns.hasKey(lastBookingData)) {
            return false;
        }

        Insider.__external.TravelComeback49264.getTravelsFromFile(function (response) {
            var storageData = Insider.storage.get(storageName) || {};
            var parsedResponse = response['Sheet1'] || [];
            var existTravels = parsedResponse.filter(function (travel) {
                return travel.From === storageData.origin && storageData.destination === travel.To &&
                    (travel.Status === 'Essential' || travel.Status === 'Leisure' || travel.Status === 'Sell' || travel.Status === 'N.A.');
            })[0];

            if (Insider.fns.hasKey(existTravels)) {
                var device = Insider.browser.isMobile() ? 'Mobile' : 'Desktop';
                var isLeisure = existTravels.Status === 'Leisure';
                var isEssential = existTravels.Status === 'Essential';
                var isSell = existTravels.Status === 'Sell';
                var isNA = existTravels.Status === 'N.A.';

                /* OPT-64181 START */
                triggeredPushes.push(storageData);

                Insider.storage.localStorage.set({
                    name: triggeredPushesStorageName,
                    value: triggeredPushes,
                    expires: 7
                });
                /* OPT-64181 END */

                pushURL = storageData.url
                    .replace('{Destination}', existTravels.To)
                    .replace('{Origin}', existTravels.From);

                if (isLeisure) {
                    title = webpushTexts[locale || 'en_UK'].leisure.title;
                    description = webpushTexts[locale || 'en_UK'].leisure.description;
                }

                if (isEssential) {
                    title = webpushTexts[locale || 'en_UK'].essential.title;
                    description = webpushTexts[locale || 'en_UK'].essential.description;
                }

                if (isSell) {
                    title = webpushTexts[locale || 'en_UK'].sell.title;
                    description = webpushTexts[locale || 'en_UK'].sell.description;
                }
                
                if (isNA) {
                    title = webpushTexts[locale || 'en_UK'].na.title;
                    description = webpushTexts[locale || 'en_UK'].na.description;
                }

                //if (!isEssential && !isLeisure && !isSell) {
                //    pushURL = 'https://www.singaporeair.com/flightsearch/plantravel';
                //}

                if (locale === 'en_UK') {
                    description = description.replace('{destinationCity}', storageData.destinationCity);
                    description = description.replace('{lowestCurrency}', storageData.lowestCurrency);
                    var dataLowestFare = parseInt(storageData.lowestFare).toLocaleString("en-US");
                    description = description.replace('{lowestFare}', dataLowestFare);
                    
                    Insider.__external.TravelComeback49264.triggerConversionPush({
                        pushId: pushId,
                        action: 'set',
                        banner: 'https://www.singaporeair.com/saar5/_desktop/DestinationMastheads/' + device + '/' +
                            existTravels.To + '.jpg',
                        title: title.replace('{destinationCity}', storageData.destinationCity),
                        description: description,
                        buttonFirstUrl: pushURL,
                        link: pushURL
                    });
                } else {
                    Insider.__external.TravelComeback49264.triggerConversionPush({
                        pushId: pushId,
                        action: 'set',
                        banner: 'https://www.singaporeair.com/saar5/_desktop/DestinationMastheads/' + device + '/' +
                            existTravels.To + '.jpg',
                        title: title.replace('{destinationCity}', Insider.__external.translateWordOPT40147(storageData.destinationCity)),
                        description: description.replace('{destinationCity}', Insider.__external.translateWordOPT40147(storageData.destinationCity)),
                        buttonFirstUrl: pushURL,
                        link: pushURL
                    });
                }

                Insider.storage.remove(storageName);

                Insider.campaign.custom.show(variationId);
            }
        });
    };

    /* OPT-64181 START */
    self.sendGoal = function () {
        if (Insider.fns.hasParameter('externalFlightSearchView.form') &&
            document.referrer.indexOf('/bookingExternal-flow.form?execution' > -1)) {
            triggeredPushes = Insider.storage.localStorage.get(triggeredPushesStorageName) || [];

            var origin = window.flightOrigin || Insider.utils.getDataFromDataLayer('origin');
            var destination = window.flightDest || Insider.utils.getDataFromDataLayer('destination');
            var departureDate = Insider.utils.getDataFromDataLayer('departureDate');
            var returnDate = Insider.utils.getDataFromDataLayer('returnDate');
            var pax = Insider.utils.getDataFromDataLayer('numOfAdults') + '-' +
                Insider.utils.getDataFromDataLayer('numOfChildren') + '-' +
                Insider.utils.getDataFromDataLayer('numOfInfants');
            var flightSummary = origin + '-' + destination + '-' + departureDate + '-' + returnDate + '-' + pax;
            var goalFlight = triggeredPushes.filter(function (triggeredPush) {
                return triggeredPush.flightSummary === flightSummary;
            })[0] || {};
            var pushName = (Insider.webPush.campaigns.filter(function (campaign) {
                return Number(campaign.id) === goalFlight.pushId;
            })[0] || {});
            
            pushName = pushName.productAlias || pushName.pa;

            if (Insider.fns.hasKey(goalFlight)) {
                new Insider.log('w').setBrowserInfo().append({
                    type: 'webPush',
                    campId: goalFlight.pushId,
                    logType: 'camp-join',
                    dynamicContentExist: true,
                    isMobile: Insider.browser.isMobile(),
                    ref: encodeURI(window.location.href) + '?webPushId=' + btoa(goalFlight.pushId),
                    referer: encodeURI(window.location.href) + '?webPushId=' + btoa(goalFlight.pushId),
                    primaryAction: Insider.fns.hasParameter('insider-primary-action'),
                    secondaryAction: Insider.fns.hasParameter('insider-secondary-action'),
                    table: 'webPushLogs'
                }).send();

                (window.dataLayer || []).push({
                    event: 'INSIDER',
                    INSIDER: 'INSIDER',
                    eventcategory: 'INSIDER',
                    eventaction: pushName + '-clicks-webpush',
                    eventlabel: '(push ID: ' + goalFlight.pushId + ')'
                });

                var deleteSentPushInformation = triggeredPushes.filter(function (triggeredPush) {
                    return triggeredPush.flightSummary !== flightSummary;
                });

                Insider.storage.localStorage.set({
                    name: triggeredPushesStorageName,
                    value: deleteSentPushInformation,
                    expires: 7
                });
            }
        }
    };
    /* OPT-64181 END */

    self.init();
})({});

false;
/* OPT-49264 End */
