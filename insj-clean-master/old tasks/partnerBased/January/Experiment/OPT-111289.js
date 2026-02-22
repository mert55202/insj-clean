/* OPT-111289 START */
(function (self) {
    'use strict';

    var isMobile = Insider.browser.isMobile();
    var builderId = isMobile ? 9772 : 9771;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    var storageName = 'ins-applied-filter-counters-opt-111289';
    var storageData = Insider.storage.localStorage.get('ins-applied-filter-counters-opt-111289') || [];

    var classes = {
        appliedFilter: 'applied-filters__applied-filter',
        overlay: 'ins-overlay-' + variationId,
        join: 'sp-custom-' + variationId,
        style: 'ins-custom-style-' + variationId
    };

    var selectors = Object.keys(classes).reduce(function (accumulator, key) {
        accumulator[key] = '.' + classes[key];

        return accumulator;
    }, {});

    self.setAppliedFilterToStorage = function () {
        var appliedFilterTitle = '';
        var appliedFilterValue = '';
        var isThereSameFilter = false;

        var observer = new MutationObserver(function (mutations) {
            console.log(mutations);
            mutations.forEach(function (mutation) {
                if ((mutation.addedNodes[0] || {}).className === 'applied-filters__applied-filter') {
                    appliedFilterTitle = mutation.addedNodes[0].children[0].innerText || '';
                    appliedFilterValue = mutation.addedNodes[0].children[1].innerText || '';
                    console.log('-------------------------------------------------------------');
                    console.log(mutation);
                    console.log('-------------------------------------------------------------');
                    console.log(appliedFilterTitle, appliedFilterValue);
                    console.log('-------------------------------------------------------------');
                    isThereSameFilter = storageData.some(function (appliedFilter, index) {
                        if (appliedFilter.value === appliedFilterValue) {
                            storageData[index].counter++;

                            return true;
                        }
                    });

                    if (!isThereSameFilter) {
                        storageData.push({
                            title: appliedFilterTitle,
                            value: appliedFilterValue,
                            counter: 1
                        });
                    }

                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: storageData
                    });
                } else if ((mutation.addedNodes[0] || {}).className === 'applied-filters') {
                    appliedFilterTitle = Insider.dom('.applied-filters__filter').text();
                    appliedFilterValue = Insider.dom('.applied-filters__value').text();
                    isThereSameFilter = storageData.some(function (appliedFilter, index) {
                        if (appliedFilter.value === appliedFilterValue) {
                            storageData[index].counter++;

                            return true;
                        }
                    });

                    if (!isThereSameFilter) {
                        storageData.push({
                            title: appliedFilterTitle,
                            value: appliedFilterValue,
                            counter: 1
                        });
                    }

                    Insider.storage.localStorage.set({
                        name: storageName,
                        value: storageData
                    });
                }
            });
        });

        observer.observe(Insider.dom('.desktop-filter-area').nodes[0],
            {
                attributes: false,
                childList: true,
                characterData: false,
                subtree: true
            });
    };

    self.init = function () {
        self.reset();
        self.buildHTML();
        self.setCSS();
        self.setEvents();
    };

    self.reset = function () {
        Insider.dom(selectors.overlay + ', ' + selectors.style).remove();
    };

    self.setCSS = function () {
        var styleText =
        selectors.overlay + ' {' +
            'background-color: rgba(0,0,0,0.6);' +
            'display: flex;' +
            'justify-content: center;' +
            'width: 100%;' +
            'height: 100%;' +
            'position: fixed;' +
            'z-index: 9999999;' +
            'top: 0px;' +
            'left: 0px;' +
        '}' +
        selectors.container + ' {' +
            'background-color: white;' +
            'position: absolute;' +
            'width: 632px;' +
            'height: 324px;' +
            'border: 0px none rgb(51, 51, 51);' +
            'box-shadow: rgba(0, 0, 0, 0.5) 0px 0px 3px 1px;' +
            'background-size: cover;' +
            'display: flex;' +
            'justify-content: center;' +
            'font-family: Roboto, sans-serif;' +
            'padding-top: 25px;' +
        '}' +
        selectors.title + ' {' +
            'font-size: 22px;' +
            'color: rgb(215, 10, 83);' +
            'margin-bottom: 15px;' +
            'font-weight: bold;' +
        '}' +
        selectors.description + ' {' +
            'text-align: center;' +
            'width: 410px;' +
            'font-size: 16px;' +
            'line-height: 18px;' +
            'color: #333;' +
        '}' +
        selectors.contentBody + ' {' +
            'display: flex;' +
        '}' +
        selectors.contentImage + ' {' +
            'width: 393px;' +
            'height: 214px;' +
            'position: absolute;' +
            'left: 10px;' +
            'margin-top: 3px;' +
        '}' +
        selectors.buttonsContainer + ' {' +
            'position: absolute;' +
            'right: 53px;' +
            'top: 155px;' +
            'display: flex;' +
            'flex-direction: column;' +
            'float: right;' +
        '}' +
        selectors.popupButtons + ' {' +
            'cursor: pointer;' +
            'height: 56px;' +
            'width: 220px;' +
            'border-radius: 3px;' +
            'text-decoration: none;' +
            'color: white;' +
            'display: flex;' +
            'justify-content: center;' +
            'align-items: center;' +
        '}' +
        selectors.popupButtons + ':hover {' +
            'color: white;' +
            'text-decoration: none;' +
        '}' +
        selectors.goToCartButton + ' {' +
            'background-color: rgb(45, 179, 42);' +
            'margin-bottom: 13px;' +
        '}' +
        selectors.stayOnPageButton + ' {' +
            'background-color: rgb(122, 168, 171);' +
        '}' +
        selectors.closeButton + ' {' +
            'position: absolute;' +
            'top: 15px;' +
            'right: 20px;' +
            'cursor: pointer;' +
            'color: rgb(148, 151, 154);' +
            'font-size: 26px;' +
            'font-weight: 900;' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = function () {
        var htmlText =
        '<div class="' + classes.overlay + '">' +
            '<div class="' + classes.container + ' ' + classes.join + '">' +
                '<div>' +
                    '<div class="' + classes.title + '">Let op, er zit nog iets in je winkelwagen.</div>' +
                    '<div class="' + classes.description + '">' +
                        'Je bent er bijna. Profiteer nu nog van hoge kortingen. Bestel en wij sturen het direct naar je toe.' +
                    '</div>' +
                    '<div class="' + classes.contentBody + '">' +
                        '<img class="' + classes.contentImage + '" ' +
                            'src="https://image.useinsider.com/verfwinkelnl/35/kIq5QtFBCGWZstHj34Ds1668521560.png">' +
                        '<div class="' + classes.buttonsContainer + '">' +
                            '<a class="' + classes.popupButtons + ' ' + classes.goToCartButton + '" ' +
                                'href="https://www.verfwinkel.nl/checkout/cart/">Ga door naar afrekenen</a>' +
                            '<a class="' + classes.popupButtons + ' ' + classes.stayOnPageButton + '">' +
                                'Verder winkelen</a>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="' + classes.closeButton + '">✕</div>' +
            '</div>' +
        '</div>';

        Insider.dom('body').append(htmlText);
    };

    self.sendGoal = function (goalId) {
        if (typeof Insider.__external.sendCustomGoal === 'function') {
            Insider.__external.sendCustomGoal(builderId, goalId, true);
        } else {
            Insider.logger.log('sendCustomGoal is not a function');
        }
    };

    self.setPopupDoneInfo = function () {
        Insider.storage.session.set({
            name: 'ins-pop-up-done-opt-107107',
            value: true,
        });
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.close:click:' + variationId, window, function (event) {
            if (event.target === Insider.dom(selectors.closeButton).nodes[0]
                || event.target === Insider.dom(selectors.overlay).nodes[0]) {
                self.sendGoal(6);
                self.setPopupDoneInfo();
                self.reset();
            }
        });

        Insider.eventManager.once('click.stay:on:page:' + variationId, selectors.stayOnPageButton, function () {
            self.sendGoal(7);
            self.setPopupDoneInfo();
            self.reset();
        });

        Insider.eventManager.once('click.go:cart:page:' + variationId, selectors.goToCartButton, function () {
            self.setPopupDoneInfo();
        });
    };

    self.init();
})({});

false;
/* OPT-111289 END */