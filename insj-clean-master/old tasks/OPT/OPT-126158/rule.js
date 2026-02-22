/*Insider.dom('.slick-slide[data-index="0"]').before(`<div data-index="0" class="slick-slide" tabindex="-1" aria-hidden="true"
                style="outline: none; width: 1213px;">
                <div>
                    <div tabindex="-1" style="width: 100%; display: inline-block;"><a alt="June - clearstock"
                            title="June - clearstock"
                            href="https://thuocsi.vn/khuyenmai/fhder-xa-hang-ton-kho-62023?utm_source=website&amp;utm_medium=banner&amp;utm_campaign=clearstock&amp;utm_term=202306">
                            <div class="styles_banner_bg_img__JnBFU">
                                <div><span
                                        style="box-sizing: border-box; display: block; overflow: hidden; width: initial; height: initial; background: none; opacity: 1; border: 0px; margin: 0px; padding: 0px; position: absolute; inset: 0px;"><img
                                            q="100"
                                            src="https://image.useinsider.com/thuocsivn/defaultImageLibrary/24.05_Buydental_7100x1100_s1tran-1686642881.png"
                                            decoding="async" data-nimg="fill"
                                            style="position: absolute; inset: 0px; box-sizing: border-box; padding: 0px; border: none; margin: auto; display: block; width: 0px; height: 0px; min-width: 100%; max-width: 100%; min-height: 100%; max-height: 100%; object-fit: contain;"></span>
                                </div>
                            </div>
                        </a></div>
                </div>
            </div>`)

            
Insider.dom('.slick-slide.slick-cloned[data-index="6"]').before(`<div data-index="6" tabindex="-1" class="slick-slide slick-cloned" aria-hidden="true"
style="width: 1213px;">
<div>
    <div tabindex="-1" style="width: 100%; display: inline-block;"><a alt="June - clearstock"
            title="June - clearstock"
            href="https://thuocsi.vn/khuyenmai/fhder-xa-hang-ton-kho-62023?utm_source=website&amp;utm_medium=banner&amp;utm_campaign=clearstock&amp;utm_term=202306">
            <div class="styles_banner_bg_img__JnBFU">
                <div><span
                        style="box-sizing: border-box; display: block; overflow: hidden; width: initial; height: initial; background: none; opacity: 1; border: 0px; margin: 0px; padding: 0px; position: absolute; inset: 0px;"><img
                            q="100"
                            src="https://cache-image.thuocsi.vn/img/img-proxy.thuocsi.vn/thuocsi-live/images/20238470ff5c948c7575c02c4ac04d36?q=100&amp;size=origin&amp;w=2500"
                            decoding="async" data-nimg="fill"
                            style="position: absolute; inset: 0px; box-sizing: border-box; padding: 0px; border: none; margin: auto; display: block; width: 0px; height: 0px; min-width: 100%; max-width: 100%; min-height: 100%; max-height: 100%; object-fit: contain;"></span>
                </div>
            </div>
        </a></div>
</div>
</div>`)

Insider.dom('.slick-dots.slick-thumb').prepend('<li class=""><button>1</button></li>')

var slideHTML = 
'<div data-index="0" class="slick-slide" tabindex="-1" aria-hidden="true" style="outline: none; width: 1213px;">' +
'<div>' +
    '<div tabindex="-1" style="width: 100%; display: inline-block;">' +
        '<a>' +
            '<div class="styles_banner_bg_img__JnBFU">'
                <div><span
                        style="box-sizing: border-box; display: block; overflow: hidden; width: initial; height: initial; background: none; opacity: 1; border: 0px; margin: 0px; padding: 0px; position: absolute; inset: 0px;"><img
                            q="100"
                            src="https://image.useinsider.com/thuocsivn/defaultImageLibrary/24.05_Buydental_7100x1100_s1tran-1686642881.png"
                            decoding="async" data-nimg="fill"
                            style="position: absolute; inset: 0px; box-sizing: border-box; padding: 0px; border: none; margin: auto; display: block; width: 0px; height: 0px; min-width: 100%; max-width: 100%; min-height: 100%; max-height: 100%; object-fit: contain;"></span>
                </div>
            </div>
        </a></div>
</div>
</div>

Insider.dom('.slick-slider:first .slick-slide:first').after()



var customSlide =  Insider.dom('.slick-slider:first .slick-slide:eq(2)').clone(); //a tagını temizle içeriğini, selectoru düzenle
customSlide.find('img').attr('src', 'https://image.useinsider.com/thuocsivn/defaultImageLibrary/24.05_Buydental_7100x1100_s1tran-1686642881.png');

Insider.dom('.slick-slider:first .slick-slide:first').after(customSlide);




var cloneCustomSlide = Insider.dom('.slick-slider:first .slick-slide[data-index="6"]').clone();
cloneCustomSlide.find('img').attr('src', 'https://image.useinsider.com/thuocsivn/defaultImageLibrary/24.05_Buydental_7100x1100_s1tran-1686642881.png');

Insider.dom('.slick-slider:first .slick-slide[data-index="6"]').before(cloneCustomSlide);


var $sliderSlides = Insider.dom('.slick-slider:first .slick-slide');

$sliderSlides.accessNodes(function (node, index) {
    Insider.dom(node).attr('data-index', index - 1);
});

var sliderWidth = customSlide.width() * $sliderSlides.length + 'px';

Insider.dom('.slick-slider:first .slick-track').css('width', sliderWidth);

Insider.dom('.slick-dots.slick-thumb').append(Insider.dom('.slick-dots.slick-thumb li:eq(2)').clone());


Insider.dom('.slick-dots.slick-thumb li button').accessNodes(function (node, index) {
    Insider.dom(node).text(index + 1);
});


/* ilk resmi değiştirme */

/* OPT-126158 START */
(function (self) {
    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 10864 : 10865;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var classes = {
        slideChanged: 'ins-slide-changed-' + variationId,
        join: 'sp-custom-' + variationId + '-1'
    };

    var selectors = {
        firstSlide: '.slick-slider:first [data-index=0]',
        clonedFirstSlide: '.slick-slider:first [data-index=6]'
    };

    var imageURL =
        'https://image.useinsider.com/thuocsivn/defaultImageLibrary/24.05_Buydental_7100x1100_s1tran-1686642881.png';

    self.checkUserInSegment = function () {
        var requestData = {
            partnerName: 'thuocsivn',
            lists: {
                userPhonesList_OPT126158: [self.getUserPhone()]
            }
        };

        if (requestData.lists.userPhonesList_OPT126158 !== '') {
            Insider.request.post({
                url: 'https://cronus.useinsider.com/api/inone/product-list/check',
                data: requestData,
                success: function (response) {
                    response.data.userPhonesList_OPT126158;

                    Insider.logger.log('Product List Checker - response - ' + response);

                    if (response.success === true) {
                        (response.data['userPhonesList_OPT126158'] || []).forEach(function () {
                            self.init();
                        });
                    }
                },

                parse: true
            });
        }
    };

    self.getUserPhone = function () {
        var phoneNumber = '';

        if (Insider.fns.isObject(window.insider_object)) {
            phoneNumber = (Insider.utils.getDataFromIO('user', 'phone_number') || '').replace('+', '');
        }

        return '84945187493';
    };

    self.init = function () {
        Insider.fns.onElementLoaded('.slick-slider', function () {
            if (variationId && Insider.fns.hasParameter('home')) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.setFirstSlide();
                }

                Insider.campaign.custom.show(variationId);
            }
        }).listen();
    };

    self.setFirstSlide = function () {
        var $firstSlide = Insider.dom(selectors.firstSlide);
        var $clonedFirstSlide = Insider.dom(selectors.clonedFirstSlide);

        $firstSlide.addClass(classes.slideChanged);
        $firstSlide.addClass(classes.join);
        $clonedFirstSlide.addClass(classes.slideChanged);

        $firstSlide.find('img').attr('src', imageURL);
        $clonedFirstSlide.find('img').attr('src', imageURL);
        $firstSlide.find('a').attr('alt', '').attr('title', '').attr('href', '#');
        $clonedFirstSlide.find('a').attr('title', '').attr('href', '#');
    };

    self.checkUserInSegment();
})({});

false;
/* OPT-126158 END */

/* OPT-126158 START */
(function (self) {
    var isDesktop = Insider.browser.isDesktop();
    var builderId = isDesktop ? 10864 : 10865;
    var variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

    var classes = {
        slideChanged: 'ins-slide-changed-' + variationId,
        join: 'sp-custom-' + variationId + '-1'
    };

    var selectors = {
        firstSlide: '.slick-slider:first [data-index=0]',
        clonedFirstSlide: '.slick-slider:first [data-index=6]',
    };

    var imageURL = 'https://image.useinsider.com/thuocsivn/defaultImageLibrary/24.05_Buydental_7100x1100_s1tran-1686642881.png';

    self.init = function () {
        self.checkUserInSegment();
    };

    self.checkUserInSegment = function () {
        var requestData = {
            partnerName: 'thuocsivn',
            lists: {
                userPhonesList_OPT126158: [self.getUserPhone()]
            }
        };

        if (requestData.lists.userPhonesList_OPT126158 !== '') {
            Insider.request.post({
                url: 'https://cronus.useinsider.com/api/inone/product-list/check',
                data: requestData,
                success: function (response) {
                    response.data.userPhonesList_OPT126158;

                    Insider.logger.log('Product List Checker - response - ' + response);

                    if (response.success === true) {
                        (response.data['userPhonesList_OPT126158'] || []).forEach(function () {
                            self.showCampaign();
                        });
                    }
                },

                parse: true
            });
        }
    };

    self.getUserPhone = function () {
        var phoneNumber = '';

        if (Insider.fns.isObject(window.insider_object)) {
            phoneNumber = (Insider.utils.getDataFromIO('user', 'phone_number') || '').replace('+', '');
        }

        return phoneNumber;
    };

    self.showCampaign = function () {
        Insider.fns.onElementLoaded(selectors.clonedFirstSlide, function () {
            if (variationId && Insider.fns.hasParameter('home')) {
                if (!Insider.campaign.isControlGroup(variationId)) {
                    self.setFirstSlide();
                }

                Insider.campaign.custom.show(variationId);
            }
        }).listen();
    };

    self.setFirstSlide = function () {
        var $firstSlide = Insider.dom(selectors.firstSlide);
        var $clonedFirstSlide = Insider.dom(selectors.clonedFirstSlide);

        $firstSlide.find('img').addClass(classes.slideChanged + ' ' + classes.join);
        $clonedFirstSlide.addClass(classes.slideChanged);

        $firstSlide.find('img').attr('src', imageURL);
        $clonedFirstSlide.find('img').attr('src', imageURL);
        $firstSlide.find('a').attr('alt', '').attr('title', '').attr('href', '#');
        $clonedFirstSlide.find('a').attr('title', '').attr('href', '#');
    };

    self.init();
})({});

false;
/* OPT-126158 END */