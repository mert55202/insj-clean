/* OPT-140843 START */
((self) => {
    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 589 : 590;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const wrapper = `.ins-preview-wrapper-${ variationId }`;

    const selectors = {
        pageIcon: `${ wrapper } .ins-page-icon`,
        pageChange: `${ wrapper } .ins-page-change`,
        selectedPage: `${ wrapper } .ins-selected-page`,
        recoBody: isMobile ? `${ wrapper } .ins-mobile-web-smart-recommender-body` :
            `${ wrapper } .ins-web-smart-recommender-body`,
        productWrapper: `${ wrapper } #wrap-product-attributes-and-add-to-cart-6173750944785`,
        discount: `${ wrapper } #wrap-discount-1454703450646`,
        price: `${ wrapper } .ins-product-price`,
        discountText: `${ wrapper } .ins-discount-text`,
        locationText: `${ wrapper } #product-attribute-1699418033296 span`,
        productArea: `${ wrapper } li`,
        bodyWrapper: `${ wrapper } .ins-mobile-web-smart-recommender-body-wrapper`,
        product: `${ wrapper } #product-1454703450643`,
        bodyItem: `${ wrapper } .ins-mobile-web-smart-recommender-box-item`,
        imgBox: `${ wrapper }.ins-image-box`,
        customStyle: `.ins-custom-style-${ variationId }`
    };

    const classes = {
        customCss: `ins-custom-style-${ variationId }`,
        activePage: 'ins-selected-page',
        icon: 'ins-page-icon'
    };

    const { recoBody, selectedPage, pageIcon, productWrapper, discount, price, discountText, locationText, customStyle,
        productArea, bodyWrapper, product, bodyItem, imgBox, pageChange } = selectors;
    const { activePage, customCss, icon } = classes;

    let mobileProductCount = Insider.dom(productArea).nodes.length;

    self.init = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            setTimeout(() => {
                self.reset();
                self.setEvents();
                self.addDots();
                self.adjustCss();
                self.fixDiscountText();
            }, 750);
        }
    };

    self.reset = () => {
        Insider.dom(customStyle).remove();
        Insider.dom(pageIcon).remove();
    };

    self.setEvents = () => {
        if (isMobile) {
            Insider.eventManager.once(`touchend.page:slide:${ variationId }`, recoBody, () => {
                let wrapperLocation =
                    parseFloat(((Insider.dom(recoBody).css('transform') || '').split(' ')[4] || 0));
                const mobileCount = self.checkLandscape() ? mobileProductCount / 2 : mobileProductCount;

                if (-1 * wrapperLocation >= ((mobileCount - 1) * Insider.dom('body').width())) {
                    Insider.dom(recoBody)
                        .css('transform', `translateX(-${ (mobileCount - 1) * Insider.dom('body').width() }px`);
                } else if (wrapperLocation > 0) {
                    Insider.dom(recoBody).css('transform', 'translateX(0px)');
                }

                setTimeout (() => {
                    wrapperLocation = parseFloat(((Insider.dom(recoBody).css('transform') || '').split(' ')[4] || 0));

                    const recoPageNumber = -1 * (wrapperLocation / Insider.dom('body').width());

                    Insider.dom(selectedPage).removeClass(activePage);
                    Insider.dom(`${ pageIcon }:eq(${ recoPageNumber })`).addClass(activePage);
                }, 1300);
            });

            Insider.eventManager.once(`resize.change:dots:${ variationId }`, window, Insider.fns.debounce(() => {
                setTimeout (() => {
                    self.reset();
                    self.addDots();
                    self.adjustCss();
                }, 500);
            }, 1000));
        } else {
            let mouseX = 0;
            let mousedown = false;

            Insider.eventManager.once(`mousedown.slide:start:${ variationId }`, wrapper, (event) => {
                if (event.button === 0) {
                    mouseX = event.pageX;
                    mousedown = true;
                }
            });

            Insider.eventManager.once(`mouseup.slide:end:${ variationId }`, wrapper, (event) => {
                if (mousedown && event.button === 0) {
                    const currentPage =
                        parseFloat((Insider.dom(recoBody).css('transform') || '').split(' ')[4] || 0);
                    const newMouseX = event.pageX;

                    if (mouseX > newMouseX) {
                        Insider.dom(recoBody).css('transform', 'translateX(-1200px)');
                        Insider.dom(selectedPage).removeClass(activePage);
                        Insider.dom(`${ pageIcon }:eq(1)`).addClass(activePage);
                    } else if ((mouseX < newMouseX) && currentPage !== 0) {
                        Insider.dom(recoBody).css('transform', 'translateX(0px)');
                        Insider.dom(selectedPage).removeClass(activePage);
                        Insider.dom(`${ pageIcon }:eq(0)`).addClass(activePage);
                    }

                    mousedown = false;
                }
            });
        }

        Insider.eventManager.once(`${ isMobile ? 'touchstart' : 'click' }.page:chaange:${ variationId }`, pageIcon,
            (item) => {
                setTimeout(() => {
                    const pageNumber =
                        Insider.dom(pageIcon).nodes.indexOf(item.target) *
                            (isMobile ? (100 / mobileProductCount) : 1200);

                    Insider.dom(selectedPage).removeClass(activePage);
                    Insider.dom(recoBody).css('transform', `translateX(-${ pageNumber }${ isMobile ? '%' : 'px' })`);
                    Insider.dom(item.target).addClass(activePage);
                }, 500);
            });

        if (Insider.fns.isFunction(Insider.__external.ajaxListener)) {
            Insider.__external.ajaxListener((url) => {
                if ((url.includes('https://recommendation.api.useinsider.com'))) {
                    setTimeout(() => {
                        self.fixDiscountText();

                        self.reset();
                        self.addDots();
                        self.adjustHtml();
                        self.adjustCss();
                    }, 1500);
                }
            });
        } else {
            Insider.logger.log('Insider.__external.ajaxListener is not a function');
        }
    };

    self.addDots = () => {
        const currentProductCount = Insider.dom(productArea).nodes.length;

        mobileProductCount = (currentProductCount % 2 === 0) ? currentProductCount : currentProductCount + 1;

        const mobileCount = self.checkLandscape() ? mobileProductCount / 2 : mobileProductCount;
        const desktopCount = (Insider.dom(productArea).nodes.length > 4) ? 2 : 1;

        self.buildDots(isMobile ? mobileCount : desktopCount);
    };

    self.buildDots = (dotNumber) => {
        const dotHtml = `<div class="${ icon }"></div>`;

        for (let i = 0; i < dotNumber; i++) {
            Insider.dom(pageChange).append(dotHtml);
        }
    };

    self.adjustHtml = () => {
        const currentPage = parseFloat(((Insider.dom(recoBody).css('transform') || '').split(' ')[4]) || 0) /
        (Insider.dom('body').width() / mobileProductCount);

        if (isMobile) {
            Insider.dom(locationText).accessNodes((item) => {
                const elementText = Insider.dom(item).text().replace('/', ' / ');

                Insider.dom(item).text(elementText);
            });
        }

        Insider.dom(`${ pageIcon }:eq(${ isMobile ? currentPage : 0 })`).addClass(activePage);
    };

    self.adjustCss = () => {
        const currentProductCount = Insider.dom(productArea).nodes.length;

        mobileProductCount = (currentProductCount % 2 === 0) ? currentProductCount : currentProductCount + 1;

        const mobileCount = self.checkLandscape() ? mobileProductCount / 2 : mobileProductCount;
        const desktopProductCount = (Insider.dom(productArea).nodes.length > 4) ? 2 : 1;

        const style = isMobile ?
            `${ imgBox } {
                height: ${ self.checkLandscape() ? 'calc(28vw - 15px)' : '52vw' } !important;
                border-radius: 10% !important;
            }
            ${ bodyItem } {
                width: ${ self.checkLandscape() ? '50vw' : '100%' } !important;
                padding: 0px 7.5px;
            }
            ${ recoBody } {
                width: ${ mobileCount * 100 }% !important;
            }` :
            `${ recoBody } {
                width: ${ desktopProductCount * 100 }% !important;
            }`;

        isMobile && Insider.dom(`${ product }, ${ bodyWrapper }`).css('width', '100%');

        Insider.dom('<style>').addClass(customCss).html(style).appendTo('head');
    };

    self.checkLandscape = () => Insider.dom('body').width() > Insider.dom('body').height();

    self.fixDiscountText = () => {
        Insider.dom(productWrapper).accessNodes((item) => {
            const discountWithoutLetters = parseFloat(Insider.dom(item).find(discount).text()
                .replace(/[^\d.,-]/g, ''));
            const priceWithoutLetters =
                parseFloat(Insider.dom(item).find(price).text().replace(/[^\d.,-]/g, ''));
            const discountRate =
                Math.round((discountWithoutLetters - priceWithoutLetters) * 100 / priceWithoutLetters);

            if (discountRate) {
                const bannerText = `Erken Rezervasyona Özel %${ discountRate } indirim`;

                Insider.dom(item).find(discountText).text(bannerText);
            } else {
                Insider.dom(item).find(discountText).css('background', 'none').text('');
            }
        });
    };

    self.init();
})({});

(Insider.storage.localStorage.get('ins-userDateV') || []).length > 1;
/* OPT-140843 END */