SELECT campId, name, javascriptCode FROM infoTemplates WHERE javascriptCode LIKE '%callback(this.responseURL, data, this.responseText)%';
SELECT name, test FROM rules WHERE test LIKE '%callback(this.responseURL, data, this.responseText)%';
SELECT campName, customJs FROM custom WHERE customJs LIKE '%callback(this.responseURL, data, this.responseText)%';
SELECT name, contentCode FROM systemRules WHERE contentCode LIKE '%callback(this.responseURL, data, this.responseText)%';
SELECT name, mobileCode FROM systemRules WHERE mobileCode LIKE '%callback(this.responseURL, data, this.responseText)%';
SELECT attributeJs FROM predictiveAttributes where attributeJs LIKE '%callback(this.responseURL, data, this.responseText)%';
SELECT freeJs FROM partner WHERE freeJs LIKE '%callback(this.responseURL, data, this.responseText)%';
SELECT goalList FROM goalBuilder WHERE goalList LIKE '%callback(this.responseURL, data, this.responseText)%' OR goalJs LIKE '%callback(this.responseURL, data, this.responseText)%';