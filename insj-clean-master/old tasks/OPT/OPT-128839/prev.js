Insider.fns.onElementLoaded('.slide-items', () => {
    let bannerList = [];
    let targetInfo = '';
    
    /* insider impression start */
    if (Insider.fns.isObject(window.insider_object)) {
        bannerList = window.insider_object.banner.slice(0,15) || [];
    }
    
    const bannerInfo = {};
    
    bannerList.forEach((element, index) => {
        Object.keys(element.targetingCondition).forEach((key, index2) => {
            targetInfo += String(`${ index2 !== 0 ? '&' : ''}${ element.targetingCondition[key] }`);
        })

        bannerInfo[`banner_info${ index + 1 }`] = `${ targetInfo }|${ element.priority || '' }|null|${ element.id || '' }|${ element.name || '' }`;

        targetInfo = '';
    });
    
    bannerInfo['banner_info'] = bannerInfo['banner_info1'];
    delete bannerInfo['banner_info1'];
    
    bannerInfo['event'] = 'insider_impression';
    bannerInfo['module_name'] = '인사이더 배너';

    console.log(bannerInfo)
    /* insider impression end */
    
    /* ga event info (wished by partner) start */
    Insider.eventManager.once(`touchend.slide:item-${ 1 }`, '.slide-items', (event) => {
        const sliderImageSrc = Insider.dom(event.target).attr('src');
    
        const clickedBanner = bannerList.find((banner) => banner.img_url === sliderImageSrc);
        
        Object.keys(clickedBanner.targetingCondition).forEach((key, index) => {
            targetInfo += `${ index !== 0 ? '&' : ''}${ clickedBanner.targetingCondition[key] }`;
        })

        const dataEvent = {
            mkt_event_id: clickedBanner.id,
            mkt_event_name: clickedBanner.name,
            mkt_event_type: 'null',
            mkt_event_period: `${ clickedBanner.date_start.split(' ')[0] } ~ ${ clickedBanner.date_end.split(' ')[0] }`,
            module_name: '인사이더 배너',
            banner_info: `${ targetInfo }|${ clickedBanner.priority || '' }|null|${ clickedBanner.id || '' }|${ clickedBanner.name || '' }`
        };
        
        targetInfo = '';
        console.log(dataEvent);
    });
    /* ga event info (wished by partner) end */
    
    /* GA EVENT */
    /*
    Insider.__external.sendCustomGAGoal = function (message, builderId) {
        var payload = {};
        var dataLayerSettings = Insider.fns.clone(new Insider.GoogleAnalyticsLog().settings.gaDataLayerSettings);
        var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
        var campaign = Insider.campaign.get(variationId);
        var campaignName = Insider.campaign.decryptCampaignName(campaign.campName || campaign.cn);
    
        payload.event = dataLayerSettings['eventName'];
        payload[dataLayerSettings['eventName']] = 'INSIDER';
        payload[dataLayerSettings['eventCategory']] = 'INSIDER';
        payload[dataLayerSettings['eventAction']] = campaignName + '-' + message;
        payload[dataLayerSettings['eventLabel']] = '(builder ID: ' + builderId + ')';
        window.dataLayer = window.dataLayer || [];
        dataLayer.push(payload);
    }; */
}).listen();

true;

/* OPT-128839 START */
((self) => {
    'use strict';

    const builderId = 63;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    let bannerList = [];
    let targetInfo = '';

    const selectors =  {
        slideItems: '.slide-items',
        slideImages: '.slide-items img'
    };

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.slideItems, () => {
                if (!isControlGroup) {
                    self.sendUserInfo();
                    self.sendBannerInfoToDataLayer();
                    self.setEventListeners();
                }

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.sendUserInfo = () => {
        if (!Insider.fns.isObject(window.digitalData)) {
            window.digitalData = {};
            window.digitalData.userInfo = {};
        }

        window.digitalData.userInfo = { /* Bu şekilde kullanalım */
            user_id: window.insider_object.user.uuid,
            client_id: insider_object.user.custom.guid
        };
    };

    self.sendBannerInfoToDataLayer = () => {
        const bannerInfo = {};

        if (Insider.fns.isObject(window.insider_object)) {
            bannerList = (window.insider_object.banner || []).slice(0, 15); /* Fallback bu şekilde olmalı */
        }

        bannerList.forEach((element, index) => { /* İç içe foreach yapmamız gerekiyor mu? logic kontrol edelim */
            Object.keys(element.targetingCondition || {}).forEach(() => {
                targetInfo = String(`${ Insider.fns.stringify(element.targetingCondition).replace(/-|"|{|}/g, '') }`);
            });

            bannerInfo[`banner_info${ index + 1 }`] = `${ targetInfo }|${ element.priority || '' }|null|${ element.id || '' }|${ element.name || '' }`;

            targetInfo = '';
        });

        bannerInfo['banner_info'] = bannerInfo['banner_info1'];
        delete bannerInfo['banner_info1'];

        bannerInfo['event'] = 'insider_impression';
        bannerInfo['module_name'] = '인사이더 배너';

        if (Insider.fns.isObject(window.dataLayer)) { /* DataLayer yaratmayalım, varsa push atalım */
            window.dataLayer.push(bannerInfo);
        }
    };

    self.setEventListeners = () => {
        const { slideImages } = selectors;
        let startCoordinates = '';

        Insider.eventManager.once(`touchstart.slide:item-${ variationId }`, slideImages, (event) => {
            startCoordinates = `${ event.touches[0].clientX }, ${ event.touches[0].clientY }`;
        });

        Insider.eventManager.once(`touchend.slide:item-${ variationId }`, slideImages, (event) => {
            const endCoordinates = `${ event.changedTouches[0].clientX }, ${ event.changedTouches[0].clientY }`;

            if (startCoordinates === endCoordinates) {
                const sliderImageSrc = Insider.dom(event.target).attr('src') || '';

                self.saveInfoForGAEvent(sliderImageSrc);

                if (!(Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {}).joined) {
                    Insider.campaign.custom.storeJoinLog(variationId);

                    Insider.campaign.updateCampaignCookie({
                        joined: true
                    }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
                }
            }
        });
    };

    self.saveInfoForGAEvent = (sliderImageSrc) => {
        const clickedBanner = bannerList.find((banner) => banner.img_url === sliderImageSrc);

        Object.keys(clickedBanner.targetingCondition || {}).forEach((key, index) => {
            targetInfo += `${ index !== 0 ? '&' : '' }${ clickedBanner.targetingCondition[key] }`;
        });

        const dataEvent = {
            mkt_event_id: clickedBanner.id,
            mkt_event_name: clickedBanner.name,
            mkt_event_type: 'null',
            mkt_event_period: `${ (clickedBanner.date_start || '').split(' ')[0] } ~ ${ clickedBanner.date_end.split(' ')[0] }`, /* Fallback ekleyelim tüm key-prop yapısına */
            module_name: '인사이더 배너',
            banner_info: `${ targetInfo }|${ clickedBanner.priority || '' }|null|${ clickedBanner.id || '' }|${ clickedBanner.name || '' }`
        };

        targetInfo = '';

        Insider.logger.log(Insider.fns.stringify(dataEvent));
    };

    self.sendJoinGoal = () => { /* bu func. gerek yok */
        if (!(Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {}).joined) {
            Insider.campaign.info.storeJoinLog(variationId);
        }
    };

    self.init();
})({});

true;
/* OPT-128839 END */

/* OPT-128839 START */
((self) => {
    'use strict';

    const builderId = 63;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const isControlGroup = Insider.campaign.isControlGroup(variationId);
    let bannerList = [];
    let targetInfo = '';

    const selectors =  {
        slideItems: '.slide-items',
        slideImages: '.slide-items img'
    };

    self.init = () => {
        if (variationId) {
            Insider.fns.onElementLoaded(selectors.slideItems, () => {
                if (!isControlGroup) {
                    self.sendUserInfo();
                    self.sendBannerInfoToDataLayer();
                    self.setEventListeners();
                }

                Insider.campaign.custom.show(variationId);
            }).listen();
        }
    };

    self.sendUserInfo = () => {
        if (!Insider.fns.isObject(window.digitalData)) {
            window.digitalData = {};
            window.digitalData.userInfo = {};
        }

        window.digitalData.userInfo = {
            user_id: window.insider_object.user.uuid,
            client_id: insider_object.user.custom.guid
        };
    };

    self.sendBannerInfoToDataLayer = () => {
        const bannerInfo = {};

        if (Insider.fns.isObject(window.insider_object)) {
            bannerList = (window.insider_object.banner || []).slice(0, 15);
        }

        bannerList.forEach((element, index) => {
            targetInfo = String(`${ Insider.fns.stringify(element.targetingCondition).replace(/-|"|{|}/g, '') }`);

            bannerInfo[`banner_info${ index + 1 }`] = `${ targetInfo }|${ element.priority || '' }|null|${ element.id || '' }|${ element.name || '' }`;

            targetInfo = '';
        });

        bannerInfo['banner_info'] = bannerInfo['banner_info1'];
        delete bannerInfo['banner_info1'];

        bannerInfo['event'] = 'insider_impression';
        bannerInfo['module_name'] = '인사이더 배너';

        if (Insider.fns.isObject(window.dataLayer)) {
            window.dataLayer.push(bannerInfo);
        } else {
            Insider.logger.log(Insider.fns.stringify(bannerInfo));
        }
    };

    self.setEventListeners = () => {
        const { slideImages } = selectors;
        let startCoordinates = '';

        Insider.eventManager.once(`touchstart.slide:item-${ variationId }`, slideImages, (event) => {
            startCoordinates = `${ event.touches[0].clientX }, ${ event.touches[0].clientY }`;
        });

        Insider.eventManager.once(`touchend.slide:item-${ variationId }`, slideImages, (event) => {
            const endCoordinates = `${ event.changedTouches[0].clientX }, ${ event.changedTouches[0].clientY }`;

            if (startCoordinates === endCoordinates) {
                const sliderImageSrc = Insider.dom(event.target).attr('src') || '';

                self.saveInfoForGAEvent(sliderImageSrc);

                if (!(Insider.storage.localStorage.get(`sp-camp-${ variationId }`) || {}).joined) {
                    Insider.campaign.custom.storeJoinLog(variationId);

                    Insider.campaign.updateCampaignCookie({
                        joined: true
                    }, Insider.campaign.custom.addCampaignIdPrefix(variationId));
                }
            }
        });
    };

    self.saveInfoForGAEvent = (sliderImageSrc) => {
        const clickedBanner = bannerList.find((banner) => banner.img_url === sliderImageSrc);

        Object.keys(clickedBanner.targetingCondition || {}).forEach((key, index) => {
            targetInfo += `${ index !== 0 ? '&' : '' }${ clickedBanner.targetingCondition[key] }`;
        });

        const dataEvent = {
            mkt_event_id: clickedBanner.id || '',
            mkt_event_name: clickedBanner.name || '',
            mkt_event_type: 'null',
            mkt_event_period: `${ (clickedBanner.date_start || '').split(' ')[0] } ~ ${ (clickedBanner.date_end || '').split(' ')[0] }`,
            module_name: '인사이더 배너',
            banner_info: `${ targetInfo }|${ clickedBanner.priority || '' }|null|${ clickedBanner.id || '' }|${ clickedBanner.name || '' }`
        };

        targetInfo = '';

        Insider.logger.log(Insider.fns.stringify(dataEvent));
    };

    self.init();
})({});

true;
/* OPT-128839 END */