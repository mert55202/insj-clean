/* OPT-134134 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 681 : 680;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        customStyle: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        container: `ins-container-${ variationId }`,
        dot: `ins-dot-${ variationId }`,
        containerIn: `ins-container-in-${ variationId }`,
        containerOut: `ins-container-out-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        finalPrice: '.final-price',
        nativeAddToCart: '#btn-addToCart'
    });

    self.init = () => {
        if (variationId && Insider.systemRules.call('getCurrentProduct').quantity) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setCSS();
                self.buildHtml();
                self.setEvents();
            }
        }
    };

    self.reset = () => {
        const { container, customStyle } = selectors;

        Insider.dom(`${ container }, ${ customStyle }`).remove();
    };

    self.setCSS = () => {
        const { container, dot, containerIn, containerOut } = selectors;

        const styleCss =
        `${ container } {
            bottom: 9vh;
            height: 56px;
            width: 494px;
            z-index: 999999;
            position: fixed;
            background: black;
            display: flex !important;
            justify-content: center;
            align-items: center;
            color: white;
            font-weight: 600;
            cursor: pointer;
            visibility: hidden;
            border-radius: 2px;
        }
        ${ container }:hover {
            background: #343436;
        }
        ${ dot } {
            margin: 0 12px;
        }
        ${ containerIn } {
            transform 225ms cubic-bezier(0, 0, 0.2, 1) 0ms;
            transition: 0.1s ease-in;
            visibility: visible;
        }
        ${ containerOut } {
            transform: translateY(944px) translateY(-801px);
            transition: 0.1s ease-out;
        }
        @media only screen and (min-width: 100px) and (max-width: 600px) {
            ${ container } {
                width: 92%;
                margin-left: auto;
                margin-right: auto;
                right: 0;
                left: 0;
            }
        }
        @media only screen and (min-width: 601px) and (max-width: 1200px) {
            ${ container } {
                width: 78%;
                margin-left: auto;
                margin-right: auto;
                right: 0;
                left: 0;
            }
        }
        @media only screen and (min-width: 1200px) and (max-width: 1277px) {
            ${ container } {
                width: 460px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.customStyle).html(styleCss).appendTo('head');
    };

    self.buildHtml = () => {
        const { container, goal, dot } = classes;
        const fullPrice = Insider.dom(selectors.finalPrice).text();

        const htmlText =
        `<div class="${ container } ${ goal }">
            <span>ADD TO BAG</span>
            <span class="${ dot }">•</span>
            <span>${ fullPrice }</span>
        </div>`;

        Insider.dom('#productFormButton').append(htmlText);
    };

    self.setEvents = () => {
        const { container, nativeAddToCart } = selectors;

        Insider.eventManager.once(`click.add:to:cart:${ variationId }`, container, () => {
            Insider.dom(nativeAddToCart).click();

            if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                Insider.__external.sendCustomGoal(builderId, 2, true);
            } else {
                Insider.logger.log('Insider.__external.sendCustomGoal is not a function.');
            }
        });

        Insider.eventManager.once(`scroll.sticky:product:info:${ variationId }`, window,
            Insider.fns.debounce(() => {
                /* OPT-139117 START */
                if (Insider.dom('.item_option.active').length) {
                    self.showCampaign();
                }
                /* OPT-139117 END */
            }, 100));
    };

    self.showCampaign = () => {
        const { container, nativeAddToCart } = selectors;
        const { containerIn, containerOut } = classes;

        const addToCartTopPosition = (Insider.dom(nativeAddToCart).offset() || {}).top || 0;
        const currentAddToCartTopPosition = isMobile ? (addToCartTopPosition + 60) : (addToCartTopPosition - 15);

        if (Insider.dom(window).scrollTop() >= currentAddToCartTopPosition) {
            Insider.dom(container).removeClass(containerOut).addClass(containerIn);

            Insider.campaign.custom.show(variationId);
        } else {
            Insider.dom(container).removeClass(containerIn).addClass(containerOut);
        }
    };

    self.init();
})({});

false;
/* OPT-134134 END */