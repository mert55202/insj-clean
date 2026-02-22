/*(Insider.storage.get('ins-location-segment-55014') || {}).kaohsiungCount || '';/* OPT-55014 */

var data = (Insider.storage.get('ins-location-segment-55014') || {});

function findKey (value, compare = (a, b) => a === b) {
  return Object.keys(data).find(k => compare(data[k], value));
}

var val = data.b;
findKey(val);

findKey(Math.max(...Object.values(data))) === "kaohsiungCount";
