function replaceTextInElement(selector, newValue) {
    var $element = sQuery(selector);
    var currentHtml = ($element.html() || '').replace(/&nbsp;/g, ' ');
    var currentValue = $element.first().text();

    newValue = newValue.replace(/\s/g, ' ');

    $element.html(currentHtml.replace(currentValue, newValue));
}

function isArabic() {
    var rightToLeftLangList = ['ar_AE', 'ar_AR', 'ar_EG', 'ar_ME', 'ar_SA', 'fa_FA', 'fa_IR', 'ur_UR'];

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

    self.construct = function () {
        self.setTotalCartAmount();
        self.changeDirectionByDirectionType();
        self.setEnvironmentVariables();
        self.adjustTextWidth();
        self.adjustThreshold();
        self.checkMultipleThresholdsStatus();
        self.checkProgressBarStatus();
        self.setProgressBarColor(); /* OPT-55620 */

        if (isOnApi) {
            self.checkBalance(function () {
                self.setLeftAmountValue(0); /* OPT-55620 */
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
        if (isArabic()) {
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

            if (isOnApi) {
                self.setLeftAmountValue(activeThresholdLength); /* OPT-55620 */
            }

            sQuery(enums.PROGRESS_TEXT_ROW).css('transform', 'translateX(-' + translateValue + 'px)');
        }, enums.ANIMATION_SPEED);
    };

    self.getConfig = function () {
        return {
            width: sQuery(enums.PURCHASE_TRIGGER).width(),
            imageWidth: sQuery(enums.ELEMENT_IMAGE_CONTAINER).width(),
            borderWidth: 2,
            textMargin: Number(sQuery(enums.TEXT_CONTAINER).css('margin-right').replace('px', ''))
        };
    };

    self.adjustThreshold = function () {
        if (!dynamicValues.isMultipleThresholdsEnabled) {
            return false;
        }

        var radiusLength = sQuery(enums.PROGRESS_RADIUS).length;

        Insider.dom(enums.SLIDER_PAGE + ':eq(0) .' + enums.RADIUS_ACTIVE + ', ' +
            enums.THRESHOLD_CONTAINER + ':eq(0) .' + enums.RADIUS_ACTIVE).removeClass(enums.RADIUS_ACTIVE);

        sQuery(enums.THRESHOLD_AMOUNT).each(function (index, currentThreshold) {
            var currentPrice = Number(sQuery(currentThreshold).attr('threshold-price')) || 0;

            if (radiusLength !== (index + 1)) {
                sQuery(enums.THRESHOLDS_ROW + ':eq(' + index + ') ' + enums.PROGRESS_RADIUS)
                    .css('left', (self.getThresholdUnitWidth() * currentPrice) + '%');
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
    self.calculateThresholdPercent = function (total) {
        var queueWidth = total !== 0 ? 1 : 0;

        return (self.getThresholdUnitWidth() * total) + queueWidth;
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
        if (dynamicValues.isProgressBarEnabled) {
            replaceTextInElement(enums.REMAINING_PRICE, '0');
        }

        self.goToPage(1);

        setTimeout(function () {
            sQuery(enums.PROGRESS_RADIUS).last().addClass(enums.RADIUS_ACTIVE);
        }, 100);
    };

    /**
     * @param {number} pageIndex
     */
    self.goToPage = function (index) {
        sQuery(document).trigger('goToPage' + camp.id, [index]);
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

    /* OPT-55620 START */
    self.setProgressBarColor = function () {
        Insider.dom('#editable-progress-bar-1497441391912>div>div').
            css('background-color', Insider.storage.localStorage.get('ins-progress-bar-color-323') || 'red');
    };

    self.setLeftAmountValue = function (reachedThresholdIndex) {
        var $reachedThreshold = Insider.dom(enums.THRESHOLD_AMOUNT + ':eq(' + reachedThresholdIndex + ')');
        var currentPrice = Number($reachedThreshold.attr('threshold-price')) || 0;

        replaceTextInElement('.ins-number-left-amount-323',
            ((Math.abs(currentPrice - self.calculateThresholdPercent(totalCartAmount))).toFixed(2)).toString());
    };
    /* OPT-55620 END */

    self.construct();

    sQuery(document).on('framelessInited' + camp.id, self.construct);
}

initPurchaseProgress();