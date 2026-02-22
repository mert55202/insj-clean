/* OPT-102471 START */
var categories = Insider.systemRules.call('getProductCategories');
var isCorrectCategory = categories.indexOf('Giyim') > -1 || categories.indexOf('Ayakkabi') > -1;

if (isCorrectCategory) {
    var builderId = Insider.browser.isMobile() ? 97 : 96;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var sizeSelector = '.sel_size';
    var storageName = 'ins-last-select-size-' + variationId;
    var storageData = Insider.storage.localStorage.get(storageName) || {
        url: window.location.href,
        size: 0
    };

    if (window.location.href === storageData.url && storageData.size !== 0 &&
        !Insider.campaign.isControlGroup(variationId)) {
        Insider.dom(sizeSelector).val(storageData.size);
    }

    Insider.dom('.buy-now, .add-to-cart').addClass('sp-custom-' + variationId);

    Insider.eventManager.once('change.select:size:' + variationId, sizeSelector, function () {
        storageData = {
            url: window.location.href,
            size: Insider.dom(sizeSelector).val()
        };

        Insider.storage.localStorage.set({
            name: storageName,
            value: storageData,
            expires: 90
        });
    });
}

isCorrectCategory;
/* OPT-102471 END */