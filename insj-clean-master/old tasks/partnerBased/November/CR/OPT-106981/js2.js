// Helpers - start
function formatPrice(options) {
    /**
     * @param {string} activeCurrency
     * @returns {object}
     */

    /* OPT-106981 START */
    var currencySettings = {
        MYR: {
            name: 'Malaysian Ringgit',
            symbol: 'RM',
            alignment: '1',
            thousandSeparator: ',',
            decimalSeparator: '.',
            decimalCount: 2,
            value: 'MYR'
        }
    };
    /* OPT-106981 END */

    function getCurrencyRule(activeCurrency) {
        return (
            typeof camp.currencyFormatRules === 'string'
                ? Insider.fns.parse(camp.currencyFormatRules)
                : currencySettings /* OPT-106981 */
        )[activeCurrency];
    }

    var currency = options.currency || Insider.systemRules.call('getCurrency');
    var currencyRule = getCurrencyRule(currency);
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
    var $element = sQuery(selector);
    var currentHtml = ($element.html() || '').replace(/&nbsp;/g, ' ');
    var currentValue = $element.first().text();

    newValue = newValue.replace(/\s/g, ' ');

    $element.html(currentHtml.replace(currentValue, newValue));
}

function isArabic() {
    var rightToLeftLangList = ['ar_AE', 'ar_AR', 'ar_EG', 'ar_ME', 'ar_SA', 'fa_FA', 'fa_IR', 'ur_UR', 'ar_JO'];

    return rightToLeftLangList.indexOf(spApi.getLang()) > -1;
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
        TOTAL_CART_AMOUNT: 'total-cart-amount'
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
        totalCartAmount = isOnApi ? parseFloat(spApi.storageData(enums.TOTAL_CART_AMOUNT)) || 0 : 0;
    };

    self.changeDirectionByDirectionType = function () {
        if (isPartnerSiteRTL) {
            Insider.dom(previewWrapper).attr('dir', 'rtl');
            sQuery(enums.SLIDER_PAGE).addClass('ins-rtl-content');
        }
    };

    self.setEnvironmentVariables = function () {
        threshold = 0;

        var numberOfThresholds = dynamicValues.isMultipleThresholdsEnabled ? dynamicValues.thresholdNumber : 1;

        sQuery(enums.THRESHOLD_AMOUNT).each(function (index, currentThreshold) {
            if ((index + 1) > numberOfThresholds) {
                sQuery(currentThreshold).parent().remove();
                sQuery(enums.PROGRESS_RADIUS).last().parent().remove();
                sQuery(enums.SUCCESS_PROGRESS_RADIUS).last().parent().remove();
            }
        });

        threshold = Number(sQuery(enums.THRESHOLD_AMOUNT).last().attr('threshold-price'));

        if (!isOnApi && dynamicValues.isProgressBarEnabled) {
            self.generateProgressBar();
        }
    };

    self.generateProgressBar = function () {
        sQuery(enums.BAR_HOLDER).addClass('ins-generated');
    };

    self.adjustTextWidth = function () {
        var config = self.getConfig();

        var sliderContainerWidth = config.width + config.borderWidth;
        var textContainerWidth = config.width - config.borderWidth;

        if (dynamicValues.isAddImageEnabled) {
            sliderContainerWidth += config.imageWidth;
            textContainerWidth -= config.imageWidth;
        }

        sQuery(enums.PROGRESS_TEXT_ROW).css(
            'width',
            ((sliderContainerWidth + config.textMargin) * dynamicValues.thresholdNumber)
        );

        sQuery(enums.TEXT_CONTAINER).attr('style', 'width: ' + config.width + 'px !important;');
        sQuery(enums.NOT_LAST_TEXT).attr('style', 'width: ' + textContainerWidth + 'px !important;');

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
            width: sQuery(enums.PURCHASE_TRIGGER).width(),
            imageWidth: sQuery(enums.ELEMENT_IMAGE_CONTAINER).width(),
            borderWidth: 2,
            textMargin: Number((sQuery(enums.TEXT_CONTAINER).css('margin-right') || '0px').replace('px', ''))
        };
    };

    self.adjustThreshold = function () {
        if (!dynamicValues.isMultipleThresholdsEnabled) {
            return false;
        }

        var radiusLength = sQuery(enums.PROGRESS_RADIUS).length;
        var direction = isPartnerSiteRTL ? 'right' : 'left';

        Insider.dom(enums.SLIDER_PAGE + ':eq(0) .' + enums.RADIUS_ACTIVE + ', ' +
            enums.THRESHOLD_CONTAINER + ':eq(0) .' + enums.RADIUS_ACTIVE).removeClass(enums.RADIUS_ACTIVE);

        sQuery(enums.THRESHOLD_AMOUNT).each(function (index, currentThreshold) {
            var currentPrice = Number(sQuery(currentThreshold).attr('threshold-price')) || 0;

            if (radiusLength !== (index + 1)) {
                sQuery(enums.THRESHOLDS_ROW + ':eq(' + index + ') ' + enums.PROGRESS_RADIUS)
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
        return 100 / Number(sQuery(enums.THRESHOLD_AMOUNT).last().attr('threshold-price'));
    };

    self.checkMultipleThresholdsStatus = function () {
        if (!dynamicValues.isMultipleThresholdsEnabled) {
            self.clearProgressBar(sQuery(enums.NOT_FIRST_THRESHOLD_AMOUNT).parent());
        }
    };

    /**
     * @param {object} thresholdElement
     */
    self.clearProgressBar = function (thresholdElement) {
        thresholdElement.remove();
        sQuery(enums.PROGRESS_RADIUS).parent().remove();
        sQuery(enums.SUCCESS_PROGRESS_RADIUS).parent().remove();
    };

    self.checkProgressBarStatus = function () {
        if (!dynamicValues.isProgressBarEnabled) {
            self.clearProgressBar(sQuery(enums.CHECK_PROGRESS_BAR_STATUS + ', ' + enums.THRESHOLD_CONTAINER));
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
            sQuery(enums.PROGRESS_BAR).css('width', progressBarWidth + '%');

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
        sQuery(document).on('cartAmountUpdated', function () {
            self.checkBalance(function () {
                self.setTotalCartAmount();
                self.setEnvironmentVariables();
                self.setBarContent();

                self.adjustThreshold();
            });
        });
    };

    self.goToThankYouPage = function () {
        self.goToPage(1);

        setTimeout(function () {
            sQuery(enums.PROGRESS_RADIUS).last().addClass(enums.RADIUS_ACTIVE);
        }, 100);
    };

    /**
     * @param {number} pageIndex
     */
    self.goToPage = function (pageIndex) {
        sQuery(document).trigger('goToPage' + camp.id, [pageIndex]);
    };

    self.goToFirstPage = function () {
        self.goToPage(0);
    };

    self.actionBuilderEvents = function () {
        sQuery(document).on('goToSelectedPage', function (event, pageId) {
            if (
                pageId.indexOf(enums.NOTIFICATION) === -1 &&
                dynamicValues.isProgressBarEnabled &&
                sQuery('#' + pageId).closest(enums.THRESHOLD_AMOUNT).exists()
            ) {
                pageIndex = Number((sQuery('#' + pageId).closest(enums.THRESHOLD_AMOUNT)
                    .attr('data-element-name') || '').replace('Threshold', '')) - 1;

                self.adjustTextWidth();
            }
        });
    };

    self.construct();

    sQuery(document).on('framelessInited' + camp.id, self.construct);
}

// Helpers - end
initPurchaseProgress();


