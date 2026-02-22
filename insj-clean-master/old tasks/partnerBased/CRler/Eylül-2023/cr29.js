/* OPT-137981 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 482 : 480;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'ins-copied-title-before-137981';
    const isCopiedTitleBefore = Insider.storage.localStorage.get(storageName);

    const classes = {
        style: `ins-style-${ variationId }`,
        wrapper: `ins-wrapper-${ variationId }`,
        copyIcon: `ins-copy-icon-${ variationId }`,
        title: `ins-title-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        partnerTitle: '.sc21-item-01',
        partnerContainer: '.sc21-container-02',
    });

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.addStyle();
            self.buildHTML();
            self.setEvents();
        }
    };

    self.reset = () => {
        const { style, wrapper, partnerTitle } = selectors;

        Insider.dom(style).remove();

        Insider.dom(wrapper).replaceWith(Insider.dom(partnerTitle));
    };

    self.addStyle = () => {
        const { wrapper, copyIcon, title } = selectors;

        const style = `
            ${ wrapper } {
                display: flex;
                justify-content: flex-start;
                align-items: center;
                cursor: pointer;
            }
            ${ title } {
                width: auto !important;
            }
            ${ copyIcon } {
                width: 50px;
                height: 50px;
                margin-left: 25px;
            }
            @media screen and (max-width: 767px) {
                ${ copyIcon } {
                    width: 25px;
                    height: 25px;
                    margin-left: 10px;
                }
            }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, goal, copyIcon, title } = classes;
        const { partnerTitle, partnerContainer } = selectors;

        const htmlWrapper = `<div class="${ wrapper } ${ goal }"></div>`;

        const copyHtml = `<img class="${ copyIcon }"
            src="https://image.useinsider.com/vitra/defaultImageLibrary/copy1-removebg-preview-1695982398.png" />`;

        Insider.dom(htmlWrapper).append(Insider.dom(partnerTitle).addClass(title)).append(copyHtml)
            .prependTo(partnerContainer);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`click.copy:coupon:code:area:${ variationId }`, selectors.wrapper, () => {
            const textElement = document.createElement('textarea');

            textElement.value = decodeURIComponent(Insider.systemRules.call('getCurrentProduct').name);

            document.body.appendChild(textElement);

            textElement.select();

            document.execCommand('copy');

            document.body.removeChild(textElement);

            if (!isCopiedTitleBefore) {
                Insider.storage.localStorage.set({
                    name: storageName,
                    value: true,
                    expires: 365
                });
            }
        });
    };

    self.init();
})({});

true;
/* OPT-137981 END */