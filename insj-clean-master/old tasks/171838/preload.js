    // 2024.10.04 - add dcrm_camp_id 
    // 2024.10.02 - Fix saveCampaignData callback part
    // 2024.09.30 - Custom Banner Imaage OK
    (function(global) {
        global.customInsider = global.customInsider || {};
        function initializeCampaign({
            targetingInfo = {},
            designOptions = {},
            triggerOptions = {},
            customOptions = {},
            buttonOptions = [],
            ctaText = '',
            testFlightMode = false,
        }) {

            const {
                custEntrNo,
                hldrCustNo,
                channelCode,
                recoArea,
                recoLocate,
                targetCampaignId,
                builderId
            } = targetingInfo;

            const {
                campaignType,
                useDimmedBackground = false,
                inlineElementSelector = ""
            } = designOptions;

            const {
                bannerImageUrl
            } = customOptions;

            const {
                triggerType = "pageLoad",
                triggerElementSelector = ""
            } = triggerOptions;

            const timestamp = Date.now();

            /* OPT-171838 START */
            const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
            const sessionName = `ins-campaign-closed-${ variationId }`;
            const closeGoalId = 234;

            const classes = {
                ctaButton: `ins-cta-button-${ variationId }`,
                ctaContainer: `ins-cta-container-${ variationId }`,
                join: `sp-custom-${ variationId }-1`,
                customWrapper: `ins-custom-wrapper-${ variationId }`,
            };

            const selectors = Insider.fns.keys(classes).reduce((createdSelector, key) => (
                createdSelector[key] = `.${ classes[key] }`, createdSelector
            ), {});
            /* OPT-171838 END */

            var callUrl = `https://rcrm.uplus.co.kr/api/get/mblPiorTrgetInfoInq?custEntrNo=${custEntrNo}&hldrCustNo=${hldrCustNo}&channelCode=${channelCode}&recoArea=${recoArea}&recoLocate=${recoLocate}`;

            Insider.request.get({
                url: callUrl,
                success: function(response) {
                    response = JSON.parse(response.responseText);

                    if (response.SERVER_RESULT.resultCode === "0") {
                        var campaignList = response.SERVER_RESULT.campaignList;

                        var campaignData = targetCampaignId
                            ? campaignList.find(function(campaign) {
                                return campaign.campaignId === targetCampaignId;
                            })
                            : campaignList.find(function(campaign) {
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
                error: function(error) {
                    console.error("AJAX request failed:", error);
                }
            });

            function initCampaign(campaignData) {
                if (!shouldShowCampaign(campaignData.campaignId)) {
                    console.log("Campaign closed for today.");
                    return;
                }

                if (!Insider.storage.session.get(sessionName)) { /* OPT-171838 */
                    if (triggerType === 'pageLoad') {
                        if (!Insider.campaign.isControlGroup(variationId)) {
                            runCampaign(campaignData);
                        }

                        Insider.campaign.custom.show(variationId); /* OPT-171838 */
    
                    } else if (triggerType === 'click' && triggerElementSelector) {
                        var triggerElement = document.querySelector(triggerElementSelector);
                        if (triggerElement) {
                            triggerElement.addEventListener('click', function() {
                            if (!Insider.campaign.isControlGroup(variationId)) {
                                runCampaign(campaignData);
                            }

                            });
                        } else {
                            /*waitForElement(triggerElementSelector, function() {
                                document.querySelector(triggerElementSelector).addEventListener('click', function() {
                                    runCampaign(campaignData);
                                });
                            });*/
                        }
                    } else {
                        console.error('Invalid trigger type or missing trigger element selector.');
                    }
                } /* OPT-171838 */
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
                    default:
                        console.error('Invalid campaign type');
                }
            }

            function runInlineCampaign(campaignData) {
                var selectedImageSrc = customOptions.bannerImageUrl || campaignData.imgUrl;
                var htmlContent = `<div class="ins-custom-wrapper-${timestamp}">
                                    <div class='ins-inline'>
                                        <div class='ins-block'>
                                            <div class='ins-block-content'>
                                                <a id="inlineBannerLink-${timestamp}" href="${campaignData.landingUrl}" data-route>
                                                    <img src="${selectedImageSrc}" class='ins-block-image' style='width:100%;'/>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>`;

                var inlineElement = document.querySelector(inlineElementSelector);
                if (inlineElement) {
                    inlineElement.insertAdjacentHTML('beforebegin', htmlContent);
                } else {
                    waitForElement(inlineElementSelector, function() {
                        document.querySelector(inlineElementSelector).insertAdjacentHTML('beforebegin', htmlContent);
                    });
                }

                document.getElementById(`inlineBannerLink-${timestamp}`).addEventListener('click', function(e) {
                    e.preventDefault();

                    if (!testFlightMode) {
                        saveCampaignData('clicked', campaignData, function() {
                            if (navigator.userAgent.indexOf('MobileCS') > -1) {
                                window.upcs.pluginOpenBrowser({ url: campaignData.landingUrl });
                            } else {
                                window.open(campaignData.landingUrl, '_blank');
                            }
                        });
                    } else {
                        if (navigator.userAgent.indexOf('MobileCS') > -1) {
                            window.upcs.pluginOpenBrowser({ url: campaignData.landingUrl });
                        } else {
                            window.open(campaignData.landingUrl, '_blank');
                        }
                    }
                });

                if (!testFlightMode) {
                    saveCampaignData('saw', campaignData);
                }
            }

            function runPopupCampaign(campaignData, useDimmedBackground) {
                var selectedImageSrc = customOptions.bannerImageUrl || campaignData.imgUrl;
                Insider.dom(`.dimmed-overlay-${timestamp}, ${ selectors.customWrapper }`).remove();

                const { ctaButton, ctaContainer, join, customWrapper } = classes; /* OPT-171838 */
        
                var htmlContent = 
                    `<div class="ins-message-box-full-image-${timestamp} ${ customWrapper } ins-popup ${ join }" style="display:none;">
                        <div class='ins-banner'>
                            <a id="popupBannerLink-${timestamp}">
                                <img src="${selectedImageSrc}" class='ins-popup-image'/>
                            </a>
                            <!-- OPT-171838 START -->
                            <div class="${ ctaContainer }">
                                <div class="${ ctaButton }">${ ctaText }</div>
                            </div>
                            <!-- OPT-171838 END -->
                        </div>
                        ${getButtonHTML(buttonOptions, timestamp)}
                    </div>`;

                if (useDimmedBackground) {
                    addDimmedBackground(timestamp);
                }

                document.body.insertAdjacentHTML('beforeend', htmlContent);
                document.querySelector(`.ins-message-box-full-image-${timestamp}`).style.display = 'block';

                document.querySelectorAll(`.ins-buttons-${timestamp}`).forEach(button => {
                    button.addEventListener('click', function() {
                        const action = button.getAttribute('data-action');
                        handleButtonClick(campaignData.campaignId, action, timestamp);
                    });
                });

                if (useDimmedBackground) {
                    var overlay = document.querySelector(`.dimmed-overlay-${timestamp}`);
                    overlay.style.display = 'block';
                    overlay.addEventListener('click', closePopup);
                }

                document.getElementById(`popupBannerLink-${timestamp}`).addEventListener('click', function(e) {
                    e.preventDefault();

                    if (!testFlightMode) {
                        saveCampaignData('clicked', campaignData, function() {
                            if (navigator.userAgent.indexOf('MobileCS') > -1) {
                                window.upcs.pluginOpenBrowser({ url: campaignData.landingUrl });
                            } else {
                                window.open(campaignData.landingUrl, '_blank');
                            }
                        });
                    } else {
                        if (navigator.userAgent.indexOf('MobileCS') > -1) {
                            window.upcs.pluginOpenBrowser({ url: campaignData.landingUrl });
                        } else {
                            window.open(campaignData.landingUrl, '_blank');
                        }
                    }
                });

                if (!testFlightMode) {
                    saveCampaignData('saw', campaignData);
                }
            }

            function runToastCampaign(campaignData, useDimmedBackground) {
                Insider.dom(`.dimmed-overlay-${timestamp}, ${ selectors.customWrapper }`).remove();

                var selectedImageSrc = customOptions.bannerImageUrl || campaignData.imgUrl;
                var htmlContent = `<div class="ins-toast-message-${timestamp} ins-toast ${ classes.join }" style="display:none;">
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
                    button.addEventListener('click', function() {
                        const action = button.getAttribute('data-action');
                        handleButtonClick(campaignData.campaignId, action, timestamp);
                    });
                });

                if (useDimmedBackground) {
                    var overlay = document.querySelector(`.dimmed-overlay-${timestamp}`);
                    overlay.style.display = 'block';
                    overlay.addEventListener('click', closeToast);
                }

                document.getElementById(`toastBannerLink-${timestamp}`).addEventListener('click', function(e) {
                    e.preventDefault();

                    if (!testFlightMode) {
                        saveCampaignData('clicked', campaignData, function() {
                            if (navigator.userAgent.indexOf('MobileCS') > -1) {
                                window.upcs.pluginOpenBrowser({ url: campaignData.landingUrl });
                            } else {
                                window.open(campaignData.landingUrl, '_blank');
                            }
                        });
                    } else {
                        if (navigator.userAgent.indexOf('MobileCS') > -1) {
                            window.upcs.pluginOpenBrowser({ url: campaignData.landingUrl });
                        } else {
                            window.open(campaignData.landingUrl, '_blank');
                        }
                    }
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
                                `<div class="ins-button-${index}-${timestamp} ins-buttons-${timestamp} ins-button ins-button-${index}" style="flex: 1; text-align: center; padding: 10px; cursor: pointer;" data-action="${button.action}" data-timestamp="${timestamp}">
                                    ${button.label}
                                </div><div class="ins-seperator-${ index }">|</div>`
                            ).join('')}
                        </div>`;
            }

            function handleButtonClick(item, action, timestamp) {
                if (action === 'close_for_today') {
                    closeForToday(item, timestamp);
                } else if (action === 'close') {
                    closeCampaign(timestamp);
                }

                if (!testFlightMode) {
                    saveCampaignData(action, { campaignId: timestamp });
                }

                Insider.utils.opt.sendCustomGoal(builderId, closeGoalId, true); /* OPT-171838 */
            }

            function closeForToday(item, timestamp) {
                const today = new Date().toISOString().split('T')[0];
                localStorage.setItem(`campaign_closed_${item}`, today);
                closeCampaign(timestamp);
            }

            function closeCampaign(timestamp) {
                const popupElement = document.querySelector(`.ins-message-box-full-image-${timestamp}`);
                const toastElement = document.querySelector(`.ins-toast-message-${timestamp}`);
                const overlay = document.querySelector(`.dimmed-overlay-${timestamp}`);

                if (popupElement) popupElement.style.display = 'none';
                if (toastElement) toastElement.style.display = 'none';
                if (overlay) overlay.style.display = 'none';

                Insider.storage.session.set({
                    name: sessionName,
                    value: true
                });
            }

            function shouldShowCampaign(item) {
                const today = new Date().toISOString().split('T')[0];
                const lastClosedDate = localStorage.getItem(`campaign_closed_${item}`);

                return lastClosedDate !== today;
            }

            function addDimmedBackground(timestamp) {
                var overlayDiv = document.createElement("div");
                overlayDiv.className = `dimmed-overlay-${timestamp}`;
                overlayDiv.style = "position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0, 0, 0, 0.5); z-index: 9998; display: none;";
                document.body.insertBefore(overlayDiv, document.body.firstChild);
            }

            function saveCampaignData(action, campaignData, callback) {
                Insider.track('events', [{
                    event_name: 'campaign_logs',
                    event_params: {
                        custom: {
                            user_action: action,
                            encrypt_cust_no: custEntrNo,
                            encrypt_entr_no: hldrCustNo,
                            page_url: `${channelCode}|${recoArea}|${recoLocate}`,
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
                document.querySelector(`.ins-message-box-full-image-${timestamp}`).style.display = 'none';
                var overlay = document.querySelector(`.dimmed-overlay-${timestamp}`);
                if (overlay) overlay.style.display = 'none';
                if (!testFlightMode) {
                    saveCampaignData('closed', { campaignId: timestamp });
                }
            }

            function closeToast() {
                document.querySelector(`.ins-toast-message-${timestamp}`).style.display = 'none';
                var overlay = document.querySelector(`.dimmed-overlay-${timestamp}`);
                if (overlay) overlay.style.display = 'none';
                if (!testFlightMode) {
                    saveCampaignData('closed', { campaignId: timestamp });
                }
            }

        function waitForElement(selector, callback, interval = 100, timeout = 60000) {
            var startTime = Date.now();
            
            var timer = setInterval(function() {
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
            const { ctaButton, ctaContainer } = selectors; /* OPT-171838 */

            style.innerHTML = `
                .ins-popup {
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 90%;
                    max-width: 378px;
                    z-index: 9999;
                    background: transparent;
                    border-radius: 8px;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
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
                    background: white;
                    border-radius: 40px 40px 0px 0px;;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
                    text-align: center;
                    animation: slideUp 0.5s ease-out;
                }

                @keyframes slideUp {
                    from {
                        transform: translate(-50%, 100%);
                    }
                    to {
                        transform: translate(-50%, 0);
                    }
                }

                .ins-banner a, .ins-toast-content a {
                    text-decoration: none;
                }

                .ins-popup-image, .ins-toast-image {
                    width: 100%;
                    border-radius: ${ campaignType === 'popup' ? '10px 10px 0px 0px;' : '40px 40px 0px 0px;' };
                }

                .ins-button-container-${timestamp} {
                    display: flex;
                    background: transparent;
                    border-radius: 0px 0px 10px 10px;
                }
                .ins-button {
                    flex: 1;
                    text-align: center;
                    padding: 10px;
                    background: transparent;
                    color: ${ campaignType === 'popup' ? 'white' : 'black' };
                    cursor: pointer;
                }
                .ins-button-0 {
                    text-align: end !important;
                    margin-left: 19%;
                }
                .ins-button-1 {
                    text-align: start !important;
                }
                .ins-button:hover {
                    background: #f0f0f0;
                }
                .ins-seperator-0 {
                    color: ${ campaignType === 'popup' ? 'white' : 'black' };
                    padding-top: 9px;
                }
                .ins-seperator-1 {
                    display: none !important;
                }

                /* OPT-171838 START */
                ${ ctaContainer } {
                    background: white;
                    padding: 10px 20px;
                    border-radius: 0px 0px 10px 10px;
                    margin-top: -2px;
                }

                ${ ctaButton } {
                    background: #c70851;
                    height: 40px;
                    justify-content: center;
                    display: flex;
                    align-items: center;
                    border-radius: 10px;
                    color: white;
                    margin: 10px 20px;
                    font-weight: bolder;
                }
                /* OPT-171838 END */
            `;
            document.head.appendChild(style);
        }

        global.customInsider.initializeCampaign = initializeCampaign;

    })(window);
    1==1;