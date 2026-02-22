/* OPT-147627 START */
const $observerNode = Insider.dom(templateConfig.ELEMENTS.previewWrapper).getNode(0) || {};
const partnerHamburgerMenuSelector = '.block .mr-2';
const searchResultsSelector = '.ins-mobile-search-results';

if (Insider.__external.HamburgerMenuObserver147627) {
    Insider.__external.HamburgerMenuObserver147627.disconnect();
}

Insider.__external.HamburgerMenuObserver147627 = new MutationObserver((mutationsList) => {
    mutationsList.forEach((mutation) => {
        const nodePreviousDisplayStyle = mutation.target.style.previousDisplay || 'block';

        if (nodePreviousDisplayStyle === 'block' || nodePreviousDisplayStyle === 'none') {
            Insider.dom(`${ partnerHamburgerMenuSelector }, ${ searchResultsSelector }`)
                .css('pointer-events', 'none', 'important');

            setTimeout(() => {
                Insider.dom(`${ partnerHamburgerMenuSelector }, ${ searchResultsSelector }`)
                    .css('pointer-events', 'unset');
            }, 300);
        }
    });
});

if ($observerNode) {
    Insider.__external.HamburgerMenuObserver147627.observe($observerNode, {
        target: true,
        attributes: true,
        attributeFilter: ['style']
    });
}
/* OPT-147627 END */