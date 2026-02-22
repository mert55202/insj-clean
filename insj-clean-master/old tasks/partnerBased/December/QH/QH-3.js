/* QH-109069 START */
var isSurveyDone = Insider.storage.localStorage.get('ins-survey-done-109069') || false;

if (Insider.dom('.ins-preview-wrapper-1614').exists()) {
    Insider.storage.localStorage.set({
        name: 'ins-survey-done-109069',
        value: true,
        expires: 7
    });
}

!isSurveyDone;
/* QH-109069 END */