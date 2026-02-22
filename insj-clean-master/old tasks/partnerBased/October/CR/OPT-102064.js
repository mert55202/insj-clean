/* OPT-76180 Start */
var isWebView = /(Version\/\d+.*\/\d+.0.0.0 Mobile|; ?wv|(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari))/i
    .test(navigator.userAgent);

if (isWebView) {
    window.insider_object = {};
    window.insider_object.user = {
        gdpr_optin: false
    };
    Insider.systemRules.resetCallCounts();
    Insider.campaign.info.removeAll();
    Insider.campaign.webInfo.removeOnPageCampaigns();
    Insider.campaign.custom.restore();
    Insider.campaign.shownCampaigns = {};
    Insider.fns.onElementLoaded().reset();
    Insider.eventManager.dispatch('inspector:reset');
}
/* OPT-76180 End */

if (Insider.targetingModules.checkUserIp('858355207b8d671e266a14ac91637b47') ||
    Insider.targetingModules.checkUserIp('d0be867cba54ae24812b47f40b9a6ae8') ||
    Insider.targetingModules.checkUserIp('b632ad9af27a1e0e052d867f73f915b2') ||
    Insider.targetingModules.checkUserIp('ed93492661c9798305b45b13ab27c379') ||
    Insider.targetingModules.checkUserIp('404cc0f896246c97799d125a0a6cae22')) {
    Insider.addFreeStyle = function () {};
    Insider.initListeners = function () {};
    Insider.sendCartData = function () {};
    Insider.sendProductSalesStats = function () {};
    Insider.initializeHitAPI = function () {};
    Insider.loadPredictiveData = function () {};
    Insider.initWebPushOptIn = function () {};
    Insider.campaign.versus.populateVersusStorage = function () {};
    Insider.campaign.info.showCouponAssistant = function () {};
    Insider.initialized = true;
    Insider.triggerTestModule = function () {};
    Insider.campaign.architect.setSegments = function () {};
    Insider.campaign.architect.setChannelJoinStorage = function () {};
    Insider.showAllCampaigns = function () {};
    Insider.sendInitialLogs = function () {};
    Insider.storeSalesLogs = function () {};
    Insider.goalBuilder.addGoalTracking = function () {};
}

function timeDifference(date1, date2) {

    var difference = date1.getTime() - date2.getTime();

    var daysDifference = Math.floor(difference / 1000 / 60 / 60 / 24);

    difference -= daysDifference * 1000 * 60 * 60 * 24;

    var hoursDifference = Math.floor(difference / 1000 / 60 / 60);

    difference -= hoursDifference * 1000 * 60 * 60;

    var minutesDifference = Math.floor(difference / 1000 / 60);

    difference -= minutesDifference * 1000 * 60;

    var secondsDifference = Math.floor(difference / 1000);

    var arr = {};

    arr.dayDiff = daysDifference;
    arr.hourDiff = hoursDifference;
    arr.minutesDiff = minutesDifference;
    arr.secondsDiff = secondsDifference;

    return arr;
}

var mainControl = true;

if (sQuery.cookie('in-sizeOzel-control') === null && spApi.hasParameter('hesabim')) {
    var turkcell = sQuery('#voice-packages-carousel .package_box:contains("TURKCELL\'LİLERLE")');
    var turkcell_control = sQuery('#voice-packages-carousel .package_box:contains("TURKCELL\'LİLERLE")').length;
    var customerType = jQuery.cookie('customer_type');
    var paymentType = jQuery.cookie('payment_type');

    if (turkcell_control === 1) {
        var kalanDakika = Number(jQuery('.data_remaining', turkcell).text().match(/\d+/g)[0]);
        var kullanilanDakika = Number(jQuery('.data_used', turkcell).text().match(/\d+/g)[0]);
        var paket = kalanDakika + kullanilanDakika;
        var oran = (paket * 50) / 100;
        var tarih = sQuery('li:contains("Bitiş")', turkcell);

        if (tarih.length === 1) {
            tarih = sQuery.trim(sQuery('strong', tarih).text()).split(' ');
            var gun = tarih[0];
            var ay = tarih[1];
            var yil = tarih[2];
        } else {
            mainControl = false;
        }

        var aylar = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
        var ay = aylar.indexOf(ay);
        var bitis = new Date(yil, ay, gun, 0, 0, 0, 567);
        var bugun = new Date();
        var fark = timeDifference(bitis, bugun);
        var success = mainControl && turkcell_control && customerType == 'Individual' && paymentType == 'Postpaid' && oran <= kalanDakika && fark.dayDiff <= 7;

        if (success) {
            sQuery.cookie('in-sizeOzel-control', 1, {
                expires: 14,
                path: '/',
                domain: '.' + partner_site.host
            });
        }
    }

}

if (typeof cust !== 'undefined' && typeof cust.customer_id !== 'undefined' && sQuery.cookie('ins-turkcell-customer-id') === null) {
    sQuery.cookie('ins-turkcell-customer-id', cust.customer_id, {
        expires: 365,
        path: '/',
        domain: '.' + partner_site.host
    });
}

/* SD-37772 start */
spApi.customGoal = function (builderId, goalId) {
    var goalOfCamp = spApi.personalizationCamps[builderId]['goalBuilderList'][goalId];

    if (typeof goalOfCamp === 'undefined') {
        return false;
    }

    goalOfCamp.goalList[0]['selectorString'] = 'true;';
    spApi.addGoalTracking(true);
};

spApi.checkSuccess = function () {
    if (sQuery('#topup_success').exists()) {
        return 1;
    }

    return -1;
};
/* SD-37772 end */

/* SD-38727 start */
insScrollUpButton = function () {
    sQuery('#insScrollUp').off('click.insider').on('click.insider', function (event) {
        sQuery('html').stop(false, true).animate({
            scrollTop: (sQuery(document).scrollTop() - 400)
        }, 300);
        spApi.customGoal(114, 39);
    });
};
/* SD-38727 end */

if (spApi.isOnAfterPaymentPage() && spApi.sessionStorageGet('isOnTLLoadPage') === 'true') {
    sQuery.cookie('ins-has-user-loaded-tl', 'true', {
        path: '/',
        expires: 30,
        domain: '.' + partner_site.host
    });
}

if (spApi.hasParameter('tl-yukle')) {
    spApi.sessionStorageSet('isOnTLLoadPage', 'true');
} else {
    spApi.sessionStorageSet('isOnTLLoadPage', null);
}

// OPT-1033 Start
spApi.isUserUseNativeApp = function () {
    return (spApi.hasParameter('nativeapp=true') === true && sQuery.cookie('nativeapp') !== null);
};
// OPT-1033 END

/* OPT-10480 Start */
spApi.listenAjaxRequest = function (callback) {
    var originalOpenFunction = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        originalOpenFunction.apply(this, arguments);

        this.addEventListener('readystatechange', function () {
            if (this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                try {
                    callback(url);
                } catch (error) {
                    spApi.conLog('Something is crashed, Event:' + error);
                }
            }
        });
    };
};

if (sQuery('#currentMiniCartItemSpan').text() === '0') {
    spApi.storageData('total-cart-amount', 0, {
        expires: 30,
        path: '/',
        domain: '.' + partner_site.host
    });
}
/* OPT-10480 End */

/* OPT-12036 Start */
var customerId;

if (typeof cust === 'object' && typeof cust.customer_id === 'string') {
    customerId = cust.customer_id;
}

if (spApi.isUserLoggedIn() && customerId) {
    sQuery.cookie('ins-customer-id', customerId);
} else {
    sQuery.cookie('ins-customer-id', null);
}
/* OPT-12036 End */
sQuery('.inner-wrapper .mnt-header:eq(2).passed').elementLoadComplete(function () {
    spApi.conLog('Insider passed');
});

/* OPT-15469 START */
var taskId = '15469';
var newLineSMSCodeButtonSelector = '.new-reservation, .mnt-validate-code, #product_buy_button-new';
var newLineSuccessButtonSelector = 'button:contains("Ön Başvuru Talebimi Onaylıyorum")';
var storageName = '';

sQuery(document).off('click.ins' + taskId, newLineSMSCodeButtonSelector)
    .on('click.ins' + taskId, newLineSMSCodeButtonSelector, function () {
        storageName = spApi.hasParameter('numara-tasima') ? 'ins-move-number-' + taskId : 'ins-new-number-' + taskId;

        setTimeout(function () {
            if (sQuery('.mnt-header.info.passed').exists() || sQuery('#agreement-stepper-1').hasClass('is-active')) {
                spApi.storageData(storageName, 1);
            }
        }, 2500);
    });

sQuery(document).off('click.ins' + taskId, newLineSuccessButtonSelector)
    .on('click.ins' + taskId, newLineSuccessButtonSelector, function () {
        storageName = spApi.hasParameter('numara-tasima') ? 'ins-move-number-' + taskId : 'ins-new-number-' + taskId;

        if (sQuery('#sales-valide').is(':checked')) {
            spApi.storageData(storageName, 2);
        }
    });
/* OPT-15469 END */
/* OPT-21162 Start */
Insider.visitProductButNotPurchased = function (productName, visitCountLimit) {
    var isProductPage = Insider.systemRules.call('isOnProductPage');
    var isAfterPaymentPage = Insider.systemRules.call('isOnAfterPaymentPage');
    var isPaidPhoneBrand = undefined;
    var storageName = productName + '-visit-count';
    var productVisitCount = Insider.storage.get(storageName);

    if (isProductPage) {
        var isPhoneBrand = (Insider.systemRules.call('getCurrentProduct').name || '').toLowerCase()
            .indexOf(productName) > -1;

        if (isPhoneBrand && productVisitCount < visitCountLimit) {
            Insider.storage.set({
                name: storageName,
                value: ++productVisitCount
            });
        }
    } else if (isAfterPaymentPage && productVisitCount === visitCountLimit) {
        var paidProducts = Insider.storage.get('userpaids', null, true);

        isPaidPhoneBrand = paidProducts.filter(function (product) {
            return product.name.toLowerCase().indexOf(productName) > -1;
        });

        return isPaidPhoneBrand.length === 0;
    }
};

Insider.pageAbandonment = function (storageName, targetPage, successPages) {
    var isTargetPage = Insider.fns.hasParameter(targetPage);
    var isSuccessPage = false;
    var isTargetPageVisited = Insider.storage.get(storageName) || 0;
    var isAttribute = undefined;

    successPages.forEach(function (page) {
        isSuccessPage = Insider.fns.hasParameter(page);

        if (!isSuccessPage) {
            return false;
        }
    });

    if (isTargetPage && !isSuccessPage) {
        isAttribute = true;

        Insider.storage.set({
            name: storageName,
            value: true
        });
    } else if (!isSuccessPage && isTargetPageVisited !== 0) {
        isAttribute = true;
    } else if (isSuccessPage) {
        Insider.storage.set({
            name: storageName,
            value: null
        });

        isAttribute = false;
    }

    return isAttribute;
};
/* OPT-21162 End */

/* OPT-25313 Start */
Insider.__external.sendPAAData = function (insiderEventId, paaVariationId) {
    var turkcellCustomerId = Insider.storage.get('ins-turkcell-customer-id', 'cookie');

    if (turkcellCustomerId !== null && turkcellCustomerId !== '') {
        var requestData = {
            sourceId: 4,
            sessionId: '',
            eventParameters: {
                insiderEventId: insiderEventId,
                customer_id: turkcellCustomerId.toString()
            }
        };

        Insider.request.post({
            url: 'https://rbmshine.turkcell.com.tr/rbmweb/RBMWebClickProcesses/sendWebClickToRBM',
            data: JSON.stringify(requestData),
            timeout: 1000,
            headers: {
                'Content-Type': 'application/json',
                'cache-control': 'no-cache'
            },
            success: function (response) {
                var resultMessage = (JSON.parse(response.body) || '{}');

                if ((resultMessage.resultDesc || '') === 'Success') {
                    Insider.__external.sendPAARequestLog('success', requestData, resultMessage);

                    Insider.campaign.custom.show(paaVariationId);
                }
            },
            error: function () {
                Insider.__external.sendPAARequestLog('error', requestData, '{}');
            }
        });
    }
};

Insider.__external.sendPAARequestLog = function (logType, insiderPayload, turkcellResponse) {
    var partnerName = Insider.partner.name;
    var logPayload = {
        logType: logType,
        spUID: Insider.storage.get('spUID', null, true),
        insiderPayload: insiderPayload,
        turkcellResponse: turkcellResponse
    };

    var logRequestUrl = 'https://404.api.sociaplus.com/log.png?partnerName=' + partnerName +
        '&generateDate=' + Insider.generateTime +
        '&logKey=' + JSON.stringify(logPayload) + '&logTime=' + (Insider.dateHelper.now() * 1000);

    var logImage = new Image();

    logImage.src = logRequestUrl;
};
/* OPT-25313 End */

/* OPT-26745 Start */
Insider.__external.ajaxComplete = function (callback) {
    var originalOpenFunction = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        originalOpenFunction.apply(this, arguments);

        this.addEventListener('readystatechange', function () {
            if (this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                try {
                    callback(url);
                } catch (error) {
                    spApi.conLog('Something is crashed, Event:' + error);
                }
            }
        });
    };
};
/* OPT-26745 End */

/* OPT-27928 Start */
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
/* OPT-27928 End */

/* OPT-29321 Start */
(function (self) {
    var taskId = 'OPT29321';
    var instoryModalSelector = '#instory-modal';
    var classes = {
        resetZoom: 'ins-reset-zoom-' + taskId,
        hasObserver: 'ins-has-observer-' + taskId
    };

    self.init = function () {
        Insider.fns.onElementLoaded(instoryModalSelector, function (instoryModalElement) {
            if (!instoryModalElement.hasClass(classes.hasObserver)) {
                instoryModalElement.addClass(classes.hasObserver);

                self.setObserver(instoryModalElement);
            }
        }).listen();
    };

    self.setObserver = function (element) {
        var displayProperty;
        var visibilityProperty;

        new MutationObserver(function (mutations) {
            mutations.some(function (mutation) {
                displayProperty = mutation.target.style.display;
                visibilityProperty = mutation.target.style.visibility;

                if (visibilityProperty === 'visible') {
                    if (displayProperty === 'block') {
                        Insider.dom('html').addClass(classes.resetZoom);
                    } else if (displayProperty === 'none') {
                        Insider.dom('html').removeClass(classes.resetZoom);
                    }

                    return true;
                }

                return false;
            });
        }).observe(element.nodes[0], {
            attributes: true,
            attributeFilter: ['style']
        });
    };

    self.init();
})({});
/* OPT-29321 End */
/* OPT-49084 START  */
Insider.__external.changeLocationConfig = function (options) {
    var activeVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(options.builderId);

    if (!activeVariationId) {
        return false;
    }

    var getLocationConfig = function (variationId) {
        return ((Insider.campaign.get(variationId) || {}).pageSettings || {}).locationConfig || {};
    };

    var changeLocation = function (locationConfig) {
        locationConfig.selectedElement = options.selectedElement || locationConfig.selectedElement;
        locationConfig.insertAction = options.insertAction || locationConfig.insertAction;
    };

    changeLocation(getLocationConfig(activeVariationId));

    if (Insider.campaign.isControlGroup(activeVariationId)) {
        var campaignFirstVariationId =
            (Insider.campaign.userSegment.getFirstVariationByBuilderIdionByBuilderId(options.builderId) || {}).vi;

        changeLocation(getLocationConfig(campaignFirstVariationId));
    }

    return true;
};
/* OPT-49084 END */

/* OPT-34961 Start */
if (Insider.storage.get('ins-freejs-test')) {
    Insider.__external.sendDataToGA34961 = function (variationId, products) {
        var self = {};
        var wrapperSelector = '.ins-preview-wrapper-' + variationId;
        var mainSelector = wrapperSelector + ' .' + Insider.dom(wrapperSelector + ' [class*="-main-wrapper"]')
            .attr('class').replace('-main-wrapper', '');
        var productsSelector = mainSelector + '-box-item';
        var isMobile = Insider.browser.isMobile();
        var currency = Insider.systemRules.call('getCurrency');
        var clickEvent = isMobile ? 'touchstart.ins:touchstart:event:ga:' + variationId :
            'click.ins:click:event:ga:' + variationId;

        self.init = function () {
            if (!Insider.dom(mainSelector + '-main-wrapper:visible').exists()) {
                return false;
            }

            self.setPageType();
            self.setGAConfig();
            self.setClickGoal();
            self.setImpressionGoal();
        };

        self.setPageType = function () {
            if (Insider.systemRules.call('isOnProductPage')) {
                self.pageType = 'Product';
            } else if (Insider.systemRules.call('isOnMainPage')) {
                self.pageType = 'Home';
            } else if (Insider.systemRules.call('isOnCartPage')) {
                self.pageType = 'Cart';
            } else if (Insider.systemRules.call('isOnCategoryPage')) {
                self.pageType = 'Category';
            } else if (Insider.systemRules.call('isOnAfterPaymentPage')) {
                self.pageType = 'Transaction';
            }
        };

        self.setGAConfig = function () {
            ga('create', ga.getAll()[0].get('trackingId'));
            ga('require', 'ec');
            ga('set', 'currencyCode', currency);
        };

        self.setClickGoal = function () {
            if (Insider.dom(productsSelector + ':not(.ins-ga-log)').exists()) {
                Insider.eventManager.once(clickEvent + ':product', productsSelector, function () {
                    var productId = Insider.dom(this).find('.ins-add-to-cart-wrapper').attr('ins-product-id') || '';
                    var clickedProduct = products[productId] || {};
                    var product = self.getFormattedProduct(clickedProduct);

                    product.position = Insider.dom(productsSelector).nodes.indexOf(Insider.dom(this).nodes[0]) + 1;

                    ga('ec:addProduct', product);

                    ga('ec:setAction', 'click', {
                        list: self.getListType()
                    });

                    ga('send', 'event', 'UX', 'click', 'Results', {});
                });
            }

            Insider.dom(productsSelector).addClass('ins-ga-log');
        };

        self.getFormattedProduct = function (product) {
            var attributes = product.product_attributes || product.attributes || {};
            var formattedProduct = {
                id: product.item_id || product.id || '',
                name: product.name || '',
                brand: attributes.brand_name || '',
                category: (product.cats || product.category || []).pop() || '',
                price: (product.price || {})[currency] || product.price || 0
            };

            return formattedProduct;
        };

        self.getListType = function () {
            return 'Insider - ' + (self.pageType || '') + ' Page - Variation: ' + variationId;
        };

        self.getCounts = function (selectors) {
            var counts = {};
            var bodyWidth = isMobile ? window.innerWidth : Insider.dom(selectors.bodyWrapper).width();
            var productWidth = Insider.dom(productsSelector).width() +
                Number((Insider.dom(productsSelector).css('margin-left') || '0').replace(/px/g, ''));

            counts.viewProduct = Math.round(bodyWidth / productWidth);
            counts.lineProduct = Math.floor(((Insider.dom(selectors.body).width() || productWidth ) /
                productWidth));
            counts.line = Math.ceil(Insider.dom(productsSelector + ':visible').length / counts.lineProduct);

            return counts;
        };

        self.setImpressionGoal = function () {
            var impressionProducts = [];
            var scrollEvent = 'scroll.ins:scroll:event:ga:' + variationId;
            var recommenderSelectors = {
                bodyWrapper: mainSelector + '-body-wrapper',
                body: mainSelector + '-body',
                arrows: wrapperSelector + ' .ins-slider-arrow-element'
            };
            var counts = self.getCounts(recommenderSelectors);
            var thresholds = self.getThresholds(counts);

            var checkScrollPosition = function () {
                thresholds.forEach(function (threshold, index) {
                    if (!threshold.hasSent && Insider.dom(window).scrollTop() > threshold.value) {
                        fillImpressionProducts(index, true);

                        threshold.hasSent = true;
                    }
                });
            };

            var fillImpressionProducts = function (lineIndex, isSingleLine) {
                var currentIndex = Number(Insider.dom(recommenderSelectors.body).attr('data-current') || '0');
                var maxIndex = currentIndex + counts.viewProduct;
                var nextImpressionProducts = [];
                var maxLine = isSingleLine ? (lineIndex + 1) : counts.line;

                for (var line = lineIndex; line < maxLine; line++) {
                    for (var productIndex = currentIndex; productIndex < maxIndex; productIndex++) {
                        var productId = Insider.dom(productsSelector).eq(productIndex + (counts.lineProduct * line))
                            .find('.ins-add-to-cart-wrapper').attr('ins-product-id') ||
                            Insider.dom(productsSelector).eq(productIndex + (counts.lineProduct * line)).attr('ins-product-id') || '';
                        var hasSlideImpressionSent = impressionProducts.some(function (product) {
                            return productId === product.id;
                        });

                        if (!hasSlideImpressionSent && productId !== '') {
                            var product = self.getFormattedProduct(products[productId] || {});

                            product.position = (productIndex + 1) + (counts.lineProduct * line);
                            product.list = self.getListType();

                            nextImpressionProducts.push(product);
                        }
                    }
                }

                if (nextImpressionProducts.length > 0) {
                    nextImpressionProducts.forEach(function (impressionProduct) {
                        ga('ec:addImpression', impressionProduct);
                    });

                    ga('send', 'pageview');

                    impressionProducts = impressionProducts.concat(nextImpressionProducts);
                }
            };

            checkScrollPosition();

            Insider.eventManager.off(scrollEvent).on(scrollEvent, window, function () {
                checkScrollPosition();
            });

            Insider.eventManagerentManager.once(clickEvent + ':arrows', recommenderSelectors.arrows, function () {
                setTimeout(function () {
                    fillImpressionProducts(0, false);
                }, 800);
            });
        };

        self.getThresholds = function (counts) {
            var thresholds = [];

            for (var index = 0; index < counts.line; index++) {
                var productElement = Insider.dom(productsSelector).eq(index * counts.lineProduct);

                thresholds.push({
                    value: ((productElement.offset() || {}).top || 0) -
                        (window.innerHeight - (productElement.height() / 2)),
                    hasSent: false
                });
            }

            return thresholds;
        };

        self.init();
    };

    if (Insider.systemRules.call('isOnProductPage')) {
        var lang = Insider.systemRules.call('getLang');
        var currentProduct = Insider.systemRules.call('getCurrentProduct');
        var storageName = 'ins-versus-attributes-opt30184';
        var versusData = Insider.storage.get(storageName) || {};
        var visitedProducts = versusData[lang] || {};

        currentProduct.attributes = Insider.getCustomProductAttributes();

        visitedProducts[currentProduct.id] = currentProduct;

        versusData[lang] = visitedProducts;

        Insider.storage.set({
            name: storageName,
            value: versusData,
            expires: 120
        });
    }
}
/* OPT-34961 End */

/* OPT-58939 START */
Insider.__external.ajaxListener = function (callback) {
    'use strict';

    var oldOpen = XMLHttpRequest.prototype.open;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.addEventListener('readystatechange', function () {
            if (this.responseType !== 'arraybuffer' && this.responseType !== 'blob'
                && this.readyState === 4 && this.status === 200 && typeof callback === 'function') {
                callback(url, this.response, method);
            }
        });

        oldOpen.apply(this, arguments);
    };
};
/* OPT-58939 END */

/* OPT-82300 Start */
(function (self) {
    var isMobile = Insider.browser.isMobile();
    var campaignBuilderIds = isMobile ? [1995, 1996, 1997, 1998, 1999] : [2012, 2013, 2014, 2015, 2016];

    self.init = function () {
        self.reset();
        Insider.fns.hasParameter('500-tl-alti-urunler') && self.buildHtml();
    };

    self.reset = function () {
        Insider.dom('.ins-custom-recommender-wrapper').remove();
    };

    self.buildHtml = function () {
        campaignBuilderIds.forEach(function (id) {
            Insider.dom('section.m-p-section--product .container-p')
                .append('<div class="ins-custom-recommender-wrapper' + ' smart-recommender-' + id + '"></div>');
        });
    };

    self.init();
})({});
/* OPT-82300 End */

/* OPT-102064 START */
Insider.storage.localStorage.set({
    name: 'ins-customer-id-102064',
    value: (window.cust || {}).customer_id || ''
});
/* OPT-102064 END */