/* OPT-196500 START */
((self) => {
    'use strict';

    /* OPT-210170 START */
    self.getBuilderId = () => {
        let id;

        if (typeof customRuleDetail !== 'undefined') {
            id = Number(customRuleDetail?.builderId);
        }

        if (!id) {
            id = typeof arguments !== 'undefined' && Number(arguments?.[0]);
        }

        return id;
    };
    /* OPT-210170 END */

    const builderId = self.getBuilderId();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const classes = {
        style: `ins-custom-popup-style-${ variationId }`, /* OPT-198587 */
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        header: `ins-promotion-header-${ variationId }`,
        title: `ins-promotion-title-${ variationId }`,
        close: `ins-promotion-close-${ variationId }`,
        list: `ins-promotion-list-${ variationId }`,
        item: `ins-promotion-item-${ variationId }`,
        itemText: `ins-promotion-item-text-${ variationId }`,
        itemLink: `ins-promotion-item-link-${ variationId }`,
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
        promotionCount: 'ins-promotion-count-text',
        arrowIcon: `ins-promotion-arrow-icon-${ variationId }`,
    };

    const config = {
        popupOfferText: 'View Offer Selection',
        popupTitle: 'Offers',
        popupCloseText: '×',
        goalId: 80,
        arrowIcon: 'https://web-image.useinsider.com/superdrug/defaultImageLibrary/Trailing%20Icon-1751369372.png'
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    self.init = () => {
        if (variationId && (Insider.campaign.get(variationId)?.hus ?
            Insider.storage.get?.('ucd-segment-data')?.[builderId] : variationId)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.setEvents();
            }

            return true;
        }
    };

    self.setEvents = () => {
        const { close, wrapper, previewWrapper, promotionCount, itemLink } = selectors;

        Insider.eventManager.once(`click.promotion:count:${ variationId }`, `${ previewWrapper } ${ promotionCount }`,
            (event) => {
                const $target = Insider.dom(event.target);
                const promotions = $target.attr('promotions')?.split(',') ?? [];
                const itemUrl = $target.attr('url');

                Insider.utils.opt.sendCustomGoal(builderId, config.goalId, true);

                self.buildPopup(promotions, itemUrl);
            });

        Insider.eventManager.once(`click.promotion:close:${ variationId }`, close, () => {
            self.reset();
        });

        Insider.eventManager.once(`click.promotion:overlay:${ variationId }`, wrapper, (event) => {
            if (event.target === event.currentTarget) {
                self.reset();
            }
        });

        Insider.eventManager.once(`keydown.promotion:escape:${ variationId }`, document, (event) => {
            if (event.key === 'Escape' || event.keyCode === 27 || event.key === 'Esc') {
                event.preventDefault();
                event.stopPropagation();

                if (Insider.dom(wrapper).length) {
                    self.reset();
                }
            }
        });

        Insider.eventManager.once(`click.promotion:item:${ variationId }`, itemLink, (event) => {
            const url = Insider.dom(event.currentTarget).attr('url');

            window.location.href = url;
        });
    };

    self.buildPopup = (promotions, itemUrl) => {
        self.reset();
        self.buildCSS();
        self.buildHTML(promotions, itemUrl);
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, container, header, title, close, list, item, itemText, itemLink, arrowIcon } = selectors;
        const { arrowIcon: arrowIconUrl } = config;

        const customStyle =
            `${ wrapper } {
            display: flex;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            justify-content: center;
            align-items: center;
            z-index: 9999;
            font-family: Open Sans, sans-serif;
        }
        ${ container } {
            display: flex;
            flex-direction: column;
            background-color: white;
            border-radius: 8px;
            padding: 0;
            max-width: 400px;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            position: relative;
        }
        ${ header } {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 20px 16px 20px;
        }
        ${ title } {
            font-size: 22PX;
            font-weight: 600;
            color: #141414;
            margin: 0;
        }
        ${ close } {
            background: none;
            border: none;
            font-size: 24px;
            color: #141414;
            cursor: pointer;
            padding: 0;
            width: 32px;
            height: 32px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        ${ close }:hover {
            color: #333;
        }
        ${ list } {
            padding: 0;
        }
        ${ item } {
            padding: 16px 20px;
            border-bottom: 1px solid #f0f0f0;
        }
        ${ item }:last-child {
            border-bottom: none;
        }
        ${ itemText } {
            font-size: 16px;
            color: #1C1A1A;
            margin-bottom: 8px;
            line-height: 1.4;
            font-weight: 400;
        }
        ${ itemLink } {
            font-size: 16px;
            color: #141414;
            cursor: pointer;
            display: flex;
            align-items: center;
            font-weight: 600;
        }
        ${ itemLink }:hover {
            color: #141414;
        }
        ${ arrowIcon } {
            width: 22px;
            height: 22px;
            background-image: url(${ arrowIconUrl });
            background-size: contain;
            background-repeat: no-repeat;
            margin-left: 12px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = (promotions, itemUrl) => {
        const { wrapper, container, header, title, close, list, item, itemText, itemLink, arrowIcon } = classes;
        const { popupTitle, popupCloseText, popupOfferText } = config;

        const outerHtml =
            `<div class="${ wrapper }">
            <div class="${ container }" tabindex="-1">
                <div class="${ header }">
                    <div class="${ title }">${ popupTitle }</div>
                    <button class="${ close }">${ popupCloseText }</button>
                </div>
                <div class="${ list }">
                    ${ promotions.length ? promotions.map((promotion) => `<div class="${ item }">
                        <div class="${ itemText }">${ promotion }</div>
                        <div class="${ itemLink }" url="${ itemUrl }">
                            ${ popupOfferText }
                            <div class="${ arrowIcon }"></div>
                        </div>
                    </div>`).join('') : `<div class="${ item }">
                        <div class="${ arrowIcon }"></div>
                        <div class="${ itemText }">No promotions available</div>
                    </div>` }
                </div>
            </div>
        </div>`;

        Insider.dom('body').append(outerHtml);

        setTimeout(() => {
            Insider.dom(selectors.container).focus();
        }, 100);
    };

    return self.init();
})({});
/* OPT-196500 END */
