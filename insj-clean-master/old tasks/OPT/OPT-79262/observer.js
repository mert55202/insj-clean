/* OPT-78266 START */
var locale = Insider.systemRules.call('getLocale');
var builderId = locale === 'fr_FR' ? 185 : 183;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var otherVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(locale === 'fr_FR' ? 184 : 158);
var otherVariationIsVisible = Insider.storage.localStorage.get('sp-camp-' + otherVariationId);
var initClass = 'ins-progress-bar-active-' + variationId;

if (!otherVariationIsVisible) {
    console.log('cali otherVariationIsVisible');
    var observer = new MutationObserver(function (mutations) {
        console.log('cali observer', mutations);
        mutations.forEach(function () {
            var $cartContent = Insider.dom('.gnav-util__content--cart');

            console.log('is has hiddenClass: ', $cartContent.hasClass('hidden'));
            console.log('is has initClass: ', $cartContent.hasClass(initClass));

            if (!$cartContent.hasClass('hidden') && !$cartContent.hasClass(initClass)) {
                $cartContent.addClass(initClass);
                console.log('cali initClass');

                setTimeout(function () {
                    console.log('cali totalCartAmount', Insider.storageAccessor.totalCartAmount());

                    if (Insider.storageAccessor.totalCartAmount() > 70) {
                        Insider.campaign.info.show(variationId);
                    }
                }, 1000);
            } else if ($cartContent.hasClass('hidden') && $cartContent.hasClass(initClass)) {
                $cartContent.removeClass(initClass);
            }
        });
    });

    observer.observe(Insider.dom('.gnav-util__content--cart').nodes[0],
        {
            attributes: true,
            childList: false,
            characterData: false,
            subtree: true
        });
}

false;
/* OPT-78266 END */
