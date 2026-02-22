/* ZEN-85043 START */
(function (self) {
    'use strict';
    var isMobile = Insider.browser.isMobile();
    const builderId = 424; /* OPT-111400 */
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var eventName = 'click';

    var classes = {
        style: 'ins-custom-style-' + variationId,
        mainWrapper: 'ins-custom-wrapper-' + variationId,
        wrapper: 'ins-custom-content-' + variationId,
        text: 'ins-custom-text-' + variationId,
        goal: 'sp-custom-' + variationId + '-1',
        leftArrow : `ins-left-arrow-${ variationId }`,
        rightArrow : `ins-right-arrow-${ variationId }`
    };
    var defaultFilterLink = '.ShopByCategory .d-flex.wrapper a';
    var defaultFilters = '.ShopByCategory .d-flex.wrapper';

    var selectors = Object.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {});

    self.init = function () {

        if (!isControlGroup) {

            if (variationId === 'c179') { /* OPT-111400 */
                self.reset();
                self.buildCSS();
                Insider.fns.onElementLoaded('.PopularCategories', function () {
                    self.buildHTML();
                    self.setEvents();

                }).listen();
            } else {
                Insider.dom(defaultFilterLink).removeClass(classes.goal).addClass(classes.goal);
            }
        }
    };

    self.reset = function () {
        Insider.dom(selectors.mainWrapper + ', ' + selectors.style).remove();
    };

    self.buildCSS = function () {
        var customStyle =
            ((variationId === 'c179') ? '.d-flex.wrapper.ng-star-inserted {display: none!important;}' : '') + /* OPT-111400 */
            selectors.text + ' {' +
                'display: inline-block;' +
                'width: 100%;' +
                'position: relative;' +
                'top: ' + (isMobile ? '1px;' : '0px;') +
                'right: ' + (isMobile ? '-3px;' : '0px;') +
                'text-align: center;' +
            '}' +
            selectors.mainWrapper + ' {' +
                'display: flex;' +
                'min-width: ' + (isMobile ? '100%;' : '100%;') +
                'overflow: ' + (isMobile ? 'auto !important;' : 'auto;') +
                'height: ' + (isMobile ? '50px;' : 'auto;') +
                'white-space: ' + (isMobile ? 'nowrap !important;' : 'nowrap !important;') +
                'padding-top: ' + (isMobile ? '1px;' : '28px;') +
                'justify-content: ' + (isMobile ? 'space-between;' : 'center;') +
                'margin: auto;' +
                'padding-bottom: ' + (isMobile ? '1px;' : '8px;') +
                (isMobile ? '' : 'flex-wrap: wrap;') +
                'scroll-behavior: smooth;' +
            '}' +
            selectors.wrapper + ' {' +
                'display: inline-block;' +
                'min-width: ' + (isMobile ? '165px;' : '165px;') +
                'margin-right:' + (isMobile ? '10px;' : '15px;') +
                'border: 1px solid #eee;' +
                'border-radius: 5px;' +
                'height: ' +  (isMobile ? '20px;' : '44px;') +
                'font-size: ' + (isMobile ? '12px;' : '14px;') +
                'font-weight: 500;' +
                'text-align: center;' +
                'line-height: 1.14;' +
                'background-color: #FFFFFF;' +
                'color: #161F28;' +
                'letter-spacing: ' + (isMobile ? '0px;' : '.5px;') +
                'text-transform: uppercase;' +
                'padding: ' + (isMobile ? '8px 10px 22px 2px;' : '13px 14px 0 13px;') +
                'margin-bottom: 10px;' +
            '}' +
            selectors.wrapper + ':hover {' +
                'color: #FFFFFF !important;' +
                'background-color: #161F28;' +
            '}' +
            '.ShopByCategory .ng-star-inserted {' +
                'margin-bottom: 10px !important;' +
            '}' +
            /* OPT-111400 START */
            `${ selectors.leftArrow }, ${ selectors.rightArrow } {
                color: #000;
                position: absolute;
                font-size: 25px;
                margin-top: -2px;
                z-index: 99;
                padding: 0 5px;
            }
            ${ selectors.rightArrow } {
                left: 90%;
            }
            ${ selectors.leftArrow } {
                left: 4%;
            }`;
            /* OPT-111400 END */

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.buildHTML = function () {
        var communicationHtml =
            '<div class= "' + classes.mainWrapper + '">' +
                /* OPT-111400 START */
                `<div class="${ classes.leftArrow }">&#60;</div>
                <div class="${ classes.rightArrow }">&#62;</div>` +
                /* OPT-111400 END */
                '<a href="https://www.freedom.com.au/sofas-and-armchairs/c/all-sofas" target= "_top" class="' + classes.wrapper + ' ' + classes.goal + '">' +
                    '<span class="' + classes.text + '">' +
                        'Sofas' + /* OPT-109005 */
                    '</span>' +
                '</a>' +
                '<a href="https://www.freedom.com.au/living-and-dining/c/dining-furniture"  target= "_top" class="' + classes.wrapper + ' ' + classes.goal + '">' +
                    '<span class="' + classes.text + '">' +
                        'Dining Furniture' +
                    '</span>' +
                '</a>' +
                '<a href="https://www.freedom.com.au/living-and-dining/c/living-furniture"  target= "_top" class="' + classes.wrapper + ' ' + classes.goal + '">' +
                    '<span class="' + classes.text + '">' +
                        'Living Furniture' +
                    '</span>' +
                '</a>' +
                '<a href="https://www.freedom.com.au/bedroom/c/bedroom-furniture"  target= "_top" class="' + classes.wrapper + ' ' + classes.goal + '">' +
                    '<span class="' + classes.text + '">' +
                        'Bedroom Furniture' +
                    '</span>' +
                '</a>' +
                '<a href="https://www.freedom.com.au/c/outdoor-furniture"  target= "_top" class="' + classes.wrapper + ' ' + classes.goal + '">' +
                    '<span class="' + classes.text + '">' +
                        'Outdoor Furniture' +
                    '</span>' +
                '</a>' +
                '<a href="https://www.freedom.com.au/mattress/c/mattresses"  target= "_top" class="' + classes.wrapper + ' ' + classes.goal + '">' +
                    '<span class="' + classes.text + '">' +
                        'Mattresses' +
                    '</span>' +
                '</a>' +
                '<a href="https://www.freedom.com.au/sofas-and-armchairs/c/armchairs-and-ottomans"  target= "_top" class="' + classes.wrapper + ' ' + classes.goal + '">' +
                    '<span class="' + classes.text + '">' +
                        'Armchairs & Ottomans' +
                    '</span>' +
                '</a>' +
                '<a href="https://www.freedom.com.au/kids/c/kids-furniture"  target= "_top" class="' + classes.wrapper + ' ' + classes.goal + '">' +
                    '<span class="' + classes.text + '">' +
                        'Kids Furniture' +
                    '</span>' +
                '</a>' +
                '<a href="https://www.freedom.com.au/storage/c/storage-furniture"  target= "_top" class="' + classes.wrapper + ' ' + classes.goal + '">' +
                    '<span class="' + classes.text + '">' +
                        'Storage Furniture' +
                    '</span>' +
                '</a>' +
            '</div>';

        Insider.dom('.PopularCategories').append(communicationHtml);
    };

    self.setEvents = function () {
        Insider.eventManager.once(eventName + '.button:' + variationId, selectors.wrapper, function (event) {
            if ((((Insider.dom(event.target).nodes[0] || []).classList)[0]) === classes.wrapper) {
                (Insider.dom(event.target).css({
                    'background-color': '#161F28',
                    'color': '#FFFFFF',
                    'border': '1px solid #161F28'
                }));
            } else if ((Insider.dom(event.target).nodes[0] || []).className === classes.text) {
                (Insider.dom(event.target.parentElement).css({
                    'background-color': '#161F28',
                    'color': '#FFFFFF',
                    'border': '1px solid #161F28'
                }));
            }
        });
        /* OPT-107991 START */
        Insider.eventManager.once(`click.nav:left:${ variationId }`, selectors.leftArrow, () => {
            Insider.dom(selectors.mainWrapper).nodes[0].scrollLeft -= 176;
        });

        Insider.eventManager.once(`click.nav:right:${ variationId }`, selectors.rightArrow, () => {
            Insider.dom(selectors.mainWrapper).nodes[0].scrollLeft += 176;
        });
        /* OPT-107991 END */
    };

    self.init();
})({});

true;
