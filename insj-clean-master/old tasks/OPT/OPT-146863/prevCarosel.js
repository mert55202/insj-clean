/* OPT-109279 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 54 : 60;
    const variationId = Insider.campaign.userSegment.segments[builderId];
    const wrapperSelector = `.ins-preview-wrapper-${ variationId }`;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hideClass: `ins-hide-item-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.init = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildCSS();
            self.buildCarousel();
        }
    };

    self.reset = () => {
        Insider.dom(selectors.style).remove();
    };

    self.buildCSS = () => {
        const style =
        `${ selectors.hideClass } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildCarousel = () => {
        Insider.dom('.jCarouselLite').addClass(classes.hideClass);

        if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
            Insider.__external.ajaxListener((url, response, method) => {
                if (method === 'GET' &&
                    url.indexOf('recommendation.api.useinsider.com/10007881/tr_TR/') > -1) {
                    Insider.fns.onElementLoaded(wrapperSelector, () => {
                        self.setCarouselFeatures();
                    }).listen();
                }
            });
        } else {
            Insider.logger.log('Insider.__external.ajaxListener is not a function');
        }
    };

    self.setCarouselFeatures = () => {
        setTimeout(() => {
            if (typeof $ === 'function' && Insider.dom(`${ wrapperSelector } .owl-carousel`).exists() &&
                typeof $(wrapperSelector).owlCarousel === 'function') {
                Insider.dom(wrapperSelector).attr('style', 'display:block !important;');

                $(`${ wrapperSelector } .owl-carousel`).owlCarousel({
                    loop: true,
                    nav: true,
                    navigation: true,
                    navText: [
                        '<span aria-label="Previous">‹</span>',
                        '<span aria-label="Next">›</span>'
                    ],
                    dots: false,
                    autoplay: true,
                    autoplayTimeout: 3000,
                    smartSpeed: 700,
                    autoplayHoverPause: true,
                    responsiveClass: true,
                    responsive: {
                        0: {
                            items: 2
                        },
                        768: {
                            items: 4
                        }
                    }
                });
            }

            self.addRemoveClasses();
        }, 500);
    };

    self.addRemoveClasses = () => {
        if (isMobile) {
            Insider.dom(`${ wrapperSelector } .ins-mobile-web-smart-recommender-main-wrapper .owl-nav`).remove();
        } else {
            Insider.dom(`${ wrapperSelector } .ins-web-smart-recommender-body [role="presentation"]:first`).
                addClass('ProductListprev');
            Insider.dom(`${ wrapperSelector } .ins-web-smart-recommender-body [role="presentation"]:last`).
                addClass('ProductListnext');
        }
    };

    self.init();
})({});

true;
/* OPT-109279 END */