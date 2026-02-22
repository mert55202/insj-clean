Insider.__external.ShowRatingDeviceCampaign167100 = (campaignConfig, isContains = true) => { /* OPT-167100 */
    /* OPT-131692 START */
    ((self) => {
        'use strict';

        const isDesktop = Insider.browser.isDesktop();
        /* OPT-167100 START */
        const { desktopBuilderId, mobileBuilderId, leadCollectionVariationId, productIdBase,
            redirectUrl, sendButtonText } = campaignConfig;

        const builderId = isDesktop ? desktopBuilderId : mobileBuilderId;
        const storageCloseName = 'ins-entirely-closed-167100';
        const closeStorage = Insider.storage.localStorage.get(storageCloseName);
        const leadConfig = {
            emailInputId: '15452221711091',
            gdprId: '16554144661621'
        };
        /* OPT-167100 END */

        /* OPT-142219 START */
        const sessionStorage = 'ins-is-user-same-session-142219';
        const purchasedProducts = Insider.storageAccessor.userPurchased();
        /* OPT-142219 END */
        const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
        const campaignStorage = `sp-camp-${ variationId }`;
        const campaignDetails = Insider.storage.localStorage.get(campaignStorage) || {};
        const isUserSameSession = Insider.storage.session.get(sessionStorage) || false;

        const config = {
            texts: {
                /* OPT-142219 START */
                header: '¿Qué piensas de este producto?',
                rating: 'X personas ya han opinado sobre este producto',
                campaignShown: 'No volver a ver',
                /* OPT-142219 END */
                /* writeComment: 'Escreva um comentário', OPT-139125 */
                send: sendButtonText ?? 'Enviar'
            }
        };

        const classes = {
            style: `ins-custom-style-${ variationId }`,
            joinGoal: `sp-custom-${ variationId }-1`,
            responsive: `ins-custom-responsive-${ variationId }`,
            animate: `ins-custom-animate-${ variationId }`,
            close: `ins-custom-close-${ variationId }`,
            wrapper: `ins-custom-popup-wrapper-${ variationId }`,
            content: `ins-custom-popup-content-${ variationId }`,
            productContainer: `ins-custom-popup-product-container-${ variationId }`,
            productInner: `ins-custom-popup-product-inner-${ variationId }`,
            popupSection: `ins-custom-popup-section-${ variationId }`,
            popupHeader: `ins-custom-popup-header-${ variationId }`,
            productDetails: `ins-custom-popup-product-details-${ variationId }`,
            productArrows: `ins-custom-popup-product-arrows-${ variationId }`,
            productArrow: `ins-custom-popup-product-arrow-${ variationId }`,
            rightArrow: `ins-custom-popup-product-right-arrow-${ variationId }`,
            leftArrow: `ins-custom-popup-product-left-arrow-${ variationId }`,
            productImage: `ins-custom-popup-product-image-${ variationId }`,
            productNameContainer: `ins-custom-popup-product-name-container-${ variationId }`,
            productName: `ins-custom-popup-product-name-${ variationId }`,
            productSku: `ins-custom-popup-product-sku-${ variationId }`,
            productRating: `ins-custom-popup-product-rating-${ variationId }`,
            ratingText: `ins-custom-popup-rating-text-${ variationId }`,
            ratingStars: `ins-custom-popup-rating-stars-${ variationId }`,
            ratingBubble: `ins-custom-popup-rating-bubble-${ variationId }`,
            campaignShownContainer: `ins-custom-campaign-shown-container-${ variationId }`,
            writeCommentContainer: `ins-custom-popup-write-comment-container-${ variationId }`,
            writeCommentButton: `ins-custom-popup-write-comment-button-${ variationId }`,
            campaignShownCheckbox: `ins-custom-popup-campaign-shown-checkbox-${ variationId }`,
            campaignShownInput: `ins-custom-popup-campaign-shown-input-${ variationId }`,
            campaignShownCheckMark: `ins-custom-popup-campaign-shown-check-mark-${ variationId }`,
            campaignShownCheckboxBody: `ins-custom-popup-campaign-shown-checkbox-body-${ variationId }`,
            closeContainer: `ins-custom-popup-close-container-${ variationId }`,
            evaluation: `ins-custom-popup-evaluation-${ variationId }`,
            sendButton: `ins-custom-popup-send-button-${ variationId }`,
            closeButton: `ins-custom-popup-close-button-${ variationId }`,
            growPopup: `ins-custom-popup-grow-popup-${ variationId }`
        };

        /* OPT-139125 START */
        const selectors = Insider.fns.keys(classes).reduce((accumulator, key) => (
            accumulator[key] = `.${ classes[key] }`, accumulator), {});
        /* OPT-139125 END */

        self.init = async () => {
            /* OPT-167100 START */
            /* OPT-167097 START */
            const searchedProduct = purchasedProducts.filter((product) => (isContains
                ? product?.id?.startsWith(productIdBase)
                : product?.id === productIdBase)).map((product) => product?.id);
            /* OPT-167097 END */
            const isEligibleToShowCampaign = searchedProduct.length && !closeStorage && !isUserSameSession
                && !campaignDetails.closed && !Insider.fns.has(window.location.href, redirectUrl)
                && await self.checkProductPurchase(); /* OPT-168168 */
            /* OPT-167100 END */

            if (variationId && isEligibleToShowCampaign) {
                /* OPT-167100 START */
                self.setRatingCounts();
                self.showCampaign();
                /* OPT-167100 END */
            }
        };

        /* OPT-167100 START */
        self.checkProductPurchase = async () => {
            let isPurchased = false;

            const payload = {
                partner_name: Insider.partner.name,
                insider_id: Insider.getUserId(),
                start_date: parseInt(Insider.dateHelper.getTime(Insider.dateHelper
                    .subtractDay(Insider.dateHelper.ONE_MONTH_AS_DAYS)) / 1000),
                end_date: parseInt(Insider.dateHelper.getTime() / 1000),
                events: {
                    confirmation_page_view: {
                        params: ['pid']
                    }
                }
            };

            await new Promise((resolve, reject) => {
                Insider.request.post({
                    url: 'https://cronus.useinsider.com/api/inone/get-contact-profile',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    data: Insider.fns.stringify(payload),
                    parse: true,
                    success(response) {
                        isPurchased = response?.data?.events?.confirmation_page_view
                            ?.some((event) => (isContains ? event?.pid.startsWith(productIdBase)
                                : productIdBase === event?.pid));

                        resolve(response);
                    },
                    error(error) {
                        Insider.logger.log(`${ error } - OPT-Number: 167407`);

                        reject(error);
                    }
                });
            });

            return isPurchased;
        };
        /* OPT-167100 END */

        self.setRatingCounts = () => {
            const productIds = purchasedProducts.map((product) => product.id);

            self.sendRatingCountRequest('get', productIds, (response) => {
                const { data } = Insider.fns.parse((response || {}).body || '{}');

                purchasedProducts.forEach((product, index) => {
                    purchasedProducts[index].ratingCount = data[product.id] || 0;
                });
            });
        };

        self.sendRatingCountRequest = (method, productIds, callback) => Insider.request.post({
            url: 'https://cronus.useinsider.com/api/samsungseasa/send-rating-count', /* OPT-163920 */
            headers: {
                'Content-Type': 'application/json',
            },
            data: Insider.fns.stringify({ method, productIds }),
            success: (response) => callback(response),
            error: (error) => {
                Insider.logger.log(`Error:${ error }, vid: ${ variationId }`);
            }
        });

        self.showCampaign = () => {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.buildHTML();
                self.setEvents();
            }

            self.setUserSession();

            Insider.campaign.custom.show(variationId); /* OPT-167100 */
        };

        self.reset = () => {
            const { wrapper, style } = selectors;

            Insider.dom(`${ wrapper }, ${ style }`).remove();
        };

        self.buildCSS = () => {
            const { style } = classes;
            const {
                wrapper,
                content,
                responsive,
                animate,
                productContainer,
                productInner,
                popupSection,
                popupHeader,
                productDetails,
                productArrows,
                productArrow,
                rightArrow,
                leftArrow,
                productImage,
                productNameContainer,
                productName,
                productRating,
                ratingBubble,
                ratingText,
                ratingStars,
                writeCommentContainer,
                writeCommentButton,
                campaignShownContainer,
                campaignShownCheckbox,
                campaignShownCheckMark,
                campaignShownCheckboxBody,
                closeContainer,
                closeButton,
                evaluation,
                productSku,
                growPopup
            } = selectors;

            const orientationStyle =
                `@media screen and (orientation:landscape) {
            ${ responsive } {
                width: 643px;
                height: 359px;
                margin: -179px 0 0 -319px !important;
            }
            ${ productInner } {
                flex-direction: row;
            }
            ${ closeContainer } {
                margin-top: 5px;
            }
        }`;

            const css =
                `${ wrapper } {
            position: fixed;
            z-index: 2147483647;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            overflow: overlay;
            background: rgba(0, 0, 0, 0.7);
            font-family: 'SamsungOne-400_v1';
        }
        ${ content } {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 50%;
            left: 50%;
            background: transparent;
        }
        ${ responsive } {
            width: 473px;
            height: 643px;
            margin: -319px 0 0 -237px;
        }
        ${ animate } {
            -webkit-animation: animatezoom 0.6s;
            animation: animatezoom 0.6s;
        }
        ${ productContainer } {
            background: #F3F3F3;
            height: 78%; /* OPT-146367 */
            border-radius: 23px;
            padding: 13px;
        }
        ${ productInner } {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            /* OPT-146367 START */
            justify-content: center;
            gap: 18px;
            /* OPT-146367 END */
            overflow: scroll;
            overflow-x: hidden;
            overflow-y: auto;
        }
        ${ popupSection } {
            display: flex;
            flex-direction: column;
            justify-content: space-around;
            gap: 10px; /* OPT-146367 */
        }
        ${ popupHeader } {
            text-align: center;
            font-weight: bold;
            font-size: 23px;
            margin-bottom: -11px;
        }
        ${ productArrows } {
            display: flex;
            align-items: center;
            gap: 23px;
        }
        ${ productArrow } {
            display: block;
            margin: 30px auto;
            width: 13px;
            height: 13px;
            border-top: 2px solid #000;
            border-left: 2px solid #000;
            font-weight: bold;
            cursor: pointer;
        }
        ${ rightArrow } {
            transform: rotate(135deg);
            visibility: hidden; /* OPT-139125 */
        }
        ${ leftArrow } {
            transform: rotate(-45deg);
            visibility: hidden; /* OPT-139125 */
        }
        ${ productDetails } {
            display: flex;
            justify-content: center;
            flex-direction: column;
            text-align: center;
        }
        ${ productImage } {
            /* width: 173px; OPT-168168 */
            height: 173px;
            margin-top: 17px;
          	mix-blend-mode: multiply;
        }
        ${ productNameContainer } {
            display: flex;
            align-items: center;
            justify-content: center;
        }
        ${ productName } {
            font-weight: bold;
            margin: 11px;
            max-width: 41ch;
            overflow: hidden;
            display: -webkit-box;
            -webkit-line-clamp: 3;
            line-clamp: 3;
            -webkit-box-orient: vertical;
        }
        ${ productRating } {
            display: none; /* OPT-146367 */
            padding: 13px;
        }
        ${ ratingBubble } {
            position: relative;
            background: white;
            border-radius: 13px;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            box-shadow: rgb(0 0 0 / 30%) 0 2px 2px;
        }
        ${ ratingBubble }:after {
            content: "";
            position: absolute;
            box-shadow: rgb(0 0 0 / 30%) 2px 2px 2px;
            -moz-transform: rotate(45deg);
            -webkit-transform: rotate(45deg);
            bottom: -6px;
            left: 50%;
            margin-left: -9px;
            border-width: 6px;
            border-style: solid;
            border-color: transparent #FFF #FFF transparent;
        }
        ${ ratingText } {
            padding: 5px;
        }
        ${ ratingStars } {
            height: 46px;
        }
        ${ ratingStars }:not(:checked) > input {
            position:absolute;
            top:-9999px;
        }
        ${ ratingStars }:not(:checked) > label {
            float:right;
            width:1em;
            overflow:hidden;
            white-space:nowrap;
            cursor:pointer;
            font-size:30px;
            color:#ccc;
        }
        ${ ratingStars }:not(:checked) > label:before {
            content: '★ ';
        }
        ${ ratingStars } > input:checked ~ label {
            color: #ffc700;    
        }
        ${ ratingStars }:not(:checked) > label:hover,
        ${ ratingStars }:not(:checked) > label:hover ~ label {
            color: #deb217;  
        }
        ${ ratingStars } > input:checked + label:hover,
        ${ ratingStars } > input:checked + label:hover ~ label,
        ${ ratingStars } > input:checked ~ label:hover,
        ${ ratingStars } > input:checked ~ label:hover ~ label,
        ${ ratingStars } > label:hover ~ input:checked ~ label {
            color: #c59b08;
        }
        ${ writeCommentContainer } {
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 11px;
        }
        ${ writeCommentButton } {
            padding: 15px;
            background: #2189FF;
            border-radius: 33px;
            width: 100%;
            text-align: center;
            color: white;
            font-weight: bold;
        }
        ${ campaignShownContainer } {
            padding: 11px;
        }
        ${ campaignShownCheckbox } {
            display: inline-block;
            position: relative;
            padding-left: 30px;
            cursor: pointer;
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
          }
        ${ campaignShownCheckbox } input {
            position: absolute;
            opacity: 0;
            cursor: pointer;
            height: 0;
            width: 0;
        }
        ${ campaignShownCheckbox } input:checked ~ ${ campaignShownCheckMark } {
            background-color: #F3F3F3;
        }
        ${ campaignShownCheckbox } input:checked ~ ${ campaignShownCheckMark }:after {
            transform: scale(1);
        }
        ${ campaignShownCheckbox } input:checked ~ ${ campaignShownCheckboxBody } {
            font-weight: bold;
        }
        ${ campaignShownCheckbox }:hover input ~ ${ campaignShownCheckMark } {
            background-color: #F3F3F3;
        }
        ${ campaignShownCheckbox }:hover input:checked ~ ${ campaignShownCheckMark } {
            background-color: #F3F3F3;
        }
        ${ campaignShownCheckbox } ${ campaignShownCheckMark } {
            position: absolute;
            top: 1px;
            left: 0;
            height: 22px;
            width: 22px;
            background-color: #F3F3F3;
            transition: background-color 0.25s ease;
            border-radius: 11px;
            border: 1px solid;
        }
        ${ campaignShownCheckbox } ${ campaignShownCheckMark }:after {
            content: "";
            position: absolute;
            left: -2px;
            top: -2px;
            width: 25px;
            height: 25px;
            display: block;
            background-color: #2189FF;
            border-radius: 50%;
            transform: scale(0);
            transition: transform 0.25s ease;
        }
        ${ campaignShownCheckbox } ${ campaignShownCheckboxBody } {
            color: #333;
            line-height: 1.4;
            font-size: 16px;
            transition: font-weight 0.25s ease;
        }
        ${ closeContainer } {
            background: transparent;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 9%;
        }
        ${ closeButton } {
            position: relative;
            background: #FFFFFF;
            border-radius: 50%;
            padding: 1em;
            width: 30px;
            height: 30px;
            border: 2px solid transparent;
            color: #848484;
        }
        ${ closeButton }:hover {
            border: 2px solid #848484;
            background-color: lightgrey;
            color: #ffffff;
        }
        ${ closeButton }::before {
            content: " ";
            position: absolute;
            display: block;
            background-color: #848484;
            width: 2px;
            left: 15px;
            top: 9px;
            bottom: 9px;
            transform: rotate(45deg);
        }
        ${ closeButton }::after {
            content: " ";
            position: absolute;
            display: block;
            background-color: #848484;
            height: 2px;
            top: 15px;
            left: 9px;
            right: 9px;
            transform: rotate(45deg);
        }
        ${ evaluation } {
            width: 100%;
            background: transparent;
            padding: 7px 11px;
            outline: none !important;
            box-shadow: none !important;
            border: none;
            resize: none;
        }
        ${ growPopup } {
            height: 719px;
            margin-top: -359px !important;
        }
        @media screen and (max-width: 1200px) {
            ${ responsive } {
                display: flex;
                width: 393px;
                margin: -319px 0 0 -197px;
            }
        }
        @media screen and (max-width: 419px) {
            ${ responsive } {
                width: 293px;
                margin: -319px 0 0 -150px;
            }
            ${ popupHeader } {
                font-size: 19px;
            }
            ${ productArrows } {
                gap: 3px;
            }
            ${ productImage } {
                /* width: 163px; OPT-168168 */
            }
            ${ productName } {
                font-size: 15px;
            }
            ${ productSku } {
                font-size: 15px;
            }
            ${ ratingText } {
                font-size: 15px;
                text-align: center;
            }
            ${ writeCommentContainer } {
                padding: 7px;
            }
            ${ writeCommentButton } {
                padding: 13px;
            }
            ${ productRating } {
                padding: 11px;
            }
            ${ campaignShownCheckboxBody } {
                font-size: 15px;
            }
        }
        /* OPT-169751 START */
        @media (max-width: 1199px) and (orientation: landscape) {
            ${ productImage } {
                height: 100px;
            }
        }
        /* OPT-169751 END */    
        ${ isDesktop ? '' : orientationStyle }
        @-webkit-keyframes animatezoom {
            from {
                -webkit-transform: scale(0);
            }
            to {
                -webkit-transform: scale(1);
            }
        }
        @keyframes animatezoom {
            from {
                transform: scale(0);
            }
            to {
                transform: scale(1);
            }
        }`;

            Insider.dom('<style>').addClass(style).html(css).appendTo('body');
        };

        self.buildHTML = () => {
            const { header, rating, send, campaignShown } = config.texts;
            const {
                joinGoal,
                wrapper,
                content,
                responsive,
                animate,
                productContainer,
                popupSection,
                productInner,
                popupHeader,
                productDetails,
                productArrows,
                productArrow,
                rightArrow,
                leftArrow,
                productImage,
                productNameContainer,
                productName,
                productSku,
                productRating,
                ratingBubble,
                ratingText,
                ratingStars,
                writeCommentContainer,
                writeCommentButton,
                campaignShownContainer,
                campaignShownCheckbox,
                campaignShownInput,
                campaignShownCheckMark,
                campaignShownCheckboxBody,
                closeContainer,
                closeButton
            } = classes;

            /* OPT-142219 START */
            const currentProduct = purchasedProducts.find((product) => product.id.startsWith(productIdBase)) || {};
            const { img, name, url, id, ratingCount } = currentProduct;
            /* OPT-142219 END */

            const html =
                `<div class="${ wrapper }">
            <div class="${ content } ${ responsive } ${ animate }">
                <div class="${ productContainer } ${ joinGoal }">
                    <div class="${ productInner }">
                        <div class="${ popupSection }">
                            <div class="${ popupHeader }">
                                ${ header }
                            </div>
                            <div class="${ productDetails }" index="0">
                                <div class="${ productArrows }">
                                    <div class="${ productArrow } ${ leftArrow }"></div>
                                    <img class="${ productImage } ${ animate }" src="${ img }">
                                    <div class="${ productArrow } ${ rightArrow }"></div>
                                </div>
                                <div class="${ productNameContainer }">
                                    <div class="${ productName }">
                                        ${ decodeURIComponent(name) }
                                    </div>
                                </div>
                                <div class="${ productSku }" href="${ url }">
                                    ${ id }
                                </div>
                            </div>
                        </div>
                        <div class="${ popupSection }">
                            <div class="${ productRating }">
                                <div class="${ ratingBubble }">
                                    <span class="${ ratingText }">
                                        ${ ratingCount } ${ rating }
                                    </span>
                                    <div class="${ ratingStars }">
                                        <input type="radio" id="star5" name="rate" value="5" />
                                        <label for="star5" title="text">5 stars</label>
                                        <input type="radio" id="star4" name="rate" value="4" />
                                        <label for="star4" title="text">4 stars</label>
                                        <input type="radio" id="star3" name="rate" value="3" />
                                        <label for="star3" title="text">3 stars</label>
                                        <input type="radio" id="star2" name="rate" value="2" />
                                        <label for="star2" title="text">2 stars</label>
                                        <input type="radio" id="star1" name="rate" value="1" />
                                        <label for="star1" title="text">1 star</label>
                                    </div>
                                </div>
                            </div>
                            <div class="${ writeCommentContainer }">
                                <button class="${ writeCommentButton }" data-product-url="${ url }"> <!-- OPT-167100 -->
                                    ${ send } <!-- OPT-139125 -->
                                </button>
                            </div>
                            <div class="${ campaignShownContainer }">
                                <label class="${ campaignShownCheckbox }">
                                    <input class="${ campaignShownInput }" type="checkbox"/>
                                    <div class="${ campaignShownCheckMark }"></div>
                                    <div class="${ campaignShownCheckboxBody }">${ campaignShown }</div>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="${ closeContainer }">
                    <button class="${ closeButton }">
                    </button>
                </div>
            </div>
        </div>`;

            Insider.dom('body').after(html);

            /* self.createEvaluationBubble(); */ /* OPT-139125 */
        };

        self.setEvents = () => {
            const {
                closeButton, writeCommentButton, leftArrow, rightArrow, productDetails } = selectors;

            Insider.eventManager.once(`click.campaign:close:${ variationId }`, closeButton, () => {
                self.closeCampaign(); /* OPT-167100 */
                self.reset();
            });

            Insider.eventManager.once(`click.write:comment:${ variationId }`, `${ writeCommentButton }`, () => {
                const currentIndex = Number(Insider.dom(productDetails).attr('index')) || 0;

                if (Insider.dom(selectors.campaignShownInput).is(':checked')) {
                    self.setStorage('localStorage', {
                        name: storageCloseName,
                        value: true,
                        expires: 365
                    });
                }

                /* OPT-167100 START */
                let redirectionLink = '';

                if (redirectUrl === 'https://www.samsung.com/ar/smartphones/galaxy-s24-ultra/'
                    || redirectUrl === 'https://www.samsung.com/ar/smartphones/galaxy-s24/'
                    || redirectUrl === 'https://www.samsung.com/ar/smartphones/galaxy-z-fold5/') {
                    redirectionLink = `${ redirectUrl.toString() }reviews/`;
                } else {
                    redirectionLink = `${ redirectUrl.toString() }#reviews`;
                }
                /* OPT-167100 END */

                self.saveRatingStars(currentIndex);
                self.saveEvaluation(currentIndex);
                self.sendRequests();

                setTimeout(() => { /* OPT-142219 */
                    window.location.href = redirectionLink; /* OPT-135143 */
                }, 1250);
            });

            Insider.eventManager.once(`click.left:arrow:${ variationId }`, leftArrow, () => {
                self.slideProduct(true);
            });

            Insider.eventManager.once(`click.right:arrow:${ variationId }`, rightArrow, () => {
                self.slideProduct(false);
            });
        };

        self.closeCampaign = () => {
            /* OPT-167100 START */
            if (Insider.dom(selectors.campaignShownInput).is(':checked')) {
                self.setStorage('localStorage', {
                    name: storageCloseName,
                    value: true,
                    expires: 365
                });
            }

            /* OPT-169746 START */
            const closeGoalCheckStorage = `ins-is-closed-goal-send-${ variationId }`;

            if (!Insider.storage.localStorage.get(closeGoalCheckStorage)) {
                Insider.utils.opt.sendCustomGoal(builderId, campaignConfig.closeGoalId, false);

                Insider.storage.localStorage.set({
                    name: closeGoalCheckStorage,
                    value: true,
                    expires: Insider.dateHelper.addMinutes(30)
                });
            }
            /* OPT-169746 END */
            /* OPT-167100 END */
        };

        self.setStorage = (storageType, storage) => {
            Insider.storage.set({
                name: storage.name,
                value: storage.value,
                expires: storage.expires
            }, storageType, true);
        };

        self.saveRatingStars = (currentIndex) => {
            const { ratingStars } = selectors;

            purchasedProducts[currentIndex].ratingStarsCount =
                Insider.dom(`${ ratingStars } > :checked`).attr('value') || 0;
        };

        self.saveEvaluation = (currentIndex) => {
            const { evaluation } = selectors;

            purchasedProducts[currentIndex].evaluation = Insider.dom(evaluation).val() || '';
        };

        self.sendRequests = () => {
            const { emailInputId, gdprId } = leadConfig; /* OPT-167100 */

            const filteredProducts =
                purchasedProducts.filter((product) => product.ratingStarsCount || product.evaluation);

            if (filteredProducts.length > 0) {
                self.sendRatingCountRequest('increase',
                    filteredProducts.map((product) => product.id), (response) => {
                        Insider.logger.log(response);
                    });

                const productsData = filteredProducts.map((product) => ({
                    sku: product.id,
                    rating: product.ratingStarsCount,
                    evaluation: product.evaluation
                }));

                const formData = [
                    {
                        type: 'text',
                        id: emailInputId, /* OPT-167100 */
                        text: '',
                        options: [
                            {
                                id: emailInputId, /* OPT-167100 */
                                text: Insider.fns.stringify(productsData),
                                type: 'text',
                                inputType: 'text'
                            }
                        ],
                        questionId: emailInputId, /* OPT-167100 */
                        required_question: 'true'
                    },
                    {
                        type: 'text',
                        id: gdprId, /* OPT-167100 */
                        text: '',
                        options: [
                            {
                                id: gdprId, /* OPT-167100 */
                                text: 'By submitting this form, you are giving consent for your e-mail to be used and disclosed.',
                                type: 'checkbox',
                                inputType: 'email-opt-in'
                            }
                        ],
                        questionId: gdprId, /* OPT-167100 */
                        required_question: 'true'
                    }
                ];

                self.sendLeadData(formData);
            }

            self.reset();
        };

        self.sendLeadData = (data) => {
            const requestPayload = {
                is_frameless: true,
                form_data: data,
                uid: Insider.getUserId(),
                campaign_id: leadCollectionVariationId,
                coupon_action: {
                    type: 'none',
                    email: '',
                    coupon_code: ''
                },
                source: window.location.href,
                platform: Insider.browser.getPlatform()
            };

            Insider.request.post({
                url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ Insider.partner.name }`,
                headers: {
                    'Content-Type': 'application/json',
                    'partner': Insider.partner.name
                },
                data: JSON.stringify(requestPayload),
                success: () => {
                    Insider.eventManager.dispatch('leadCollection:userData:sent', {
                        campaignId: leadCollectionVariationId,
                        formData: data,
                        email: '',
                    });
                },
                error: (error) => {
                    Insider.logger.log(`Error:${ error }, vid: ${ variationId }`);
                }
            });
        };

        self.createEvaluationBubble = () => {
            const { growPopup } = classes;
            const { writeCommentContainer, evaluation, responsive } = selectors;

            Insider.dom(writeCommentContainer).before(self.getCommentHtml());

            Insider.dom(responsive).addClass(growPopup);

            Insider.fns.onElementLoaded(evaluation, ($evaluation) => {
                $evaluation.focus();
            }).listen();
        };

        self.getCommentHtml = () => {
            const { productRating, ratingBubble, evaluation } = classes;

            const commentHtml =
                `<div class="${ productRating }">
            <div class="${ ratingBubble }">
                <textarea rows=3 class="${ evaluation } focus-visible" data-focus-visible-added></textarea>
            </div>
        </div>`;

            return commentHtml;
        };

        self.slideProduct = (isLeft) => {
            const { productDetails } = selectors;

            const currentIndex = Number(Insider.dom(productDetails).attr('index')) || 0;

            self.saveRatingStars(currentIndex);
            self.saveEvaluation(currentIndex);
            self.changeProduct(isLeft, currentIndex);
            self.setNewRatingStars();
            self.setNewEvaluation();
            self.setNewRatingCount();
        };

        self.changeProduct = (isLeftArrow, currentIndex) => {
            const { productDetails } = selectors;

            const purchasedProductsLength = purchasedProducts.length;

            if (isLeftArrow) {
                currentIndex = (currentIndex === 0) ? purchasedProductsLength - 1 : currentIndex - 1;
            } else {
                currentIndex = (currentIndex === purchasedProductsLength - 1) ? 0 : currentIndex + 1;
            }

            Insider.dom(productDetails).attr('index', currentIndex);

            self.setNewProduct(currentIndex);
        };

        self.setNewProduct = (productIndex) => {
            const { productImage, productName, productSku } = selectors;

            Insider.dom(productImage).attr('src', purchasedProducts[productIndex].img);
            Insider.dom(productName).text(decodeURIComponent(purchasedProducts[productIndex].name));
            Insider.dom(productSku).text(purchasedProducts[productIndex].id)
                .attr('href', purchasedProducts[productIndex].url); /* OPT-135143 */
        };

        self.setNewRatingStars = () => {
            const { ratingStars, productDetails } = selectors;

            const currentIndex = Number(Insider.dom(productDetails).attr('index')) || 0;
            const ratingStarsCount = purchasedProducts[currentIndex].ratingStarsCount || 0;

            if (ratingStarsCount === 0) {
                const currentValue = Insider.dom(`${ ratingStars } > :checked`).attr('value') || 0;

                Insider.dom(ratingStars).find(`input[value="${ currentValue }"]`).prop('checked', false);
            }

            Insider.dom(ratingStars).find(`input[value="${ ratingStarsCount }"]`).click();
        };

        self.setNewEvaluation = () => {
            const { productDetails, evaluation } = selectors;

            const currentIndex = Number(Insider.dom(productDetails).attr('index')) || 0;
            const evaluationText = purchasedProducts[currentIndex].evaluation || '';

            Insider.dom(evaluation).val(evaluationText);
        };

        self.setNewRatingCount = () => {
            const { rating } = config.texts;
            const { productDetails, ratingText } = selectors;

            const currentIndex = Number(Insider.dom(productDetails).attr('index')) || 0;

            Insider.dom(ratingText).text(`${ purchasedProducts[currentIndex].ratingCount } ${ rating }`);
        };

        self.setUserSession = () => {
            self.setStorage('session', {
                name: sessionStorage,
                value: true,
                expires: 1
            });
        };

        self.init();
    })({});
    /* OPT-131692 END */
};

true;