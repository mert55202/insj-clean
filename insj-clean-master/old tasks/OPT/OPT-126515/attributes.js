// 6.6: https://api.watsons.com.my/medias/6.6-Overlay.png?context=bWFzdGVyfHJvb3R8MTYwNDh8aW1hZ2UvcG5nfGFESmhMMmc1WlM4eE1qQXdORE00TURBME9UUXpPQzgyTGpZdFQzWmxjbXhoZVM1d2JtY3w0YWJhY2MzOGUxZWYzZjA2MTFiZDY2NTJjOTRjOGJlYmNiMzlmMmFhOWM1YTcwYjI1MTAxMTA4YTM1MzRhZjRj
// only at w: https://api.watsons.com.my/medias/exclusive-badge.png?context=bWFzdGVyfHJvb3R8ODYwNHxpbWFnZS9wbmd8YUdJMUwyaGtNUzh4TURZMU56YzBOemcyTVRVek5DOWxlR05zZFhOcGRtVmZZbUZrWjJVdWNHNW58YzQ5YTgwOTI0NmVhOTVjYjdmNzlkNjU1NzBmYWVmOGNjNzYwNDI2ZDY0M2JkNDk0ZGZjMmVkOTFhNmIwMGRhNA
// sustainable: https://api.watsons.com.my/medias/ustainable-choices-badge.png?context=bWFzdGVyfHJvb3R8NDAwMjF8aW1hZ2UvcG5nfGFHUTBMMmd3Wmk4eE1EWTFOemMwT1RNd016TXlOaTl6ZFhOMFlXbHVZV0pzWlY5amFHOXBZMlZ6WDJKaFpHZGxMbkJ1Wnd8NWI5MjlmZWFlYTgwNzRjNmFiNGQyYjZjOTdlMmQwMzkzZjYxMmI4MmRlYTgxZDg5ODliNTlhMDY3NmVhNWFmZQ

// var badges = {
//     '6.6-Overlay': true,
//     'exclusive-badge': true,
//     'sustainable-choices-badge': true
// }

/* OPT-126515 START */
var existingBadges = [];
var badges = {
    'https://api.watsons.com.my/medias/6.6-Overlay.png?context=bWFzdGVyfHJvb3R8MTYwNDh8aW1hZ2UvcG5nfGFESmhMMmc1WlM4eE1qQXdORE00TURBME9UUXpPQzgyTGpZdFQzWmxjbXhoZVM1d2JtY3w0YWJhY2MzOGUxZWYzZjA2MTFiZDY2NTJjOTRjOGJlYmNiMzlmMmFhOWM1YTcwYjI1MTAxMTA4YTM1MzRhZjRj': '6.6',
    'https://api.watsons.com.my/medias/exclusive-badge.png?context=bWFzdGVyfHJvb3R8ODYwNHxpbWFnZS9wbmd8YUdJMUwyaGtNUzh4TURZMU56YzBOemcyTVRVek5DOWxlR05zZFhOcGRtVmZZbUZrWjJVdWNHNW58YzQ5YTgwOTI0NmVhOTVjYjdmNzlkNjU1NzBmYWVmOGNjNzYwNDI2ZDY0M2JkNDk0ZGZjMmVkOTFhNmIwMGRhNA': 'onlyAtWatsons',
    'https://api.watsons.com.my/medias/sustainable-choices-badge.png?context=bWFzdGVyfHJvb3R8NDAwMjF8aW1hZ2UvcG5nfGFHUTBMMmd3Wmk4eE1EWTFOemMwT1RNd016TXlOaTl6ZFhOMFlXbHVZV0pzWlY5amFHOXBZMlZ6WDJKaFpHZGxMbkJ1Wnd8NWI5MjlmZWFlYTgwNzRjNmFiNGQyYjZjOTdlMmQwMzkzZjYxMmI4MmRlYTgxZDg5ODliNTlhMDY3NmVhNWFmZQ': 'sustainable'
};

Insider.dom('.ProductImages .brandIcon img').accessNodes(function (element) {
    existingBadges.push(badges[Insider.dom(element).attr('src')]);
});

Insider.fns.stringify(existingBadges);
/* OPT-126515 END */