/* OPT-117753 START */
((self) => {
    'use strict';

    const builderId = 34;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const campaignCarSelector = 'a:has(div.tit:contains(그랜져))';
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        infoWrapper: `ins-info-wrapper-${ variationId }`,
        carImage: `ins-car-image-${ variationId }`,
        carInfoList: `ins-info-list-${ variationId }`,
        header: `ins-info-header-${ variationId }`,
    };
    const selectors = Object.keys(classes).reduce((accumulator, classesObjectKey) => {
        accumulator[classesObjectKey] = `.${ classes[classesObjectKey] }`;

        return accumulator;
    }, {});

    self.init = () => {
        if (variationId && !Insider.campaign.isControlGroup(variationId)) {
            self.setEventListeners();

            !Insider.dom('.recoVhcl.sheet_open').exists() && self.firstTimeClick();
        }

        Insider.campaign.custom.show(variationId);
    };

    self.setEventListeners = () => {
        Insider.eventManager.once(`touchend.campaign:box:${ variationId }`, campaignCarSelector, () => {
            self.reset();
            self.setCSS();
            self.buildHTML();
            self.setCloseEvent();
            self.setClickNextGoal();
        });
    };

    self.reset = () => {
        Insider.dom(`${ selectors.style }, ${ selectors.infoWrapper }, ${ selectors.carImage }`).remove();
    };

    self.setCSS = () => {
        const { carImage, infoWrapper, carInfoList } = selectors;

        const styleText =
        `${ carImage } {
            margin-bottom: 12px;
        }
        ${ infoWrapper } {
            color: #000000 !important;
            font-size: 14px !important;
        }
        ${ infoWrapper } div {
            margin-top: 25px;
        }
        ${ infoWrapper } div:last-child {
            margin-top: 0px;
        }
        ${ carInfoList } {
            padding: 0 20px;
        }
        ${ carInfoList } li{
            list-style-type: disc !important;
            margin-top: 8px;
        }`;

        Insider.dom('<style>').addClass(classes.style).html(styleText).appendTo('head');
    };

    self.buildHTML = () => {
        const { carImage, infoWrapper, carInfoList, header } = classes;
        const imageSource = 'https://image.useinsider.com/hyundaicapitalcom/defaultImageLibrary/2-1679314341.jpeg';

        const carImageHTML = `<img class="${ carImage }" src="${ imageSource }" alt="">`;
        const campaignText =
        `<div class="${ infoWrapper }">
            <div class="${ header }"><b>[현대캐피탈 자동차 이용프로그램 상품정보]</b></div>
            <ul class="${ carInfoList }">
                <li>중도해지 수수료 : 잔여 렌트료X수수료율(개별 약정)</li>
                <li>중도 인수 규정손해금 : 미회수원금X(1+규정손해율 0~5.0%)</li>
                <li>승계 수수료 : 승계금액 X 1%</li>
                <li>초과운행 부담금 : 초과운행거리(km)Xkm당(80~150원 차종별 상이) 초과운행료</li>
                <li>반환지연금: 일 렌트료 X 경과일수 X 200%</li>
                <li>매입 수수료: 차량가격의 8%</li>
                <li><b>연체 이자율 : 20%</b></li>
                <li>중도해지 수수료 및 중도 인수 규정손해금은 중도해지 시점과 상품에 따라 차등 적용됩니다.</li>
                <li>이용기간 만료 후 고객 명의로 차량 이전 시 취득세 별도 납부가 필요합니다.</li>
                <li>계약을 체결하기 전에 상품설명서와 약관을 확인하시기 바랍니다.</li>
            </ul>
            <div>광고제작월 : 2023. 3</div>
            <div>준법감시심의필 제230310-011호(2023. 03. 10~2024. 03. 09)</div>
        </div>`;

        Insider.dom('.recoVhcl #appAdvice_Car').prepend(carImageHTML);
        Insider.dom('.recoVhcl #appAdvice_Car').append(campaignText);
    };

    self.setCloseEvent = () => {
        Insider.eventManager.once(`touchend.close:button:${ variationId }`, '.recoVhcl .s_close', () => {
            Insider.eventManager.off(`touchend.close:button:${ variationId }`, '.recoVhcl .s_close');
            Insider.eventManager.off(`click.next:button-${ variationId }`, '.btn:contains(다음)');

            self.reset();
        });
    };

    self.setClickNextGoal = () => {
        if (typeof Insider.__external.sendCustomGoal === 'function') {
            Insider.eventManager.once(`click.next:button-${ variationId }`, '.btn:contains(다음)', () => {
                Insider.__external.sendCustomGoal(builderId, 4, true);
            });
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is Not function : freejs');
        }
    };

    self.firstTimeClick = () => {
        Insider.dom(campaignCarSelector).click();

        self.reset();
        self.setCSS();
        self.buildHTML();
        self.setCloseEvent();
        self.setClickNextGoal();
    };

    Insider.fns.onElementLoaded(campaignCarSelector, self.init).listen();
})({});

false;
/* OPT-117753 END */

/* OPT-116006 START */
((self) => {
    'use strict';

    const builderId = 28;
    const variationId = Insider.campaign.userSegment.segments[builderId];
    const popupTexts = ['운용형 중도해지 손해배상금 및 승계 수수료는 중도해지 시점과 상품에 따라 차등 적용됩니다.',
        '운용형 가치감가비용은 차종, 훼손부위에 따라 차등 적용됩니다.',
        '규정 손해배상금률은 만기 3개월 전부터 만기일까지 매입 시 0%입니다.',
        '자유반납형 24/36개월 이용 후 중도상환 수수료 면제는 이용기간 48/60개월 조건입니다.',
        '인지세는 당사와 고객이 각 50%씩 부담하며, 월 납입금에 포함됩니다.',
        '대출취급이 부적정한 경우(연체금 보유, 신용점수 낮음) 대출이 제한될 수 있습니다.',
        '금융소비자는 금융소비자보호법 제19조 제1항에 따라 해당상품 또는 서비스에 대하여 설명을 받을 권리가 있으며, 그 설명을 듣고 내용을 충분히 이해한 후 거래하시기 바랍니다.',
        '계약을 체결하기 전에 금융상품설명서와 약관을 확인하시기 바랍니다.',
        '"상환능력에 비해 대출금이 과도할 경우, 귀하의 개인신용평점이 하락할 수 있습니다."'];
    const imageUrl = 'https://image.useinsider.com/hyundaicapitalcom/defaultImageLibrary/20211220000168_0%20%281%29-1677749571.jpeg';

    self.init = () => {
        self.setEvents();

        Insider.eventManager.once(`click.car:select:button-${ variationId }`, '.img_list li a[href*=\"GNJS\"]', () => {
            Insider.fns.onElementLoaded('.sheet_open', () => {
                setTimeout(() => {
                    self.buildHtml();
                    self.createTextElements();
                }, 1500);
            }).listen();
        });
    };

    self.setEvents = () => {
        Insider.fns.onElementLoaded('.container.concarselect_box', () => {
            setTimeout(() => {
                Insider.dom('.img_list li a[href*="GNJS"]').click();
            }, 2000);
        }).listen();
    };

    self.buildHtml = () => {
        const bannerImageHtml = `<img class="ins-banner-image-${ variationId }" src="${ imageUrl }"></img>`;
        const bannerTextHtml = `<div class="ins-popup-text-wrapper-${ variationId }"></div>`;

        Insider.dom('.sheet_open .sheet.full_lpop').addClass(`ins-popup-fixer-${ variationId }`);
        Insider.dom('.s_body.advice_car').prepend(bannerImageHtml);
        Insider.dom(bannerTextHtml).insertAfter('.pr_list');

        if (typeof Insider.__external.sendCustomGoal === 'function') {
            Insider.eventManager.once(`click.banner:image-${ variationId }`, '.ins-banner-image-c14', () => {
                Insider.__external.sendCustomGoal(builderId, 4, true);
            });

            Insider.eventManager.once(`click.next:button-${ variationId }`, '.btn.full.active', () => {
                Insider.__external.sendCustomGoal(builderId, 4, true);
            });
        } else {
            Insider.logger.log('Insider.__external.sendCustomGoal is Not function : freejs');
        }

        Insider.fns.onElementLoaded('.s_close', () => {
            Insider.eventManager.once(`click.close:button-${ variationId }`, '.s_close:last', () => {
                Insider.dom(`.ins-banner-image-${ variationId }`).remove();
                Insider.dom(`.ins-popup-text-wrapper-${ variationId }`).remove();
            });
        }).listen();
    };

    self.createTextElements = () => {
        popupTexts.forEach(function (popupText, index) {
            const html = `<div class="ins-popup-text-${ variationId } ins-text-${ index }-${ variationId }">${
                popupText }</div>`;

            Insider.dom(`.ins-popup-text-wrapper-${ variationId }`).append(html);
        });
    };

    self.init();
})({});
/* OPT-116006 END */