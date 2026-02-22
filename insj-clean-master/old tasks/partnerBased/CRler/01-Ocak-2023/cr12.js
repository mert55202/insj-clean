/* OPT-147930 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 967 : 968;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const previewWrapper = `.ins-preview-wrapper-${ variationId }`;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        controller: `ins-controller-${ variationId }`,
        partnerActive: '-active',
        partnerDropdownContent: 'dropdown-content'
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        partnerSearchBar: '#fh-search',
        partnerSearchBarWrapper: '.block-search-container.fh-block-search-container',
        partnerSearchResultBox: '.block-search-results.fh-block-search-results'
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.buildCampaign();
                self.defineObserver({
                    observeElementSelector: selectors.partnerSearchBarWrapper,
                    observeOptions: { attributes: true },
                    callback: () => self.hideWrapper(),
                    isResultBox: false
                });
                self.defineObserver({
                    observeElementSelector: selectors.partnerSearchResultBox,
                    observeOptions: { attributes: true },
                    callback: () => self.hideWrapper(),
                    isResultBox: true
                });
            }

            self.setEvent();
        }
    };

    self.buildCampaign = () => {
        self.reset();
        self.buildCSS();
        self.hideWrapper();
    };

    self.reset = () => {
        Insider.dom(previewWrapper).removeClass(classes.hide);
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.hide } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.hideWrapper = () => {
        Insider.dom(previewWrapper).addClass(classes.hide);
    };

    self.defineObserver = ({ observeElementSelector, observeOptions, callback, isResultBox }) => {
        const $mutationElement = Insider.dom(observeElementSelector);
        const { partnerActive, partnerDropdownContent } = classes;

        Insider.__external.ListenSearchBarElement = new MutationObserver(Insider.fns.debounce(() => {
            if (isResultBox) {
                if (Insider.dom(observeElementSelector).hasClass(partnerActive)) {
                    callback();
                }
            } else if (!Insider.dom(observeElementSelector).hasClass(partnerDropdownContent)) {
                callback();
            }
        }, 333));

        Insider.__external.ListenSearchBarElement.disconnect();

        if ($mutationElement.exists()) {
            if (Insider.fns.isObjectInstance( Insider.__external.ListenSearchBarElement)) {
                Insider.__external.ListenSearchBarElement.observe($mutationElement.getNode(0), observeOptions);
            } else {
                Insider.logger
                    .log(`Insider.__external.ListenSearchBarElement is not defined, variation:${ variationId }`);
            }
        }
    };

    self.setEvent = () => {
        const { partnerSearchBar, partnerSearchResultBox, partnerActive } = selectors;

        Insider.eventManager.once(`click.show:box:${ variationId }`, partnerSearchBar, () => {
            if (!Insider.dom(`${ partnerSearchResultBox }${ partnerActive }`).exists()) {
                self.reset();

                !Insider.dom(previewWrapper).exists() && Insider.campaign.info.show(variationId);
            }
        });
    };

    self.init();
})({});
/* OPT-147930 END */