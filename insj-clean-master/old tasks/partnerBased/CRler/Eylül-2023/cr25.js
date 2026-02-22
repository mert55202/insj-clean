/* OPT-135447 START */
var storageName = 'ins-lead-submitted-135447';
var isOfferAccepted = !!Insider.storage.localStorage.get(storageName);

Insider.eventManager.once('click.submit:lead:collection:135447',
    '#ins-question-group-form .ins-adaptive-button .ins-element-content', function () {
        if (Insider.dom('.ins-material-checkbox input').is(':checked')) {
            Insider.storage.localStorage.set({
                name: storageName,
                value: true,
                expires: 365
            });
        }
    });

isOfferAccepted;
/* OPT-135447 END */