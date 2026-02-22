/* OPT-174880 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 2268 : 2269;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = {
        text: 'Best Deal of the Year',
    };
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        icon: `ins-icon-${ variationId }`,
        text: `ins-text-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: '.product__badges',
        portraitAppendLocation: '.bg-white.px-2'
    });

    self.init = () => {
        if (variationId) {
            self.reset();
            self.checkSku();
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.checkSku = () => {
        const listName = 'productlist_OPT174880';
        const ids = [Insider.utils.getDataFromIO('product', 'sku')];

        if (!Insider.fns.isEmptyArray(ids)) {
            const params = new URLSearchParams({
                partner: Insider.partner.name,
                list_name: listName,
                ids: ids.join(',')
            });

            Insider.request.get({
                url: `https://falcon.useinsider.com/api/v1/list-checker/check?${ params.toString() }`,
                success(response) {
                    if (response.data.length > 0) {
                        if ( !Insider.campaign.isControlGroup(variationId) ) {
                            self.buildCSS();
                            self.buildHTML();
                            self.setEvents();
                        }

                        Insider.campaign.custom.show(variationId);
                    }

                },
                error(error) {
                    Insider.logger.log(`${ error } - variationId: ${ 123 }`);
                },
                parse: true
            });
        }
    };

    self.buildCSS = () => {
        const { wrapper, text } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
            justify-content: center;
            align-items: center;
            background: #FFEEEE;
            padding: 4px 12px 4px 12px;
            gap: 8px;
            border-radius: 4px 0px 0px 0px;
            opacity: 0px;
        }
        ${ text } {
            color: #CA0101;
            font-family: Urbanist;
            font-size: 14px;
            font-weight: 500;
            line-height: 16.8px;
            text-align: left;
        }
        @media screen and (max-width: 500px) {
            ${ wrapper } {
                position: absolute;
                bottom: 64px;
                width: 100%;
                justify-content: flex-start;

            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.setEvents = () => {
        Insider.eventManager.once(`resize.window:${ variationId }`, window,
            Insider.fns.debounce(() => {
                self.reset();
                self.checkSku();
            }, 100));
    };

    self.buildHTML = () => {
        const { wrapper, icon, goal, text } = classes;
        const { appendLocation, portraitAppendLocation } = selectors;

        const outerHtml =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ icon }">
            <svg width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_12024_8514)">
                <path d="M12.0004 11.0002C11.4473 11.0002 11.0004 11.4471 11.0004 12.0002C11.0004 12.5533 11.4473 13.0002 12.0004 13.0002H17.0004C17.5535 13.0002 18.0004 12.5533 18.0004 12.0002V7.0002C18.0004 6.44707 17.5535 6.0002 17.0004 6.0002C16.4473 6.0002 16.0004 6.44707 16.0004 7.0002V9.58457L10.7066 4.29395C10.316 3.90332 9.68164 3.90332 9.29102 4.29395L6.00039 7.58457L1.70664 3.29395C1.31602 2.90332 0.681641 2.90332 0.291016 3.29395C-0.0996094 3.68457 -0.0996094 4.31895 0.291016 4.70957L5.29102 9.70957C5.68164 10.1002 6.31602 10.1002 6.70664 9.70957L10.0004 6.41582L14.5848 11.0002H12.0004Z" fill="#CA0101"/>
                </g>
                <defs>
                <clipPath id="clip0_12024_8514">
                <rect width="18" height="16" fill="white" transform="translate(0 0.000244141)"/>
                </clipPath>
                </defs>
                </svg>
            </div>
            <div class="${ text }">${ config.text }</div>
        </div>`;

        if (!isDesktop && window.innerWidth < window.innerHeight) {
            Insider.dom(portraitAppendLocation).before(outerHtml);
        } else {
            Insider.dom(appendLocation).after(outerHtml);
        }
    };

    self.init();
})({});
/* OPT-174880 END */