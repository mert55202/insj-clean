/* OPT-111203 START */
const category = 'tech';
const storageName = 'ins-category-OPT-111203';
let hasCategory = Insider.storage.localStorage.get(storageName) || false;

if (Insider.fns.hasParameter('/configure/select-services')) {
    hasCategory = (((window.dataLayer.filter((data) => data.event === 'onboardingCategoriesSubmitted').pop() || {})
        .onboardingCategoriesSubmitted || [])[0] || '').toLowerCase().includes(category);

    Insider.storage.localStorage.set({
        name: storageName,
        value: hasCategory,
        expires: Insider.dateHelper.addDay(90)
    });
}

hasCategory;
/* OPT-111203 END */