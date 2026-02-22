/* OPT-116224 START */
((self) => {
    console.log('heeeey')
    'use strict';
    //defaultta display none gelen element veya sonradan display none verilen element dom'dan siliniyor.
    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 984 : 997;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const hasCampaignShown = !!Insider.storage.localStorage.get(`sp-camp-${ variationId }`);

    const classes = {
        buttonWrapper: `ins-button-wrapper-${ variationId }`,
        buttonText: `ins-button-text-${ variationId }`,
        buttonEmoji: `ins-button-emoji-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        showElement: `ins-show-element-${ variationId }`,
        hideElement: `ins-hide-element-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    self.init = () => {
        if (!Insider.campaign.isControlGroup(variationId) && variationId) {
            self.reset();
            self.buildCSS();
            self.buildHtml();
            self.setEvents();
            console.log('eklendi 1');
        }
        console.log('eklendi 2');
        Insider.campaign.info.show(variationId);
        //Insider.dom(`.ins-preview-wrapper-${ variationId }`).addClass(classes.hideElement);
        // Insider.fns.onElementLoaded(`.ins-preview-wrapper-${ variationId }`, () => {
        //     Insider.dom(`.ins-preview-wrapper-${ variationId }`).addClass(classes.hideElement);
        //     console.info('nigga west side');
        // }).listen();
    };

    self.reset = () => {
        Insider.dom(`${ selectors.buttonWrapper }, ${ selectors.style }`).remove();
    };

    self.buildCSS = () => {
        const { buttonWrapper, buttonEmoji, buttonText, showElement, hideElement } = selectors;
        const style =
        `${ buttonWrapper } {
            display: flex;
            justify-content: center;
            align-items: center;
            color: white;
            background-color: rgb(212, 15, 45);
            transform: rotate(90deg);
            position: fixed;
            right: -35px !important;
            top: 50% !important;
            bottom: unset !important;
            transform: translate(0,-50%) rotate(270deg) !important;
            z-index: 999999;
            padding: 5px 13px 5px 7px;
            border-top-left-radius: 3px;
            border-top-right-radius: 3px;
            cursor: pointer;
        }
        ${ buttonEmoji } {
            width: 30px;
            height: 30px;
            fill: #fff;
            transform: rotate(90deg) !important;
            margin-right: 3px;
        }
        ${ buttonText } {
            font-weight: 600;
        }
        ${ hideElement } {
            visibility: hidden !important;
        }
        #ins-frameless-overlay[data-camp-id="${ variationId }"] {
            display: none !important;
        }
        ${ showElement } {
            display: block !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { buttonWrapper, buttonEmoji, buttonText } = classes;
        const html =
        `<div class="${ buttonWrapper }">
                <svg  class="${ buttonEmoji }" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" 
                stroke="#D40F2D">
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="around"></g>
                <g id="SVGRepo_iconCarrier">
                    <path
                        d="M8.5 12.5C8.5 12.5 9.8125 14 12 14C14.1875 14 15.5 12.5 15.5 12.5M14.75 7.5H14.76M9.25 
                        7.5H9.26M7 18V20.3355C7 20.8684 7 21.1348 7.10923 21.2716C7.20422 21.3906 7.34827 21.4599 
                        7.50054 21.4597C7.67563 21.4595 7.88367 21.2931 8.29976 20.9602L10.6852 19.0518C11.1725 18.662 
                        11.4162 18.4671 11.6875 18.3285C11.9282 18.2055 12.1844 18.1156 12.4492 18.0613C12.7477 18 
                        13.0597 18 13.6837 18H16.2C17.8802 18 18.7202 18 19.362 17.673C19.9265 17.3854 20.3854 16.9265 
                        20.673 16.362C21 15.7202 21 14.8802 21 13.2V7.8C21 6.11984 21 5.27976 20.673 4.63803C20.3854 
                        4.07354 19.9265 3.6146 19.362 3.32698C18.7202 3 17.8802 3 16.2 3H7.8C6.11984 3 5.27976 3 
                        4.63803 3.32698C4.07354 3.6146 3.6146 4.07354 3.32698 4.63803C3 5.27976 3 6.11984 3 7.8V14C3 
                        14.93 3 15.395 3.10222 15.7765C3.37962 16.8117 4.18827 17.6204 5.22354 17.8978C5.60504 18 
                        6.07003 18 7 18ZM15.25 7.5C15.25 7.77614 15.0261 8 14.75 8C14.4739 8 14.25 7.77614 14.25 
                        7.5C14.25 7.22386 14.4739 7 14.75 7C15.0261 7 15.25 7.22386 15.25 7.5ZM9.75 7.5C9.75 7.77614 
                        9.52614 8 9.25 8C8.97386 8 8.75 7.77614 8.75 7.5C8.75 7.22386 8.97386 7 9.25 7C9.52614 7 9.75 
                        7.22386 9.75 7.5Z"
                        stroke="#D40F2D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    </path>
                </g>
            </svg>
            <div class="${ buttonText }">Newsletter</div>
        </div>`;

        Insider.dom('body').append(html);
    };

    self.setEvents = () => {
        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.open:popup:${ variationId }`,
            selectors.buttonWrapper, () => {
                Insider.dom(`.ins-preview-wrapper-${ variationId }`).css('display', 'block', 'important');
                if (!isDesktop) {
                    Insider.dom(`.ins-notification-content-${ variationId }`).css('border-radius', '15px', 'important');

                } else {
                    Insider.dom(`#ins-frameless-overlay[data-camp-id="${ variationId }"]`).css('display', 'block', 'important');
                }

                Insider.campaign.info.storeJoinLog(variationId);

                Insider.dom(selectors.buttonWrapper).css('display', 'none', 'important');
            });

        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.close:popup:${ variationId }`,
            '#close-button-1545222288830', () => {
                Insider.dom(`.ins-preview-wrapper-${ variationId }`).css('display', 'none', 'important');

                Insider.campaign.info.storeCloseLog(variationId);
            });

        Insider.eventManager.once(`${ isDesktop ? 'click' : 'touchend' }.submit:button:${ variationId }`,
        `.ins-preview-wrapper-${ variationId } .ins-form-submit-button`, () => {
            if (!Insider.dom(`.ins-preview-wrapper-${ variationId } .ins-dynamic-input`).hasClass('ins-validation-error')) {
                Insider.dom(`.ins-preview-wrapper-${ variationId }`).remove();

                Insider.campaign.info.storeCloseLog(variationId);
            }
        });
    };

    Insider.systemRules.call('isOnMainPage') && !hasCampaignShown && self.init();
})({});

false;
/* OPT-116224 END */