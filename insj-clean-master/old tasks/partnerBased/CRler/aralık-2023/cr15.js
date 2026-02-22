/* OPT-43984 Start */
Insider.__external.currentLanguage = Insider.systemRules.call('getLang') || 'tr_TR';

Insider.__external.checkCampaignLanguage = function (variationId) {
    if (variationId) {
        var campaignLanguages = (Insider.campaign.get(variationId) || {}).lang || [];

        return campaignLanguages.indexOf(Insider.__external.currentLanguage) > -1 ||
            campaignLanguages.indexOf('all_ALL') > -1;
    }

    return false;
};
/* OPT-43984 End */

/* Release Start */
Insider.__external.sendCustomGoal = function (builderId, goalId, checkGoalExistence) {
    var goalOfCamp = Insider.goalBuilder.getGoalBuildersByBuilderId(builderId)[goalId];
    var variationId = Insider.campaign.userSegment.get()[builderId];
    var storageNameOfGoal = 'sp-goal-' + variationId + '-' + goalId;

    if (typeof goalOfCamp === 'undefined' ||
        (checkGoalExistence && Insider.storage.get(storageNameOfGoal, 'localStorage', true) !== null)) {
        return false;
    }

    goalOfCamp.goalList[0]['selectorString'] = 'true';
    Insider.goalBuilder.addGoalTracking();
};

Insider.__external.ajaxListener = function (callback) {
    'use strict';

    var oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob' &&
                this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(url, this.response, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};

spApi.customGoal = Insider.__external.sendCustomGoal;
spApi.sendCustomGoal = Insider.__external.sendCustomGoal;
spApi.sendNewCustomGoal = Insider.__external.sendCustomGoal;

spApi.customAjaxListener = Insider.__external.ajaxListener;

Insider.rules.call(54);
/* Release End */

//SD-43498
if (spApi.storageData('userLocation') === null) {
    spApi.storageData('userLocation', JSON.stringify({}));
}
//SD-43498

if (typeof window.loadPredictiveData === 'undefined') {
    spApi.conLog('loadPredictiveData defined');
    window.loadPredictiveData = function () {};
}

if (typeof spApi.insReversed === 'undefined' && spApi.customizationCamps.length > 0) {
    spApi.insReversed = true;
    spApi.customizationCamps = spApi.customizationCamps.reverse();
}

//SD-39362
spApi.checkUntilTargetDay = function (month, day) {
    var date = new Date();
    var thisMonth = date.getUTCMonth() + 1;
    var thisDay = date.getUTCDate();

    if (thisMonth < month) {
        return true;
    } else if (thisMonth === month) {
        return day >= thisDay;
    }

    return false;
};
//SD-39362

spApi.insCheckStartDate = function (insMinutes, insHours, insMonth, insDay, insYear) {
    var currentDate = new Date().getTime();
    /* OPT-10497 Start */
    var activeDate = new Date();

    activeDate.setMinutes(insMinutes);
    activeDate.setHours(insHours);
    activeDate.setMonth(insMonth - 1);
    activeDate.setDate(insDay);
    activeDate.setFullYear(insYear);

    activeDate = activeDate.getTime();

    /* OPT-10497 End */
    return activeDate <= currentDate;
};

if ((spApi.hasParameter('mobile-tr/ssl/bireysel_destek_kredisi_basvuru.page') ||
        spApi.hasParameter('bireysel/krediler/bireysel_destek_kredisi/ssl/basvuru.page')) &&
    typeof spApi.cartAfterAjaxListener === 'undefined') {
    spApi.cartAfterAjaxListener = true;

    spApi.customAjaxListener(function (url) {
        if (url.indexOf('application/credit/personal-credit-application-step6') !== -1 &&
            typeof spApi.afterPaymentInited === 'undefined') {
            sQuery('[class="wizard stage:(6)"]').elementLoadComplete(function () {
                spApi.afterPaymentInited = true;
                spApi.reInitOnChange();
            }, {
                i: 100,
                t: 60000
            });
        } else if (url.indexOf('personal-credit-application-campaign-detail') > -1) {
            setTimeout(function () {
                var priceSelector = sQuery('#lightBoxApplication #campaignDetailDiv .first div').eq(6);
                var waitElementLoad = setInterval(function () {
                    if (priceSelector.length === 1) {
                        clearInterval(waitElementLoad);

                        spApi.reInitOnChange();
                    }
                }, 200);

                setTimeout(function () {
                    clearInterval(waitElementLoad);
                }, 4000);
            }, 500);
        }
    });
}
//OPT-3443 End

/* OPT-13818 start */
spApi.customFastScrollMobile = function (config, showCampaignFallback) {
    var variationId = spApi.userSegments[config.builderId];

    if (typeof spApi['customFastScrollMobileListener' + variationId] !== 'undefined') {
        return false;
    }

    spApi['insCustomBounced' + variationId] = false;
    spApi['customFastScrollMobileListener' + variationId] = true;

    if (typeof config.element === 'undefined') {
        spApi.conLog('Variation ' + variationId + ': Custom Fast Scroll element is not found...');

        return false;
    }

    var triggerSpeed = 3;
    var scrollDirection = -1;
    var lastDate = new Date().getTime();
    var lastOffset = sQuery(config.element).scrollTop();

    config.element.addEventListener('scroll', function (event) {
        var delayInMs = event.timeStamp - lastDate;
        var offset = sQuery(config.element).scrollTop() - lastOffset;
        var speedPerMs = (offset / delayInMs).toFixed(2);

        if (scrollDirection * speedPerMs >= triggerSpeed) {
            if (spApi.storageData(campaignStorageName) !== null) {
                return false;
            }

            if (spApi['insCustomBounced' + variationId] !== true) {
                spApi['insCustomBounced' + variationId] = true;
                showCampaignFallback(variationId);
            }
        }

        lastDate = event.timeStamp;
        lastOffset = sQuery(config.element).scrollTop();
    });

    return true;
};
/* OPT-13818 end */

/* OPT-21983 Start */
/* OPT-100329 START */
(function () {
    var avansFormStorageName = 'ins-avans-hesap-form-filled';
    var calculateFormStorageName = 'ins-calculate-from-completed';

    var setStorage = function (storageName, status) {
        Insider.storage.set({
            name: storageName,
            value: status,
            expires: 90
        });
    };

    if (Insider.fns.hasParameter('overdraft-application-master') && !Insider.storage.get(avansFormStorageName)) {
        var totalStage = Insider.dom('.stages li').length || 5;

        setStorage(avansFormStorageName, false);

        if ((Insider.dom('.wizard').attr('class') || '').indexOf('stage:(' + totalStage + ')') > -1) {
            setStorage(avansFormStorageName, true);
        }
    } else if (Insider.fns.hasParameter('time-deposit-master')) {
        var calculateEvents = 'click.ins:calculate:start';
        var calculateSubmitEvents = 'click.ins:calculate:submit';

        Insider.eventManager.off(calculateEvents).on(calculateEvents, '.formFooter', function () {
            setStorage(calculateFormStorageName, false);
        });

        Insider.eventManager.off(calculateSubmitEvents).on(calculateSubmitEvents, '.calcResultsFooter', function () {
            setStorage(calculateFormStorageName, true);
        });
    }
})();
/* OPT-100329 END */
/* OPT-21983 End */

spApi.Last24H = function (maxLimit) {
    if ('undefined' === typeof maxLimit) {
        //SD-26784 maxLimit decreased from 4 to 1
        maxLimit = 1; // default value
    }

    /* 24 saat önceki date nesnesi oluşturulur */
    /* bu tarihden sonra görüntülenen kampanyaları belirleyebilmek için. */
    var targetDate = (new Date()).getTime();

    //SD-26784 24 Hours decreased to 30 Minutes
    targetDate = targetDate - (7 * 24 * 60 * 60 * 1000);
    targetDate = new Date(targetDate);

    /* gösterim yapmış custom cookileri alınır */
    var campCookies = (function () {
        var pairs = document.cookie.split(';');
        var cookies = [];

        for (var i = 0; i < pairs.length; i++) {
            var pair = pairs[i].split('=');

            if (pair[0].indexOf('sp-camp-c') !== -1) {
                cookies.push(sQuery.trim(pair[0]));
            }
        }

        return cookies;
    })();

    var campCookiesNew = [];

    sQuery.each(campCookies, function (i, camp) {
        if (typeof camp === 'undefined') {
            return;
        }

        var campId = (camp || '').replace(/[^0-9c]/g, '').replace('cc', 'c');

        if (spApi.hasText(((spApi.getCamp(campId).camp || '').customJs || ''), 'spApi.showPopup') && spApi.getCamp(campId).camp.id !== 'c2') {
            campCookiesNew.push(camp);
        }
    });

    var campSize = campCookiesNew.map(function (cookieName) {
        var campViewDate = new Date(JSON.parse(sQuery.cookie(cookieName)).viDa * 1000);

        if (campViewDate > targetDate) {
            return true;
        }

        return false;
    }).length;

    spApi.campSize = campSize;

    return campSize < maxLimit;
};

/* OPT-69032 - START */
Insider.__external.trackCustomSalesGoal = function (variationId) {
    'use strict';

    var isAfterPaymentPage = false;
    var isJoined = false;
    var campaignStorageName = 'sp-camp-' + variationId; /* OPT-112704 */
    var form = {
        avansHesap: {
            event: 'formSteps - 5',
            formName: 'public bireysel kmh',
            krediStatu: 'onay',
            goalId: 474
        },
        kobi: {
            event: 'formSteps - 5',
            formName: 'public kobi kmh',
            krediStatu: 'onay',
            goalId: 475
        },
        proaktif: {
            event: ['formSteps - 3', 'formSteps - 4'],
            formName: ['bireysel i̇htiyaç kredisi başvuru formu', 'partnership alisveris kredisi formu'],
            krediStatu: 'tamam',
            goalId: 476
        },
        kartlar: {
            event: 'kartlarbasvurutamam',
            pageType: 'kartlarbasvurutamam',
            goalId: 477
        },
        /* OPT-107672 START */
        sigorta: {
            event: 'sigortabuton',
            pageType: 'sigortatamam',
            goalId: 489,
        },
        /* OPT-107672 END */
        /* OPT-112704 START */
        tasit: {
            event: 'formSteps - 5',
            formName: 'Public Bireysel Taşıt Kredisi Başvuru Formu',
            krediStatu: 'tamam',
            goalId: 491,
        }
        /* OPT-112704 END */
    };
    var formType = '';
    var formKeys = Object.keys(form);

    isJoined = Object.keys(localStorage).some(function (item) {
        return item.indexOf(campaignStorageName) > -1; /* OPT-112704 */
    });

    if (!isJoined) {
        isJoined = (Insider.storage.localStorage.get(campaignStorageName) || {}).joined || false; /* OPT-112704 */
    }

    if (typeof dataLayer === 'object' && Array.isArray(dataLayer)) {
        dataLayer.forEach(function (data) {
            if (typeof data === 'object' && typeof data.form === 'object' &&
                typeof data.event === 'string' && typeof data.form.krediStatu === 'string') {
                var formName = data.form.formName.toLowerCase();
                var krediStatu = data.form.krediStatu.toLowerCase();

                if (data.event === form.avansHesap.event && formName.indexOf(form.avansHesap.formName) > -1) {
                    isAfterPaymentPage = krediStatu.indexOf(form.avansHesap.krediStatu) > -1;
                    formType = formKeys[0];
                } else if (data.event === form.kobi.event && formName.indexOf(form.kobi.formName) > -1) {
                    isAfterPaymentPage = krediStatu.indexOf(form.kobi.krediStatu) > -1;
                    formType = formKeys[1];
                } else if (form.proaktif.event.indexOf(data.event) > -1 &&
                    form.proaktif.formName.toString().indexOf(formName) > -1) {
                    isAfterPaymentPage = krediStatu.indexOf(form.proaktif.krediStatu) > -1;
                    formType = formKeys[2];
                /* OPT-112704 START */
                } else if (form.tasit.event.indexOf(data.event) > -1 &&
                    form.tasit.formName.toString().indexOf(formName) > -1) {
                    isAfterPaymentPage = krediStatu.indexOf(form.tasit.krediStatu) > -1;
                    formType = formKeys[5];
                }
                /* OPT-112704 END */
            } else if (typeof data === 'object' && typeof data.event === 'string' && typeof data.pageType === 'string' &&
                ((data.event === form.kartlar.event && data.pageType === form.kartlar.pageType) ||
                    (data.event === form.sigorta.event && data.pageType === form.sigorta.pageType))) { /* OPT-107672 */
                isAfterPaymentPage = true;
                formType = data.event === form.kartlar.event ? formKeys[3] : formKeys[4]; /* OPT-107672 */
            }
        });
    }

    /* OPT-112704 START */
    if (isJoined) {
        window.addEventListener('message', function (event) {
            var message = (event.data || '').toString().split('/');

            if (message[0] === variationId) {
                Insider.__external.sendCustomGoal(
                    Insider.campaign.getBuilderIdByVariationId(variationId),
                    message[1]
                );
            }
        });
    }

    if (isAfterPaymentPage && formType !== '') {
        ((window || {}).parent || {}).postMessage(variationId + '/' + (form[formType] || '').goalId, '*');
    }
    /* OPT-112704 END */
};
/* OPT-69032 - END */

/* OPT-108770 START */
(function () {
    Insider.eventManager.once('click.search:icon:108770', '.mainbar__search', function () {
        Insider.storage.localStorage.set({
            name: 'ins-search-clicked-108770',
            value: true,
            expires: 365
        });
    });
})();
/* OPT-108770 END */

/* s START */
((self) => {
    'use strict';

    const optNumber = 145068;
    const isDesktop = Insider.browser.isDesktop();
    const goalCampaignBuilderId = isDesktop ? 890 : 891;
    const goalCampaignVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(goalCampaignBuilderId);
    const storageName = `ins-visited-pages-${ optNumber }`;
    const attributes = Insider.storage.localStorage.get(storageName) || {};
    const attributesData = [
        {
            name: 'emekli_maas_odemeleri',
            url: 'https://www.garantibbva.com.tr/odemeler-ve-hizmetler/emekli-maas-odemeleri',
            condition: 'visit'
        },
        {
            name: 'altin_kurlari',
            url: 'https://www.garantibbva.com.tr/altin-kurlari',
            condition: 'visit'
        },
        {
            name: 'tasit_kredisi',
            url: 'https://www.garantibbva.com.tr/isim-icin/krediler/tasit-kredisi',
            condition: 'visit'
        },
        {
            name: 'mevduat_faizi_hesaplama',
            url: 'https://www.garantibbva.com.tr/mevduat/mevduat-faizi-hesaplama',
            condition: 'visit'
        },
        {
            name: 'doviz_kurlari',
            url: 'https://www.garantibbva.com.tr/doviz-kurlari',
            condition: 'visit'
        },
        {
            name: 'sigorta',
            url: 'https://www.garantibbva.com.tr/sigorta-ve-emeklilik/sigorta',
            condition: 'visit'
        },
        {
            name: 'sigorta_ve_emeklilik',
            url: 'https://www.garantibbva.com.tr/sigorta-ve-emeklilik',
            condition: 'visit'
        },
        {
            name: 'iletisim',
            url: 'https://www.garantibbva.com.tr/iletisim',
            condition: 'visit'
        },
        {
            name: 'mtv_odemesi',
            url: 'https://www.garantibbva.com.tr/odemeler-ve-hizmetler/mtv-odemesi',
            condition: 'visit'
        },
        {
            name: 'hisse_pay_senedi_piyasasi',
            url: 'https://www.garantibbva.com.tr/yatirim/hisse-pay-senedi-piyasasi',
            condition: 'visit'
        },
        {
            name: 'kartlar',
            urls: [
                'https://www.garantibbva.com.tr/kartlar/islem-taksitlendir',
                'https://www.garantibbva.com.tr/kartlar/islem-ertele',
                'https://www.garantibbva.com.tr/kartlar/ekstre-atlat'
            ],
            condition: 'visit'
        },
        {
            name: 'nakit',
            urls: [
                'https://www.garantibbva.com.tr/kartlar/nakit-cozumler-ve-odeme-kolayliklari',
                'https://www.garantibbva.com.tr/kartlar/nakit-avans',
                'https://www.garantibbva.com.tr/kartlar/ucretsiz-taksitli-nakit-avans'
            ],
            condition: 'visit|except:click:musteri_ol,giris_yap',
            selectors: {
                musteri_ol: '.link-dark, .link-wrapper, .sticky__wrapper .link.secondary',
                giris_yap: '#js-mainbar__login, .sticky__wrapper .js-open__popupwindow'
            }
        },
        {
            name: 'yatirim',
            urls: [
                'https://www.garantibbva.com.tr/yatirim/hisse-pay-senedi-piyasasi',
                'https://www.garantibbva.com.tr/yatirim-kosesi',
                'https://www.garantibbva.com.tr/yatirim'
            ],
            condition: 'visit'
        },
        {
            name: 'yatirim_fonlari',
            urls: [
                'https://www.garantibbva.com.tr/yatirim/yatirim-fonlari',
                'https://www.garantibbva.com.tr/yatirim/eurobond',
                'https://www.garantibbva.com.tr/yatirim/hazine-bonosu-devlet-tahvili',
                'https://www.garantibbva.com.tr/yatirim/hisse-pay-senedi-piyasasi',
                'https://www.garantibbva.com.tr/yatirim/garanti-bbva-e-trader',
                'https://www.garantibbva.com.tr/yatirim/repo',
                'https://www.garantibbva.com.tr/yatirim/yatirim-fonlari',
            ],
            condition: 'visit'
        },
        {
            name: 'trafik',
            urls: [
                'https://www.garantibbva.com.tr/sigorta-ve-emeklilik/kazancli-kasko',
                'https://www.garantibbva.com.tr/sigorta-ve-emeklilik/zorunlu-trafik-sigortasi',
                'https://www.garantibbva.com.tr/odemeler-ve-hizmetler/hgs',
                'https://www.garantibbva.com.tr/sigorta-ve-emeklilik/arac-sigortalari',
                'https://www.garantibbva.com.tr/blog/kopru-ve-otoyol-ucretleri-2022-rehberi',
                'https://www.garantibbva.com.tr/blog/trafik-cezasi-sorgulama-odeme',
                'https://www.garantibbva.com.tr/blog/mtv-odemeleri'
            ],
            condition: 'visit'
        },
        {
            name: 'bireysel_emeklilik_sistemi',
            url: 'https://www.garantibbva.com.tr/sigorta-ve-emeklilik/bireysel-emeklilik-sistemi',
            condition: 'visit|except:click:basvur,giris_yap',
            selectors: {
                basvur: '.button-link-duo > a.button',
                giris_yap: '#js-mainbar__login, .sticky__wrapper .js-open__popupwindow'
            }
        },
        {
            name: 'kredi_kartlari',
            url: 'https://www.garantibbva.com.tr/kartlar/kredi-kartlari',
            condition: 'visit|except:click:hemen_basvur,basvur,detayli_bilgi,image',
            selectors: {
                hemen_basvur: '.actions .button',
                basvur: '.card-body .button-link-duo > a',
                detayli_bilgi: '.link-wrapper .link',
                image: '.image__overlay'
            }
        },
        {
            name: 'bireysel_ihtiyac_kredisi',
            url: 'https://www.garantibbva.com.tr/krediler/bireysel-ihtiyac-kredisi',
            condition: 'visit|except:click:hemen_basvur',
            selectors: {
                hemen_basvur: '.actions .button, #applyButtonLinkLi'
            }
        },
        {
            name: 'avans_hesap',
            url: 'https://www.garantibbva.com.tr/krediler/avans-hesap',
            condition: 'visit|except:click:hemen_basvur',
            selectors: {
                hemen_basvur: '.actions .button, #applyButtonLinkLi'
            }
        },
        {
            name: 'kredi_kartlari_terk',
            url: 'https://www.garantibbva.com.tr/kartlar/kredi-karti-basvurusu',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit-card-application-tr',
            condition: 'visit|form-abandoned',
            goalId: 537
        },
        {
            name: 'kredi_basvurusu_terk',
            url: 'https://www.garantibbva.com.tr/krediler/kredi-basvurusu',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit/personal-credit-application-master-tr',
            condition: 'visit|form-abandoned',
            goalIds: [505, 506, 507, 508, 509]
        },
        {
            name: 'tasit_kredisi_basvuru_terk',
            url: 'https://www.garantibbva.com.tr/isim-icin/krediler/tasit-kredisi-basvuru',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit/auto-credit-sme-application-master-tr',
            condition: 'visit|form-abandoned',
            goalIds: [522, 523, 524, 525, 526]
        },
        {
            name: 'tasit_kredisi_tamamlayanlar',
            url: 'https://www.garantibbva.com.tr/krediler/tasit-arac-kredisi-basvurusu',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit/auto-credit-application-master-tr',
            condition: 'goal-check',
            goalId: 532
        },
        {
            name: 'kredi_basvurusu_nihai_onay',
            url: 'https://www.garantibbva.com.tr/krediler/kredi-basvurusu',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit/personal-credit-application-master-tr',
            condition: 'goal-check',
            goalId: 505
        },
        {
            name: 'kredi_basvurusu_on_onay',
            url: 'https://www.garantibbva.com.tr/krediler/kredi-basvurusu',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit/personal-credit-application-master-tr',
            condition: 'goal-check',
            goalId: 506
        },
        {
            name: 'kredi_basvurusu_red',
            url: 'https://www.garantibbva.com.tr/krediler/kredi-basvurusu',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit/personal-credit-application-master-tr',
            condition: 'goal-check',
            goalId: 507
        },
        {
            name: 'kredi_basvuru_teklif',
            url: 'https://www.garantibbva.com.tr/krediler/kredi-basvurusu',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit/personal-credit-application-master-tr',
            condition: 'goal-check',
            goalId: 508
        },
        {
            name: 'kredi_basvurusu_other',
            url: 'https://www.garantibbva.com.tr/krediler/kredi-basvurusu',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit/personal-credit-application-master-tr',
            condition: 'goal-check',
            goalId: 509
        },
        {
            name: 'avans_hesap_nihai_onay',
            url: 'https://www.garantibbva.com.tr/krediler/avans-hesap-basvurusu',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit/overdraft-application-master-tr',
            condition: 'goal-check',
            goalId: 510
        },
        {
            name: 'avans_hesap_on_onay',
            url: 'https://www.garantibbva.com.tr/krediler/avans-hesap-basvurusu',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit/overdraft-application-master-tr',
            condition: 'goal-check',
            goalId: 511
        },
        {
            name: 'avans_hesap_red',
            url: 'https://www.garantibbva.com.tr/krediler/avans-hesap-basvurusu',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit/overdraft-application-master-tr',
            condition: 'goal-check',
            goalId: 512
        },
        {
            name: 'avans_hesap_teklif',
            url: 'https://www.garantibbva.com.tr/krediler/avans-hesap-basvurusu',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit/overdraft-application-master-tr',
            condition: 'goal-check',
            goalId: 513
        },
        {
            name: 'avans_hesap_other',
            url: 'https://www.garantibbva.com.tr/krediler/avans-hesap-basvurusu',
            iFrameUrl: 'https://forms.garantibbva.com.tr/proxy/novaform/masterpages/application/credit/overdraft-application-master-tr',
            condition: 'goal-check',
            goalId: 514
        }
    ];

    self.init = () => {
        self.checkVisitedPages();
    };

    self.checkVisitedPages = () => {
        attributesData.forEach((attribute) => {
            const currentUrl = window.location.href;
            const { name, condition, urls, url, iFrameUrl, selectors, goalId, goalIds } = attribute;

            const hasConditionFormAbandoned = Insider.fns.has(condition, 'form-abandoned');
            const isUrlExists = Insider.fns.has(currentUrl, url)
                || (urls || []).some((formUrl) => Insider.fns.has(currentUrl, formUrl));

            if (Insider.fns.has(condition, 'visit') && !hasConditionFormAbandoned && isUrlExists) {
                attributes[name] = true;
            }

            if (Insider.fns.has(condition, 'except') && Insider.fns.has(condition, 'click') && isUrlExists) {
                self.exceptClick(Insider.fns.objectValues(selectors).join(', '), name);
            }

            if (hasConditionFormAbandoned && Insider.fns.has(currentUrl, iFrameUrl)) {
                self.listenFormElements(name);
            }

            if (Insider.fns.isNumber(goalId)) {
                self.checkGoalId(name, goalId, !hasConditionFormAbandoned);
            }

            if (Insider.fns.isArray(goalIds)) {
                goalIds.forEach((goal) => {
                    self.checkGoalId(name, goal, !hasConditionFormAbandoned);
                });
            }
        });

        self.setStorage();
    };

    self.exceptClick = (selectors, attributeName) => {
        Insider.eventManager.once(`click.except:buttons:${ optNumber }`, selectors, () => {
            attributes[attributeName] = false;

            self.setStorage();
        });
    };

    self.setStorage = () => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: attributes,
            expires: 366
        });
    };

    self.listenFormElements = (attributeName) => {
        Insider.eventManager.once(`change.form:elements:${ optNumber }`, 'input, select', () => {
            attributes[attributeName] = true;

            self.setStorage();
        });
    };

    self.checkGoalId = (attributeName, goalId, attributeValue) => {
        const goalStorage =
                    Insider.storage.localStorage.get(`sp-goal-${ goalCampaignVariationId }-${ goalId }`);

        if ((goalStorage || {}).goalType === 'join') {
            attributes[attributeName] = attributeValue;
        }
    };

    self.init();
})({});
/* OPT-146751 END */