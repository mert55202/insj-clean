    /* OPT-164514 START */
    ((self) => {
        'use strict';

        const isDesktop = Insider.browser.isDesktop();
        const builderId = isDesktop ? 4176 : 4177;
        const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
        const classes = {
            style: `ins-custom-style-${ variationId }`,
            goal: `sp-custom-${ variationId }-1`,
            banner: `ins-banner-${ variationId }`,
            hide: `ins-hide-${ variationId }`,
            popup: `ins-popup-${ variationId }`,
            overlay: `ins-overlay-${ variationId }`,
            bannerImage: `ins-banner-image-${ variationId }`,
            popupImage: `ins-popup-image-${ variationId }`,
            closeButton: `ins-close-button-${ variationId }`,
        };
        const config = {
            desktopImage: 'https://image.useinsider.com/sportmaster/defaultImageLibrary/55c5c438-9466-475c-b39a-91576766c3fa-1720880640.jpeg',
            mobilImage: 'https://image.useinsider.com/sportmaster/defaultImageLibrary/d28b99cb-4ae4-48fb-bc39-9b6a2e341fcd-1720880684.jpeg',
            popupImage: 'https://image.useinsider.com/sportmaster/defaultImageLibrary/%D0%94%D0%92-min-1720892323.jpeg',
            lineCount: 5,
            portraitProductCount: 2,
            landscapeProductCount: 3,
            desktopProductCount: 4
        };

        const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
            createdSelector[key] = `.${ classes[key] }`;

            return createdSelector;
        }, {
            productCard: '.sm-product-grid .sm-product-card',
            body: 'body',
            filterInputs: '.sm-facets-list input',
            rangeInput: '.sm-range'
        });

        self.init = () => {
            if (variationId) {
                self.checkProductCount();
            }
        };

        self.checkProductCount = () => {
            const { desktopProductCount, portraitProductCount, landscapeProductCount, lineCount } = config;
            const { productCard } = selectors;

            if (isDesktop) {
                const productCount = lineCount * desktopProductCount;

                if (Insider.dom(productCard).length > productCount) {
                    self.buildCampaign(productCount, desktopProductCount);
                }
            } else if (!isDesktop && innerHeight > innerWidth) {
                const productCount = lineCount * portraitProductCount;

                if (Insider.dom(productCard).length > productCount) {
                    self.buildCampaign(productCount, portraitProductCount);
                }
            } else {
                const productCount = lineCount * landscapeProductCount;

                if (Insider.dom(productCard).length > productCount) {
                    self.buildCampaign(productCount, landscapeProductCount);
                }
            }
        };

        self.buildCampaign = (productCount, lineProductCount) => {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS(lineProductCount);
                self.buildHtml(productCount);
                self.setEvents();
            }

            Insider.campaign.custom.show(variationId);
        };

        self.reset = () => {
            const { style, popup, overlay, banner } = selectors;

            Insider.dom(`${ style }, ${ popup }, ${ overlay }, ${ banner }`).remove();
        };

        self.buildCSS = (lineProductCount) => {
            const { hide, bannerImage, banner, popupImage, popup, overlay, closeButton } = selectors;

            const customStyle =
            `${ hide } {
                display: none !important;
            }
            ${ bannerImage },${ popupImage } {
                width: 100%;
            }
            ${ banner } {
                width: 100%;
                grid-column: span ${ lineProductCount };
                display: flex;
                justify-content: center;
                align-items: center;
            }
            ${ popup } {
                width: 500px;
                height: 50%;
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: 999999;
                margin: auto;
            }
            ${ overlay } {
                width: 100%;
                height: 100%;
                background: black;
                z-index: 2000;
                position: fixed;
                top: 0;
                opacity: 0.5; 
            }
            ${ closeButton } {
                position: absolute;
                top: 26px;
                right: 30px;
                width: 30px;
                height: 30px;
                opacity: 0;
            }
            @media only screen and (max-width: 1000px) {
                ${ closeButton } {
                    top: 18px !important;
                    right: 22px!important;
                    width: 20px!important;
                    height: 20px!important;
                }
                ${ popup } {
                    width: 350px !important;
                }
            }`;

            Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
        };

        self.buildHtml = (productCount) => {
            const { overlay, closeButton, popup, banner, hide, bannerImage, popupImage, goal } = classes;
            const { productCard, body } = selectors;
            const { desktopImage, mobilImage, popupImage: configPopupImage } = config;

            const bannerHtml =
            `<div class="${ banner } ${ goal }">
                <img class="${ bannerImage }" src="${ isDesktop ? desktopImage : mobilImage }">
            </div>`;

            const popupHtml =
            `<div class="${ popup } ${ hide } ${ goal }">
                <img class="${ popupImage }" src="${ configPopupImage }">
                <div class="${ closeButton }">x</div>
            </div>
            <div class="${ overlay } ${ hide } ${ goal }"></div>`;

            Insider.dom(`${ productCard }:eq(${ productCount - 1 })`).after(bannerHtml);
            Insider.dom(body).append(popupHtml);
        };

        self.setEvents = () => {
            const { overlay, closeButton, popup, banner, filterInputs, productCard, rangeInput } = selectors;
            const { hide } = classes;

            Insider.eventManager.once(`click.close:${ variationId }`, `${ overlay }, ${ closeButton }, ${ banner }`,
                (event) => {
                    const $target = Insider.dom(event.currentTarget);

                    if ($target.is(banner)) {
                        Insider.dom(`${ overlay }, ${ popup }`).removeClass(hide);
                    } else {
                        Insider.dom(`${ overlay }, ${ popup }`).addClass(hide);
                    }
                });

            Insider.eventManager.once(`orientationchange.resize:${ variationId }`, window, () => {
                setTimeout(() => {
                    self.checkProductCount();
                }, 500);
            });

            Insider.eventManager.once(`input.filter:page:${ variationId }`, filterInputs, () => {
                setTimeout(() => {
                    Insider.fns.onElementLoaded(productCard, () => {
                        self.checkProductCount();
                    }).listen();
                }, 2000);
            });

            Insider.eventManager.once(`mouseup.filter:range:${ variationId }`, rangeInput, () => {
                setTimeout(() => {
                    Insider.fns.onElementLoaded(productCard, () => {
                        self.checkProductCount();
                    }).listen();
                }, 2000);
            });
        };

        return self.init();
    })({});
    /* OPT-164514 END */