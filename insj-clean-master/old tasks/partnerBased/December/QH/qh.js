/* OPT-103184 START */
var queryString = window.location.search;
var newText="Let's get started!"
if (queryString.includes("ref=") ){
    const urlParams = new URLSearchParams(queryString);
    var referral = urlParams.get('ref')
    newText=`Congrats you've been referred by ${referral}! Let's get started `
}

Insider.dom('#topText').text(newText);

//topText being the id that i add to the element
/* OPT-103184 END */

/* OPT-103184 START */
var queryString = window.location.search;
var newText="Let's get started!"
if (queryString.includes("ref=") ){
   const urlParams = new URLSearchParams(queryString);
    var referral = urlParams.get('ref')
    newText=`Congrats you've been referred by ${referral}! Let's get started `
}

Insider.dom('#topText').text(newText);
/* OPT-103184 END */

/* OPT-103184 START */
var queryString = window.location.search;
if (queryString.includes("?") ){
    var signupLink = "https://app.snipfeed.co/signup"+queryString+"&utm_insider=onsite-experiment-1"
}else{
    var signupLink = "https://app.snipfeed.co/signup?utm_insider=onsite-experiment-1"

}


Insider.dom('#link-button-1454703450485').attr('href',signupLink);
/* OPT-103184 END */