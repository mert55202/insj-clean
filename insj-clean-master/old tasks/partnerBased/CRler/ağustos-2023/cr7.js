/* OPT-132357 START */
((self) => {
    'use strict';

    const builderId = 197;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        goBack: `ins-go-back-button-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        partnerBreadcrumbs: '.simplebar-content',
    });

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.partnerBreadcrumbs, () => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.buildCSS();
                    self.buildHtml();
                    self.setEvents();
                }

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.reset = () => {
        Insider.dom(`${ selectors.style }, ${ selectors.wrapper }`).remove();
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.wrapper } {
            margin-left: 20px;
            color: #000;
            padding: 5px 0 10px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { wrapper, goBack, goal } = classes;

        const outerHtml =
        `<div class="${ wrapper }">
            <div class="${ goBack } ${ goal }">< Geri Dön</div>
        </div>`;

        Insider.dom(selectors.partnerBreadcrumbs).append(outerHtml);
    };

    self.setEvents = () => {
        Insider.eventManager.once('click.go:back:button', selectors.goBack, () => {
            window.history.back();
        });
    };

    self.init();
})({});

false;
/* OPT-132357 END */