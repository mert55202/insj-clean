/* eslint-disable strict */
(function (self) {
    var storageName = 'set-segments-OPT-44738';
    var storage = Insider.storage.get(storageName) || {};
    var categoriesNames = ['/erkek/kazak', '/outlet', '/hediye-rehberi', '/sonbahar-kis-koleksiyonu', '/yasam',
        '/and-more', '/dokularimiz', '/koza-koza-plus', '/kadin/son-gelenler/', '/kadin/alt-giyim-1/', '/kadin/balikci-yaka/',
        '/kadin/basic/', '/kadin/twin-set/', '/kadin/ev-giyim/', '/kadin/giyim/yaz/more/', '/kadin/giyim/en-saf-dokular-kadin/',
        '/kadin/bluz-gomlek/', '/kadin/giyim/business/', '/kadin/dis-giyim/', '/kadin/hirka/', '/kadin/kapusonlu/', '/kadin/kazak/',
        '/kadin/triko/', '/kadin/klasik/', '/kadin-ronesans-koleksiyonu/', '/kadin/sabahlik/', '/kadin/sac-orgulu/'];

    self.init = function () {
        storage.isHasDifferenceCatsInBasket = self.isHasDifferenceCatsInBasket() ||
            storage.isHasDifferenceCatsInBasket || false;

        categoriesNames.forEach(function (categoryName) {
            self.setStorage(categoryName);
        });
    };

    self.isHasDifferenceCatsInBasket = function () {
        var prodCats = Insider.storage.localStorage.get('prodCats') || [];
        var prodsInBasket = (Insider.storage.localStorage.get('ins-cart-product-list') || {}).productList || [];
        var cats = [];

        prodsInBasket.forEach(function (productInBasket) {
            prodCats.forEach(function (prodWithCat) {
                if (prodWithCat.id === productInBasket.id) {
                    cats.push(prodWithCat.cat);
                }
            });
        });

        var difference = cats.filter(function (value, index, array) {
            return array.indexOf(value) === index;
        });

        return difference.length > 1;
    };

    self.setStorage = function (categoryName) {
        storage[categoryName] = self.isVisitedCategory(categoryName) || storage[categoryName] || false;
    };

    self.isVisitedCategory = function (categoryName) {
        return window.location.pathname.indexOf(categoryName) > -1;
    };

    self.init();
})({});