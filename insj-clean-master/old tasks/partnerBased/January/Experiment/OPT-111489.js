/* OPT-111489 START */
((self) => {
    'use strict';

    const builderId = 2309;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'ins-coupon-information-opt-111489';

    const classes = {
        container: `ins-coupon-information-container-${ variationId }`,
        style: `ins-custom-style-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.init = () => {
        if (Insider.storage.session.get(storageName) || false) {
            if (variationId && !Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setCSS();
                self.buildHTML();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        Insider.dom(`${ selectors.container }, ${ selectors.style }`).remove();
    };

    self.setCSS = () => {
        const styleText =
        `${ selectors.container } {
            width: 250px;
            height: 250px;
            position: absolute;
            background-color: #ff9302;
            top: 300px;
            left: 72%;
            padding: 40px;
            border: 10px solid black;
            font-size: 1.5rem;
            color: white;
            text-align: center;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = () => {
        const newCouponInfo = Insider.storage.session.get(storageName) || {};
        const htmlText =
        `<div class="${ classes.container }">
            ${ newCouponInfo.couponCode } Kodu ile ${ newCouponInfo.explainText }
        </div>`;

        Insider.dom('body').append(htmlText);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`DOMSubtreeModified.listen:coupon:infos:${ variationId }`,
            '#ins-slide-page-1', Insider.fns.debounce(() => {
                if (Insider.dom('.ins-thank-you-sub-title, .ins-copy-to-clipboard').text() !== '') {
                    Insider.storage.session.set({
                        name: storageName,
                        value: {
                            explainText: Insider.dom('.ins-thank-you-sub-title').text().trim(),
                            couponCode: Insider.dom('.ins-copy-to-clipboard').text()
                        }
                    });
                }
            }, 200));

        Insider.eventManager.once(`click.popup:close:${ variationId }`,
            '#ins-frameless-overlay, .ins-element-close-button, .ins-copy-button-Container', () => {
                self.init();
            });
    };

    self.init();
    self.setEvents();
})({});

false;
/* OPT-111489 END */