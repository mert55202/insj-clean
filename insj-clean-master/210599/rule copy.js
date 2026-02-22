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
        campaignAltInfoText: `ins-custom-campaign-alt-text-${ variationId }`,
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
        waitTime: 5000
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
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, container, campaignContainer, campaignHeader, popupDescription, campaignCouponText,
            campaignCopyText, primaryImage, campaignButton, campaignAltInfoText,
            couponMobileImage, couponDesktopImage } = selectors;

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
            ${ campaignCopyText } {
                font-size: 9px;
                margin-bottom: 8px;
            }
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
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, container, campaignContainer, campaignHeader, popupDescription, campaignCouponText,
            campaignCopyText, primaryImage, campaignButton, campaignAltInfoText, goal, couponDesktopImage,
            couponMobileImage } = classes;

        const { headerText, descriptionText, couponText, copyButtonText, imageUrl, altInfoText, buttonText } = config;

        const outerHtml =
        `<div class="${ wrapper }">
            <div class="${ container } ${ goal }">
                <div class="${ campaignContainer }">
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

        Insider.dom('body').append(outerHtml);
    };

    self.setEvents = () => {
        const { campaignCopyText, wrapper, container, campaignButton } = selectors;
        const { closeGoalId, couponText } = config;
        const eventAction = isDesktop ? 'click' : 'touchend';

        Insider.eventManager.once(`${ eventAction }.copy:${ variationId }`, campaignCopyText, () => {
            navigator.clipboard.writeText(couponText);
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
        });
    };

    self.init();
})({});
/* OPT-201911 END */