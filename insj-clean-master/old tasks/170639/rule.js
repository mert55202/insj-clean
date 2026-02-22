/* OPT-170639 START */
((self) => {
    'use strict';

    const builderId = 1952;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isDesktop = Insider.browser.isDesktop();

    const urlConfig = {
        videoUrl: 'https://www.youtube.com/embed/858h5KN3Y1M'
    };
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        close: `ins-close-button-${ variationId }`,
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        bottomRight: 'ins-pos-bottom-right'
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        image: `.${ classes.previewWrapper } .ins-element-link`
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setEvents();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.setEvents = () => {
        const { close, image } = selectors;

        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.image:${ variationId }`,
            `${ close },  ${ image }`, (event) => {
                if (Insider.dom(event.currentTarget).hasClass(classes.close)) {
                    self.reset();
                } else {
                    self.buildCSS();
                    self.buildHTML();
                }
            });

    };

    self.buildCSS = () => {
        const { wrapper, close, bottomRight } = selectors;

        const customStyle =
        `${ wrapper } {
            display: flex;
            position: fixed;
            bottom: 15px;
            right: 15%;
            width: 350px;
            height: 622px;
            z-index: 999999;
            margin: 15px;
        }
        ${ bottomRight } {
            z-index: 88888 !important;
        }
        ${ wrapper } iframe {
            width: 100%;
            height: 100%;
            border-radius: 10px;
        }
        ${ close } {
            display: flex;
            justify-content: center;
            font-weight: lighter;
            position: absolute;
            top: 10px;
            right: 10px;
            color: #ffffff;
            font-size: 30px;
            width: 50px;
            height: 50px;
            background: #00000033;
            border-radius: 100%;
            cursor: pointer;
        }
        @media screen and (max-width: 600px) {
            ${ wrapper } {
                width: 90%;
                height: 90%;
                left: 5%;
            }
            ${ wrapper } iframe {
                width: 90%;
                height: 90%;
            }
            ${ close } {
                align-items: center;
                font-size: 15px;
                width: 40px;
                height: 40px;
                top: 0px !important;
                right: 10% !important;
            }
        }
        @media screen and (min-width: 600px) and (max-width: 1200px){
            ${ wrapper } {
                width: 90%;
                height: 90%;
                left: 5%;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, close, goal } = classes;
        const { videoUrl } = urlConfig;

        const iframe =
        `<iframe class="${ goal }" src="${ videoUrl }?autoplay=1&muted=1&playsinline=1&rel=0" 
        frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope;"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
        const outerHtml =
        `<div class="${ wrapper }">
            <div class="${ close }">x</div>
            ${ iframe }
        </div>`;

        Insider.dom(selectors.previewWrapper).after(outerHtml);
    };

    return self.init();
})({});
/* OPT-170639 END */