/* OPT-96400 START */
(function () {
    'use strict';

    var storageName = 'ins-is-spesific-category-visited-opt-96400';
    var storageData = Insider.storage.localStorage.get(storageName) || {};
    var spesificCategories = ['REISS', 'TOMMY HILFIGER', 'CALVIN KLEIN UNDERWEAR', 'ADIDAS', 'NINE WEST',
        'CHAMPION', 'PUMA', 'DESIGUAL', 'BONDS', 'NONI B', 'BEME', 'ROCKMANS', 'KATIES',
        'AUTOGRAPH', 'MILLERS', 'W LANE', 'RIVERS'];
    var category = Insider.systemRules.call('getCategories')[0];

    if (Insider.systemRules.call('isOnCategoryPage')) {
        if (spesificCategories.indexOf(category) > -1) {
            if (spesificCategories.indexOf(category) > 9) {
                storageData['MOSAIC_BRANDS'] = true;
            } else {
                storageData[category] = true;
            }

            Insider.storage.localStorage.set({
                name: storageName,
                value: storageData
            });
        }
    }
})({});
/* OPT-96400 END */

Insider.storage.localStorage.get('ins-is-spesific-category-visited-opt-96400')['REISS'] || false; /* OPT-96400 */
Insider.storage.localStorage.get('ins-is-spesific-category-visited-opt-96400')['TOMMY HILFIGER'] || false; /* OPT-96400 */
Insider.storage.localStorage.get('ins-is-spesific-category-visited-opt-96400')['CALVIN KLEIN UNDERWEAR'] || false; /* OPT-96400 */
Insider.storage.localStorage.get('ins-is-spesific-category-visited-opt-96400')['NINE WEST'] || false; /* OPT-96400 */
Insider.storage.localStorage.get('ins-is-spesific-category-visited-opt-96400')['CHAMPION'] || false; /* OPT-96400 */
Insider.storage.localStorage.get('ins-is-spesific-category-visited-opt-96400')['PUMA'] || false; /* OPT-96400 */
Insider.storage.localStorage.get('ins-is-spesific-category-visited-opt-96400')['DESIGUAL'] || false; /* OPT-96400 */
Insider.storage.localStorage.get('ins-is-spesific-category-visited-opt-96400')['PEPE JEANS'] || false; /* OPT-96400 */
Insider.storage.localStorage.get('ins-is-spesific-category-visited-opt-96400')['BONDS'] || false; /* OPT-96400 */
Insider.storage.localStorage.get('ins-is-spesific-category-visited-opt-96400')['MOSAIC_BRANDS'] || false; /* OPT-96400 */