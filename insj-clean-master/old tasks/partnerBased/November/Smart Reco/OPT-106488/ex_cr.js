/* OPT-105423 START */
Insider.__external.BundleConfiguration99511 = [
    {
        id: '90180258',
        payload: JSON.parse('{"id":"90180258","name":"Dune%204WD%20Deluxe%20Gazebo%20Solid%20Wall","price":39.99,"originalPrice":69.99,"img":"https://www.anacondastores.com/medias/90180258.jpg-SPOTWF-productHero?context=bWFzdGVyfGltYWdlc3wxMDQ3MDh8aW1hZ2UvanBlZ3xpbWFnZXMvaDgyL2g5Mi8xNDE5OTE0OTAzNTU1MC85MDE4MDI1OC5qcGdfU1BPVFdGX3Byb2R1Y3RIZXJvfGVlZTM0NDE0OGY4ZDhjZWMzOGIwNjk1YWI0NzUyMjBjMjk2MTNhZjM1OTcyNmYxZmU4NzRlZjk5MDViYWQ2NDY","url":"https://www.anacondastores.com/camping-hiking/tents/gazebos-screens-shades/dune-4wd-25m-x-2m-awning/BP90132526-khaki","cats":["Camping & Hiking", "Tents", "Camping Gazebos", "Pop Up Tents", "Shades & Awnings"],"quantity":1,"groupcode":"90180258","product_attributes":{"product_alternative_url":"https://www.anacondastores.com/camping-hiking/tents/gazebos-screens-shades/dune-4wd-deluxe-gazebo-solid-wall/90180258"}}')
    },
    {
        id: '90183300',
        payload: JSON.parse('{"id":"90183300","name":"Dune%204WD%20%20Mesh%20Floor%20Dark%20Grey","price":39.99,"originalPrice":79.99,"img":"https://www.anacondastores.com/medias/BP90183300-dark-grey.jpg-SPOTWF-productHero?context=bWFzdGVyfGltYWdlc3w2NDUxMnxpbWFnZS9qcGVnfGltYWdlcy9oNzIvaDM2LzEzMzEzOTc0NjMyNDc4L0JQOTAxODMzMDAtZGFyay1ncmV5LmpwZ19TUE9UV0ZfcHJvZHVjdEhlcm98ZDI2NDA5OWIzMzZlODE2ZDM5ODNiODdlMDYzMDdmNzU3NGRjMWZlNTM0OTBiN2FkNzU1ZDE4NGFkY2Y2NDM0Mw","url":"https://www.anacondastores.com/camping-hiking/tents/tent-accessories/dune-4wd-3-x-3-m-mesh-floor/90183300","cats":["Camping & Hiking", "Tents", "Tent Accessories"],"quantity":1,"groupcode":"BP90183300","product_attributes":{"product_alternative_url":"https://www.anacondastores.com/camping-hiking/tents/tent-accessories/dune-4wd-3-x-3-m-mesh-floor/90183300"}}')
    },
    {
        id: '90180256',
        payload: JSON.parse('{"id":"90180256","name":"Dune%204WD%20Deluxe%203x3m%20Gazebo","price":149,"originalPrice":359.99,"img":"https://www.anacondastores.com/medias/BP90180256-grey.jpg-SPOTWF-productHero?context=bWFzdGVyfGltYWdlc3wxNTEyMnxpbWFnZS9qcGVnfGltYWdlcy9oNWEvaGNjLzEzNTIxMjY2OTY2NTU4L0JQOTAxODAyNTYtZ3JleS5qcGdfU1BPVFdGX3Byb2R1Y3RIZXJvfDNkZmE4NmY4NmVlNmNjYTRhMjMzMGQxN2ZhOGI3MDc3NTcxN2M5MjkxNGViMjM1NGZjMzQyOTM5MzJjMDIyMGI","url":"https://www.anacondastores.com/camping-hiking/tents/gazebos-screens-shades/dune-4wd-deluxe-3x3m-gazebo/90180256","cats":["Camping & Hiking", "Tents", "Camping Gazebos", "Pop Up Tents, Shades & Awnings"],"quantity":1,"groupcode":"BP90180256","product_attributes":{"product_alternative_url":"https://www.anacondastores.com/camping-hiking/tents/gazebos-screens-shades/dune-4wd-deluxe-3x3m-gazebo/90180256"}}')
    }
];

true;
/* OPT-105423 END */

(Insider.dom('#Product-Pop-up-iframe').exists() ? Insider.dom('#Product-Pop-up-iframe').prop('src') :
    window.location.origin) +
    (Insider.dom('.pdp-container #addToCartForm .size-grid-wrapper a:not([class*=out-of-stock]):first')
        .attr('data-url') || (typeof window.jQuery !== 'undefined' && window.jQuery('#Product-Pop-up-iframe').contents()
        .find('.pdp-container #addToCartForm .size-grid-wrapper a:not([class*=out-of-stock]):first')
        .attr('data-url')) || ''); /* SRTR-14530 */