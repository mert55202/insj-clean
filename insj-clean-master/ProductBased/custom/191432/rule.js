/* OPT-188983 START */
((self) => {
    'use strict';

    const platform = Insider.browser.getPlatform();
    const builderId = {
        web: 45,
        tablet: 46,
        mobile: 47,
    }[platform];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = {
        text: [
            'Free Us Mainland Delivery on orders over $100',
            'Free returns & exchanges on al US mainland orders',
            '$6 shipping to US mainlan on orders under $100',
            'Express and International shipping options available',
        ],
    };

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = {
        goal: `.${ classes.goal }`,
        appendTo: 'div:has(button:contains("Delivery & Returns")):last li:last',
        button: 'button:contains("Delivery & Returns")',
    };

    const elementText = 'FREE returns (prepaid postage) within 30 days.';

    self.init = () => {
        if ((variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            self.listenPartnerElement();
        }
    };

    self.listenPartnerElement = () => {
        const { appendTo, goal } = selectors;

        Insider.fns.onElementLoaded(`${ appendTo }:not(${ goal })`, () => {
            if (!Insider.campaign.isControlGroup(variationId) ) {
                self.reset();
                self.buildHTML();
                self.listenPartnerElement();
            }

            Insider.campaign.custom.show(variationId);
        }).listen();

    };

    self.reset = () => {
        Insider.dom(selectors.goal).remove();
    };

    self.buildHTML = () => {
        const $lastListElement = Insider.dom(selectors.appendTo);
        const $clonedElement = $lastListElement.clone();

        $clonedElement.addClass(classes.goal).find('div:last').text(elementText);
        $lastListElement.after($clonedElement);
    };

    self.init();
})({});
/* OPT-188983 END */