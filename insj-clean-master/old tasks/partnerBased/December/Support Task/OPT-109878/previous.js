/* OPT-100757 START */
(function (self) {
    'use strict';

    var builderId = 3388;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var campStorageName = 'sp-camp-' + variationId;

    var classes = {
        wrapper: 'ins-sticky-custom-product-' + variationId,
        image: 'ins-product-image-' + variationId,
        button: 'ins-custom-button-' + variationId,
        style: 'ins-custom-style-' + variationId,
        customAddToCartButton: 'ins-custom-add-to-cart-' + variationId,
        hide: 'ins-custom-hide-' + variationId,
        closeButton: 'ins-close-button-' + variationId,
        bubbleContainer: 'button--bubble__container',
        bubbleButtonEffectContainer: 'button--bubble__effect-container',
        bubbleButton: 'button--bubble',
        bodyInfo: 'body__info:eq(0)',
        addToCartButton: 'js-add-to-cart:eq(0)',
        /* OPT-109878 START */
        changeZIndex: `ins-change-z-index-${ variationId }`,
        modalBackdrop: 'modal-backdrop'
        /* OPT-109878 END */
    };

    var selectors = {};

    Object.keys(classes).forEach(function (key) {
        selectors[key] = '.' + classes[key];
    });

    var addToCartButtonOffset = Insider.dom(selectors.addToCartButton).offset() || {};

    self.init = function () {
        if (!(Insider.storage.localStorage.get(campStorageName) || {}).closed === true) {
            self.reset();
            self.buildCSS();
            self.showCampaign();
            self.manipulateElement(); /* OPT-109878 */
            self.setEvents();
        }

        return false;
    };

    self.reset = function () {
        self.removeCampaign();

        Insider.dom(selectors.style + ', ' + selectors.wrapper).remove();
    };

    self.removeCampaign = function () {
        Insider.dom(selectors.bodyInfo).removeClass(classes.wrapper);
        Insider.dom(selectors.customAddToCartButton + ' ,' + selectors.image + ' ,' + selectors.closeButton)
            .addClass(classes.hide);
    };

    self.buildCSS = function () {
        var styleHTML =
        selectors.hide + ' {' +
            'display: none !important;' +
        '}' +
        selectors.wrapper + ' {' +
            'position: fixed;' +
            'z-index: 100;' +
            'bottom: 0;' +
            'background: white;' +
            'left: 0;' +
            'width: 100vw;' +
            'margin: 0;' +
            'box-shadow: 0px -2px 12px 0px rgb(37 51 66 / 50%)' +
        '}' +
        selectors.image + ' {' +
            'height: 150px;' +
            'width: 100px;' +
            'margin: 20px;' +
            'border: 2px solid black;' +
        '}' +
        selectors.wrapper + ' .info__footer' + ' {' +
            'display: none;' +
        '}' +
        selectors.wrapper + ' .js-variant-container' + ' {' +
            'padding: 15px !important;' +
        '}' +
        selectors.wrapper + ' .info__header' + ' {' +
            'display: flex;' +
            'align-items: center;' +
            'width: 30%;' +
        '}' +
        selectors.wrapper + ' .body' + ' {' +
            'display: flex;' +
            'align-items: center;' +
        '}' +
        selectors.wrapper + ' .info' + ' {' +
            'display: flex;' +
            'align-items: center;' +
            'width: 100% !important;' +
            'justify-content: center;' +
            'margin: 0 !important;' +
        '}' +
        selectors.wrapper + ' .variants' + ' {' +
            'display: flex;' +
        '}' +
        selectors.wrapper + ' ' + selectors.addToCartButton + ' {' +
            'margin-top: 20px;' +
        '}' +
        selectors.wrapper + ' ' + selectors.bubbleButton + '{' +
            'position: relative;' +
            'z-index: 2;' +
            'color: white;' +
            'background: none;' +
            'width: 100%;' +
            'height: 44px;' +
            'display: flex;' +
            'align-content: center;' +
            'align-items: center;' +
            'padding: 12px;' +
        '}' +
        selectors.wrapper + ' ' + selectors.bubbleButton + ':hover {' +
            'background: none;' +
        '}' +
        selectors.wrapper + ' ' + selectors.bubbleButton + ':hover + ' + selectors.bubbleContainer + ' .circle {' +
            'background: #222222;' +
        '}' +
        selectors.wrapper + ' ' + selectors.bubbleButton + ':hover + ' + selectors.bubbleContainer + ' .button {' +
            'background: #222222;' +
        '}' +
        selectors.wrapper + ' ' + selectors.bubbleButton + ':active + ' + selectors.bubbleContainer + ' {' +
            'transform: scale(0.95);' +
        '}' +
        selectors.wrapper + ' ' + selectors.bubbleContainer + ' {' +
            'position: absolute;' +
            'top: 48px;' +
            'width: 175px;' +
            'display: inline-block;' +
            'margin-top: 35px;' +
            'background-color: transparent;' +
            'height: 44px;' +
            'font-family: Libre Franklin,sans-serif;' +
            'font-size: 15px;' +
            'font-weight: 700;' +
            'display: flex;' +
            'align-items: center;' +
            'justify-content: center;' +
        '}' +
        selectors.wrapper + ' ' + selectors.bubbleContainer + ' .effect-button {' +
            'position: absolute;' +
            'width: 50%;' +
            'height: 25%;' +
            'top: 50%;' +
            'left: 25%;' +
            'z-index: 1;' +
            'transform: translateY(-50%);' +
            'background: #222;' +
            'transition: background 0.1s ease-out;' +
        '}' +
        selectors.wrapper + ' ' + selectors.bubbleButtonEffectContainer + ' {' +
            'position: absolute;' +
            'display: block;' +
            'width: 200%;' +
            'height: 400%;' +
            'top: -150%;' +
            'left: -50%;' +
            '-webkit-filter: url("#goo");' +
            'filter: url("#goo");' +
            'transition: all 0.1s ease-out;' +
            'pointer-events: none;' +
        '}' +
        selectors.wrapper + ' ' + selectors.bubbleButtonEffectContainer + ' .circle {' +
            'position: absolute;' +
            'width: 25px;' +
            'height: 25px;' +
            'border-radius: 15px;' +
            'background: #222;' +
            'transition: background 0.1s ease-out;' +
        '}' +
        selectors.wrapper + ' ' + selectors.bubbleButtonEffectContainer + ' .circle.top-left {' +
            'top: 40%;' +
            'left: 27%;' +
        '}' +
        selectors.wrapper + ' ' + selectors.bubbleButtonEffectContainer + ' .circle.bottom-right {' +
            'bottom: 40%;' +
            'right: 27%;' +
        '}' +
        selectors.wrapper + ' ' + selectors.closeButton + '{' +
            'position:absolute;' +
            'right:15px;' +
            'top:5px;' +
            'cursor:pointer;' +
        '}' +
        selectors.wrapper + ' .goo {' +
            'position: absolute;' +
            'visibility: hidden;' +
            'width: 1px;' +
            'height: 1px;' +
        '}' +
        selectors.wrapper + ' .alert {' +
            'width: 20%;' +
            'margin-left: 10px;' +
        '}' +
        selectors.wrapper + ' .buttons {' +
            'margin-top: 20px;' +
        '}' +
        '.buttons:has(.js-add-to-cart[style="display: none;"]) ' + selectors.customAddToCartButton + ' {' +
            'display: none !important' +
        ' }' +
        '@keyframes hue-rotate {' +
            'from {' +
                '-webkit-filter: hue-rotate(0);' +
                '-moz-filter: hue-rotate(0);' +
                '-ms-filter: hue-rotate(0);' +
                'filter: hue-rotate(0);' +
            '}' +
            'to {' +
                '-webkit-filter: hue-rotate(360deg);' +
                '-moz-filter: hue-rotate(360deg);' +
                '-ms-filter: hue-rotate(360deg);' +
                'filter: hue-rotate(360deg);' +
            '}' +
        '}' +
        /* OPT-109878 START */ 
        `${ selectors.changeZIndex } {
            z-index: 99 !important;
        }`;
        /* OPT-109878 END */

        Insider.dom('<style>').addClass(classes.style).html(styleHTML).appendTo('head');
    };

    self.showCampaign = function () {
        if (Insider.dom(window).scrollTop() >= (addToCartButtonOffset.top - 50)) {
            if (!Insider.dom(selectors.wrapper).exists() &&
                !(Insider.storage.localStorage.get(campStorageName) || {}).closed === true) {
                if (!isControlGroup) {
                    Insider.dom(selectors.bodyInfo).addClass(classes.wrapper);
                    Insider.dom(selectors.customAddToCartButton + ' ,' + selectors.image + ' ,' + selectors.closeButton)
                        .removeClass(classes.hide);

                    if (!Insider.dom(selectors.image).exists()) {
                        self.buildHTML();
                    }
                }

                Insider.campaign.custom.show(variationId);
            }
        } else {
            self.removeCampaign();
        }
    };

    /* OPT-109878 START */
    self.manipulateElement = () => {
        Insider.eventManager.once(`DOMSubtreeModified.listen:modal:backdrop:${ variationId }`, 'body',
            Insider.fns.debounce((event) => {
                if (event.target.id === 'sizeTable') {
                    Insider.dom(selectors.modalBackdrop).addClass(classes.changeZIndex);
                }
            }, 200));
    };
    /* OPT-109878 END */

    self.buildHTML = function () {
        var productImage = Insider.systemRules.getCurrentProduct().img;
        var imageHTML = '<img class="' + classes.image + '" src="' + productImage + '"></img>';
        var closeButtonHTML = '<div class="' + classes.closeButton + '">X</div>';

        Insider.dom(selectors.wrapper + ' .info__header').prepend(imageHTML);

        Insider.dom(selectors.wrapper + ' .info').append(closeButtonHTML);

        var buttonHTML =
        '<div class="' + classes.customAddToCartButton + '">' +
            '<svg xmlns="http://www.w3.org/2000/svg" version="1.1" class="goo">' +
                '<defs>' +
                    '<filter id="goo">' +
                        '<feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />' +
                        '<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />' +
                        '<feComposite in="SourceGraphic" in2="goo"/>' +
                    '</filter>' +
                '</defs>' +
            '</svg>' +
            '<span class="' + classes.bubbleContainer + '">' +
                '<a href="#campaign" class="button ' + classes.bubbleButton + '"></a>' +
                '<span class="' + classes.bubbleButtonEffectContainer + '">' +
                    '<span class="circle top-left"></span>' +
                    '<span class="circle top-left"></span>' +
                    '<span class="circle top-left"></span>' +
                    '<span class="button effect-button"></span>' +
                    '<span class="circle bottom-right"></span>' +
                    '<span class="circle bottom-right"></span>' +
                    '<span class="circle bottom-right"></span>' +
                '</span>' +
            '</span>' +
        '</div>';

        Insider.dom(selectors.addToCartButton).before(buttonHTML);

        /*
        if (typeof TimelineLite === 'function') {
            self.adjustBubbles();
        } else {
            Insider.request.script({
                src: 'https://cdnjs.cloudflare.com/ajax/libs/gsap/1.17.0/plugins/CSSPlugin.min.js',
                success: function () {
                    Insider.request.script({
                        src: 'https://cdnjs.cloudflare.com/ajax/libs/gsap/1.17.0/easing/EasePack.min.js',
                        success: function () {
                            Insider.request.script({
                                src: 'https://cdnjs.cloudflare.com/ajax/libs/gsap/1.17.0/TweenLite.min.js',
                                success: function () {
                                    Insider.request.script({
                                        src: 'https://cdnjs.cloudflare.com/ajax/libs/gsap/latest/TimelineLite.min.js',
                                        success: function () {
                                            self.adjustBubbles();
                                        }
                                    });
                                }
                            });
                        }
                    });
                }
            });
        }
        QH-109806 */
    };

    /*
    self.adjustBubbles = function () {
        if (typeof $ === 'function') {
            $('.button--bubble').each(function () {
                var $circlesTopLeft = $(this).parent().find('.circle.top-left');
                var $circlesBottomRight = $(this).parent().find('.circle.bottom-right');

                var tl = new TimelineLite();
                var tl2 = new TimelineLite();

                var btTl = new TimelineLite({
                    paused: true
                });

                tl.to($circlesTopLeft, 1.2, {
                    x: -25,
                    y: -25,
                    scaleY: 2,
                    ease: SlowMo.ease.config(0.1, 0.7, false)
                });
                tl.to($circlesTopLeft.eq(0), 0.1, {
                    scale: 0.2,
                    x: '+=6',
                    y: '-=2'
                });
                tl.to($circlesTopLeft.eq(1), 0.1, {
                    scaleX: 1,
                    scaleY: 0.8,
                    x: '-=10',
                    y: '-=7'
                }, '-=0.1');
                tl.to($circlesTopLeft.eq(2), 0.1, {
                    scale: 0.2,
                    x: '-=15',
                    y: '+=6'
                }, '-=0.1');
                tl.to($circlesTopLeft.eq(0), 1, {
                    scale: 0,
                    x: '-=5',
                    y: '-=15',
                    opacity: 0
                });
                tl.to($circlesTopLeft.eq(1), 1, {
                    scaleX: 0.4,
                    scaleY: 0.4,
                    x: '-=10',
                    y: '-=10',
                    opacity: 0
                }, '-=1');
                tl.to($circlesTopLeft.eq(2), 1, {
                    scale: 0,
                    x: '-=15',
                    y: '+=5',
                    opacity: 0
                }, '-=1');

                var tlBt1 = new TimelineLite();
                var tlBt2 = new TimelineLite();

                tlBt1.set($circlesTopLeft, {
                    x: 0,
                    y: 0,
                    rotation: -45
                });
                tlBt1.add(tl);

                tl2.set($circlesBottomRight, {
                    x: 0,
                    y: 0
                });
                tl2.to($circlesBottomRight, 1.1, {
                    x: 30,
                    y: 30,
                    ease: SlowMo.ease.config(0.1, 0.7, false)
                });
                tl2.to($circlesBottomRight.eq(0), 0.1, {
                    scale: 0.2,
                    x: '-=6',
                    y: '+=3'
                });
                tl2.to($circlesBottomRight.eq(1), 0.1, {
                    scale: 0.8,
                    x: '+=7',
                    y: '+=3'
                }, '-=0.1');
                tl2.to($circlesBottomRight.eq(2), 0.1, {
                    scale: 0.2,
                    x: '+=15',
                    y: '-=6'
                }, '-=0.2');
                tl2.to($circlesBottomRight.eq(0), 1, {
                    scale: 0,
                    x: '+=5',
                    y: '+=15',
                    opacity: 0
                });
                tl2.to($circlesBottomRight.eq(1), 1, {
                    scale: 0.4,
                    x: '+=7',
                    y: '+=7',
                    opacity: 0
                }, '-=1');
                tl2.to($circlesBottomRight.eq(2), 1, {
                    scale: 0,
                    x: '+=15',
                    y: '-=5',
                    opacity: 0
                }, '-=1');

                tlBt2.set($circlesBottomRight, {
                    x: 0,
                    y: 0,
                    rotation: 45
                });
                tlBt2.add(tl2);

                btTl.add(tlBt1);
                btTl.to($(this).parent().find('.button.effect-button'), 0.8, {
                    scaleY: 1.1
                }, 0.1);
                btTl.add(tlBt2, 0.2);
                btTl.to($(this).parent().find('.button.effect-button'), 1.8, {
                    scale: 1,
                    ease: Elastic.easeOut.config(1.2, 0.4)
                }, 1.2);

                btTl.timeScale(2.6);

                $(this).on('mouseover', function () {
                    btTl.restart();
                });
            });
        }
    };
    QH-109806 */

    self.setEvents = function () {
        Insider.eventManager.once('scroll.sticky:add:to:cart:' + variationId, window, Insider.fns.debounce(function () {
            self.showCampaign();
        }, 20));

        Insider.eventManager.once('click.custom:cart:button:' + variationId, selectors.bubbleContainer,
            function (event) {
                event.preventDefault();

                Insider.dom(selectors.addToCartButton).click();
                /* Insider.dom(selectors.addToCartButton).text('SEPETE EKLENDİ'); */

                self.sendJoinGoal();
            });

        Insider.eventManager.once('click.close:button:' + variationId, selectors.closeButton, function () {
            self.removeCampaign();

            Insider.campaign.info.storeCloseLog(variationId);
        });

        if (isControlGroup) {
            Insider.eventManager.once('click.partner:add:to:cart:button:' + variationId, '.js-add-to-cart.active',
                function () {
                    self.sendJoinGoal();
                });
        }
    };

    self.sendJoinGoal = function () {
        Insider.campaign.custom.storeJoinLog(variationId);

        Insider.campaign.custom.updateCampaignCookie({
            joined: true
        }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
    };

    return self.init();
})({});
/* OPT-100757 END */