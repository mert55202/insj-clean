/* OPT-124874 START */
((self) => {
    'use strict';

    const language = Insider.systemRules.call('getLang');
    const config = {
        ar_AR: {
            builderId: 403,
            leadCollectionVariationId: 308,
        },
        en_US: {
            builderId: 401,
            leadCollectionVariationId: 306,
        }
    }[language];
    const { builderId, leadCollectionVariationId } = config;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const answerStorageName = 'ins-survey-answers-120886';
    const answerStorageValue = Insider.storage.localStorage.get(answerStorageName) || {};
    const campaignInfoStorageName = 'ins-campaign-info-storage-124874';
    const campaignInfo = Insider.storage.localStorage.get(campaignInfoStorageName) || {
        isClosed: false,
        isSubmitted: false,
        firstPageAnswer: '',
        secondPageAnswer: '',
    };

    const htmlConfig = {
        ar_AR: {
            generalPart: {
                title: 'أهلاً بكم في موقعنا الإلكتروني!',
                secondaryTitle: 'يُرجى الإجابة على السؤال التالي لمساعدتنا في تلبية حاجاتكم بشكلٍ أفضل',
                firstQuestion: 'ما أكثر صورة تمثّلك من المجموعة أدناه؟',
                secondQuestion: 'ما هدفكم الاستثماري؟',
                skipText: 'تخطي'
            },
            firstPart: [
                {
                    url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/marriedcouple-1682812240.png',
                    answer: 'Married couple',
                    tag: 'married-couple',
                },
                {
                    url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/manwithchild-1682812215.png',
                    answer: 'Man with child',
                    tag: 'man-with-child',
                },
                {
                    url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/singleman-1682812254.png',
                    answer: 'Single man',
                    tag: 'single-man',
                },
                {
                    url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/singlewomen-1682812259.png',
                    answer: 'Single woman',
                    tag: 'single-woman',
                },
                {
                    url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/womenwithchild-1682812264.png',
                    answer: 'Woman with child',
                    tag: 'woman-with-child',
                },
                {
                    url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/oldmanwithfamily-1682812248.png',
                    answer: 'Old man with family',
                    tag: 'old-man-with-family',
                },
            ],
            secondPart: [
                {
                    text: 'الحفاظ على ثروتي',
                    answer: 'Preserve my wealth',
                    tag: 'preserve-my-wealth',
                },
                {
                    text: 'توليد دخل ثابت',
                    answer: 'Generate a steady income',
                    tag: 'generate-steady-income',
                },
                {
                    text: 'تنمية ثروتي',
                    answer: 'Grow my wealth',
                    tag: 'grow-my-wealth',
                },
                {
                    text: 'تمويل تعليم أولادي',
                    answer: 'Fund my children’s education',
                    tag: 'fund-my-children-education',
                },
                {
                    text: 'التحضير لتقاعدي',
                    answer: 'Prepare for my retirement',
                    tag: 'prepare-for-my-retirement',
                },
                {
                    text: 'توفير حياة مترفة للأجيال القادمة',
                    answer: 'Provide for future generations',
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
            firstPart: [
                {
                    url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/marriedcouple-1682812240.png',
                    answer: 'Married couple',
                    tag: 'married-couple',
                },
                {
                    url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/manwithchild-1682812215.png',
                    answer: 'Man with child',
                    tag: 'man-with-child',
                },
                {
                    url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/singleman-1682812254.png',
                    answer: 'Single man',
                    tag: 'single-man',
                },
                {
                    url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/singlewomen-1682812259.png',
                    answer: 'Single woman',
                    tag: 'single-woman',
                },
                {
                    url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/womenwithchild-1682812264.png',
                    answer: 'Woman with child',
                    tag: 'woman-with-child',
                },
                {
                    url: 'https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/oldmanwithfamily-1682812248.png',
                    answer: 'Old man with family',
                    tag: 'old-man-with-family',
                },
            ],
            secondPart: [
                {
                    text: 'Preserve wealth',
                    answer: 'Preserve wealth',
                    tag: 'preserve-wealth',
                },
                {
                    text: 'Financial Independence',
                    answer: 'Financial independence',
                    tag: 'financial-independence',
                },
                {
                    text: 'Build wealth',
                    answer: 'Build wealth',
                    tag: 'build-wealth',
                },
                {
                    text: 'Plan for retirement',
                    answer: 'Plan for retirement',
                    tag: 'plan-for-retirement',
                },
                {
                    text: 'Have multiple income streams',
                    answer: 'Have multiple income streams',
                    tag: 'have-multiple-income-streams',
                },
                {
                    text: 'Earn long term returns',
                    answer: 'Earn long term returns',
                    tag: 'earn-long-term-returns',
                }
            ]
        },
    }[language];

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
    }, {});

    self.init = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.reset();
            self.initializeValue();
            self.buildCSS();
            self.buildHtml();
            self.createQuestionSelections();
            self.setEvents();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.reset = () => {
        const { style, modalOverlay } = selectors;

        Insider.dom(`${ style }, ${ modalOverlay }`).remove();
    };

    self.initializeValue = () => {
        htmlConfig.firstPart.forEach((element) => {
            answerStorageValue[element.tag] = false;
        });

        htmlConfig.secondPart.forEach((element) => {
            answerStorageValue[element.tag] = false;
        });

        self.setStorage(answerStorageName, answerStorageValue, 7);
    };

    self.setStorage = (storageName, storageValue, day) => {
        Insider.storage.localStorage.set({
            name: storageName,
            value: storageValue,
            expires: day
        });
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
            font-family: 'Almarai';
            font-style: normal;
            font-weight: 400;
            font-size: 22px;
            line-height: 120%;
            text-align: center;
            color: #FFFFFF;
            margin: 0;
        }
        ${ secondaryHeader } {
            font-family: 'Almarai';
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
            font-family: 'Almarai';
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
            font-family: 'Almarai';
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
            top: 6.25%;
            right: 6.25%;
            color: #B99855;
            width: 14px;
            height: 14px;
            font-size: 20px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(style).appendTo('head');
    };

    self.buildHtml = () => {
        const { modalOverlay, outerContainer, joinGoal, headerContainer, mainHeader, secondaryHeader,
            innerContainerFirst, innerContainerSecond, popupQuestion, selectionContainerFirst,
            selectionContainerSecond, pageSliderContainer, pageSliderElement, skipButton, closeButton } = classes;

        const { title, secondaryTitle, firstQuestion, secondQuestion, skipText } = htmlConfig.generalPart;

        const popupQuestionHTML =
        `<div class="${ modalOverlay }">
            <div class="${ outerContainer } ${ joinGoal }">
                <button class="${ closeButton }">
                    <img src="https://image.useinsider.com/thefamilyoffice/defaultImageLibrary/Vector-1683544966.jpeg"/>
                </button>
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
            const { url, answer, tag } = selection;

            const selectionElementHTML =
            `<div class="${ selectionElement } ${ selectionElementFirst }">
                <img src="${ url }" ins-tag="${ tag }" ins-answer-page-one="${ answer }" 
                     class="${ selectionElementFirst }">
            </div>`;

            Insider.dom(selectionContainerFirst).append(selectionElementHTML);
        });

        htmlConfig.secondPart.forEach((selection) => {
            const { tag, answer, text } = selection;

            const selectionElementHTML =
            `<div class="${ selectionElement } ${ selectionElementSecond }">
                <span ins-tag="${ tag }" ins-answer-page-two="${ answer }" class="${ selectionElementSecond }">
                    ${ text }
                </span>
            </div>`;

            Insider.dom(selectionContainerSecond).append(selectionElementHTML);
        });
    };

    self.setEvents = () => {
        const { selectionElement, closeButton, skipButton, innerContainerSecond } = selectors;

        Insider.eventManager.once(`mousedown.question:selection:${ variationId }`, selectionElement, (event) => {
            const $element = Insider.dom(event.target);
            const tag = $element.attr('ins-tag') || '';
            let answer = $element.attr('ins-answer-page-one') || '';

            self.saveSelection(tag);

            if (answer !== '') {
                campaignInfo.firstPageAnswer = answer;

                self.sendCustomGAGoal(answer);
            } else {
                answer = $element.attr('ins-answer-page-two') || '';

                campaignInfo.secondPageAnswer = answer;

                self.sendCustomGAGoal(answer);
            }

            self.setStorage(campaignInfoStorageName, campaignInfo, 15);

            setTimeout(() => {
                if (event.target.className.includes('first')) {
                    self.nextQuestion();
                } else {
                    self.closeCampaign();
                }
            }, 500);
        });

        Insider.eventManager.once(`mousedown.close:button:${ variationId }`, closeButton, () => {
            self.closeCampaign();
        });

        Insider.eventManager.once(`mousedown.skip:button:${ variationId }`, skipButton, () => {
            if (Insider.dom(innerContainerSecond).css('display') === 'none') {
                self.nextQuestion();
            } else {
                self.closeCampaign();
            }
        });
    };

    self.saveSelection = (selectedChoice) => {
        answerStorageValue[selectedChoice] = true;

        self.setStorage(answerStorageName, answerStorageValue, 15);
    };

    self.sendCustomGAGoal = (answer) => {
        const campaign = Insider.campaign.get(variationId);
        const campaignName = Insider.campaign.decryptCampaignName(campaign.campName || campaign.cn);
        const campaignType = campaign.pa;

        const payload = {
            eventAction: `${ campaignName }-${ campaignType }`,
            eventCategory: 'INSIDER',
            eventLabel: `${ answer } - (builder ID: ${ builderId })`,
            eventValue: 0,
            hitType: 'event',
            nonInteraction: true,
        };

        if (Insider.fns.isFunction(window.ga) && Insider.fns.isFunction(ga.getAll) && ga.getAll()[0]) {
            window.ga(`${ ga.getAll()[0].get('name') }.send`, payload);
        }
    };

    self.nextQuestion = () => {
        const { innerContainerFirst, innerContainerSecond, pageSliderElement } = selectors;

        Insider.dom(innerContainerFirst).hide();
        Insider.dom(innerContainerSecond).show();

        Insider.dom(`${ pageSliderElement }.active`).addClass('done').removeClass('active');
        Insider.dom(`${ pageSliderElement }:nth-child(2)`).addClass('active');
    };

    self.closeCampaign = () => {
        const { isSubmitted, firstPageAnswer, secondPageAnswer } = campaignInfo;

        self.reset();

        campaignInfo.isClosed = true;

        self.setStorage(campaignInfoStorageName, campaignInfo, 7);

        if (!isSubmitted && (firstPageAnswer || secondPageAnswer)) {
            self.sendLead();
        }
    };

    self.sendLead = () => {
        const email = ((window.insider_object || {}).user || {}).email || '';
        const partnerName = Insider.partner.name;

        const { firstPageAnswer, secondPageAnswer } = campaignInfo;

        const { question1, question2 } = (
            {
                en_US: {
                    question1: '8196940037568',
                    question2: '4663808714614',
                },
                ar_AR: {
                    question1: '1825417072764',
                    question2: '8761731086484',
                },
            })[language];

        const leadData = {
            form_data: [
                {
                    type: 'single',
                    id: question1,
                    text: firstPageAnswer,
                    options: [
                        {
                            id: question1,
                            text: firstPageAnswer,
                            type: 'radio',
                        },
                    ],
                    questionId: question1,
                    required_question: 'false',
                },
                {
                    type: 'single',
                    id: question2,
                    text: secondPageAnswer,
                    options: [
                        {
                            id: question2,
                            text: secondPageAnswer,
                            type: 'text',
                            inputType: 'text',
                        },
                    ],
                    questionId: question2,
                    required_question: 'false',
                },
            ],
            is_frameless: true,
            uid: Insider.getUserId(),
            campaign_id: leadCollectionVariationId,
            source: window.location !== window.parent.location ? document.referrer : document.location.href,
            coupon_action: {
                type: 'none',
                email,
                coupon_code: '',
            }
        };

        Insider.request.post({
            url: `https://carrier.useinsider.com/v2/form/save-questionnaire/${ partnerName }`,
            headers: {
                'Content-Type': 'application/json',
                'partner': partnerName,
            },
            parse: true,
            data: Insider.fns.stringify(leadData),
            success(xhr) {
                Insider.eventManager.dispatch('leadCollection:userData:sent', {
                    campaignId: leadCollectionVariationId,
                    formData: leadData.form_data,
                    email,
                });
                Insider.logger.log(xhr.response);
            },
            error(xhr) {
                Insider.logger.log(xhr.response);
            },
        });

        campaignInfo.isSubmitted = true;

        self.setStorage(campaignInfoStorageName, campaignInfo, 7);
    };

    setTimeout(() => {
        const { isClosed, isSubmitted } = campaignInfo;

        variationId && !isClosed && !isSubmitted && self.init();
    }, 15000);
})({});

false;
/* OPT-124874 END */