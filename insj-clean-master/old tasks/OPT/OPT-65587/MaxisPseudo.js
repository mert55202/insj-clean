/**ENGLISH-Iyiqi-Desktop**/
/**Hero Banner**/
/**Change Background + Banner URL**/
Insider.dom('.herobanner-background:eq(0)').attr('src', 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/herobanner-desktop.jpg');
Insider.dom('.herobanner-wrapper:eq(0) > div > a').attr('href', 'https://www.maxis.com.my/en/lifestyle/entertainment/maxis-tv/#passes');
/**Change Headline**/
Insider.dom('.col-6 > h2 > span > span:contains("Discover all-new Maxis TV for FREE")').text("FREE 30-day iQiyi access. It’s all yours!");
/**Change SubHeadline**/
Insider.dom('.col-6 > p > span:contains("Enjoy total control of entertainment in an all-in-one platform.")').text("Enjoy the best local, Korean, and Chinese dramas with iQiyi on Maxis TV");
/**Change CTA + URL**/
Insider.dom('.cta-button:contains("Get 30 days for FREE")').html('<a href="https://www.maxis.com.my/en/lifestyle/entertainment/maxis-tv/#passes"><button type="button" data-gacategory="Hero Banner" onclick="event.stopPropagation();gaMaxisEvents.pushInDataLayer(this,`Hero Banner`,`Maxis TV 2.0 Launch`, `Get 30 days for FREE`)" class="btn btn-primary " data-hover="Get it now"><span>Get it now</span></button></a>');

/**Partner Banner**/
/**Change Background + Banner URL**/
Insider.dom('.herobanner-background:eq(1)').attr('src', 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/partnerbanner-desktop.jpg');
/**Change Headline**/
Insider.dom('.text.parbase > div > h3 > span:contains("Unlimited TV shows, movies, and more.")').text("Get FREE access to iQiyi for 30 days");
/**Change SubHeadline**/
Insider.dom('.text.parbase > div > p:contains("The best entertainment from around the world. Plus, countless hours of complete series to enjoy.")').text("Enjoy the best local, Korean, and Chinese dramas with iQiyi on Maxis TV");

/* OPT-65587 START */
var config = {
    builderId: 1109,
    heroBanner: {
        headLine: 'FREE 30-day iQiyi access. It’s all yours!',
        subHeadLine: 'Watch the best in Asian TV shows & movies with iQiyi on Maxis TV',
        ctaText: 'Get it now',
        ctaUrl: 'https://www.maxis.com.my/en/lifestyle/entertainment/maxis-tv/#passes',
        desktopImage: 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/herobanner-desktop.jpg',
        mobileImage: 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/herobanner-mobile.jpg',
        tabletImage: 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/herobanner-tablet.jpg',
    },
    partnerBanner: {
        currentHeadLine: 'Unlimited TV shows, movies, and more.',
        headLine: 'Get FREE access to iQiyi for 30 days',
        currentSubHeadLine: 'The best entertainment from around the world. Plus, countless hours of complete series to enjoy.',
        subHeadLine: 'Enjoy the best local, Korean, and Chinese dramas with iQiyi on Maxis TV',
        desktopImage: 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/partnerbanner-desktop.jpg',
        mobileImage: 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/partnerbanner-mobile.jpg',
        tabletImage: 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/partnerbanner-tablet.jpg',
    }
};

if (Insider.fns.isFunction(Insider.__external.changeBannerConfig65587)) {
    Insider.__external.changeBannerConfig65587(config);
}

true;
/* OPT-65587 END */

/* OPT-65587 START */
var config = {
    builderId: 1138,
    heroBanner: {
        headLine: 'PERCUMA iQiyi 30 hari untuk anda!',
        subHeadLine: 'Layan rancangan & filem terbaik daripada Asia dengan iQiyi di Maxis TV',
        ctaText: 'DAPATKAN SEKARANG',
        ctaUrl: 'https://www.maxis.com.my/ms/lifestyle/entertainment/maxis-tv/#passes',
        desktopImage: 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/herobanner-desktop.jpg',
        mobileImage: 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/herobanner-mobile.jpg',
        tabletImage: 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/herobanner-tablet.jpg',
    },
    partnerBanner: {
        currentHeadLine: 'Nikmati rancangan TV, filem dan banyak lagi tanpa had.',
        headLine: 'Dapatkan 30 hari akses PERCUMA iQiyi',
        currentSubHeadLine: 'Nikmati hiburan terbaik dari serata dunia. Termasuklah pelbagai rancangan menarik untuk ditonton sehingga tamat.',
        subHeadLine: 'Hayati drama tempatan dan Korea yang terbaik dengan iQiyi di Maxis TV',
        desktopImage: 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/partnerbanner-desktop.jpg',
        mobileImage: 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/partnerbanner-mobile.jpg',
        tabletImage: 'https://www.maxis.com.my/content/dam/mxs/images/rebrand/lifestyle/entertainment/maxis-tv-2-0/ott/iqiyi/partnerbanner-tablet.jpg',
    }
};

if (Insider.fns.isFunction(Insider.__external.changeBannerConfig65587)) {
    Insider.__external.changeBannerConfig65587(config);
}

true;
/* OPT-65587 END */