fetch("https://reservations.airarabia.com/service-app/controller/ancillary/availability/reservation/create", {
  "headers": {
    "accept": "application/json, text/plain, */*",
    "accept-language": "tr",
    "content-type": "application/json;charset=UTF-8",
    "sec-ch-ua": "\"Chromium\";v=\"110\", \"Not A(Brand\";v=\"24\", \"Google Chrome\";v=\"110\"",
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": "\"Linux\"",
    "sec-fetch-dest": "empty",
    "sec-fetch-mode": "cors",
    "sec-fetch-site": "same-origin"
  },
  "referrer": "https://reservations.airarabia.com/service-app/ibe/reservation.html",
  "referrerPolicy": "strict-origin-when-cross-origin",
  "body": "{\"reservationData\":{\"mode\":\"CREATE\",\"passengers\":[{\"title\":\"MR\",\"firstName\":\"dsad\",\"lastName\":\"adasd\",\"dateOfBirth\":null,\"nationality\":\"501\",\"passengerRph\":1,\"additionalInfo\":{\"foidInfo\":{\"foidNumber\":null}},\"type\":\"AD\"}],\"contactInfo\":{\"title\":\"MR\",\"firstName\":\"dsad\",\"lastName\":\"adasd\",\"dateOfBirth\":\"\",\"nationality\":\"501\",\"address\":{\"streetAddress1\":\"\",\"streetAddress2\":\"\",\"city\":\"\",\"zipCode\":\"\"},\"landNumber\":{\"countryCode\":\"\",\"areaCode\":\"\",\"number\":\"\"},\"mobileNumber\":{\"countryCode\":\"9323423423\",\"areaCode\":\"\",\"number\":\"\"},\"emailAddress\":\"asdsad@asd.com\",\"country\":\"AF\"}},\"ancillaries\":[{\"type\":\"SEAT\"},{\"type\":\"BAGGAGE\"},{\"type\":\"MEAL\"},{\"type\":\"AUTOMATIC_CHECKIN\"},{\"type\":\"INSURANCE\"},{\"type\":\"SSR_AIRPORT\"},{\"type\":\"SSR_IN_FLIGHT\"},{\"type\":\"FLEXIBILITY\"},{\"type\":\"AIRPORT_TRANSFER\"}],\"transactionId\":\"be4c8515-8dc4-4dd3-b852-6a2e8c4bfacd\"}",
  "method": "POST",
  "mode": "cors",
  "credentials": "include"
});

fetch("https://reservations.airarabia.com/service-app/controller/ancillary/set/reservation/create", {
  "headers": {
    "accept": "application/json, text/plain, */*",
    "accept-language": "tr",
    "content-type": "application/json;charset=UTF-8",
    "sec-ch-ua": "\"Chromium\";v=\"110\", \"Not A(Brand\";v=\"24\", \"Google Chrome\";v=\"110\"",
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": "\"Linux\"",
    "sec-fetch-dest": "empty",
    "sec-fetch-mode": "cors",
    "sec-fetch-site": "same-origin"
  },
  "referrer": "https://reservations.airarabia.com/service-app/ibe/reservation.html",
  "referrerPolicy": "strict-origin-when-cross-origin",
  "body": "{\"ancillaries\":[{\"type\":\"SEAT\",\"preferences\":[{\"assignee\":{\"assignType\":\"PASSENGER\",\"passengerRph\":\"1\"},\"selections\":[{\"scope\":{\"scopeType\":\"SEGMENT\",\"flightSegmentRPH\":\"11\"},\"selectedItems\":[{\"id\":\"8E\",\"quantity\":1,\"input\":null}]}]}]},{\"type\":\"SSR_AIRPORT\",\"preferences\":[{\"assignee\":{\"assignType\":\"PASSENGER\",\"passengerRph\":\"1\"},\"selections\":[{\"scope\":{\"scopeType\":\"AIRPORT\",\"airportCode\":\"SHJ\",\"flightSegmentRPH\":\"11\",\"point\":\"ARRIVAL\"},\"selectedItems\":[{\"id\":\"CARC\",\"quantity\":1,\"input\":null},{\"id\":\"CARB\",\"quantity\":1,\"input\":null},{\"id\":\"MASA\",\"quantity\":1,\"input\":null},{\"id\":\"LGSR\",\"quantity\":1,\"input\":null},{\"id\":\"CARE\",\"quantity\":1,\"input\":null},{\"id\":\"QEFT\",\"quantity\":1,\"input\":null},{\"id\":\"CARD\",\"quantity\":1,\"input\":null}]}]}]},{\"type\":\"BAGGAGE\",\"preferences\":[{\"assignee\":{\"assignType\":\"PASSENGER\",\"passengerRph\":\"1\"},\"selections\":[{\"scope\":{\"scopeType\":\"OND\",\"ondId\":\"814137216\"},\"selectedItems\":[{\"id\":\"0|20 Kg 1 Piece|\",\"quantity\":1,\"input\":null,\"name\":\" 20 Kg 1 Piece\"}]}]}]}],\"metaData\":{\"ondPreferences\":[{\"ondId\":\"814137216\",\"flightSegmentRPH\":[\"11\"]},{\"ondId\":\"0\",\"flightSegmentRPH\":[\"11\"]}],\"monetaryAmendmentDefinitions\":null},\"transactionId\":\"be4c8515-8dc4-4dd3-b852-6a2e8c4bfacd\"}",
  "method": "POST",
  "mode": "cors",
  "credentials": "include"
});

fetch("https://reservations.airarabia.com/service-app/controller/ancillary/price/reservation/create", {
  "headers": {
    "accept": "application/json, text/plain, */*",
    "accept-language": "tr",
    "content-type": "application/json;charset=UTF-8",
    "sec-ch-ua": "\"Chromium\";v=\"110\", \"Not A(Brand\";v=\"24\", \"Google Chrome\";v=\"110\"",
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": "\"Linux\"",
    "sec-fetch-dest": "empty",
    "sec-fetch-mode": "cors",
    "sec-fetch-site": "same-origin"
  },
  "referrer": "https://reservations.airarabia.com/service-app/ibe/reservation.html",
  "referrerPolicy": "strict-origin-when-cross-origin",
  "body": "{\"ancillaries\":[{\"type\":\"SEAT\",\"preferences\":[{\"assignee\":{\"assignType\":\"PASSENGER\",\"passengerRph\":\"1\"},\"selections\":[{\"scope\":{\"scopeType\":\"SEGMENT\",\"flightSegmentRPH\":\"11\"},\"selectedItems\":[{\"id\":\"8E\",\"quantity\":1,\"input\":null}]}]}]},{\"type\":\"SSR_AIRPORT\",\"preferences\":[{\"assignee\":{\"assignType\":\"PASSENGER\",\"passengerRph\":\"1\"},\"selections\":[{\"scope\":{\"scopeType\":\"AIRPORT\",\"airportCode\":\"SHJ\",\"flightSegmentRPH\":\"11\",\"point\":\"ARRIVAL\"},\"selectedItems\":[{\"id\":\"CARC\",\"quantity\":1,\"input\":null},{\"id\":\"CARB\",\"quantity\":1,\"input\":null},{\"id\":\"MASA\",\"quantity\":1,\"input\":null},{\"id\":\"LGSR\",\"quantity\":1,\"input\":null},{\"id\":\"CARE\",\"quantity\":1,\"input\":null},{\"id\":\"QEFT\",\"quantity\":1,\"input\":null},{\"id\":\"CARD\",\"quantity\":1,\"input\":null}]}]}]},{\"type\":\"BAGGAGE\",\"preferences\":[{\"assignee\":{\"assignType\":\"PASSENGER\",\"passengerRph\":\"1\"},\"selections\":[{\"scope\":{\"scopeType\":\"OND\",\"ondId\":\"814137216\"},\"selectedItems\":[{\"id\":\"0|20 Kg 1 Piece|\",\"quantity\":1,\"input\":null,\"name\":\" 20 Kg 1 Piece\"}]}]}]}],\"transactionId\":\"be4c8515-8dc4-4dd3-b852-6a2e8c4bfacd\"}",
  "method": "POST",
  "mode": "cors",
  "credentials": "include"
});