/* eslint-disable strict */
/* OPT-50835 START */
var $searchBar = Insider.dom('#app-search-by-keyword input[type="text"]');
var searchValue = 'Seramik';

$searchBar.attr('placeholder', searchValue);
$searchBar.val(searchValue);

Insider.eventManager.once('click.ins:search:seramik:opt:50835', '#app-search-by-keyword .ion-android-search',
    function (event) {
        var searchElement = Insider.dom(event.target).closest('.frow').exists() ?
            $searchBar.getNode(0) : $searchBar.getNode(1);

        if (Insider.dom(searchElement).val() === searchValue) {
            event.preventDefault();

            var seramikUrl = 'https://www.kale.com.tr/tr/kale/canakkale-seramik/' +
                'seramik-karolar?action=seriarama&pageindex=1&pagesize=20&Brand=71&producttype=13';

            window.location.assign(seramikUrl);
        }
    });
/* OPT-50835 END */