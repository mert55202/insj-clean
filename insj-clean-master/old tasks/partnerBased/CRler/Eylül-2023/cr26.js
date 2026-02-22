/* OPT-136532 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 1096 : 1095;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    let isUseScroll = false;
    const readMoreButton = 'Read More';

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        previewWrapper: `ins-preview-wrapper-${ variationId }`,
        close: `ins-close-button-${ variationId }`,
        underline: `ins-underline-${ variationId }`,
        contentRating: `ins-content-rating-${ variationId }`,
        reviewAuthor: `ins-review-author-${ variationId }`,
        content: `ins-content-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        firstFiveRatingStar: '.bv-rating-stars-on.bv-width-from-rating-stats-100:first',
    });

    self.init = () => {
        self.listenScroll();

        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId) && self.checkCountry()) {
                setTimeout(() => {
                    if (!isUseScroll) {
                        self.reset();
                        self.setCSS();
                        self.buildHTML();
                        self.setEvents();
                    }
                }, 5000);
            }
        }
    };

    self.listenScroll = () => {
        window.addEventListener('scroll', () => {
            isUseScroll = true;
        });
    };

    self.checkCountry = () => {
        const country = Insider.dom('#country').val();

        if (country === 'GB' || country === 'ES' || country === 'DE') {
            return true;
        }
    };

    self.reset = () => {
        const { previewWrapper, style } = selectors;

        Insider.dom(`${ previewWrapper }, ${ style }`).remove();
    };

    self.setCSS = () => {
        const { previewWrapper, close, underline, contentRating, reviewAuthor, content } = selectors;

        const deviceCSS = isMobile ? {
            wrapperWidth: '250px',
            wrapperHeight: '61px',
            wrapperBottom: '1%',
        } : {
            wrapperWidth: '250px',
            wrapperHeight: '61px',
            wrapperBottom: '1%',
        };

        const styles = `
            ${ previewWrapper } {
                display: block;
                justify-content: center;
                align-items: center;
                position: fixed;
                right: 5px;
                margin: 0 auto;
                z-index: 1001;
                height: ${ deviceCSS.wrapperHeight };
                width: ${ deviceCSS.wrapperWidth };
                bottom: ${ deviceCSS.wrapperBottom };
                padding-left: 15px;
                border-radius: 10px;
                background-color: white;
                font-size: 12px;
            }
            ${ close } {
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 16px;
                position: absolute;
                right: 10px;
                top: 10px;
                cursor: pointer;
                width: 15px;
                height: 15px;
            }
            ${ previewWrapper } .bv-width-from-rating-stats-100 {
                font-size: 20px!important;
                color: #f3ce6b!important;
            }
            ${ underline } {
                text-decoration: underline;
                cursor: pointer;
            }
            ${ contentRating } {
                display: flex;
                width: 50%;
                font-family: 'BVCustom','times new roman'!important;
                border: none;
            }
            ${ reviewAuthor } {
                display: grid;
                place-items: center;
                font-weight: bolder;
            }
            ${ content } {
                display: flex;
            }
        `;

        Insider.dom('<style>').addClass(classes.style).html(styles).appendTo('head');
    };

    self.buildHTML = () => {
        const { firstFiveRatingStar } = selectors;

        const $firstFiveRatingStars = Insider.dom(firstFiveRatingStar);

        const review = $firstFiveRatingStars.closest('.bv-content-header').find('.bv-content-title').text();
        const contentRatings = $firstFiveRatingStars.closest('.bv-rating-stars-container').html();
        const reviewAuthors = $firstFiveRatingStars.closest('.bv-content-top-review')
            .find('span.bv-author span').html();

        const { previewWrapper, close, underline, goal, contentRating, reviewAuthor, content } = classes;

        const html = `
            <div class="${ previewWrapper } ${ goal }">
                <div class="${ close }">X</div>
                <div class="${ content } ">
                    <div class="${ contentRating } ">${ contentRatings } </div> 
                    <div class="${ reviewAuthor }">- ${ reviewAuthors } </div>
                </div> 
                <div class=""> ${ review } - <span class=" ${ underline }">${ readMoreButton }</span></div>
            </div>
        `;

        Insider.dom('.c-carousel.u-position--relative.u-flex.is-draggable').prepend(html);

        self.setRatingStars();
    };

    self.setRatingStars = () => {
        Insider.dom(`${ selectors.previewWrapper } .bv-rating-stars-off`).remove();
        Insider.dom(`${ selectors.previewWrapper } .bv-off-screen`).remove();
        Insider.dom(`${ selectors.previewWrapper } abbr`).removeAttr('title');
    };

    self.setEvents = () => {
        const { close, underline } = selectors;

        Insider.eventManager.once(`click.read:more:${ variationId }`, underline, () => {
            Insider.dom('html, body').animate({
                scrollTop: Insider.dom('.bv-content-list-container').offset().top
            }, 10);
        });

        Insider.eventManager.once(`click:close:${ variationId }`, close, () => {
            self.reset();
        });
    };

    self.init();
})({});
/* OPT-136532 END */