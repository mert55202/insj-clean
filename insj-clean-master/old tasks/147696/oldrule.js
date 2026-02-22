/* OPT-147696 START */
((self) => {
    'use strict';

    const isDesktop = Insider.browser.isDesktop();
    const builderId = isDesktop ? 183 : 184;
    const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
    const storageName = `${ variationId }-countdown-values`;
    const storageData = localStorage.getItem(storageName);
    const storageValue = storageData ? JSON.parse(storageData) : false;

    self.init = () => {
        if (variationId) {
            if (!Insider.campaign.isControlGroup(variationId)) {
                if (storageData) {
                    const existingTimestamp = storageValue['_expires'];
                    const formattedTime = self.formatSeconds(self.calculateSecondDifference(existingTimestamp));

                    return self.setRemainingTime(formattedTime);
                }

                return true;
            }
        }
    };

    self.calculateSecondDifference = (timestamp) => {
        const ninetyDaysAgo = new Date(timestamp);
        const currentTimestamp = Date.now() / 1000;

        ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

        return Math.floor(currentTimestamp - ninetyDaysAgo.getTime() / 1000);
    };

    self.formatSeconds = (seconds) => {
        const timeData = {
            minutes: Math.floor(seconds / 60),
            seconds: seconds % 60
        };

        return timeData;
    };

    self.setRemainingTime = (formattedTime) => {
        const leftMinutes = storageValue.data.minutes - formattedTime.minutes;
        const leftSeconds = storageValue.data.seconds - formattedTime.seconds;
        const newStorageValue = {
            days: 0,
            hours: 0,
            minutes: leftMinutes < 0 ? 0 : leftMinutes,
            seconds: leftSeconds < 0 ? 0 : leftSeconds,
        };

        Insider.storage.localStorage.set({
            name: storageName,
            value: newStorageValue,
        });

        return newStorageValue.minutes >= 0 || newStorageValue.seconds >= 0;
    };

    return self.init();
})({});
/* OPT-147696 END */



    /*if (variationId && counterData && !Insider.dom(`.ins-preivew-wrapper-${ variationId }`).exists()) {
        Insider.__external.timerInterval147696 = setInterval(() => {
            if (counterData.minutes >= 0 && counterData.seconds <= 0) {
                counterData.seconds = 59;
                --counterData.minutes;
            }

            if (counterData.minutes === 0 && counterData.seconds === 0) {
                clearInterval(Insider.__external.timerInterval147696);
            }

            --counterData.seconds;

            Insider.storage.localStorage.set({
                name: countStorageName,
                value: counterData,
            });
        }, 1000);
    }*/
