/* eslint-disable strict */
/* OPT-52510 Start */
var builderId = 127;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var frameSelector = '.sp-fancybox-wrap-' + variationId + ' iframe';
var styleHtml = '' +
    '<style class="ins-free-style">' +
    '@font-face {' +
    '  font-family: "Baskerville-Italic";' +
    '  src: url("https://cdn-sp.s3-eu-west-1.amazonaws.com/fonts/bookblock/BaskervilleItalicBT.ttf");' +
    '}' +
    '@font-face {' +
    '  font-family: "Brown-Regular";' +
    '  src: url("https://cdn-sp.s3-eu-west-1.amazonaws.com/fonts/bookblock/brown-regular.ttf");' +
    '}' +
    '.baskerville-italic {' +
    '   font-family: "Baskerville-Italic" !important;' +
    '}' +
    '.brown-regular {' +
    '   font-family: "Brown-Regular" !important;' +
    '}' +
    '.valentines-delivery {' +
    '   padding-left: 0px !important;' +
    '   letter-spacing: 1px !important;' +
    '}' +
    '.countdown-5210 {' +
    '   letter-spacing: 5px !important;' +
    '}' +
    '.dashed-border {' +
    '   border: dashed #ac4c3a;' +
    '}' +
    '</style>';

Insider.fns.onElementLoaded(frameSelector, function () {
    Insider.dom(frameSelector).css('position', 'fixed');
    var iframe = document.querySelector(frameSelector);

    iframe.addEventListener('load', function () {
        Insider.dom(frameSelector).getNode(0).$pm({
            message: {
                callback: function (style) {
                    setTimeout(function () {
                        $('head').append(style);

                        $('#text-1612879350187').addClass('valentines-delivery baskerville-italic');
                        $('#countdown-1612879469167').addClass('countdown-5210 brown-regular');
                        $('#text-1612879883983').addClass('baskerville-italic');
                        $('#text-1612880124225').addClass('brown-regular');
                        $('#text-1612880335516').addClass('baskerville-italic');
                        $('#text-1612880398408').addClass('dashed-border brown-regular');

                        sQuery('#question-group-form, #link-image-1612880041143').click(function () {
                            postMessageToWindow(function () {
                                window.location.href = 'https://www.bookblock.com/product/sassy-valentine';
                            });
                        });
                    }, 1000);
                },
                data: styleHtml,
            },
            success: function () {
            },
        });
    });

}).listen();

true;
/* OPT-52510 End */
/* OPT-52510 Start */
var builderId = 128;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

Insider.dom('.ins-content-wrapper-' + variationId).addClass('sp-custom-' + variationId + '-1');
Insider.eventManager.once('click.ins:content:wrapper:' + variationId, '.ins-content-wrapper-' + variationId, function () {
    console.log('click wrapper');
    Insider.fns.assign('https://www.bookblock.com/product/sassy-valentine');
});
/* OPT-52510 End */

Insider.dom('.sp-fancybox-iframe-2752').getNode(0).$pm({
    message: {
        callback: function (style) {
            sQuery('#editable-text-1454703450633').prepend('<span class="ins-customer-name">ho');
        },
        data: {},
    },
    success: function () {
    },
});