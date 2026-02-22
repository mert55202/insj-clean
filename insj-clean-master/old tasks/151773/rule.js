/* OPT-151773 START */
((self) => {
    'use strict';

    const builderId = 2469;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    const config = {
        commentButtonText: 'Yorum Yap Para Puan Kazan'
    };

    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        starCount: '.star-count',
        productStars: '.listProductStar',
        nameButton: '.name-bottom',
        addCommentButton: '.add-comment',
        arrowImage: '.add-comment img:first',
        commentTab: '#commentTab',
    });

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.buildCSS();
                self.hideZeroReview();
            }

            return true;
        }
    };

    self.reset = () => {
        const { style, hide } = selectors;
        const { goal, hide: hideClass } = classes;

        Insider.dom(style).remove();

        Insider.dom(hide).removeClass(`${ hideClass }, ${ goal }`);
    };

    self.buildCSS = () => {
        const customStyle =
        `${ selectors.hide } {
            display: none !important;   
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.hideZeroReview = () => {
        const { productStars, nameButton, addCommentButton, arrowImage, starCount, commentTab } = selectors;
        const { hide, goal } = classes;
        const commentTabText = Insider.dom(commentTab).text();

        Insider.dom(starCount).accessNodes(($element) => {
            const reviewText = Insider.dom($element).text();

            if (reviewText === '(0)' || reviewText === '(0 Değerlendirme)') {
                const $image = Insider.dom($element).closest(nameButton).find(arrowImage).clone();

                Insider.dom($element).closest(productStars).addClass(hide);
                Insider.dom($element).closest(nameButton).find(addCommentButton)
                    .text(config.commentButtonText).append($image).addClass(goal);
            }
        });

        if (Insider.systemRules.call('isOnProductPage') && commentTabText === '\nYorumlar(0)\n') {
            Insider.dom(commentTab.replace('(0)', '')).text('Yorumlar');

        }
    };

    return self.init();
})({});

/* OPT-151773 END */