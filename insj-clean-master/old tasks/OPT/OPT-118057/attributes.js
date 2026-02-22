// event badge
Insider.dom('.event-category div').text().trim(); /* OPT-118057 */

// start date
Insider.dom('.event-date').text().trim().split(',')[0]; /* OPT-118057 */

// event venue
Insider.dom('.event-venue:first').text().trim(); /* OPT-118057 */

//stars
Number(Insider.dom('.average-rating:first p').text().trim()); /* OPT-118057 */