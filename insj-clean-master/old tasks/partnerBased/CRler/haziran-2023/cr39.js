/* OPT-120886 START */
((self) => {
    'use strict';

    const language = Insider.systemRules.call('getLang');
    const builderId = language === 'ar_AR' ? 387 : 386;
    const variationId = Insider.campaign.userSegment.segments[builderId];
    const classes = {
        modalOverlay: `ins-custom-modal-overlay-${ variationId }`,
        outerContainer: `ins-custom-outer-container-${ variationId }`,
        innerContainerFirst: `ins-custom-inner-container-first-${ variationId }`,
        innerContainerSecond: `ins-custom-inner-container-second-${ variationId }`,
        headerContainer: `ins-custom-header-container-${ variationId }`,
        mainHeader: `ins-custom-main-header-${ variationId }`,
        secondaryHeader: `ins-custom-secondary-header-${ variationId }`,
        popupQuestion: `ins-custom-popup-question-${ variationId }`,
        selectionContainerFirst: `ins-custom-selection-container-first-${ variationId }`,
        selectionContainerSecond: `ins-custom-selection-container-second-${ variationId }`,
        selectionElement: `ins-custom-selection-element-${ variationId }`,
        selectionElementFirst: `ins-custom-selection-element-first-${ variationId }`,
        selectionElementSecond: `ins-custom-selection-element-second-${ variationId }`,
        pageSliderContainer: `ins-custom-page-slider-container-${ variationId }`,
        pageSliderElement: `ins-custom-page-slider-element-${ variationId }`,
        skipButton: `ins-custom-skip-button-${ variationId }`,
        closeButton: `ins-custom-close-button-${ variationId }`,
        style: `ins-custom-style-${ variationId }`,
        joinGoal: `sp-custom-${ variationId }-1`,
    };
    const selectors = Object.keys(classes).reduce((createdSelector, key) => {
        createdSelector[key] = `.${ classes[key] }`;

        return createdSelector;
    }, {
        otherSurvey: `.ins-preview-wrapper-${ variationId }`,
        surveyModal: '#ins-frameless-overlay'
    });

    const storageName = 'ins-survey-answers-120886';
    let storageValue = Insider.storage.localStorage.get(storageName);

    const htmlConfig = {
        firstPart: [
            {
                url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/marriedcouple-1682812240.png',
                tag: 'married-couple',
            },
            {
                url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/manwithchild-1682812215.png',
                tag: 'man-with-child',
            },
            {
                url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/singleman-1682812254.png',
                tag: 'single-man',
            },
            {
                url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/singlewomen-1682812259.png',
                tag: 'single-woman',
            },
            {
                url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/womenwithchild-1682812264.png',
                tag: 'woman-with-child',
            },
            {
                url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/oldmanwithfamily-1682812248.png',
                tag: 'old-man-with-family',
            },
        ],
        ar_AR: {
            generalPart: {
                title: 'أهلاً بكم في موقعنا الإلكتروني!',
                secondaryTitle: 'يُرجى الإجابة على السؤال التالي لمساعدتنا في تلبية حاجاتكم بشكلٍ أفضل',
                firstQuestion: 'ما أكثر صورة تمثّلك من المجموعة أدناه؟',
                secondQuestion: 'ما هدفكم الاستثماري؟',
                skipText: 'تخطي'
            },
            secondPart: [
                {
                    text: 'الحفاظ على ثروتي',
                    tag: 'preserve-my-wealth',
                },
                {
                    text: 'توليد دخل ثابت',
                    tag: 'generate-steady-income',
                },
                {
                    text: 'تنمية ثروتي',
                    tag: 'grow-my-wealth',
                },
                {
                    text: 'تمويل تعليم أولادي',
                    tag: 'fund-my-children-education',
                },
                {
                    text: 'التحضير لتقاعدي',
                    tag: 'prepare-for-my-retirement',
                },
                {
                    text: 'توفير حياة مترفة للأجيال القادمة',
                    tag: 'provide-for-future-generations',
                }
            ]
        },
        en_US: {
            generalPart: {
                title: 'Welcome to our website!',
                secondaryTitle: 'Help us understand your interests',
                firstQuestion: 'Which of the following images best represent you?',
                secondQuestion: 'What are your investment goals or interests?',
                skipText: 'SKIP',
            },
            secondPart: [
                {
                    text: 'Preserve wealth',
                    tag: 'preserve-wealth',
                },
                {
                    text: 'Financial Independence',
                    tag: 'financial-independence',
                },
                {
                    text: 'Build wealth',
                    tag: 'build-wealth',
                },
                {
                    text: 'Plan for retirement',
                    tag: 'plan-for-retirement',
                },
                {
                    text: 'Have multiple income streams',
                    tag: 'have-multiple-income-streams',
                },
                {
                    text: 'Earn long term returns',
                    tag: 'earn-long-term-returns',
                }
            ]
        },
    };

    self.init = () => {
        if (!Insider.campaign.isControlGroup(variationId) && variationId && !storageValue) {
            setTimeout(() => {
                self.showCampaign();
                self.reset();
                self.buildCSS();
                self.buildHtml();
                self.createQuestionSelections();
                self.setEvents();
                self.initializeValue();
                self.setStorage(storageValue, 7);
            }, 15000);
        }
    };

    self.showCampaign = () => {
        Insider.campaign.webInfo.clearVisibleCampaignsByType('ON-PAGE');
        Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

        Insider.campaign.info.show(variationId);
    };

    self.reset = () => {
        const { style, modalOverlay } = selectors;

        Insider.dom(`${ style }, ${ modalOverlay }`).remove();
    };

    self.buildCSS = () => {
        const { modalOverlay, outerContainer, headerContainer, mainHeader, secondaryHeader, popupQuestion,
            selectionContainerFirst, selectionContainerSecond, selectionElement, pageSliderContainer,
            pageSliderElement, skipButton, innerContainerFirst, innerContainerSecond, closeButton } = selectors;

        const style =
        `${ modalOverlay } {
            position: fixed;
            left: 0;
            top: 0;
            z-index: 90000;
            width: 100vw;
            height: 100vh;
            background-color: rgba(17,17,17,.6);
        }
        ${ outerContainer } {
            position: absolute;
            width: 596px;
            height: 487px;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            background: #111111;
            border: 1px solid #4D4D4D;
            border-radius: 6px;
            display: flex;
            flex-direction: column;
            gap: 0;
            align-items: center;
        }
        ${ headerContainer } {
            display: flex;
            gap: 6px;
            justify-content: center;
            align-items: center;
            flex-direction: column;
            padding-top: 62px;
        }
        ${ mainHeader } {
            font-family: 'Gotham Book';
            font-style: normal;
            font-weight: 400;
            font-size: 22px;
            line-height: 120%;
            text-align: center;
            color: #FFFFFF;
            margin: 0;
        }
        ${ secondaryHeader } {
            font-family: 'Gotham Book';
            font-style: normal;
            font-weight: 400;
            font-size: 14px;
            line-height: 120%;
            color: #C7C7C7;
            margin: 0;
        }
        ${ innerContainerFirst },
        ${ innerContainerSecond } {
            padding-top: 24px;
        }
        ${ innerContainerSecond } {
            display: none;
        }
        ${ popupQuestion } {
            font-family: 'Gotham Medium';
            font-style: normal;
            font-weight: 500;
            font-size: 14px;
            line-height: 120%;
            color: #FFFFFF;
            text-align: center;
            margin: 0;
        }
        ${ selectionContainerFirst },
        ${ selectionContainerSecond } {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            padding: 24px 47px;
            gap: 20px;
        }
        ${ selectionElement } {
            width: 154px;
            height: 75px;
            background: #222222;
            border-radius: 4px;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
        }
        ${ selectionElement } img {
            width: 100%;
            height: 100%;
        }
        ${ selectionElement } span {
            text-align: center;
            width: 90%;
        }
        ${ selectionElement }:nth-child(6) span {
            width: 70%;
        }
        ${ pageSliderContainer } {
            padding-top: 19px;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 3.5px;
        }
        ${ pageSliderElement } {
            width: 76.25px;
            height: 2.33px;
            background: #313131;
        }
        ${ pageSliderElement }.active {
            background: #c7c7c7;
        }
        ${ pageSliderElement }.done {
            background: #B99855;
        }
        ${ skipButton } {
            margin: 43.67px 0 39px;
            font-family: 'Gotham Medium';
            font-style: normal;
            font-weight: 500;
            font-size: 14px;
            line-height: 120%;
            text-decoration-line: underline;
            color: #B99855;
            height: 17px;
            width: 33px;
        }
        ${ closeButton } {
            position: absolute;
            top: 3.25%;
            right: 3.25%;
            color: #B99855;
            width: 30px;
            height: 30px;
            font-size: 20px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { modalOverlay, outerContainer, joinGoal, headerContainer, mainHeader, secondaryHeader,
            innerContainerFirst, innerContainerSecond, popupQuestion, selectionContainerFirst,
            selectionContainerSecond, pageSliderContainer, pageSliderElement, skipButton, closeButton } = classes;

        const { title, secondaryTitle, firstQuestion, secondQuestion, skipText } = htmlConfig[language].generalPart;

        const popupQuestionHTML =
        `<div class="${ modalOverlay }">
            <div class="${ outerContainer } ${ joinGoal }">
                <button class="${ closeButton }">x</button>
                <div class="${ headerContainer }">
                    <h2 class="${ mainHeader }">${ title }</h2>
                    <p class="${ secondaryHeader }">${ secondaryTitle }</p>
                </div>
                <div class="${ innerContainerFirst }">
                    <p class="${ popupQuestion }">${ firstQuestion }</p>
                    <div class="${ selectionContainerFirst }">
                    </div>
                </div>
                <div class="${ innerContainerSecond }">
                    <p class="${ popupQuestion }">${ secondQuestion }</p>
                    <div class="${ selectionContainerSecond }">
                    </div>
                </div>
                <div class="${ pageSliderContainer }">
                    <div class="${ pageSliderElement } active"></div>
                    <div class="${ pageSliderElement }"></div>
                </div>
                <button class="${ skipButton }">${ skipText }</button>
            </div>
        </div>`;

        Insider.dom('main').append(popupQuestionHTML);
    };

    self.createQuestionSelections = () => {
        const { selectionContainerFirst, selectionContainerSecond } = selectors;
        const { selectionElement, selectionElementFirst, selectionElementSecond } = classes;

        htmlConfig.firstPart.forEach((selection) => {
            const { url, tag } = selection;

            const selectionElementHTML =
            `<div class="${ selectionElement } ${ selectionElementFirst }">
                <img src="${ url }" class="${ tag } ${ selectionElementFirst }">
            </div>`;

            Insider.dom(selectionContainerFirst).append(selectionElementHTML);
        });

        htmlConfig[language].secondPart.forEach((selection) => {
            const { tag, text } = selection;

            const selectionElementHTML =
            `<div class="${ selectionElement } ${ selectionElementSecond }">
                <span class="${ tag } ${ selectionElementSecond }">${ text }</span>
            </div>`;

            Insider.dom(selectionContainerSecond).append(selectionElementHTML);
        });
    };

    self.setEvents = () => {
        const { selectionElement, closeButton, skipButton, innerContainerSecond, otherSurvey, surveyModal } = selectors;

        Insider.eventManager.once(`mousedown.question:selection:${ variationId }`, selectionElement, (event) => {
            self.saveSelection(event.target.classList[0]);

            if (event.target.className.includes('first')) {
                self.nextQuestion();
            } else {
                self.reset();
            }
        });

        Insider.eventManager.once(`mousedown.close:button:${ variationId }`, closeButton, () => {
            self.reset();
        });

        Insider.eventManager.once(`mousedown.skip:button:${ variationId }`, skipButton, () => {
            if (Insider.dom(innerContainerSecond).css('display') === 'none') {
                self.nextQuestion();
            } else {
                self.reset();
            }
        });

        Insider.fns.onElementLoaded(`${ surveyModal }, ${ otherSurvey }`, (loadedElement) => {
            Insider.dom(loadedElement).hide();
        }).listen();
    };

    self.saveSelection = (selectedChoice) => {
        storageValue[selectedChoice] = true;

        self.setStorage(storageValue, 15);
    };

    self.nextQuestion = () => {
        const { innerContainerFirst, innerContainerSecond, pageSliderElement } = selectors;

        Insider.dom(innerContainerFirst).hide();
        Insider.dom(innerContainerSecond).show();

        Insider.dom(`${ pageSliderElement }.active`).addClass('done');
        Insider.dom(`${ pageSliderElement }.active`).removeClass('active');
        Insider.dom(`${ pageSliderElement }:nth-child(2)`).addClass('active');
    };

    self.initializeValue = () => {
        storageValue = {};

        htmlConfig.firstPart.forEach((element) => {
            storageValue[element.tag] = false;
        });

        htmlConfig['ar_AR'].secondPart.forEach((element) => {
            storageValue[element.tag] = false;
        });

        htmlConfig['en_US'].secondPart.forEach((element) => {
            storageValue[element.tag] = false;
        });
    };

    self.setStorage = (newValue, saveDays) => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: newValue,
            expires: saveDays
        });
    };

    self.init();
})({});

false;
/* OPT-120886 END */