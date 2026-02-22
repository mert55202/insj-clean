/* OPT-103258 START */
(function (self) {
    'use strict';

    var builderId = 593;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var classes = {
        badge: 'ins-badge-' + variationId,
        style: 'ins-custom-style-' + variationId,
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.init = function () {
        self.reset();
        self.setCSS();
        self.buildHTML();
    };

    self.reset = function () {
        Insider.dom(selectors.badge + ',  ' + selectors.style).remove();
    };

    self.setCSS = function () {
        var styleText =
        selectors.badge + ' {' +
            'width: 35px;' +
            'position: absolute;' +
            'top: 0;' +
            'right: 0;' +
            'z-index: 6;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.getCurrentProductsOnPage = function () {
        var productIdsOnPage = Insider.dom('.css-19qfvzb-new-product-thumb__product-code')
            .text().substr(5).split('Cód. ');
        var currentProductIds = [
            '91828982', '91949130', '89827885', '87553802', '89750724', '91003794',
            '91003801', '91041496', '91041503', '91055454', '91055440', '91055433',
            '91055426', '91706265', '91706272', '91706286', '91706293', '91706300',
            '91706314', '89900244', '89900251', '89900230', '90944294', '90944301',
            '90944336', '90944273', '90944315', '91916391', '91916314', '91916475',
            '91916594', '91916433', '91916356', '91916636', '91916510', '91916671',
            '91076951', '90352304', '91805756', '91805805', '91805812', '90623225',
            '91940471', '91940464', '91940415', '91940401', '91940443', '91940436',
            '91940450', '91940443', '89395180', '89395194', '91064876', '90351730',
            '90351744', '90734434', '91097993', '91071176', '89933963', '89834430',
            '90875155', '90401402', '91063700', '89825036', '90711124', '89612061',
            '89612040', '90648250', '90648264', '90648271', '91710451', '91837816',
            '91837802', '90762014', '90762021', '89739132', '89739125', '89727876',
            '90602694', '90602666', '89727862', '90757394', '90757380', '90757401',
            '90991880', '90757373', '89707016', '90660724', '90660710', '89739174',
            '90602806', '86582202', '91810166', '90426532', '90426546', '90426525',
            '89663861', '91065303', '91065310', '90001184', '90001205', '87759924',
            '90248501', '90248536', '90248473', '90248515', '90248494', '90248543',
            '90248480', '90248522', '91934766', '91917105', '89900916', '90233332',
            '85138284', '85137640', '90944833', '91849891', '91850115', '91850122',
            '91850024', '91849863', '90705482', '90705496', '90705503', '90705461',
            '90705475', '89810182', '89810175', '89810203', '89810196', '90907131',
            '90861211', '90861225', '91056196', '91812315', '90884696', '90884710',
            '90884780', '90884703', '90884724', '90884794', '89548935', '89601183',
            '91020650', '91020643', '90392652', '89596010', '89595996', '90392701',
            '91044954', '91045003', '91044940', '91044996', '90376356', '89758025',
            '89758011', '89817714', '91044933', '91044982', '90376370', '90376426',
            '89758046', '89758053', '91044961', '91045010', '91044975', '91045024',
            '91045052', '91045045', '90376461', '89758032', '91045031', '90376482',
            '89758060', '91045066', '91045073', '89811043', '89844622', '87164756',
            '90967450', '90967380', '90826995', '90827002', '90826953', '90826960',
            '90826974', '90826981', '90827023', '90827016', '88489471', '90067194',
            '89442605', '89968186', '87321941', '90119680'
        ];

        var keysOfCurrentProductIdsOnPage = Object.keys(productIdsOnPage).filter(function (key) {
            return currentProductIds.indexOf(productIdsOnPage[key]) > -1;
        });

        return keysOfCurrentProductIdsOnPage;
    };

    self.buildHTML = function () {
        var keysOfProductIdsOnPage = self.getCurrentProductsOnPage();
        var imageLink = 'https://image.useinsider.com/leroymerlinbr/1096/QDIrhmCtJvcNPiyU6uum1666055302.png';
        var badgeHtml = '<img class="' + classes.badge + '" src="' + imageLink + '">';

        if (keysOfProductIdsOnPage.length !== 0) {
            Insider.campaign.custom.show(variationId);

            if (!Insider.campaign.isControlGroup(variationId)) {
                keysOfProductIdsOnPage.forEach(function (key) {
                    Insider.dom('.e19md6no3').nodes[key].insertAdjacentHTML('beforeend', badgeHtml);
                });
            }
        }
    };

    self.init();
})({});

false;
/* OPT-103258 END */