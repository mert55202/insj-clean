/* OPT-106304 START */
(function (self) {
    'use strict';

    var builderId = 1312;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var promotions = [
        {
          link: 'https://www.colins.ru/c/products-1',
            image: 'https://image.useinsider.com/colinstr/defaultImageLibrary/Kampanya_Mobile_405x215_KULLANILAN-1702556802.png',
          },
        {
          link: 'https://www.colins.ru/c/aksessuar-55',
            image: 'https://image.useinsider.com/colinstr/defaultImageLibrary/Kampanya_Mobile_405x215_KULLANILAN_RU-1702015075.png',
          },
        {
          link: 'https://www.colins.ru/c/campaign-products-676',
            image: 'https://image.useinsider.com/colinsru/defaultImageLibrary/415x215m-1692959003.png',
          },
        {
          link: 'https://www.colins.ru/c/products-1?specs=731,701',
            image: 'https://image.useinsider.com/colinsru/defaultImageLibrary/415x215j-1692958994.png'
          },        
            ];
          
    var classes = {
        wrapper: 'ins-wrapper-' + variationId,
        titleContainer: 'ins-title-wrapper-' + variationId,
        promotionsContainer: 'ins-promotions-wrapper-' + variationId,
        textContainer: 'ins-text-container-' + variationId,
        arrowIcon: 'ins-arrow-icon-' + variationId,
        contentContainer: 'ins-content-wrapper-' + variationId,
        promotionContent: 'ins-promotion-' + variationId,
        image: 'ins-promotion-image-' + variationId,
        campaignText: 'ins-campaign-text-' + variationId,
        button: 'ins-button-' + variationId,
        wrapperClosed: 'ins-closed-' + variationId,
        arrowTurned: 'ins-down-' + variationId,
        minus: 'ins-minus-' + variationId,
        plus: 'ins-plus-' + variationId,
        goal: 'sp-custom-' + variationId,
        style: 'ins-custom-styles-' + variationId,
    };

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    self.init = function () {
        if (variationId) { /* OPT-145878 */
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setCss();
                self.buildHtml();
                self.setEvents();
            }

            return true; /* OPT-145878 */
        }
    };

    self.reset = function () {
        Insider.dom(selectors.wrapper + ', ' + selectors.style).remove();
    };

    self.setCss = function () {
        var style =
            selectors.wrapper + ' {' +
            'left: 0;' +
            'right: 0;' +
            'position: fixed;' +
            'bottom: 0px !important;' + /* OPT-145878 */
            'width: 100%;' +
            'transition: 150ms all;' +
            'z-index: 8;' + /* ZEN-86297 */
            '}' +
            selectors.wrapperClosed + ' {' +
            'display: none !important;' + /* OPT-145878 */
            '}' +
            selectors.titleContainer + ' {' +
            'background: #000;' +
            'color: #fff;' +
            'display: flex;' +
            'justify-content: space-between;' +
            'padding: 12px 18px;' +
            'min-height: 52px;' +
            'align-items: center;' +
            'margin: auto;' +
            'cursor: pointer;' +
            'border-radius: 10px 10px 0 0;' +
            '}' +
            selectors.contentContainer + ' {' +
            'background-color: #fff;' +
            'padding: 14px;' +
            '}' +
            selectors.textContainer + ' {' +
            'display: flex;' +
            'column-gap: 10px;' +
            'padding-top: 5px;' +
            '}' +
            selectors.promotionsContainer + ' {' +
            'width: 240;' + /* ZEN-95320 */
            'overflow-x: scroll;' +
            'display: flex;' +
            'justify-content: flex-start;' +
            'max-width: 1000px;' +
            'gap: 5px;' +
            '}' +
            selectors.promotionsContainer + '::-webkit-scrollbar {' +
            'display: none;' +
            '}' +
            selectors.promotionContent + ' {' +
            /* OPT-145878 START */
            'height: 182px;' +
            'width: 253px;' +
            /* OPT-145878 END */
            'border: 1px solid #a1a1a1;' +
            'flex-shrink: 0;' +
            'display: flex;' +
            'align-items: flex-start;' +
            'position: relative;' +
            '}' +
            selectors.image + ' {' +
            'width: 100%;' +
            'object-fit: contain;' +
            '}' +
            selectors.link + ' {' +
            'flex-direction: column;' +
            'display: flex;' +
            'justify-content: space-between;' +
            'height: 100%;' +
            'line-height: 35px;' +
            '}' +
            selectors.campaignText + ' {' +
            'margin: 0;' +
            '}' +
            selectors.arrowIcon + ' {' +
            'font-size: 1.5rem;' +
            'transition: 0.5s;' +
            'margin-bottom: -9px;' +
            '}' +
            selectors.minus + ' {' +
            'display: none;' +
            '}' +
            selectors.arrowTurned + ' {' +
            'transform: rotateZ(180deg);' +
            'margin-bottom: 6px;' +
            '}' +
            selectors.button + ' {' +
            'background-color: #fff;' +
            'border: 1px solid #a1a1a1;' +
            'font-size: 14px;' +
            'letter-spacing: 1.75px;' +
            'text-align: center;' +
            'line-height: 36px;' +
            'margin: 6px;' +
            '}' +
            `@media only screen and (orientation:landscape) {
                ${ selectors.promotionContent } {
                    height: 145px;
                }
            }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        var promotionsHtml = '';

        promotions.forEach(function (promotion) {
            promotionsHtml +=
                '<div class="' + classes.promotionContent + '">' +
                '<a href="' + promotion.link + '">' +
                '<img class="' + classes.image + '" src="' + promotion.image + '">' +
                '<div class="' + classes.button + '">Начать покупку</div>' +
                '</a>' +
                '</div>';
        });

        var campaignPromotionsHtml =
            '<div class="' + classes.wrapper + '">' +
            '<div class="' + classes.titleContainer + ' ' + classes.goal + '">' +
            '<div class="' + classes.textContainer + '">' +
            '<h5 class="' + classes.campaignText + '">А к ц и и </h5>' +
            '<h5 class="' + classes.plus + '">+</h5>' +
            '<h5 class="' + classes.minus + '">-</h5>' +
            '</div>' +
            '<h5 class="' + classes.arrowIcon + '">&#8963;</h5>' +
            '</div>' +
            '<div class="' + classes.contentContainer + '">' +
            '<div class="' + classes.promotionsContainer + '">' + promotionsHtml + '</div>' +
            '</div>' +
            '</div>';

        Insider.dom('body').append(campaignPromotionsHtml);
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.open:campaign:' + variationId, selectors.titleContainer, function () {
            Insider.dom(selectors.contentContainer).toggleClass(classes.wrapperClosed); /* OPT-145878 */
            Insider.dom(selectors.arrowIcon).toggleClass(classes.arrowTurned);
            Insider.dom(selectors.plus).toggle();
            Insider.dom(selectors.minus).toggle();
        });
    };

    return self.init(); /* OPT-145878 */
})({});
/* OPT-106304 END */