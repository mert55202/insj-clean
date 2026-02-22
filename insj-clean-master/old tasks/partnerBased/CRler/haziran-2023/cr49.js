// Helpers - start
function formatPrice(options) {
    /**
     * @param {string} activeCurrency
     * @returns {object}
     */
    function getCurrencyRule (activeCurrency) {
        return (
            typeof camp.currencyFormatRules === 'string'
                ? Insider.fns.parse(camp.currencyFormatRules)
                : camp.currencyFormatRules
        )[activeCurrency];
    }

    var currency = options.currency || Insider.systemRules.call('getCurrency');
    var currencyRule = getCurrencyRule(currency) || {};
    var currencySymbol = options.currencySymbol || currencyRule.symbol;

    if (typeof currencyRule.decimalCount === 'string') {
        currencyRule.decimalCount = parseInt(currencyRule.decimalCount);
    }

    /**
     * @param {number} currentPrice
     * @param {number} floatingPrice
     * @returns {string}
     */
    function addDigitToSinglePrice(currentPrice, floatingPrice) {
        var decimalPrice = currentPrice.toString();

        if (decimalPrice.length === 1 && !floatingPrice && currencyRule.decimalCount === 2) {
            decimalPrice += currencyRule.decimalSeparator + '00';
        }

        return decimalPrice;
    }

    if (!currencyRule) {
        return addDigitToSinglePrice(options.price, 0) + ' ' + currency;
    }

    currencyRule.alignment = currencyRule.alignment.toString();
    var price = options.price.toString();
    var splittedPrice = price.toString().split('.');
    var floatingPrice = splittedPrice[1] || '';
    var basePrice = splittedPrice[0] || '';
    var formattedPrice = [];
    var percentile = 0;

    for (var i = (basePrice.length - 1); i >= 0; i--) {
        if (percentile > 0 && percentile % 3 === 0) {
            formattedPrice.push(currencyRule.thousandSeparator);
            percentile = 0;
        }
        formattedPrice.push(basePrice[i]);
        percentile++;
    }
    basePrice = formattedPrice.reverse().join('');

    if ((currencyRule.decimalCount === -1 && !floatingPrice) || !currencyRule.decimalCount) {
        return currencyRule.alignment === '1'
            ? addDigitToSinglePrice(basePrice, 0) + ' ' + currencySymbol
            : currencySymbol + ' ' + addDigitToSinglePrice(basePrice, 0);
    }

    floatingPrice = Number(basePrice.split(currencyRule.thousandSeparator).join('') + '.' + floatingPrice)
        .toFixed(currencyRule.decimalCount !== -1 ? currencyRule.decimalCount : 2)
        .split('.')[1] || '';

    if (currencyRule.alignment === '1') {
        return addDigitToSinglePrice(basePrice, floatingPrice) + currencyRule.decimalSeparator +
            floatingPrice + ' ' + currencySymbol;
    }

    return currencySymbol + ' ' + addDigitToSinglePrice(basePrice, floatingPrice) +
        currencyRule.decimalSeparator + floatingPrice;
}

function replaceTextInElement(selector, newValue) {
    var $element = Insider.dom(selector);
    var currentHtml = ($element.html() || '').replace(/&nbsp;/g, ' ');
    var currentValue = $element.first().text();

    newValue = newValue.replace(/\s/g, ' ');

    $element.html(currentHtml.replace(currentValue, newValue));
}

function isArabic() {
    var rightToLeftLangList = ['ar_AE', 'ar_AR', 'ar_EG', 'ar_ME', 'ar_SA', 'fa_FA', 'fa_IR', 'ur_UR', 'ar_JO'];

    return rightToLeftLangList.indexOf(Insider.systemRules.call('getLang')) > -1;
}

function initPurchaseProgress() {
    var self = {};
    var isOnApi = camp.id !== 0;
    var threshold;
    var pageIndex = 0;
    var previewWrapper = '.ins-preview-wrapper-' + camp.id;
    var enums = {
        SLIDER_PAGE: previewWrapper + ' .ins-slider-page',
        BAR_HOLDER: '.ins-bar-holder',
        PROGRESS_RADIUS: '.ins-progress-radius',
        PROGRESS_RADIUS_WRAPPER: '#thresholds-1497441391915 .ins-thresholds-row',
        SUCCESS_PROGRESS_RADIUS: '.ins-success-progress-radius',
        SUCCESS_PROGRESS_RADIUS_WRAPPER: '#success-thresholds-1497441391916 .ins-thresholds-row',
        PROGRESS_BAR: '.ins-bar',
        REMAINING_PRICE: '.ins-left-amount',
        THRESHOLD_AMOUNT: previewWrapper + ' .ins-threshold-amount',
        ELEMENT_IMAGE_CONTAINER: '.ins-element-image-container',
        PURCHASE_TRIGGER: '#ins-purchase-trigger',
        TEXT_CONTAINER: '.ins-text-container',
        PURCHASE_TRIGGER_INNER: '.ins-purchase-trigger-inner',
        PROGRESS_TEXT_ROW: previewWrapper + ' .ins-progress-text-row',
        NOT_LAST_TEXT: '.ins-purchase-trigger-text:not(:last)',
        NOT_FIRST_THRESHOLD_AMOUNT: '.ins-threshold-amount:not(:first)',
        CHECK_PROGRESS_BAR_STATUS: previewWrapper + ' .ins-purchase-trigger-progress-bar',
        THRESHOLD_CONTAINER: previewWrapper + ' .ins-thresholds-container',
        SLIDER_CONTAINER: previewWrapper + ' .ins-slider-container',
        THRESHOLDS_ROW: previewWrapper + ' .ins-thresholds-row',
        NOTIFICATION: 'ins-notification',
        RADIUS_ACTIVE: 'ins-progress-active',
        ANIMATION_SPEED: 250,
        TRANSITION_ANIMATION_SPEED: 500,
    };
    var totalCartAmount;
    var dynamicValues = {
        isProgressBarEnabled: '#{{Progress Bar}}' !== 'none',
        isMultipleThresholdsEnabled: '#{{Multiple Thresholds}}' !== 'none',
        thresholdNumber: Number('#{{Number of Thresholds}}'),
        isAddImageEnabled: '#{{Add Image}}' !== 'none'
    };
    var isPartnerSiteRTL = isArabic();

    self.construct = function () {
        self.setTotalCartAmount();
        self.editProgressBar(); /* OPT-120869 */
        self.changeDirectionByDirectionType();
        self.setEnvironmentVariables();
        self.adjustTextWidth();
        self.adjustThreshold();
        self.checkMultipleThresholdsStatus();
        self.checkProgressBarStatus();

        if (isOnApi) {
            self.checkBalance(function () {
                self.adjustPriceText(0);
                self.setBarContent();

                if (dynamicValues.isProgressBarEnabled) {
                    self.generateProgressBar();
                }
            });

            self.setCartAmountUpdateListener();
        } else {
            self.actionBuilderEvents();
        }
    };

    self.setTotalCartAmount = function () {
        /* OPT-120869 START */
        var currentBrands = ['adidas', 'Hummel', 'Jack-Wolfskin', 'JOMA', 'Kappa', 'Lotto', 'Merrell', 'Nike', 'Puma',
            'Reebok', 'Salomon', 'The-North-Face', 'Vans'];

        totalCartAmount = 0;

        Insider.storageAccessor.paidProducts().forEach(function (product) {
            currentBrands.some(function (brand) {
                if (decodeURIComponent(product.url).indexOf(brand.toLowerCase()) > -1) {
                    totalCartAmount += product.quantity * product.price;

                    return true;
                }
            });
        });
        /* OPT-120869 END */
    };

    /* OPT-120869 START */
    self.editProgressBar = function () {
        var nextAmount = 0;
        var progressBarInfo = {
            1500: 100,
            2000: 150,
            2500: 200
        };

        var isThereNextAmount = Object.keys(progressBarInfo).some(function (price) {
            if (price > totalCartAmount) {
                nextAmount = price;

                return true;
            }
        });

        if (isThereNextAmount) {
            Object.keys(progressBarInfo).forEach(function (key, index) {
                Insider.dom('.ins-threshold-amount:eq(' + index + ')').attr('threshold-price', key);
            });

            Insider.dom('.ins-after-text').text('daha spor ürün ekle ' + progressBarInfo[nextAmount] +
                ' TL indirim kazan');
        }
    };
    /* OPT-120869 END */

    self.changeDirectionByDirectionType = function () {
        if (isPartnerSiteRTL) {
            Insider.dom(previewWrapper).attr('dir', 'rtl');
            Insider.dom(enums.SLIDER_PAGE).addClass('ins-rtl-content');
        }
    };

    self.setEnvironmentVariables = function () {
        threshold = 0;

        var numberOfThresholds = dynamicValues.isMultipleThresholdsEnabled ? dynamicValues.thresholdNumber : 1;

        Insider.dom(enums.THRESHOLD_AMOUNT).accessNodes(function (currentThreshold, index) {
            if ((index + 1) > numberOfThresholds) {
                Insider.dom(currentThreshold).parent().remove();
                Insider.dom(enums.PROGRESS_RADIUS).last().parent().remove();
                Insider.dom(enums.SUCCESS_PROGRESS_RADIUS).last().parent().remove();
            }
        });

        threshold = Number(Insider.dom(enums.THRESHOLD_AMOUNT).last().attr('threshold-price'));

        if (!isOnApi && dynamicValues.isProgressBarEnabled) {
            self.generateProgressBar();
        }
    };

    self.generateProgressBar = function () {
        Insider.dom(enums.BAR_HOLDER).addClass('ins-generated');
    };

    self.adjustTextWidth = function () {
        var config = self.getConfig();

        var sliderContainerWidth = config.width + config.borderWidth;
        var textContainerWidth = config.width - config.borderWidth;

        if (dynamicValues.isAddImageEnabled) {
            sliderContainerWidth += config.imageWidth;
            textContainerWidth -= config.imageWidth;
        }

        Insider.dom(enums.PROGRESS_TEXT_ROW).css(
            'width',
            ((sliderContainerWidth + config.textMargin) * dynamicValues.thresholdNumber)
        );

        Insider.dom(enums.TEXT_CONTAINER).attr('style', 'width: ' + config.width + 'px !important;');
        Insider.dom(enums.NOT_LAST_TEXT).attr('style', 'width: ' + textContainerWidth + 'px !important;');

        setTimeout(function () {
            var activeThresholdLength = isOnApi ?
                Insider.dom(enums.SLIDER_PAGE + ':eq(0) .' + enums.RADIUS_ACTIVE + ', ' +
                    enums.THRESHOLD_CONTAINER + ':eq(0) .' + enums.RADIUS_ACTIVE).length :
                pageIndex;
            var translateValue = (config.width + config.imageWidth) * activeThresholdLength;
            var translateX = isPartnerSiteRTL
                ? 'translateX(' + translateValue + 'px)'
                : 'translateX(-' + translateValue + 'px)';

            if (isOnApi) {
                self.adjustPriceText(activeThresholdLength);
            }

            Insider.dom(enums.PROGRESS_TEXT_ROW).css('transform', translateX);
        }, enums.ANIMATION_SPEED);
    };

    self.getConfig = function () {
        return {
            width: Insider.dom(enums.PURCHASE_TRIGGER).width(),
            imageWidth: Insider.dom(enums.ELEMENT_IMAGE_CONTAINER).width(),
            borderWidth: 2,
            textMargin: Number((Insider.dom(enums.TEXT_CONTAINER).css('margin-right') || '0px').replace('px', ''))
        };
    };

    self.adjustThreshold = function () {
        if (!dynamicValues.isMultipleThresholdsEnabled) {
            return false;
        }

        var radiusLength = Insider.dom(enums.PROGRESS_RADIUS).length;
        var direction = isPartnerSiteRTL ? 'right' : 'left';

        Insider.dom(enums.SLIDER_PAGE + ':eq(0) .' + enums.RADIUS_ACTIVE + ', ' +
            enums.THRESHOLD_CONTAINER + ':eq(0) .' + enums.RADIUS_ACTIVE).removeClass(enums.RADIUS_ACTIVE);

        Insider.dom(enums.THRESHOLD_AMOUNT).accessNodes(function (currentThreshold, index) {
            var currentPrice = Number(Insider.dom(currentThreshold).attr('threshold-price')) || 0;

            if (radiusLength !== (index + 1)) {
                Insider.dom(enums.THRESHOLDS_ROW + ':eq(' + index + ') ' + enums.PROGRESS_RADIUS)
                    .css(direction, (self.getThresholdUnitWidth() * currentPrice) + '%');
            }

            if (totalCartAmount >= currentPrice && isOnApi) {
                var thresholdSelector = dynamicValues.isProgressBarEnabled ?
                    enums.THRESHOLDS_ROW + ':not([id*="success-thresholds"]) ' + enums.PROGRESS_RADIUS :
                    enums.PROGRESS_TEXT_ROW + ' ' + enums.TEXT_CONTAINER;

                Insider.dom(thresholdSelector + ':eq(' + index + ')').addClass(enums.RADIUS_ACTIVE);
            }
        });
    };

    self.getThresholdUnitWidth = function () {
        return 100 / Number(Insider.dom(enums.THRESHOLD_AMOUNT).last().attr('threshold-price'));
    };

    self.checkMultipleThresholdsStatus = function () {
        if (!dynamicValues.isMultipleThresholdsEnabled) {
            self.clearProgressBar(Insider.dom(enums.NOT_FIRST_THRESHOLD_AMOUNT).parent());
        }
    };

    /**
     * @param {object} thresholdElement
     */
    self.clearProgressBar = function (thresholdElement) {
        thresholdElement.remove();
        Insider.dom(enums.PROGRESS_RADIUS).parent().remove();
        Insider.dom(enums.SUCCESS_PROGRESS_RADIUS).parent().remove();
    };

    self.checkProgressBarStatus = function () {
        if (!dynamicValues.isProgressBarEnabled) {
            self.clearProgressBar(Insider.dom(enums.CHECK_PROGRESS_BAR_STATUS + ', ' + enums.THRESHOLD_CONTAINER));
        }
    };

    self.checkBalance = function (callback) {
        callback();

        setTimeout(function () {
            if (threshold <= totalCartAmount) {
                self.goToThankYouPage();
            } else {
                self.goToFirstPage();
            }
        }, enums.TRANSITION_ANIMATION_SPEED);
    };

    /**
     * @param {number} reachedThresholdIndex
     */
    self.adjustPriceText = function (reachedThresholdIndex) {
        var $reachedThreshold = Insider.dom(enums.THRESHOLD_AMOUNT + ':eq(' + reachedThresholdIndex + ')');
        var currentPrice = Number($reachedThreshold.attr('threshold-price')) || 0;
        var leftAmount = currentPrice > totalCartAmount ? currentPrice - totalCartAmount : 0;

        $reachedThreshold.find(enums.REMAINING_PRICE).html(formatPrice({ price: leftAmount }));
    };

    self.setBarContent = function () {
        var progressBarWidth = self.calculateThresholdPercent(totalCartAmount);

        setTimeout(function () {
            Insider.dom(enums.PROGRESS_BAR).css('width', progressBarWidth + '%');

            self.adjustTextWidth();
        }, enums.TRANSITION_ANIMATION_SPEED);
    };

    /**
     * @param {number} totalCartAmount
     */
    self.calculateThresholdPercent = function (totalCartAmount) {
        var queueWidth = totalCartAmount !== 0 ? 1 : 0;

        return (self.getThresholdUnitWidth() * totalCartAmount) + queueWidth;
    };

    self.setCartAmountUpdateListener = function () {
        Insider.eventManager.on('cart:amount:update', function () {
            self.checkBalance(function () {
                self.setTotalCartAmount();
                self.setEnvironmentVariables();
                self.setBarContent();
                self.adjustThreshold();

                /* OPT-120869 START */
                setTimeout(function () {
                    self.editProgressBar();
                }, 500);
                /* OPT-120869 END */
            });
        });
    };

    self.goToThankYouPage = function () {
        self.goToPage(1);

        setTimeout(function () {
            Insider.dom(enums.PROGRESS_RADIUS).last().addClass(enums.RADIUS_ACTIVE);
        }, 100);
    };

    /**
     * @param {number} pageIndex
     */
    self.goToPage = function (pageIndex) {
        Insider.eventManager.dispatch('goToPage' + camp.id, [pageIndex]);
    };

    self.goToFirstPage = function () {
        self.goToPage(0);
    };

    self.actionBuilderEvents = function () {
        Insider.eventManager.on('goToSelectedPage', function (event, pageId) {
            if (
                pageId.indexOf(enums.NOTIFICATION) === -1 &&
                dynamicValues.isProgressBarEnabled &&
                Insider.dom('#' + pageId).closest(enums.THRESHOLD_AMOUNT).exists()
            ) {
                pageIndex = Number((Insider.dom('#' + pageId).closest(enums.THRESHOLD_AMOUNT)
                    .attr('data-element-name') || '').replace('Threshold', '')) - 1;

                self.adjustTextWidth();
            }
        });
    };

    self.construct();

    Insider.eventManager.on('framelessInited' + camp.id, self.construct);
}
// Helpers - end
initPurchaseProgress();

