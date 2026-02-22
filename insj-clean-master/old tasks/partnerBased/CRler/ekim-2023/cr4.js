/* OPT-138351 START */
const isDesktop = Insider.browser.isDesktop();
const builderId = isDesktop ? 1259 : 1260;
const variationId = Insider.campaign.userSegment.getActiveVariationByBuilderId(builderId);

const productConfig = {
    'Triflex HX2 Cat&Dog Siyah': 'https://shop.miele.com.tr/triflex-hx2-catdog-siyah',
    'Complete C3 Cat&Dog Flex Mango Kırmızı': 'https://shop.miele.com.tr/complete-c3-catdog-flex-mango-kirmizi',
    'Complete C3 Cat&Dog PowerLine Bordeaux - SGEF5': 'https://shop.miele.com.tr/complete-c3-catdog-bordeaux-elektrikli-supurge',
    'Boost CX1 Cat&Dog Powerline Elektrikli Süpürge': 'https://shop.miele.com.tr/boost-cx1-catdog-powerline-elektrikli-supurge',
    'Blizzard CX1 Cat&Dog Mango Kırmızı - SKCF5': 'https://shop.miele.com.tr/blizzard-cx1-catdog-mango-kirmizi',
    'Triflex HX2 Performance Gri': 'https://shop.miele.com.tr/triflex-hx2-performance-gri',
    'Triflex HX2 Pro Gri': 'https://shop.miele.com.tr/triflex-hx2-pro-gri',
    'Triflex HX2 Beyaz': 'https://shop.miele.com.tr/triflex-hx2-beyaz',
    'Complete C3 Allergy Lotos white - SGFF5': 'https://shop.miele.com.tr/complete-c3-allergy-lotos-white',
    'Classic C1 Parquet XL Graphit Gri - SBAF5': 'https://shop.miele.com.tr/classic-c1-parquet-xl-graphit-gri',
    'Complete C3 Parquet XL Obsidian Siyah -  SGSF5': 'https://shop.miele.com.tr/complete-c3-parquet-xl-obsw',
    'Complete C3 Parquet PowerLine Marine Mavi - SGSF5': 'https://shop.miele.com.tr/complete-c3-parquet-marine-mavi',
    'Blizzard CX1 Parquet Flex Obsidian Siyah - SKCF5': 'https://shop.miele.com.tr/blizzard-cx1-parquet-flex-obsidian-siyah',
    'Blizzard CX1 Parquet Tech Mavi - SKCF5': 'https://shop.miele.com.tr/blizzard-cx1-parquet-tech-mavi',
    'Classic C1 Junior PowerLine Tech Mavi': 'https://shop.miele.com.tr/classic-c1-junior-tech-blue',
    'Classic C1 Flex Lotos Beyaz': 'https://shop.miele.com.tr/classic-c1-flex-lotos-beyaz-sbaf5',
    'Complete C3 Active Petrol Yeşil': 'https://shop.miele.com.tr/complete-c3-active-petrol-yesil',
    'Complete C3 Powerline Mango Kırmızı - SGDF5': 'https://shop.miele.com.tr/complete-c3-powerline-mango-kirmizi',
    'Complete C3 Flex Curry Sarı': 'https://shop.miele.com.tr/complete-c3-flex-curry-sari-sgdf5',
    'Complete C3 Silence Flex Graphit Gri': 'https://shop.miele.com.tr/complete-c3-select-powerline-sgdf3-elektrikli-supurge',
    'Complete C3 Comfort XL Marine Mavi': 'https://shop.miele.com.tr/complete-c3-comfort-xl-marine-mavi',
    'Boost CX1 Active Obsidyen Siyah': 'https://shop.miele.com.tr/boost-cx1-active-obsidyen-siyah',
    'Boost CX1 Powerline Elektrikli Süpürge Gri': 'https://shop.miele.com.tr/boost-cx1-powerline-elektrikli-supurge-gri',
    'Boost CX1 Powerline Elektrikli Süpürge Beyaz': 'https://shop.miele.com.tr/boost-cx1-powerline-elektrikli-supurge-beyaz',
    'Blizzard CX1 PowerLine Graphit Gri': 'https://shop.miele.com.tr/blizzard-cx1-powerline-graphit-gri',
    'Blizzard CX1 Comfort XL Lotos Beyaz': 'https://shop.miele.com.tr/blizzard-cx1-comfort-xl-lotos-beyaz',
    'Triflex HX1 Active Siyah': 'https://shop.miele.com.tr/triflex-hx1-active-siyah',
    'Triflex HX1 Beyaz': 'https://shop.miele.com.tr/triflex-hx1-beyaz',
    'Triflex HX1 Gri': 'https://shop.miele.com.tr/triflex-hx1-gri',
    'Triflex HX1 Siyah': 'https://shop.miele.com.tr/triflex-hx1-siyah'
};

Insider.eventManager.once(`click.product:option:${ variationId }`,
    `.ins-preview-wrapper-${ variationId } .ins-survey-selection-row`, (event) => {
        const selectedOption = Insider.dom(event.target).text();

        if (selectedOption === 'Toz torbalı' || selectedOption === 'Toz torbasız'
            || selectedOption === 'Dikey süpürge') {
            setTimeout(() => {
                Insider.dom(isDesktop ? '#link-button-5929461623692' : '#link-button-0824716406940').click();
            }, 500);
        } else {
            Object.entries(productConfig).some((productData) => {
                const [productName, productUrl] = productData;

                if (productName === selectedOption) {
                    window.location.href = productUrl;

                    return true;
                }
            });
        }
    });

true;
/* OPT-138351 END */