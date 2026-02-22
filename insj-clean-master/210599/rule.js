/* OPT-201911 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 4870 : 4872;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        campaignContainer: `ins-custom-campaign-container-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
        campaignHeader: `ins-custom-campaign-header-${ variationId }`,
        popupDescription: `ins-custom-popup-description-${ variationId }`,
        couponDesktopImage: `ins-custom-campaign-desktop-image-${ variationId }`,
        couponMobileImage: `ins-custom-campaign-mobile-image-${ variationId }`,
        campaignCouponText: `ins-custom-campaign-coupon-text-${ variationId }`,
        campaignCopyText: `ins-custom-campaign-copy-text-${ variationId }`,
        primaryImage: `ins-custom-campaign-image-${ variationId }`,
        campaignButton: `ins-custom-campaign-button-${ variationId }`,
        /* OPT-210599 START */
        campaignAltInfoText: `ins-custom-campaign-alt-text-${ variationId }`,
        campaignCloseButton: `ins-custom-campaign-close-${ variationId }`,
        notificationWrapper: `ins-custom-notification-wrapper-${ variationId }`,
        notificationIcon: `ins-custom-notification-icon-${ variationId }`,
        notificationText: `ins-custom-notification-text-${ variationId }`,
        notificationVisible: `ins-custom-notification-visible-${ variationId }`
        /* OPT-210599 END */
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    const config = {
        headerText: 'Compre uma árvore de natal e leve um tapete!',
        descriptionText: 'Adicione os produtos no carrinho e utilize o cupom',
        couponText: 'COMPROUGANHOU',
        copyButtonText: 'Clique para copiar o cupom',
        imageUrl: 'https://cdn.leroymerlin.com.br/products/capacho_antiderrapante_retangular_60x40cm_natal_merry_bordo_92429792_a653_600x600.jpg',
        altInfoText: 'Adicione a árvore de natal e o tapete no carrinho e utilize o cupom COMPROUGANHOU ao finalizar a compra. Oferta válida até 25/12/2025 ou enquanto durarem os estoques. Válido apenas para itens selecionados',
        buttonText: 'Adicionar no carrinho',
        productIds: ['92247295', '92247302', '92247281', '92247274', '92247316', '92294090', '92292823', '92292830', '92294104', '92294286', '92294293', '92399685', '92122835', '92122842'],
        closeGoalId: 287,
        waitTime: 5000,
        /* OPT-210599 START */
        notificationMessage: 'Cupom copiado',
        notificationDuration: 3000,
        merryBordoProductId: '92429792',
        closeButtonText: '&times;',
        /* OPT-210599 END */
    };

    const isCurrentProductExists = !Insider.fns.isUndefined(
        config.productIds.find((skuId) => Insider.fns.hasParameter(skuId)));

    self.init = () => {
        if (variationId && Insider.campaign.get(variationId).hus ? Insider.storage.get('ucd-segment-data')[builderId] :
            variationId && isCurrentProductExists) {
            setTimeout(() => {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.reset();
                    self.buildCSS();
                    self.buildHTML();
                    self.setEvents();
                }

                Insider.campaign.custom.show(variationId);
            }, config.waitTime);
        }
    };

    self.reset = () => {
        const { style, wrapper, notificationWrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ notificationWrapper }`).remove();
    };

    self.buildCSS = () => {
        /* OPT-210599 START */
        const { wrapper, container, campaignContainer, campaignHeader, popupDescription, campaignCouponText,
            campaignCopyText, primaryImage, campaignButton, campaignAltInfoText, campaignCloseButton,
            couponMobileImage, couponDesktopImage, notificationWrapper, notificationIcon,
            notificationText, notificationVisible } = selectors;
        /* OPT-210599 END */

        const customStyle =
        `${ wrapper } {
            cursor: pointer;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: #00000080;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        }
        ${ container } {
            cursor: default;
            position: relative;
            max-width: 90%;
            max-height: 90%;
            background-color: #FFFFFF;
            box-shadow: 0 4px 20px #0000004d;
            overflow: auto;
        }
        ${ campaignContainer } {
            display: flex;
            background-color: #F1F1F1;
            padding: 18px 18px 0 18px;
            width: 496px;
            height: 400px;
            max-width: 90vw;
            max-height: 90vh;
            box-shadow: inset 0 0 0 2px #78BE20;
            justify-content: flex-start;
            flex-direction: column;
            align-items: center;
            overflow-y: auto;
        }
        ${ campaignCloseButton } {
            position: absolute;
            top: 10px;
            right: 10px;
            width: 24px;
            height: 24px;
            border: none;
            background-color: transparent;
            color: #4F4F4F;
            font-size: 20px;
            font-weight: 700;
            line-height: 24px;
            text-align: center;
            cursor: pointer;
        }
        ${ campaignCloseButton }:hover {
            color: #000000;
        }
        ${ campaignHeader } {
            font-weight: 700;
            font-size: 17.2px;
            line-height: 100%;
        }
        ${ popupDescription } {
            font-weight: 400;
            font-size: 14.74px;
            line-height: 100%;
        }
        ${ couponMobileImage } {
            align-self: center;
            margin-top: 20px;
            display: none;
        }
        ${ couponDesktopImage } {
            align-self: center;
            margin-top: 20px;
            display: block;
        }
        ${ campaignCouponText } {
            font-weight: 700;
            font-style: bold;
            font-size: 17.2px;
            fill: #FFFFFF;
            text-anchor: middle;
        }
        ${ campaignCopyText } {
            display: block;
            cursor: pointer;
            font-weight: 400;
            font-size: 12.28px;
            line-height: 100%;
            text-decoration: underline;
            text-decoration-style: solid;
            text-decoration-thickness: 0%;
            text-decoration-skip-ink: auto;
            margin-top: 3px;
        }
        ${ primaryImage } {
            width: 371px;
            height: 170px;
            max-width: 100%;
            object-fit: cover;
            margin: 10px 0px 0px 10px;
        }
        ${ campaignButton } {
            width: 203.92px;
            height: 34.39px;
            border-radius: 7.37px;
            background-color: #78BE20;
            color: #FFFFFF;
            font-size: 14px;
            font-weight: 700;
            font-style: bold;
            text-align: center;
            line-height: 34.39px;
            margin-top: 20px;
        }
        ${ campaignAltInfoText } {
            margin-top: 13px;
            font-weight: 400;
            font-size: 9.2px;
            line-height: 100%;
            text-align: center;
        }
        /* OPT-210599 START */
        ${ notificationWrapper } {
            position: fixed;
            top: 20px;
            right: 20px;
            display: flex;
            align-items: center;
            padding: 10px 16px;
            background-color: #FFFFFF;
            box-shadow: 0 4px 12px #0000001a;
            border-radius: 8px;
            opacity: 0;
            transform: translateY(-10px);
            pointer-events: none;
            transition: opacity 0.3s ease, transform 0.3s ease;
            z-index: 9998;
        }
        ${ notificationWrapper }${ notificationVisible } {
            opacity: 1;
            transform: translateY(0);
        }
        ${ notificationIcon } {
            width: 20px;
            height: 20px;
        }
        ${ notificationText } {
            font-size: 13px;
            font-weight: 600;
            color: #4F4F4F;
            margin-left: 10px;
        }
        /* OPT-210599 END */
        @media (max-width: 480px) {
            ${ campaignContainer } {
                width: 95vw;
                height: auto;
                max-height: 85vh;
                padding: 15px;
                overflow-y: auto;
            }
            ${ campaignHeader } {
                font-size: 13px;
                font-weight: 700;
                line-height: 110%;
                text-align: center;
                margin-bottom: 10px;
            }
            ${ popupDescription } {
                font-size: 11px;
                font-weight: 400;
                line-height: 120%;
                text-align: center;
                margin-bottom: 12px;
            }
            ${ primaryImage } {
                width: 100%;
                height: auto;
                max-height: 120px;
                object-fit: cover;
                margin: 8px 0;
            }
            ${ campaignButton } {
                width: 80%;
                min-width: 140px;
                height: 32px;
                border-radius: 6px;
                font-size: 11px;
                font-weight: 700;
                line-height: 32px;
                margin-top: 12px;
            }
            ${ campaignAltInfoText } {
                font-size: 7px;
                font-weight: 400;
                line-height: 130%;
                text-align: center;
                margin-top: 10px;
                padding: 0 5px;
            }
            ${ campaignCloseButton } {
                top: 8px;
                right: 8px;
            }
            ${ campaignCopyText } {
                font-size: 9px;
                margin-bottom: 8px;
            }
            /* OPT-210599 START */
            ${ notificationWrapper } {
                top: 16px;
                right: 16px;
                padding: 8px 12px;
            }
            ${ notificationText } {
                font-size: 11px;
                margin-left: 8px;
            }
            /* OPT-210599 END */
        }
        @media (max-width: 768px) {
            ${ campaignContainer } {
                width: 90vw;
                height: auto;
                max-height: 80vh;
                padding: 16px;
                overflow-y: auto;
            }
            ${ campaignHeader } {
                font-size: 14px;
                font-weight: 700;
                line-height: 110%;
                text-align: center;
                margin-bottom: 8px;
            }
            ${ popupDescription } {
                font-size: 12px;
                font-weight: 400;
                line-height: 120%;
                text-align: center;
                margin-bottom: 15px;
            }
            ${ couponDesktopImage } { 
                display: none !important;
            }
            ${ couponMobileImage } {
                display: block !important;
                margin-top: 0;
                max-width: 100%;
                height: auto;
                overflow: visible;
            }
            ${ campaignCouponText } {
                font-size: 14px;
                font-weight: 700;
                fill: #FFFFFF;
            }
            ${ campaignCopyText } {
                font-size: 10px;
                font-weight: 400;
                line-height: 120%;
                text-decoration: underline;
                text-align: center;
                margin-top: 3px;
                margin-bottom: 15px;
            }
            ${ primaryImage } {
                width: 100%;
                height: auto;
                max-height: 140px;
                object-fit: cover;
                margin: 8px 0;
            }
            ${ campaignButton } {
                width: 70%;
                min-width: 150px;
                height: 30px;
                border-radius: 6px;
                font-size: 12px;
                font-weight: 700;
                line-height: 30px;
                margin-top: 15px;
            }
            ${ campaignAltInfoText } {
                font-size: 8px;
                font-weight: 400;
                line-height: 130%;
                text-align: center;
                margin-top: 15px;
                padding: 0 8px;
            }
            ${ campaignCloseButton } {
                top: 10px;
            }
            /* OPT-210599 START */
            ${ notificationWrapper } {
                top: 18px;
                right: 18px;
            }
            /* OPT-210599 END */
        }
        @media (max-width: 960px) and (orientation: landscape) {
            ${ campaignContainer } {
                max-width: 330px;
                max-height: 320px;
                padding: 12px;
                overflow-y: auto;
            }
            ${ campaignHeader } {
                font-size: 13px;
                margin-bottom: 6px;
            }
            ${ popupDescription } {
                font-size: 11px;
                margin-bottom: 10px;
            }
            ${ couponDesktopImage } {
                display: none !important;
            }
            ${ couponMobileImage } {
                display: block !important;
                margin-top: 8px;
                margin-bottom: 8px;
                overflow: visible !important;
            }
            ${ campaignCouponText } {
                font-size: 12px;
                font-weight: 700;
                fill: #FFFFFF;
            }
            ${ primaryImage } {
                width: 260px;
                height: 25vh;
                margin: 5px 0;
            }
            ${ campaignButton } {
                width: 150px;
                height: 26px;
                font-size: 11px;
                line-height: 26px;
                margin-top: 10px;
            }
            ${ campaignAltInfoText } {
                font-size: 7px;
                line-height: 110%;
                margin-top: 10px;
            }
            ${ campaignCopyText } {
                font-size: 9px;
                margin-bottom: 10px;
            }
            ${ campaignCloseButton } {
                top: 8px;
                right: 8px;
            }
            /* OPT-210599 START */
            ${ notificationWrapper } {
                top: 16px;
                right: 16px;
            }
            /* OPT-210599 END */
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, container, campaignContainer, campaignHeader, popupDescription, campaignCouponText,
            campaignCopyText, primaryImage, campaignButton, campaignAltInfoText, campaignCloseButton, goal,
            couponDesktopImage, couponMobileImage, notificationWrapper, notificationIcon, notificationText } = classes;

        const { headerText, descriptionText, couponText, copyButtonText, imageUrl, altInfoText, buttonText,
            notificationMessage, closeButtonText } = config;

        const outerHtml =
        `<div class="${ wrapper }">
            <div class="${ container } ${ goal }">
                <div class="${ campaignContainer }">
                    <button class="${ campaignCloseButton }" type="button" >${ closeButtonText }</button><!-- OPT-210599 -->
                    <div class="${ campaignHeader }">${ headerText }</div>
                    <div class="${ popupDescription }">${ descriptionText }</div>
                    <svg class="${ couponDesktopImage }" width="162" height="41" xmlns="http://www.w3.org/2000/svg">
                        <rect width="162" height="41" x="0" y="0" rx="5" ry="5" fill="#78BE20"/>
                        <circle cx="0" cy="20.5" r="10" fill="#F1F1F1"/>
                        <circle cx="162" cy="20.5" r="10" fill="#F1F1F1"/>
                        <text class="${ campaignCouponText }" x="81" y="25">${ couponText }</text>
                    </svg>
                    <svg class="${ couponMobileImage }" width="132" height="34" xmlns="http://www.w3.org/2000/svg">
                        <rect width="132" height="34" x="0" y="0" rx="5" ry="5" fill="#78BE20"/>
                        <circle cx="0" cy="17" r="10" fill="#F1F1F1"/>
                        <circle cx="132" cy="17" r="10" fill="#F1F1F1"/>
                        <text class="${ campaignCouponText }" x="66" y="21">${ couponText }</text>
                    </svg>
                    <div class="${ campaignCopyText }">${ copyButtonText }</div>
                    <img class="${ primaryImage }" src="${ imageUrl }"/>
                    <div class="${ campaignButton }">${ buttonText }</div>
                    <div class="${ campaignAltInfoText }">${ altInfoText }</div>
                </div>
            </div>
        </div>`;

        /* OPT-210599 START */
        const notificationHtml =
        `<div class="${ notificationWrapper }">
            <svg class="${ notificationIcon }" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="10" fill="#78BE20"/>
                <path d="M8.6 13.4 5.8 10.6 7.2 9.2 8.6 10.6 12.8 6.4 14.2 7.8Z" fill="#FFFFFF"/>
            </svg>
            <span class="${ notificationText }">${ notificationMessage }</span>
        </div>`;

        Insider.dom('body').append(outerHtml).append(notificationHtml);
        /* OPT-210599 END */
    };

    /* OPT-210599 START */
    self.showNotification = () => {
        const { notificationWrapper } = selectors;
        const { notificationDuration } = config;
        const notificationVisibleClass = classes.notificationVisible;
        const $notification = Insider.dom(notificationWrapper);

        if ($notification.exists()) {
            $notification.addClass(notificationVisibleClass);

            self.notificationTimeout = setTimeout(() => {
                $notification.removeClass(notificationVisibleClass);
                self.notificationTimeout = null;
            }, notificationDuration);
        }
    };
    /* OPT-210599 END */

    self.setEvents = () => {
        const { campaignCopyText, wrapper, container, campaignButton, campaignCloseButton } = selectors;
        const { closeGoalId, couponText, merryBordoProductId } = config;
        const eventAction = isDesktop ? 'click' : 'touchend';

        Insider.eventManager.once(`${ eventAction }.copy:${ variationId }`, campaignCopyText, () => {
            navigator.clipboard.writeText(couponText).then(() => {
                self.showNotification();
            }).catch((error) => {
                Insider.logger.log(`OPT-201911 | variationId:${ variationId } | clipboard:error:${ error.message }`);
            });
        });

        Insider.eventManager.once(`${ eventAction }.close:button:${ variationId }`, campaignCloseButton, (event) => {
            event.stopPropagation();
            Insider.utils.opt.sendCustomGoal(builderId, closeGoalId, true);
            self.reset();
        });

        Insider.eventManager.once(`${ eventAction }.close:campaign:${ variationId }`, wrapper, (event) => {
            if (!Insider.dom(event.target).closest(container).exists()) {
                Insider.utils.opt.sendCustomGoal(builderId, closeGoalId, true);

                self.reset();
            }
        });

        Insider.eventManager.once(`${ eventAction }.add:to:cart:${ variationId }`, campaignButton, () => {
            const currentProduct = Insider.systemRules.call('getCurrentProduct');

            Insider.systemRules.call('spAddToCart').addToBasket(currentProduct.id, () => {}, currentProduct);
            /* OPT-210599 START */
            setTimeout(() => {
                Insider.systemRules.call('spAddToCart')
                    .addToBasket(merryBordoProductId, undefined, { product: { id: merryBordoProductId }});

                self.reset();
            }, 1000);
            /* OPT-210599 END */
        });
    };

    self.init();
})({});
/* OPT-201911 END */