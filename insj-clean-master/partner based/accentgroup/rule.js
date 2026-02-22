/* OPT-187551 START */
((self) => {
    'use strict';

    const builderId = 161;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        changedElement: `ins-custom-changed-element-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendTo: '.ins-preview-wrapper-216 #ins-layout-block-wrapper-16401899775510',
        partnerElement: '.tfc-fitrec-product',
    });

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] :
            variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.setPartnerElement();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper, changedElement } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
        Insider.dom(changedElement).removeClass(classes.changedElement);
    };

    self.buildCSS = () => {
        const { changedElement } = selectors;

        const customStyle =
        `${ changedElement }  {
            position: absolute;
            width: 100%;
            opacity: 0;
            z-index: 999;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.setPartnerElement = () => {
        const { partnerElement: partnerElementSelector, appendTo } = selectors;

        Insider.fns.onElementLoaded(partnerElementSelector, (partnerElement) => {
            Insider.fns.onElementLoaded(appendTo, (wrapper) => {
                Insider.dom(partnerElement).addClass(classes.changedElement);

                Insider.dom(wrapper).before(Insider.dom(partnerElement));
            }).listen();
        }).listen();
    };

    return self.init();
})({});
/* OPT-187551 END */