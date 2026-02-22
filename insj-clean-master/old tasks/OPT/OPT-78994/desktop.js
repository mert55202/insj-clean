/* OPT-49376 Start */
if (Insider.__external.travelBannerConfig49376) {
    var config = Insider.__external.travelBannerConfig49376;
    var isLeisure = config.status === 'Leisure';
    var isEssential = config.status === 'Essential';
    var isSell = config.status === 'Sell';
    var language = Insider.systemRules.call('getLang');
    var locale = Insider.storage.cookie.get('AKAMAI_SAA_LOCALE_COOKIE') || 'en_UK';
    
    var url = config.url ||
        Insider.__external.TravelComeback49264.getFlightUrl(config);
        
    var dataLowestFare = parseInt(config.dataLowestFare).toLocaleString("en-US");
    var dataLowestCurrency = config.dataLowestCurrency;
    var dataLowestTripType = config.dataLowestTripType;
    var dataLowestDepartureDate = config.dataLowestDepartureDate
    var dataLowestArrivalDate = config.dataLowestArrivalDate;
    var dataLowestLoggedDate = config.dataLowestLoggedDate;
    var dataLowestCabin = config.datalowestCabin;

    /* OPT-51458 START */
    var mastHeadTexts = {
        en_UK: {
            essential: {
                title: 'Complete your booking to {destinationCity}',
                description: 'Book with confidence now with complimentary rebooking, <br>and fares from <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Book now',
            },
            leisure: {
                title: 'Complete your booking to {destinationCity}',
                description: 'Book with confidence now with complimentary rebooking, <br>and fares from <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Book now',
            },
            na: {
                title: 'Complete your booking to {destinationCity}',
                description: 'Book with confidence now with complimentary rebooking, <br>and fares from <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Book now',
            },
            sell: {
                title: 'Complete your booking to {destinationCity}',
                description: 'Book with confidence now with complimentary rebooking, <br>and fares from <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Book now',
            },            
        },
        zh_CN: {
            essential: {
                title: '完成您前往{destinationCity}的预订',
                description: '立即预订，享免费重新预订政策。<br>票价从 <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b> 起。',
                ctabutton: '查询价格',
            },
            leisure: {
                title: '完成您前往{destinationCity}的预订',
                description: '立即预订，享免费重新预订政策。<br>票价从 <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b> 起。',
                ctabutton: '查询价格',
            },
            na: {
                title: '完成您前往{destinationCity}的预订',
                description: '立即预订，享免费重新预订政策。<br>票价从 <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b> 起。',
                ctabutton: '查询价格',
            },
            sell: {
                title: '完成您前往{destinationCity}的预订',
                description: '立即预订，享免费重新预订政策。<br>票价从 <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b> 起。',
                ctabutton: '查询价格',
            },             
        },
        zh_TW: {
            essential: {
                title: '完成訂位購票前往{destinationCity}',
                description: '安心購票，現在預訂可享免費更改機票的彈性，<br>票價自 <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b> 起。',
                ctabutton: '搜尋票價',
            },
            leisure: {
                title: '完成訂位購票前往{destinationCity}',
                description: '安心購票，現在預訂可享免費更改機票的彈性，<br>票價自 <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b> 起。',
                ctabutton: '搜尋票價',
            },
            na: {
                title: '完成訂位購票前往{destinationCity}',
                description: '安心購票，現在預訂可享免費更改機票的彈性，<br>票價自 <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b> 起。',
                ctabutton: '搜尋票價',
            },
            sell: {
                title: '完成訂位購票前往{destinationCity}',
                description: '安心購票，現在預訂可享免費更改機票的彈性，<br>票價自 <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b> 起。',
                ctabutton: '搜尋票價',
            },             
        },
        in_ID: {
            essential: {
                title: 'Selesaikan pemesanan Anda ke {destinationCity}',
                description: 'Pesan dengan percaya diri sekarang dengan pemesanan ulang tanpa biaya, dan tarif mulai dari <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Cari tarif',
            },
            leisure: {
                title: 'Selesaikan pemesanan Anda ke {destinationCity}',
                description: 'Pesan dengan percaya diri sekarang dengan pemesanan ulang tanpa biaya, dan tarif mulai dari <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Cari tarif',
            },
            na: {
                title: 'Selesaikan pemesanan Anda ke {destinationCity}',
                description: 'Pesan dengan percaya diri sekarang dengan pemesanan ulang tanpa biaya, dan tarif mulai dari <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Cari tarif',
            },
            sell: {
                title: 'Selesaikan pemesanan Anda ke {destinationCity}',
                description: 'Pesan dengan percaya diri sekarang dengan pemesanan ulang tanpa biaya, dan tarif mulai dari <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Cari tarif',
            },             
        },
        ja_JP: {
            essential: {
                title: '{destinationCity}への予約を完了する',
                description: '予約変更手数料が無料に。今予約して、安心してご旅行を。運賃は <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b> から。',
                ctabutton: '運賃を検索する',
            },
            leisure: {
                title: '{destinationCity}への予約を完了する',
                description: '予約変更手数料が無料に。今予約して、安心してご旅行を。運賃は <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b> から。',
                ctabutton: '運賃を検索する',
            },
            na: {
                title: '{destinationCity}への予約を完了する',
                description: '予約変更手数料が無料に。今予約して、安心してご旅行を。運賃は <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b> から。',
                ctabutton: '運賃を検索する',
            },
            sell: {
                title: '{destinationCity}への予約を完了する',
                description: '予約変更手数料が無料に。今予約して、安心してご旅行を。運賃は <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b> から。',
                ctabutton: '運賃を検索する'
            },             
        },
        ko_KR: {
            essential: {
                title: '{destinationCity}행 항공편 예약하기',
                description: '변경 수수료 걱정없이 안심하고 예약하세요. 최저 운임 <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>부터 이용 가능합니다.',
                ctabutton: '운임 조회',
            },
            leisure: {
                title: '{destinationCity}행 항공편 예약하기',
                description: '변경 수수료 걱정없이 안심하고 예약하세요. 최저 운임 <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>부터 이용 가능합니다.',
                ctabutton: '운임 조회',
            },
            na: {
                title: '{destinationCity}행 항공편 예약하기',
                description: '변경 수수료 걱정없이 안심하고 예약하세요. 최저 운임 <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>부터 이용 가능합니다.',
                ctabutton: '운임 조회',
            },
            sell: {
                title: '{destinationCity}행 항공편 예약하기',
                description: '변경 수수료 걱정없이 안심하고 예약하세요. 최저 운임 <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>부터 이용 가능합니다.',
                ctabutton: '운임 조회',
            },             
        },
        th_TH: {
            essential: {
                title: 'ทำการจองของคุณให้สำเร็จสำหรับไป {destinationCity}',
                description: 'จองด้วยความมั่นใจตอนนี้กับการจองใหม่โดยไม่มีค่าธรรมเนียมและราคาค่าโดยสารเริ่มต้น <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'ค้นหาราคา',
            },
            leisure: {
                title: 'ทำการจองของคุณให้สำเร็จสำหรับไป {destinationCity}',
                description: 'จองด้วยความมั่นใจตอนนี้กับการจองใหม่โดยไม่มีค่าธรรมเนียมและราคาค่าโดยสารเริ่มต้น <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'ค้นหาราคา',
            },
            na: {
                title: 'ทำการจองของคุณให้สำเร็จสำหรับไป {destinationCity}',
                description: 'จองด้วยความมั่นใจตอนนี้กับการจองใหม่โดยไม่มีค่าธรรมเนียมและราคาค่าโดยสารเริ่มต้น <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'ค้นหาราคา',
            },
            sell: {
                title: 'ทำการจองของคุณให้สำเร็จสำหรับไป {destinationCity}',
                description: 'จองด้วยความมั่นใจตอนนี้กับการจองใหม่โดยไม่มีค่าธรรมเนียมและราคาค่าโดยสารเริ่มต้น <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'ค้นหาราคา',
            },             
        },
        vi_VN: {
            essential: {
                title: 'Hoàn tất đặt chỗ đến {destinationCity}',
                description: 'Đặt chỗ tự tin ngay bây giờ với ưu đãi được đặt lại miễn phí, với giá vé chỉ từ <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Tìm giá vé',
            },
            leisure: {
                title: 'Hoàn tất đặt chỗ đến {destinationCity}',
                description: 'Đặt chỗ tự tin ngay bây giờ với ưu đãi được đặt lại miễn phí, với giá vé chỉ từ <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Tìm giá vé',
            },
            na: {
                title: 'Hoàn tất đặt chỗ đến {destinationCity}',
                description: 'Đặt chỗ tự tin ngay bây giờ với ưu đãi được đặt lại miễn phí, với giá vé chỉ từ <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Tìm giá vé',
            },
            sell: {
                title: 'Hoàn tất đặt chỗ đến {destinationCity}',
                description: 'Đặt chỗ tự tin ngay bây giờ với ưu đãi được đặt lại miễn phí, với giá vé chỉ từ <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Tìm giá vé',
            },             
        },
        de_DE: {
            essential: {
                title: 'Schliessen Sie Ihre Buchung nach {destinationCity} ab',
                description: 'Buchen Sie jetzt vertrauensvoll mit der Möglichkeit kostenlos umzubuchen und Tarifen ab <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Tarife suchen',
            },
            leisure: {
                title: 'Schliessen Sie Ihre Buchung nach {destinationCity} ab',
                description: 'Buchen Sie jetzt vertrauensvoll mit der Möglichkeit kostenlos umzubuchen und Tarifen ab <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Tarife suchen',
            },
            na: {
                title: 'Schliessen Sie Ihre Buchung nach {destinationCity} ab',
                description: 'Buchen Sie jetzt vertrauensvoll mit der Möglichkeit kostenlos umzubuchen und Tarifen ab <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Tarife suchen',
            },
            sell: {
                title: 'Schliessen Sie Ihre Buchung nach {destinationCity} ab',
                description: 'Buchen Sie jetzt vertrauensvoll mit der Möglichkeit kostenlos umzubuchen und Tarifen ab <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Tarife suchen',
            },             
        },
        fr_FR: {
            essential: {
                title: 'Finalisez votre réservation vers {destinationCity}',
                description: 'Réservez en toute sérénité avec notre politique de modification gratuite, et nos tarifs dès <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Rechercher des tarifs',
            },
            leisure: {
                title: 'Finalisez votre réservation vers {destinationCity}',
                description: 'Réservez en toute sérénité avec notre politique de modification gratuite, et nos tarifs dès <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Rechercher des tarifs',
            },
            na: {
                title: 'Finalisez votre réservation vers {destinationCity}',
                description: 'Réservez en toute sérénité avec notre politique de modification gratuite, et nos tarifs dès <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Rechercher des tarifs',
            },
            sell: {
                title: 'Finalisez votre réservation vers {destinationCity}',
                description: 'Réservez en toute sérénité avec notre politique de modification gratuite, et nos tarifs dès <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Rechercher des tarifs',
            },             
        },
        it_IT: {
            essential: {
                title: 'Completa la tua prenotazione per {destinationCity}',
                description: 'Prenotate in serenità grazie alla nostra riprenotazione gratuita e tariffe a partire da <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Cerca Tariffe',
            },
            leisure: {
                title: 'Completa la tua prenotazione per {destinationCity}',
                description: 'Prenotate in serenità grazie alla nostra riprenotazione gratuita e tariffe a partire da <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Cerca Tariffe',
            },
            na: {
                title: 'Completa la tua prenotazione per {destinationCity}',
                description: 'Prenotate in serenità grazie alla nostra riprenotazione gratuita e tariffe a partire da <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Cerca Tariffe',
            },
            sell: {
                title: 'Completa la tua prenotazione per {destinationCity}',
                description: 'Prenotate in serenità grazie alla nostra riprenotazione gratuita e tariffe a partire da <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Cerca Tariffe',
            },             
        },
        nl_NL: {
            essential: {
                title: 'Rond uw boeking af naar {destinationCity}',
                description: 'Boek zonder zorgen met gratis omboeken, en tarieven vanaf  <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Zoek tarieven',
            },
            leisure: {
                title: 'Rond uw boeking af naar {destinationCity}',
                description: 'Boek zonder zorgen met gratis omboeken, en tarieven vanaf  <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Zoek tarieven',
            },
            na: {
                title: 'Rond uw boeking af naar {destinationCity}',
                description: 'Boek zonder zorgen met gratis omboeken, en tarieven vanaf  <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Zoek tarieven',
            },
            sell: {
                title: 'Rond uw boeking af naar {destinationCity}',
                description: 'Boek zonder zorgen met gratis omboeken, en tarieven vanaf  <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Zoek tarieven',
            },             
        },
        ru_RU: {
            essential: {
                title: 'Завершите бронирование для перелета в {destinationCity}',
                description: 'Бронируйте уверенно и бесплатно вносите изменения при необходимости. Тарифы от <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Поиск тарифов',
            },
            leisure: {
                title: 'Завершите бронирование для перелета в {destinationCity}',
                description: 'Бронируйте уверенно и бесплатно вносите изменения при необходимости. Тарифы от <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Поиск тарифов',
            },
            na: {
                title: 'Завершите бронирование для перелета в {destinationCity}',
                description: 'Бронируйте уверенно и бесплатно вносите изменения при необходимости. Тарифы от <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Поиск тарифов',
            },
            sell: {
                title: 'Завершите бронирование для перелета в {destinationCity}',
                description: 'Бронируйте уверенно и бесплатно вносите изменения при необходимости. Тарифы от <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Поиск тарифов',
            },             
        },
        es_ES: {
            essential: {
                title: 'Complete su reserva a {destinationCity}',
                description: 'Reserve ahora con confianza, con cambios de reserva gratuitos y tarifas a partir de  <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Buscar tarifas',
            },
            leisure: {
                title: 'Complete su reserva a {destinationCity}',
                description: 'Reserve ahora con confianza, con cambios de reserva gratuitos y tarifas a partir de  <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Buscar tarifas',
            },
            na: {
                title: 'Complete su reserva a {destinationCity}',
                description: 'Reserve ahora con confianza, con cambios de reserva gratuitos y tarifas a partir de  <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Buscar tarifas',
            },
            sell: {
                title: 'Complete su reserva a {destinationCity}',
                description: 'Reserve ahora con confianza, con cambios de reserva gratuitos y tarifas a partir de  <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Buscar tarifas',
            },             
        },
        pt_BR: {
            essential: {
                title: 'Conclua a sua reserva para {destinationCity}',
                description: 'Reserve com confiança agora com uma nova reserva gratuita e tarifas a partir de <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Pesquisa de Tarifas',
            },
            leisure: {
                title: 'Conclua a sua reserva para {destinationCity}',
                description: 'Reserve com confiança agora com uma nova reserva gratuita e tarifas a partir de <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Pesquisa de Tarifas',
            },
            na: {
                title: 'Conclua a sua reserva para {destinationCity}',
                description: 'Reserve com confiança agora com uma nova reserva gratuita e tarifas a partir de <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Pesquisa de Tarifas',
            },
            sell: {
                title: 'Conclua a sua reserva para {destinationCity}',
                description: 'Reserve com confiança agora com uma nova reserva gratuita e tarifas a partir de <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Pesquisa de Tarifas',
            },             
        }        
    };

    var title = mastHeadTexts[locale || 'en_UK'].na.title;
    var description = mastHeadTexts[locale || 'en_UK'].na.description;
    var ctabutton = mastHeadTexts[locale || 'en_UK'].na.ctabutton;
    
    //if (!isLeisure && !isEssential && !isSell) {
    //    url = 'https://www.singaporeair.com/flightsearch/plantravel?itm_source=rtgmasthead';
    //}
    
    if (isLeisure) {
        title = mastHeadTexts[locale || 'en_UK'].leisure.title;
        description = mastHeadTexts[locale || 'en_UK'].leisure.description;
        ctabutton = mastHeadTexts[locale || 'en_UK'].leisure.ctabutton;
    }
    if (isEssential) {
        title = mastHeadTexts[locale || 'en_UK'].essential.title;
        description = mastHeadTexts[locale || 'en_UK'].essential.description;
        ctabutton = mastHeadTexts[locale || 'en_UK'].essential.ctabutton;
    }
    if (isSell) {
        title = mastHeadTexts[locale || 'en_UK'].sell.title;
        description = mastHeadTexts[locale || 'en_UK'].sell.description;
        ctabutton = mastHeadTexts[locale || 'en_UK'].sell.ctabutton;
    }

    /* OPT-51458 END */

    var imageUrlFormats = {
        setA: 'https://www.singaporeair.com/saar5/_desktop/DestinationMastheads/{Device}/{Destination}.jpg',
        setB: 'https://www.singaporeair.com/saar5/_desktop/DestinationMastheads/{Device}/{Destination}.jpg'
    };
    var selectedImageFormat = imageUrlFormats.setA;
    var device = Insider.browser.isMobile() ? 'Mobile' : 'Desktop';

    if ((config.origin === 'SIN' || config.destination === 'SIN') && config.status === 'Leisure') {
        selectedImageFormat = imageUrlFormats.setB;
    }

    if (locale === 'en_UK') {
        var bannerChange = typeof Insider.__external.MastheadBannerTextChange === 'function' && new Insider.__external.MastheadBannerTextChange({
            variationId: 'c7939',
            titleText: title.replace('{destinationCity}', config.destinationCity),
            subText: description.replace('{destinationCity}', config.destinationCity),
            CTAButtonText: ctabutton.replace('{destinationCity}', config.destinationCity),
            titleCss: 'font-weight: 100; font-size: 31px !important; top: 50px; position: relative; color: white',
            subTextCss: 'margin-top: 9px; font-size: 1.1rem !important; top: 43px; position: relative; color: white',
            CTAButtonCss: 'margin-top: 0px !important; font-size: 12px !important; top: 38px; position: relative; color: white; border-radius: 3px; border: 1px solid #FFFFFF; padding: 5px 30px; text-transform: uppercase; font-size: 12px !important; letter-spacing: 1.5px;',
            mastheadTextContainerCss: 'top: -30px; position: relative;',
            bannerImage: selectedImageFormat.replace('{Destination}', config.destination).replace('{Device}', device),
            CTAButtonUrl: url
        });
    } else {
        var bannerChange = typeof Insider.__external.MastheadBannerTextChange === 'function' && new Insider.__external.MastheadBannerTextChange({
            variationId: 'c7939',
            titleText: title.replace('{destinationCity}', Insider.__external.translateWordOPT40147(config.destinationCity)),
            subText: description.replace('{destinationCity}', Insider.__external.translateWordOPT40147(config.destinationCity)),
            CTAButtonText: ctabutton.replace('{destinationCity}', Insider.__external.translateWordOPT40147(config.destinationCity)),
            titleCss: 'font-weight: 100; font-size: 31px !important; top: 50px; position: relative; color: white',
            subTextCss: 'margin-top: 9px; font-size: 1.1rem !important; top: 43px; position: relative; color: white',
            CTAButtonCss: 'margin-top: 0px !important; font-size: 12px !important; top: 38px; position: relative; color: white; border-radius: 3px; border: 1px solid #FFFFFF; padding: 5px 30px; text-transform: uppercase; font-size: 12px !important; letter-spacing: 1.5px;',
            mastheadTextContainerCss: 'top: -30px; position: relative;',
            bannerImage: selectedImageFormat.replace('{Destination}', config.destination).replace('{Device}', device),
            CTAButtonUrl: url
        });        
    }

    bannerChange.init();
}
/* OPT-49376 End */