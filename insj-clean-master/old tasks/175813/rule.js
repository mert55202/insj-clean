/* OPT-174992 START */
((self) => {
    'use strict';

    const builderId = 16;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        stickyAddToCart: `ins-sticky-add-to-cart-${ variationId }`,
        fit: `ins-fit-${ variationId }`,
        customFieldset: `ins-custom-fieldSet-${ variationId }` /* OPT-175813 */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        partnerAddToCart: '.box-tocart',
        addToCartButton: '#product-addtocart-button',
        viewInShowroom: '.view-in-showroom',
        fieldset: '.box-tocart .fieldset' /* OPT-175813 */
    });

    self.init = () => {
        if (variationId) {
            self.reset();
            self.setIntersectionObserver();
        }
    };

    self.reset = () => {
        const { style } = selectors;

        Insider.dom(style).remove();

        self.resetPartnerElement();
        self.disconnectObserver();
    };

    self.resetPartnerElement = () => {
        /* OPT-175813 START */
        const { stickyAddToCart, goal, fit, customFieldset } = classes;
        const { stickyAddToCart: stickySelector, addToCartButton, customFieldset: fieldsetSelector } = selectors;
        /* OPT-175813 END */

        Insider.dom(stickySelector).removeClass(`${ stickyAddToCart } ${ goal }`);

        Insider.dom(addToCartButton).removeClass(fit);
        Insider.dom(fieldsetSelector).removeClass(customFieldset); /* OPT-175813 */
    };

    self.disconnectObserver = () => {
        if (Insider.__external.IntersectionObserver175813) {
            Insider.__external.IntersectionObserver175813.disconnect();
        }
    };

    self.setIntersectionObserver = () => {
        const { viewInShowroom } = selectors;

        Insider.fns.onElementLoaded(viewInShowroom, () => {
            const target = Insider.dom(viewInShowroom).getNode(0);

            const callback = (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
                        self.showCampaign();
                    } else {
                        self.resetPartnerElement();
                    }
                });
            };

            Insider.__external.IntersectionObserver175813 = new IntersectionObserver(callback, {
                root: null,
                rootMargin: `-${ Insider.dom(viewInShowroom).height() }px 0px 0px 0px`,
                threshold: 0
            });

            Insider.__external.IntersectionObserver175813.observe(target);
        }).listen();
    };

    self.showCampaign = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.buildCSS();
            self.setEvents();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.buildCSS = () => {
        /* OPT-175813 START */
        const { stickyAddToCart, fit, customFieldset } = selectors;

        const customStyle =
        `${ stickyAddToCart } {
            position: fixed;
            background: white;
            z-index: 10;
            bottom: 0 !important;
            width: 100% !important;
            padding: 5px !important;
            margin-bottom: 0px !important;
            left: 0;
        } 
        ${ fit } {
            height: 50px !important;
        }
        ${ customFieldset } {
            padding: 0 10px;
        }`;
        /* OPT-175813 END */

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.setEvents = () => {
        const { stickyAddToCart, goal, fit, customFieldset } = classes;
        const { partnerAddToCart, addToCartButton, fieldset } = selectors;

        Insider.fns.onElementLoaded(partnerAddToCart, () => {
            Insider.dom(partnerAddToCart).addClass(`${ stickyAddToCart } ${ goal }`);
            Insider.dom(addToCartButton).addClass(fit);
            Insider.dom(fieldset).addClass(customFieldset); /* OPT-175813 */
        }).listen();
    };

    self.init();
})({});
/* OPT-174992 END */