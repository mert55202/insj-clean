window.addEventListener('log:sent', function (event) {
    if (event.detail.campId || event.detail.campaignId) {
        console.log('%cInsider Log: ' + (event.detail.type || event.detail.salesType) + ' - ' + event.detail.campId, 'font-size:2em; color:#00cc47;');
    } else if (event.detail.varId) {
        console.log('%cInsider Log: ' + event.detail.varId + ' - ' + event.detail.goalId + ' - ' + event.detail.goalType, 'font-size:2em; color:#00cc47;');
    } else {
        console.log('%cInsider Log: ' + JSON.stringify(event.detail), 'font-size:1.3em; color:#00cc47;');
    }
});

window.addEventListener('ga:log:before:sent', function (event) {
    console.log('%cInsider GA Log:', 'font-size:2em; color:#d5d900;');
    console.log('%c' + JSON.stringify(event.detail), 'font-size:1.3em; color:#d5d900;');
});