var templateConfig = {
    campaign: camp,
    classes: {
        hideRecommenderClass: 'ins-display-none'
    },
    selectors: {
        smartRecommenderMainWrapper: mainWrapper,
        recommendationBody: mainWrapper + ' .ins-web-smart-recommender-body',
        productWrapper: mainWrapper + ' .ins-web-smart-recommender-box-item',
        innerProductWrapper: mainWrapper + ' .ins-web-smart-recommender-inner-box',
        productAttributeWrapper: '.ins-product-attribute-wrapper',
        editableAfterClickText: '.ins-editable-after-click-text',
        addToCartWrapper: mainWrapper + ' .ins-add-to-cart-wrapper, ' + mainWrapper + ' .ins-clone-product-div-button',
        addToCartContent: mainWrapper + ' .ins-product-add-to-cart',
        goToProductWrapper: mainWrapper + ' .ins-go-to-product-button',
    },
    settings: {
        isDiscountTypePercentage: '#{{Discount Type}}' !== 'percentage',
        isDiscountPriceNone: '#{{Discount Price}}' === 'ins-hide',
        badgeStatus: '#{{Discount Badge}}' === 'block'
    },
    /* OPT-108591 START */
    hooks: {
        fillGeneralProductContent: {
            after: function (product) {
                const { brand_name, new_product } = product.product_attributes || {};
                const { itemContainer } = this.global;
                const productDiscount = product.discount[currency]; /* OPT-135835 */
                const hideClass = 'ins-hide';
                
                itemContainer.find('.ins-product-brand').text(brand_name);
                itemContainer.find('.ins-product-discount-container').removeClass(hideClass);
                itemContainer.find('.ins-product-price-container').removeClass(hideClass);
                
                if (new_product) {
                    itemContainer.find('.ins-image-box').prepend('<div class="ins-new-badge">YENİ</div>');
                }
                
                if (productDiscount === 0) {
                    itemContainer.find('.ins-product-price-container').addClass(hideClass);
                }

                /* OPT-135835 START */
                itemContainer.find('.ins-custom-discount-badge').text('');
                
                productDiscount > 0 && itemContainer.find('.ins-custom-discount-badge')
                    .text(`%${ productDiscount } İndirim`);
                /* OPT-135835 END */
            }
        },
        /* OPT-135835 START */
        getEndpoint: {
            self: () => {
                let filters = '&filter=(';
        
                Insider.systemRules.call('getCategories').forEach(category => {
                    filters += `[category][~][${ encodeURIComponent(category) }]*`;
                });
        
                filters = filters.slice(0, -1) + ')&';
        
                return `${ this.getEndpoint() + filters }`;
            }
        }
        /* OPT-135835 END */
    }
    /* OPT-108591 END */
};