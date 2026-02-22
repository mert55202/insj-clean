/* OPT-135450 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 175 : 176;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = 'ins-searched-destination-country-135450';
    const storageData = Insider.storage.localStorage.get(storageName) || '';
    const isCardPaymentPage = Insider.fns.hasParameter('/payment');
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    let isShown = false;

    const htmlConfig = {
        en_US: {
            switchNames: ['Armenia', 'Russia', 'International cards'],
            title: 'Card Country',
            visibleCardIndexes: [[0, 1], [2, 3], [0]],
        },
        en_ME: {
            switchNames: ['Հայաստան', 'Ռուսաստան', 'Միջազգային քարտեր'],
            title: 'Քարտը թողարկող երկիրը',
            visibleCardIndexes: [[0, 1], [2, 3], [0]],
        },
        ru_RU: {
            switchNames: ['Армения', 'Россия', 'Международные карты'],
            title: 'Страна выпуска карты',
            visibleCardIndexes: [[0, 1], [2, 3], [0]],
        },
    }[Insider.systemRules.call('getLang')];

    const classes = {
        wrapper: `ins-custom-wrapper-${ variationId }`,
        titleArea: `ins-title-area-${ variationId }`,
        buttonWrapper: `ins-button-wrapper-${ variationId }`,
        switchButton: `ins-switch-button-${ variationId }`,
        selected: `ins-selected-button-${ variationId }`,
        hide: `ins-hide-${ variationId }`,
        goal: `sp-custom-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
    };

    const selectors = Insider.fns.keys(classes).reduce((accumulator, key) => {
        accumulator[key] = `.${ classes[key] }`;

        return accumulator;
    }, {
        destinationCountryItem: isDesktop ? '.form_flying_from .airport_list.countries .countryitem' :
            '.form_flying_from .airportoption',
        highlight: '.form_flying_from .airport_list.countries .countryitem.highlight',
        destinationSearchCountryItem: '.form_flying_from .airport-list li',
        country: '.country-name',
        paymentOptions: isDesktop ? '.payment-options' : '.payment-option-div',
        paymentOption: isDesktop ?
            '.payment-options [ng-repeat="payOption in paymentCtrl.paymentOption"]:not(:contains(Later))' :
            '.payment-option-div .payment-logo:not(:contains(Later))',
    });

    self.init = () => {
        if (variationId) {
            if (isCardPaymentPage && storageData) {
                Insider.fns.onElementLoaded(selectors.paymentOption, () => {
                    if (!isControlGroup) {
                        self.reset();
                        self.addCustomStyle();
                        self.addCustomHtml();

                        setTimeout(() => {
                            self.setDefaultButton();
                            self.setPaymentMethodVisibilities();
                        }, 250);
                    }

                    self.showCampaign();
                }).listen();
            }

            self.setEvents();
        }
    };

    self.reset = () => {
        const { wrapper, style } = selectors;

        Insider.dom(`${ wrapper }, ${ style }`).remove();
    };

    self.addCustomStyle = () => {
        const { wrapper, titleArea, buttonWrapper, switchButton, selected, hide } = selectors;

        const customStyle =
        `${ wrapper } {
            width: auto;
            color: black;
            display: inline-flex;
            margin: ${ isDesktop ? '10px auto;' : '25px auto 0;' }
        }
        ${ titleArea } {
            padding: 10px 10px 10px 0;
        }
        ${ buttonWrapper } {
            display: inline-flex;
        }
        ${ switchButton } {
            padding: 10px;
            border: 1px solid red;
            color: red;
            background-color: white;
            font-weight: bold;
        }
        ${ switchButton }:not(${ selected }) {
            cursor: pointer;
        }
        ${ switchButton }:first-child {
            border-bottom-left-radius: 4px;
            border-top-left-radius: 4px;
            border-right: none;
        }
        ${ switchButton }:last-child {
            border-bottom-right-radius: 4px;
            border-top-right-radius: 4px;
            border-left: none;
        }
        ${ selected } {
            color: white;
            background-color: red;
        }
        ${ hide } {
            display: none !important;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(customStyle).appendTo('head');
    };

    self.addCustomHtml = () => {
        const { wrapper, goal, titleArea, buttonWrapper } = classes;

        const customHtml =
        `<div class="${ wrapper }  ${ goal }">
            <div class="${ titleArea }">${ htmlConfig.title }</div>
            <div class="${ buttonWrapper }">
                ${ self.addButtonHtml() }
            </div>
        </div>`;

        Insider.dom(selectors.paymentOptions).before(customHtml);
    };

    self.addButtonHtml = () => {
        let buttonsHtml = '';

        htmlConfig.switchNames.forEach((item) => {
            buttonsHtml += `<div class="${ classes.switchButton }">${ item }</div>`;
        });

        return buttonsHtml;
    };

    self.setDefaultButton = () => {
        const currentDestination = storageData.split(' ')[0];
        const currentWord = self.translateWord(currentDestination);

        Insider.dom(`${ selectors.switchButton }:contains(${ currentWord })`).addClass(classes.selected);
    };

    self.translateWord = (text) => ({
        armenia: htmlConfig.switchNames[0],
        russia: htmlConfig.switchNames[1],
        international: htmlConfig.switchNames[2],
    }[text]);

    self.setPaymentMethodVisibilities = () => {
        const { hide } = classes;
        const { selected, paymentOption } = selectors;
        const selectedIndex = Insider.dom(selected).index();
        let isClicked = false;

        Insider.dom(paymentOption).nodes.forEach((element) => {
            if (selectedIndex > -1) {
                const currentElementIndex = Insider.dom(element).index();
                const currentConfigIndexes = new Set(htmlConfig.visibleCardIndexes[selectedIndex]);

                if (currentConfigIndexes.has(currentElementIndex)) {
                    Insider.dom(element).removeClass(hide);

                    if (!isClicked) {
                        Insider.dom(element).find('label').click();

                        isClicked = true;
                    }
                } else {
                    Insider.dom(element).addClass(hide);
                }
            }
        });
    };

    self.showCampaign = () => {
        if (!isShown) {
            Insider.campaign.custom.show(variationId);

            isShown = true;
        }
    };

    self.setEvents = () => {
        const { destinationCountryItem, highlight, switchButton, selected, destinationSearchCountryItem, country,
            hide } = selectors;

        Insider.eventManager.once(`pointerup.button:country:${ variationId }`, destinationCountryItem, (event) => {
            if (event.isPrimary) {
                setTimeout(() => {
                    const countryName = isDesktop ?
                        Insider.dom(highlight).text() : Insider.dom(event.currentTarget).attr('data-country');

                    self.setStorage(countryName);
                }, 500);
            }
        });

        Insider.eventManager.once(`pointerup.search:list:${ variationId }`, destinationSearchCountryItem,
            (event) => {
                if (event.isPrimary) {
                    setTimeout(() => {
                        self.setStorage(Insider.dom(event.currentTarget).find(country).text());
                    }, 500);
                }
            });

        if (!isControlGroup && isCardPaymentPage) {
            Insider.eventManager.once(`pointerup.button:switch:${ variationId }`,
                `${ switchButton }:not(${ selected })`, (event) => {
                    if (event.isPrimary) {
                        Insider.dom(selected).removeClass(classes.selected);
                        Insider.dom(event.currentTarget).addClass(classes.selected);

                        setTimeout(() => {
                            Insider.dom(hide).removeClass(classes.hide);
                            self.setPaymentMethodVisibilities();
                        }, 250);
                    }
                });
        }
    };

    self.setStorage = (nameText) => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: self.setSwitchNameType(nameText),
            expires: 14
        });
    };

    self.setSwitchNameType = (countryText) => {
        countryText = countryText.toLowerCase();

        if (countryText && !countryText.includes('armenia') && !countryText.includes('russia')) {
            return 'international';
        }

        return countryText;
    };

    self.init();
})({});
/* OPT-135450 END */