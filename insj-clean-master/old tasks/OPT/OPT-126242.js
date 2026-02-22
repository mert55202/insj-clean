Insider.fns.hasParameter('/sa-en') ? 'sa-en' : '';

Insider.fns.hasParameter('/sa-ar'); /* url de bu yok */

Insider.fns.hasParameter('/kw-en') ? 'kw-en' : '';

Insider.fns.hasParameter('/kw-ar') ? 'kw-ar' : '';

Insider.fns.hasParameter('/qa-en') ? 'qa-en' : '';

Insider.fns.hasParameter('/qa-ar') ? 'qa-ar' : '';

Insider.fns.hasParameter('/bh-en') ? 'bh-en' : '';

Insider.fns.hasParameter('/bh-ar') ? 'bh-ar' : '';

Insider.fns.hasParameter('/ae-en') ? 'ae-en' : '';

Insider.fns.hasParameter('/ae-ar') ? 'ae-ar' : '';

/* OPT-126242 START */
(function (self) {
    var saudiArabic = 'sa-ar';
    var storageName = 'ins-visited-domains-126242';

    var visitedDomains = Insider.storage.localStorage.get(storageName) ||
    {
        '/sa-en': '',
        '/sa-ar': '',
        '/kw-en': '',
        '/kw-ar': '',
        '/qa-en': '',
        '/qa-ar': '',
        '/bh-en': '',
        '/bh-ar': '',
        '/ae-en': '',
        '/ae-ar': ''
    };

    self.detectVisitedDomain = function () {
        Insider.fns.keys(visitedDomains).forEach(function (visitedDomain) {
            if (Insider.fns.hasParameter(visitedDomain)) {
                saudiArabic = '';
                visitedDomains[visitedDomain] = visitedDomain.replace('/', '');
            }
        });

        if (visitedDomains['/sa-ar'] === '') {
            visitedDomains['/sa-ar'] = saudiArabic;
        }

        self.saveToStorage();
    };

    self.saveToStorage = function () {
        Insider.storage.localStorage.set({
            name: storageName,
            value: visitedDomains,
            expires: 365
        });
    };

    self.detectVisitedDomain();
})({});
/* OPT-126242 END */

(Insider.storage.localStorage.get('ins-visited-domains-126242') || {})['/sa-en'] || ''; /* OPT-126242 */

(Insider.storage.localStorage.get('ins-visited-domains-126242') || {})['/sa-ar'] || ''; /* OPT-126242 */

(Insider.storage.localStorage.get('ins-visited-domains-126242') || {})['/kw-en'] || ''; /* OPT-126242 */

(Insider.storage.localStorage.get('ins-visited-domains-126242') || {})['/kw-ar'] || ''; /* OPT-126242 */

(Insider.storage.localStorage.get('ins-visited-domains-126242') || {})['/qa-en'] || ''; /* OPT-126242 */

(Insider.storage.localStorage.get('ins-visited-domains-126242') || {})['/qa-ar'] || ''; /* OPT-126242 */

(Insider.storage.localStorage.get('ins-visited-domains-126242') || {})['/bh-en'] || ''; /* OPT-126242 */

(Insider.storage.localStorage.get('ins-visited-domains-126242') || {})['/bh-ar'] || ''; /* OPT-126242 */

(Insider.storage.localStorage.get('ins-visited-domains-126242') || {})['/ae-en'] || ''; /* OPT-126242 */

(Insider.storage.localStorage.get('ins-visited-domains-126242') || {})['/ae-ar'] || ''; /* OPT-126242 */