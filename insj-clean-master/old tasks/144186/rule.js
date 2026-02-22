
let productData = {
    "product": {
        "id": "12901869",
        "name": "Leather%20Cleaner%20-%20Ultimate%20Leather%20Care%20Kit",
        "notConvertedPrice": 29.95,
        "price": 29.95,
        "originalPrice": 66.55,
        "img": "https://www.designersofas4u.co.uk/images/pictures/sale-furniture/leather-sofa-cleaner.jpg",
        "url": "https://www.designersofas4u.co.uk/leather-care-kit-2",
        "cats": [
            "Shop",
            "Sofas & Chairs",
            "Chesterfield Sofas UK",
            "Chesterfield Sofas"
        ],
        "quantity": 1,
        "exchange": "from GBP to GBP",
        "product_attributes": {
            "product_main_id": "12901869"
        }
    }
}

Insider.systemRules.call('spAddToCart').addToBasket(productData.product.id,
    Insider.fns.noop(), productData);