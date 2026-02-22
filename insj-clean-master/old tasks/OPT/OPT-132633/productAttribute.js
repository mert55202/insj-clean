Insider.dom('.pdp-brand-logo__text:visible').text().trim() || ((((((window.dataLayer || []).find((data) =>
    ((((data.ecommerce || {}).detail || {}).products || [])[0] || {}).brand) || {}).ecommerce || {}).detail || {})
    .products || [])[0] || {}).brand || ''; /* OPT-132633 */




    Insider.dom('[data-in_stock="false"]').exists(); /* OPT-132633 */


/* ZEN-112409 START */
const builderId = 816; /* OPT-132633 */
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

if (!Insider.campaign.isControlGroup(variationId) && variationId && Insider.dom('[data-in_stock="false"]').exists()) { /* OPT-132633 */
    Insider.campaign.info.clearVisibleCampaignsByType('ON-PAGE');

    Insider.campaign.info.show(variationId);

}

false;
/* ZEN-112409 END */