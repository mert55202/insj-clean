/* OPT-115252 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 152 : 153;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isOnProductPage = Insider.systemRules.call('isOnProductPage');

    const classes = {
        buttonWrapper: `ins-button-wrapper-${ variationId }`,
        buttonContainer: `ins-button-container-${ variationId }`,
        buttonText: `ins-button-text-${ variationId }`,
        style: `ins-custom-button-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    self.init = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCss();
            self.buildHtml();
            self.setEvents();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        Insider.dom(`${ selectors.buttonWrapper }, ${ selectors.style }`).remove();
    };

    self.buildCss = () => {
        const { buttonWrapper, buttonContainer, buttonText } = selectors;
        const style =
        `${ buttonWrapper } {
            width: 100%;
            display: flex;
            cursor: pointer;
            margin: ${ isDesktop ? '0 20px 10px;' : 'unset;' }
            float: ${ isDesktop ? 'right;' : 'unset;' }
            justify-content: flex-end;
        }
        ${ buttonContainer } {
            display: flex;
            align-items: center;
            justify-content: center;
            width: max-content;
            z-index: 9;
            padding: 5px;
            background-color: #FCD718;
        }
        ${ buttonText } {
            font-weight: 600;
            font-size: 16px;
            color: #ffffff;
            font-family: inherit;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { buttonWrapper, buttonContainer, join, buttonText } = classes;
        const html =
        `<div class="${ buttonWrapper } ${ join }">
            <div class="${ buttonContainer }">
                <span class="${ buttonText }">Klik voor meer productinformatie?</span>
            </div>
        </div>`;

        isDesktop ? Insider.dom('.product-sidebar').prepend(html) : Insider.dom('.product-header').append(html);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.scroll:to:${ variationId }`,
            selectors.buttonWrapper, () => {
                window.scroll({
                    top: ((Insider.dom('#productspecs').offset() || {}).top || 0) - (!isDesktop ? 45 : 0 || 0),
                    left: 0,
                    behavior: 'smooth'
                });
            });
    };

    variationId && isOnProductPage
    && Insider.fns.onElementLoaded('#productspecs .product-detail-description', self.init).listen();
})({});

false;
/* OPT-115252 END */