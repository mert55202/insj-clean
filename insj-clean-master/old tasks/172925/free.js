/* OPT-119134 START */
(() => {
    'use strict';

    Insider.__external.CustomSegmentKeywords119134 = {
        caoAmpla: ['cao', 'caes', 'cachorro', 'cachorros', 'tapete', 'tapetes', 'cão', 'cães'],
        gatoAmpla: ['gato', 'gatos', 'kat', 'cat', 'areia'],
        /* OPT-172925 START */
        roedoresAmpla: ['roedor', 'roedores', 'hamster', 'twister', 'porquinho-da-índia', 'chinchila', 'gerbil',
            'coelho', 'coelhos', 'megazoo', 'serragem', 'feno', 'alfafa'],
        passarosAmpla: ['pássaro', 'pássaros', 'ave', 'aves', 'calopsita', 'calopsitas', 'agapornis', 'papagaio',
            'papagaios', 'arara', 'araras', 'psitacídeo', 'psitacídeos', 'sabiá', 'canário', 'canários', 'periquito',
            'periquitos', 'beija-flor', 'poleiros', 'viveiros', 'nutripássaros', 'alpiste', 'girassol', 'kakatoo',
            'avitrin', 'fabrikinha'],
        /* OPT-172925 END */
    };

    const storageName = 'ins-searched-keywords-119134';
    const isOnSearchPage = Insider.fns.hasParameter('?terms');
    let currentStorage = Insider.storage.localStorage.get(storageName) || [];

    if (isOnSearchPage) {
        const searchedKeyword = Insider.fns.getParameter('terms');

        currentStorage.push(searchedKeyword.toLowerCase());
        currentStorage = [...new Set(currentStorage)];

        Insider.storage.localStorage.set({
            name: storageName,
            value: currentStorage,
            expires: 180
        });
    /* OPT-172925 START */
    } else if (Insider.systemRules.call('isOnCategoryPage')) {
        const categoryStorageName = 'ins-last-visited-categories-172925';
        const categoriesToAdd = Insider.systemRules.call('getCategories');
        const storedData = Insider.storage.localStorage.get(categoryStorageName);
        const storedCategories = storedData ?? [];
        const updatedCategories = new Set(storedCategories);

        categoriesToAdd.forEach((category) => {
            updatedCategories.add(category);
        });

        Insider.storage.localStorage.set({
            name: categoryStorageName,
            value: Array.from(updatedCategories),
            expires: 180
        });
    }
    /* OPT-172925 START */
})();
/* OPT-119134 END */