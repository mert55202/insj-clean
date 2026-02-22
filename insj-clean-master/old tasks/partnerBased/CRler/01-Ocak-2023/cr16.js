SELECT campId, name, javascriptCode FROM infoTemplates WHERE javascriptCode LIKE '%ins-searched-flights-91431%';
SELECT name, test FROM rules WHERE test LIKE '%ins-searched-flights-91431%';
SELECT campName, customJs FROM custom WHERE customJs LIKE '%ins-searched-flights-91431%';
SELECT name, contentCode FROM systemRules WHERE contentCode LIKE '%ins-searched-flights-91431%';
SELECT name, mobileCode FROM systemRules WHERE mobileCode LIKE '%ins-searched-flights-91431%';
SELECT attributeJs FROM predictiveAttributes where attributeJs LIKE '%ins-searched-flights-91431%';
SELECT freeJs FROM partner WHERE freeJs LIKE '%ins-searched-flights-91431%';
SELECT goalList FROM goalBuilder WHERE goalList LIKE '%ins-searched-flights-91431%' OR goalJs LIKE '%ins-searched-flights-91431%';