/* ZEN-206348 START */
(() => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = {
        web: 3521,
        mobile: 3522,
        tablet: 3523,
    }[Insider.browser.getPlatform()];
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    /* OPT-183103 START */
    const countDownBuilderId = 3519;
    const countDownVariationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(countDownBuilderId);
    /* OPT-183103 END */

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        helloBarWrapper: `ins-custom-hello-bar-wrapper-${ variationId }`,
        countDownWrapper: `ins-preview-wrapper-${ countDownVariationId }`,
        firstMarqueeContent: `ins-first-marquee-content-${ variationId }`,
        secondMarqueeContent: `ins-second-marquee-content-${ variationId }`,
        helloBarText: `ins-hello-bar-text-${ variationId }`,
        helloBarOuterWrapper: `ins-hello-bar-outer-wrapper-${ variationId }`,
        /* OPT-183103 START */
        customWrapper: `ins-custom-wrapper-${ variationId }`,
        countDownAppendLocation: `ins-count-down-append-location-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        goal: `sp-custom-${ variationId }`,
        /* OPT-183103 END */
    };

    const selectors = Object.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes[key] }`;

        return accumulator;
    }, {});

    const messages = [
        'Reflex Plus Irk Mamaları Hediyeli!',
        'Yeni Yıl Fırsatları!',
        'Dr.Sacchi Mamaları Hediyeli!',
        'Leos Marka Ürünlerinde Sepette Ekstra %10 İndirim!',
    ];

    const init = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            reset();
            setCSS();
            buildHTML();
            buildCountDown(); /* OPT-183103 */
        }
    };

    const reset = () => {
        Insider.dom(`${ selectors.customWrapper }, ${ selectors.style }`).remove(); /* OPT-183103 */
    };

    const setCSS = () => {
        const { customWrapper, countDownAppendLocation, hide } = selectors; /* OPT-183103 */

        const styleText = `
            ${ selectors.helloBarWrapper } {
                background-color: #f86e8c;
                font-size: 18px;
                /* OPT-183103 START */
                height: 65px; 
                width: 50%; 
                /* OPT-183103 END*/
                color: #ffffff;
                font-family: "Poppins", sans-serif;
                z-index: 99999999;
                overflow: hidden;
                white-space: nowrap;
                display: flex;
                position: ${ isMobile ? '' : 'fixed' };
                top: 0;
                left: 0;
            }
            /* OPT-183103 START */
            ${ customWrapper } {
                width: 100%;
            }
            
            ${ hide } {
                display: none !important;
            }
            /* OPT-183103 END */
            ${ countDownAppendLocation } {
                width: 50%;
                top: 0;
                right: 0;
                position: ${ isMobile ? 'absolute' : 'fixed' };
                z-index: 999;
            }
            ${ selectors.helloBarWrapper } > ul {
                display: flex;
                justify-content: center;
                align-items: center;
            }
            ${ selectors.helloBarWrapper } > ul > li {
                margin: 0 20px;
            }
            ${ selectors.helloBarText } {
                font-size: 18px;
            }
            ${ selectors.firstMarqueeContent } {
                animation: insFirstMarquee 40s linear infinite;
            }
            ${ selectors.secondMarqueeContent } {
                position: absolute;
                line-height: 40px;
                animation: insSecondMarquee 40s linear infinite;
            }
            @keyframes insFirstMarquee {
                from {
                    transform: translateX(0%);
                }
                to {
                    transform: translateX(-100%);
                }
            }
            @keyframes insSecondMarquee {
                from {
                    transform: translateX(100%);
                }
                to {
                    transform: translateX(0%);
                }
            }
        `;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    const buildHTML = () => {
        const liContents = messages.map((message) =>
            `<li class="${ classes.helloBarText }">${ message }</li>`).join('');

        /* OPT-183103 START */
        const { customWrapper, hide, goal, helloBarOuterWrapper, helloBarWrapper, firstMarqueeContent,
            secondMarqueeContent, countDownAppendLocation } = classes;

        const htmlText = `
        <div class="${ customWrapper } ${ hide } ${ goal }">
            <div class="${ helloBarOuterWrapper }">
                <article class="${ helloBarWrapper }">
                    <ul class="${ firstMarqueeContent }">
                        ${ liContents.repeat(6) }
                    </ul>
                    <ul class="${ secondMarqueeContent }">
                        ${ liContents.repeat(6) }
                    </ul>
                </article>
            </div>
            <div class="${ countDownAppendLocation }">
            </div>
        </div>
        `;
        /* OPT-183103 END */

        Insider.dom('body').prepend(htmlText);
    };

    /* OPT-183103 START */
    const buildCountDown = () => {
        const { countDownAppendLocation, countDownWrapper, customWrapper } = selectors;

        Insider.campaign.get(countDownVariationId).pageSettings.locationConfig.selectedElement =
             countDownAppendLocation;
        Insider.campaign.get(countDownVariationId).pageSettings.locationConfig.insertAction = 'append';

        setTimeout(() => {
            Insider.campaign.info.show(countDownVariationId);
        }, 1000);

        Insider.fns.onElementLoaded(countDownWrapper, () => {
            Insider.dom(countDownWrapper).appendTo(countDownAppendLocation);
            Insider.dom(customWrapper).removeClass(classes.hide);
        }).listen();
    };
    /* OPT-183103 END */

    init();
})();

true;
/* ZEN-206348 END */