var Text = '即将售罄';
var campid = 13;
var dropdowntSelector = '.dropdown.events-dropdown.events-size-dropdown'; /* OPT-52643 */

sQuery('.ins-tag').remove();
sQuery(dropdowntSelector).removeClass('sp-custom-' + campid + '-1');

Insider.eventManager.once('click.insert:change:size:OPT52643', dropdowntSelector, /* OPT-52643 */
    function () { /* OPT-52643 */
        if (Insider.dom('.selectSize.pId.is-active').text().indexOf('仅剩') > -1) { /* OPT-52643 */
            if ((sQuery('.tag').length === 1) && (sQuery('.tag').first().text().trim() !== null)) {
                var tag = document.querySelectorAll('.tag')[0].cloneNode(true);

                sQuery('.tag').after(tag);
                sQuery('.tag').last().addClass('ins-tag');
                sQuery('.ins-tag > span').replaceWith('<span>' + Text + '</span>');

            } else if ((sQuery('.tag').length === 0) || ((sQuery('.tag').length === 1) && !(sQuery('.tag').first().text().trim() === null))) {
                sQuery('.product-title').before('<div class="tag" style="margin-top: 10px;"><span>' + Text + '</span></div>');
            }

        } else {
            Insider.dom('.ins-tag').remove();
        }
    });

//goal settings
sQuery(dropdowntSelector).addClass('sp-custom-' + campid + '-1');