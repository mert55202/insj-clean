/* OPT-150269 START */
((self) => {
    'use strict';

    const builderId =  39;
    const variationId = Number(Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId));

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        searchInput: `ins-custom-search-input-${ variationId }`,
        searchButton: `ins-custom-search-button-${ variationId }`,
        hide: `ins-custom-hide-${ variationId }`,
        flex: `ins-custom-flex-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        appendLocation: '.vtex-flex-layout-0-x-flexColChild.vtex-flex-layout-0-x-flexColChild--search-bar-col',
        partnerSearch: 'impulse-autocomplete',
        partnerSearchInput: '#search-form input',
        partnerSearchButton: '#search-form button',
        partnerCloneInput: '.impulse-input',
        partnerCloneButton: '.impulse-button'
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.cloneSearch();
            } else {
                Insider.campaign.custom.show(variationId);
            }
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { searchInput, wrapper, searchButton, hide, flex } = selectors;

        const customStyle =
        `${ wrapper }  {
            display: flex;
            align-items: center;
            position: relative;
            width: 100%;
        }
        ${ searchInput } {
            height: 45px;
            flex: 2;
            margin: 0;
            background-color: #f2f2f2;
            border: none;
            border-radius: 5px;
            color: #25282a;
            font-size: 16px;
            padding: 0 50px 0 20px;
            margin-top: 3px;
        }
        ${ searchButton } {
            position: absolute;
            width: 28px;
            height: 28px;
            right: 15px;
            border: 0px;
        }
        ${ searchButton } i {
            content: "";
            display: inline-block;
            margin-right: 10px;
            width: 20px;
            height: 20px;
            background: url(https://image.useinsider.com/maxtitaniumsupleybr/defaultImageLibrary/search.0680b7d6-1707493013.png) no-repeat 50%;
            background-size: 100%;
            filter: invert(0);
        }
        ${ hide } {
            display: none;
        }
        ${ flex } {
            display: flex;
            justify-content: center;
        }
        @media (max-width: 670px) {
            ${ wrapper } {
                width: 90%;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, flex } = classes;

        const searchHTML = `<div class="${ wrapper }"></div>`;

        Insider.dom(selectors.appendLocation).prepend(searchHTML).addClass(flex);
    };

    self.cloneSearch = () => {
        const { searchInput, searchButton, hide } = classes;
        const { partnerSearch, wrapper, partnerSearchInput, partnerSearchButton, partnerCloneInput,
            partnerCloneButton } = selectors;

        const $clonedInput = Insider.dom(Insider.__external.GetQuerySelectorAllShadows150269(partnerSearchInput))
            .clone();
        const $clonedButton = Insider.dom(Insider.__external.GetQuerySelectorAllShadows150269(partnerSearchButton))
            .clone();

        Insider.dom(partnerSearch).addClass(hide);

        Insider.dom(wrapper).append($clonedInput).append($clonedButton);

        Insider.dom(partnerCloneInput).addClass(searchInput);
        Insider.dom(partnerCloneButton).addClass(searchButton);

        ((((Insider.campaign.get(variationId) || {}).pageSettings || {}).locationConfig || {}).relativePosition || {})
            .element = `.${ searchInput }, #insider-search-input`;

        setTimeout(() => {
            Insider.campaign.info.show(variationId);
        }, 1000);
    };

    self.init();
})({});
/* OPT-150269 END */