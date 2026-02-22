/* OPT-125435 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 168 : 167;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    let isShown = false;
    let $topReview;

    const classes = {
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        close: `ins-close-${ variationId }`,
        stars: `ins-stars-${ variationId }`,
        title: `ins-title-${ variationId }`,
        reviewText: `ins-review-text-${ variationId }`,
        moreReview: `ins-more-review-${ variationId }`,
        style: `ins-pop-up-style-${ variationId }`,
        custom: `sp-custom-${ variationId }`,
    };

    const selectors = Object.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes[key] }`;

        return accumulator;
    }, {
        partnerReviewContainer: '#pdp-customer-reviews-accordion-input',
        partnerReviews: '[data-bv-show="reviews"]',
        partnerTopReview: '#reviews_container [data-bv-v="contentItem"]:has([title="5 out of 5 stars."]):first',
        partnerReviewTitle: '[data-bv-v="contentHeader"] h3[itemprop="name"]',
        partnerReviewStars: '[itemprop="reviewRating"]',
        partnerReviewText: '[itemprop="reviewBody"]',
        partnerProductReviewSection: '#pdp-header #review',
    });

    self.init = () => {
        const { partnerProductReviewSection, partnerReviews } = selectors;

        Insider.fns.onElementLoaded(partnerProductReviewSection, () => {
            Insider.fns.onElementLoaded(partnerReviews, () => {
                setTimeout(() => {
                    self.setCampaign();
                }, 500);
            }).listen();
        }).listen();
    };

    self.setCampaign = () => {
        if (variationId && self.isTopReviewExists()) {
            if (!isControlGroup) {
                self.reset();
                self.addCustomStyle();
                self.addCustomHtml();
                self.appendVariationHtml();
                self.setEvents();
            }

            !isShown && self.showCampaign();
        }
    };

    self.isTopReviewExists = () => {
        const { partnerReviews, partnerTopReview } = selectors;
        const reviews = Insider.dom(partnerReviews);
        const isShadowRootChildNodeExists = (reviews.nodes[0].shadowRoot || {}).childNodes[1];

        if (isShadowRootChildNodeExists) {
            const reviewShadowRoot = Insider.dom(reviews.nodes[0].shadowRoot.childNodes[1].children[0]);

            $topReview = Insider.dom(reviewShadowRoot).find(partnerTopReview);

            return $topReview.exists();
        }
    };

    self.reset = () => {
        const { wrapper, style } = selectors;

        Insider.dom(`${ wrapper }, ${ style }`).remove();
    };

    self.addCustomStyle = () => {
        const { wrapper, container, close, title, stars, reviewText, moreReview } = selectors;
        const { style } = classes;

        const customStyle =
        `${ wrapper } {
            width: 280px !important;
            color: #000000 !important;
            background-color: #F0F0F0 !important;
            padding: ${ isDesktop ? '8px' : '5px' } !important;
            display: block;
            margin: 5px 0 auto auto;
            border: 1px solid #000000 !important;
            animation: sticky .5s ease forwards !important;
            transition: all .5s ease !important;
        }
        ${ container } {
            display: inline;
        }
        ${ container } > div:not(${ close }) {
            margin: 3px 0;
            padding: 0 15px;
            text-align: center !important;
        }
        ${ close } {
            width: 21px;
            height: 21px;
            font-size: ${ isDesktop ? '20px;' : '18px;' }
            font-weight: bold;
            display: inline-flex;
            position: relative;
            right: ${ isDesktop ? '-3px;' : '-2px;' }
            top: ${ isDesktop ? '-8px;' : '-5px;' }
            margin: 0;
            justify-content: center;
            align-content: baseline;
            flex-wrap: wrap;
            cursor: pointer;
            float: right;
            text-decoration: none !important;
            border-radius: revert !important;
            border-width: 0px !important;
        }
        ${ close }:focus {
            outline: none !important;
            outline-offset: 0px !important;
        }
        ${ title } {
            font-weight: bold;
        }
        ${ stars } svg {
            width: 20px !important;
            height: 20px !important;
        }
        ${ stars } > div > span {
            display: none !important;
        }
        ${ title }, ${ stars } {
            margin-top: 6px !important;
        }
        ${ reviewText } {
            overflow: hidden;
            display: -webkit-box;
            -webkit-line-clamp: 1;
            line-clamp: 1;
            -webkit-box-orient: vertical;
            height: 20px;
        }
        ${ moreReview } {
            text-decoration-line: underline;
            cursor: pointer;
            padding-top: 4px !important;
        }`;

        Insider.dom('<style>').addClass(style).html(customStyle).appendTo('head');
    };

    self.addCustomHtml = () => {
        const { wrapper, custom, container, close, reviewText, moreReview } = classes;
        const moreReviewText = 'See More Reviews';
        const reviewTextValue = $topReview.find(selectors.partnerReviewText).text()
            .substr(0, 27).split(' ').slice(0, -1).join(' ');

        const customHtml =
        `<div class="${ wrapper } ${ custom }">
            <div class="${ container }">
                <button class="${ close }">
                    <div>x</div>
                </button>
                <div class="${ reviewText }">
                    <div>"${ reviewTextValue }"...</div>
                </div>
                <div class="${ moreReview }">
                    <div>${ moreReviewText }</div>
                </div>
            </div>
        </div>`;

        Insider.dom(selectors.partnerProductReviewSection).after(customHtml);
    };

    self.appendVariationHtml = () => {
        const { title, stars } = classes;
        const { partnerReviewTitle, partnerReviewStars, close } = selectors;
        const isFirstVariation = (variationId === (Insider.campaign.getVariationsByBuilderId(builderId)[0] || {}).vi);

        if (isFirstVariation) {
            const reviewTitle = $topReview.find(partnerReviewTitle).text();
            const titleHtml = `<div class="${ title }">${ reviewTitle }</div>`;

            Insider.dom(close).after(titleHtml);
        } else {
            const $starsRating = $topReview.find(partnerReviewStars);

            if ($starsRating.exists()) {
                const starsHtml = `<div class="${ stars }">${ $starsRating.nodes[0].outerHTML }</div>`;

                Insider.dom(close).after(starsHtml);
            }
        }
    };

    self.setEvents = () => {
        const { moreReview, partnerReviewContainer, close } = selectors;
        const eventType = isDesktop ? 'click' : 'touchend';

        Insider.eventManager.once(`${ eventType }.more:text:${ variationId }`, moreReview, () => {
            if (Insider.dom(partnerReviewContainer).exists()) {
                window.scrollTo(0, (Insider.dom(partnerReviewContainer).offset().top));
            }
        });

        Insider.eventManager.once(`${ eventType }.close:button:${ variationId }`, close, () => {
            setTimeout(() => {
                self.reset();
            }, 500);
        });

        if (!isDesktop) {
            Insider.eventManager.once(`orientationchange.landscape:mode:${ variationId }`, window, () => {
                setTimeout(() => {
                    self.init();
                }, 250);
            });
        }
    };

    self.showCampaign = () => {
        if (!isShown) {
            Insider.campaign.custom.show(variationId);

            isShown = true;
        }
    };

    self.init();
})({});

false;
/* OPT-125435 END */