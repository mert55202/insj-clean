/* OPT-110767 START */
((self) => {
    'use strict';

    const builderId = 66;
    const variationId = Insider.campaign.userSegment.segments[builderId];
    const storageName = 'ins-last-visited-product-id-110767';
    const goalIds = {
        close: 10,
        selectFlight: 9
    };

    const classes = {
        customStyle: `ins-custom-style-${ variationId }`,
        preview: `ins-preview-wrapper-${ variationId }`,
        container: `ins-container-wrapper-${ variationId }`,
        icon: `ins-icon-${ variationId }`,
        close: `ins-close-${ variationId }`,
        textContainer: `ins-text-container-${ variationId }`,
        dailyView: `ins-daily-view-${ variationId }`,
        dailyViewText: `ins-daily-view-text-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.init = () => {
        if (!Insider.campaign.status(variationId)['step1-displayed']) {
            self.reset();

            if (!Insider.campaign.isControlGroup(variationId) && variationId) {
                setTimeout(() => {
                    self.setCSS();
                    self.buildHtml();
                    self.sendRequest();
                }, 3000);
            }

            self.setEvents();

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        Insider.dom(`${ selectors.preview }, ${ selectors.customStyle }`).remove();
    };

    self.setCSS = () => {
        const { preview, icon, container, close, dailyView, customStyle } = selectors;

        const socialProofStyle =
        `${ preview } {
            display: flex;
            z-index: 9999;
            position: fixed;
            bottom: 85px;
            background: white;
            height: 100px;
            flex-direction: row;
            align-content: center;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0px 0px 4px 0px #888888;
            left: 15px;
            width: 350px;
            bottom: 85px;
        }
        ${ icon } {
            display: flex;
            width: 50%;
            height: 102%;
            background: #ff0041;
            background-image: url("https://image.useinsider.com/default/action-builder/instant-view.png");
            background-repeat: no-repeat;
            background-size: cover;
            box-shadow: 0px 0px 4px 0px #888888;
        }
        ${ container } {
            display: flex;
            flex-direction: column;
            align-content: center;
            align-items: center;
            margin: 0 auto;
            width: 385px;
            padding: 20px;
        }
        ${ close } {
            display: flex;
            position: absolute;
            top: 5px;
            right: 7px;
            height: 15px;
            width: 15px;
            font-size: 18px;
            cursor: pointer;
        }
        ${ dailyView } {
            font-weight: bold;
        }`;

        Insider.dom('<style>').addClass(customStyle).html(socialProofStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { preview, icon, container, close, dailyView, textContainer, dailyViewText } = classes;
        const visitCount = (Insider.storage.localStorage.get(storageName) || {}).visitCount || '';
        const socialProofText = 'Другие пользователи ищут этот рейс прямо сейчас. Бронируйте прямо сейчас до повышения цен.';

        const socialProofHtml =
        `<div class="${ preview }">
            <div class="${ icon }"></div>
            <div class="${ container }">
                <div class="${ close }">✕</div>
                <div class="${ textContainer }">
                    <span class="${ dailyView }">${ visitCount }</span>
                    <span class="${ dailyViewText }">${ socialProofText }</span>
                </div>
            </div>
        </div>`;

        Insider.dom('body').append(socialProofHtml);
    };

    self.sendRequest = () => {
        const productId = Insider.systemRules.call('getCategories').join('-');
        const lastVisitedProductId = (Insider.storage.localStorage.get(storageName) || {}).productId || '';

        if (productId !== lastVisitedProductId) {
            Insider.request.post({
                url: 'https://abacus.api.useinsider.com/view-stats',
                headers: {
                    'Content-Type': 'text/plain'
                },
                parse: true,
                data: btoa(Insider.fns.stringify({
                    partner: Insider.partner.name,
                    campId: variationId,
                    isUniqueView: false,
                    daily: true,
                    rv: {
                        daily: {
                            start: 2,
                            end: 5,
                        },
                    },
                    ms: {},
                    noi: {
                        daily: 10,
                    },
                    uniqueId: productId,
                })),
                success: (data) => {
                    const product = {
                        productId,
                        visitCount: data.daily,
                    };

                    Insider.dom(selectors.dailyView).text(product.visitCount);

                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: product,
                        expires: Insider.dateHelper.addDay(1)
                    });
                }
            });
        }
    };

    self.setEvents = () => {
        Insider.fns.onElementLoaded('.passenger-header', () => {
            self.reset();
        }).listen();

        Insider.eventManager.once(`click.close:button:${ variationId }`, `.xs-proceedtopass-div, ${ selectors.close }`,
            () => {
                self.reset();
                self.sendGoal(goalIds.close);
            });

        Insider.eventManager.once(`click.re:init:${ variationId }`, '#btn-search-modify-search', () => {
            self.init();
        });

        Insider.eventManager.once(`pointerup.select:flight:${ variationId }`, '.fare-and-services-row .button',
            (event) => {
                if (event.isPrimary) {
                    self.sendGoal(goalIds.selectFlight);
                }
            });
    };

    self.sendGoal = (goalID) => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalID, false);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function!');
        }
    };

    self.init();
})({});

false;
/* OPT-110767 END */