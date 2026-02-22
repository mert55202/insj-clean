/* OPT-157209 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 5365 : 5366;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    // Storage keys
    const oneDayCloseStorageName = `ins-one-day-close-157209-${ variationId }`;
    const closeButtonStorageName = `ins-close-button-157209-${ variationId }`; // (보관용, 사용 안함)
    const ctaButtonStorageName   = `ins-cta-button-157209-${ variationId }`; // (보관용, 사용 안함)

    // Goals (유지)
    const goals = {
        web: { cta: 243, close: 241, oneDayClose: 242 },
        mobile: { cta: 246, close: 244, oneDayClose: 245 }
    }[Insider.browser.getPlatform()];

    // Config
    const config = {
        //redirectionLink: 'https://chatbot.lguplus.com/?fromChan=ADDSAFE',
        image: 'https://web-image.useinsider.com/upluscokrprd/defaultImageLibrary/uh_popup_usimSelf_250919-1758257540.png',
        imageAlternative: '꼭 확인해 주세요 아래의 경우에는 번호이동이 제한될 수 있어요. 본인 인증 실패 기간 제한(93일 이내 이동 제한) 회선 상태 문제(정치, 체납 등)',
        //ctaButton: '폰케어 AI 상담하기',
        oneDayCloseButton: '오늘 하루 보지 않기',
        closeButtonSeperation: '|',
        closeButton: '닫기',
        targetPage: isDesktop ? 'https://lguplus.com/mobile/self-usim/activate?regType=&selfYn=true&dvicType=U-5G02&usimYn=Y' :
            'https://lguplus.com/mobile/self-usim/activate?regType=&selfYn=true&dvicType=U-5G02&usimYn=Y',
        targetPage2: isDesktop ? 'https://lguplus.com/mobile/self-esim/activate?regType=&selfYn=true&dvicType=E-5G02' :
            'https://lguplus.com/mobile/self-esim/activate?regType=&selfYn=true&dvicType=E-5G02',
        signupPage: isDesktop ? 'https://lguplus.com/signup/mobile' :
            'https://lguplus.com/signup/mobile',
        signupPage2: isDesktop ? 'https://lguplus.com/signup/esim' :
            'https://lguplus.com/signup/esim',
    };

    // Class names
    const classes = {
        style: `ins-custom-style-${ variationId }`,
        wrapper: `ins-custom-wrapper-${ variationId }`,
        container: `ins-custom-container-${ variationId }`,
        image: `ins-image-${ variationId }`,
        // ctaButtonContainer: `ins-cta-button-container-${variationId}`, // 제거
        // ctaButton: `ins-cta-button-${variationId}`,                     // 제거
        closeButtonContainer: `ins-close-button-container-${ variationId }`,
        oneDayCloseButton: `ins-one-day-close-button-${ variationId }`,
        closeButton: `ins-close-button-${ variationId }`,
        overlay: `ins-custom-overlay-${ variationId }`,
        goal: `sp-custom-${ variationId }-1`,
    };

    // Selectors
    /* OPT-204708 START */
    const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
        createdSelector[key] = `.${ classes[key] }`, createdSelector
    ), {
        deviceName: isDesktop ? '.mobile-form-info-title > .name' : '.prebook-kv-wrap__title',
        checkButton: isDesktop ? 'button:contains(인증완료)' :
            'button:contains(인증완료)',
        applyButton: 'button:contains(가입 신청하기)',
        applyButton2: 'button:contains(가입 신청)'
    });
    /* OPT-204708 END */

    // Init
    self.init = () => {
        // "오늘 하루 보지 않기"만 체크 → true면 노출 차단
        if (variationId) {
            /* OPT-204708 START */
            self.reset();
            self.checkPages();

            if (Insider.storage.localStorage.get(`ins-page-check-${ variationId }`)?.check &&
                !Insider.storage.localStorage.get(oneDayCloseStorageName)) {
                self.buildCampaign();
            }
        }
    };

    self.buildCampaign = () => {
        if (!Insider.campaign.isControlGroup(variationId)) {
            self.buildCSS();
            self.buildHTML();
            self.setEvents();
        }

        Insider.campaign.custom.show(variationId);
    };

    // Reset
    self.reset = () => {
        const { style, wrapper, overlay } = selectors;

        Insider.dom(`${ style }, ${ wrapper }, ${ overlay }`).remove();
    };

    self.checkPages = () => {
        const { applyButton, checkButton, applyButton2 } = selectors;

        if (Insider.fns.has(Insider.fns.parseURL().rawHref, config.targetPage)) {
            Insider.eventManager.once(`click.apply:button:${ variationId }`, `${ applyButton }`, () => {
                if (Insider.dom('#fee-select-2').is(':checked') && !Insider.dom('.c-components-priceplan__body').exists()) {
                    Insider.storage.localStorage.set({
                        name: `ins-page-check-${ variationId }`,
                        value: { page: true },
                        expires: 30
                    });
                }
            });
        }

        if (Insider.fns.has(Insider.fns.parseURL().rawHref, config.targetPage2)) {
            Insider.eventManager.once(`click.apply:button:${ variationId }`, `${ applyButton2 }`, () => {
                if (Insider.dom('#fee-select-2').is(':checked') && Insider.dom('strong:contains(모델명)').exists()
                    && Insider.dom('#fee-select-2:checked').is(':checked')) {
                    Insider.storage.localStorage.set({
                        name: `ins-page-check-${ variationId }`,
                        value: { page: true },
                        expires: 30
                    });
                }
            });
        }

        if (Insider.fns.has(Insider.fns.parseURL().rawHref, config.signupPage) ||
            Insider.fns.has(Insider.fns.parseURL().rawHref, config.signupPage2)) {
            Insider.eventManager.once(`click.signup:button:${ variationId }`, `${ checkButton }`, () => {
                Insider.storage.localStorage.set({
                    name: `ins-page-check-${ variationId }`,
                    value: { page: true },
                    expires: 30
                });

                self.buildCampaign();
            });
        }
    };

    // CSS
    self.buildCSS = () => {
        const {
            container, wrapper, image: img,
            closeButtonContainer, oneDayCloseButton, closeButton, overlay
        } = selectors;

        const css = `
        ${ wrapper } {
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 1000;
          width: 320px;
        }
        ${ container } {
          display: flex;
          flex-direction: column;
          width: 100%;
          border-radius: 25px;
          overflow: hidden;
        }
        ${ img } {
          border-radius: 25px 25px 0 0;
          aspect-ratio: 16 / 19;
          width: 100%;
          display: block;
          pointer-events: none; /* 이미지 클릭 불가 */
          user-select: none;
        }
        ${ closeButtonContainer } {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          margin: 10px 0;
          font-weight: 700;
          color: #fff;
        }
        ${ closeButtonContainer } span {
          font-size: 12px;
        }
        ${ oneDayCloseButton }, ${ closeButton } {
          cursor: pointer;
        }
        ${ overlay } {
          position: fixed;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          background-color: #000;
          opacity: 0.6;
          z-index: 999;
        }
      `;

        Insider.dom('<style>').addClass(classes.style).html(css).appendTo('head');
    };

    // HTML (CTA 영역 완전 제거, 주석으로 보관)
    self.buildHTML = () => {
        const {
            container, wrapper, image: img,
            closeButtonContainer, oneDayCloseButton: oneDay, closeButton: close, overlay, goal
        } = classes;

        const {
            oneDayCloseButton, closeButton, closeButtonSeperation, image, imageAlternative
        // ctaButton // 보관용
        } = config;

        const html = `
        <div class="${ wrapper }">
          <div class="${ container } ${ goal }">
            <img class="${ img }" src="${ image }" alt="${ imageAlternative }"/>
            <!--
            <div class="${ /* classes.ctaButtonContainer */ '' }">
              <div class="${ /* classes.ctaButton */ '' }">${ /* ctaButton */ '' }</div>
            </div>
            -->
          </div>
          <div class="${ closeButtonContainer }">
            <div class="${ oneDay }">${ oneDayCloseButton }</div>
            <span>${ closeButtonSeperation }</span>
            <div class="${ close }">${ closeButton }</div>
          </div>
        </div>
        <div class="${ overlay }"></div>
      `;

        Insider.dom('body').append(html);
    };

    // Events (CTA 핸들러 제거, 닫기는 저장 안 함)
    self.setEvents = () => {
        const { oneDayCloseButton, closeButton } = selectors;
        const { close, oneDayClose /*, cta*/ } = goals;

        // CTA 클릭 핸들러 (보관용 주석)
        /*
      Insider.eventManager.once(`click.cta:button:${variationId}`, selectors.ctaButton, () => {
        Insider.utils.opt.sendCustomGoal(builderId, cta, false);
        Insider.campaign.custom.storeJoinLog(variationId);
        Insider.campaign.custom.updateCampaignCookie({ joined: true }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
        sessionStorage.setItem(ctaButtonStorageName, 'true');
        window.open(config.redirectionLink, '_blank');
      });
      */

        // 닫기 / 오늘 하루 보지 않기
        Insider.eventManager.once(`click.close:button:${ variationId }`, `${ closeButton }, ${ oneDayCloseButton }`, (event) => {
            if (event.target.className === classes.oneDayCloseButton) {
                // 오늘 하루 보지 않기 → 저장 (다음 방문 미노출)
                Insider.utils.opt.sendCustomGoal(builderId, oneDayClose, false);
                Insider.storage.localStorage.set({
                    name: oneDayCloseStorageName,
                    value: true,
                    expires: Insider.dateHelper.addDay(1)
                });
            } else {
                // 닫기 → 저장하지 않음 (다음 방문에 다시 노출)
                Insider.utils.opt.sendCustomGoal(builderId, close, false);
                // 저장 로직 제거:
                // Insider.storage.session.set({ name: closeButtonStorageName, value: true });
            }
            self.reset();
        });
    };

    // Goal sender
    self.sendCustomGoal = (goalId) => {
        Insider.utils.opt.sendCustomGoal(builderId, goalId, false);
    };

    return self.init();
})({});
/* OPT-157209 END */