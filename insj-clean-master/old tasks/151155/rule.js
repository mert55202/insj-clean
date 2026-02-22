/* OPT-151155 START */
((self) => {
    'use strict';

    const isMobile = Insider.browser.isMobile();
    const builderId = isMobile ? 440 : 439;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        starsFirst: '.hidden-xs .m-t-5 .rating.c-pointer',
        starsSecond: '.visible-xs .m-t-5 .rating.c-pointer',
        noReviewBadgeFirst: '.visible-xs .m-t-5 .c-pointer.text-gray',
        noReviewBadgeSecond: '.hidden-xs .m-t-5 .c-pointer.text-gray',
        addToCartButton: '#addbtn'
    });

    self.init = () => {
        if (variationId) {
            const checkReview = Insider.dom(selectors.noReviewBadgeFirst).text() === 'No reviews yet ' ||
            Insider.dom(selectors.noReviewBadgeSecond).text() === 'No reviews yet ';

            if (!Insider.campaign.isControlGroup(variationId) && checkReview) {
                self.reset();
                self.buildCSS();
                self.hideZeroReview();
            }

            self.setEvent();

            return checkReview;
        }
    };

    self.reset = () => {
        const { style, hide } = selectors;

        Insider.dom(style).remove();

        Insider.dom(hide).removeClass(classes.hide);
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.hide } {
            display: none !important;   
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.hideZeroReview = () => {
        const { noReviewBadgeSecond, noReviewBadgeFirst, starsFirst, starsSecond } = selectors;

        Insider.dom(`${ noReviewBadgeFirst }, ${ noReviewBadgeSecond } ,  ${ starsFirst } , ${ starsSecond }`)
            .addClass(classes.hide);
    };

    self.setEvent = () => {
        Insider.eventManager.once(`click.add:to:cart:${ variationId }`, selectors.addToCartButton, () => {
            Insider.utils.opt.sendCustomGoal(builderId, 3, false);
        });
    };

    return self.init();
})({});
/* OPT-151155 END */
