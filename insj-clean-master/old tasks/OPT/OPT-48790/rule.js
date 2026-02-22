/* eslint-disable strict */
/* OPT-48790 START */
Insider.__external.changeSocialProofText = function (builderId, isInstantView) {
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    Insider.fns.onElementLoaded('.ins-preview-wrapper.ins-preview-wrapper-' + variationId + ' font', function (element) {
        var $instantView = Insider.dom(element);
        var value = Number(($instantView.text().split('osób')[0] || '').trim() || 0);
        var text = isInstantView ? ' osób ogląda teraz ten produkt' : ' osób kupiło dzisiaj ten produkt';
        var numbers = [2, 3, 4, 22, 23, 24, 32, 33, 34, 42, 43, 44, 52, 53, 54, 62, 63, 64, 72, 73, 74, 82, 83, 84, 92,
            93, 94, 102, 103, 104, 122, 123, 124, 132, 133, 134];

        if (numbers.indexOf(value) > -1) {
            text = isInstantView ? ' osoby oglądają teraz ten produkt' : ' osoby kupiły dzisiaj ten produkt';
        } else if (value === 1) {
            text = isInstantView ? ' osoba ogląda teraz ten produkt' : ' osoba kupiła dzisiaj ten produkt';
        }

        $instantView.text(value + text);
    }).listen();

    return true;
};

true;
/* OPT-48790 END */

Insider.__external.changeSocialProofText(builderId, isInstantView); /* OPT-48790 START-END */