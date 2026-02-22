// 2025.02.11 - fave _ inlinebanner 노출요건 수정 및 링크 이벤트 강제 차단 추가
// 2025.01.21 - add alt text 
// 2024.12.31 - fave _ impressionCount 로직 추가, popup 버튼 텍스트 커스텀 방식으로 변경, inline 위치 타입 지정
// 2024.12.26 - fave _ 레이어팝업, 토스트팝업 이미지 넓이 100% 처리
// 2024.12.24 - fave _ 레이어팝업, 토스트팝업 이미지, 링크 등록방식 커스텀 방식으로 변경
// 2024.12.20 - fave _ 디자인 수정 및 추가
// 2024.10.28 - added message box template
// 2024.10.23 - edit page_url
// 2024.10.16 - change event parameters(encrypt) 
// 2024.10.08 - remove click data tracking for buttons
// 2024.10.04 - add dcrm_camp_id 
// 2024.10.02 - Fix saveCampaignData callback part
// 2024.09.30 - Custom Banner Imaage OK

(function (global) {
    global.customInsider = global.customInsider || {};
  
    function initializeCampaign({
        targetingInfo = {},
        designOptions = {},
        triggerOptions = {},
        customOptions = {},
        buttonOptions = [],
        testFlightMode = false,
    }) {
  
        const {
            custEntrNo,
            hldrCustNo,
            channelCode,
            recoArea,
            recoLocate,
            targetCampaignId
        } = targetingInfo;
  
        const {
            campaignType,
            useDimmedBackground = false,
            inlineElementSelector = ""
        } = designOptions;
  
        const {
            bannerImageUrl,
            bannerTextTitle,
            bannerTextDesc,
            bannerLinkUrl,
            closeAfter
        } = customOptions;
  
        const {
            triggerType = "pageLoad",
            triggerElementSelector = ""
        } = triggerOptions;
  
        const timestamp = Date.now();
  
        var callUrl = `https://rcrm.uplus.co.kr/api/get/mblPiorTrgetInfoInq?custEntrNo=${custEntrNo}&hldrCustNo=${hldrCustNo}&channelCode=${channelCode}&recoArea=${recoArea}&recoLocate=${recoLocate}`;
  
        Insider.request.get({
            url: callUrl,
            success: function (response) {
                response = JSON.parse(response.responseText);
  
                if (response.SERVER_RESULT.resultCode === "0") {
                    var campaignList = response.SERVER_RESULT.campaignList;
  
                    var campaignData = targetCampaignId
                        ? campaignList.find(function (campaign) {
                            return campaign.campaignId === targetCampaignId;
                        })
                        : campaignList.find(function (campaign) {
                            return campaign.priority === "1";
                        });
  
                    if (campaignData) {
                        initCampaign(campaignData);
                    } else {
                        console.error("Target campaign or priority campaign not found.");
                    }
                } else {
                    console.error("Failed to retrieve campaign data:", response.SERVER_RESULT.resultDesc);
                }
            },
            error: function (error) {
                console.error("AJAX request failed:", error);
            }
        });
  
        function initCampaign(campaignData) {
  
            if (!shouldShowCampaign(campaignData.campaignId)) {
                console.log("Campaign closed for today.");
                return;
            }
  
  
            if (triggerType === 'pageLoad') {
                runCampaign(campaignData);
                updateImpressionCount(targetingInfo.targetBuilderId);
            } else if (triggerType === 'click' && triggerElementSelector) {
                var triggerElement = document.querySelector(triggerElementSelector);
                if (triggerElement) {
                    triggerElement.addEventListener('click', function () {
                        runCampaign(campaignData);
                        updateImpressionCount(targetingInfo.targetBuilderId);
                    });
                } else {
                    waitForElement(triggerElementSelector, function () {
                        document.querySelector(triggerElementSelector).addEventListener('click', function () {
                            runCampaign(campaignData);
                            updateImpressionCount(targetingInfo.targetBuilderId);
                        });
                    });
                }
            } else {
                console.error('Invalid trigger type or missing trigger element selector.');
            }
        }
  
        function updateImpressionCount(builderId) {
          var key = `camp_${builderId}_impression`;
          var impressionData = spApi.localStorageGet(key);
          var impressionCount = impressionData !== null ? parseInt(JSON.parse(impressionData).data) : 0;
          impressionCount++;
  
          Insider.storage.localStorage.set({
              name: key,
              value: impressionCount,
              expires: 30
          }, 'localStorage', false);
        }
  
        function runCampaign(campaignData) {
            switch (campaignType) {
                case 'inline':
                    runInlineCampaign(campaignData);
                    break;
                case 'popup':
                    runPopupCampaign(campaignData, useDimmedBackground);
                    break;
                case 'toast':
                    runToastCampaign(campaignData, useDimmedBackground);
                    break;
                case 'messageBox':
                    runMessageBoxCampaign(campaignData);
                    break;
                default:
                    console.error('Invalid campaign type');
            }
        }
  
        function runInlineCampaign(campaignData) {
            /* ZEN-209543 START */
            const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(targetingInfo.targetBuilderId);
            /* ZEN-209543 END */
            var selectedImageSrc = customOptions.bannerImageUrl || campaignData.imgUrl;
            var inlineLinkUrl = customOptions.bannerLinkUrl || campaignData.landingUrl;
            var insertionType = designOptions.insertionType || 'before';
            var htmlContent = `<div class="ins-custom-wrapper-${ variationId }">
                                    <div class='ins-inline'>
                                        <div class='ins-block'>
                                            <div class='ins-block-content'>
                                                <a id="inlineBannerLink-${timestamp}">
                                                    <img src="${selectedImageSrc}" class='ins-block-image' style='width:100%;'/>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>`;
        
            var inlineElement = document.querySelector(inlineElementSelector);
            if (inlineElement) {
                if (insertionType === 'before') {
                    inlineElement.insertAdjacentHTML('beforebegin', htmlContent);
                } else if (insertionType === 'after') {
                    inlineElement.insertAdjacentHTML('afterend', htmlContent);
                }
            } else {
                waitForElement(inlineElementSelector, function () {
                    var dynamicInlineElement = document.querySelector(inlineElementSelector);
                    if (insertionType === 'before') {
                        dynamicInlineElement.insertAdjacentHTML('beforebegin', htmlContent);
                    } else if (insertionType === 'after') {
                        dynamicInlineElement.insertAdjacentHTML('afterend', htmlContent);
                    }
                });
            }
        
            document.getElementById(`inlineBannerLink-${timestamp}`).addEventListener('click', function (e) {
                e.preventDefault(); // 기본 동작 차단
                e.stopPropagation(); // 부모 요소로 이벤트 전파 차단
                e.stopImmediatePropagation(); // 다른 이벤트 리스너 실행 차단
        
                if (!testFlightMode) {
                    saveCampaignData('clicked', campaignData, function () {
                        if (navigator.userAgent.indexOf('MobileCS') > -1) {
                            window.upcs.pluginOpenBrowser({ url: inlineLinkUrl });
                        } else {
                            window.open(inlineLinkUrl, '_blank');
                        }
                    });
                } else {
                    if (navigator.userAgent.indexOf('MobileCS') > -1) {
                        window.upcs.pluginOpenBrowser({ url: inlineLinkUrl });
                    } else {
                        window.open(inlineLinkUrl, '_blank');
                    }
                }
            });
        
            if (!testFlightMode) {
                saveCampaignData('saw', campaignData);
            }
        }
  
        function runPopupCampaign(campaignData, useDimmedBackground) {
            var selectedImageSrc = customOptions.bannerImageUrl || campaignData.imgUrl;
            var popupLinkUrl = customOptions.bannerLinkUrl || campaignData.landingUrl;
            var popupAlt = customOptions.bannerAlt || '대체텍스트';
            var popupLinkText = customOptions.bannerButtonText || '이벤트 확인하기';
            var htmlContent = `<div class="ins-popup-full-image-${timestamp} ins-popup" style="display:none;">
                                    <div class='ins-banner'>
                                        <a id="popupBannerLink-${timestamp}">
                                            <img src="${selectedImageSrc}" alt="${popupAlt}" class='ins-popup-image'/>
                                            <div class='ins-btn-text'>
                                              <span>${popupLinkText}</span>
                                            </div>
                                        </a>
                                    </div>
                                    ${getButtonHTML(buttonOptions, timestamp)}
                                </div>`;
  
            if (useDimmedBackground) {
                addDimmedBackground(timestamp);
            }
  
            document.body.insertAdjacentHTML('beforeend', htmlContent);
            document.querySelector(`.ins-popup-full-image-${timestamp}`).style.display = 'block';
  
            document.querySelectorAll(`.ins-buttons-${timestamp}`).forEach(button => {
                button.addEventListener('click', function () {
                    const action = button.getAttribute('data-action');
                    handleButtonClick(campaignData.campaignId, action, timestamp);
                });
            });
  
            if (useDimmedBackground) {
                var overlay = document.querySelector(`.dimmed-overlay-${timestamp}`);
                overlay.style.display = 'block';
                overlay.addEventListener('click', closePopup);
            }
  
            document.getElementById(`popupBannerLink-${timestamp}`).addEventListener('click', function (e) {
                e.preventDefault();
  
                if (!testFlightMode) {
                    saveCampaignData('clicked', campaignData, function () {
                        if (navigator.userAgent.indexOf('MobileCS') > -1) {
                            window.upcs.pluginOpenBrowser({ url: popupLinkUrl });
                        } else {
                            window.open(popupLinkUrl, '_blank');
                        }
                    });
                } else {
                    if (navigator.userAgent.indexOf('MobileCS') > -1) {
                        window.upcs.pluginOpenBrowser({ url: popupLinkUrl });
                    } else {
                        window.open(popupLinkUrl, '_blank');
                    }
                }
            });
  
            if (!testFlightMode) {
                saveCampaignData('saw', campaignData);
            }
        }
  
        function runToastCampaign(campaignData, useDimmedBackground) {
            var selectedImageSrc = customOptions.bannerImageUrl || campaignData.imgUrl;
            var toastLinkUrl = customOptions.bannerLinkUrl || campaignData.landingUrl;
            var htmlContent = `<div class="ins-toast-message-${timestamp} ins-toast" style="display:none;">
                                    <div class='ins-toast-content'>
                                        <a id="toastBannerLink-${timestamp}">
                                            <img src="${selectedImageSrc}" class='ins-toast-image'/>
                                        </a>
                                    </div>
                                    ${getButtonHTML(buttonOptions, timestamp)}
                                </div>`;
  
            if (useDimmedBackground) {
                addDimmedBackground(timestamp);
            }
  
            document.body.insertAdjacentHTML('beforeend', htmlContent);
            var toastElement = document.querySelector(`.ins-toast-message-${timestamp}`);
            toastElement.style.display = 'block';
            toastElement.style.animation = 'slideUp 0.5s ease-out';
  
            document.querySelectorAll(`.ins-buttons-${timestamp}`).forEach(button => {
                button.addEventListener('click', function () {
                    const action = button.getAttribute('data-action');
                    handleButtonClick(campaignData.campaignId, action, timestamp);
                });
            });
  
            if (useDimmedBackground) {
                var overlay = document.querySelector(`.dimmed-overlay-${timestamp}`);
                overlay.style.display = 'block';
                overlay.addEventListener('click', closeToast);
            }
  
            document.getElementById(`toastBannerLink-${timestamp}`).addEventListener('click', function (e) {
                e.preventDefault();
  
                if (!testFlightMode) {
                    saveCampaignData('clicked', campaignData, function () {
                        if (navigator.userAgent.indexOf('MobileCS') > -1) {
                            window.upcs.pluginOpenBrowser({ url: toastLinkUrl });
                        } else {
                            window.open(toastLinkUrl, '_blank');
                        }
                    });
                } else {
                    if (navigator.userAgent.indexOf('MobileCS') > -1) {
                        window.upcs.pluginOpenBrowser({ url: toastLinkUrl });
                    } else {
                        window.open(toastLinkUrl, '_blank');
                    }
                }
            });
  
            if (!testFlightMode) {
                saveCampaignData('saw', campaignData);
            }
        }
  
        function runMessageBoxCampaign(campaignData) {
            var selectedImageSrc = customOptions.bannerImageUrl || 'https://play-lh.googleusercontent.com/mR22ZyB-uDv5G1APerKY8LRCNfG3NH4S-z8B0caZW4B2OrDPGUYOxYanGthS-hFsVtgt=w240-h480-rw';
            var selectedTextTitleSrc = customOptions.bannerTextTitle || '(광고) 당신의 U+';
            var selectedTextDescSrc = customOptions.bannerTextDesc || '데이터가 부족하다면? 딱 맞는 요금제 추천!';
            var selectedLinkSrc = customOptions.bannerLinkUrl || 'https://www.lguplus.com/mobile/plan/mplan/5g-all';
  
            var htmlContent = `<div class="ins-message-box-wrapper-${timestamp} ins-message-box" style="display:none;">
                                    <img src="${selectedImageSrc}" class="ins-message-box-icon"/>
                                    <div class="ins-message-box-text" style="display: flex; flex-direction: column;">
                                        <span class="ins-message-box-title">${selectedTextTitleSrc}</span>
                                        <span class="ins-message-box-desc">${selectedTextDescSrc}</span>
                                    </div>
                                </div>`;
  
            document.body.insertAdjacentHTML('beforeend', htmlContent);
            var messageBox = document.querySelector(`.ins-message-box-wrapper-${timestamp}`);
            messageBox.style.display = 'flex';
  
            let removeAfter = 5000;
            if (customOptions.closeAfter != null) {
                const parsedValue = parseInt(customOptions.closeAfter) * 1000;
                if (!isNaN(parsedValue) && parsedValue > 0) {
                    removeAfter = parsedValue;
                }
            }
  
            const hideTimeout = setTimeout(() => {
                if (messageBox) {
                    messageBox.remove();
                }
            }, removeAfter);
  
            document.querySelectorAll(`.ins-buttons-${timestamp}`).forEach(button => {
                button.addEventListener('click', function () {
                    const action = button.getAttribute('data-action');
                    handleButtonClick(campaignData.campaignId, action, timestamp);
                });
            });
  
  
            messageBox.addEventListener('click', function (e) {
                e.preventDefault();
  
                // clearTimeout(hideTimeout);
  
                if (!testFlightMode) {
                    saveCampaignData('clicked', campaignData, function () {
                        if (navigator.userAgent.indexOf('MobileCS') > -1) {
                            window.upcs.pluginOpenBrowser({ url: selectedLinkSrc });
                        } else {
                            window.open(selectedLinkSrc, '_blank');
                        }
                    });
                } else {
                    if (navigator.userAgent.indexOf('MobileCS') > -1) {
                        window.upcs.pluginOpenBrowser({ url: selectedLinkSrc });
                    } else {
                        window.open(selectedLinkSrc, '_blank');
                    }
                }
  
                // messageBox.remove();
            });
  
            if (!testFlightMode) {
                saveCampaignData('saw', campaignData);
            }
        }
  
        function getButtonHTML(buttonOptions, timestamp) {
            if (buttonOptions.length === 0) {
                return '';
            }
            return `<div class="ins-button-container-${timestamp}" style="display: flex;">
                        ${buttonOptions.map((button, index) =>
                `<div class="ins-button-${index}-${timestamp} ins-buttons-${timestamp} ins-button" style="flex: 1; text-align: center; padding: 10px; cursor: pointer;" data-action="${button.action}" data-timestamp="${timestamp}">
                                ${button.label}
                            </div>`
            ).join('')}
                    </div>`;
        }
  
        function handleButtonClick(item, action, timestamp) {
            if (action === 'close_for_today') {
                closeForToday(item, timestamp);
            } else if (action === 'close') {
                closeCampaign(timestamp);
            }
  
            // if (!testFlightMode) {
            //     saveCampaignData(action, { campaignId: timestamp });
            // }
        }
  
        function closeForToday(item, timestamp) {
            const today = new Date().toISOString().split('T')[0];
            localStorage.setItem(`campaign_closed_${item}`, today);
            closeCampaign(timestamp);
        }
  
        function closeCampaign(timestamp) {
            const popupElement = document.querySelector(`.ins-popup-full-image-${timestamp}`);
            const msgBoxElement = document.querySelector(`.ins-message-box-wrapper-${timestamp}`);
            const toastElement = document.querySelector(`.ins-toast-message-${timestamp}`);
            const overlay = document.querySelector(`.dimmed-overlay-${timestamp}`);
  
            if (popupElement) popupElement.style.display = 'none';
            if (msgBoxElement) msgBoxElement.style.display = 'none';
            if (toastElement) toastElement.style.display = 'none';
            if (overlay) overlay.style.display = 'none';
        }
  
        function shouldShowCampaign(item) {
            const today = new Date().toISOString().split('T')[0];
            const lastClosedDate = localStorage.getItem(`campaign_closed_${item}`);
  
            return lastClosedDate !== today;
        }
  
        function addDimmedBackground(timestamp) {
            var overlayDiv = document.createElement("div");
            overlayDiv.className = `dimmed-overlay-${timestamp}`;
            overlayDiv.style = "position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0, 0, 0, 0.75); z-index: 9998; display: none;";
            document.body.insertBefore(overlayDiv, document.body.firstChild);
        }
  
        function saveCampaignData(action, campaignData, callback) {
            Insider.track('events', [{
                event_name: 'campaign_logs',
                event_params: {
                    custom: {
                        user_action: action,
                        encrypt_cust_no: insider_object.user.custom.encrypt_cust_no,
                        encrypt_entr_no: insider_object.user.custom.encrypt_entr_no,
                        page_url: location.href,
                        page_type: insider_object.page.type,
                        dcrm_camp_id: campaignData.campaignId,
                        dcrm_priority: campaignData.priority,
                        dcrm_seg: `${campaignData.segId}|${campaignData.segName}`,
                        dcrm_camp: `${campaignData.campaignId}|${campaignData.campaignName}`,
                        dcrm_img_url: campaignData.imgUrl,
                        dcrm_landing_url: campaignData.landingUrl,
                        dcrm_inApp_id: campaignData.inAppId,
                        dcrm_flowchart_id: campaignData.flowchartid
                    }
                }
            }]);
  
            if (typeof callback === 'function') {
                callback();
            }
        }
  
        function closePopup() {
            document.querySelector(`.ins-popup-full-image-${timestamp}`).style.display = 'none';
            var overlay = document.querySelector(`.dimmed-overlay-${timestamp}`);
            if (overlay) overlay.style.display = 'none';
            // if (!testFlightMode) {
            //     saveCampaignData('closed', { campaignId: timestamp });
            // }
        }
  
        function closeToast() {
            document.querySelector(`.ins-toast-message-${timestamp}`).style.display = 'none';
            var overlay = document.querySelector(`.dimmed-overlay-${timestamp}`);
            if (overlay) overlay.style.display = 'none';
            // if (!testFlightMode) {
            //     saveCampaignData('closed', { campaignId: timestamp });
            // }
        }
  
        function waitForElement(selector, callback, interval = 100, timeout = 60000) {
            var startTime = Date.now();
  
            var timer = setInterval(function () {
                var element = document.querySelector(selector);
                if (element) {
                    clearInterval(timer);
                    callback(element);
                } else if (Date.now() - startTime > timeout) {
                    clearInterval(timer);
                    console.warn('Timeout waiting for element:', selector);
                }
            }, interval);
        }
  
        var style = document.createElement('style');
        style.innerHTML = `
            .ins-popup {
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 90%;
                max-width: 378px;
                z-index: 9999;
                text-align: center;
            }
  
            .ins-toast {
                position: fixed;
                bottom: 0;
                left: 50%;
                transform: translateX(-50%);
                width: 100%;
                max-width: 420px;
                z-index: 9999;
                border-radius: 8px;
                text-align: center;
                animation: slideUp 0.5s ease-out;
            }
  
            .ins-message-box {
                position: fixed; top: 15px; left: 0; right: 0; 
                background-color: #f0f0f0; padding: 10px; 
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); 
                display: flex; align-items: center; 
                cursor: pointer;
                z-index: 9999;
                margin-left:10px;
                margin-right:10px;
                border-radius: 15px;
            }
  
            .ins-message-box-icon {
                width: 40px; height: 40px; margin-right: 10px;
                border-radius: 50%;
            }
  
            .ins-message-box-title {
                font-weight: bold; font-size: 14px;
            }
  
            .ins-message-box-desc {
                font-size: 12px; color: #666;
            }
  
            @keyframes slideUp {
                from {
                    transform: translate(-50%, 100%);
                }
                to {
                    transform: translate(-50%, 0);
                }
            }
            .ins-banner {
              border-radius:20px;
              overflow:hidden;
            }
            .ins-toast-content {
              border-radius:15px 15px 0 0;
              overflow:hidden;
            }
            .ins-banner a, .ins-toast-content a {
                text-decoration: none;
                display:block;
            }
            .ins-banner a img , .ins-toast-content a img {
              width:100%;
            }
            .ins-banner a .ins-btn-text {
              background-color:#fff;
              padding:20px;
              margin-top:-1px;
            }
            .ins-banner a .ins-btn-text span {
              display:block;
              padding: 20px;
              color: #fff;
              font-weight: bold;
              font-size:20px;
              background-color: #e6007e;
              border-radius: 10px;
            }
  
            .ins-button-container-${timestamp} {
                position:relative;
                display: flex;
                background: white;
            }
            .ins-toast .ins-button-container-${timestamp}::before {
              clear:both;
              display:block;
              content:'';
              position:absolute;
              top:50%;
              left:50%;
              transform:translateY(-50%);
              width:1px;
              height:10px;
              background-color:grey;
            }
            .ins-popup .ins-button-container-${timestamp} {
              display:block !important;
              background-color:unset;
              text-align:center;
            }
  
            .ins-button {
                flex: 1;
                text-align: center;
                padding: 10px;
                background: white;
                color: black;
                cursor: pointer;
                font-weight:bold;
            }
            .ins-popup .ins-button-container-${timestamp} .ins-button:first-child::before {
              clear:both;
              display:block;
              content:'';
              position:absolute;
              top:50%;
              right:0;
              transform:translateY(-50%);
              width:1px;
              height:10px;
              background-color:#fff;
            }
            
  
            .ins-button:hover {
                background: #f0f0f0;
            }
  
            .ins-popup .ins-button {
              position:relative;
              display:inline-block;
              background-color:unset;
              color:#fff;
              padding:25px 15px !important;
            }
  
            .ins-toast .ins-button {
              padding:15px 10px !important;
            }
        `;
        document.head.appendChild(style);
    }
  
    global.customInsider.initializeCampaign = initializeCampaign;
  
  })(window);
  
  true;