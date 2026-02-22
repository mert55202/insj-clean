/* OPT-134950 START */
(function (self) {
    'use strict';

    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 1253 : 1254;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var classes = {
        popupTrigger: 'ins-popup-trigger-' + variationId,
        triggerImage: 'ins-trigger-image-' + variationId,
        triggerText: 'ins-trigger-text-' + variationId,
        chatWrapper: 'ins-chat-wrapper-' + variationId,
        chatWrapperActive: 'ins-chat-wrapper-active-' + variationId,
        chatHeader: 'ins-chat-header-' + variationId,
        chatContent: 'ins-chat-content-' + variationId,
        chatBottomBar: 'ins-chat-bottom-bar-' + variationId,
        chatReloader: 'ins-chat-reloader-' + variationId,
        reloadIcon: 'ins-reload-icon-' + variationId,
        reloadText: 'ins-reload-text-' + variationId,
        chatCloser: 'ins-chat-closer-' + variationId,
        closerText: 'ins-closer-text-' + variationId,
        closerIcon: 'ins-closer-icon-' + variationId,
        chatButton: 'ins-chat-button-' + variationId,
        hideElement: 'ins-hide-element-' + variationId,
        incomingWrapper: 'ins-incoming-wrapper-' + variationId,
        outgoingWrapper: 'ins-outgoing-wrapper-' + variationId,
        emojiFeedbackWrapper: 'ins-emoji-feedback-wrapper-' + variationId,
        bubble: 'ins-bubble-' + variationId,
        /* OPT-137933 START */
        selectedButton: 'ins-selected-button-' + variationId,
        submitButton: 'ins-submit-button-' + variationId,
        submitActive: 'ins-submit-active-' + variationId,
        /* OPT-137933 END */
        recoWrapper: 'ins-recommender-wrapper',
        style: 'ins-custom-style-' + variationId,
        join: 'sp-custom-' + variationId + '-1'
    };

    var selectors = Insider.fns.keys(classes).reduce(function (createdSelector, key) {
        createdSelector[key] = '.' + classes[key];

        return createdSelector;
    }, {
        popupTriggerLocation: 'body'
    });

    var config = {
        popupTriggerText: 'Potrzebujesz wsparcia w wyborze końcówki do szczoteczki Sonicare?',
        triggerImageSrc: 'https://image.useinsider.com/philipspl/defaultImageLibrary/character-_1_-1693930218.png',
        reloadText: 'Jeszcze raz',
        closerText: 'Zamknij',
        reloadIconSrc: 'https://image.useinsider.com/philipspl/defaultImageLibrary/image%20%282%29-1694676039.png',
        closerIconSrc: 'https://image.useinsider.com/philipspl/defaultImageLibrary/image%20%283%29-1694676063.png',
        happyEmoji: 'https://image.useinsider.com/philipspl/defaultImageLibrary/happyfeedback-1694421241.png',
        averageEmoji: 'https://image.useinsider.com/philipspl/defaultImageLibrary/averagefeedback-1694421251.png',
        sadEmoji: 'https://image.useinsider.com/philipspl/defaultImageLibrary/sadfeedback-1694421259.png',
        submitButton: 'SZUKAJ' /* OPT-137933 */
    };

    var chatTree = {
        text: [
            'Cześć ! Jestem Twoim Doradcą',
            'Pomogę Ci znaleźć końcówkę szczoteczki dopasowaną do Twoich potrzeb',
            'Dla kogo końcówki szukasz?'
        ],
        answers: {
            Dorośli: {
                text: ['Jakim budżetem dysponujesz?'],
                answers: {
                    '0-300': {
                        text: ['Wybierz funkcje, które są dla Ciebie ważne'],
                        answers: {
                            'Timer': {
                                text: 'smartRecommender',
                                productList: [
                                    'HX3651/13',
                                    'HX3671/14',
                                    'HX3673/13',
                                    'HX3673/11',
                                    'HX3671/13',
                                    'HX3671/11',
                                    'HX3673/14',
                                    'HX6806/04',
                                    'HX6803/04',
                                    'HX6800/63'
                                ]
                            },
                            /* OPT-137933 START */
                            'Poziomy intensywności': {
                                text: 'smartRecommender',
                                productList: [
                                    'HX6806/04',
                                    'HX6803/04',
                                    'HX6800/63'
                                ]
                            },
                            'Czujnik siły nacisku': {
                                text: 'smartRecommender',
                                productList: [
                                    'HX6806/04',
                                    'HX6803/04',
                                    'HX6800/63'
                                ]
                            },
                            'Przypomnienie o wymianie końcówki': {
                                text: 'smartRecommender',
                                productList: [
                                    'HX6806/04',
                                    'HX6803/04',
                                    'HX6800/63'
                                ]
                            },
                            'dobór programu czyszczenia': {
                                text: 'smartRecommender',
                                productList: [
                                    'HX6806/04',
                                    'HX6803/04',
                                    'HX6800/63'
                                ]
                            },
                            'SZUKAJ': {
                                text: 'submit',
                            },
                            /* OPT-137933 END */
                        }
                    },
                    '300-500': {
                        text: ['Chcesz wybierać szczoteczkę pojedynczą czy dla dwojga?'],
                        answers: {
                            'Dla dwojga': {
                                text: ['Wybierz funkcje, które są dla Ciebie ważne. Możesz wybrać kilka.'], /* OPT-137933 */
                                answers: {
                                    'Timer': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX3675/15',
                                            'HX3675/13',
                                            'HX6807/35',
                                        ]
                                    },
                                    'Przypomnienie o wymianie końcówki': {
                                        /* OPT-137933 START */
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX3675/15',
                                            'HX3675/13',
                                            'HX6807/35',
                                        ]
                                    },
                                    'Dobór programu czyszczenia': {
                                        /* OPT-137933 END */
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX3675/15',
                                            'HX3675/13',
                                            'HX6807/35',
                                        ]
                                    },
                                    'Poziom Intensywności': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6807/35'
                                        ]
                                    },
                                    /* OPT-137933 START */
                                    'SZUKAJ': {
                                        text: 'submit',
                                    },
                                    /* OPT-137933 END */
                                }
                            },
                            'Pojedyncza': {
                                text: ['Wybierz funkcje, które są dla Ciebie ważne. Możesz wybrać kilka.'], /* OPT-137933 */
                                answers: {
                                    'Timer': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6807/24',
                                            'HX6800/44',
                                            'HX6830/44',
                                            'HX6836/24',
                                            'HX6830/53',
                                            'HX6839/28',
                                            'HX6859/29'
                                        ]
                                    },
                                    'Przypomnienie o wymianie końcówki': {
                                        /* OPT-137933 START */
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6807/24',
                                            'HX6800/44',
                                            'HX6830/44',
                                            'HX6836/24',
                                            'HX6830/53',
                                            'HX6839/28',
                                            'HX6859/29'
                                        ]
                                    },
                                    'Dobór programu czyszczenia': {
                                        /* OPT-137933 END */
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6807/24',
                                            'HX6800/44',
                                            'HX6830/44',
                                            'HX6836/24',
                                            'HX6830/53',
                                            'HX6839/28',
                                            'HX6859/29'
                                        ]
                                    },
                                    'Programy czyszczenia': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6830/44',
                                            'HX6836/24',
                                            'HX6830/53',
                                            'HX6839/28',
                                            'HX6859/29',
                                        ]
                                    },
                                    /* OPT-137933 START */
                                    'SZUKAJ': {
                                        text: 'submit',
                                    },
                                    /* OPT-137933 END */
                                }
                            }
                        }
                    },
                    '500-800': {
                        text: ['Chcesz wybierać szczoteczkę pojedynczą czy dla dwojga?'],
                        answers: {
                            'Dla dwojga': {
                                text: ['Wybierz funkcje, które są dla Ciebie ważne. Możesz wybrać kilka.'], /* OPT-137933 */
                                answers: {
                                    'Timer': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6800/35',
                                            'HX6830/35',
                                            'HX6851/34',
                                        ]
                                    },
                                    'Przypomnienie o wymianie końcówki': {
                                        /* OPT-137933 START */
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6800/35',
                                            'HX6830/35',
                                            'HX6851/34',
                                        ]
                                    },
                                    'Dobór programu czyszczenia': {
                                        /* OPT-137933 END */
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6800/35',
                                            'HX6830/35',
                                            'HX6851/34',
                                        ]
                                    },
                                    '2 programy czyszczenia': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6830/35',
                                            'HX6851/34'
                                        ]
                                    },
                                    '2 programy intensywności': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6800/35'
                                        ]
                                    },
                                    /* OPT-137933 START */
                                    'SZUKAJ': {
                                        text: 'submit',
                                    },
                                    /* OPT-137933 END */
                                }
                            },
                            'Pojedyncza': {
                                text: ['Wybierz funkcje, które są dla Ciebie ważne. Możesz wybrać kilka.'],
                                answers: {
                                    'Timer': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6850/47',
                                            'HX6856/29',
                                            'HX6857/28',
                                            'HX6851/53',
                                            'HX6871/47',
                                            'HX6877/28'
                                        ]
                                    },
                                    'Przypomnienie o wymianie końcówki': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6850/47',
                                            'HX6856/29',
                                            'HX6857/28',
                                            'HX6851/53',
                                            'HX6871/47',
                                            'HX6877/28'
                                        ]
                                    },
                                    /* OPT-137933 START */
                                    'Dobór programu czyszczenia': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6850/47',
                                            'HX6856/29',
                                            'HX6857/28',
                                            'HX6851/53',
                                            'HX6871/47',
                                            'HX6877/28'
                                        ]
                                    },
                                    /* OPT-137933 END */
                                    '3 programy czyszczenia': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6850/47',
                                            'HX6856/29',
                                            'HX6857/28',
                                            'HX6851/53',
                                            'HX6871/47',
                                            'HX6877/28'
                                        ]
                                    },
                                    '3 programy intensywności': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX6871/47',
                                            'HX6877/28',
                                        ]
                                    },
                                    /* OPT-137933 START */
                                    'SZUKAJ': {
                                        text: 'submit',
                                    },
                                    /* OPT-137933 END */
                                }
                            }
                        }
                    },
                    '>800': {
                        text: ['Chcesz wybierać szczoteczkę pojedynczą czy dla dwojga?'],
                        answers: {
                            'Dla dwojga': {
                                text: 'smartRecommender',
                                productList: [
                                    'HX9914/57'
                                ]
                            },
                            'Pojedyncza': {
                                text: ['Wybierz funkcje, które są dla Ciebie ważne. Możesz wybrać kilka.'], /* OPT-137933 */
                                answers: {
                                    'Zaawansowany timer': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX9911/09',
                                            'HX9911/94',
                                            'HX9911/27',
                                            'HX9911/88',
                                            'HX9911/84',
                                            'HX9917/88',
                                            'HX9917/89'
                                        ]
                                    },
                                    'Aplikacja na telefon': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX9911/09',
                                            'HX9911/94',
                                            'HX9911/27',
                                            'HX9911/88',
                                            'HX9911/84',
                                            'HX9917/88',
                                            'HX9917/89'
                                        ]
                                    },
                                    'Szklanka ładująca': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX9911/09',
                                            'HX9911/94',
                                            'HX9911/27',
                                            'HX9911/88',
                                            'HX9911/84',
                                            'HX9917/88',
                                            'HX9917/89'
                                        ]
                                    },
                                    'Czujnik siły nacisku': { /* OPT-137933 */
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX9911/09',
                                            'HX9911/94',
                                            'HX9911/27',
                                            'HX9911/88',
                                            'HX9911/84',
                                            'HX9917/88',
                                            'HX9917/89'
                                        ]
                                    },
                                    /* OPT-137933 START */
                                    'Aplikacja na telefon z raportem postępu': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX9911/09',
                                            'HX9911/94',
                                            'HX9911/27',
                                            'HX9911/88',
                                            'HX9911/84',
                                            'HX9917/88',
                                            'HX9917/89'
                                        ]
                                    },
                                    'Aplikacja na telefon AI': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX9992/12',
                                            'HX9992/11',
                                        ]
                                    },
                                    'Sense IQ': {
                                        text: 'smartRecommender',
                                        productList: [
                                            'HX9992/12',
                                            'HX9992/11',
                                        ]
                                    },
                                    'SZUKAJ': {
                                        text: 'submit',
                                    },
                                    /* OPT-137933 END */
                                }
                            }
                        }
                    },
                },
            },
            Dzieci: {
                text: 'smartRecommender',
                productList: ['HX6352/42', 'HX6322/04']
            }
        }
    };

    var answerstree = chatTree;

    var lastQuestion = {
        text: ['Czy znalazłeś produkt, którego szukasz?'],
        answers: {
            Tak: {
                text: ['Oceń swoje wrażenia'],
                answers: 'callSurveyCampaign'
            },
            Nie: {
                answers: 'restartChat',
            },
        }
    };

    var $chatContent;

    self.init = function () {
        if (variationId && self.checkCampaignVisibility()) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                self.reset();
                self.setCss();
                self.buildHtml();
                self.addIncomingMessage(chatTree.text);
                self.addbutton(Insider.fns.keys(chatTree.answers));
                self.setEvents();
            }

            Insider.campaign.custom.show(variationId);
        }
    };

    self.checkCampaignVisibility = function () {
        var currentProduct = Insider.systemRules.call('getCurrentProduct');

        return (Insider.systemRules.call('isOnProductPage') && ((currentProduct.cats || [])
            .indexOf('Soniczne Szczoteczki Do Zębów') > -1) && currentProduct.quantity > 0) ||
            window.location.href.indexOf('https://www.philips.pl/c-m-pe/soniczne-szczoteczki-do-zebow') > -1 ||
            window.location.href.indexOf('https://www.philips.pl/c-m-pe/soniczne-szczoteczki-do-zebow/najnowszy#availability=instock') > -1;
    };

    self.reset = function () {
        Insider.dom(selectors.chatReloader).click();

        Insider.dom(selectors.popupTrigger + ', ' + selectors.chatWrapper + ', ' + selectors.style).remove();
    };

    self.setCss = function () {
        var style =
        selectors.popupTrigger + ' {' +
            'z-index: 9999;' +
            'position: fixed;' +
            'bottom: 0px;' +
            'background: #ffffff;' +
            'color: #438bcc;' +
            'box-shadow: 0 12px 54px 0 rgb(0 0 0 / 50%);' +
            'right: 96px;' +
            'display: flex !important;' +
            'transition: right 0.01s ease-in-out;' +
            'text-align: center;' +
            'border-radius: 10px;' +
            'margin: auto;' +
            'align-items: center;' +
            'cursor: pointer;' +
        '}' +
        selectors.triggerImage + ' {' +
            'height: auto;' +
            'width: 46px;' +
            'margin-top: 0px !important;' +
            'padding-bottom: 0px !important;' +
        '}' +
        selectors.triggerText + ' {' +
            'font-family: centrale_sans;' +
            'font-size: 16px;' +
            'font-weight: bold;' +
            'letter-spacing: 0;' +
            'line-height: 22px;' +
            'margin-bottom: 0;' +
        '}' +
        selectors.chatWrapper + ' {' +
            'z-index: 2147483999;' +
            'position: fixed;' +
            'bottom: 0;' +
            'box-shadow: 0px 12px 54px 0px rgb(0 0 0 / 50%);' +
            'transition: 0.5s;' +
            'right: 0px;' +
            'height: 100vh;' +
            'width: 25vw;' +
            'display: flex;' +
            'flex-direction: column !important;' +
            'flex-wrap: nowrap;' +
            'justify-content: space-evenly;' +
            'background-color: #fff;' +
            'background-position: center;' +
            'background-size: auto;' +
            'padding-bottom: 10px;' +
            'min-width: 400px;' +
        '}' +
        selectors.chatWrapperActive + ' {' +
            'display: flex !important;' +
            'overflow: hidden;' +
            'background-color: #fff;' +
            'background-repeat: no-repeat;' +
            'z-index: 9999;' +
        '}' +
        selectors.chatHeader + ' {' +
            'background: #fff;' +
            'width: 100%;' +
            'height: 46px;' +
            'margin-top: 10px;' +
            'display: flex;' +
            'justify-content: space-between;' +
            'align-items: center;' +
        '}' +
        selectors.chatHeader + ' span {' +
            'display: flex;' +
            'align-items: center;' +
            'color: #337FBF;' +
            'line-height: 24px;' +
            'font-family: centrale_sans;' +
            'font-size: 16px;' +
            'font-weight: 500;' +
            'letter-spacing: 0;' +
        '}' +
        selectors.chatHeader + ' span path {' +
            'fill: #337FBF;' +
        '}' +
        selectors.chatReloader + ' {' +
            'display: flex;' +
            'flex-wrap: nowrap;' +
            'align-items: center;' +
            'flex-wrap: nowrap;' +
            'cursor: pointer;' +
            'padding-left: 6px;' +
            'gap: 6px;' +
        '}' +
        selectors.reloadIcon + ' img {' +
            'width: 20px;' +
        '}' +
        selectors.reloadIcon + ':hover img {' +
            'filter: grayscale(100%);' +
        '}' +
        selectors.chatCloser + ' {' +
            'display: flex;' +
            'flex-wrap: nowrap;' +
            'align-items: center;' +
            'flex-wrap: nowrap;' +
            'cursor: pointer;' +
            'padding-right: 17px;' +
            'gap: 5px;' +
        '}' +
        selectors.closerIcon + ' img {' +
            'width: 24px;' +
        '}' +
        selectors.chatContent + ' {' +
            'background: url(' + config.triggerImageSrc + ') 50% 50% / 50% no-repeat;' +
            'display: flex !important;' +
            'scroll-behavior: smooth;' +
            'width: unset !important;' +
            'height: 100vh;' +
            'overflow-y: auto;' +
            'max-height: 100%;' +
            'flex-wrap: nowrap;' +
            'align-items: stretch;' +
            'place-content: stretch;' +
            'flex-direction: column;' +
            'clear: both;' +
            '-ms-overflow-style: none;' +
            'scrollbar-width: none;' +
        '}' +
        selectors.chatContent + '::-webkit-scrollbar {' +
            'display: none;' +
        '}' +
        selectors.chatContent + ' > :first-child {' +
            'margin-top: auto !important;' +
        '}' +
        selectors.chatBottomBar + ' {' +
            'display: flex;' +
            'flex-wrap: wrap;' +
            'flex-direction: row;' +
        '}' +
        selectors.chatButton + ' {' +
            'animation: 2s ease 0s 1 normal none running fadein;' +
            'min-height: 22px !important;' +
            'background-color: #438bcc !important;' +
            'color: #F5F5F5 !important;' +
            'padding: 10px 12px 10px 12px !important;' +
            'margin: 6px 10px 6px 10px !important;' +
            'display: flex;' +
            'align-content: center;' +
            'border-radius: 12px !important;' +
            'flex-wrap: wrap;' +
            'align-items: center !important;' +
            'justify-content: center !important;' +
            'flex-direction: row;' +
            'font-size: 15px !important;' +
            'cursor: pointer;' +
            'font-family: centrale_sans;' +
            'box-shadow: 0px 0px 2px 1px #438bcc !important;' +
            'width: fit-content;' +
            'min-width: 40%;' +
            'width: 100%;' +
        '}' +
        selectors.incomingWrapper + ' {' +
            'padding-top: 20px !important;' +
            'padding-left: 25px;' +
            'padding-right: 0px;' +
            'display: block;' +
        '}' +
        selectors.incomingWrapper + ':first-child {' +
            'padding-top: 35px;' +
        '}' +
        selectors.outgoingWrapper + ' {' +
            'padding-right: 6px;' +
            'padding-top: 15px;' +
            'padding-left: 25px;' +
            'clear: both;' +
        '}' +
        selectors.bubble + ' {' +
            'position: relative;' +
            'display: inline-block;' +
            'padding: 10px 10px 10px 12px;' +
            'min-height: 20px !important;' +
            'text-align: left' +
            'animation: 0.2s ease 0s 1 normal none running fadein;' +
            'font-size: 16px !important;' +
        '}' +
        selectors.incomingWrapper + ' ' + selectors.bubble + ' {' +
            'width: fit-content;' +
            'color: #3D3D3D !important;' +
            'font-weight: 500 !important;' +
            'letter-spacing: 0 !important;' +
            'line-height: 23.07px !important;' +
            'background-color: #FFFFFF;' +
            'border-radius: 20px !important;' +
            'border-bottom-left-radius: 0 !important;' +
            'border: none !important;' +
            'box-shadow: 0px 0px 6px 1px #d3d3d3 !important;' +
            'margin: 1px !important;' +
            'flex-grow: 0 !important;' +
            'margin-top: 7px !important;' +
            'margin-bottom: 7px !important;' +
            'margin-right: 0px !important;' +
            'transition-property: margin-left, margin-right !important;' +
            'word-break: break-word !important;' +
            'font-family: centrale_sans,tahoma,arial,helvetica,sans-serif !important;' +
            'float: left;' +
            'clear: both;' +
            'overflow-x: hidden !important;' +
            'max-width: 80% !important;' +
            'animation: 0.2s ease 0s 1 normal none running fadein;' +
        '}' +
        selectors.outgoingWrapper + ' ' + selectors.bubble + ' {' +
           ' background: #438bcc;' +
            'border-color: rgb(230, 230, 230);' +
            'border-width: 1px;' +
            'color: #ffffff;' +
            'background-color: #438bcc !important;' +
            'box-shadow: 0px 0px 4px 2px #d3d3d3 !important;' +
            'border-radius: 20px !important;' +
            'border-bottom-right-radius: 0 !important;' +
            'margin: 7px !important;' +
            'border-style: none !important;' +
            'min-width: 50px;' +
            'max-width: 80%;' +
            'overflow-x: hidden;' +
            'font-weight: 500;' +
            'font-stretch: normal;' +
            'font-style: normal;' +
            'line-height: normal;' +
            'letter-spacing: normal;' +
            'font-family: centrale_sans;' +
            'float: right;' +
            'clear: both;' +
            'font-size: 16px !important;' +
            'animation: 0.2s ease 0s 1 normal none running fadein;' +
        '}' +
        selectors.incomingWrapper + ' ' + selectors.bubble + ' p {' +
            'padding-left: 6px;' +
        '}' +
        selectors.bubble + 'p {' +
            'margin-top: 0.2rem;' +
            'margin-bottom: 0.2rem;' +
        '}' +
        selectors.hideElement + ' {' +
            'display: none !important;' +
        '}' +
        selectors.emojiFeedbackWrapper + ' {' +
            'display: flex;' +
            'flex-wrap: wrap;' +
            'flex-direction: row;' +
            'justify-content: space-evenly;' +
        '}' +
        selectors.emojiFeedbackWrapper + ' > div {' +
            'padding: 2px !important;' +
            'display: flex;' +
            'flex-direction: column;' +
            'flex-wrap: nowrap;' +
            'align-items: center;' +
            'border-radius: 10px !important;' +
            'margin: 2px 2px 2px 2px !important;' +
            'max-width: 20%;' +
            'cursor: pointer;' +
        '}' +
        selectors.emojiFeedbackWrapper + ' img {' +
            'padding: 2px !important;' +
            'margin: 2px !important;' +
            'width: 80px;' +
            'height: 80px;' +
        '}' +
        selectors.recoWrapper + ' {' +
            'padding-right: 50px !important;' +
        '}' +
        selectors.productPrice + ' {' +
            'text-align: center;' +
            'color: red;' +
        '}' +
        /* OPT-137933 START */
        selectors.selectedButton + ' {' +
            'border: 2px solid white;' +
        '}' +
        selectors.submitButton + ' {' +
            'margin-left: auto !important;' +
            'width: fit-content !important;' +
            'opacity: 0.5;' +
            'cursor: unset;' +
            'animation: none;' +
        '}' +
        selectors.submitActive + ' {' +
            'opacity: 1;' +
            'cursor: pointer;' +
        '}' +
        /* OPT-137933 END */
        '@keyframes fadein {' +
            '0% {' +
              'opacity:0;' +
            '}' +
            '100% {' +
              'opacity:1;' +
            '}' +
        '}' +
        '@media screen and (max-width: 395px) {' +
            selectors.chatWrapper + ' {' +
                'min-width: 300px;' +
            '}' +
        '}' +
        '@media screen and (max-width: 700px) {' +
            selectors.popupTrigger + ' {' +
                'width: 326px !important;' +
                'transform: translateX(-50%);' +
                'left: 50%;' +
                'padding: 0px 10px 0px 0px' +
            '}' +
        '}' +
        '@media screen and (max-width: 768px) {' +
            selectors.chatWrapper + ' {' +
                'width: 100% !important;' +
                'height: 85% !important;' +
            '}' +
        '}' +
        '@media screen and (min-width: 701px) {' +
            selectors.popupTrigger + ' {' +
                'width: 326px !important;' +
                'padding: 0px 20px;' +
                'bottom: 0px;' +
                'height: 70px;' +
                'margin: auto;' +
            '}' +
        '}';

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = function () {
        var triggerButtonHtml =
        '<div class="' + classes.popupTrigger + ' ' + classes.join + '">' +
            '<img src="' + config.triggerImageSrc + '" class="' + classes.triggerImage + '">' +
            '<p class="' + classes.triggerText + '">' + config.popupTriggerText + '</p>' +
        '</div>';

        var chatBotHTML =
        '<div class="' + classes.chatWrapper + ' ' + classes.hideElement + '">' +
            '<div class="' + classes.chatHeader + '">' +
                '<div class="' + classes.chatReloader + '">' +
                    '<span class="' + classes.reloadIcon + '"><img src="' + config.reloadIconSrc + '"></span>' +
                    '<span class="' + classes.reloadText + '">' + config.reloadText + '</span>' +
                '</div>' +
                '<div class="' + classes.chatCloser + '">' +
                    '<span class="' + classes.closerText + '">' + config.closerText + '</span>' +
                    '<span class="' + classes.closerIcon + '"><img src="' + config.closerIconSrc + '"></span>' +
                '</div>' +
            '</div>' +
            '<div class="' + classes.chatContent + '"></div>' +
            '<div class="' + classes.chatBottomBar + '"></div>' +
        '</div>';

        Insider.dom(selectors.popupTriggerLocation).append(triggerButtonHtml).append(chatBotHTML);
    };

    self.addIncomingMessage = function (texts) {
        setTimeout(function () { /* OPT-137933 */
            var incomingWrapper =
            '<div class="' + classes.incomingWrapper + '">' + self.createMessage(texts) + '</div>';

            $chatContent = Insider.dom(selectors.chatContent);

            $chatContent.append(incomingWrapper);

            self.scrollChatBot();
        }, 500);
    };

    self.createMessage = function (messages) {
        var html = '';

        messages.forEach(function (message) {
            html += '<div class="' + classes.bubble + '"><p>' + message + '</p></div>';
        });

        return html;
    };

    self.scrollChatBot = function () {
        $chatContent.exists() && $chatContent.animate({
            scrollTop: 99000 /* OPT-137933 */
        });
    };

    self.addbutton = function (texts) {
        Insider.dom(selectors.chatButton).remove();

        var buttonHtml = '';

        texts.forEach(function (text) {
            buttonHtml += '<div class="' + classes.chatButton + '" >' + text + '</div>';
        });

        Insider.dom(selectors.chatBottomBar).append(buttonHtml);

        Insider.dom(selectors.chatButton + ':contains(' + config.submitButton + ')').addClass(classes.submitButton); /* OPT-137933 */
    };

    self.setEvents = function () {
        Insider.eventManager.once('click.chat:answers:' + variationId, selectors.chatButton, function (event) {
            /* OPT-137933 START */
            var $clickedButton = Insider.dom(event.target);
            var clickedButtonText = $clickedButton.text().trim();
            var $selectedButton = Insider.dom(selectors.selectedButton);
            var lastAnswer = answerstree;
            var $submitButton = Insider.dom(selectors.submitButton);
            /* OPT-137933 END */

            answerstree = answerstree.answers[clickedButtonText];

            if (!Insider.fns.isUndefined(answerstree)) {
                setTimeout(function () {
                    if (answerstree.text === 'smartRecommender') {
                        /* OPT-137933 START */
                        if (Insider.dom('div:contains(SZUKAJ)').exists()) {
                            $clickedButton.toggleClass(classes.selectedButton);

                            if (Insider.dom(selectors.selectedButton).length > 0) {
                                $submitButton.addClass(classes.submitActive);
                            } else {
                                $submitButton.removeClass(classes.submitActive);
                            }

                            answerstree = lastAnswer;
                        } else {
                            self.addOutcomingMessage(clickedButtonText);
                            self.callSmartRecommender(answerstree.productList);

                            answerstree = lastQuestion;

                            self.addIncomingMessage(answerstree.text);
                            self.addbutton(Insider.fns.keys(answerstree.answers));
                        }
                    } else if (answerstree.text === 'submit' && $selectedButton.exists()) {
                        self.callSmartRecommender(lastAnswer.answers[Insider.dom(selectors.selectedButton + ':last')
                            .text().trim()].productList);
                        /* OPT-137933 END */
                        answerstree = lastQuestion;

                        self.addIncomingMessage(answerstree.text);
                        self.addbutton(Insider.fns.keys(answerstree.answers));
                    } else if (answerstree.answers === 'callSurveyCampaign') {
                        self.addOutcomingMessage(clickedButtonText); /* OPT-137933 */
                        Insider.dom(selectors.chatButton).remove();

                        self.addIncomingMessage(answerstree.text);
                        self.callSurveyCampaign();
                    } else if (answerstree.answers === 'restartChat') {
                        self.addOutcomingMessage(clickedButtonText); /* OPT-137933 */
                        Insider.dom(selectors.chatReloader).click();
                    } else {
                        self.addOutcomingMessage(clickedButtonText); /* OPT-137933 */
                        self.addIncomingMessage(answerstree.text);
                        self.addbutton(Insider.fns.keys(answerstree.answers));
                    }

                    setTimeout(function () {
                        self.scrollChatBot();
                    }, 500);
                }, 300); /* OPT-137933 */
            }
        });

        Insider.eventManager.once('click.chat:reloader:' + variationId, selectors.chatReloader, function () {
            !answerstree.answers === 'restartChat' && self.addOutcomingMessage([config.reloadText]);

            answerstree = chatTree;

            setTimeout(function () {
                self.addIncomingMessage(chatTree.text);
                self.addbutton(Insider.fns.keys(chatTree.answers));
            }, 300);
        });

        Insider.eventManager.once('click.chat:closer:' + variationId, selectors.chatCloser, function () {
            Insider.dom(selectors.chatWrapper).addClass(classes.hideElement);
            Insider.dom(selectors.popupTrigger).removeClass(classes.hideElement);
        });

        Insider.eventManager.once('click.chat:button:' + variationId, selectors.popupTrigger, function () {
            Insider.dom(selectors.chatWrapper).removeClass(classes.hideElement);
            Insider.dom(selectors.popupTrigger).addClass(classes.hideElement);
        });

        Insider.eventManager.once('click.survey:button:' + variationId, selectors.emojiFeedbackWrapper + ' > div img',
            function (event) {
                self.sendSurveyResponse(Insider.dom(event.target).parent().index());
            });
    };

    self.addOutcomingMessage = function (text) {
        var outcomingWrapper =
        '<div class="' + classes.outgoingWrapper + '"><div class="' + classes.bubble + '"><p>' + text + '</p></div></div>';

        $chatContent.append(outcomingWrapper);

        self.scrollChatBot();
    };

    self.callSmartRecommender = function (productList) {
        Insider.dom(selectors.recoWrapper).remove();

        var incomingWrapper =
        '<div class="' + classes.incomingWrapper + ' ' + classes.recoWrapper + '"></div>';

        $chatContent.append(incomingWrapper);

        /* OPT-137933 START */
        productList = productList.join(',');

        self.checkProductFeed(productList);
        /* OPT-137933 END */

        Insider.fns.onElementLoaded(selectors.chatWrapper + ' .ins-preview-wrapper', function () {
            setTimeout(function () {
                self.scrollChatBot();
            }, 100);
        }).listen();
    };

    /* OPT-137933 START */
    self.checkProductFeed = function (productIds) {
        var locale = Insider.systemRules.call('getLocale');
        var partnerId = Insider.partner.partnerId;
        var currency = Insider.systemRules.call('getCurrency');
        var endpoint = 'https://recommendationv2.api.useinsider.com/v2/manual-merchandising?details=true&locale=' +
            locale + '&partnerName=' + partnerId + '&currency=' + currency + '&productId=' + productIds;

        Insider.request.get({
            url: endpoint,
            parse: true,
            success: function (response) {
                if (((response || {}).data || []).length === 0) {
                    endpoint = 'https://recommendation.api.useinsider.com/' + partnerId + '/' + locale +
                        '/most/viewed/partner?details=true&size=8&currency=' +  currency + '&';
                }

                Insider.storage.localStorage.set({
                    name: 'ins-chatbot-end-point-134950',
                    value: endpoint,
                    expires: Insider.dateHelper.addDay(30)
                });

                isDesktop ? Insider.campaign.info.show(1886) : Insider.campaign.info.show(1900);
            }
        });
    };
    /* OPT-137933 END */

    self.callSurveyCampaign = function () {
        var surveyHtml =
        '<div class="' + classes.emojiFeedbackWrapper + '">' +
            '<div><img src="' + config.happyEmoji + '" alt=""></div>' +
            '<div><img src="' + config.averageEmoji + '" alt=""></div>' +
            '<div><img src="' + config.sadEmoji + '" alt=""></div>' +
        '</div>';

        setTimeout(function () {
            $chatContent.append(surveyHtml);
        }, 500);
    };

    self.sendSurveyResponse = function (feedbackIndex) {
        var payload = {
            campaign_id: 1891,
            coupon_action: {
                type: 'none',
                email: '',
                coupon_code: ''
            },
            form_data: [
                {
                    id: '1530628373027',
                    options: [{
                        id: '1530628373022',
                        text: Insider.fns.stringify(feedbackIndex + 1),
                        type: 'radio'
                    }],
                    type: 'feedback',
                    text: '',
                    required_question: 'true'
                }
            ],
            is_frameless: true,
            partner_doie: Insider.__external.PARTNER_DOIE,
            personalization_idoie: false,
            platform: Insider.browser.getPlatform(),
            source: window.location.href,
            uid: Insider.getUserId()
        };

        Insider.request.post({
            url: 'https://carrier.useinsider.com/v2/form/save-questionnaire/' + Insider.partner.name,
            data: Insider.fns.stringify(payload),
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'partner': Insider.partner.name
            },
            parse: true,
        });
    };

    self.init();
})({});

false;
/* OPT-134950 END */