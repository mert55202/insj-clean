/* OPT-136058 START */
var builderId = 1097130;
var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);
var counterStorage = variationId + '-countdown-values';
var hasRedirectedStorage = 'ins-has-redirected-' + variationId;
var redirectLink = 'https://posh.useinsider.com/maxima-drawstring-short.html';

setTimeout(function () {
    if (variationId && !Insider.campaign.isControlGroup(variationId) &&
    !Insider.fns.isNull(Insider.storage.localStorage.get(counterStorage)) &&
    !Insider.storage.localStorage.get(hasRedirectedStorage)) {
        var counterInterval = setInterval(function () {
            var counter = Insider.storage.localStorage.get(counterStorage) || {};

            if (!(Number(counter.days) || Number(counter.hours) || Number(counter.minutes) ||
                Number(counter.seconds))) {
                clearInterval(counterInterval);

                setTimeout(function () {
                    Insider.storage.localStorage.set({
                        name: hasRedirectedStorage,
                        value: true,
                        expires: 90
                    });

                    window.location.href = redirectLink;
                }, 1000);
            }
        }, 1000);
    }
}, 2000);

true;
/* OPT-136058 END */