/* OPT-129331 START */
Insider.__external.DisplayBreadCrumbButton144569 = (config) => { /* OPT-144569 */
    'use strict';

    const self = {};
    const { builderId }  = config;
    const isMobile = Insider.browser.isMobile();
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        mainWrapper: `ins-main-wrapper-${ variationId }`,
        mainLink: `ins-main-link-${ variationId }`,
        mainText: `ins-main-text-${ variationId }`,
        backButton: `ins-back-button-${ variationId }`,
        partnerBackIcon: 'icon icon-chevron-left',
        maxWrapper: `ins-max-width-wrapper-${ variationId }`,
        hide: `ins-hide-wrapper-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        partnerHeader: 'header',
        partnerNav: '.navigation-sw',
    });

    self.init = () => {
        if (variationId && !Insider.fns.isEmptyString(config.text)) { /* OPT-140899 */
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.createCSS();
                self.createHTML();

                if (!isMobile) {
                    self.setEvents();
                }
            }

            self.sendGoal(); /* ZEN-121425 */

            return true;
        }

        return false;
    };

    self.reset = () => {
        const { mainWrapper, style } = selectors;

        Insider.dom(`${ mainWrapper }, ${ style }`).remove();
    };

    self.createCSS = () => {
        const { mainWrapper, mainLink, mainText, backButton, maxWrapper, hide } = selectors;

        const style =
        `${ mainWrapper } {
            display: flex;
            background-color: #ebebeb;
            padding: 0 1.25rem;
            ${ isMobile ? '' : `
            width: max-content;
            position: absolute;
            height: 50px;
            pointer-events: auto; ` }
        }
        ${ maxWrapper } {
            width: 100%;
            position: relative;
        }
        ${ mainLink } {
            cursor: pointer;
            padding: 0.625rem 0;
            text-decoration: none;
            margin: auto 10px;
        }
        ${ maxWrapper } ${ mainLink } {
            margin: 0 auto;
        }
        ${ mainText } {
            line-height: 1.25rem;
            text-transform: uppercase;
            white-space: nowrap;
            font-size: 12px;
        }
        ${ backButton } {
            margin: auto 0;
            text-decoration: unset;
        }
        ${ hide } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.createHTML = () => {
        const { mainWrapper, mainLink, mainText, backButton, partnerBackIcon, maxWrapper, goal } = classes;
        const { partnerHeader, partnerNav } = selectors;

        const breadCrumbHtml =
        `<div class="${ mainWrapper } ${ goal }">
            <a href="${ config.url }" class="${ backButton }">
                <div class="${ partnerBackIcon }"></div>
            </a>
            <a href="${ config.url }" class="${ mainLink }">
                <div class="${ mainText }">${ config.text }</div>
            </a>
        </div>`;

        /* OPT-144569 START */
        if (isMobile || window.innerWidth < 1650) {
            Insider.dom(partnerHeader).after(breadCrumbHtml);
            Insider.dom(selectors.mainWrapper).addClass(maxWrapper);
        } else {
            Insider.dom(partnerNav).prepend(breadCrumbHtml);
        }
        /* OPT-144569 END */
    };

    /* ZEN-121425 START */
    self.sendGoal = () => {
        Insider.eventManager.once(`click.discover:button:${ variationId }`,
            '#collection-section .collection__discover-more', () => {
                if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                    Insider.__external.sendCustomGoal(builderId, 99, false);
                } else {
                    Insider.logger.log('sendCustomGoal is not a function');
                }
            });
    };
    /* ZEN-121425 END */

    self.setEvents = () => {
        const { mainWrapper, partnerHeader, partnerNav } = selectors;
        const { maxWrapper } = classes;

        Insider.eventManager.once(`resize.window:change:${ variationId }`, window, Insider.fns.throttle(() => {
            const $header = Insider.dom(partnerHeader);
            const appendedHeader = $header.find(mainWrapper).exists();

            if (window.innerWidth < 1650) {
                if (appendedHeader) {
                    Insider.dom(mainWrapper).addClass(maxWrapper).insertAfter($header);
                }
            } else {
                if (!appendedHeader) {
                    Insider.dom(mainWrapper).removeClass(maxWrapper).prependTo(Insider.dom(partnerNav));
                }
            }
        }, 100));
    };

    return self.init();
};

true;
/* OPT-129331 END */