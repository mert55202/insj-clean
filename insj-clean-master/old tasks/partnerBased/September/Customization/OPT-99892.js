/* OPT-76931 START */
(function (self) {
    /* OPT-99892 START */
    'use strict';

    var builderId = 337;
    /* OPT-99892 END */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var productIdsAndYoutubeIds = {
        '1183A844.100': 'eiyhE9cmBVA',
        'D4J2L.9090': '1yy-Ut6Ajx0',
        'D507L.0152': 'gH6T4gmSLuM',
        'D5V2L.9094': '3Ii4oJsn0wc',
        'DL408.0146': '1WRf0amrht8',
        'DL408.0190': 'Q2O8uylSPcY',
        'THL7C2.9399': '5W59cEoCBn4',
        'TH342N.0250': 'MGTSZ5-MKpk',
        'TH6P4N.0142': 'muw7Dn314uQ',
        '1184A049.103': 'zwOOKma0d-A',
        '1183A543.100': 'va2ra4fc73Q',
        '1183A592.200': 'BoT6GrmgUZc',
        '1183A872.200': 'Oy5BIkkZl1E',
        '1183A873.100': 'skc_zqEAJ64',
        '1183A711.001': 'IwbWzvyirl0',
        '1183A360.205': 'frIOnqFXW48',
        '1183A746.750': 'zsfKRywY3Jk',
        '1183A962.100': 'K4kudthvPSM',
        'D3K0N.0143': 'xR1fp0kTcZo',
        'D3K0N.5099': 'j77yOYYe3t0',
        '1184A085.100': 'zw7Qn_LlmSQ',
        '1184A074.100': 'ZAt9q4enBus',
        '1183B391.100': 'hY_YTd7evls',
        'DL409.1659': 'bTwUCyv0zp8',
        '1184A002.100': '8TCTpL_2uuQ',
        '1184A001.100': 'UgTz4s9Eu6s',
        '1183B411.101': 'mCaEjYmezRM',
        '1183A841.100': 'Bhx507p4ems',
        '1183A651.105': 'n17NeGZDBAc',
        'D5K2Y.0190': 'oeVaoCA1GXI',
        '1184A022.100': 'fPYWI_xIXOo',
        '1183A803.101': '5ph70LHyRhU',
        '1183B403.100': 'vFrjWUeBxTs',
        '1184A075.101': 'N2JRiWArjRc',
        '1183A568.100': 'TqkK7s9CYA0',
        '1184A086.100': 'F8zC1jDyv3g',
        '1184A083.100': 'rTw-vy68bb4',
        '1183B397.100': 'IWM88WFHuj8',
        '1183A194.100': 'ZjseZBMjlww',
        '1183A355.002': 'bHLojtj9fnI',
        '1183A559.101': 'Aaby0hcOdhk',
        '1183A812.100': 'Ee986onSEJk',
        '1183A396.100': 'ePC6x7GsH7Y',
        '1183A531.100': '9KHt2lduToM',
        '1183A806.001': 'DT0tGLCFRPc',
        '1183A815.100': 'S7tzGxy9LU0',
        '1183A206.100': '1dLDpnZZCQg'
    };

    self.init = function () {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.buildHtml();
        }
    };

    self.reset = function () {
        Insider.dom('.ins-youtube-wrapper-' + variationId).remove();
    };

    self.buildHtml = function () {
        var currentId = (Insider.dom('.product.attribute.sku').text().split('.')[0] + '.' +
            Insider.dom('.product.attribute.sku').text().split('.')[1]).replace(' Style #:  ', '');
        var youTubeId = productIdsAndYoutubeIds[currentId];
        /* OPT-99892 START */
        var buildVideoHtml =
            '<div class="ins-youtube-wrapper-' + variationId + '" style="text-align: center">' +
                '<div class="fotorama__nav__frame fotorama__nav__frame--thumb" tabindex="0" role="button" data-gallery-role="nav-frame" data-nav-type="thumb" style="width: 1px;">' +
                    '<div class="fotorama__thumb fotorama_vertical_ratio fotorama__loaded fotorama__loaded--img">' +
                        '<iframe src="https://www.youtube.com/embed/' + youTubeId +
                        '?autoplay=1&mute=1&modestbranding=1&controls=0&rel=0&loop=1&playlist=' + youTubeId + '" ' +
                        'title="YouTube video player" frameborder="0" style="width: 36vw !important; height: 27vw !important">' +
                        '</iframe>' +
                    '</div>' +
                '</div>' +
            '</div>';
        /* OPT-99892 END */

        if (youTubeId) {
            Insider.dom('.fotorama__nav__shaft').append(buildVideoHtml); /* OPT-99892 */
            Insider.dom('#product-addtocart-button').addClass('sp-custom-' + variationId + '-1');
        }
    };

    self.init();
})({});

true;
/* OPT-76931 END */