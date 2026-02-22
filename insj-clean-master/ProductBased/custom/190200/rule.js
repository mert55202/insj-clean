/* OPT-188983 START */
((self) => {
    'use strict';

    const builderId = Insider.browser.isDesktop() ? 100 : 101;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        goal: `sp-custom-${ variationId }-1`,
        title: `ins-custom-title-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        closeButton: `ins-custom-close-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        couponCode: `ins-custom-coupon-code-${ variationId }`,
        couponText: `ins-custom-coupon-text-${ variationId }`,
        couponButton: `ins-custom-coupon-button-${ variationId }`,
        discountIcon: `ins-custom-discount-icon-${ variationId }`,
        discountText: `ins-custom-discount-text-${ variationId }`,
        discountPrice: `ins-custom-discount-price-${ variationId }`,
        couponSection: `ins-custom-coupon-section-${ variationId }`,
        copyIconImage: `ins-custom-copy-icon-image-${ variationId }`,
        discountSection: `ins-custom-discount-section-${ variationId }`,
        discountContainer: `ins-custom-discount-container-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        appendLocation: 'body'
    });

    const config = {
        title: 'Aujourd’hui seulement !',
        text: 'Ce produit vous fait de l\'œil ? Profitez de 30€ de remise immédiate dès 600€ d’achat !',
        couponCode: 'MACBOOK30',
        closeButton: 'X',
        discountPrice: '-30€*',
        discountText: 'DE REMISE',
        copyIcon: 'https://web-image.useinsider.com/pixmania/defaultImageLibrary/image-1745233411.png',
        copiedIcon: 'https://web-image.useinsider.com/pixmania/defaultImageLibrary/image%20%281%29-1745235550.png',
        closeGoalId: 12,
        copyGoalId: 13,
    };

    self.init = () => {
        if ((variationId && Insider.campaign.get(variationId).hus ?
            Insider.storage.get('ucd-segment-data')[builderId] : variationId)) {
            if (!Insider.campaign.isControlGroup(variationId) &&
            !Insider.storage.localStorage.get(`sp-goal-${ variationId }-${ config.closeGoalId }`)) {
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

        Insider.dom(`${ style }, ${ wrapper }`).remove();

    };

    self.buildCSS = () => {
        const { wrapper, closeButton, title, discountContainer, discountIcon, discountPrice, discountText,
            couponText, couponButton, couponSection, couponCode, copyIconImage, couponCodeClass } = selectors;

        const customStyle =
        `${ closeButton } {
            width: 12px;
            height: 12.546375274658203px;
            color: #505050;
            width: 12;
            height: 12.546375274658203;
            top: 3.73px;
            left: 406px;
            position: relative;
            cursor: pointer;
        }
        ${ wrapper } {
            width: 447px;
            height: 145px;
            top: 731.67px;
            left: 66.82px;
            border-radius: 8px;
            border-width: 1px;
            gap: 12px;
            padding: 15px;
            box-shadow: 0px 0px 28px 0px #0000001A;
            border: 1px solid #F5F5F5;
            position: fixed;
            z-index: 9999;
            background: white;
            
        }
        ${ discountIcon } {
            width: 72px;
            height: 72px;
            background-color: #FBE6F2;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            border-radius: 5.5px;
        }
        ${ title } {
            font-family: Montserrat;
            font-weight: 600;
            font-size: 16px;
            line-height: 125%;
            letter-spacing: 0%;
        }
        ${ discountPrice } {
            font-family: Montserrat;
            font-weight: 700;
            font-size: 22px;
            line-height: 100%;
            letter-spacing: -1.5%;
            text-transform: uppercase;
            color: #DB0680;
            text-align: center;
        }
        ${ couponText } {
            font-family: Montserrat;
            font-weight: 400;
            font-size: 13px;
            line-height: 125%;
            letter-spacing: 0%;
            margin-bottom: 10px;
        }
        ${ couponButton } {
            border: 1px solid #DB0680;
            background: #FFFFFF;
            width: 118px;
            height: 28px;
            border-radius: 4px;
            border-width: 1px;
            padding: 6px;
            gap: 4px;
            cursor: pointer;
        }
        ${ couponCodeClass } {
            color: #DB0680;
            font-family: Montserrat;
            font-weight: 600;
            font-size: 13px;
            line-height: 125%;
            letter-spacing: 0%;
            margin-top: 10px;
        }
        ${ discountText } {
            font-family: Montserrat;
            font-weight: 500;
            font-size: 10px;
            line-height: 100%;
            letter-spacing: -1.5%;
            text-transform: uppercase;
            color: #DB0680;
            text-align: center;
        }
        ${ couponSection } {
            margin-left: 15px;
        }
        ${ couponCode } {
            font-family: Montserrat;
            font-weight: 600;
            font-size: 13px;
            line-height: 125%;
            letter-spacing: 0%;
            color: #DB0680;
        }
        ${ copyIconImage } {
            width: 10.9px;
            height: 10.9px;
            top: 1.08px;
            left: 1.08px;
            border-width: 1.08px;
        }
        ${ discountContainer } {
            display: flex;
            margin-top: 10px;
        }
        @media screen and (max-width: 1200px) {
            ${ wrapper } {
                width: 370px;
                height: 160px;
                top: 634.03px;
                left: 9.5px;
                border-radius: 8px;
                border-width: 0.6px;
                padding: 15px;
                gap: 12px;

            }
            ${ closeButton } {
                left: 99%;
            }
            ${ couponText } {
                font-size: 12px;
                margin-bottom: 10px;
            }
            ${ discountIcon } {
                width: 80px;
                height: 80px;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, container, closeButton, goal, discountContainer, discountSection, discountIcon, discountText,
            discountPrice, couponSection, copyIconImage, couponText, couponButton, title, couponCode: couponCodeClass,
            copyIcon } = classes;
        const { title: titleConfig, text, couponCode, closeButton: closeButtonConfig, copyIcon: copyIconConfig,
            discountPrice: discountPriceConfig, discountText: discountTextConfig } = config;

        const outerHtml =
        `<div class="${ wrapper } ${ goal }" >
            <div class="${ closeButton }">${ closeButtonConfig }</div>
            <div class="${ container }">
                <div class="${ title }">
                    ${ titleConfig }
                </div>
                <div class="${ discountContainer }">
                    <div class="${ discountSection }">
                        <div class="${ discountIcon }">
                            <div class="${ discountPrice }">${ discountPriceConfig }</div>
                            <div class="${ discountText }">${ discountTextConfig }</div>
                        </div>
                    </div>
                    <div class="${ couponSection }">
                        <div class="${ couponText }">${ text }</div>
                        <button class="${ couponButton }">
                            <span class="${ couponCodeClass }">${ couponCode }</span>
                            <span class="${ copyIcon }">
                                <img  class="${ copyIconImage }" src="${ copyIconConfig }" />
                            </span>
                          </button>
                    </div>
            </div>
        </div>`;

        Insider.dom(selectors.appendLocation).append(outerHtml);
    };

    self.setEvents = () => {
        const { closeButton, copyIconImage, couponButton, couponCode } = selectors;
        const { copyGoalId, copiedIcon, closeGoalId } = config;

        Insider.eventManager.once(`click.close:element:${ variationId }`, `${ closeButton }, ${ couponButton }`,
            (event) => {
                let goalId = 0;

                if (Insider.dom(event.currentTarget).hasClass(classes.closeButton)) {
                    self.reset();

                    goalId = closeGoalId;
                } else {
                    Insider.dom(copyIconImage).attr('src', copiedIcon);

                    Insider.fns.copyToClipboard(couponCode);

                    goalId = copyGoalId;
                }

                Insider.utils.opt.sendCustomGoal(builderId, goalId, false);
            });
    };

    self.init();
})({});
/* OPT-188983 END */