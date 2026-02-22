/* OPT-109704 START */
((self) => {
    self.init = () => {
        self.isUserSawExpensiveHotel();
        self.isUserVisitedMoreThanFivePagesWithoutReservation();
    };

    self.isUserSawExpensiveHotel = () => {
        const isUserSawExpensiveHotel = Insider.storage.localStorage.get('ins-is-user-saw-expensive-hotel-109704') || false;

        if (!isUserSawExpensiveHotel) {
            if (Insider.fns.hasParameter('search')) {
                Insider.dom('.price').accessNodes(function (price) {
                    price = Number(price.textContent.split('₺').at(-1).replace('.', ''));

                    if (price > 20000) {
                        Insider.storage.localStorage.set({
                            name: 'ins-is-user-saw-expensive-hotel-109704',
                            value: true
                        });
                    }
                });
            } else if (Insider.systemRules.call('isOnProductPage')) {
                if (Insider.systemRules.call('getCurrentProduct').price > 20000) {
                    Insider.storage.localStorage.set({
                        name: 'ins-is-user-saw-expensive-hotel-109704',
                        value: true
                    });
                }
            }
        }
    };

    self.isUserVisitedMoreThanFivePagesWithoutReservation = () => {
        let visitedPageCount = Insider.storage.localStorage.get('ins-visited-page-count-109704') || 0;

        Insider.storage.localStorage.set({
            name: 'ins-visited-page-count-109704',
            value: ++visitedPageCount
        });

        if (Insider.fns.hasParameter('reservation') && visitedPageCount >= 5) {
            Insider.storage.localStorage.set({
                name: 'ins-is-user-visited-reservation-page-109704',
                value: true
            });
        }
    };

    self.init();
})({});
/* OPT-109704 END */

/* OPT-114041 START */
((self) => {
    'use strict';

    const mainStorage = 'ins-visited-pages-114041';
    const storageValues = Insider.storage.localStorage.get(mainStorage) || {
        /* OPT-120517 START */
        engelliVisitor: false,
        romantizmVisitor: false,
        evcilHayvanVisitor: false,
        muhafazakarVisitor: false,
        balayiVisitor: false,
        spaVisitor: false,
        herSeyDahilVisitor: false,
        cocukVisitor: false,
        saatlikVisitor: false,
        kayakVisitor: false,
        termalVisitor: false,
        villalarVisitor: false,
        kiralikVisitor: false,
    };
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');
    const pageList = {
        engelli: {
            keywords: ['engelli', 'engelli dostu', 'tekerlekli sandalye', 'engelli otelleri'],
            storageName: 'engelliVisitor'
        },
        evcilHayvan: {
            keywords: ['evcil hayvan', 'evcil hayvan dostu'],
            storageName: 'evcilHayvanVisitor'
        },
        romantizm: {
            keywords: ['jakuzi', 'şömine', 'romantizm'],
            storageName: 'romantizmVisitor'
        },
        muhafazakar: {
            keywords: ['alkolsüz her şey dahil', 'alkolsüz ultra her şey dahil', 'alkollü içecek yok',
                'köpüksüz şarap veya alkolsüz içecek', 'helal büfe', 'tesettür oteli', 'bay / bayan ayrı yüzme havuzu',
                'islami', 'helal'],
            storageName: 'muhafazakarVisitor'
        },
        balayi: {
            keywords: ['romantizm/balayı', 'balayı suit'],
            storageName: 'balayiVisitor'
        },
        spa: {
            keywords: ['spa ve sağlık merkezi', 'spa/sağlık merkezi', 'spa otelleri', 'spa bar', 'sauna', 'masaj',
                'ücretsiz hamam/sauna kullanımı', 'türk hamamı', 'spa\'da %10 indirim'],
            storageName: 'spaVisitor'
        },
        herSeyDahil: {
            keywords: ['her şey dahil', 'ultra her şey dahil', '24 saat her şey dahil', 'izole her şey dahil',
                'ultra her şey dahil', 'alkolsüz her şey dahil', 'alkolsüz ultra her şey dahil',
                'mega ultra her şey dahil', 'high class ultra her şey dahil', 'süperior her şey dahil',
                'deluxe her şey dahil', 'elite class ultra her şey dahil', 'ultimate her şey dahil',
                'her şey dahil plus', 'luxury her şey dahil'],
            storageName: 'herSeyDahilVisitor'
        },
        cocuk: {
            keywords: ['çocuk', 'çocuk dostu'],
            storageName: 'cocukVisitor'
        },
        kayak: {
            keywords: ['kayak', 'ski', 'erciyes', 'palandöken', 'saklıkent', 'uludağ', 'kartalkaya',
                'uludağ birinci bölge', 'kartepe', 'uludağ ikinci bölge', 'ılgaz davraz', 'sarıkamış'],
            storageName: 'kayakVisitor'
        },
        termal: {
            keywords: ['termal', 'kaplıca'],
            storageName: 'termalVisitor'
        },
        villalar: {
            keywords: ['villalar'],
            storageName: 'villaVisitor'
        },
        kiralikEvler: {
            keywords: ['kiralık evler', 'kiralık daireler'],
            storageName: 'kiralikVisitor'
        },
        saatlikOda: {
            keywords: ['saatlik oda'],
            storageName: 'saatlikVisitor'
        },
        /* OPT-120517 END */
    };

    self.init = () => {
        setTimeout(() => {
            self.setVisits();
            self.checkChildCount();
        }, 3000);
    };

    self.setVisits = () => {
        let keywordText = '';

        /* OPT-120517 START */
        if (isOnProductPage) {
            keywordText = Insider.dom('#features').text().toLowerCase();
        }
        /* OPT-120517 END */

        Object.values(pageList).some((page) => {
            let isKeywordFound = false;

            isKeywordFound = page.keywords.some((keyword) => keywordText.includes(keyword));

            return isKeywordFound && self.setStorageValues(page.storageName);
        });
    };

    self.setStorageValues = (name) => {
        storageValues[name] = true;

        Insider.storage.localStorage.set({
            name: mainStorage,
            value: storageValues,
            expires: 30
        });
    };

    self.checkChildCount = () => {
        isOnProductPage && /* OPT-120517 */
            (Insider.dom('input[data-testid="roomAndGuestBtn"]').attr('value') || '').toLowerCase().includes('çocuk') &&
            self.setStorageValues(pageList.cocuk.storageName);
    };

    self.init();
})({});
/* OPT-114041 END */