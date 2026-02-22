var variationId = 'c2436';
var img = 'https://image.useinsider.com/samsungpop/defaultImageLibrary/dstock_closed_1005-1696494428.jpeg';

Insider.dom('.ins-banner-' + variationId).remove(); /* OPT-138726 */
Insider.fns.onElementLoaded('#root', function () {
    Insider.dom('#root > img,.ins-banner-' + variationId).remove();
    Insider.dom('#root').append('<a href="mpopapp://S/0076/2854/" class="sp-custom-' + variationId +
        '-1 ins-banner-' + variationId + '"><img src="' + img + '" style="width: 100%;"></a>');
}).listen();

//<!-- Google Tag Manager -->

(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PB6PRRX');