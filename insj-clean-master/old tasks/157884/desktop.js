/* OPT-129899 START */
(function (self) {
    'use strict ';
    /* ZEN-163354 START */

    const giftSetSKUs = {
        1304421: ['989412'],
        1239545: ['1048219'],
        1239559: ['1121425'],
        1239552: ['1121411'],
        1304470: ['1158700'],
        1308747: ['870349'],
        1240539: ['412178'],
        1239496: ['507476'],
        1307767: ['638439'],
        1307753: ['1134046'],
        1305352: ['1173052'],
        1305359: ['1017328'],
        1307809: ['13926'],
        1307816: ['1137840'],
        1305324: ['1260846'],
        1305807: ['18927'],
        1304456: ['1067469'],
        1304771: ['1132730'],
        1304442: ['1254504'],
        1305786: ['1198210'],
        1266705: ['10528'],
        1266719: ['32337'],
        1308565: ['380979'],
        1304904: ['1090394'],
        1306094: ['892231'],
        1304932: ['1286403'],
        1304953: ['1036704'],
        1304827: ['1175936'],
        1305002: ['253187'],
        1304911: ['1042402'],
        1305639: ['1047435'],
        1305156: ['703105'],
        1305163: ['1041247'],
        1305632: ['1260244'],
        1305548: ['284372'],
        1266740: ['992205'],
        1266775: ['992275'],
        1267097: ['1156544'],
        1267202: ['1166960'],
        1267209: ['1246321'],
        1306171: ['300983'],
        1267293: ['1186296'],
        1306178: ['617138'],
        1304757: ['185637'],
        1263821: ['831149'],
        1241078: ['1175551'],
        1174655: ['1118030'],
        1183489: ['1051138'],
        1122118: ['1114509'],
        1162704: ['1070283'],
        1253405: ['977876'],
        1253412: ['664549'],
        1253419: ['664556'],
        1253433: ['664563'],
        1253440: ['977869'],
        1256317: ['1174144'],
        1253300: ['528532'],
        1264157: ['1153044'],
        1269071: ['1196418'],
        1268777: ['1129664'],
        1266607: ['1292969'],
        1266614: ['1293004'],
        1266915: ['1195277'],
        1265095: ['1090387'],
        1265088: ['1258102'],
        1263492: ['380979'],
        1276624: ['1197223'],
        1276624: ['10051'],
        1261777: ['1088070'],
        1274062: ['1151224'],
        1277205: ['1254980'],
        1267125: ['1106956'],
        1267195: ['1162837'],
        1263569: ['1067469'],
        1263380: ['25409'],
        1263401: ['762514'],
        1239664: ['837036'],
        1239671: ['937514'],
        1182509: ['1175551'],
        1272550: ['1137875'],
        1264941: ['1179709'],
        1272802: ['1020065'],
        1268833: ['963428'],
        1264843: ['1036732'],
        1266992: ['593219'],
        1269204: ['1134046'],
        1267265: ['1280061'],
        1267272: ['1188284'],
        1273992: ['572492'],
        1195473: ['321360'],
        1264997: ['1136083'],
        1265032: ['1193128'],
        1267286: ['300983'],
        1262302: ['412178'],
        1239615: ['1239650'],
        1239608: ['1239629'],
    };
    /* ZEN-163354 END */
    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 2217 : 2218; /* ZEN-163354 */
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    const labelText = 'Ook beschikbaar als set';

    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        text: `ins-custom-text-${ variationId }`,
        image: `ins-image-${ variationId }`,
        link: `ins-redirect-${ variationId }`,
        goal: ` sp-custom-${ variationId }-1`
    };

    const selectors = Insider.fns.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        /* ZEN-163354 START */
        appendLocation: 'div#swogo-bundle-0',
        variantItem: '.variants-list__item'
        /* ZEN-163354 END */
    });

    const arrowImageUrl = 'https://image.useinsider.com/iciparisxlbe/defaultImageLibrary/arrow-1638963673.png';
    let foundGiftSetSKU;

    /* ZEN-163354 START */
    self.init = function () {
        if (variationId) {
            self.setEvents();
            if (self.findGiftSetSKU()) {
                if (!isControlGroup) {
                    self.reset(); /* OPT-158128 */
                    self.setCSS();
                    self.buildHTML();
                }

                return true;
            } else if (!self.findGiftSetSKU()) {
                Insider.dom(selectors.wrapper).hide();
            }
        }
    };
    /* ZEN-163354 END */

    self.findGiftSetSKU = function () {
        const productId = Insider.systemRules.call('getCurrentProduct').id;

        return Object.keys(giftSetSKUs).some(function (key) {
            return giftSetSKUs[key].some(function (property) {
                if (productId === property) {
                    foundGiftSetSKU = key;

                    return true;
                }
            });
        });
    };

    self.reset = function () {
        Insider.dom(`${ selectors.style }, ${ selectors.wrapper }`).remove();
    };

    self.setCSS = function () {
        const customStyle =
            `${ selectors.wrapper } {` +
            'margin-bottom: 10px;' +
            `}${
                selectors.container } {` +
            'background: #F2F2F2;' +
            'height: 56px;' +
            'display: flex;' +
            'justify-content: space-between;' +
            'align-items: center;' +
            `}${
                selectors.text } {` +
            'font-weight: 400;' +
            'padding: 20px;' +
            'font-size: 14px;' +
            `}${
                selectors.image } {` +
            'height: 15px;' +
            'margin-right: 20px;' +
            'position: relative;' +
            'padding-top: 0px;' +
            'width: auto;' +
            `}${
                selectors.link } {` +
            'color: #000000;' +
            'text-decoration: none;' +
            '}';

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = function () {
        const relatedProductPage = 'https://www.iciparisxl.nl/' + `/p/${ foundGiftSetSKU }`;

        const outerHTML =
            `<div class="${ classes.wrapper }">` +
            `<a class="${ classes.link } ${ classes.goal }" href="${ relatedProductPage }">` +
            `<div class="${ classes.container }">` +
            `<div class="${ classes.text }">${ labelText }</div>` +
            `<img class="${ classes.image }" src="${ arrowImageUrl }">` +
            '</div>' +
            '</a>' +
            '</div>';

        Insider.dom(selectors.appendLocation).before(outerHTML);
    };
    /* ZEN-163354 START */
    self.setEvents = () => {
        Insider.eventManager.once(`click.reinit:variant:${ variationId }`, selectors.variantItem, () => {
            setTimeout(() => {
                self.init();
            }, 1000);
        });
    };
    /* ZEN-163354 END */

    return self.init();
})({});
/* OPT-129899 END */