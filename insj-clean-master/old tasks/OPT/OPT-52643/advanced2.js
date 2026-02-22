var Text = '即将售罄';
var campid = 14;
var dropdownSelector = '.dropdown.events-dropdown.events-size-dropdown'; /* OPT-52643 */

sQuery('.ins-tag').remove();
sQuery(dropdownSelector).removeClass('sp-custom-' + campid + '-1');

Insider.eventManager.once('click.insert:change:size:OPT52643', dropdownSelector, /* OPT-52643 */
    function () { /* OPT-52643 */
        if (Insider.dom('.selectSize.pId.is-active').text().indexOf('仅剩') > -1) { /* OPT-52643 */
            if ((sQuery('.tag').length === 1)&&(sQuery('.tag').first().text().trim() !==null)){
                var tag = document.querySelectorAll('.tag')[0].cloneNode(true);
                sQuery('.product-select.float-clearfix').before(tag);
                sQuery('.tag').last().addClass('ins-tag')
                sQuery('.ins-tag > span').replaceWith('<span>'+Text+'</span>')

            }else if ((sQuery('.tag').length === 0)||((sQuery('.tag').length === 1)&&!(sQuery('.tag').first().text().trim() ===null))){
                sQuery('.product-title').before('<div class="ins-tag" style="margin-top: 10px;"><span>'+Text+'</span></div>')
            }

            Insider.dom('.ins-tag').attr('style', 'margin-top: 10px;'); /* OPT-50523 */
        } else {
            Insider.dom('.ins-tag').remove();
        }
    });


//goal settings
sQuery(dropdownSelector).addClass('sp-custom-'+campid+'-1')