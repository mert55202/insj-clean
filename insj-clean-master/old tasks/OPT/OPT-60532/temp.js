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

    var dataLowestFare = parseInt('config.dataLowestFare').toLocaleString('en-US'); /* OPT-77480 START-END */
    var dataLowestCurrency = config.dataLowestCurrency;
    var dataLowestTripType = config.dataLowestTripType;
    var dataLowestDepartureDate = config.dataLowestDepartureDate;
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
                title: 'Subscribe for travel updates to {destinationCity}',
                description: 'Find out where we are currently flying to and sign up to receive updates for your preferred destination',
                ctabutton: 'Sign up now',
            },
            sell: {
                title: 'Complete your booking to {destinationCity}',
                description: 'Book with confidence now with complimentary rebooking, <br>and fares from <b>' + dataLowestCurrency + ' ' + dataLowestFare + '</b>.',
                ctabutton: 'Book now',
            },
            descriptionWithoutFare: 'Book with confidence now with complimentary rebooking.' /* OPT-77480 START-END */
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
                title: '订阅{destinationCity}的旅行信息更新',
                description: '查看我们目前直飞的目的地，并订阅您的心意目的地旅行信息更新',
                ctabutton: '即刻订阅',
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
                title: '訂閱前往{destinationCity}的最新旅行訊息',
                description: '查看我們目前飛往的目的地，並訂閱喜好目的地的最新訊息。',
                ctabutton: '立即訂閱',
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
                title: 'Berlangganan untuk pembaruan perjalanan ke {destinationCity}',
                description: 'Cari tahu ke mana kami terbang saat ini dan daftar untuk menerima pembaruan untuk tujuan pilihan Anda',
                ctabutton: 'Daftar sekarang',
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
                title: '{destinationCity}への最新の旅行情報を購読する',
                description: '現在運航している都市を確認して、お気に入りの目的地の最新情報をお受け取りください',
                ctabutton: '登録する',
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
                title: '{destinationCity}에 대한 여행 제한 정책 구독하기',
                description: '회원에 가입하고 현재 운항 중인 항공편 확인 및 선호 여행지에 대한 여행 제한 정책을 받아보세요',
                ctabutton: '가입하기',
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
                title: 'สมัครรับข้อมูลอัปเดตสำหรับการเดินทางไป{destinationCity}',
                description: 'ค้นหาว่าปัจจุบันเราบินไปที่ใดบ้างและสมัครเพื่อรับข้อมูลอัปเดตสำหรับจุดหมายปลายทางที่คุณต้องการ',
                ctabutton: 'สมัครตอนนี้',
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
                title: 'Đăng ký nhận thông tin cập nhật về du lịch tới {destinationCity}',
                description: 'Tìm hiểu các thành phố chúng tôi đang khai thác và đăng ký nhận thông tin cập nhập cho điểm đến ưa thích của quý khách',
                ctabutton: 'Đăng ký ngay',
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
                title: 'Abonnieren Sie unsere Reise-Updates für {destinationCity}',
                description: 'Finden Sie heraus, wohin wir derzeit fliegen und melden Sie sich an, um Updates für Ihr bevorzugtes Reiseziel zu erhalten',
                ctabutton: 'Melden Sie sich jetzt an',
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
                title: 'Inscrivez-vous pour recevoir les alertes de voyage vers {destinationCity}',
                description: 'Découvrez où nous volons actuellement et inscrivez-vous pour recevoir les mises à jour de vos destinations préférées',
                ctabutton: 'Inscrivez-vous maintenant',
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
                title: 'Iscriviti per  ricevere gli aggiornamenti di viaggio per {destinationCity}',
                description: 'Scoprite dove stiamo attualmente volando e iscrivetevi per ricevere aggiornamenti sulla vostra destinazione preferita',
                ctabutton: 'Iscriviti subito',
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
                title: 'Meld u aan voor reisupdates naar {destinationCity}',
                description: 'Ontdek waar we momenteel naartoe vliegen en meld u aan om updates te ontvangen voor uw favoriete bestemming ',
                ctabutton: 'Meld u nu aan',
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
                title: 'Подпишитесь на рассылку новостей о путешествии в {destinationCity}',
                description: 'Узнайте, куда мы в настоящее время летаем, и подпишитесь на новостную рассылку по вашему выбранному направлению.',
                ctabutton: 'Зарегистрируйтесь сейчас',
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
                title: 'Suscríbase a las actualizaciones de viajes a {destinationCity}',
                description: 'Averigüe a dónde estamos volando actualmente y suscríbase para recibir actualizaciones sobre su destino preferido',
                ctabutton: 'Inscríbase ahora',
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
                title: 'Inscreva-se para receber atualizações de viagens para {destinationCity}',
                description: 'Descubra para onde estamos voando no momento e inscreva-se para receber atualizações sobre o destino de sua preferência',
                ctabutton: 'Inscrever-se agora',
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

    if (!isLeisure && !isEssential && !isSell) {
        url = 'https://www.singaporeair.com/flightsearch/plantravel?itm_source=rtgmasthead';
    }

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

    /* OPT-77480 START */
    if (!dataLowestFare || dataLowestFare === 'NaN') {
        description = mastHeadTexts[locale || 'en_UK'].descriptionWithoutFare || '';
    }
    /* OPT-77480 END */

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