/* OPT-123145 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 166 : 167;
    const variationId = Insider.campaign.userSegment.segments[builderId];
    const pageURL = window.location.href;
    const isOnIlhamPage = pageURL.split('/')[3] === 'ilham';
    let visitCount = 3;

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        preview: `ins-preview-wrapper-${ variationId }`,
        container: `ins-container-wrapper-${ variationId }`,
        icon: `ins-icon-${ variationId }`,
        close: `ins-close-${ variationId }`,
        dailyView: `ins-daily-view-${ variationId }`,
        fadeInBottom: `ins-fade-in-bottom-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.sendRequest = () => {
        const productID = (pageURL.split('/')[4] || '').split('-')[0];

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
                    daily: 3,
                },
                uniqueId: productID,
            })),
            success: (data) => {
                visitCount = data.daily || 3;
                self.init();
            }
        });
    };

    self.init = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.setCSS();
            self.buildHtml();
            self.setEvents();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        Insider.dom(`${ selectors.preview }, ${ selectors.style }`).remove();
    };

    self.setCSS = () => {
        const { preview, icon, container, close, dailyView, fadeInBottom } = selectors;
        const socialProofStyle =
        `${ preview } {
            display: flex;
            position: relative;
            background-color: white;
            flex-direction: row;
            align-content: center;
            align-items: center;
            height: 50px;
            width: ${ isDesktop ? '300px' : '100%' };
            min-width: 250px;
            font-size: 12px;
            animation-duration: 1s;
            animation-fill-mode: both;
        }
        ${ icon } {
            display: flex;
            width: 50px;
            height: 100%;
            background: #02754a;
            background-image: url("https://image.useinsider.com/default/action-builder/instant-view.png");
            background-repeat: no-repeat;
            background-size: cover;
        }
        ${ container } {
            margin-left: 10px;
            font-family: "Insider-Open Sans", sans-serif !important;
        }
        ${ close } {
            display: flex;
            position: absolute;
            top: 0;
            right: 7px;
            height: 15px;
            width: 15px;
            cursor: pointer;
            color: #2C3546;
            font-size: 14px;
        }
        ${ dailyView } {
            font-size: 12px;
        }
        ${ fadeInBottom } { animation-name: ${ classes.fadeInBottom } }
        @keyframes ${ classes.fadeInBottom } {
            from {
                opacity: 0;
                transform: translateY(100%);
            }
            to { opacity: 1 }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(socialProofStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { preview, icon, container, close, dailyView, fadeInBottom } = classes;
        const socialProofText = 'kişi bu ürünü inceledi!';

        const socialProofHtml =
        `<div class="${ preview } ${ fadeInBottom }">
            <div class="${ icon }"></div>
            <div class="${ container }">
                <div class="${ close }">✕</div>
                <div>
                    <span class="${ dailyView }">${ visitCount }</span>
                    <span>${ socialProofText }</span>
                </div>
            </div>
        </div>`;

        Insider.dom('.inspiration-detail__project-description').before(socialProofHtml);
    };

    self.setEvents = () => {
        const eventType = isDesktop ? 'click' : 'touchend';

        Insider.eventManager.once(`${ eventType }.close:button:${ variationId }`, `${ selectors.close }`, () => {
            self.reset();
            Insider.campaign.info.storeCloseLog(variationId);
        });

        Insider.eventManager.once(`${ eventType }.click:product:items:${ variationId }`,
            '.used-products__list .product-item .js-product-item-url', () => {
                self.sendCustomGoal(22);
            });

        Insider.eventManager.once(`cart:amount:update.amount:${ variationId }`, () => {
            self.sendCustomGoal(25);
        });
    };

    self.sendCustomGoal = (goalID) => {
        if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
            Insider.__external.sendCustomGoal(builderId, goalID, true);
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
        }
    };

    if (variationId && isOnIlhamPage) {
        Insider.fns.onElementLoaded('.inspiration-detail__project-description', self.sendRequest).listen();
    }
})({});

false;
/* OPT-123145 END */