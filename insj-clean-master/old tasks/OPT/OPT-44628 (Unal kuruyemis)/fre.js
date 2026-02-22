/* OPT-68912 START */
Insider.__external.createCustomSurveyOpt68912 = function (config) {
    'use strict';

    var builderId = config.builderId;
    var variationId = Insider.campaign.userSegment.segments[builderId];
    var isControlGroup = Insider.campaign.isControlGroup(variationId);
    var classes = {
        style: 'ins-custom-style-' + variationId,
        wrapper: 'ins-suvey-wrapper-' + variationId,
        container: 'ins-container-' + variationId,
        background: 'ins-background-' + variationId,
        bottom: 'ins-content-bottom-' + variationId,
        image: 'ins-image-container-' + variationId,
        tree: 'ins-image-tree-' + variationId,
        flower: 'ins-image-flower-' + variationId,
        survey: 'ins-survey-container-' + variationId,
        banner: 'ins-survey-banner-' + variationId,
        progress: 'ins-progress-bar-' + variationId,
        title: 'ins-progess-title' + variationId,
        steps: 'ins-progress-steps-' + variationId,
        main: 'ins-survey-main-' + variationId,
        question: 'ins-main-question-' + variationId,
        introduction: 'ins-main-introduction-' + variationId,
        options: 'ins-main-options-' + variationId,
        butterfly: 'ins-main-butterfly-' + variationId,
        mash: 'ins-main-mash-' + variationId,
        buttons: 'ins-survey-buttons-' + variationId,
        content: 'ins-content-' + variationId,
        footer: 'ins-footer-' + variationId,
        breadcrumb: 'ins-breadcrumb-' + variationId,
        start: 'ins-button-start-' + variationId,
        next: 'ins-button-next-' + variationId,
        previous: 'ins-button-previous-' + variationId,
        active: 'ins-active-' + variationId,
        hide: 'ins-hide-' + variationId,
        error: 'ins-error-' + variationId,
        result: 'ins-main-result-' + variationId,
        product: 'ins-product-' + variationId,
        left: 'ins-product-left-' + variationId,
        right: 'ins-product-right-' + variationId,
        dataStep: 'data-ins-step',
        dataOption: 'data-ins-option',
        dataAction: 'data-ins-action',
        dataActive: 'data-ins-active'
    };
    var selectors = {
        content: '#content',
        lookbook: '.row.product.catalog, .row.lookbook',
        footer: 'footer',
        breadcrumb: '.breadcrumb'
    };
    var storageName = 'ins-survey-answers-' + variationId;
    var storageData = Insider.storage.localStorage.get(storageName) || [];
    var lastSelectedOption = '';
    var images = {
        icon: 'https://image.useinsider.com/shanghaitang/defaultImageLibrary/Tea-Fragrance-floating-icon-1630929172.png',
        tree: 'https://image.useinsider.com/shanghaitang/defaultImageLibrary/bg_1-1630931997.png',
        flower: 'https://image.useinsider.com/shanghaitang/defaultImageLibrary/bg_2-1630932017.png',
        butterfly: 'https://image.useinsider.com/shanghaitang/defaultImageLibrary/butterfly_1-1631015815.png',
        mash: 'https://image.useinsider.com/shanghaitang/defaultImageLibrary/butterfly_2-1631015825.png',
        result: {
            green: {
                right: ((config.result || {}).green || {}).right || '',
                left: ((config.result || {}).green || {}).left || ''
            },
            orange: {
                right: ((config.result || {}).orange || {}).right || '',
                left: ((config.result || {}).orange || {}).left || ''
            }
        }
    };
    var urls = {
        icon: (config.images || {}).icon || '',
        survey: 'feature/chinese-tea-home-fragrance-collection/find-your-scent',
        result: {
            orange: ((config.result || {}).redirect || {}).orange || '',
            green: ((config.result || {}).redirect || {}).green || ''
        }
    };
    var color = {
        green: '#D7DFD4',
        orange: '#d6b891'
    };
    var texts = {
        introduction: {
            heading: (config.introduction || {}).heading || '',
            body: (config.introduction || {}).body || []
        },
        survey: {
            heading: (config.survey || {}).heading || '',
            question: (config.survey || {}).question || [],
            green: (config.survey || {}).green || [],
            orange: (config.survey || {}).orange || []
        },
        result: {
            heading: {
                green: ((config.result || {}).heading || {}).green || '',
                orange: ((config.result || {}).heading || {}).orange || ''
            },
            body: {
                green: ((config.result || {}).body || {}).green || '',
                orange: ((config.result || {}).body || {}).orange || ''
            }
        },
        buttons: {
            start: (config.buttons || {}).start || '',
            previous: (config.buttons || {}).previous || '',
            next: (config.buttons || {}).next || '',
            shop: (config.buttons || {}).shop || '',
            play: (config.buttons || {}).play || ''
        }
    };
    var isOnSurveyPage = Insider.fns.hasParameter(urls.survey);
    var isCampaignShown = Object.keys(storageData).length !== 0;
    var isOrangeActive = null;

    self.init = function () {
        if (!isCampaignShown) {
            if ((self.isOnTargetPage() || isOnSurveyPage) && !isControlGroup) {
                self.reset();
                self.addHtml();
                self.addCss();

                if (isOnSurveyPage) {
                    self.addClasses();
                    self.buildIntroduction();
                    self.setEvents();
                }
            }

            return self.isOnTargetPage() || isOnSurveyPage;
        }
    };

    self.isOnTargetPage = function () {
        var targetUrls = [
            '/home/',
            '/en-hk/homeware',
            '/gifts/',
            '/chinese-tea-home-fragrance-collection/pick-your-scent'
        ];
        var currentUrl = window.location.href;

        if (Insider.systemRules.call('isOnMainPage')) {
            return true;
        }

        return targetUrls.some(function (item) {
            return currentUrl.indexOf(item) > -1;
        });
    };

    self.reset = function () {
        Insider.dom('.' + classes.style + ', .' + classes.wrapper).remove();
        Insider.dom(selectors.lookbook).hide();
    };

    self.addCss = function () {
        var iconCss =
            '.' + classes.wrapper + ' { width: auto; height: 110px; position: fixed; right: 0; bottom: 25vh; } ' +
            '.' + classes.wrapper + ' img { height: 100%; width: auto; } ';
        var surveyCss =
            '.' + classes.wrapper + ' { height: 600px; position: relative; } ' +
            '.' + classes.background + ' { position: relative; height: 45%; width: 100%; background: ' + color.green + '; } ' +
            '.' + classes.container + ' { position: absolute; width: 100%; height: 100%; bottom: 0; } ' +
            '.' + classes.bottom + ' { position: relative; width: 75%; margin: auto; height: 100%; } ' +
            '.' + classes.image + ' { height: 100%; display: flex; justify-content: space-between; align-items: flex-end; } ' +
            '.' + classes.tree + ' { height: 66%; } ' +
            '.' + classes.flower + ' { height: 30%; margin-right: 13%; } ' +
            '.' + classes.tree + ' img, .' + classes.flower + ' img { height: 100%; } ' +
            '.' + classes.survey + ' { position: absolute; width: 100%; height: 100%; top: 0; } ' +
            '.' + classes.banner + ' { position: relative; width: 42%; margin: auto; height: 100%; } ' +
            '.' + classes.title + ' { text-align: center; font-size: 30px; padding: 40px 0 15px 0; text-transform: uppercase; font-weight: 600; font-family: initial; color: black; } ' +
            '.' + classes.wrapper + ' .' + classes.introduction + ' { font-size: 16px; padding: 10% 15% 7% 15%; } ' +
            '.' + classes.steps + ' { padding: 0 30%; display: flex; justify-content: space-between; align-items: center; position: relative; } ' +
            '.' + classes.steps + ' p { width: 40px; height: 40px; background: #e6e6e6; border-radius: 50%; text-align: center; padding: 5px; font-weight: 600; font-family: initial; font-size: 20px; z-index: 2; color: #00000061; } ' +
            '.' + classes.steps + '::after { content: ""; width: 40%; height: 42%; position: absolute; top: 0; border-bottom: 2px solid #e6e6e6; z-index: 1; } ' +
            '.' + classes.main + ' { position: relative; background: white; margin-top: 25px; box-shadow: 0px 0px 4px 1px #bfbfbf; } ' +
            '.' + classes.butterfly + ' { position: absolute; top: -65px; left: 5%; } ' +
            '.' + classes.mash + ' { position: absolute; top: 25px; right: 5%; } ' +
            '.' + classes.butterfly + ' img, .' + classes.mash + ' img { height: 100%; } ' +
            '.' + classes.question + ' { text-align: center; padding: 80px 0 20px 0; font-size: 20px; font-weight: 600; color: black; } ' +
            '.' + classes.options + ' { position: relative; width: 70%; margin: auto; display: flex; justify-content: space-between; align-items: center; padding-bottom: 40px; } ' +
            '.' + classes.options + ' p { padding: 10px 20px; border-radius: 20px; width: 45%; cursor: pointer; color: black; font-weight: 600; border: 1px solid transparent; } ' +
            '.' + classes.options + ' [' + classes.dataOption + '="' + color.green + '"]:hover { background: ' + color.green + '; } ' +
            '.' + classes.options + ' [' + classes.dataOption + '="' + color.orange + '"]:hover { background: ' + color.orange + '; } ' +
            '.' + classes.buttons + ' { display: flex; justify-content: space-between; align-items: center; padding: 30px; border-top: 1px solid #bfbfbf; } ' +
            '.' + classes.buttons + '.' + classes.start + ' { justify-content: center; } ' +
            '.' + classes.buttons + ' button { height: 40px; width: 30%; border-radius: 0; text-transform: uppercase; font-size: 14px; font-weight: 600; } ' +
            '.' + classes.previous + ' { visibility: hidden; background: white; border: 1px solid black; } ' +
            '.' + classes.previous + ':hover { background: #e2e2e2; } ' +
            '.' + classes.next + ' { background: black; color: white;  border: none; } ' +
            '.' + classes.next + ':hover { background: #252525; } ' +
            'p.' + classes.active + ' { width: 45px; height: 45px; padding: 9px; background: white; color: black; } ' +
            '.' + classes.question + '.' + classes.result + ' { padding: 0 40px 20px 40px; font-size: 16px; } ' +
            '.' + classes.product + ' { position: relative; height: 270px; width: 70%; margin: auto; display: flex; justify-content: space-between; align-items: center; padding: 0; } ' +
            '.' + classes.left + ', .' + classes.right + ' { background-size: contain; background-position: center; background-repeat: no-repeat; width: 100%; height: 100%; display: block; } ' +
            '.' + classes.hide + ' { display: none !important; } ' +
            '.' + classes.error + ' { border: 1px solid red !important; } ' +
            '.' + classes.content + ' { width: 100%; padding: 0; } ' +
            '.' + classes.footer + ' { margin-top: 0; } ' +
            'ol.' + classes.breadcrumb + ' { margin-bottom: 0; } ';

        Insider.dom('head').append(
            '<style class="' + classes.style + '">' + (isOnSurveyPage ? surveyCss : iconCss) + '</style>'
        );
    };

    self.addClasses = function () {
        Insider.dom(selectors.content).addClass(classes.content);
        Insider.dom(selectors.footer).addClass(classes.footer);
        Insider.dom(selectors.breadcrumb).addClass(classes.breadcrumb);
    };

    self.addHtml = function () {
        var iconHtml =
            '<div class="' + classes.wrapper + '">' +
            '   <a href="' + urls.icon + '">' +
            '       <img src="' + images.icon + '">' +
            '   </a>' +
            '</div>';
        var surveyHtml =
            '<div class="' + classes.wrapper + '">' +
            '   <div class="' + classes.background + '"></div>' +
            '   <div class="' + classes.container + '">' +
            '       <div class="' + classes.bottom + '">' +
            '           <div class="' + classes.image + '">' +
            '               <div class="' + classes.tree + '">' +
            '                   <img src="' + images.tree + '">' +
            '               </div>' +
            '               <div class="' + classes.flower + '">' +
            '                   <img src="' + images.flower + '">' +
            '               </div>' +
            '           </div>' +
            '       </div>' +
            '       <div class="' + classes.survey + '">' +
            '           <div class="' + classes.banner + '">' +
            '               <div class="' + classes.progress + '">' +
            '                   <p class="' + classes.title + '"></p>' +
            '                   <div class="' + classes.steps + '">' +
            '                       <p ' + classes.dataStep + '="0">01</p>' +
            '                       <p ' + classes.dataStep + '="1">02</p>' +
            '                       <p ' + classes.dataStep + '="2">03</p>' +
            '                   </div>' +
            '               </div>' +
            '               <div class="' + classes.main + '">' +
            '                   <div class="' + classes.product + '">' +
            '                       <div class="' + classes.left + '"></div>' +
            '                       <div class="' + classes.right + '"></div>' +
            '                   </div>' +
            '                   <p class="' + classes.question + '"></p>' +
            '                   <div class="' + classes.options + '">' +
            '                       <p ' + classes.dataOption + '="' + color.green + '"></p>' +
            '                       <p ' + classes.dataOption + '="' + color.orange + '"></p>' +
            '                   </div>' +
            '                   <div class="' + classes.buttons + '">' +
            '                       <button class="' + classes.previous + '"></button>' +
            '                       <button class="' + classes.next + '"></button>' +
            '                   </div>' +
            '                   <div class="' + classes.butterfly + '">' +
            '                       <img src="' + images.butterfly + '">' +
            '                   </div>' +
            '                   <div class="' + classes.mash + '">' +
            '                       <img src="' + images.mash + '">' +
            '                   </div>' +
            '               </div>' +
            '           </div>' +
            '       </div>' +
            '   </div>' +
            '</div>';

        Insider.dom(isOnSurveyPage ? selectors.content : 'body').append(isOnSurveyPage ? surveyHtml : iconHtml);
    };

    self.buildIntroduction = function () {
        var introductionText = '<span>' + texts.introduction.body.join('</span><br><br><span>') + '</span>';

        Insider.dom('.' + classes.title).text(texts.introduction.heading);
        Insider.dom('.' + classes.question).html(introductionText).addClass(classes.introduction);
        Insider.dom('.' + classes.next).text(texts.buttons.start).attr(classes.dataAction, texts.buttons.start);
        Insider.dom('.' + classes.options + ', .' + classes.previous + ', .' +
            classes.steps + ', .' + classes.product).addClass(classes.hide);
        Insider.dom('.' + classes.buttons).addClass(classes.start);
    };

    self.setEvents = function () {
        Insider.eventManager.once('mousedown.survey:actions:' + variationId,
            '.' + classes.main,
            function (event) {
                if (event.button === 0 || event.which === 1) {
                    var current = {
                        action: Insider.dom(event.target).attr(classes.dataAction) || '',
                        option: Insider.dom(event.target).attr(classes.dataOption) || ''
                    };

                    current.action !== '' && self.processAction(current.action);
                    current.option !== '' && self.selectOption(current.option);
                }
            });
    };

    self.processAction = function (action) {
        switch (action) {
            case texts.buttons.start:
            case texts.buttons.play:
                self.buildSurvey();

                break;
            case texts.buttons.next:
            case texts.buttons.previous:
                self.proceedSurvey(action);

                break;
            case texts.buttons.shop:
                self.redirectResult();

                break;
            default:
                break;
        }
    };

    self.buildSurvey = function () {
        Insider.dom('.' + classes.title).text(texts.survey.heading);
        Insider.dom('.' + classes.question).removeClass(classes.introduction);
        Insider.dom('.' + classes.next).text(texts.buttons.next).attr(classes.dataAction, texts.buttons.next);
        Insider.dom('.' + classes.options + ', .' + classes.previous + ', .' + classes.steps)
            .removeClass(classes.hide);
        Insider.dom('.' + classes.buttons).removeClass(classes.start);
        Insider.dom('.' + classes.question).removeClass(classes.result);
        Insider.dom('.' + classes.product).addClass(classes.hide);

        self.updateStep(0);
        self.addQuestions(0);
        self.findSelectedOption();
    };

    self.updateStep = function (number) {
        if (0 <= number && number <= 2) {
            Insider.dom('.' + classes.active).removeClass(classes.active);
            Insider.dom('[data-ins-step="' + number + '"]').addClass(classes.active);

            self.activateButton(number > 0);
        }

        number > 2 ?
            Insider.dom('.' + classes.steps).addClass(classes.hide) :
            Insider.dom('.' + classes.steps).removeClass(classes.hide);
    };

    self.activateButton = function (status) {
        var currentStatus = status ? 'visible' : 'hidden';

        Insider.dom('.' + classes.previous).css('visibility', currentStatus);
        Insider.dom('.' + classes.previous).text(texts.buttons.previous)
            .attr(classes.dataAction, texts.buttons.previous);
    };

    self.proceedSurvey = function (action) {
        var isOptionSelected = Insider.dom('[' + classes.dataActive + '="true"]').exists();
        var isButtonPrevious = action === texts.buttons.previous;
        var currentStep = parseInt(Insider.dom('.' + classes.active).attr(classes.dataStep) || '-1');
        var currentAction = isButtonPrevious ?
            (currentStep - 1) : (currentStep + 1);

        if (isOptionSelected || isButtonPrevious) {
            self.getAnswer(isOptionSelected, isButtonPrevious, currentStep);
            self.resetOption();
            self.addQuestions(currentAction);
            self.updateStep(currentAction);
            currentAction > 2 && self.countResult();
        }

        self.findSelectedOption();
        !isButtonPrevious && self.addError(!isOptionSelected);
    };

    self.getAnswer = function (status, check, step) {
        var currentQuestion = Insider.dom('.' + classes.question).text().trim();
        var currentAnswer = Insider.dom('[' + classes.dataActive + '="true"]').text().trim();
        var currentPattern = Insider.dom('[' + classes.dataActive + '="true"]').attr(classes.dataOption) || '';
        var currentColor = currentPattern === color.orange ? 'orange' : 'green';
        var currentValue = self.findStoredQuestion(currentQuestion);

        if (status && !check) {
            currentValue.push({
                question: currentQuestion,
                answer: currentAnswer,
                type: currentPattern
            });

            self.setStorage(currentValue);
        }

        currentPattern !== '' && self.sendData(step, currentAnswer, currentColor);
    };

    self.findStoredQuestion = function (question) {
        var currentValue = [];

        lastSelectedOption = '';
        storageData = Insider.storage.localStorage.get(storageName) || [];

        currentValue = storageData.filter(function (item) {
            lastSelectedOption = item.question === question ?
                item.answer : lastSelectedOption;

            if (item.question !== question) {
                return item;
            }
        });

        return currentValue;
    };

    self.setStorage = function (value) {
        Insider.storage.localStorage.set({
            name: storageName,
            value: value,
            expires: 7
        });
    };

    self.resetOption = function () {
        Insider.dom('[' + classes.dataActive + '="true"]').attr('style', '');
        Insider.dom('[' + classes.dataActive + '="true"]').attr(classes.dataActive, 'false');
    };

    self.selectOption = function (pattern) {
        var currentPattern = Insider.dom('[' + classes.dataOption + '="' + pattern + '"]')
            .attr('style') || '';

        self.resetOption();
        self.addError(false);

        if (currentPattern === '') {
            Insider.dom('[' + classes.dataOption + '="' + pattern + '"]')
                .attr(classes.dataActive, 'true').css('background', pattern);
        }
    };

    self.addQuestions = function (number) {
        if (0 <= number && number <= 2) {
            var current = {
                question: texts.survey.question[number] || '',
                green: texts.survey.green[number] || '',
                orange: texts.survey.orange[number] || ''
            };

            Insider.dom('.' + classes.question).text(current.question);
            Insider.dom('[' + classes.dataOption + '="' + color.green + '"]')
                .text(current.green);
            Insider.dom('[' + classes.dataOption + '="' + color.orange + '"]')
                .text(current.orange);
        }
    };

    self.findSelectedOption = function () {
        var currentQuestion = Insider.dom('.' + classes.question).text().trim();

        self.findStoredQuestion(currentQuestion);

        if (lastSelectedOption !== '') {
            var currentPattern = Insider.dom('.' + classes.options + ' p:contains("' + lastSelectedOption + '")')
                .attr(classes.dataOption) || '';

            currentPattern !== '' && self.selectOption(currentPattern);
        }
    };

    self.addError = function (status) {
        if (status) {
            Insider.dom('.' + classes.options + ' p').addClass(classes.error);

            self.resetOption();
        } else {
            Insider.dom('.' + classes.options + ' p').removeClass(classes.error);
        }
    };

    self.countResult = function () {
        var orangeResult = 0;
        var greenResult = 0;

        storageData = Insider.storage.localStorage.get(storageName) || [];

        storageData.forEach(function (item) {
            if (item.type === color.green) {
                greenResult += 1;
            }

            if (item.type === color.orange) {
                orangeResult += 1;
            }
        });

        self.buildResult(orangeResult, greenResult);
    };

    self.buildResult = function (orange, green) {
        var resultTitle = orange > green ?
            texts.result.heading.orange : texts.result.heading.green;
        var resultBody = orange > green ?
            texts.result.body.orange : texts.result.body.green;
        var leftResult = orange > green ?
            images.result.orange.left : images.result.green.left;
        var rightResult = orange > green ?
            images.result.orange.right : images.result.green.right;

        isOrangeActive = orange > green;

        Insider.dom('.' + classes.title).text(resultTitle);
        Insider.dom('.' + classes.previous).text(texts.buttons.play)
            .attr(classes.dataAction, texts.buttons.play);
        Insider.dom('.' + classes.next).text(texts.buttons.shop)
            .attr(classes.dataAction, texts.buttons.shop);
        Insider.dom('.' + classes.question).text(resultBody).addClass(classes.result);
        Insider.dom('.' + classes.options).addClass(classes.hide);
        Insider.dom('.' + classes.product).removeClass(classes.hide);
        Insider.dom('.' + classes.left).css('background-image', 'url(' + leftResult + ')');
        Insider.dom('.' + classes.right).css('background-image', 'url(' + rightResult + ')');
    };

    self.redirectResult = function () {
        if (isOrangeActive !== null) {
            var urlResult = isOrangeActive ?
                urls.result.orange : urls.result.green;

            if (urlResult !== '') {
                window.location.href = urlResult;
            }
        }
    };

    self.sendData = function (order, answer, type) {
        var survey = {
            campaignId: 727,
            form_data: [{
                id: '7406741596772',
                question: texts.survey.question[0] || '',
                orange: '5407267690762',
                green: '5407267690761',
                answer: ''
            }, {
                id: '6381001891715',
                question: texts.survey.question[1] || '',
                orange: '1991113056008',
                green: '1156896013091',
                answer: ''
            }, {
                id: '4691157306019',
                question: texts.survey.question[2] || '',
                orange: '1605421908731',
                green: '6174302101915',
                answer: ''
            }]
        };
        var resultOrder = survey.form_data[order] || {};
        var result = {
            id: resultOrder.id || '',
            question: resultOrder.question || '',
            answerId: resultOrder[type] || '',
            answer: answer
        };

        var payload = {
            is_frameless: true,
            form_data: [{
                type: 'single',
                id: result.id,
                text: result.question,
                options: [{
                    id: result.answerId,
                    text: result.question + ' - ' + result.answer,
                    type: 'radio'
                }],
                required_question: 'true'
            }],
            uid: Insider.getUserId(),
            campaign_id: survey.campaignId,
            source: 'From the campaign ' + variationId,
            coupon_action: {
                type: 'none',
                coupon_code: '',
                email: ''
            }
        };

        if (result.id !== '' && result.question !== '' &&
            result.answerId !== '' && result.answer !== '') {
            Insider.request.post({
                url: 'https://carrier.useinsider.com/v1/form/save-questionnaire/shanghaitang',
                method: 'POST',
                timeout: 0,
                headers: {
                    'Accept': '*/*',
                    'Accept-Language': 'en-US,en;q=0.9',
                    'Content-Type': 'application/json',
                    'Pragma': 'no-cache',
                    'Cache-Control': 'no-cache',
                    'Content-Security-Policy': 'self'
                },
                data: JSON.stringify(payload)
            });
        }
    };

    return self.init();
};

true;
/* OPT-68912 END */