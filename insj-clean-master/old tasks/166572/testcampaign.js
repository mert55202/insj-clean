/* OPT-161266 START */
((self) => {
    'use strict';

    const builderId = 2232;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'ins-user-events-and-attributes-161266';
    const customEvents = (Insider.storage.localStorage.get(storageName)?.[Insider.getUserId()])?.events ?? {};
    const desiredEvent = customEvents.dortmarttest;

    const config = {
        closeGoal: 4,
        headlineText: '{potential_listing} adet<br>ürünü satışa açarak<br>{coupon_budget} TL<br>kupon desteğinden<br>faydalanabilmeniz için',
        biggerHeadlineText: 'SON 7 GÜN!',
        sublineText: 'Ürünlerinizi satışa açarak<br>bu fırsatı kaçırmayın!&#x1F9E1',
        buttonText: 'Daha fazla bilgiye ulaşın',
        backgroundImage: 'https://image.useinsider.com/hepsiburadamerchant/defaultImageLibrary/bg-1717055923.png',
        clickIconUrl: 'https://image.useinsider.com/hepsiburadamerchant/defaultImageLibrary/%C4%B1con2-removebg-preview-1717065191.png',
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        overlay: `ins-custom-overlay-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        headline: `ins-custom-headline-${ variationId }`,
        biggerHeadline: `ins-custom-bigger-headline-${ variationId }`,
        subline: `ins-custom-subline-${ variationId }`,
        button: `ins-custom-button-${ variationId }`,
        clickIcon: `ins-custom-click-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.updateDynamicContent();
                self.buildHTML();
                self.setEvents();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, overlay, wrapper } = selectors;

        Insider.dom(`${ style }, ${ overlay }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { overlay, wrapper, container, headline, biggerHeadline, subline, button, clickIcon } = selectors;
        const { backgroundImage } = config;

        const customStyle =
        `${ overlay } {
            position: fixed;
            width: 100vw;
            height: 100vh;
            background-color: #00000094;
            top: 0;
            left: 0;
            z-index: 999;
            cursor: pointer;
        }
        ${ wrapper } {
            position: fixed;
            top: 50vh;
            left: 50vw;
            transform: translate(-50%, -50%);
            border-radius: 25px;
            display: flex;
            z-index: 1000;
            background-size: cover !important;
            background: url("${ backgroundImage }");
            background-repeat: no-repeat !important;
        }
        ${ container } {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 45px 50px;
            text-align: center;
            color: #FFFFFF;
            width: 100%;
            gap: 5px;
        }
        ${ headline } {
            cursor: default;
            font-size: 24pt;
            line-height: 27pt;
        }
        ${ biggerHeadline } {
            cursor: default;
            font-size: 40pt;
            line-height: 43pt;
            font-weight: 700;
            margin-bottom: 10px;
        }
        ${ subline } {
            cursor: default;
            font-size: 20pt;
            line-height: 23pt;
            margin-bottom: 25px;
        }
        ${ button } {
            font-size: 16pt;
            width: max-content;
            position: relative;
            background: #FFFFFF;
            color: #69357a;
            padding: 10px 30px;
            font-weight: 700;
            line-height: 25pt;
            border-radius: 30px;
            cursor: pointer;
        }
        ${ clickIcon } {
            position: absolute;
            width: 40px;
            bottom: -10px;
            right: -10px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.updateDynamicContent = () => {
        const { c_engagementtestciro, c_engagementtestorder } = desiredEvent.pop() || {};

        config.headlineText = config.headlineText
            .replace('{potential_listing}', c_engagementtestciro ?? '')
            .replace('{coupon_budget}', c_engagementtestorder ?? '');
    };

    self.buildHTML = () => {
        const { overlay, wrapper, container, headline, biggerHeadline, subline, button, clickIcon, goal } = classes;
        const { headlineText, biggerHeadlineText, sublineText, buttonText, clickIconUrl } = config;

        const popupHTML =
        `<div class="${ overlay }"></div>
        <div class="${ wrapper }">
            <div class="${ container }">
                <div class="${ headline }">${ headlineText }</div>
                <div class="${ biggerHeadline }">${ biggerHeadlineText }</div>
                <div class="${ subline }">${ sublineText }</div>
                <div class="${ button } ${ goal }">${ buttonText }
                    <img class="${ clickIcon }" src="${ clickIconUrl }">
                </div>
            </div>
        </div>`;

        Insider.dom('body').append(popupHTML);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`click.close:button:${ variationId }`, selectors.overlay, () => {
            self.reset();

            Insider.campaign.info.storeCloseLog(variationId);
            Insider.utils.opt.sendCustomGoal(builderId, config.closeGoal, true);
        });
    };

    return self.init();
})({});
/* OPT-161266 END */