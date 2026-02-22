/* OPT-100546 START */
(function (self) {
    'use strict';

    var builderId = 167;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var newProduct = {
        image: 'https://i.shgcdn.com/ec417d4d-8533-4a4e-b190-893685ae662a/-/format/auto/-/preview/3000x3000/-/quality/best/',
        link: 'https://francfranc.com/blogs/feature/2022-autum-winter',
        description: 'AUTUMN / WINTER 2022'
    };

    self.init = function () {
        self.reset();
        self.setChanges();
    };

    self.reset = function () {
        Insider.dom('.ins-custom-style-' + variationId).remove();
    };

    self.setChanges = function () {
        var styleTag = '' +
            '.ins-custom-bacground-' + variationId + ' {' +
                'background-image: url("' + newProduct.image + '") !important;' +
            '}';
        var $replaceElement = Insider.dom('.intro .slick-track > div:nth-of-type(5n+2)');

        $replaceElement.find('.news-primary > a > div').addClass('ins-custom-bacground-' + variationId);
        $replaceElement.find('a').attr('href', newProduct.link).addClass('sp-custom-' + variationId + '-1');
        $replaceElement.find('.news-primary h2').text(newProduct.description);

        Insider.dom('head').append('<style class="ins-custom-style-' + variationId + '">' + styleTag + '</style>');
    };

    self.init();
})({});
/* OPT-100546 END */

/* OPT-100546 START */
var config = {
    builderId: 167,
    image: 'https://i.shgcdn.com/ec417d4d-8533-4a4e-b190-893685ae662a/-/format/auto/-/preview/3000x3000/-/quality/best/',
    link: 'https://francfranc.com/blogs/feature/2022-autum-winter',
    description: 'AUTUMN / WINTER 2022'
};

if (Insider.fns.isFunction(Insider.__external.changeBannerImage100546)) {
    Insider.__external.changeBannerImage100546(config);
} else {
    Insider.logger.log('Insider.__external.changeBannerImage100546 is not a function');
}
/* OPT-100546 END */