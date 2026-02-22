/* count */
Number(Insider.dom('.rating-group span.ng-star-inserted').text().trim().replace(/\D/g, '')); /* OPT-139413 */

/* average */
Number(Insider.dom('.reviewRating .count').text().trim()); /* OPT-139413 */