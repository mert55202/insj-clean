/* eslint-disable strict */
/* OPT-50835 START */
(function () {
    var storageName = 'ins-last-visited-category-OPT-50835';
    var lastCategory = Insider.storage.get(storageName) || '';

    if (Insider.systemRules.call('isOnCategoryPage')) {
        var categories = Insider.systemRules.call('getCategories');

        if ((categories[1] || '').indexOf('Koleksiyon') > -1) {
            lastCategory = categories[0];
        } else {
            lastCategory = categories.length > 1 ? categories[1] : categories[0];
        }
    }

    if (lastCategory) {
        Insider.storage.set({
            name: storageName,
            value: lastCategory,
            expires: 90
        });
    }
})({});
/* OPT-50835 END */

/* OPT-50835 START */
var builderId = Insider.browser.isMobile() ? 41 : 39;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var lastCategory = Insider.storage.get('ins-last-visited-category-OPT-50835');
var isVisible = (Insider.storage.localStorage.get('sp-camp-' + variationId) || {})['step1-displayed'] || false;

if (!Insider.campaign.isControlGroup(variationId) && lastCategory && !isVisible) {
    Insider.dom('#app-search-by-keyword input[type="text"]').attr('placeholder', lastCategory).val(lastCategory);
}

!isVisible && (Insider.campaign.isControlGroup(variationId) || Boolean(lastCategory));
/* OPT-50835 END */

/* OPT-50549 START */
Insider.dom('.frow >input:first').attr('placeholder', 'Seramik');
Insider.dom('.frow >input:first').val('Seramik');
Insider.dom('.frow >input:last').val('Seramik');

Insider.eventManager.once('click.search:button:c18', '.ion-android-search:first', function (event) {
    event.preventDefault();

    window.location.href = 'https://www.kale.com.tr/tr/kale/canakkale-seramik/seramik-karolar?action=seriarama&pageindex=1&pagesize=20&Brand=71&producttype=13';
});

if (Insider.storage.localStorage.get('ins-show-last-visited-category-opt-50549') === null) {
    window.location.href = (Insider.storage.localStorage.get('ins-default-attributes') || {}).last_visited_category_url || '';

    Insider.storage.localStorage.set({
        name: 'ins-show-last-visited-category-opt-50549',
        value: 1
    });
}
/* OPT-50549 END */

/* OPT-50549 START */
Insider.dom('.frow >input:first').attr('placeholder', 'Seramik');
Insider.dom('.frow >input:first').val('Seramik');
Insider.dom('.frow >input:last').val('Seramik');

Insider.eventManager.once('click.search:button:c20', '.ion-android-search:first', function (event) {
    event.preventDefault();

    window.location.href = 'https://www.kale.com.tr/tr/kale/canakkale-seramik/seramik-karolar?action=seriarama&pageindex=1&pagesize=20&Brand=71&producttype=13';
});

if (Insider.storage.localStorage.get('ins-show-last-visited-category-opt-50549') === null) {
    window.location.href = (Insider.storage.localStorage.get('ins-default-attributes') || {}).last_visited_category_url || '';

    Insider.storage.localStorage.set({
        name: 'ins-show-last-visited-category-opt-50549',
        value: 1
    });
}
/* OPT-50549 END */