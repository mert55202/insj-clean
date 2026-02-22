/* OPT-155090 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 4145 : 4146;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    let oldClickedButtonIndex = 0;

    const templateConfig = {
        color: {
            background: '',
            header: '#9D0229',
        },
        icon: {
            main: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/MKT-2_web-banner_hamburger-menu-banner_207X207_closed_v2_OptionB-1715930339.png',
            imgAfterClick: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/MKT-2_web-banner_hamburger-menu-banner_207X207_v2_OptionB__-1715931118.png', /* OPT-156756 */
            title: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Frame-1711362866.png',
            copy: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Copy-1711362944.png',
            arrow: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/Arrow-1711363197.png',
            expandArrow: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/image%20%282%29-1716324531.png',
            spark: 'https://image.useinsider.com/watsonswine/defaultImageLibrary/MKT-2_web-banner_hamburger-menu-banner_207X207_v2_OptionB__-1715931118.png',
        },
        text: {
            iconHeader: '',
            extendsHeader: 'Promotions',
            hoverPercentage: '',
            hoverDiscount: '',
            copy: 'Copy', /* ZEN-163587 */
            promo: '',
            close: '✕',
            redirectLinkText: 'https://www.watsonswine.com/en/offers/hot-picks/101', /* OPT-159878 */
        },
        cards: [
            {
                header: 'MemberSHIP - eCoupon for YOU!  ',
                innerText: 'Members enjoy 10% off New Zealand wines with $688 spend, and other special offers on d\'Arenberg, Orin Swift, Kaiken & many more',
                code: 'APPONLY',
                redirectLink: 'https://www.watsonswine.com/en/winepromo/membership_2nd_round_2024/offers', /* OPT-160625 */
                textGoalId: 110,
                redirectLinkText: 'shop now'/* OPT-160625 */
            },
            {
                header: 'Limited Time Offer',
                innerText: 'Limited Stocks | Enjoy a list of hot-selling labels with special prices!',
                code: 'APPONLY1',
                redirectLink: 'https://www.watsonswine.com/en/offers/limited-time-offers/102', /* OPT-160625 */
                textGoalId: 111,
                redirectLinkText: 'shop now1' /* OPT-160625 */
            },
            {
                header: 'W Rewards Program',
                innerText: 'From now until 11 Jun, you may earn 1 eStamp with $500 purchase* to redeem our Wine Club Points / Gift vouchers!',
                code: 'APPONLY2',
                redirectLink: 'https://www.watsonswine.com/en/w-rewards/2024-May', /* OPT-160625 */
                textGoalId: 112,
                redirectLinkText: 'shop now2' /* OPT-160625 */
            },
        ],
        copyButtonPrefix: 'copy-',
        redirectTextConfig: 'Shop Now', /* OPT-159878 */
    };

    const goalIds = [103, 104, 105];

    const classes = {
        wrapper: `ins-custom-hamburger-menu-${ variationId }`,
        expandWrapper: `ins-expanded-hamburger-menu-${ variationId }`,
        innerContainer: `ins-custom-inner-container-${ variationId }`,
        mainHeaderContent: `ins-main-header-content-${ variationId }`,
        singleCardContent: `ins-single-card-content-${ variationId }`,
        cardTextContainer: `ins-card-text-container-${ variationId }`,
        mainContainer: `ins-custom-main-container-${ variationId }`,
        couponContainer: `ins-coupon-container-${ variationId }`,
        cardHeader: `ins-custom-card-header-${ variationId }`,
        hoverContent: `ins-hover-content-${ variationId }`,
        /* OPT-156756 START */
        iconImage: `ins-icon-image-${ variationId }`,
        minimizeButton: `ins-minimize-button-${ variationId }`,
        /* OPT-156756 END */
        redirectText: `ins-redirect-details-text-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        rotateArrow: `ins-rotate-arrow-${ variationId }`,
        expandArrow: `ins-expand-arrow-${ variationId }`,
        cardContent: `ins-card-content-${ variationId }`,
        singleCard: `ins-single-card-${ variationId }`,
        copyButton: `ins-copy-button-${ variationId }`,
        cardsTitle: `ins-cards-title-${ variationId }`,
        hide: `ins-hide-container-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, wrapper } = selectors;

        Insider.dom(`${ style }, ${ wrapper }`).remove();
    };

    self.buildCSS = () => {
        const { wrapper, mainContainer, innerContainer, expandWrapper, hide, cardContent, singleCard, cardHeader,
            cardsTitle, singleCardContent, cardTextContainer, couponContainer, copyButton, closeButton, rotateArrow,
            hoverContent, mainHeaderContent, minimizeButton, iconImage, redirectText, expandArrow } = selectors; /* OPT-159878 */
        const { header, background } = templateConfig.color;

        const customStyle =
        `${ wrapper } {
            position: fixed;
            z-index: 99999999;
            left: 10px;
            display: flex;
            /* OPT-159878 START */
            width: 150px;
            bottom: 25px;
            /* OPT-159878 END */
            border-radius: 10px;
            overflow: hidden;
            filter: drop-shadow(0 0 0.75rem grey);
        }
        /* OPT-160625 START */
        ${ expandArrow } {
            width: 15px;
            height: 8px;
            top: 7px;
            position: relative;
        }
        ${ mainContainer } {
            width: 125px;
            height: 125px;
            display: flex;
            background-color: ${ background };
            gap: 5px;
            padding: 10px;
            cursor: pointer;
        }
        /* OPT-160625 END */
        ${ mainContainer } p {
            font-size: 10px;
            font-weight: 700;
            text-align: center;
            color: #fff;
            line-height: 13px;
            margin: 0;
        }
        ${ expandWrapper } {
            width: 210px;
            height: auto;
        }
        ${ innerContainer } {
            display: flex;
            background-color: #fff;
            flex-direction: column;
            width: 100%;
            height: 100%;
            gap: 8px;
        }
        ${ cardHeader } {
            display: flex;
            background-color: ${ header };
            color: #fff;
            height: 40px;
            align-items: center;
            padding: 0 20px;
            gap: 8px;
        }
        ${ cardsTitle } {
            font-size: 16px;
            font-weight: 700;
        }
        ${ cardContent } {
            display: flex;
            flex-direction: column;
            padding: 8px 10px;
            gap: 8px;
        }
        ${ singleCard } {
            display: flex;
            overflow: hidden;
            flex-direction: column;
            justify-content: center;
            background-color: #FBFAF7;
            border: 1px solid #E1E1E1;
            border-radius: 5px;
            padding: 8px;
            gap: 8px;
            cursor: pointer;
        }
        ${ singleCardContent } {
            display: flex;
            justify-content: space-between;
            align-items: center;
            color: #9D0229;
        }
        ${ cardTextContainer } {
            display: flex;
            flex-direction: column;
            font-size: 12px;
            gap: 8px;
        }
        ${ couponContainer } {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        ${ couponContainer } i {
            font-style: normal !important;
        }
        ${ copyButton } {
            padding: 4px;
            border-radius: 5px;
            display: flex;
            gap: 2px;
            background-color: #E1E1E1;
            overflow: hidden;
        }
        ${ closeButton } {
            cursor: pointer;
            /* OPT-159878 START */
            position: relative;
            font-size: 30px;
            height: 30px;
            right: 1px;
            top: 1px;
            filter: opacity(0.5);
            /* OPT-159878 END */
        }
        ${ hoverContent } {
            display: none;
        }
        ${ hoverContent } {
            font-size: 12px;
            font-weight: 700;
            color: #fff;
        }
        ${ hoverContent } h1 {
            font-size: 15px !important;
            font-weight: 700;
            color: #fff;
            margin: 0;
        }
        ${ mainHeaderContent } {
            display: flex;
        }
        /* OPT-159878 START */
        ${ redirectText } {
            display: flex;
            justify-content: flex-end;
            text-decoration: underline;
            color: #9D0229;
        }
        /* OPT-159878 END */
        ${ isDesktop ? ` /* QH-157883 */
        ${ mainContainer }:hover {
            /* OPT-156756 START */
            content: url(${ templateConfig.icon.spark });
			object-fit: cover;
            padding: 0 !important;
            /* OPT-156756 END */
            background-color: ${ background };
        }
        ${ mainContainer }:hover ${ hoverContent } {
            display: none;
        }
        ${ mainContainer }:hover ${ mainHeaderContent } {           
		    display: none;
        }` : '' }
        ${ hide } {
            display: none;
        }
        ${ rotateArrow } > img {
            transform: rotate(-90deg);
        }
        /* OPT-156756 START */
        ${ minimizeButton } {
            position: absolute;
            cursor: pointer;
            font-size: 35px;
            height: 43px;
            /* OPT-159878 START */
            right: 15px;
            margin-bottom: 25px;
            /* OPT-159878 END */
        }
        /* OPT-156756 END */
        /* QH-156780 START */
        [id="0"] ${ couponContainer } {
            display: none;
		}
       [id="1"] ${ couponContainer } {
            display: none;
		}
        /* QH-156622 END */
        /* QH-156780 START */
        [id="2"] ${ couponContainer } {
            display: none;
        }
        /* QH-156780 END */
        /* QH-157767 START */
        @media screen and (max-width: 800px) {
            ${ iconImage } {
                width: 100px;
                height: 100px;
			}
            ${ wrapper } {
				width: auto;
                height: auto;
            }
       		 ${ cardContent } {
           		width: 300px;
        	}
        }
        /* QH-157767 END */
        @media screen and (max-height: 500px) {
            ${ wrapper } {
                top: 17%;
            }
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = () => {
        const { wrapper, mainContainer, innerContainer, cardHeader, cardsTitle, closeButton, cardContent, hide,
            hoverContent, singleCard, singleCardContent, couponContainer, cardTextContainer, copyButton, goal,
            mainHeaderContent, minimizeButton, iconImage, redirectText, expandArrow: expandArrowClass } = classes; /* OPT-159878 */
        const { cards, text, icon, copyButtonPrefix } = templateConfig;
        const { promo, copy, iconHeader, hoverPercentage, hoverDiscount, extendsHeader, close } = text;
        const { arrow, copy: copyIcon, main, title, expandArrow } = icon;

        let allCards = '';

        /* OPT-160625 START */
        cards.forEach(({ header, innerText, code, redirectLinkText }, index) => {
            allCards +=
            `<div id="${ index }" class="${ singleCard }"> 
                <div class="${ singleCardContent }">
                    <div>${ header }</div>
                    <img src="${ arrow }">
                </div>
                <div class="${ cardTextContainer } ${ hide }">
                    <div>${ innerText }</div>
                    <div class="${ redirectText }">${ redirectLinkText }</div><!--OPT-159878-->
                    <div class="${ couponContainer }">
                        <div>
                            <strong>${ promo }</strong>
                            <i id="${ copyButtonPrefix }${ index }">${ code }</i>
                        </div>
                        <a id="${ index }" class="${ copyButton }">
                            ${ copy }
                            <img src="${ copyIcon }">
                        </a>
                    </div>
                </div>
            </div>`;
        });

        const outerHtml =
        `<div class="${ wrapper } ${ goal }">
            <div class="${ mainContainer }">
                <img class="${ iconImage }" src="${ main }"><!-- OPT-156756 -->
                <p class="${ mainHeaderContent }">${ iconHeader }</p>
                <div class="${ hoverContent }">
                    <h1>${ hoverPercentage }</h1>
                    ${ hoverDiscount }
                </div>
            </div>
            <div class="${ innerContainer } ${ hide }">
                <div class="${ cardHeader }">
                    <img src="${ title }">
                    <div class="${ cardsTitle }"> ${ extendsHeader }</div>
                    <div class="${ minimizeButton }">
                        <img class="${ expandArrowClass }" src="${ expandArrow }">
                    </div><!-- OPT-156756 -->
                </div>
                <div class="${ cardContent }">
                    ${ allCards }
                </div>
            </div>
            <div class="${ closeButton }">${ close }</div><!-- OPT-159878 START -->
        </div>`;
        /* OPT-160625 END */

        Insider.dom('body').append(outerHtml);
    };

    self.setEvents = () => {
        const { wrapper, mainContainer, innerContainer, closeButton, singleCard, copyButton, cardTextContainer,
            singleCardContent, minimizeButton, iconImage, redirectText } = selectors; /* OPT-156756 */
        const { expandWrapper, hide, rotateArrow } = classes;

        Insider.eventManager.once(`click.open:cards:page:${ variationId }`, mainContainer, () => {
            Insider.dom(wrapper).addClass(expandWrapper);
            Insider.dom(mainContainer).addClass(hide);
            Insider.dom(closeButton).addClass(hide); /* OPT-159878 */
            Insider.dom(iconImage).attr('src', templateConfig.icon.imgAfterClick); /* OPT-156756 */
            Insider.dom(innerContainer).removeClass(hide);
        });

        /* OPT-158232 START */
        Insider.eventManager.once(`click.extend:cards:${ variationId }`, singleCardContent, (event) => {
            const cardIndex = Insider.dom(event.currentTarget).parent().attr('id');
            /* OPT-158232 END */

            if (cardIndex !== oldClickedButtonIndex) {
                Insider.dom(`${ cardTextContainer }:not(${ hide })`).addClass(hide);
                Insider.dom(singleCardContent).removeClass(rotateArrow);
            }

            Insider.dom(`${ singleCardContent }:eq(${ cardIndex })`).toggleClass(rotateArrow);
            Insider.dom(`${ cardTextContainer }:eq(${ cardIndex })`).toggleClass(hide);

            oldClickedButtonIndex = cardIndex;
        });

        Insider.eventManager.once(`pointerup.copy:coupon:code:${ variationId }`, copyButton, (event) => {
            if (event.button === 0) {
                const copyIndex = Insider.dom(event.currentTarget).attr('id');
                const copyButtonElement = Insider.dom(event.currentTarget); /* ZEN-163587 */

                Insider.fns.copyToClipboard(`#${ templateConfig.copyButtonPrefix }${ copyIndex }`);

                self.sendCustomGoal(goalIds[copyIndex]);

                copyButtonElement.text('Copied'); /* ZEN-163587 */
            }

            event.stopPropagation(); /* ZEN-163587 */
        });

        Insider.eventManager.once(`click.close:cards:page${ variationId }`, closeButton, () => {
            self.reset();
            self.sendCustomGoal(106);
        });

        /* ZEN-163587 START */
        Insider.eventManager.once(`click.text:${ variationId }`, `${ cardTextContainer } > div`, () => {
            const currentIndex = Insider.dom(event.currentTarget).parents(singleCard).attr('id');

            if (currentIndex && templateConfig.cards[currentIndex]) {
                self.sendCustomGoal(templateConfig.cards[currentIndex].textGoalId);

                window.location.href = templateConfig.cards[currentIndex].redirectLink;
            }
        });
        /* ZEN-163587 END */

        /* QH-156622 START */
        Insider.eventManager.once(`click.minimize:wrapper:${ variationId }`, minimizeButton, () => {
            Insider.dom(wrapper).removeClass(expandWrapper);
            Insider.dom(mainContainer).removeClass(hide);
            Insider.dom(closeButton).removeClass(hide);
            Insider.dom(innerContainer).addClass(hide);
        });
        /* QH-156622 END */

        /* OPT-159878 START */
        Insider.eventManager.once(`click.redirect:link:${ variationId }`, redirectText, () => {
            window.location.href = templateConfig.text.redirectLinkText;
        });
        /* OPT-159878 END */
    };

    self.sendCustomGoal = (goalId) => {
        Insider.utils.opt.sendCustomGoal(builderId, goalId, false);
    };

    return self.init();
})({});
/* OPT-155090 END */