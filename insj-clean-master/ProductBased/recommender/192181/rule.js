/* OPT-170674 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 486 : 487;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `ins-close-sticky-${ variationId }`;
    let headerHeight = `${ Insider.dom('header.page-header').height() }px` || '20%';

    const config = {
        fontColorOfImage: '#000',
        /* To use a single color, set both firstBgColor and secondBgColor to the same value */
        firstBgColor: '#cac6c6',
        secondBgColor: '#4d4d4d',
        textOfImage: 'Mother´s Day Gift',
        watchImageUrl: 'https://web-image.useinsider.com/rado/defaultImageLibrary/Bubble_mothers_day1500X1500-1746607066.jpeg',
        positionOfElement: 'right',
        redirectUrl: 'https://www.rado.com/en_us/mothersday.html'
    };

    const classes = {
        style: `ins-style-${ variationId }`,
        join: `sp-custom-${ variationId }-1`,
        wrapper: `ins-sticky-wrapper-${ variationId }`,
        container: `ins-sticky-container-${ variationId }`,
        content: `ins-sticky-content-${ variationId }`,
        watchImage: `ins-watch-image-${ variationId }`,
        watchTextContainer: `ins-watch-text-container-${ variationId }`,
        watchText: `ins-watch-text-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        header: 'header.page-header'
    });

    self.init = () => {
        if (variationId && !Insider.storage.session.get(storageName)) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCss();
                self.buildHtml();
                self.setEvent();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCss = () => {
        const { wrapper, container, content, watchImage, watchTextContainer, watchText, closeButton } = selectors;
        const { positionOfElement, fontColorOfImage, firstBgColor, secondBgColor } = config;

        const customStyle =
        `${ wrapper } {
            position: fixed; /* OPT-192057 */
            top: calc(${ headerHeight } + 50px);
            ${ positionOfElement }: 2rem;
            transform: translateX(20%);
            background-color: #F2F2F2;
            border-radius: 50%;
            box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
            z-index: 50;
        }
        ${ container } {
            height: 7.9rem;
            width: 7.9rem;
        }
        ${ content },
        ${ closeButton } {
            border: 0;
            margin: 0;
            outline: 0;
            padding: 0;
            -webkit-font-smoothing: inherit;
            -moz-osx-font-smoothing: inherit;
            -webkit-appearance: none;
            appearance: none;
        }
        ${ content } {
            display: block;
            position: relative;
            cursor: pointer;
            text-decoration: none;
            height: 100%;
            width: 100%;
            pointer-events: all;
        }
        ${ watchImage } {
            border-radius: 50%;
            background: linear-gradient(180deg, ${ firstBgColor } 47.53%, ${ secondBgColor });
            background-color: #F2F2F2;
            aspect-ratio: 1 / 1;
            overflow: visible;
            width: 100%;
        }
        ${ watchImage } img {
            animation: insSlideUp 0.7s ease-out forwards;
            opacity: 0;
            transform: translateY(-3%);
            height: 100%;
            left: 0;
            position: absolute;
            top: 0;
            width: 100%;
            border-radius: 50%; /* OPT-192057 */
        }
        ${ watchTextContainer } {
            position: absolute;
            bottom: -1rem;
            left: 0;
            width: 100%;
        }
        ${ watchText } {
            background-color: #fff;
            border-radius: 1.9rem;
            color: ${ fontColorOfImage };
            display: inline-block;
            font-size: .8rem;
            font-weight: 700;
            letter-spacing: .1rem;
            line-height: .8rem;
            max-width: 95%;
            overflow: hidden;
            padding: .3rem 1rem;
            text-transform: uppercase;
            text-align: center;
            transition: background-color .6s cubic-bezier(.165,.84,.44,1),color .6s cubic-bezier(.165,.84,.44,1);
        }
        ${ content }:hover ${ watchText } {
            color: #fff;
            background-color: #000;
            transition-duration: .2s, .2s;
        }
        ${ closeButton } {
            display: block;
            cursor: pointer;
            overflow: visible;
            background-color: #fff;
            border-radius: 50%;
            color: #000;
            height: 1.7rem;
            position: absolute;
            right: calc(15% - .85rem);
            top: calc(15% - .85rem);
            width: 1.7rem;
            transition: background-color .6s cubic-bezier(.165,.84,.44,1),color .6s cubic-bezier(.165,.84,.44,1);
            z-index: 11;
            pointer-events: all;
        }
        ${ closeButton }:hover {
            background-color: #000;
            transition-duration: .2s, .2s;
        }
        ${ closeButton } span {
            display: block;
            height: .9rem;
            margin: auto;
            position: relative;
            transform: rotate(45deg);
            transform-origin: center;
            width: .9rem;
        }
        ${ closeButton } span:before, 
        ${ closeButton } span:after {
            background-color: currentColor;
            content: "";
            display: block;
            position: absolute;
            color: #000;
        }
        ${ closeButton } span:before {
            height: .9rem;
            left: 0.4rem;
            top: 0;
            width: .1rem;
        }
        ${ closeButton } span:after {
            height: .1rem;
            left: 0;
            top: .4rem;
            width: .9rem;
        }
        ${ closeButton }:hover span:before, 
        ${ closeButton }:hover span:after {
            background-color: #fff;
        }
        @media only screen and (min-width: 64em) {
            ${ wrapper } {
                transform: none;
                scale: .8; /* OPT-192057 */
            }
            ${ container } {
                height: 12.4rem;
                width: 12.4rem;
                text-align: center;
            }
            ${ watchText } {
                font-size: 1rem;
                line-height: 1rem;
                max-width: 90%;
                padding: .7rem 1.5rem;
            }
            ${ closeButton } {
                height: 2.5rem;
                right: calc(15% - 1.25rem);
                top: calc(15% - 1.25rem);
                width: 2.5rem;
            }
           
        }
        @keyframes insSlideUp {
            from {
                transform: translateY(20px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHtml = () => {
        const { wrapper, container, content, watchImage, watchTextContainer, watchText, closeButton, join } = classes;
        const { watchImageUrl, textOfImage, redirectUrl } = config;

        const stickyHtml =
        `<div class="${ wrapper } ${ join }">
            <div class="${ container }">
                <a class="${ content }" href="${ redirectUrl }" target="_blank">
                    <div class="${ watchImage }">
                         <img src="${ watchImageUrl }" alt="watch">
                    </div>
                    <div class="${ watchTextContainer }">
                        <span class="${ watchText }">${ textOfImage }</span>
                    </div>
                </a>
                <button class="${ closeButton }">
                    <span></span>
                </button>
            </div>
        </div>`;

        Insider.dom('body').append(stickyHtml);
    };

    self.setEvent = () => {
        const eventType = isDesktop ? 'click' : 'touchend';
        const { header, closeButton, wrapper } = selectors;

        Insider.eventManager.once(`${ eventType }.close:campaign:${ variationId }`, closeButton, () => {
            Insider.storage.session.set({
                name: storageName,
                value: true
            });

            setTimeout(() => {
                Insider.utils.opt.sendCustomGoal(builderId, 14, true);

                self.reset();
            }, 250);
        });

        Insider.eventManager.once(`orientationchange.init:on:landscape:${ variationId }`, window,
            Insider.fns.debounce(() => {
                headerHeight = `${ Insider.dom(header).height() + 20 }px`; /* OPT-192057 */

                Insider.dom(wrapper).css('top', `calc(${ headerHeight } + 25px)`);
            }, 100));
    };

    return self.init();
})({});
/* OPT-170674 END */