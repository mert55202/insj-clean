/* OPT-87825 START */
Insider.__external.CreateMemorizationGame187239 = function (settings) { /* OPT-187239 */
    'use strict';

    const { builderId } = settings;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    /* OPT-187239 START */
    const closeGoalId = 17;
    const campaignVariations = Insider.campaign.getVariationsByBuilderId(builderId);
    const targetIndex = campaignVariations.filter((variations) => variations.type === 'n')
        .findIndex((item) => item.vi === variationId);
    /* OPT-187239 END */

    this.className = {
        game: 'ins-memory-game-wrapper',
        unique: `ins-memory-game-wrapper-${ variationId }`,
        table: 'ins-memory-game-table',
        popup: 'ins-memory-game-popup',
        card: 'ins-game-card',
        cardOpen: 'ins-card-open',
        shuffle: 'ins-shuffle-button',
        matched: 'ins-matched',
        unmatched: 'ins-unmatched',
        click: `sp-custom-${ variationId }`,
        disabled: 'ins-disabled',
        overlay: `ins-memory-game-overlay-${ variationId }`,
        opener: 'ins-memory-game-opener',
        startButton: 'ins-start-button',
        closeButton: 'ins-close-button',
        coupon: 'ins-memory-game-coupon',
        copyToClipboard: 'ins-memory-game-copy-to-clipboard',
        style: `ins-memory-game-style-${ variationId }`,
        /* OPT-164769 START */
        buttonWrapper: `ins-play-now-wrapper-${ variationId }`,
        button: `ins-play-now-button-${ variationId }`,
        /* OPT-164769 END */
        /* OPT-187239 START */
        buttonWrapperHeader: `ins-play-now-wrapper-header-${ variationId }`,
        buttonWrapperSecondHeader: `ins-play-now-wrapper-second-header-${ variationId }`,
        buttonWrapperText: `ins-play-now-wrapper-text-${ variationId }`,
        winnerProductImage: `ins-winner-product-image-${ variationId }`,
        winnerProductText: `ins-winner-product-text-${ variationId }`,
        winnerProductHeader: `ins-winner-product-header-${ variationId }`,
        winnerText: `ins-winner-text-${ variationId }`,
        winnerImage: `ins-winner-image-${ variationId }`,
        /* OPT-187239 END */
    };

    this.settings = settings;
    this.browserName = Insider.browser.name;
    this.matchCount = 0;
    this.unmatchCount = 0;

    const that = this;
    const gameSeenStorageName = `ins-memory-game-seen-${ variationId }`;

    /* OPT-164769 START */
    that.selectors = Insider.fns.keys(that.className).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ that.className[key] }`;

        return createdSelector;
    }, {
        partnerRow: '.experience-component.experience-layouts-section:eq(1)'
    });
    /* OPT-164769 END */

    that.initialize = function () {
        /* OPT-164769 START */
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                that.reset();
                that.addStyle();
                /* OPT-187239 START */
                that.createOverlay();
                that.buildWrapper();
                that.buildOpener();
                /* OPT-187239 END */
                that.setEvents();
            }
            setTimeout(() => {
                Insider.campaign.custom.show(variationId);
            }, 555);
        }
        /* OPT-164769 END */
    };

    that.reset = function () {
        /* OPT-164769 START */
        const { unique, overlay, style, buttonWrapper } = that.selectors;

        Insider.dom(`${ unique }, ${ overlay }, ${ style }, ${ buttonWrapper }`).remove();
        /* OPT-164769 END */
    };

    that.addStyle = function () {
        /* OPT-164769 START */
        /* OPT-187239 START */
        const { unique, popup, overlay, startButton, shuffle, coupon, copyToClipboard, closeButton, matched,
            cardOpen, disabled, unmatched, buttonWrapper, buttonWrapperHeader, buttonWrapperSecondHeader, card,
            buttonWrapperText, winnerProductImage, winnerProductText, winnerProductHeader,
            winnerText } = that.selectors;

        const styleTag =
        `${ buttonWrapperHeader },${ buttonWrapperSecondHeader } {
            color: #fff;
            font: 700 2rem / 1 ITCAvantGardeStd-Bold, sans-serif;
            letter-spacing: .125rem;
            margin: 0 0 .625rem;
            text-transform: uppercase;
            text-align: center;
            margin-top: 10px;
            width: 100%;
            position: absolute;
        }
        ${ winnerProductImage } {
            position: absolute;
            top: ${ settings.productImageTop[targetIndex] }%;
            width: ${ settings.productImageWidth[targetIndex] }px;
            left: ${ settings.productImageLeft[targetIndex] }%;
            height: ${ settings.productImageHeight[targetIndex] }px;
        }
        ${ winnerProductText } {
            position: absolute;
            top: 17%;
            color: white;
            left: 30%;
            font-size: 27px;
            font-family: ITCAvantGardeStd-Bk, sans-serif;
        }
        ${ winnerText } {
            position: absolute;
            top: 22%;
            color: white;
            left: 24%;
            font-size: 27px;
            font-family: ITCAvantGardeStd-Bk, sans-serif;
        }
        ${ winnerProductHeader } {
            position: absolute;
            top: 8%;
            color: white;
            left: 30%;
            font-size: 34px;
            font: 700 2rem / 1 ITCAvantGardeStd-Bold, sans-serif;
        }
        ${ buttonWrapperHeader } {
            top: 2%;
        }
        ${ buttonWrapperSecondHeader } {
            top: 9%;
        }
        ${ buttonWrapperText } {
            color: #fff;
            font-weight: 400;
            font-stretch: normal;
            font-size: 21px;
            line-height: 1.2;
            font-family: ITCAvantGardeStd-Bk, sans-serif;
            letter-spacing: .0625rem;
            margin: 0 2.25rem;
            text-align: center;
            padding: 0px 24px;
            position: absolute;
            top: 18%;
        }
        ${ unique } ${ popup } {
            width: 850px;
            height: 850px;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            position: fixed;
            z-index: 9999;
        }
        ${ overlay } {
            width: 100%;
            height: 100%;
            top: 0px;
            left: 0px;
            z-index: 9998;
            overflow: hidden;
            position: fixed;
            background: #040a2b;
            opacity: 0.5;
        }
        ${ unique } ${ startButton } {
            pointer-events: auto;
            font-family: ITCAvantGardeStd-Bold, sans-serif !important;
            padding: 15px 10px 10px 10px;
            background-color: #000;
            color: #dddddd;
            width: 200px;
            height: 40px;
            font-size: 24px;
            font-weight: 700;
            cursor: pointer;
            position: relative;
            bottom: 14%;
            left: 50%;
            transform: translate(-50%, 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            border: 1px solid #000;
        }
        ${ unique } ${ shuffle } {
            width: 200px;
            height: 40px;
            background-color: #000;
            left: 37%;
            bottom: 13%;
            position: absolute;
            border: solid #000000 1px;
            color: #dddddd;
            font-family: inherit;
            font-size: 18px;
            cursor: pointer;
            pointer-events: auto;
            font-family: ITCAvantGardeStd-Bold, sans-serif !important;
        }
        ${ unique } ${ closeButton } {
            opacity: 1;
            color: #fff;
            right: 10px;
            top: 0px;
            position: absolute;
            font-size: 40px;
            cursor: pointer;
            z-index: 999999; /* OXT2-1486 */
        }
        ${ unique } ${ coupon } {
            position: absolute;
            left: 35%;
            top: 91%;
            transform: translate(-50%, -50%);
            font-size: 24px;
            color: #000;
            width: 300px;
            height: 43px;
            pointer-events: none;
            display: flex;
            justify-content: center;
            align-items: end;
            font-family: ITCAvantGardeStd-Bold, sans-serif !important;
            padding-top: 5px;
            background-color: white;
        }
        ${ unique } ${ copyToClipboard } {
            position: absolute;
            left: 62%;
            top: 91%;
            transform: translate(-50%, -50%);
            font-size: 24px;
            font-wight: 700;
            background-color: #000;
            border: 1px solid #000;
            color: #fff;
            font-family: ITCAvantGardeStd-Bold, sans-serif !important;
            padding: 6px;
            height: 43px !important;
        }
        ${ unique } ${ card } {
            width: 150px;
            height: 220px;
            cursor: pointer;
            display: inline-block;
            margin: 70px 0px 0px 50px !important;
            background-image: url("${ that.settings.cardCover }");
            background-size: inherit;
        }
        ${ unique } ${ card } img {
            display: none;
        }
        ${ unique } ${ card }${ matched } img {
            display: block;
        }
        ${ unique } ${ cardOpen } {
            transform: rotateY(0);
            cursor: default;
            pointer-events: none;
            -webkit-animation-name: flipInY;
            animation-name: flipInY;
            -webkit-backface-visibility: visible !important;
            backface-visibility: visible !important;
            animation-duration: .75s;
        }
        ${ unique } ${ cardOpen } img {
            display: block;
        }
        ${ unique } ${ disabled } {
            cursor: pointer;
            pointer-events: none;
        }
        ${ unique } ${ matched } {
            cursor: default;
            -webkit-animation-name: rubberBand;
            animation-name: rubberBand;
            -webkit-backface-visibility: visible !important;
            backface-visibility: visible !important;
            animation-duration: .75s;
        }
        ${ unique } ${ unmatched } {
            cursor: default;
            pointer-events: none;
            animation-name: pulse;
            -webkit-animation-name: pulse;
            -webkit-backface-visibility: visible !important;
            backface-visibility: visible !important;
            animation-duration: .75s;
        }
        
        @media (max-width: 1200px) {
            ${ unique } ${ popup } {
                transform: translate(-50%, -50%) scale(0.5) !important;
            }
            ${ buttonWrapper } {
                margin: -30px auto 0 auto;
            }
            ${ unique } ${ card } {
                height: 200px !important;
            }
            ${ unique } ${ card } {
                margin: 50px 0px 0px 23px !important;
            }
        }
        @media (max-width: 400px) {
            ${ unique } ${ popup } {
                transform: translate(-50%, -50%) scale(0.46) !important;
            }
        }
        /* OPT-187239 END */
        @-webkit-keyframes flipInY {
            from {
                -webkit-transform: perspective(400px) rotate3d(0, 1, 0, 90deg);
                transform: perspective(400px) rotate3d(0, 1, 0, 90deg);
                -webkit-animation-timing-function: ease-in;
                animation-timing-function: ease-in;
                opacity: 0;
            }
            40% {
                -webkit-transform: perspective(400px) rotate3d(0, 1, 0, -20deg);
                transform: perspective(400px) rotate3d(0, 1, 0, -20deg);
                -webkit-animation-timing-function: ease-in;
                animation-timing-function: ease-in;
            }
            60% {
                -webkit-transform: perspective(400px) rotate3d(0, 1, 0, 10deg);
                transform: perspective(400px) rotate3d(0, 1, 0, 10deg);
                opacity: 1;
            }
            80% {
                -webkit-transform: perspective(400px) rotate3d(0, 1, 0, -5deg);
                transform: perspective(400px) rotate3d(0, 1, 0, -5deg);
            }
            to {
                -webkit-transform: perspective(400px);
                transform: perspective(400px);
            }
        }
        @keyframes flipInY {
            from {
                -webkit-transform: perspective(400px) rotate3d(0, 1, 0, 90deg);
                transform: perspective(400px) rotate3d(0, 1, 0, 90deg);
                -webkit-animation-timing-function: ease-in;
                animation-timing-function: ease-in;
                opacity: 0;
            }
            40% {
                -webkit-transform: perspective(400px) rotate3d(0, 1, 0, -20deg);
                transform: perspective(400px) rotate3d(0, 1, 0, -20deg);
                -webkit-animation-timing-function: ease-in;
                animation-timing-function: ease-in;
            }
            60% {
                -webkit-transform: perspective(400px) rotate3d(0, 1, 0, 10deg);
                transform: perspective(400px) rotate3d(0, 1, 0, 10deg);
                opacity: 1;
            }
            80% {
                -webkit-transform: perspective(400px) rotate3d(0, 1, 0, -5deg);
                transform: perspective(400px) rotate3d(0, 1, 0, -5deg);
            }
            to {
                -webkit-transform: perspective(400px);
                transform: perspective(400px);
            }
        }
        @-webkit-keyframes rubberBand {
            from {
                -webkit-transform: scale3d(1, 1, 1);
                transform: scale3d(1, 1, 1);
            }
            30% {
                -webkit-transform: scale3d(1.25, 0.75, 1);
                transform: scale3d(1.25, 0.75, 1);
            }
            40% {
                -webkit-transform: scale3d(0.75, 1.25, 1);
                transform: scale3d(0.75, 1.25, 1);
            }
            50% {
                -webkit-transform: scale3d(1.15, 0.85, 1);
                transform: scale3d(1.15, 0.85, 1);
            }
            65% {
                -webkit-transform: scale3d(.95, 1.05, 1);
                transform: scale3d(.95, 1.05, 1);
            }
            75% {
                -webkit-transform: scale3d(1.05, .95, 1);
                transform: scale3d(1.05, .95, 1);
            }
            to {
                -webkit-transform: scale3d(1, 1, 1);
                transform: scale3d(1, 1, 1);
            }
        } 
        @keyframes rubberBand {
            from {
                -webkit-transform: scale3d(1, 1, 1);
                transform: scale3d(1, 1, 1);
            }
            30% {
                -webkit-transform: scale3d(1.25, 0.75, 1);
                transform: scale3d(1.25, 0.75, 1);
            }
            40% {
                -webkit-transform: scale3d(0.75, 1.25, 1);
                transform: scale3d(0.75, 1.25, 1);
            }
            50% {
                -webkit-transform: scale3d(1.15, 0.85, 1);
                transform: scale3d(1.15, 0.85, 1);
            }
            65% {
                -webkit-transform: scale3d(.95, 1.05, 1);
                transform: scale3d(.95, 1.05, 1);
            }
            75% {
                -webkit-transform: scale3d(1.05, .95, 1);
                transform: scale3d(1.05, .95, 1);
            }
            to {
                -webkit-transform: scale3d(1, 1, 1);
                transform: scale3d(1, 1, 1);
            }
        }
        @-webkit-keyframes pulse {
            from {
                -webkit-transform: scale3d(1, 1, 1);
                transform: scale3d(1, 1, 1);
            }
            50% {
                -webkit-transform: scale3d(1.2, 1.2, 1.2);
                transform: scale3d(1.2, 1.2, 1.2);
            }
            to {
                -webkit-transform: scale3d(1, 1, 1);
                transform: scale3d(1, 1, 1);
            }
        }
        @keyframes pulse {
            from {
                -webkit-transform: scale3d(1, 1, 1);
                transform: scale3d(1, 1, 1);
            }
            50% {
                -webkit-transform: scale3d(1.2, 1.2, 1.2);
                transform: scale3d(1.2, 1.2, 1.2);
            }
            to {
                -webkit-transform: scale3d(1, 1, 1);
                transform: scale3d(1, 1, 1);
            }
        }`;
        /* OPT-164769 END */

        Insider.dom('head').append(`<style type="text/css" class="${ that.className.style }">${
            styleTag }</style>`);
    };

    /* OPT-187239 START */
    /* that.createPlayButton = () => {
        const { buttonWrapper, button, click, buttonWrapperHeader, buttonWrapperSecondHeader,
            buttonWrapperText } = that.className;

        const buttonHtml = `
            <div class="${ buttonWrapper } ${ click }">
                <div class="${ buttonWrapperHeader }">${ settings.buttonWrapperHeader }</div>
                <div class="${ buttonWrapperSecondHeader }">${ settings.buttonWrapperSecondHeader }</div>
                <div class="${ buttonWrapperText }">${ settings.buttonWrapperText }</div>
                <button class="${ button }">${ settings.playButtonText }</button>
            </div>
        `;

        Insider.dom(that.selectors.partnerRow).after(buttonHtml);
    }; */
    /* OPT-187239 END */

    that.createOverlay = function () {
        const overlayElement = Insider.dom('<div>').addClass(that.className.overlay);

        Insider.dom('body').append(overlayElement);
    };

    that.buildWrapper = function () {
        const wrapperElement = Insider.dom('<div>').addClass(`${ that.className.game } ${ that.className.unique }`);

        Insider.dom('body').append(wrapperElement);
    };

    that.buildOpener = function () {
        const { button, click, startButton: stratButtonClass, buttonWrapperHeader, buttonWrapperSecondHeader, buttonWrapperText } = that.className;

        const openerElement = Insider.dom('<div>').addClass(that.className.popup).addClass(that.className.opener);
        const closeButton = that.createCloseButton();
        const startButton =
        `<button class="${ button } ${ click } ${ stratButtonClass }">${ settings.playButtonText }</button>`; /* OPT-187239 */
        const headerHtml = `<div class="${ buttonWrapperHeader }">${ settings.buttonWrapperHeader }</div>
        <div class="${ buttonWrapperSecondHeader }">${ settings.buttonWrapperSecondHeader }</div>
        <div class="${ buttonWrapperText }">${ settings.buttonWrapperText }</div>`;

        const openerImage = that.buildImageOnLoaded(that.settings.openerGIF, function () {
            Insider.dom(`.${ stratButtonClass }`).css('pointerEvents', 'auto');
        }, that.settings.openerTimeout);

        openerElement.append(headerHtml);
        openerElement.append(openerImage);
        openerElement.append(closeButton);
        openerElement.append(startButton);

        Insider.dom(`.${ that.className.unique }`).append(openerElement);

        Insider.storage.set({
            name: gameSeenStorageName,
            value: true,
            expires: 14
        });
    };

    that.createCloseButton = function () {
        return Insider.dom('<div>').text('×').addClass(that.className.closeButton);
    };

    that.buildImageOnLoaded = function (imageSource, callback, timeout) {
        const image = document.createElement('img');

        image.style.width = '100%';
        image.style.height = '100%';

        image.onload = function () {
            setTimeout(function () {
                callback();
            }, timeout);
        };

        image.src = imageSource;

        return image;
    };

    that.setEvents = function () {
        Insider.eventManager.once(`click.close:game:${ variationId }`, `.${ that.className.closeButton }`,
            function () {
                Insider.storage.set({
                    name: `ins-memory-game-closed-${ variationId }`,
                    value: true,
                    expires: 1
                });

                Insider.utils.opt.sendCustomGoal(builderId, closeGoalId, true); /* OPT-164769 */

                that.reset();
            });

        Insider.eventManager.once(`click.start:game:${ variationId }`, `.${ that.className.startButton }`,
            function () {
                Insider.storage.set({
                    name: `ins-memory-game-played-${ variationId }`,
                    value: true,
                    expires: 1
                });

                that.startGame();
            });

        Insider.eventManager.once(`click.redirect:game:${ variationId }`, `.${ that.className.winnerImage }`,
            () => {
                window.location.href = that.settings.redirectUrl;
            });

        /* OPT-187239 START */
        Insider.eventManager.once(`orientationchange.resize:${ variationId }`, window, () => {
            if (window.innerWidth > window.innerHeight) {
                Insider.dom(that.selectors.card).closest(that.selectors.popup).css('padding-left', '16%');
            } else {
                Insider.dom(that.selectors.card).closest(that.selectors.popup).css('padding-left', '7%');
            }
        });
        /* OPT-187239 END */

        Insider.eventManager.once(`click.card:flip:${ variationId }`, `.${ that.className.card }`,
            function () {
                Insider.dom(this).addClass(that.className.cardOpen);

                if (that.getUnmatchedCards().not(`.${ that.className.unmatched }`).length === 2) {
                    Insider.dom(`.${ that.className.card }`).addClass(that.className.disabled);

                    if (that.isOpenedCardsMatched()) {
                        that.matchCount++;

                        that.getUnmatchedCards().addClass(that.className.matched);
                    } else {
                        that.unmatchCount++;

                        that.getUnmatchedCards().addClass(that.className.unmatched);

                        setTimeout(function () {
                            that.getUnmatchedCards()
                                .removeClass(that.className.cardOpen)
                                .removeClass(that.className.unmatched);
                        }, 750);
                    }

                    setTimeout(function () {
                        Insider.dom(`.${ that.className.card }`).not(`.${ that.className.matched }`)
                            .removeClass(that.className.disabled);

                        if (that.matchCount === 4) {
                            that.gameWon(settings.couponCodeText[targetIndex]); /* OPT-187239 */
                        }
                    }, 1200);
                }
            });

        Insider.eventManager.once(`click.card:shuffle:${ variationId }`, `.${ that.className.shuffle }`,
            function () {
                Insider.dom(this).css('pointerEvents', 'none');

                const shuffleCallback = function () {
                    Insider.dom(`.${ that.className.card }`).addClass(that.className.cardOpen);

                    setTimeout(function () {
                        Insider.dom(`.${ that.className.card }`).toggleClass(that.className.cardOpen);
                        Insider.dom(`.${ that.className.card }`).toggleClass(that.className.disabled);
                    }, 3500);
                };

                Insider.dom(this).fadeOut(500, function () {
                    if (that.browserName === 'IE') {
                        shuffleCallback();
                    } else {
                        that.shuffleCards(function () {
                            shuffleCallback();
                        });
                    }
                });
            });

        Insider.eventManager.once(`click.copy:coupon:${ variationId }`, `.${ that.className.copyToClipboard }`,
            function () {
                const textElement = document.createElement('textarea');

                textElement.value = Insider.__external.couponCode;

                document.body.appendChild(textElement);

                textElement.select();

                document.execCommand('copy');

                Insider.dom(that.selectors.copyToClipboard).text('Copied');

            });

        /* OPT-164769 START */
        const { button, popup, table, opener } = that.selectors;

        Insider.eventManager.once(`click.play:now:button:${ variationId }`, button, () => {
            that.createOverlay();
            that.buildWrapper();
            that.buildOpener();
        });

        if (Insider.browser.isMobile()) {
            Insider.eventManager.once(`resize.adjust:pop:up:scale:${ variationId }`, window,
                Insider.fns.throttle(() => {
                    that.adjustPopUpScale();
                }, 500));

            Insider.fns.onElementLoaded(`${ opener }, ${ table }, ${ popup }:not(${ table }):not(${ opener })`, () => {
                that.adjustPopUpScale();
            }).listen();
        }
        /* OPT-164769 END */
    };

    /* OPT-164769 START */
    that.adjustPopUpScale = () => {
        const { innerWidth, innerHeight } = window;

        const $popUp = Insider.dom(that.selectors.popup);
        const elementWidth = $popUp.width();
        const viewportWidth = innerWidth > innerHeight ? innerHeight : innerWidth;
        const scale = Math.min(1, viewportWidth / elementWidth);

        //$popUp.css('transform', `translate(-50%, -50%) scale(${ scale - 0.06 })`, 'important');
    };
    /* OPT-164769 END */

    that.startGame = function () {
        that.buildGameTable(function () {
            that.buildCards();
            that.buildShuffleButton();
        });
    };

    that.buildGameTable = function (callback) {
        const tableElement = Insider.dom('<div>').addClass(that.className.popup).addClass(that.className.table).css({
            'background': `url(${ that.settings.gameBackground })`,
            'background-size': '110% 102%',
            'padding-left': `${ Insider.browser.isDesktop() ? '0' : '16%' }`,
            'padding-top': `${ Insider.browser.isDesktop() ? '0' : '22px' }`,
        });

        const closeButton = that.createCloseButton();

        tableElement.append(closeButton);

        Insider.fns.onElementLoaded(`.${ that.className.table }`, function () {
            Insider.dom(`.${ that.className.closeButton }`).css({
                color: 'white',
            });
        }).listen();

        Insider.dom(`.${ that.className.opener }`).fadeOut(300, function () {
            Insider.dom(`.${ that.className.opener }`).remove();

            Insider.dom(`.${ that.className.unique }`).append(tableElement).fadeIn(300, callback());
        });
    };

    that.buildCards = function () {
        Object.keys(that.settings.cardImage).forEach(function (cardName, cardIndex) {
            const cardElement = Insider.dom('<div>').addClass(`${ that.className.card } ${ that.className.disabled }`)
                .attr('card-index', (cardIndex + 1));
            const cardImage = Insider.dom('<img>')
                .addClass(`ins-${ cardName }-card`)
                .attr('src', that.settings.cardImage[cardName])
                .css({
                    width: '150px',
                    height: Insider.browser.isMobile() ? '200px' : '220px' /* OPT-187239 */
                });

            cardElement.append(cardImage);

            if (that.browserName === 'IE') {
                that.insertCardsForIE11(cardElement);
            } else {
                Insider.dom(`.${ that.className.table }`).append(cardElement).append(cardElement.clone(true));
            }
        });
    };

    that.insertCardsForIE11 = function (element) {
        const randomNumber = Math.random();

        if (randomNumber > 0.3) {
            Insider.dom(`.${ that.className.table }`).append(element).prepend(element.clone(true));
        } else if (randomNumber > 0.6) {
            Insider.dom(`.${ that.className.table }`).append(element).append(element.clone(true));
        } else {
            Insider.dom(`.${ that.className.table }`).children().first().after(element)
                .siblings().last().before(element.clone(true));
        }
    };

    that.buildShuffleButton = function () {
        const shuffleElement = Insider.dom('<button>').text(that.settings.shuffleButtonText)
            .addClass(that.className.shuffle);

        Insider.dom(`.${ that.className.table }`).append(shuffleElement);

        /* Insider.dom('.ins-memory-game-popup.ins-memory-game-table').css({
            left: 'calc(50% - 480px)'
        }); OPT-164769 */
    };

    that.shuffleCards = function (callback) {
        const tableElement = Insider.dom(`.${ that.className.table }`);
        const tableChilds = tableElement.children();

        tableChilds.nodes.sort(function () {
            return 0.5 - Math.random();
        });

        tableElement.html('');

        tableChilds.appendTo(tableElement);

        callback();
    };

    that.getUnmatchedCards = function () {
        return Insider.dom(`.${ that.className.cardOpen }`).not(`.${ that.className.matched }`);
    };

    that.isOpenedCardsMatched = function () {
        const openedCards = that.getUnmatchedCards();

        return openedCards.first().attr('card-index') === openedCards.last().attr('card-index');
    };

    that.gameWon = function (couponCode) {
        const { coupon, copyToClipboard, winnerProductImage: productImageClass, winnerProductText: productTextClass,
            winnerProductHeader: productHeaderClass, winnerText: textClass, winnerImage: winnerImageClass } = that.className; /* OPT-164769 */

        Insider.__external.couponCode = couponCode;

        const winnerElement = Insider.dom('<div>').addClass(that.className.popup).css({
            opacity: 0
        });
        const closeButton = that.createCloseButton();

        /* OPT-164769 START */
        const couponCodeElement = Insider.dom('<div>').text(couponCode)
            .addClass(coupon);
        const couponCopyElement = Insider.dom('<button>').text(settings.copyButtonText)
            .addClass(copyToClipboard);
        /* OPT-164769 END */
        const winnerImage = that.buildImageOnLoaded(that.settings.winnerGIF, function () {
            Insider.dom(`.${ that.className.table }`).fadeOut(300, function () {
                Insider.dom(this).remove();

                Insider.dom(`.${ that.className.popup }`).fadeIn(300, function () {
                    setTimeout(function () {
                        Insider.dom(`.${ that.className.coupon }`).show();
                        Insider.dom(`.${ that.className.copyToClipboard }`).show();
                    }, that.settings.winnerTimeout - 600);
                });
            });
        }, 1000);

        winnerElement.append(closeButton);
        winnerElement.append(couponCodeElement);
        winnerElement.append(couponCopyElement);
        winnerElement.append(winnerImage);

        /* OPT-187239 START */
        const winnerHtml = `
        <img class="${ productImageClass } ${ winnerImageClass}" src="${ that.settings.winnerProductImages[targetIndex] }"/>
        <div class="${ productHeaderClass }">${ that.settings.winnerHeader }</div>
        <div class="${ productTextClass }">${ that.settings.winnerProductText[targetIndex] }</div>
        <div class="${ textClass }">${ that.settings.winnerText }</div>`;

        winnerElement.append(winnerHtml);
        /* OPT-187239 END */
        Insider.dom(`.${ that.className.unique }`).append(winnerElement);

        Insider.utils.opt.sendCustomGoal(builderId, that.settings.winnerGoalId, true);
    };

    if (!Insider.storage.localStorage.get(gameSeenStorageName)) { /* OPT-164769 */
        setTimeout(function () {
            that.initialize();
        }, 100);
    }
};

true;
/* OPT-87825 END */