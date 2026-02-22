/* OPT-115754 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 41 : 40;
    const goalId = 2;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    let $lastFiveStarReviewElement = {};

    const classes = {
        topCommentWrapper: `ins-top-comment-wrapper-${ variationId }`,
        topHeader: `ins-top-header-${ variationId }`,
        ratings: `ins-rating-${ variationId }`,
        topContent: `ins-top-content-${ variationId }`,
        userName: `ins-user-name-${ variationId }`,
        style: `ins-custom-style-${ variationId }`
    };

    const selectors = Object.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {});

    self.init = () => {
        Insider.fns.onElementLoaded('.pr-rd-header', () => {
            $lastFiveStarReviewElement = Insider.dom('.pr-review:has(.pr-star-v4-100-filled:eq(4)):first');

            if ($lastFiveStarReviewElement.exists()) {
                if (variationId && !isControlGroup) {
                    self.reset();
                    self.buildHtml();
                    self.buildCSS();
                    self.setEvents();
                }

                Insider.campaign.custom.show(variationId);
            }
        }).listen();
    };

    self.reset = () => {
        Insider.dom(`${ selectors.topCommentWrapper }, ${ selectors.style }`).remove();
    };

    self.buildHtml = () => {
        const appendSelector = '.product-full__image';
        const { topCommentWrapper, topHeader, ratings, topContent } = classes;
        const reviewDescription = $lastFiveStarReviewElement.find('p.pr-rd-description-text').text() || '';

        const htmlText =
        `<div class="${ topCommentWrapper }">
            <div class="${ topHeader }">
                <div class="${ ratings }">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
            <div class="${ topContent }">
                <p>${ reviewDescription }</p>
            </div>
        </div>`;

        isMobile ? Insider.dom(appendSelector).after(htmlText) : Insider.dom(appendSelector).before(htmlText);
    };

    self.buildCSS = () => {
        const { topCommentWrapper, ratings, topContent } = selectors;
        let styleText =
        `${ topCommentWrapper } {
            cursor: pointer;
            border: 1px solid #ccc;
            border-radius: 50%;
            z-index: 3;
            text-align: center;
        }
        ${ topContent } {
            overflow: hidden !important;
            width:100% !important;
            display: -webkit-box !important;
            -webkit-line-clamp: 2 !important;
            -webkit-box-orient: vertical !important;
        }
        ${ ratings } {
            margin: 5px 0;
            letter-spacing: -3.5px;
        }
        ${ ratings } span::before {
            content: "\\2605";
            color: #95d8c6;
        }`;

        if (isMobile) {
            styleText +=
            `${ topCommentWrapper } {
                position: relative;
                height: 130px !important;
                width: 130px !important;
                padding: 15px 3px 0px 3px;
                margin: 20px auto -30px auto;
                background: transparent;
            }
            ${ topContent } {
                font-size: 10px;
                padding: 0 10px;
                line-height: 16px;
                color: black !important;
            }
            ${ topContent } p {
                margin-top: 0;
            }
            ${ ratings } {
                font-size: 20px;
                padding-top: 10px;
            }`;
        } else {
            styleText +=
            `${ topCommentWrapper } {
                position: absolute;
                height: 200px !important;
                width: 200px !important;
                padding: 17px;
                padding-top: 60px;
                right: 2.2vw;
                top: 20px;
                background: #efefef;
            }
            ${ topContent } {
                color: black !important;
            }
            ${ topContent } p {
                font-size: 13px;
                margin-bottom: 0;
                line-height: 18px;
            }
            ${ ratings } {
                font-size: 25px;
            }`;
        }

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.setEvents = () => {
        const eventToListen = isMobile ? 'touchend' : 'click';

        Insider.eventManager.once(`${ eventToListen }.scroll:to:comments:${ variationId }`, selectors.topCommentWrapper,
            () => { 
                if (Insider.fns.isFunction(Insider.__external.sendCustomGoal)) {
                    Insider.__external.sendCustomGoal(builderId, goalId, true);
                } else {
                    Insider.logger.log('Insider.__external.sendCustomGoal is not a function');
                }

                window.scrollTo({
                    top: $lastFiveStarReviewElement.offset().top - 70,
                    left: 0
                });
            });
    };

    self.init();
})({});

false;
/* OPT-115754 END */