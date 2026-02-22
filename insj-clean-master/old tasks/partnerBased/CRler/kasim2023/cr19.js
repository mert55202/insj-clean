(function(camp) {
    var smartRecommender;
    var mainWrapper = '.ins-preview-wrapper-' + camp.id + ' .ins-web-smart-recommender-main-wrapper';

    var templateConfig = {
        campaign: camp,
        classes: {
            hideRecommenderClass: 'ins-display-none',
            /* OPT-141383 START */
            quantityDropdownActive: 'ins-active',
            dropdownOptions: 'ins-custom-dropdown-option'/* OPT-141383 END */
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
            /* OPT-141383 START */
            quantityDropdown: '.ins-dropdown-quantity',
            quantityDropdownMenu: '.ins-dropdown-menu',
            quantityDropdownMenuItem: '.ins-custom-dropdown-option',
            quantityDropdownTrigger: '.ins-dropdown-trigger',
            productAddToCartContainer: '.ins-custom-add-to-cart-container',
            productQuantity: '.ins-product-quantity',
            productBox: 'li.ins-web-smart-recommender-box-item',
            customAddToCartButton: '.ins-custom-add-to-cart-button',
            /* OPT-141383 END */

        },
        settings: {
            isDiscountTypePercentage: 'percentage' !== 'percentage',
            isDiscountPriceNone: 'ins-show' === 'ins-hide',
            badgeStatus: 'none' === 'block'
        },
        /* OPT-141383 START */
        hooks: {
            fillGeneralProductContent: {
                after: function(product) {
                    const {customAddToCartButton, quantityDropdownMenu} = templateConfig.selectors;
                    const {dropdownOptions} = templateConfig.classes;
                    const productAttributes = (product || {}).product_attributes || {};
                    const memberPrice = productAttributes.member_price.toString();
                    const quantity = productAttributes.available_quantity;
                    const mainId = productAttributes.product_main_id || '';
                    const itemContainer = this.global.itemContainer;

                    const memberPriceHtml = memberPrice ? `<span>$${memberPrice}<em> Member Price</em>*</span>` : '';
                    const dropdownHtml = `${[...Array(quantity)].map((_,index)=>`<div class="${dropdownOptions}" data-value="${index + 1}">${index + 1}</div>`).join('')}`;

                    itemContainer.find('.ins-member-price-attribute-container').html(memberPriceHtml);
                    itemContainer.find(quantityDropdownMenu).html(dropdownHtml);
                    itemContainer.find(customAddToCartButton).attr('data-main-id', mainId);
                }
            }
        },
        /* OPT-141383 END */
    };

    var setSliderConfig = function() {
        templateConfig.sliderConfig = {
            elements: {
                wrapper: mainWrapper + ' .ins-web-smart-recommender-body-wrapper',
                ul: mainWrapper + ' .ins-web-smart-recommender-body',
                arrowWrapper: mainWrapper + ' .ins-slider-arrow-wrapper',
                next: mainWrapper + ' .ins-slider-next',
                prev: mainWrapper + ' .ins-slider-prev',
                contentWrapper: '.ins-content-wrapper-' + camp.id,
                productImageBox: mainWrapper + ' .ins-product-box .ins-image-box',
                addToCartText: mainWrapper + ' .add-to-cart-text',
                addToCartIcon: mainWrapper + ' .ins-add-to-cart-icon',
                addToCart: mainWrapper + ' .ins-add-product-to-cart-button',
                productAttributesAndAddToCartWrapper: mainWrapper + ' .wrap-product-attributes-and-add-to-cart',
                innerProductWrapper: mainWrapper + ' .ins-web-smart-recommender-inner-box',
                productNameWrapper: mainWrapper + ' .ins-product-name-container'
            },
            settings: {
                betweenItemMargin: Number('0') * 2,
                eachItemWidth: Number('') || 180,
                itemCount: Insider.dom(templateConfig.selectors.productWrapper).length,
                windowItemCount: Number('4'),
                numberOfRows: Number('1'),
                isResponsiveMode: 'true' === 'true',
                slidingItemCount: Number('1') || 1,
                isLoopActive: 'off' === 'true',
                sizeWidth: '',
                imageAreaHeight: '' || '200px',
                addToCartButtonWidth: '',
                addToCartButtonHeight: '' || '32px',
                goToProductButtonHeight: '32' || '32px',
                productNameWidth: 'px' || '100%',
                isAddToCartWithImage: 'false' === 'true',
                isArrowImage: 'false' === 'true',
                isAddToCartTextButtonActive: 'text_button' === 'text_button',
                multipleRowClass: 'multiple-row',
                textActive: 'ins-add-to-cart-text-button-active',
                iconActive: 'ins-add-to-cart-icon-button-active',
                addToCartWithImageClass: 'ins-add-to-cart-button-with-image',
                responsiveModeActiveClass: 'ins-responsive-mode-active',
                arrowWrapperClass: 'ins-arrow-with-border',
                arrowWithBackgroundClass: 'ins-arrow-with-background'
            }
        };
    };

    // Override slider module for this template
    var sliderInit = function(callback) {
        setSliderConfig();

        var settings = templateConfig.sliderConfig.settings;
        var elements = templateConfig.sliderConfig.elements;
        var smartRecommenderSlider = smartRecommender.sliderManager();

        smartRecommenderSlider.setDimensions = function() {
            var recommenderWrapperWidth = Number(settings.sizeWidth) || Insider.dom(elements.contentWrapper).width();
            var windowItemCount = settings.isResponsiveMode ? settings.windowItemCount : (recommenderWrapperWidth / (settings.eachItemWidth + settings.betweenItemMargin));
            var eachItemWidth = (recommenderWrapperWidth / windowItemCount) - settings.betweenItemMargin;

            smartRecommenderSlider.setSetting('windowItemCount', windowItemCount);
            smartRecommenderSlider.setSetting('eachItemWidth', eachItemWidth);

            Insider.dom(elements.wrapper).width(recommenderWrapperWidth);
            Insider.dom(elements.productImageBox).height(settings.imageAreaHeight);
            // Shows up images in here to prevent multiple image request on network
            Insider.dom(elements.productImageBox).css('display', 'flex');
            Insider.dom(templateConfig.selectors.productWrapper).width(eachItemWidth);
            Insider.dom(elements.ul).width((eachItemWidth + settings.betweenItemMargin) * settings.itemCount);
            Insider.dom(templateConfig.selectors.goToProductWrapper).height(settings.goToProductButtonHeight);

            smartRecommenderSlider.setAddToCartDimensions();

            if (settings.isResponsiveMode) {
                Insider.dom(templateConfig.sliderConfig.elements.productNameWrapper).attr('style', 'width:' + settings.productNameWidth + ' !important');
            }

            if (smartRecommenderSlider.isMultipleRow()) {
                Insider.dom(elements.ul).width('100%').addClass(settings.multipleRowClass);
                Insider.dom(elements.arrowWrapper).remove();
                var maxVisibleProductCount = Math.floor(settings.windowItemCount) * smartRecommenderSlider.settings.numberOfRows;

                Insider.dom(templateConfig.selectors.productWrapper).each(function(index, element) {
                    if (index >= maxVisibleProductCount) {
                        Insider.dom(element).attr('style', 'display: none !important');
                    }
                });
            }

            return smartRecommenderSlider;
        }
        ;

        smartRecommenderSlider.setAddToCartDimensions = function() {
            var isAddToCartButtonVisible = Insider.dom(elements.addToCart).visible().length > 0;

            if (!settings.isAddToCartTextButtonActive && isAddToCartButtonVisible) {
                Insider.dom(elements.innerProductWrapper).removeClass(settings.textActive).addClass(settings.iconActive);
            } else {
                Insider.dom(elements.innerProductWrapper).removeClass(settings.iconActive).addClass(settings.textActive);
            }

            if (settings.addToCartButtonHeight) {
                Insider.dom(elements.addToCart).height(settings.addToCartButtonHeight);
            }

            if (settings.addToCartButtonWidth) {
                Insider.dom(elements.addToCart).width(settings.addToCartButtonWidth);
            }

            if (settings.isAddToCartWithImage) {
                Insider.dom(elements.addToCart).addClass(settings.addToCartWithImageClass);
                Insider.dom(elements.addToCartText).parent().remove();
                Insider.dom(elements.addToCartIcon).remove();
            }
        }
        ;

        /* OPT-141383 START */
        smartRecommenderSlider.setDropdownEvent = ()=>{
            const {quantityDropdownTrigger, quantityDropdown, quantityDropdownMenu, quantityDropdownMenuItem, productQuantity} = templateConfig.selectors;
            const {quantityDropdownActive} = templateConfig.classes;

            Insider.eventManager.once(`click.toggle:dropdown:${camp.id}`, quantityDropdownTrigger, (event)=>{
                const $menu = Insider.dom(event.target).parents(quantityDropdown).find(quantityDropdownMenu);

                Insider.dom(quantityDropdownMenu).accessNodes((node)=>{
                    if (Insider.dom(node).nodes[0] !== $menu.nodes[0]) {
                        Insider.dom(node).removeClass(quantityDropdownActive);
                    }
                }
                );

                $menu.toggleClass(quantityDropdownActive);
            }
            );

            Insider.eventManager.once(`click.select:dropdown:${camp.id}`, quantityDropdownMenuItem, (event)=>{
                Insider.dom(event.target).parents(quantityDropdown).find(productQuantity).text(event.target.innerText);

                Insider.dom(quantityDropdownMenu).removeClass(quantityDropdownActive);
            }
            );
        }
        ;

        smartRecommenderSlider.setCustomAddToCart = ()=>{
            const {customAddToCartButton, productQuantity, productAddToCartContainer, productBox} = templateConfig.selectors;

            Insider.eventManager.once(`click.add:to:cart:custom:${camp.id}`, customAddToCartButton, (event)=>{
                const $addToCart = Insider.dom(event.target);
                const quantity = $addToCart.parents(productAddToCartContainer).find(productQuantity).text().trim();
                const productId = ($addToCart.parents(productBox).find(customAddToCartButton).attr('data-main-id') || '').trim();

                if (productId) {
                    Insider.request.post({
                        url: `${window.BASE_URL || ''}checkout/cart/add/uenc/aHR0cHM6Ly93d3cuYmFjYXdpbmVzLmNvbS8yMDIxLWJhY2EtemluLWktc3B5/product/${productId}/`,
                        data: {
                            product: productId,
                            selected_configurable_option: '',
                            related_product: '',
                            item: productId,
                            form_key: Insider.storage.cookie.get('form_key') || '',
                            qty: quantity
                        }
                    });

                    /* OPT-143231 START */
                    setTimeout(()=>{
                        window.location.reload();
                    }
                    , 1000);
                    /* OPT-143231 END */
                }
            }
            );
        }
        ;

        smartRecommenderSlider.setPagination = ()=>{
            Insider.dom(`.ins-preview-wrapper-${camp.id} .ins-slider-dot-box`).remove();

            const configuration = {
                autoSlide: false,
                dotSlidingItemCount: settings.slidingItemCount,
                variationId: camp.id,
                isLoopActive: 'off',
                windowItemCount: settings.windowItemCount,
                betweenItemMargin: templateConfig.sliderConfig.settings.betweenItemMargin
            };

            if (Insider.fns.isFunction(Insider.__external.AddSliderNavigation)) {
                new Insider.__external.AddSliderNavigation(configuration).init();
            } else {
                Insider.logger.log('Insider.__external.AddSliderNavigation is not a function');
            }
        }
        ;

        smartRecommenderSlider.setEqualCartHeight = ()=>{
            Insider.dom('.ins-web-smart-recommender-box-item:has(#ins-wrap-block-1699030571357000:hidden) .ins-custom-add-to-cart-container').css('margin-top', '25px', 'important');
        }
        ;
        /* OPT-141383 END */

        smartRecommenderSlider.construct = function() {
            Insider.dom(smartRecommenderSlider.elements.wrapper).toggleClass(settings.responsiveModeActiveClass, smartRecommenderSlider.settings.isResponsiveMode);

            Insider.dom(elements.ul).attr('data-current', 0);
            smartRecommenderSlider.setArrowIcons();
            smartRecommenderSlider.setDimensions();
            smartRecommenderSlider.bindWebEvents();
            smartRecommenderSlider.checkRtlStatus();
            /* OPT-141383 START */
            smartRecommenderSlider.setDropdownEvent();
            smartRecommenderSlider.setCustomAddToCart();
            smartRecommenderSlider.setPagination();
            smartRecommenderSlider.setEqualCartHeight();
            /* OPT-141383 END */

            return smartRecommenderSlider;
        }
        ;

        smartRecommenderSlider.construct();

        if (callback instanceof Function) {
            callback(smartRecommenderSlider);
        }

        return smartRecommenderSlider;
    };

    templateConfig.functions = {
        sliderInit: sliderInit,
        cloneProductDivJs: new Function(''),
        setSliderConfig: setSliderConfig
    };

    var templateInit = function() {
        smartRecommender = new Insider.campaign.smartRecommender();

        smartRecommender.init(templateConfig);
    };

    if (typeof Insider.campaign.smartRecommender === 'undefined') {
        Insider.request.script({
            charset: 'UTF-8',
            src: Insider.__external.EITRI_URL + 'ins-smart-recommender.js',
            success: templateInit,
        });
    } else {
        templateInit();
    }

    Insider.eventManager.on('framelessInited' + camp.id, templateInit);

    /* QH-OPT-142365 START */
    Insider.fns.onElementLoaded(mainWrapper, ()=>{
        Insider.eventManager.once(`mouseup.add:to:cart:${camp.id}`, '.ins-custom-add-to-cart-button', (element)=>{
            Insider.dom(element.target).text('ADDING');

            setTimeout(()=>{
                Insider.dom(element.target).text('ADDED');
                /* OPT-143231 START */
                window.scroll(0, 0);
                /* OPT-143231 END */
            }
            , 1000);

            setTimeout(()=>{
                Insider.dom(element.target).text('ADD TO CART');
            }
            , 2000);
        }
        );
    }
    ).listen();
    /* QH-OPT-142365 END */

}
)({
    "name": "General Smart Recommender",
    "description": "[\"web-smart-recommender-general\"]",
    "campId": "156",
    "content": "<div class=\"ins-web-smart-recommender-main-wrapper ins-display-none\">\n    <div>\n        <div class=\"ins-web-smart-recommender-header\">\n            <div id=\"wrap-text-1454703450633\" class=\"ins-selectable-element ins-element-wrap ins-element-text\">\n                <div id=\"text-1454703450633\" class=\"ins-element-content ins-editable-text\" not-sortable=\"true\" data-background-color-changed=\"true\" style=\"color: rgb(44, 86, 151) !important; font-family: &quot;Gotham Bold&quot; !important; text-align: center !important; font-weight: normal !important; font-size: 24px !important;\">\n                    <a href=\"javascript:void(0);\" class=\"ins-element-link\">\n                        <div class=\"ins-editable ins-element-editable\" id=\"editable-text-1454703450633\" data-bind-menu=\"notification|text_editing\">You May Also Like...</div>\n                    </a>\n                </div>\n            </div>\n        </div>\n        <div class=\"ins-web-smart-recommender-body-wrapper\">\n            <ul class=\"ins-web-smart-recommender-body ins-product-price-area-single-line\" data-current=\"1\" style=\"transform: unset;\">\n                <li class=\"ins-web-smart-recommender-box-item\">\n                    <div id=\"wrap-product-1454703450643\" class=\"ins-selectable-element ins-element-wrap ins-element-text\">\n                        <div id=\"product-1454703450643\" class=\"ins-element-content ins-editable-text ins-product-content\">\n                            <div id=\"editable-product-1454703450643\">\n                                <div class=\"ins-web-smart-recommender-inner-box\" id=\"wrap-smart-recommender-inner-box-1454703450643\">\n                                    <a class=\"ins-product-box ins-element-link\" event-collection=\"true\" style=\"background-color: #ffffff;\" target=\"_self\">\n                                        <div class=\"ins-image-box\">\n                                            <div id=\"wrap-discount-badge-1454703450634\" class=\"ins-element-wrap ins-selectable-element ins-discount-badge-container\">\n                                                <div class=\"ins-discount-badge ins-element-content\" id=\"discount-badge-1454703450634\" data-element-name=\"Discount Badge\" not-sortable=\"true\" data-override-name=\"true\" data-discount-position=\"topleft\" data-percentage-icon-position=\"aftertheamount\">\n                                                    <div class=\"ins-percentage-icon\">%</div>\n                                                    <div class=\"ins-discount-percentage\"></div>\n                                                    <div class=\"ins-discount-text\"></div>\n                                                </div>\n                                            </div>\n                                        </div>\n                                    </a>\n                                    <div id=\"wrap-product-attributes-and-add-to-cart-6173750944785\" class=\"ins-dynamic-wrap-area\">\n                                        <div class=\"sortable-element\"></div>\n                                        <div id=\"wrap-text-1454703450644\" class=\"ins-display-block ins-description-box ins-product-name-container ins-selectable-element ins-element-wrap ins-element-text\">\n                                            <div id=\"text-1454703450644\" class=\"ins-element-content\" data-background-color-changed=\"true\" style=\"font-family: &quot;Gotham Book&quot; !important; color: rgb(39, 39, 39) !important; text-align: center !important;\">\n                                                <a class=\"ins-product-box ins-element-link ins-product-link\" event-collection=\"true\" target=\"_self\">\n                                                    <div class=\"ins-product-name\" id=\"editable-text-1454703450644\" contenteditable=\"false\">{product_name}</div>\n                                                </a>\n                                            </div>\n                                        </div>\n                                        <div id=\"wrap-product-attributes-6173750944785\" class=\"wrap-product-attributes-and-add-to-cart ins-add-to-cart-text-button-active ui-sortable ins-product-attributes-container ins-selectable-element ins-element-wrap element-product-attributes\">\n                                            <div id=\"product-attributes-6173750944785\" class=\"ins-element-content\" data-override-name=\"true\" data-element-name=\"Prices\">\n                                                <div class=\"ins-product-attributes\">\n                                                    <div class=\"ins-product-price-wrapper\">\n                                                        <div id=\"wrap-price-1454703450645\" class=\"ins-product-price-container ins-selectable-element ins-element-wrap ins-element-price\">\n                                                            <div id=\"price-1454703450645\" class=\"ins-element-content\" data-background-color-changed=\"true\" style=\"color: rgb(51, 51, 51) !important; font-family: &quot;Gotham Book&quot; !important; font-weight: normal !important; text-align: center !important;\">\n                                                                <div class=\"ins-product-price\" id=\"editable-price-1454703450645\" contenteditable=\"false\">{product_price}</div>\n                                                            </div>\n                                                        </div>\n                                                        <div id=\"wrap-discount-1454703450646\" class=\"ins-show ins-product-discount-container ins-selectable-element ins-element-wrap ins-element-discount\">\n                                                            <div id=\"discount-1454703450646\" class=\"ins-element-content\">\n                                                                <div class=\"ins-product-discount\" id=\"editable-discount-1454703450646\" contenteditable=\"false\">{product_discount}</div>\n                                                            </div>\n                                                        </div>\n                                                    </div>\n                                                </div>\n                                            </div>\n                                        </div>\n                                        <div id=\"wrap-dynamic-attributes\" class=\"ins-dynamic-text-area ins-display-none\"></div>\n                                        <div class=\"ins-member-price-attribute-container\"></div><!-- OPT-141383 -->\n                                        <div class=\"ins-action-buttons-wrapper\">\n                                            <!-- OPT-141383 START -->\n                                            <div class=\"ins-custom-add-to-cart-container\">\n                                                <div class=\"ins-dropdown-quantity\">\n                                                    <div class=\"ins-dropdown-trigger\">\n                                                        <div class=\"ins-product-quantity\"> 1 </div>\n                                                        <svg xmlns=\"http://www.w3.org/2000/svg\" height=\"14\" viewBox=\"0 0 448 512\">\n                                                            <path d=\"M201.4 342.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 274.7 86.6 137.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160\" fill=\"orange\" stroke=\"black\" stroke-width=\"5\"></path>\n                                                          </svg>                                                          \n                                                    </div>\n                                                    <div class=\"ins-dropdown-menu\"></div>\n                                                </div> \n                                                <div class=\"ins-custom-add-to-cart-button\">ADD TO CART</div>\n                                            </div>\n                                            <!-- OPT-141383 END -->\n                                            <div id=\"wrap-button-1508331698331\" ins-product-id=\"{product_id}\" class=\"not-sortable ins-add-to-cart-wrapper ins-adaptive-button ins-selectable-element ins-element-wrap ins-element-button ins-display-#{{Add To Cart Button}}\">\n                                                <div id=\"button-1508331698331\" class=\"ins-add-product-to-cart-button ins-add-to-cart-button ins-element-content\" not-sortable=\"true\" data-ga-join-text=\"\" data-override-name=\"true\" data-element-name=\"Add to Cart\" data-after-click-text=\"Added to Cart\" data-after-text-color=\"\" data-add-to-cart-text=\"Add to Cart\" ondrop=\"return false;\" data-background-color-changed=\"true\" style=\"display: none !important;\">\n                                                    <div id=\"ins-text-button-1508331698331\" class=\"ins-add-to-cart-text-button\">\n                                                        <a id=\"link-button-1508331698331\" class=\"ins-element-link\" href=\"javascript:void(0)\">\n                                                            <div class=\"add-to-cart-text ins-editable-after-click-text\" id=\"editable-button-1508331698331\" contenteditable=\"false\">\n                                                                Add To Cart\n                                                            </div>\n                                                        </a>\n                                                    </div>\n                                                    <div id=\"ins-add-to-cart-icon-1508331698331\" class=\"ins-add-to-cart-icon\">\n                                                        <a id=\"ins-add-to-cart-icon-button-1508331698331\" class=\"ins-add-to-cart-icon-button ins-element-link\" href=\"javascript:void(0)\">\n                                                            <img class=\"ins-add-to-cart-icon-image\" src=\"https://image.useinsider.com/add-to-cart-icon.png\" alt=\"Added to Cart\">\n                                                        </a>\n                                                    </div>\n                                                </div>\n                                            </div>\n                                            <div id=\"wrap-go-to-product-button-1508331698382\" ins-product-id=\"{product_id}\" class=\"not-sortable ui-sortable ins-go-to-product-wrapper ins-adaptive-button ins-selectable-element ins-element-wrap ins-element-button ins-display-#{{Go To Product Button}}\">\n                                                <div id=\"go-to-product-button-1508331698382\" class=\"ins-element-link ins-go-to-product-button ins-add-to-cart-button ins-element-content\" not-sortable=\"true\" data-ga-join-text=\"\" data-override-name=\"true\" data-element-name=\"Go to Product\" data-go-to-product-text=\"Go to Product\" ondrop=\"return false;\" data-recommended-image-size=\"180x30px\" style=\"display: none;\" data-background-color-changed=\"true\">\n                                                    <div id=\"ins-text-button-1508331698382\" class=\"ins-go-to-product-text-button\">\n                                                        <div class=\"go-to-product-text ins-editable-after-click-text\" id=\"editable-button-1508331698382\" contenteditable=\"false\">\n                                                            Go to Product\n                                                        </div>\n                                                    </div>\n                                                </div>\n                                            </div>\n                                        </div>\n                                    </div>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                </li>\n            </ul>\n        </div>\n        <div id=\"wrap-arrow-1454703450633\" class=\"ins-slider-arrow-element ins-element-wrap ins-slider-prev\">\n            <div class=\"ins-slider-arrow-wrapper ins-element-content\" id=\"arrow-1454703450633\" data-element-name=\"Arrows\" data-override-name=\"true\" not-sortable=\"true\"></div>\n        </div>\n        <div class=\"ins-slider-arrow-element ins-slider-next\">\n            <div class=\"ins-slider-arrow-wrapper\"></div>\n        </div>\n    </div>\n</div>",
    "contentTemplate": "<div class=\"ins-web-smart-recommender-main-wrapper ins-display-none\">\n    <div>\n        <div class=\"ins-web-smart-recommender-header\">\n            <div id=\"wrap-text-1454703450633\" class=\"ins-selectable-element ins-element-wrap ins-element-text\">\n                <div id=\"text-1454703450633\" class=\"ins-element-content ins-editable-text\" not-sortable=\"true\" data-background-color-changed=\"true\" style=\"color: rgb(44, 86, 151) !important; font-family: &quot;Gotham Bold&quot; !important; text-align: center !important; font-weight: normal !important; font-size: 24px !important;\">\n                    <a href=\"javascript:void(0);\" class=\"ins-element-link\">\n                        <div class=\"ins-editable ins-element-editable\" id=\"editable-text-1454703450633\" data-bind-menu=\"notification|text_editing\" contenteditable=\"true\">You May Also Like...</div>\n                    </a>\n                </div>\n            </div>\n        </div>\n        <div class=\"ins-web-smart-recommender-body-wrapper\">\n            <ul class=\"ins-web-smart-recommender-body #{{Separate Rows}}\" data-current=\"1\">\n                <li class=\"ins-web-smart-recommender-box-item\">\n                    <div id=\"wrap-product-1454703450643\" class=\"ins-selectable-element ins-element-wrap ins-element-text\">\n                        <div id=\"product-1454703450643\" class=\"ins-element-content ins-editable-text ins-product-content\">\n                            <div id=\"editable-product-1454703450643\">\n                                <div class=\"ins-web-smart-recommender-inner-box\" id=\"wrap-smart-recommender-inner-box-1454703450643\">\n                                    <a class=\"ins-product-box ins-element-link\" event-collection=\"true\" style=\"background-color: #{{Product Fill}};\" target=\"#{{Open In New Tab}}\">\n                                        <div class=\"ins-image-box\">\n                                            <div id=\"wrap-discount-badge-1454703450634\" class=\"ins-element-wrap ins-selectable-element ins-discount-badge-container\">\n                                                <div class=\"ins-discount-badge ins-element-content\" id=\"discount-badge-1454703450634\" data-element-name=\"Discount Badge\" not-sortable=\"true\" data-override-name=\"true\" data-discount-position=\"#{{Position}}\" data-percentage-icon-position=\"#{{Symbol Position}}\">\n                                                    <div class=\"ins-percentage-icon\">%</div>\n                                                    <div class=\"ins-discount-percentage\"></div>\n                                                    <div class=\"ins-discount-text\">#{{Discount Text}}</div>\n                                                </div>\n                                            </div>\n                                        </div>\n                                    </a>\n                                    <div id=\"wrap-product-attributes-and-add-to-cart-6173750944785\" class=\"ins-dynamic-wrap-area\">\n                                        <div class=\"sortable-element\"></div>\n                                        <div id=\"wrap-text-1454703450644\" class=\"ins-display-#{{Product Name}} ins-description-box ins-product-name-container ins-selectable-element ins-element-wrap ins-element-text\">\n                                            <div id=\"text-1454703450644\" class=\"ins-element-content\" data-background-color-changed=\"true\" style=\"font-family: &quot;Gotham Book&quot; !important; color: rgb(39, 39, 39) !important; text-align: center !important;\">\n                                                <a class=\"ins-product-box ins-element-link ins-product-link\" event-collection=\"true\" target=\"#{{Open In New Tab}}\">\n                                                    <div class=\"ins-product-name\" id=\"editable-text-1454703450644\" contenteditable=\"false\">{product_name}</div>\n                                                </a>\n                                            </div>\n                                        </div>\n                                        <div id=\"wrap-product-attributes-6173750944785\" class=\"wrap-product-attributes-and-add-to-cart ins-add-to-cart-text-button-active ui-sortable ins-product-attributes-container ins-selectable-element ins-element-wrap element-product-attributes\">\n                                            <div id=\"product-attributes-6173750944785\" class=\"ins-element-content\" data-override-name=\"true\" data-element-name=\"Prices\">\n                                                <div class=\"ins-product-attributes\">\n                                                    <div class=\"ins-product-price-wrapper\">\n                                                        <div id=\"wrap-price-1454703450645\" class=\"ins-product-price-container ins-selectable-element ins-element-wrap ins-element-price\">\n                                                            <div id=\"price-1454703450645\" class=\"ins-element-content\" data-background-color-changed=\"true\" style=\"color: rgb(51, 51, 51) !important; font-family: &quot;Gotham Book&quot; !important; font-weight: normal !important; text-align: center !important;\">\n                                                                <div class=\"ins-product-price\" id=\"editable-price-1454703450645\" contenteditable=\"false\">{product_price}</div>\n                                                            </div>\n                                                        </div>\n                                                        <div id=\"wrap-discount-1454703450646\" class=\"#{{Discount Price}} ins-product-discount-container ins-selectable-element ins-element-wrap ins-element-discount\">\n                                                            <div id=\"discount-1454703450646\" class=\"ins-element-content\">\n                                                                <div class=\"ins-product-discount\" id=\"editable-discount-1454703450646\" contenteditable=\"false\">{product_discount}</div>\n                                                            </div>\n                                                        </div>\n                                                    </div>\n                                                </div>\n                                            </div>\n                                        </div>\n                                        <div id=\"wrap-dynamic-attributes\" class=\"ins-dynamic-text-area ins-display-none\"></div>\n                                        <div class=\"ins-member-price-attribute-container\"></div><!-- OPT-141383 -->\n                                        <div class=\"ins-action-buttons-wrapper\">\n                                            <!-- OPT-141383 START -->\n                                            <div class=\"ins-custom-add-to-cart-container\">\n                                                <div class=\"ins-dropdown-quantity\">\n                                                    <div class=\"ins-dropdown-trigger\">\n                                                        <div class=\"ins-product-quantity\"> 1 </div>\n                                                        <svg xmlns=\"http://www.w3.org/2000/svg\" height=\"14\" viewBox=\"0 0 448 512\">\n                                                            <path d=\"M201.4 342.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 274.7 86.6 137.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160\" fill=\"orange\" stroke=\"black\" stroke-width=\"5\"></path>\n                                                          </svg>                                                          \n                                                    </div>\n                                                    <div class=\"ins-dropdown-menu\"></div>\n                                                </div> \n                                                <div class=\"ins-custom-add-to-cart-button\">ADD TO CART</div>\n                                            </div>\n                                            <!-- OPT-141383 END -->\n                                            <div id=\"wrap-button-1508331698331\" ins-product-id=\"{product_id}\" class=\"not-sortable ins-add-to-cart-wrapper ins-adaptive-button ins-selectable-element ins-element-wrap ins-element-button ins-display-#{{Add To Cart Button}}\">\n                                                <div id=\"button-1508331698331\" class=\"ins-add-product-to-cart-button ins-add-to-cart-button ins-element-content\" not-sortable=\"true\" data-ga-join-text=\"#{{Join Text}}\" data-override-name=\"true\" data-element-name=\"Add to Cart\" data-after-click-text=\"#{{Text}}\" data-after-text-color=\"\" data-add-to-cart-text=\"#{{Button Text}}\" ondrop=\"return false;\" data-background-color-changed=\"true\" style=\"display: none !important;\">\n                                                    <div id=\"ins-text-button-1508331698331\" class=\"ins-add-to-cart-text-button\">\n                                                        <a id=\"link-button-1508331698331\" class=\"ins-element-link\" href=\"javascript:void(0)\">\n                                                            <div class=\"add-to-cart-text ins-editable-after-click-text\" id=\"editable-button-1508331698331\" contenteditable=\"false\">\n                                                                Add To Cart\n                                                            </div>\n                                                        </a>\n                                                    </div>\n                                                    <div id=\"ins-add-to-cart-icon-1508331698331\" class=\"ins-add-to-cart-icon\">\n                                                        <a id=\"ins-add-to-cart-icon-button-1508331698331\" class=\"ins-add-to-cart-icon-button ins-element-link\" href=\"javascript:void(0)\">\n                                                            <img class=\"ins-add-to-cart-icon-image\" src=\"https://image.useinsider.com/add-to-cart-icon.png\" alt=\"#{{Text}}\">\n                                                        </a>\n                                                    </div>\n                                                </div>\n                                            </div>\n                                            <div id=\"wrap-go-to-product-button-1508331698382\" ins-product-id=\"{product_id}\" class=\"not-sortable ui-sortable ins-go-to-product-wrapper ins-adaptive-button ins-selectable-element ins-element-wrap ins-element-button ins-display-#{{Go To Product Button}}\">\n                                                <div id=\"go-to-product-button-1508331698382\" class=\"ins-element-link ins-go-to-product-button ins-add-to-cart-button ins-element-content\" not-sortable=\"true\" data-ga-join-text=\"#{{Join Text}}\" data-override-name=\"true\" data-element-name=\"Go to Product\" data-go-to-product-text=\"Go to Product\" ondrop=\"return false;\" data-recommended-image-size=\"180x30px\" style=\"display: none;\" data-background-color-changed=\"true\">\n                                                    <div id=\"ins-text-button-1508331698382\" class=\"ins-go-to-product-text-button\">\n                                                        <div class=\"go-to-product-text ins-editable-after-click-text\" id=\"editable-button-1508331698382\" contenteditable=\"false\">\n                                                            Go to Product\n                                                        </div>\n                                                    </div>\n                                                </div>\n                                            </div>\n                                        </div>\n                                    </div>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                </li>\n            </ul>\n        </div>\n        <div id=\"wrap-arrow-1454703450633\" class=\"ins-slider-arrow-element ins-element-wrap ins-slider-prev\">\n            <div class=\"ins-slider-arrow-wrapper ins-element-content\" id=\"arrow-1454703450633\" data-element-name=\"Arrows\" data-override-name=\"true\" not-sortable=\"true\"></div>\n        </div>\n        <div class=\"ins-slider-arrow-element ins-slider-next\">\n            <div class=\"ins-slider-arrow-wrapper\"></div>\n        </div>\n    </div>\n</div>",
    "mode": "adaptive",
    "locationConfig": {
        "position": "fixed",
        "left": 0,
        "top": 2015.5625,
        "type": 2,
        "selectedElement": "main[id=\"maincontent\"] > div:eq(1) > div > div:eq(1) > div > div",
        "insertAction": "after",
        "canSortable": "true",
        "manualPositionConfig": {
            "left": "undefined",
            "right": "undefined",
            "top": "undefined",
            "bottom": "undefined",
            "manualPositionIsActive": "undefined"
        },
        "windowHref": "https://www.bacawines.com/",
        "mode": "adaptive",
        "windowHeight": 789,
        "windowWidth": 952,
        "frameless": "true",
        "gridIsActive": "false",
        "screenSize": {
            "mobile": {
                "windowHeight": 0,
                "windowWidth": 0,
                "templateWidth": 0
            },
            "tablet": {
                "windowHeight": 0,
                "windowWidth": 0,
                "templateWidth": 0
            },
            "web": {
                "windowHeight": 838,
                "windowWidth": 1920,
                "templateWidth": 1280
            }
        },
        "currentTemplateWidth": 1280,
        "gridConfig": {},
        "pe": {}
    },
    "cssConfig": {
        "background-color": "rgb(255, 255, 255)",
        "background-image": "none",
        "background-size": "100% 100%",
        "border-width": "0px",
        "border-style": "none",
        "border-color": "rgb(56, 63, 71)",
        "border-radius": "0px",
        "opacity": "1",
        "box-shadow": "none"
    },
    "highlightConfig": "\"\"",
    "effectConfig": "{}",
    "adaptiveSettings": "{\"outerCss\":\"[class*=\\\"ins-notification-content-\\\"] {\\n    width: auto;\\n}\\n\\n.ins-notification-content {\\n    width: px !important;\\n}\\n\\n.ins-notification {\\n    width: 100%;\\n    margin-top: 0 !important;\\n    margin-left: 0 !important;\\n}\\n\\n.ins-web-smart-recommender-main-wrapper {\\n    position: relative;\\n    overflow: hidden;\\n    height: px;\\n    direction: ltr !important;\\n}\\n\\n.ins-web-smart-recommender-header {\\n    font-family: 'sofia-pro', Helvetica, Arial, sans-serif !important;\\n    font-size: 16px;\\n    color: #000000;\\n    margin: 20px 0;\\n}\\n\\n.ins-web-smart-recommender-header .ins-element-text {\\n    font-weight: 700;\\n    display: block;\\n}\\n\\n.ins-web-smart-recommender-header .ins-element-text a {\\n    color: inherit !important;\\n}\\n\\n.ins-product-box {\\n    display: block;\\n}\\n\\n.ins-product-name-container .ins-product-box {\\n    color: inherit !important;\\n}\\n\\n.ins-web-smart-recommender-inner-box {\\n    display: block;\\n    padding: 0px;\\n}\\n\\n.ins-web-smart-recommender-body-wrapper {\\n    width: 100%;\\n    overflow: hidden;\\n    margin: 0 auto;\\n}\\n\\n.ins-web-smart-recommender-body {\\n    width: 3000px;\\n    margin-left: 0;\\n    overflow: hidden;\\n    display: inline-block !important;\\n    padding: 0 !important;\\n    transition: 1000ms transform;\\n    transform: translateX(0);\\n}\\n\\n.ins-web-smart-recommender-body.multiple-row {\\n    display: flex !important;\\n    flex-wrap: wrap;\\n}\\n\\n.ins-web-smart-recommender-box-item {\\n    margin-left: 10px;\\n    margin-right: 10px;\\n    overflow: hidden;\\n    text-decoration: none;\\n    color: #000000;\\n    float: left;\\n    display: inline-block;\\n    list-style: none;\\n}\\n\\n.ins-web-smart-recommender-box-item {\\n    background: #ffffff;\\n    height: px;\\n    border: 0px none #000000;\\n    border-radius: 0px;\\n    margin: 0px;\\n}\\n\\n.ins-image-box {\\n    margin: auto auto 10px auto;\\n    overflow: hidden;\\n    display: flex !important;\\n    align-items: center;\\n    justify-content: center;\\n    width: px;\\n    height: 200px;\\n    background-size: contain;\\n    background-repeat: no-repeat;\\n    background-position: center;\\n    position: relative;\\n}\\n\\n.ins-product-name {\\n    font-size: inherit !important;\\n    width: 100%;\\n    overflow: hidden;\\n    color: inherit !important;\\n    text-decoration: inherit !important;\\n    font-weight: inherit !important;\\n    font-style: inherit !important;\\n    text-decoration-line: inherit !important;\\n    font-family: 'sofia-pro', Helvetica, Arial, sans-serif !important;\\n}\\n.ins-product-name-container {\\n    font-size: 14px;\\n    line-height: normal;\\n    height: px;\\n    width: px;\\n    color: #000000;\\n    overflow: hidden;\\n    font-weight: normal;\\n    font-style: inherit;\\n    text-decoration-line: inherit;\\n}\\n\\n.ins-product-price-wrapper .ins-product-price-container {\\n    font-size: 16px;\\n    font-weight: bold;\\n    text-align: left;\\n    color: #e13d3d;\\n    display: inline-block;\\n}\\n\\n.ins-product-price {\\n    color: inherit !important;\\n    text-decoration: inherit !important;\\n    font-weight: inherit !important;\\n    font-style: inherit !important;\\n    text-decoration-line: inherit !important;\\n    font-family: 'sofia-pro', Helvetica, Arial, sans-serif !important;\\n    margin-right: 10px;\\n}\\n\\n.ins-product-discount-container {\\n    font-size: 14px;\\n    text-align: left;\\n    color: #bababa;\\n    font-weight: bold;\\n}\\n\\n.ins-product-discount-container .ins-element-content {\\n    text-decoration-line: line-through;\\n    -webkit-text-decoration-line: line-through;\\n}\\n\\n.ins-product-discount {\\n    font-weight: inherit !important;\\n    font-style: inherit !important;\\n    text-decoration-line: inherit !important;\\n    -webkit-text-decoration-line: inherit !important;\\n    font-family: 'sofia-pro', Helvetica, Arial, sans-serif !important;\\n    margin-right: 10px;\\n}\\n\\n.ins-temporary-preview {\\n    width: 100%;\\n    max-width: 300px;\\n    height: 100%;\\n    max-height: 300px;\\n    margin-top: -35px;\\n}\\n\\n.ins-preview-wrapper .ins-add-product-to-cart-button {\\n    display: none;\\n    width: auto;\\n    border: 1px solid #4F1A98 !important;\\n    border-radius: 4px !important;\\n    background: #4F1A98;\\n    padding: 6px;\\n    font-weight: 600;\\n    text-align: center;\\n    z-index: 2;\\n    width: px;\\n    justify-content: center;\\n    align-items: center;\\n}\\n\\n.ins-display-block {\\n    display: block !important;\\n}\\n.ins-add-to-cart-icon .ins-add-to-cart-icon-button .ins-add-to-cart-icon-image {\\n    display: block;\\n    margin: 0 auto;\\n    width: 100%;\\n    height: auto;\\n}\\n\\n.ins-product-content {\\n    background-color: #ffffff;\\n}\\n\\n.ins-add-to-cart-text-button-active .ins-add-to-cart-icon {\\n    display: none;\\n}\\n\\n.ins-add-to-cart-text-button-active .ins-add-to-cart-text-button {\\n    display: block;\\n}\\n\\n.ins-add-to-cart-text-button-active .ins-add-to-cart-wrapper {\\n    width: 100%;\\n}\\n\\n.ins-add-to-cart-icon-button-active .ins-add-to-cart-icon {\\n    display: block;\\n}\\n\\n.ins-add-to-cart-icon-button-active .ins-add-to-cart-text-button {\\n    display: none;\\n}\\n\\n.ins-add-to-cart-icon-button-active .ins-add-to-cart-wrapper {\\n    width: auto;\\n    display: inline-flex !important;\\n    position: absolute;\\n    right: 0px;\\n    bottom: 38px;\\n    bottom: calc(32px + 6px);\\n}\\n\\n.ins-dynamic-text-area > div:last-child {\\n    margin-bottom: 0px;\\n}\\n\\n.ins-add-to-cart-icon-button-active .ins-add-to-cart-button-with-image {\\n    width: 39px;\\n}\\n\\n.add-to-cart-text {\\n    color: #ffffff;\\n    font-size: 15px !important;\\n    font-family: inherit !important;\\n}\\n\\n.ins-slider-arrow-element {\\n    display: block;\\n    background: transparent;\\n    cursor: pointer;\\n    position: absolute;\\n    top: 50%;\\n    z-index: 3;\\n    padding: 15px;\\n}\\n\\n.ins-slider-arrow-element.ins-selected-element {\\n    border: unset;\\n    box-shadow: unset;\\n}\\n\\n.ins-arrow-with-background {\\n    background-image: url('https:\\/\\/s3-eu-west-1.amazonaws.com\\/image.useinsider.com\\/default\\/action-builder\\/chevron-icon.png');\\n    background-size: 100%;\\n    width: 15px;\\n    height: 15px;\\n}\\n\\n.ins-arrow-with-border {\\n    border-top: 3px solid;\\n    border-right: 3px solid;\\n    border-color: #000000;\\n    transform: rotate(45deg);\\n    width: 15px;\\n    height: 15px;\\n}\\n\\n.ins-preview-wrapper .ins-add-to-cart-button-with-image {\\n    background-image: url('https:\\/\\/image.useinsider.com\\/default\\/action-builder\\/smart-recommender-add-to-cart-button-placehoder.png') !important;\\n    border: none !important;\\n    cursor: pointer;\\n    background-position: center;\\n    background-size: auto 102% !important;\\n    background: center;\\n}\\n\\n.ins-preview-wrapper .ins-add-to-cart-button-with-image .add-to-cart-text {\\n    display: none;\\n}\\n\\n.ins-slider-prev {\\n    transform: translateY(-50%) rotate(180deg);\\n    left: 7px;\\n}\\n\\n.ins-slider-next {\\n    transform: translateY(-50%) rotate(0deg);\\n    right: 7px;\\n}\\n\\n.wrap-product-attributes-and-add-to-cart {\\n    width: 100%;\\n    align-items: center;\\n}\\n\\n.ins-dynamic-wrap-area .ins-element-product-attribute {\\n    display: block;\\n}\\n\\n.ins-element-product-attribute {\\n    text-align: left;\\n    margin-bottom: 10px;\\n    margin-right: 10px;\\n    display: inline-block;\\n}\\n\\n.ins-product-attributes {\\n    height: px;\\n}\\n\\n.ins-responsive-mode-active .ins-product-attributes-container,\\n.ins-responsive-mode-active .ins-element-product-attribute,\\n.ins-responsive-mode-active .ins-product-name-container,\\n.ins-responsive-mode-active .ins-image-box {\\n    width: 100% !important;\\n}\\n\\n.ins-element-product-attribute .ins-dynamic-element-tag {\\n    margin: 0 !important;\\n    color: inherit !important;\\n    font-family: 'sofia-pro', Helvetica, Arial, sans-serif !important;\\n    text-align: inherit !important;\\n    font-weight: inherit !important;\\n    text-decoration-line: inherit !important;\\n    font-size: inherit !important;\\n    word-break: break-all !important;\\n}\\n\\n.ins-preview-wrapper .ins-discount-badge {\\n    border-radius: 5px !important;\\n}\\n\\n.ins-preview-wrapper .ins-discount-badge {\\n    background-color: #ea001f;\\n    width: auto;\\n    padding: 10px;\\n    height: 30px;\\n    position: absolute;\\n    top: 0;\\n    left: 0;\\n    color: white;\\n    font-weight: 700;\\n    flex-direction: row;\\n    border: 0px none #000000 !important;\\n    display: flex;\\n    justify-content: center;\\n    align-items: center;\\n    gap: 2px;\\n}\\n\\n.ins-preview-wrapper .ins-discount-icon {\\n    margin: 0 5px 0 5px;\\n}\\n\\n.ins-discount-badge-container {\\n    display: none !important;\\n}\\n\\n.ins-discount-badge[data-discount-position=\\\"topleft\\\"] {\\n    top: calc(0px - 0px);\\n    left: calc(0px - 0px);\\n}\\n\\n.ins-discount-badge[data-discount-position=\\\"topright\\\"] {\\n    top: calc(0px - 0px);\\n    right: calc(0px - 0px);\\n    left: unset;\\n}\\n\\n.ins-discount-badge[data-discount-position=\\\"bottomleft\\\"] {\\n    bottom: calc(0px - 0px);\\n    left: calc(0px - 0px);\\n    top: unset;\\n}\\n\\n.ins-discount-badge[data-discount-position=\\\"bottomright\\\"] {\\n    bottom: calc(0px - 0px);\\n    right: calc(0px - 0px);\\n    top: unset;\\n    left: unset;\\n}\\n\\n.ins-discount-badge[data-percentage-icon-position=\\\"beforetheamount\\\"] {\\n    flex-direction: row-reverse;\\n}\\n\\n.ins-dynamic-text-area {\\n    display: none;\\n    word-break: break-word;\\n}\\n\\n.ins-action-buttons-wrapper {\\n    display: initial !important;\\n    text-align: right !important;\\n    position: relative;\\n    min-height: 32px;\\n}\\n\\n.ins-preview-wrapper div.ins-product-price-wrapper {\\n    display: flex;\\n}\\n\\n.ins-preview-wrapper div.ins-product-price-wrapper > div {\\n    width: 100%;\\n}\\n\\n.ins-product-price-area-multi-line .ins-product-price-wrapper {\\n    align-items: flex-start;\\n    flex-direction: column;\\n}\\n\\n.ins-product-price-area-single-line .ins-product-price-wrapper {\\n    justify-content: space-between;\\n    align-items: center;\\n    width: 100%;\\n}\\n\\n.ins-product-price-area-single-line .ins-product-price-wrapper.ins-product-price-centered {\\n    justify-content: center;\\n    margin-top: 6px; \\/* OPT-141383 *\\/\\n}\\n\\n.ins-product-price-area-single-line .ins-product-price-wrapper > div.ins-auto-width {\\n    width: auto;\\n}\\n\\n.ins-preview-wrapper div.ins-hide {\\n    display: none;\\n}\\n\\n.ins-preview-wrapper div.ins-show {\\n    display: inline-block;\\n}\\n\\n.ins-preview-wrapper div.ins-go-to-product-button {\\n    width: auto;\\n    border: 1px solid #4F1A98 !important;\\n    border-radius: 4px !important;\\n    background: #4F1A98;\\n    padding: 0.1px;\\n    font-weight: 600;\\n    text-align: center;\\n    color: #ffffff;\\n    font-size: 15px;\\n    z-index: 2;\\n    cursor: pointer;\\n    width: px;\\n    height: 32px;\\n    justify-content: center;\\n    align-items: center;\\n    background-position: center;\\n    background-size: auto 102% !important;\\n}\\n\\n.ins-preview-wrapper div.ins-go-to-product-button > .ins-go-to-product-text-button {\\n    margin-top: 6px;\\n}\\n\\n.ins-add-to-cart-icon-button-active .ins-action-buttons-wrapper {\\n    display: inherit !important;\\n}\\n\\n.ins-add-to-cart-text-button-active ~ .ins-action-buttons-wrapper > .ins-go-to-product-wrapper {\\n    margin-top: 10px;\\n}\\n\\n.ins-add-to-cart-icon-button-active .ins-product-attribute-wrapper {\\n    width: 75% !important;\\n}\\n\\n.ins-product-attributes-container {\\n    margin-bottom: 6px; \\/* OPT-143231 *\\/\\n}\\n\\n.ins-add-to-cart-icon-button-active .wrap-product-attributes-and-add-to-cart {\\n    width: 80%;\\n}\\n\\n.ins-after-click-color-button {\\n    background-color: #383F47 !important;\\n}\\n\\n.ins-display-inline {\\n    display: inline-block !important;\\n}\\n\\n.clone-product-div .ins-web-smart-recommender-inner-box {\\n    display: flex !important;\\n    justify-content: center;\\n    position: relative;\\n}\\n\\n.clone-product-div [ins-data-map=\\\"button\\\"] {\\n    cursor: pointer;\\n}\\n\\n.ins-dynamic-wrap-area {\\n    position: relative;\\n}\\n\\n.ins-preview-wrapper .clone-product-div .ins-web-smart-recommender-body,\\n.ins-preview-wrapper .clone-product-div .ins-web-smart-recommender-box-item {\\n    display: flex !important;\\n}\\n\\n.ins-preview-wrapper .clone-product-div .ins-web-smart-recommender-box-item > div {\\n    width: 100%;\\n}\\n\\n.ins-preview-wrapper .selectedCloneDiv-discounted_price,\\n.ins-preview-wrapper .selectedCloneDiv-original_price {\\n    white-space: nowrap;\\n}\\n\\n.ins-preview-wrapper .clone-product-div .ins-product-content {\\n    height: 100%;\\n}\\n\\n#{{CloneProductDivCss}}\\n\\n\\/* OPT-141383 START *\\/\\n.ins-member-price-attribute-container {\\n    height: 20px;\\n    margin-bottom: 10px;\\n    font-size: 12px;\\n    width: 100%;\\n    text-align: center !important;\\n    font-family: 'sofia-pro', Helvetica, Arial, sans-serif !important;\\n}\\n\\n.ins-custom-add-to-cart-container {\\n    display: -webkit-box !important;\\n    display: -ms-flexbox !important;\\n    display: flex !important;\\n    -webkit-box-pack: justify !important;\\n    -ms-flex-pack: justify !important;\\n    justify-content: space-between !important;\\n    -webkit-box-align: center !important;\\n    -ms-flex-align: center !important;\\n    align-items: center !important;\\n    gap: 10px !important;\\n    height: 40px !important;\\n}\\n\\n\\/* OPT-143231 START *\\/\\n.ins-product-quantity {\\n    display: flex !important;\\n    flex: 1 !important;\\n    text-align: center !important;\\n    justify-content: center !important;\\n    align-items: center !important;\\n    font-family: 'sofia-pro', Helvetica, Arial, sans-serif !important;\\n}\\n\\/* OPT-143231 END *\\/\\n\\n.ins-dropdown-quantity {\\n    -webkit-box-flex: 2 !important;\\n    -ms-flex: 2 !important;\\n    flex: 2 !important;\\n    display: -webkit-box !important;\\n    display: -ms-flexbox !important;\\n    display: flex !important; \\n    -webkit-box-align: center !important; \\n    -ms-flex-align: center !important; \\n    align-items: center !important;\\n    -webkit-box-pack: justify !important;\\n    -ms-flex-pack: justify !important;\\n    height: 100% !important;\\n    position: relative;\\n    font: 600 18px 'NeutraText-Bold' !important;\\n    cursor: pointer;\\n}\\n\\n.ins-dropdown-trigger {\\n    display: -webkit-box !important;\\n    display: -ms-flexbox !important;\\n    display: flex !important;\\n    -ms-flex-pack: distribute !important;\\n    justify-content: space-around !important;\\n    -webkit-box-align: center !important;\\n    -ms-flex-align: center !important;\\n    align-items: center !important;\\n    background: #efebe3;\\n    border: 2px solid #efebe3;\\n    border-radius: 0px !important;\\n    height: 100%;\\n    width: 100%;\\n}\\n\\n.ins-dropdown-menu {\\n    opacity: 0 !important;\\n    visibility: hidden !important;\\n    position: absolute;\\n    bottom: 100%;\\n    left: 0;\\n    width: 100%;\\n    height: 275px; \\/* QH-142664 *\\/\\n    overflow-y: scroll;\\n    background-color: white;\\n    color: #191d63; \\n    border: 2px solid #efebe3;\\n    -webkit-transition: all .2s linear;\\n    -o-transition: all .2s linear;\\n    transition: all .2s linear;\\n    cursor: pointer;\\n}\\n\\n.ins-dropdown-menu.ins-active {\\n    opacity: 1 !important;\\n    visibility: visible !important;\\n}\\n\\n.ins-dropdown-menu .ins-custom-dropdown-option {\\n    display: block;\\n    height: 54px;\\n    padding: 0 10px;\\n    border: 0.01px solid #efebe3;\\n    color: #191d63;\\n    font-size: 16px;\\n    line-height: 54px;\\n    text-align: center;\\n}\\n\\n.ins-dropdown-menu .ins-custom-dropdown-option:hover {\\n    background: #efebe3;\\n    border-color: #efebe3;\\n}\\n\\n.ins-custom-add-to-cart-button:hover {\\n    background: #e57210;\\n    color: #fff;\\n    border: 2px solid #e57210;\\n    text-transform: uppercase;\\n}\\n\\n.ins-custom-add-to-cart-button {\\n    background: #f58220;\\n    border: 2px solid #f58220;\\n    color: #fff;\\n    font-size: 14px;\\n    line-height: 20px;\\n    text-transform: uppercase;\\n    -webkit-box-flex: 4 !important;\\n    -ms-flex: 4 !important;\\n    flex: 4 !important;\\n    padding: 8px 12px;\\n    height: 100%;\\n    text-align: center !important;\\n    font-weight: 500;\\n    cursor: pointer;\\n}\\n\\n#editable-text-1454703450633 {\\n    font-family: 'sofia-pro', Helvetica, Arial, sans-serif !important;\\n    font-size: 1.5em;\\n    text-transform: capitalize;\\n}\\n\\/* OPT-141383 END *\\/\\n\\n\\/* QH-142664 START *\\/\\n.ins-custom-add-to-cart-container {\\n    width: 60% !important;\\n    margin: 0 auto !important;\\n}\\n\\/* QH-142664 END *\\/\\n\\n\\/* OPT-142812 START *\\/\\n.ins-preview-wrapper {\\n    max-width: 1280px !important;\\n    margin: 0 auto !important\\n}\\n\\/* OPT-142812 END *\\/\\n@font-face { font-family: 'Sofia Pro Regular'; src: url('https:\\/\\/font.static.useinsider.com\\/bacawines\\/Sofia_Pro_Regular.ttf'); }\\n\",\"innerCss\":\"\"}",
    "adaptiveSettingsTemplate": {
        "outerCss": "[class*=\"ins-notification-content-\"] {\n    width: auto;\n}\n\n.ins-notification-content {\n    width: #{{Size.Width}}px !important;\n}\n\n.ins-notification {\n    width: 100%;\n    margin-top: 0 !important;\n    margin-left: 0 !important;\n}\n\n.ins-web-smart-recommender-main-wrapper {\n    position: relative;\n    overflow: hidden;\n    height: #{{Size.Height}}px;\n    direction: ltr !important;\n}\n\n.ins-web-smart-recommender-header {\n    font-family: 'sofia-pro', Helvetica, Arial, sans-serif !important;\n    font-size: 16px;\n    color: #000000;\n    margin: 20px 0;\n}\n\n.ins-web-smart-recommender-header .ins-element-text {\n    font-weight: 700;\n    display: #{{Title}};\n}\n\n.ins-web-smart-recommender-header .ins-element-text a {\n    color: inherit !important;\n}\n\n.ins-product-box {\n    display: block;\n}\n\n.ins-product-name-container .ins-product-box {\n    color: inherit !important;\n}\n\n.ins-web-smart-recommender-inner-box {\n    display: block;\n    padding: #{{Product Padding}}px;\n}\n\n.ins-web-smart-recommender-body-wrapper {\n    width: 100%;\n    overflow: hidden;\n    margin: 0 auto;\n}\n\n.ins-web-smart-recommender-body {\n    width: 3000px;\n    margin-left: 0;\n    overflow: hidden;\n    display: inline-block !important;\n    padding: 0 !important;\n    transition: #{{Animation Speed}}ms transform;\n    transform: translateX(0);\n}\n\n.ins-web-smart-recommender-body.multiple-row {\n    display: flex !important;\n    flex-wrap: wrap;\n}\n\n.ins-web-smart-recommender-box-item {\n    margin-left: 10px;\n    margin-right: 10px;\n    overflow: hidden;\n    text-decoration: none;\n    color: #000000;\n    float: left;\n    display: inline-block;\n    list-style: none;\n}\n\n.ins-web-smart-recommender-box-item {\n    background: #{{Product Fill}};\n    height: #{{Product Area.Height}}px;\n    border: #{{Product Border.Width}}px #{{Product Border Style}} #{{Product Border.Color}};\n    border-radius: #{{Product Border Radius}}px;\n    margin: #{{Product Margin}}px;\n}\n\n.ins-image-box {\n    margin: auto auto 10px auto;\n    overflow: hidden;\n    display: flex !important;\n    align-items: center;\n    justify-content: center;\n    width: #{{Image Area.Width}}px;\n    height: 200px;\n    background-size: contain;\n    background-repeat: no-repeat;\n    background-position: center;\n    position: relative;\n}\n\n.ins-product-name {\n    font-size: inherit !important;\n    width: 100%;\n    overflow: hidden;\n    color: inherit !important;\n    text-decoration: inherit !important;\n    font-weight: inherit !important;\n    font-style: inherit !important;\n    text-decoration-line: inherit !important;\n    font-family: 'sofia-pro', Helvetica, Arial, sans-serif !important;\n}\n.ins-product-name-container {\n    font-size: 14px;\n    line-height: normal;\n    height: #{{Product Name Area.Height}}px;\n    width: #{{Product Name Area.Width}}px;\n    color: #000000;\n    overflow: hidden;\n    font-weight: normal;\n    font-style: inherit;\n    text-decoration-line: inherit;\n}\n\n.ins-product-price-wrapper .ins-product-price-container {\n    font-size: 16px;\n    font-weight: bold;\n    text-align: left;\n    color: #e13d3d;\n    display: #{{Price}};\n}\n\n.ins-product-price {\n    color: inherit !important;\n    text-decoration: inherit !important;\n    font-weight: inherit !important;\n    font-style: inherit !important;\n    text-decoration-line: inherit !important;\n    font-family: 'sofia-pro', Helvetica, Arial, sans-serif !important;\n    margin-right: 10px;\n}\n\n.ins-product-discount-container {\n    font-size: 14px;\n    text-align: left;\n    color: #bababa;\n    font-weight: bold;\n}\n\n.ins-product-discount-container .ins-element-content {\n    text-decoration-line: line-through;\n    -webkit-text-decoration-line: line-through;\n}\n\n.ins-product-discount {\n    font-weight: inherit !important;\n    font-style: inherit !important;\n    text-decoration-line: inherit !important;\n    -webkit-text-decoration-line: inherit !important;\n    font-family: 'sofia-pro', Helvetica, Arial, sans-serif !important;\n    margin-right: 10px;\n}\n\n.ins-temporary-preview {\n    width: 100%;\n    max-width: 300px;\n    height: 100%;\n    max-height: 300px;\n    margin-top: -35px;\n}\n\n.ins-preview-wrapper .ins-add-product-to-cart-button {\n    display: none;\n    width: auto;\n    border: 1px solid #{{Border}} !important;\n    border-radius: #{{Radius}}px !important;\n    background: #{{Fill}};\n    padding: 6px;\n    font-weight: 600;\n    text-align: center;\n    z-index: 2;\n    width: #{{Add to Cart Size.Width}}px;\n    justify-content: center;\n    align-items: center;\n}\n\n.ins-display-block {\n    display: block !important;\n}\n.ins-add-to-cart-icon .ins-add-to-cart-icon-button .ins-add-to-cart-icon-image {\n    display: block;\n    margin: 0 auto;\n    width: 100%;\n    height: auto;\n}\n\n.ins-product-content {\n    background-color: #ffffff;
