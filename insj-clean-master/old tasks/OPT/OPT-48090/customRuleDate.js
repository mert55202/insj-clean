/* eslint-disable strict */
/* OPT-48090 START */
Insider.__external.getLargeSizeDate = function () {
    return Insider.storage.localStorage.get('insCustomAttributes').largest_size_date || '';
};
/* OPT-48090 END */

Insider.__external.getLargeSizeName = function () {
    return Insider.storage.localStorage.get('insCustomAttributes').largest_size_name || '';
};