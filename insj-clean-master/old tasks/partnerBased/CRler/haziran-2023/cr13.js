/* OPT-117318 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const isTablet = Insider.browser.isTablet();
    const isDesktop = Insider.browser.isDesktop();
    const platform = Insider.browser.getPlatform();
    const builderId = {
        web: 2307,
        mobile: 2308,
        tablet: 2309
    }[platform];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const helloBarText = 'CUE WAS THE FİRST BUSINESS IN THE WORLD TO INTRODUCE AFTERPAY IN-STORE';
    const redirectionLink = 'https://www.cue.com/';
    const partnerHeaderSelector = '#pageHdr';
    const hasSeenCampaign = !!Insider.storage.localStorage.get(`sp-camp-${ variationId }`);

    const classes = {
        helloBar: `ins-hello-bar-${ variationId }`,
        text: `ins-hello-bar-text-${ variationId }`,
        redirectionButton: `ins-hello-bar-redirection-button-${ variationId }`,
        closeButton: `ins-hello-bar-close-button-${ variationId }`,
        style: `ins-hello-bar-style-${ variationId }`,
        setPosition: `ins-partner-bar-position-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        join: `sp-custom-${ variationId }-1`
    };

    const selectors = Object.keys(classes).reduce((accumulator, classesObjectKey) => {
        accumulator[classesObjectKey] = `.${ classes[classesObjectKey] }`;

        return accumulator;
    }, {});

    self.init = () => {
        if (variationId && !hasSeenCampaign) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setCSS();
                self.buildHTML();
                self.setEvents();
            }

            return true;
        }

        return false;
    };

    self.reset = () => {
        Insider.dom(`${ selectors.helloBar }, ${ selectors.style }`).remove();
    };

    self.setCSS = () => {
        const { helloBar, text, redirectionButton, closeButton, setPosition, hide } = selectors;
        const styleText =
        `${ helloBar } {
            position: fixed;
            z-index: 999;
            background: #000000;
            color: #ffffff;
            height: ${ isMobile ? '60px;' : '45px;' }
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: ${ isMobile ? '10px;' : '12px;' }
            ${ !isDesktop ? 'letter-spacing: 0.03em;' : '' }
            ${ isMobile ? 'line-height: 150%;' : '' }
        }
        ${ text } {
            text-align: center;
            width: 80%;
        }
        ${ redirectionButton } {
            text-decoration: underline !important;
            text-underline-offset: 0.2em;
            margin-left: 15px;
        }
        ${ closeButton } {
            position: absolute;
            background-color: transparent;
            border: none;
            color: #fff;
            right: 15px;
            top: 30%;
            border-radius: 0;
            font-size: 15px;
            line-height: 20px;
            height: 20px;
            text-align: center;
            cursor: pointer;
        }
        ${ closeButton }::before {
            font-family: icomoon,arial,sans-serif;
            content: "\\e610";
        }
        ${ setPosition } {
            top: ${ isMobile ? '60px' : '45px' } !important;
        }
        ${ hide } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
        Insider.dom(partnerHeaderSelector).addClass(classes.setPosition);
    };

    self.buildHTML = () => {
        const { helloBar, text, redirectionButton, closeButton, join } = classes;

        const htmlText =
        `<div class="${ helloBar }">
            <div class="${ text } ${ join }">${ helloBarText } <a class="${ redirectionButton }" 
                href=" ${ redirectionLink }">SHOW NOW</a></div>
            ${ !isTablet ? `<div class="${ closeButton }"></div>` : '' }
        </div>`;

        Insider.dom(partnerHeaderSelector).before(htmlText);
    };

    self.setEvents = () => {
        let lastScrollTop = 0;

        Insider.eventManager.once(`click.close:hello:bar:${ variationId }`, selectors.closeButton, function () {
            self.reset();

            Insider.campaign.info.storeCloseLog(variationId);
        });

        Insider.eventManager.once(`scroll.page:${ variationId }`, window, Insider.fns.throttle(function () {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            if (scrollTop > lastScrollTop) {
                Insider.dom(selectors.helloBar).addClass(classes.hide);
                Insider.dom(partnerHeaderSelector).removeClass(classes.setPosition);
            } else if (scrollTop < lastScrollTop) {
                Insider.dom(selectors.helloBar).removeClass(classes.hide);
                Insider.dom(partnerHeaderSelector).addClass(classes.setPosition);
            }

            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        }, 100));
    };

    return self.init();
})({});
/* OPT-117318 END */