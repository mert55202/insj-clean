/* eslint-disable strict */
/* OPT-51089 START */
var builderId = Insider.browser.isMobile() ? 224 : 223;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (!Insider.campaign.isControlGroup(variationId)) {
    if (!Insider.dom('.cost-box__cta-wrap').exists()) {
        Insider.fns.onElementLoaded('.product-details__bottom-area', function () {
            Insider.__external.changeLocationConfig({
                builderId: builderId,
                selectedElement: '.product-details__bottom-area',
                insertAction: 'after'
            });
        }).listen();
    }
}

true;
/* OPT-51089 END */

/* OPT-51089 START */
if (typeof Insider.__external.sendCustomGoalSocialProof === 'function') {
    Insider.__external.sendCustomGoalSocialProof(223, 8, '.js-buy-now, .add-to-cart-btn, .detailAddCart');
}

true;
/* OPT-51089 END */

/* OPT-51089 Start */
Insider.__external.changeLocationConfig = function (options) {
    var activeVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(options.builderId);

    if (!activeVariationId) {
        return false;
    }

    function changeLocation(variationId) {
        var locationConfig = ((Insider.campaign.get(variationId) || {}).pageSettings || {}).locationConfig || {};

        locationConfig.selectedElement = options.selectedElement || 'body > div:last-child';
        locationConfig.insertAction = options.insertAction || 'after';

        if (locationConfig.insertAction === 'append' || locationConfig.insertAction === 'prepend') {
            Insider.dom(locationConfig.selectedElement)[locationConfig.insertAction](
                '<div class="ins-temporary-element-' + activeVariationId + '" style="display: none;"></div>');

            locationConfig.selectedElement += ' > .ins-temporary-element-' + activeVariationId;
            locationConfig.insertAction = locationConfig.insertAction === 'append' ? 'after' : 'before';

            Insider.fns.onElementLoaded('.ins-preview-wrapper-' + variationId, function () {
                Insider.dom(locationConfig.selectedElement).remove();
            }).listen();
        }

        return true;
    }

    return changeLocation(
        Insider.campaign.isControlGroup(activeVariationId)
            ? Insider.campaign.getFirstVariationByBuilderId(options.builderId).variationId
            : activeVariationId
    );
};
/* OPT-51089 End */

/* OPT-76626 START */
var selector = 'div[id="vehicle-detail-color-radio-buttons"]';

Insider.fns.onElementLoaded(selector, function () {
    var builderId = 20;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    if (Insider.fns.isFunction(Insider.__external.changeLocationConfig) && variationId) {
        Insider.__external.changeLocationConfig({
            builderId: builderId,
            selectedElement: selector,
            insertAction: 'after'
        });

        Insider.campaign.info.show(variationId);
    }
}).listen();

false;
/* OPT-76626 END */

/* OPT-82249 START */
var selector = '#main-content';

Insider.fns.onElementLoaded(selector, function () {
    var builderId = 391;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    if (Insider.fns.isFunction(Insider.__external.changeLocationConfig) && variationId) {
        Insider.__external.changeLocationConfig({
            builderId: builderId,
            selectedElement: selector,
            insertAction: 'after'
        });

        Insider.campaign.info.show(variationId);
    }
}).listen();

false;
/* OPT-82249 END */

/* OPT-84096 START */
var builderId = 692;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var mainSelector = '#main-content';
var previewClass = 'ins-preview-' + variationId;

Insider.dom('.' + previewClass).remove();
Insider.dom(mainSelector).prepend('<div class="' + previewClass + '" style="display: none;"></div>');

Insider.fns.onElementLoaded(mainSelector, function () {
    if (Insider.fns.isFunction(Insider.__external.changeLocationConfig) && variationId) {
        Insider.__external.changeLocationConfig({
            builderId: builderId,
            selectedElement: '.' + previewClass,
            insertAction: 'before'
        });

        Insider.campaign.info.show(variationId);
    } else {
        Insider.logger.log('Insider.__external.changeLocationConfig is not defined');
    }
}).listen();

false;
/* OPT-84096 END */