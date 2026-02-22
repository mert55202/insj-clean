
Insider.dom('.ins-search-input-inner-box:visible').append('<div class="newbutton">HEY</div>')

Insider.eventManager.once(`touchend.slide:item-${ 322 }`, '.newbutton', (event) => {
    Insider.dom('.ins-search-input-inner-box .ins-dynamic-input:visible').val('');
 });



Insider.dom('[data-element-name="Search Page"] .ins-header-container')




Insider.fns.onElementLoaded('#productspecs', self.init).listen();

Insider.dom('[data-element-name="Search Page"] .ins-search-input-inner-box')

/* OPT-131420 START */
((self) => {
    'use strict';

    const builderId = 363;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
        customCloseButton: `ins-custom-close-button-${ variationId }`,
        closeButtonWrapper: `ins-close-button-wrapper-${ variationId }`,
        style: `ins-custom-style-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        searchContainer: '[data-element-name="Search Page"]',
        searchInnerBox: '.ins-search-input-inner-box'
    });

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            debugger;
            self.reset();

            Insider.fns.onElementLoaded('.ins-clear-input:visible', () => {
                self.setCss();
                self.buildHtml()
                self.setEvents();
            }).listen();
        }
    };

    self.reset = () => {
        const { customCloseButton, style } = selectors;

        Insider.dom(`${ customCloseButton }, ${ style }`).remove();
    };

    self.setCss = () => {
        const { customCloseButton, closeButtonWrapper } = selectors;
        const style =
        `${ customCloseButton } {
            width: 15px;
            height: 25px;
            background: red;
            opacity: 0.3;
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            right: 16px;
        }
        ${ closeButtonWrapper } {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 100%;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { customCloseButton, closeButtonWrapper } = classes;
        const html =
        `<div class="${ customCloseButton }"></div>`;

        Insider.dom('.ins-clear-input:visible').parent().append(html).addClass(closeButtonWrapper)
    };

    self.setEvents = () => {
        Insider.eventManager.once(`touchend.clear:button-${ variationId }`, selectors.customCloseButton, () => {
            Insider.dom(selectors.closeButtonWrapper).siblings('input').val('');
            Insider.dom('.ins-close-button-wrapper-796').closest('.ins-header-container').find('#search-button-1605095395').click();
        });
    };

    self.init();
})({});

false;
/* OPT-131420 END */