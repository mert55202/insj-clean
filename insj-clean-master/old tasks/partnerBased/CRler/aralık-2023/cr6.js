/* OPT-123493 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 1196 : 1197; /* OPT-138486 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const joinGoal = `sp-custom-${ variationId }-1`;
    const keywordStorageName = 'ins-most-searched-categories-135439'; /* OPT-135439 */
    const keywordStorageData = Insider.storage.localStorage.get(keywordStorageName) || {};

    /*const filteredKeywords = Insider.fns.keys(keywordStorageData).filter((keyword) => keywordStorageData[keyword] > 1); /* OPT-135439 START */

    /* OPT-138486 START */
    const sortedSearchedKeywords = Insider.fns.keys(keywordStorageData)
        .sort((firstKeyword, secondKeyword) => keywordStorageData[secondKeyword] - keywordStorageData[firstKeyword]);
    /* OPT-138486 END */

    let $searchBar = Insider.dom('[name="ctl00$YeniHeader$txtbxArama"]'); /* OPT-134734 */
    let currentPlaceholder = '';
    let wordIndex = 0;
    let charIndex = 0;
    let dynamicPlaceholderInterval123493;
    let dynamicPlaceholderTimeout123493;

    self.init = () => {
        self.reset();

        if ($searchBar.exists()) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                /* OPT-135439 START */
                if (sortedSearchedKeywords.length === 0) { /* OPT-138486 */

                    return;
                }
                /* OPT-135439 END */

                self.listenEurekaSearchbar(); /* OPT-134734 */

                if (Insider.fns.hasParameter('Arama?1&kelime')) {
                    $searchBar.prop('value', '');
                }

                setTimeout(() => {
                    $searchBar.addClass(joinGoal);

                    self.changePlaceholder(sortedSearchedKeywords);
                }, 300);
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    /* OPT-134734 START*/
    self.listenEurekaSearchbar = () => {
        Insider.fns.onElementLoaded('#insider-search-input', () => {
            $searchBar = Insider.dom('#insider-search-input');
        }).listen();
    };
    /* OPT-134734 END*/

    self.reset = () => {
        clearInterval(dynamicPlaceholderInterval123493);
        clearTimeout(dynamicPlaceholderTimeout123493);

        $searchBar.prop('placeholder', 'Arama');

        $searchBar.removeClass(joinGoal);
    };

    self.changePlaceholder = (keywords) => {
        const wordCount = keywords.length;

        $searchBar.prop('placeholder', '');

        dynamicPlaceholderInterval123493 = setInterval(() => {
            let currentWord = keywords[wordIndex];

            currentPlaceholder += currentWord.charAt(charIndex);

            $searchBar.prop('placeholder', currentPlaceholder);

            if (++charIndex === currentWord.length) {
                if (wordIndex === wordCount - 1) {
                    wordIndex = 0;
                } else {
                    wordIndex++;
                }

                charIndex = 0;

                clearInterval(dynamicPlaceholderInterval123493);

                dynamicPlaceholderTimeout123493 = setTimeout(() => {
                    $searchBar.prop('placeholder', '');
                    currentPlaceholder = '';

                    self.changePlaceholder(keywords);
                }, 1000);
            }
        }, 150);
    };

    variationId && self.init();
})({});

false;
/* OPT-123493 END */