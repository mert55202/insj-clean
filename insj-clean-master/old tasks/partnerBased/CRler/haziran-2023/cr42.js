/* OPT-118849 START */
((self) => {
    'use strict';

    const storageName = 'attribute-values-118849';
    const storagePageVisits = {};
    const pageUrls = {
        /* OPT-124158 START */
        mainPage: {
            unwanted: [
                'https://hepiyi.com.tr/urunler/kasko',
                'https://hepiyi.com.tr/urunler/trafik-sigortasi',
                'https://hepiyi.com.tr/urunler/tamamlayici-saglik-sigortasi',
                'https://hepiyi.com.tr/kasko/form/arac-bilgileri',
                'https://hepiyi.com.tr/kasko/form/meslek-secimi',
                'https://hepiyi.com.tr/kasko/form/iletisim-bilgileri',
                'https://hepiyi.com.tr/trafik-sigortasi/form/arac-bilgileri',
                'https://hepiyi.com.tr/trafik-sigortasi/form/iletisim-bilgileri',
                'https://hepiyi.com.tr/trafik-sigortasi/form/sms-dogrulama',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/kisi-bilgileri',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/iletisim-bilgileri',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/sms-dogrulama',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/kisi-secimi',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/sigortali-secimi',
                'https://hepiyi.com.tr/kasko/teklif/teklifler',
                'https://hepiyi.com.tr/kasko/teklif/teklif-kisisellestir',
                'https://hepiyi.com.tr/kasko/teklif/avantaj',
                'https://hepiyi.com.tr/kasko/teklif/teklif-detayi',
                'https://hepiyi.com.tr/trafik-sigortasi/teklif/teklifler',
                'https://hepiyi.com.tr/trafik-sigortasi/teklif/avantaj',
                'https://hepiyi.com.tr/trafik-sigortasi/teklif/teklif-detayi',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/teklif/teklifler',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/teklif/teklif-kisisellestir',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/teklif/teklif-detayi',
                'https://hepiyi.com.tr/kasko/odeme/guvenli-odeme',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/guvenli-odeme',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/guvenli-odeme',
                'https://hepiyi.com.tr/kasko/odeme/tamamlandi',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/tamamlandi',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/tamamlandi',
                'https://hepiyi.com.tr/kasko/odeme/hata',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/hata',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/hata',
                'https://hepiyi.com.tr/kasko/odeme/sonuc',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/sonuc',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/sonuc'
            ],
            categories: {
                main: ['https://hepiyi.com.tr/']
            }
        },
        categoryPage: {
            unwanted: [
                'https://hepiyi.com.tr/kasko/form/arac-bilgileri',
                'https://hepiyi.com.tr/kasko/form/meslek-secimi',
                'https://hepiyi.com.tr/kasko/form/iletisim-bilgileri',
                'https://hepiyi.com.tr/trafik-sigortasi/form/arac-bilgileri',
                'https://hepiyi.com.tr/trafik-sigortasi/form/iletisim-bilgileri',
                'https://hepiyi.com.tr/trafik-sigortasi/form/sms-dogrulama',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/kisi-bilgileri',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/iletisim-bilgileri',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/sms-dogrulama',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/kisi-secimi',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/sigortali-secimi',
                'https://hepiyi.com.tr/kasko/teklif/teklifler',
                'https://hepiyi.com.tr/kasko/teklif/teklif-kisisellestir',
                'https://hepiyi.com.tr/kasko/teklif/avantaj',
                'https://hepiyi.com.tr/kasko/teklif/teklif-detayi',
                'https://hepiyi.com.tr/trafik-sigortasi/teklif/teklifler',
                'https://hepiyi.com.tr/trafik-sigortasi/teklif/avantaj',
                'https://hepiyi.com.tr/trafik-sigortasi/teklif/teklif-detayi',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/teklif/teklifler',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/teklif/teklif-kisisellestir',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/teklif/teklif-detayi',
                'https://hepiyi.com.tr/kasko/odeme/guvenli-odeme',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/guvenli-odeme',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/guvenli-odeme',
                'https://hepiyi.com.tr/kasko/odeme/tamamlandi',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/tamamlandi',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/tamamlandi',
                'https://hepiyi.com.tr/kasko/odeme/hata',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/hata',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/hata',
                'https://hepiyi.com.tr/kasko/odeme/sonuc',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/sonuc',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/sonuc'
            ],
            categories: {
                automobile: ['https://hepiyi.com.tr/urunler/kasko-sigortasi'],
                traffic: ['https://hepiyi.com.tr/urunler/trafik-sigortasi'],
                health: ['https://hepiyi.com.tr/urunler/tamamlayici-saglik-sigortasi']
            }
        },
        visitors: {
            unwanted: [
                'https://hepiyi.com.tr/kasko/teklif/teklifler',
                'https://hepiyi.com.tr/kasko/teklif/teklif-kisisellestir',
                'https://hepiyi.com.tr/kasko/teklif/avantaj',
                'https://hepiyi.com.tr/kasko/teklif/teklif-detayi',
                'https://hepiyi.com.tr/trafik-sigortasi/teklif/teklifler',
                'https://hepiyi.com.tr/trafik-sigortasi/teklif/avantaj',
                'https://hepiyi.com.tr/trafik-sigortasi/teklif/teklif-detayi',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/teklif/teklifler',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/teklif/teklif-kisisellestir',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/teklif/teklif-detayi',
                'https://hepiyi.com.tr/kasko/odeme/guvenli-odeme',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/guvenli-odeme',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/guvenli-odeme',
                'https://hepiyi.com.tr/kasko/odeme/tamamlandi',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/tamamlandi',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/tamamlandi',
                'https://hepiyi.com.tr/kasko/odeme/hata',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/hata',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/hata',
                'https://hepiyi.com.tr/kasko/odeme/sonuc',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/sonuc',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/sonuc'
            ],
            categories: {
                automobile: [
                    'https://hepiyi.com.tr/kasko/form/arac-bilgileri',
                    'https://hepiyi.com.tr/kasko/form/meslek-secimi',
                    'https://hepiyi.com.tr/kasko/form/iletisim-bilgileri',
                    'https://hepiyi.com.tr/kasko/form/sms-dogrulama'
                ],
                traffic: [
                    'https://hepiyi.com.tr/trafik-sigortasi/form/arac-bilgileri',
                    'https://hepiyi.com.tr/trafik-sigortasi/form/iletisim-bilgileri',
                    'https://hepiyi.com.tr/trafik-sigortasi/form/sms-dogrulama'
                ],
                health: [
                    'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/kisi-bilgileri',
                    'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/iletisim-bilgileri',
                    'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/sms-dogrulama',
                    'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/kisi-secimi',
                    'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/form/sigortali-secimi'
                ]
            }
        },
        offer: {
            unwanted: [
                'https://hepiyi.com.tr/kasko/odeme/guvenli-odeme',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/guvenli-odeme',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/guvenli-odeme',
                'https://hepiyi.com.tr/kasko/odeme/tamamlandi',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/tamamlandi',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/tamamlandi',
                'https://hepiyi.com.tr/kasko/odeme/hata',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/hata',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/hata',
                'https://hepiyi.com.tr/kasko/odeme/sonuc',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/sonuc',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/sonuc'
            ],
            categories: {
                automobile: [
                    'https://hepiyi.com.tr/kasko/teklif/teklifler',
                    'https://hepiyi.com.tr/kasko/teklif/teklif-kisisellestir',
                    'https://hepiyi.com.tr/kasko/teklif/avantaj',
                    'https://hepiyi.com.tr/kasko/teklif/teklif-detayi'
                ],
                traffic: [
                    'https://hepiyi.com.tr/trafik-sigortasi/teklif/teklifler',
                    'https://hepiyi.com.tr/trafik-sigortasi/teklif/avantaj',
                    'https://hepiyi.com.tr/trafik-sigortasi/teklif/teklif-detayi'
                ],
                health: [
                    'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/teklif/teklifler',
                    'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/teklif/teklif-kisisellestir',
                    'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/teklif/teklif-detayi'
                ]
            }
        },
        payment: {
            unwanted: [
                'https://hepiyi.com.tr/kasko/odeme/tamamlandi',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/tamamlandi',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/tamamlandi',
                'https://hepiyi.com.tr/kasko/odeme/hata',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/hata',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/hata',
                'https://hepiyi.com.tr/kasko/odeme/sonuc',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/sonuc',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/sonuc'
            ],
            categories: {
                automobile: ['https://hepiyi.com.tr/kasko/odeme/guvenli-odeme'],
                traffic: ['https://hepiyi.com.tr/trafik-sigortasi/odeme/guvenli-odeme'],
                health: ['https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/guvenli-odeme']
            }
        },
        policy: {
            unwanted: [
                'https://hepiyi.com.tr/kasko/odeme/hata',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/hata',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/hata',
                'https://hepiyi.com.tr/kasko/odeme/sonuc',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/sonuc',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/sonuc'
            ],
            categories: {
                automobile: ['https://hepiyi.com.tr/kasko/odeme/tamamlandi'],
                traffic: ['https://hepiyi.com.tr/trafik-sigortasi/odeme/tamamlandi'],
                health: ['https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/tamamlandi']
            }
        },
        error: {
            unwanted: [
                'https://hepiyi.com.tr/kasko/odeme/sonuc',
                'https://hepiyi.com.tr/trafik-sigortasi/odeme/sonuc',
                'https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/sonuc'
            ],
            categories: {
                automobile: ['https://hepiyi.com.tr/kasko/odeme/hata'],
                traffic: ['https://hepiyi.com.tr/trafik-sigortasi/odeme/hata'],
                health: ['https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/hata']
            }
        },
        result: {
            unwanted: [],
            categories: {
                automobile: ['https://hepiyi.com.tr/kasko/odeme/sonuc'],
                traffic: ['https://hepiyi.com.tr/trafik-sigortasi/odeme/sonuc'],
                health: ['https://hepiyi.com.tr/tamamlayici-saglik-sigortasi/odeme/sonuc']
            }
        }
        /* OPT-124158 END */
    };

    self.init = () => {
        if (!Insider.storage.localStorage.get(storageName)) {
            self.createInitialPageVisits();
            self.setStorage(storageName, storagePageVisits);
        }

        self.fillStorage();
    };

    self.createInitialPageVisits = () => {
        Object.keys(pageUrls).forEach((pageType) => {
            storagePageVisits[pageType] = {};

            Object.keys(pageUrls[pageType].categories).forEach((category) => {
                storagePageVisits[pageType][category] = { unwanted: false, wanted: false };
            });
        });
    };

    self.setStorage = (storageNameToSet, storageValueToSet) => {
        Insider.storage.localStorage.set({
            name: storageNameToSet,
            value: storageValueToSet,
            expires: 90
        });
    };

    self.fillStorage = () => {
        Object.keys(pageUrls).forEach((pageType) => {
            Object.keys(pageUrls[pageType].categories).forEach((category) => {
                if (pageUrls[pageType].unwanted.some((pageUrl) => Insider.fns.parseURL().rawHref === pageUrl)) {
                    self.changeStorageValue(pageType, [category, 'unwanted'], true);
                }

                if (pageUrls[pageType].categories[category].some((pageUrl) =>
                    Insider.fns.parseURL().rawHref === pageUrl)) {
                    self.changeStorageValue(pageType, [category, 'wanted'], true);
                } else {
                    self.changeStorageValue(pageType, [category, 'wanted'], false);
                }
            });
        });
    };

    self.changeStorageValue = (objectKey, keyType, objectValue) => {
        const [mainType, secondaryType] = keyType;
        const pageVisits = Insider.storage.localStorage.get(storageName);

        pageVisits[objectKey][mainType][secondaryType] = objectValue;

        self.setStorage(storageName, pageVisits);
    };

    self.init();
})({});
/* OPT-118849 END */


(((Insider.storage.localStorage.get('attribute-values-118849') || {}).error || {}).health || {}).wanted &&
!((((Insider.storage.localStorage.get('attribute-values-118849') || {}).error || {}).health || {}).unwanted); /* OPT-124158 */

(((Insider.storage.localStorage.get('attribute-values-118849') || {}).error || {}).traffic || {}).wanted &&
!((((Insider.storage.localStorage.get('attribute-values-118849') || {}).error || {}).traffic || {}).unwanted); /* OPT-124158 */

(((Insider.storage.localStorage.get('attribute-values-118849') || {}).error || {}).automobile || {}).wanted &&
!((((Insider.storage.localStorage.get('attribute-values-118849') || {}).error || {}).automobile || {}).unwanted); /* OPT-124158 */