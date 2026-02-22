/* OPT-150269 START */
Insider.__external.GetQuerySelectorAllShadows150269 = (selector, elements = document.body) => {
    if (Insider.fns.isFunction(elements.querySelectorAll)) {
        return Array.from(elements.querySelectorAll(selector)).concat(Array.from(elements.querySelectorAll('*'))
            .map((element) => element.shadowRoot).filter(Boolean).map((child) => Insider.__external
                .GetQuerySelectorAllShadows150269(selector, child))).reduce((accumulator, current) => accumulator
            .concat(current), []);
    }
};
/* OPT-150269 END */