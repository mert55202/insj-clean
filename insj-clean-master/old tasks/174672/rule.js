/* OPT-174672 START */
((self) => {
    'use strict';

    const builderId = 382;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const config = {
        videoUrl: 'https://www.youtube.com/embed/ziBu1IPtbyc',
        closeButton: 'X'
    };
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        close: `ins-close-button-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: 'body'
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setEvents();
                self.buildCSS();
                self.buildHTML();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.setEvents = () => {
        const { close } = selectors;

        Insider.eventManager.once(`click.close:${ variationId }`, close, () => {
            Insider.utils.opt.sendCustomGoal(builderId, 16, true);

            self.reset();
        });
    };

    self.buildCSS = () => {
        const { wrapper, close } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
            position: fixed;
            top: 10%;
            right: 0;
            width: 400px;
            height: 500px;
            z-index: 999999;
            background: white;
            justify-content: center;
            align-items: center;
        }
        ${ wrapper } iframe {
            width: 90%;
            height: 90%;
            border-radius: 10px;
        }
        ${ close } {
            display: flex;
            justify-content: center;
            font-weight: lighter;
            position: absolute;
            top: -7px;
            right: 0px;
            color: #ffffff;
            font-size: 30px;
            width: 40px;
            height: 40px;
            background: #00000033;
            border-radius: 100%;
            cursor: pointer;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, close, goal } = classes;
        const { videoUrl, closeButton } = config;

        const iframe =
        `<iframe class="${ goal }" src="${ videoUrl }?rel=0&modestbranding=1&autohide=1&mute=1&showinfo=1&controls=1&autoplay=1" frameborder="0" allowfullscreen></iframe`
        const outerHtml =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ close }">${ closeButton }</div>
            ${ iframe }
        </div>`;

        Insider.dom(selectors.appendLocation).after(outerHtml);
    };

    return self.init();
})({});
/* OPT-174672 END */