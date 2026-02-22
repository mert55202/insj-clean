SELECT campId, name, javascriptCode FROM infoTemplates WHERE javascriptCode LIKE '%sp-custom-540165536%';
SELECT name, test FROM rules WHERE test LIKE '%sp-custom-540165536%';
SELECT campName, customJs FROM custom WHERE customJs LIKE '%sp-custom-540165536%';
SELECT name, contentCode FROM systemRules WHERE contentCode LIKE '%sp-custom-540165536%';
SELECT name, mobileCode FROM systemRules WHERE mobileCode LIKE '%sp-custom-540165536%';
SELECT attributeJs FROM predictiveAttributes where attributeJs LIKE '%sp-custom-540165536%';
SELECT freeJs FROM partner WHERE freeJs LIKE '%sp-custom-540165536%';
SELECT goalList FROM goalBuilder WHERE goalList LIKE '%sp-custom-540165536%' OR goalJs LIKE '%sp-custom-540165536%';