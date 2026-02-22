/* OPT-140683 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 508 : 509;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const eventTypes = {
        click: 'click',
        mouseMove: isDesktop ? 'mousemove' : 'touchmove',
        mouseDown: isDesktop ? 'mousedown' : 'touchstart',
        mouseUp: isDesktop ? 'mouseup' : 'touchend',
    };

    const config = {
        imageUrl: 'https://image.useinsider.com/cliniquenl/defaultImageLibrary/cliniqueimg-1698657201.png',
        titleText: 'KRAS EN ONTDEK de code voor jouw gratis Take The Day OffTM Balm!',
        descriptionFirstText: '*Aanbieding geldig t.e.m. 19/11/2023.',
        descriptionSecondText: '*Gebruik de code aan de kassa.',
        descriptionThirdText: '*Één code per bestelling.',
        descriptionFourthText: '*Zolang de voorraad strekt.',
        secretCouponText: '******',
        closeButtonText: 'x',
        couponCopyText: 'Kopieer de code',
        realCouponCode: 'FREETTDO',
        copiedText: 'Copied!',
        couponScratchText: 'Scratch',
        visiblePercentage: 50,
        brushSize: 15,
    };

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        closeButton: `ins-custom-close-button-${ variationId }`,
        imageBox: `ins-custom-image-box-${ variationId }`,
        title: `ins-custom-title-${ variationId }`,
        description: `ins-custom-description-${ variationId }`,
        couponWrapper: `ins-custom-coupon-wrapper-${ variationId }`,
        couponButton: `ins-custom-coupon-button-${ variationId }`,
        couponCode: `ins-custom-coupon-code-${ variationId }`,
        couponScratch: `ins-custom-coupon-scratch-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        copyButton: `ins-copy-button-${ variationId }`,
        overlay: `ins-custom-overlay-${ variationId }`,
        scratchWrapper: `ins-custom-scratch-wrapper-${ variationId }`,
        bodyScroll: `ins-custom-body-scroll-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {});

    self.init = () => {
        if (variationId && !(Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {}).joined) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();

                Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');
            }

            return true;
        }

        return false;
    };

    self.reset = () => {
        const { style, wrapper, overlay } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ overlay }`).remove();

        Insider.dom('body').removeClass(classes.bodyScroll);
    };

    self.buildCSS = () => {
        const { wrapper, container, closeButton, imageBox, title, description, couponWrapper, couponButton, overlay,
            couponScratch, couponCode, hide, scratchWrapper, bodyScroll } = selectors;

        const customStyle =
        `${ wrapper } {
            top: 0;
            width: 100%;
            height: 100%;
            background-color: transparent;
            display: flex;
            flex-direction: column;
            overflow: scroll;
            justify-content: center;
            align-items: center;
            position: fixed;
            left: 0;
            right: 0;
            margin: 0 auto;
            z-index: 1001;
        }
        ${ container } {
            background-color: #b59aff;
            width: 300px;
            height: 370px;
            padding: 20px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
            text-align: center;
            position: relative;
            display: flex;
            align-items: center;
            flex-direction: column;
        }
        ${ closeButton } {
            position: absolute;
            font-size: 20px;
            right: 20px;
            top: 10px;
            font-weight: bold;
            color: #606060;
            cursor: pointer;
        }
        ${ imageBox } {
            width: 100px;
        }
        ${ title } {
            width: 100%;
            margin-top: 20px;
            font-size: 14px;
            color: white;
            line-height: 20px;
            font-weight: bold;
        }
        ${ description } {
            width: 100%;
            margin-top: 10px;
            text-transform: uppercase;
            font-size: 11px;
            font-weight: bold;
            color: white;
        }
        ${ couponWrapper } {
            z-index: 1;
            position: relative;
            left: 0;
            cursor: pointer;
        }
        ${ couponButton } {
            width: 300px;
            min-height: 70px;
            background-color: #411472;
            position: relative;
            font-size: 25px;
            color: white;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
        }
        ${ couponButton }:before {
            content: "";
            background-position: 12px 7px;
            width: 300px;
            z-index: 999;
            height: 10px;
            background: #b59aff;
            top: 0;
            display: block;
            position: absolute;
            background-image: radial-gradient(circle at 10px 0, #411472 10px, rgba(0, 0, 0, 0) 11px);
            background-repeat: repeat-x;
            background-size: 20px 11px;
            transform: rotate(-180deg);
        }
        ${ couponButton }:after {
            content: "";
            background-position: 12px 7px;
            width: 300px;
            z-index: 999;
            height: 10px;
            background: transparent;
            display: block;
            bottom: -10px;
            position: absolute;
            background-image: radial-gradient(circle at 10px 0, rgb(0, 0, 0, 0) 10px, #b59aff 11px);
            background-repeat: repeat-x;
            background-size: 20px 11px;
            transform: rotate(-180deg);
        }
        ${ couponScratch } {
            width: 100%;
            height: 100%;
            position: relative;
            margin-top: 20px;
        }
        ${ couponCode } {
            width: 260px;
            height: 70px;
            position: absolute;
            top: 0;
            justify-content: center;
            font-size: 20px;
            align-items: center;
            display: flex;
            background-color: white;
        }
        ${ hide } {
            display: none;
        }
        ${ overlay } {
            position: fixed;
            display: block;
            height: 100%;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: black;
            opacity: 0.7;
            z-index: 1000;
        }
        ${ scratchWrapper } {
            ${ isDesktop ? '' : 'overflow: scroll;' }
            height: 465px;
        }
        ${ bodyScroll } {
            overflow: hidden;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, goal, scratchWrapper, container, closeButton, imageBox, title, description, couponScratch,
            couponWrapper, couponCode, couponButton, overlay } = classes;
        const { closeButtonText, imageUrl, titleText, descriptionFirstText, descriptionSecondText, descriptionThirdText,
            descriptionFourthText, couponScratchText, secretCouponText } = config;

        const outerHtml =
        `<div class="${ wrapper }">
            <div class="${ scratchWrapper } ${ goal }">
                <div class="${ container }">
                    <div class="${ closeButton }">${ closeButtonText }</div>
                    <img class="${ imageBox }" src="${ imageUrl }">
                    <div class="${ title }">${ titleText }</div>
                    <div class="${ description }">${ descriptionFirstText }</div>
                    <div class="${ description }">${ descriptionSecondText }</div>
                    <div class="${ description }">${ descriptionThirdText }</div>
                    <div class="${ description }">${ descriptionFourthText }</div>
                    <div class="${ couponScratch }">
                        <canvas class="${ couponWrapper }" width="260" height="70"></canvas>
                        <div class="${ couponCode }">${ secretCouponText }</div>
                    </div>
                </div>
                <div class="${ couponButton }">${ couponScratchText }</div>
            </div>
        </div>
        <div class="${ overlay }"></div>`;

        Insider.dom('body').append(outerHtml);
    };

    self.setEvents = () => {
        const { couponWrapper, closeButton, copyButton, wrapper, couponCode, overlay } = selectors;
        const { mouseDown, mouseUp, mouseMove } = eventTypes;
        const { bodyScroll }  = classes;

        const canvas = (Insider.dom(couponWrapper) || {}).nodes[0] || '';
        const canvasPath = canvas.getContext('2d') || {};
        const $body = Insider.dom('body');
        let scratching = false;

        canvasPath.fillStyle = '#b1f9d4';
        canvasPath.fillRect(0, 0, (canvas.width || 0), (canvas.height || 0));

        Insider.eventManager.once(`${ mouseDown }.scratch:start:${ variationId }`, couponWrapper, () => {
            scratching = true;

            !isDesktop && $body.addClass(bodyScroll);
        });

        Insider.eventManager.once(`${ mouseUp }.scratch:end:${ variationId }`, couponWrapper, () => {
            scratching = false;

            !isDesktop && $body.removeClass(bodyScroll);
        });

        Insider.eventManager.once(`${ mouseMove }.scratch:move:${ variationId }`, couponWrapper,
            Insider.fns.throttle((event) => {
                scratching && self.scratchCouponArea(event, canvas, canvasPath);
            }, 25), true);

        Insider.eventManager.once(`click.close:button:${ variationId }`, closeButton, () => {
            Insider.dom(`${ wrapper }, ${ overlay }`).remove();
        });

        Insider.eventManager.once(`click.copy:button:${ variationId }`, copyButton, () => {
            Insider.fns.copyToClipboard(couponCode);

            Insider.dom(copyButton).text(config.copiedText);
        });
    };

    self.scratchCouponArea = (event, canvas, canvasPath) => {
        const { visiblePercentage, brushSize } = config;

        const rect = canvas.getBoundingClientRect();
        const xAxis = (isDesktop ? event : event.touches[0]).clientX - rect.left;
        const yAxis = (isDesktop ? event : event.touches[0]).clientY - rect.top;
        let scratchedPercentage = 0;

        canvasPath.globalCompositeOperation = 'destination-out';

        canvasPath.beginPath();
        canvasPath.arc(xAxis, yAxis, brushSize, 0, Math.PI * 2);
        canvasPath.fill();

        canvasPath.globalCompositeOperation = 'source-over';

        scratchedPercentage = self.calculateScratchedPercentage(canvasPath, canvas);

        scratchedPercentage >= visiblePercentage && self.revealCode();
    };

    self.calculateScratchedPercentage = (canvasPath, canvas) => {
        const imageData = canvasPath.getImageData(0, 0, canvas.width, canvas.height);
        const { data } = imageData;
        const totalPixels = canvas.width * canvas.height;
        let transparentPixelCount = 0;

        data.forEach((value, index) => {
            if ((index + 1) % 4 === 0 && value === 0) {
                transparentPixelCount++;
            }
        });

        const percentage = (transparentPixelCount / totalPixels) * 100;

        return percentage;
    };

    self.revealCode = () => {
        const { couponWrapper, couponCode, couponButton } = selectors;
        const { hide, copyButton } = classes;
        const { realCouponCode, couponCopyText } = config;

        Insider.dom(couponWrapper).addClass(hide);
        Insider.dom(couponCode).text(realCouponCode);
        Insider.dom(couponButton).text(couponCopyText).addClass(copyButton);
    };

    return self.init();
})({});
/* OPT-140683 END */