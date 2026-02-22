/* OPT-44628 START */
Insider.__external.changeLocationConfig({
    builderId: '165',
    selectedElement: '[id="main-container"]',
    insertAction: 'prepend'
});
/* OPT-44628 END */

if (!isCampaignShow) {
    isCampaignShow = true;
}



Insider.fns.onElementLoaded('.footer .container-mavi', function () {
    console.log('cali test load');
    Insider.__external.changeLocationConfig({
        builderId: '3627',
        selectedElement: '.footer .container-mavi',
        insertAction: 'before'
    });

}).listen();

true;


Insider.campaign.info.show('4936');