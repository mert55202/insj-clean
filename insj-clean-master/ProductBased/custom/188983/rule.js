/* OPT-188983 START */
((self) => {
    'use strict';
    debugger;
    const builderId = 45;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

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
            if (!Insider.campaign.isControlGroup(variationId) ) {
                self.listenPartnerElement();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.listenPartnerElement = () => {
        const { appendTo, goal } = selectors;

        Insider.fns.onElementLoaded(`${ appendTo }:not(${ goal })`, () => {
            self.reset();
            self.buildHTML();
            self.listenPartnerElement();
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