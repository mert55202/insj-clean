/* OPT-145390 START */
Insider.__external.ShowBannerCampaign145390 = (config) => {
    'use strict';

    const { builderId, buttonConfig } = config;
    const isMobile = Insider.browser.isMobile();
    const isArabic = Insider.systemRules.call('getLang') === 'ar_AR';
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        wrapper: `ins-custom-banner-wrapper-${ variationId }`,
        style: `ins-custom-banner-style-${ variationId }`,
        arrowContainer: `ins-custom-arrow-container-${ variationId }`,
        container: `ins-custom-banner-container-${ variationId }`,
        prevArrow: `ins-custom-previous-arrow-${ variationId }`,
        nextArrow: `ins-custom-next-arrow-${ variationId }`,
        buttonContainer: `ins-custom-button-container-${ variationId }`,
        buttons: `ins-buttons-${ variationId }`,
        slideContainer: `ins-custom-slide-container-${ variationId }`,
        flexDirection: `ins-flex-direction-${ variationId }` /* OPT-146189 */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: isMobile ? '.top-panel' : '.top-panel .pnl-info',
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.reset = () => {
        const { wrapper, style } = selectors;

        Insider.dom(`${ wrapper }, ${ style }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, container, nextArrow, prevArrow, buttonContainer, buttons, arrowContainer, slideContainer,
            flexDirection } = selectors; /* OPT-146189 */

        const customStyle =
        `${ wrapper } {
            display: flex;
            justify-content: center;
            align-items: center;
        }
        ${ container } {
            padding: 20px 0;
            display: flex;
            width: max-content;
            height: 100%;
        }
        ${ arrowContainer } {
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 10px;
        }
        ${ nextArrow } {
            border-top: 2px solid;
            border-right: 2px solid;
            transform: rotate(${ isArabic ? '225deg' : '45deg' });
            width: 9px;
            height: 9px;
            cursor: pointer;
        }
        ${ prevArrow } {
            border-top: 2px solid;
            border-right: 2px solid;
            transform: rotate(${ isArabic ? '45deg' : '225deg' });
            width: 9px;
            height: 9px;
            cursor: pointer;
        }
        ${ slideContainer } {
            white-space: nowrap;
            display: grid;
            gap: 20px;
            width: max-content;
            padding: 0 10px;
            transition: 0.5s;
            grid-auto-flow: column;
        }
        ${ buttonContainer } {
            width: 850px;
            height: 100%;
            overflow: hidden;
            display: flex;
            align-items: center;
        }
        ${ buttons } {
            padding: 10px 20px;
            background-color: #E7F3E3;
            border-radius: 10px;
            color: #000;
            width: 150px;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        /* OPT-146189 START */
        ${ flexDirection } {
            flex-direction: row !important;
        }
        /* OPT-146189 END */
        @media screen and (max-width: 500px) {
            ${ wrapper } {
                width: 100%;
            }
            ${ buttonContainer } {
                width: 80vw;
            }
            ${ buttons } {
                width: 35vw;
            }
        }
        @media screen and (max-height: 500px) {
            ${ wrapper } {
                width: 100%;
            }
            ${ buttonContainer } {
                width: 75vw;
            }
            ${ buttons } {
                width: 35vw;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, container, prevArrow, arrowContainer, buttonContainer, goal, buttons,
            slideContainer, nextArrow, flexDirection } = classes;
        const { appendLocation } = selectors;
        let buttonElement = '';

        Insider.fns.keys(buttonConfig).forEach((eachKey) => {
            buttonElement +=
            `<a href="${ buttonConfig[eachKey].redirectLink }" class="${ buttons }">
                ${ buttonConfig[eachKey].text }
            </a>`;
        });

        const outerHTML =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ container }">
                <div class="${ arrowContainer }">
                    <span class="${ prevArrow }"></span>
                </div>
                <div class="${ buttonContainer }">
                    <div class="${ slideContainer }">${ buttonElement }</div>
                </div>
                <div class="${ arrowContainer }">
                    <span class="${ nextArrow }"></span>
                </div>
            </div>
        </div>`;

        /* OPT-146189 START */
        !isMobile && Insider.dom('.top-panel').addClass(flexDirection);

        Insider.dom(appendLocation).before(outerHTML);
        /* OPT-146189 END */
    };

    self.setEvents = () => {
        /* OPT-146189 START */
        const { nextArrow, prevArrow, slideContainer, arrowContainer } = selectors;
        const sliderMoveCondition = isMobile ? 7 : 4;
        /* OPT-146189 END */
        const arabicCondition = isArabic ? -sliderMoveCondition : sliderMoveCondition;
        let clickedArrow  = 0;

        /* OPT-146189 START */
        Insider.eventManager.once(`click.arrow:${ variationId }`, arrowContainer, (event) => {
            const $currentTarget = Insider.dom(event.currentTarget);

            if ($currentTarget.find(nextArrow).exists() && clickedArrow !== arabicCondition) {
                /* OPT-146189 END */
                isArabic ? clickedArrow-- : clickedArrow++;
            } else if ($currentTarget.find(prevArrow).exists() && clickedArrow !== 0) { /* OPT-146189 */
                isArabic ? clickedArrow++ : clickedArrow--;
            }

            Insider.dom(slideContainer).css('transform', `translateX(${ isMobile ?
                `calc(${ clickedArrow } * -35vw + ${ clickedArrow } * -20px)` : `calc(${ clickedArrow } * -170px)` }`);
        });

        Insider.dom(`${ slideContainer } > a`).accessNodes((nodes) => {
            Insider.dom(nodes).attr('href') === decodeURIComponent(Insider.fns.parseURL().rawHref) &&
                Insider.dom(nodes).css('background-color', '#EEEEEE');
        });
    };

    return self.init();
};

true;
/* OPT-145390 END */