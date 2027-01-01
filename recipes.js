/*
 * PIŠKOTŮV PRŮVODCE VAŘENÍM – data receptů (opravená verze, 28. 12. 2026; recepty 026–031 přidány 31. 12. 2026)
 * ------------------------------------------------------------
 * Nový recept přidáš zkopírováním jednoho bloku { ... } níže,
 * vložením za poslední recept (nezapomeň na čárku) a vyplněním.
 *
 * ŠABLONA:
 * {
 *   id: "005",                      // unikátní, použije se v URL (#/recept/005)
 *   title: "Název receptu",
 *   category: "HLAVNÍ JÍDLO · BOWL",// malý popisek nad názvem
 *   facts: [                        // řádky vlevo: [popisek, hodnota]
 *     ["Porce", "2"],
 *     ["Příprava", "20 min"],
 *     ["Vaření", "30 min"],
 *     ["Obtížnost", "snadná"]
 *   ],
 *   ingredients: [                  // skupiny surovin (group může být "")
 *     { group: "Těsto", items: ["225 g mouky", "1 vejce"] }
 *   ],
 *   steps: ["První krok.", "Druhý krok."],
 *   tip: "Tip & variace (nepovinné, může být prázdný řetězec).",
 *   nutrition: "Orientačně na 1 porci: … kcal · B … g · T … g · S … g.",
 *   image: ""                       // nepovinné; prázdné = fotka se hledá sama v img/<id>.jpg
 * }
 */

window.RECIPES = [

  {
    id: "001",
    title: "Čokoládový tart s malinami",
    category: "DEZERT · NEPEČENÝ",
    facts: [
      ["Porce", "12 dílků"],
      ["Příprava", "25 min"],
      ["Tuhnutí", "cca 2 h"],
      ["Obtížnost", "snadná"],
      ["Forma", "Ø 23 cm"]
    ],
    ingredients: [
      { group: "Korpus", items: [
        "220 g čokoládových sušenek Oreo (včetně náplně)",
        "55 g rozpuštěného másla"
      ]},
      { group: "Náplň", items: [
        "400 g polotučného tvarohu",
        "400 g cream cheese Philadelphia",
        "340 g hořké čokolády (55–65 % kakaa)",
        "50 g krystalového cukru",
        "1–2 g soli"
      ]},
      { group: "Ozdobení", items: [
        "250–300 g čerstvých malin"
      ]}
    ],
    steps: [
      "Sušenky rozmixuj najemno a smíchej s rozpuštěným máslem.",
      "Směs natlač na dno a okraje formy (Ø 23 cm). Korpus dej na 15 minut do mrazáku, aby ztuhl.",
      "Tvaroh a Philadelphii rozmíchej dohladka.",
      "Čokoládu rozpusť ve vodní lázni a nech krátce zchladnout, aby nebyla horká.",
      "Čokoládu vmíchej do tvarohové směsi. Přidej cukr a sůl.",
      "Náplň nalij do korpusu, uhlaď, ozdob malinami a nech v lednici tuhnout cca 2 hodiny, ideálně déle."
    ],
    tip: "Vyzkoušená úprava: kokosové mléko nahrazeno 400 g tvarohu + 400 g Philadelphie. Cukr snížen na polovinu.",
    nutrition: "Orientačně na 1 dílek (z 12): cca 420 kcal · B 9 g · T 27 g · S 35 g. Počítáno s polotučným tvarohem.",
    image: ""
  },

  {
    id: "002",
    title: "Extra vláčný banánový chléb",
    category: "SLADKÉ PEČENÍ",
    facts: [
      ["Porce", "9 plátků"],
      ["Příprava", "20 min"],
      ["Pečení", "cca 50 min"],
      ["Obtížnost", "snadná"],
      ["Forma", "23 × 13 cm"]
    ],
    ingredients: [
      { group: "Těsto", items: [
        "225 g hladké mouky",
        "1 lžička prášku do pečiva",
        "1 lžička jedlé sody",
        "cca 300 g rozmačkaných zralých banánů (asi 3 banány)",
        "65 ml mléka",
        "65 g bílého jogurtu",
        "115 g změklého nesoleného másla",
        "105 g cukru krystal",
        "1 vejce",
        "špetka soli",
        "trocha másla nebo pečicí papír na formu"
      ]}
    ],
    steps: [
      "Troubu předehřej na 180 °C. Formu vymaž trochou másla nebo vylož pečicím papírem.",
      "Smíchej mouku, prášek do pečiva, jedlou sodu a sůl.",
      "V jiné míse nejdřív rozmačkej banány a poté přidej změklé máslo, cukr, mléko, vejce a jogurt. Vše dobře promíchej.",
      "Střídavě zapracuj suchou a banánovou směs, jen dokud se nespojí – nepřemíchej.",
      "Těsto přendej do formy a peč cca 50 minut. Špejle má vyjít bez syrového těsta, ale banana bread musí zůstat vlhký.",
      "Nech 10 minut vychladnout ve formě, pak vyklop na mřížku a po vychladnutí nakrájej."
    ],
    tip: "Po vložení těsta do formy ho můžeš posypat skořicovým cukrem pro sladkou krustu.",
    nutrition: "Orientačně na 1 plátek (z 9): cca 275 kcal · B 4 g · T 12 g · S 39 g.",
    image: ""
  },

  {
    id: "003",
    title: "Harvest Bowl",
    category: "HLAVNÍ JÍDLO · BOWL",
    facts: [
      ["Porce", "2"],
      ["Příprava", "15 min"],
      ["Vaření a pečení", "cca 30 min"],
      ["Obtížnost", "snadná"],
      ["Varianta", "klasická rýže nebo sticky rice"]
    ],
    ingredients: [
      { group: "Základ", items: [
        "250 g kuřecích prsou",
        "250 g batátů",
        "80 g rýže (suchá)",
        "1 menší jablko (cca 100 g)",
        "100 g kozího sýra",
        "20 g mandlí",
        "½ avokáda (cca 75 g)",
        "50 g salátu nebo rukoly"
      ]},
      { group: "Kořenění", items: [
        "1 lžíce olivového oleje",
        "1 lžička sladké papriky",
        "½ lžičky sušeného česneku",
        "sůl a pepř"
      ]},
      { group: "Zálivky", items: [
        "1 lžíce olivového oleje + 1 lžíce balsamikového octa (promíchat)",
        "2 lžíce wasabi mayo nebo sriracha mayo"
      ]}
    ],
    steps: [
      "Rýži uvař podle návodu.",
      "Batáty nakrájej na kostky, promíchej s polovinou oleje, paprikou, sušeným česnekem, solí a pepřem a upeč při 200 °C cca 25–30 minut, v polovině promíchej.",
      "Kuřecí maso osol, opepři a okořeň zbytkem papriky a česneku. Opeč na zbytku oleje cca 6–7 minut z každé strany (nebo upeč s batáty 20–25 minut), dokud není uvnitř propečené. Nech 5 minut odpočinout a nakrájej.",
      "Mandle nasucho opraž. Jablko nakrájej, avokádo nakrájej na plátky.",
      "Do misek rozděl salát, rýži, kuře a batáty. Přidej jablko, avokádo, kozí sýr a mandle.",
      "Zakápni balsamikovou zálivkou. Podávej s wasabi nebo sriracha majonézou."
    ],
    tip: "Zvol wasabi nebo sriracha variantu majonézy podle toho, jakou máš radši.",
    nutrition: "Orientačně na 1 porci, bez majonézy: cca 785 kcal · B 47 g · T 36 g · S 70 g. S majonézou připočti cca 90 kcal na porci.",
    image: ""
  },

  {
    id: "004",
    title: "Tortilla s avokádem, vejcem a sýrem",
    category: "RYCHLÉ JÍDLO",
    facts: [
      ["Porce", "2 (2 velké wrapy)"],
      ["Příprava", "15 min"],
      ["Vaření", "10 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Náplň", items: [
        "2 velké pšeničné tortilly",
        "1½–2 zralá avokáda",
        "3 vejce",
        "100 g strouhaného sýra (např. cheddar)",
        "1 malá mrkev",
        "šťáva z ½ citronu, sůl a pepř"
      ]},
      { group: "Dip", items: [
        "80 g bílého jogurtu",
        "30 g majonézy",
        "1 lžička srirachy (dle chuti)",
        "špetka soli"
      ]}
    ],
    steps: [
      "Vejce uvař natvrdo (9–10 minut), zchlaď, oloupej a nahrubo nasekej.",
      "Dip smíchej z jogurtu, majonézy, srirachy a soli.",
      "Vejce smíchej se sýrem a najemno nastrouhanou mrkví. Přidej dip, osol a opepři.",
      "Avokádo rozmačkej s citronovou šťávou, solí a pepřem.",
      "Tortilly potři avokádovou směsí a navrch rozděl vaječno-sýrovou směs.",
      "Pevně zaroluj, případně překroj. Podávej ihned nebo krátce opeč nasucho, cca 1–2 minuty z každé strany."
    ],
    tip: "Vylepšení: přidej cibulové chutney a/nebo houby opečené dozlatova na pánvi.",
    nutrition: "Orientačně na 1 wrap: cca 850 kcal · B 29 g · T 60 g · S 48 g. Záleží na množství avokáda a velikosti tortilly.",
    image: ""
  },

  {
    id: "005",
    title: "Tvarohový trhanec s lesním ovocem",
    category: "SLADKÉ JÍDLO · NA PÁNVI",
    facts: [
      ["Porce", "3"],
      ["Příprava", "15 min"],
      ["Pečení", "cca 30 min"],
      ["Obtížnost", "střední"],
      ["Pánev", "cca Ø 28 cm, vhodná do trouby"]
    ],
    ingredients: [
      { group: "", items: [
        "8 vajec",
        "125 g bílého jogurtu",
        "500 g polotučného tvarohu",
        "2 lžíce rumu (volitelně, dle chuti)",
        "1 balíček vanilkového cukru",
        "180 g hladké mouky",
        "200 g lesního ovoce",
        "1–2 lžíce másla",
        "3 lžíce moučkového cukru"
      ]}
    ],
    steps: [
      "Odděl žloutky od bílků. Žloutky promíchej s jogurtem, tvarohem, rumem a vanilkovým cukrem.",
      "Vmíchej mouku. Z bílků vyšlehej pevný sníh a opatrně ho zapracuj do tvarohového těsta.",
      "Na pánvi vhodné do trouby rozpusť máslo, vlij těsto a krátce (3–4 minuty) opeč zespodu. Přidej lesní ovoce.",
      "Dopeč v troubě při 180 °C cca 25–30 minut, dokud těsto neztuhne a povrch lehce nezezlátne. Roztrhej na větší kusy, případně krátce opeč a podávej posypané moučkovým cukrem."
    ],
    tip: "Úpravy: zakysaná smetana nahrazena 125 g bílého jogurtu; citronová kůra vynechána.",
    nutrition: "Orientačně na 1 porci: cca 765 kcal · B 44 g · T 28 g · S 76 g. Počítáno s polotučným tvarohem.",
    image: ""
  },

  {
    id: "006",
    title: "Proteinové langoše z cottage sýra",
    category: "PROTEINOVÉ JÍDLO",
    facts: [
      ["Porce", "2 langoše"],
      ["Příprava", "10 min"],
      ["Pečení", "20–25 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Těsto", items: [
        "225 g cottage sýra",
        "2 vejce",
        "60 g hladké mouky",
        "½ lžičky soli"
      ]},
      { group: "Na dokončení", items: [
        "100 g bílého jogurtu",
        "1 stroužek česneku",
        "1 lžička oleje",
        "40 g strouhaného sýra",
        "2 lžíce kečupu"
      ]},
      { group: "Volitelné varianty", items: [
        "česnekový olej nebo cheddar místo běžné oblohy"
      ]}
    ],
    steps: [
      "Cottage sýr, vejce, mouku a sůl rozmixuj nebo důkladně promíchej do hladšího těsta.",
      "Těsto rozděl na dvě části a rozetři na plech s pečicím papírem do tvaru langošů o průměru cca 18–20 cm.",
      "Peč při 180 °C přibližně 20–25 minut, až povrch zpevní a lehce zezlátne.",
      "Jogurt smíchej s prolisovaným česnekem a olejem. Hotové langoše směsí potři, posyp sýrem a přidej kečup. Běžná obloha se už nezapéká.",
      "Varianta: před koncem pečení potři česnekovým olejem a dopékej asi 5 minut. S cheddarem vrať do trouby ještě na cca 5 minut, dokud se sýr neroztaví."
    ],
    tip: "",
    nutrition: "Orientačně na 1 langoš bez oblohy: cca 290 kcal · B 23 g · T 10 g · S 27 g. S oblohou cca 430 kcal · B 30 g · T 17 g · S 35 g.",
    image: ""
  },

  {
    id: "007",
    title: "Indické Butter Chicken",
    category: "HLAVNÍ JÍDLO · Z TROUBY",
    facts: [
      ["Porce", "cca 4"],
      ["Příprava", "15 min"],
      ["Pečení", "cca 1 h"],
      ["Obtížnost", "snadná"],
      ["Podávání", "s rýží"]
    ],
    ingredients: [
      { group: "", items: [
        "600 g kuřecích prsou",
        "400 ml kokosového mléka nebo 400 g bílého jogurtu",
        "100 g rajčatového protlaku",
        "100 g rajčatové passaty",
        "20 g zázvoru",
        "5 stroužků česneku",
        "1 velká cibule, nadrobno nakrájená",
        "3 lžíce garam masala",
        "1 lžička kurkumy, 1 lžička kari a 1 lžička mletého kmínu",
        "1 lžička sladké papriky",
        "¼ lžičky skořice",
        "½ lžičky mletého pepře",
        "1 lžička soli",
        "2 lžíce ghí nebo másla"
      ]},
      { group: "K podávání", items: [
        "cca 300 g rýže (suché) pro 4 porce"
      ]}
    ],
    steps: [
      "Troubu předehřej na 200 °C. Kuřecí prsa ponech ve větších kusech, aby zůstala šťavnatá.",
      "Všechny ingredience dej do mísy. Česnek prolisuj, zázvor nastrouhej a vše důkladně promíchej.",
      "Směs přesuň do zapékací nádoby (cca 20 × 30 cm), přikryj a peč 40 minut při 200 °C. Pak odkryj a peč ještě cca 20 minut, dokud maso není propečené a omáčka lehce nezhoustne.",
      "Mezitím uvař rýži podle návodu.",
      "Po upečení kuřecí maso roztrhej dvěma vidličkami a promíchej s omáčkou. Podávej s rýží."
    ],
    tip: "S kokosovým mlékem je omáčka krémovější a sladší, s jogurtem kyselejší a lehčí.",
    nutrition: "Orientačně na 1 porci bez rýže: s kokosovým mlékem cca 485 kcal · B 38 g · T 31 g · S 14 g; s jogurtem cca 355 kcal · B 39 g · T 13 g · S 16 g. Rýže (75 g suché na porci) přidá cca 260 kcal.",
    image: ""
  },

  {
    id: "008",
    title: "Salát s rýžovými nudlemi a arašídovou omáčkou",
    category: "SALÁT · BOWL",
    facts: [
      ["Porce", "2"],
      ["Příprava", "20 min"],
      ["Vaření", "cca 15 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Salát", items: [
        "120 g rýžových nudlí (suchých)",
        "300 g kuřecích prsou",
        "150 g zelí",
        "100 g mrkve",
        "100 g avokáda",
        "150 g okurky",
        "100 g edamame",
        "20 g arašídů",
        "1 lžíce oleje na opečení kuřete",
        "sůl, pepř, ½ lžičky sladké papriky a ½ lžičky sušeného česneku na kuře"
      ]},
      { group: "Arašídová omáčka", items: [
        "32 g arašídového másla (cca 2 lžíce)",
        "1 lžíce sójové omáčky",
        "½ lžičky medu",
        "½ lžičky citronové šťávy",
        "2–4 lžíce teplé vody na zředění",
        "chilli nebo wasabi – dle chuti"
      ]}
    ],
    steps: [
      "Rýžové nudle připrav podle návodu na obalu. Edamame uvař nebo rozmraz podle návodu.",
      "Kuřecí prsa osol, opepři, okořeň paprikou a česnekem a opeč na oleji cca 6–7 minut z každé strany, dokud nejsou uvnitř propečená. Nech krátce odpočinout a nakrájej na proužky. Zelí, mrkev a okurku nakrájej najemno, avokádo na plátky.",
      "Arašídové máslo rozmíchej se sójovou omáčkou, medem a citronovou šťávou. Po lžících přidávej teplou vodu, až má omáčka konzistenci hustší smetany. Podle chuti přidej chilli nebo wasabi.",
      "Nudle, zeleninu, edamame a kuře rozděl do misek. Přelij omáčkou a posyp arašídy."
    ],
    tip: "Jarní cibulka a sezam jsou volitelné.",
    nutrition: "Orientačně na 1 porci: cca 795 kcal · B 50 g · T 32 g · S 75 g. Včetně oleje na opečení kuřete; jarní cibulka a sezam nejsou započítány.",
    image: ""
  },

  {
    id: "009",
    title: "Katsu curry s nudlemi (kuře / tofu)",
    category: "HLAVNÍ JÍDLO · KARI",
    facts: [
      ["Porce", "2"],
      ["Příprava", "20 min"],
      ["Vaření", "cca 30 min"],
      ["Obtížnost", "střední"]
    ],
    ingredients: [
      { group: "Omáčka", items: [
        "1 cibule",
        "2 stroužky česneku",
        "kousek zázvoru velikosti palce (cca 15 g)",
        "1 mrkev",
        "1 paprika",
        "3 lžíce másla nebo veganského másla (na smažení)",
        "4 lžíce (50 g) hladké mouky",
        "1½ lžíce kari prášku",
        "750 ml zeleninového vývaru",
        "1 lžíce sójové omáčky",
        "1 lžíce kečupu",
        "volitelně 1 lžíce agáve nebo javorového sirupu pro sladší chuť",
        "sůl – dle chuti",
        "200 g udon nudlí (nebo jiných předvařených nudlí)"
      ]},
      { group: "Kuře / tofu", items: [
        "200 g tofu nebo kuřecích prsou",
        "4 lžíce kukuřičného škrobu",
        "½ lžičky soli, ½ lžičky pepře a 1 lžička sladké papriky",
        "5 lžic rostlinného mléka",
        "½ hrnku (50 g) strouhanky – nejlépe panko",
        "cca 100 ml oleje na smažení (část zůstane na pánvi)"
      ]}
    ],
    steps: [
      "Cibuli, česnek, zázvor, mrkev a papriku nakrájej a orestuj na másle nebo veganském másle cca 5 minut.",
      "Vsyp mouku a kari a minutu promíchávej, aby se mouka opekla.",
      "Zalij vývarem, přidej sójovou omáčku, kečup, případně agáve nebo javorový sirup a podle chuti osol.",
      "Vař cca 10–15 minut, dokud omáčka nezhoustne. Pak přidej nudle a prohřej je v omáčce.",
      "Kukuřičný škrob smíchej se solí, pepřem a paprikou.",
      "Tofu rozpul (kuřecí prsa rozkroj na dva tenčí plátky o tloušťce cca 1,5 cm) a obaluj postupně ve škrobu, rostlinném mléce, znovu ve škrobu, znovu v mléce a nakonec ve strouhance.",
      "Smaž na oleji rozehřátém na cca 170 °C dozlatova a do křupava – tofu cca 3–4 minuty z každé strany, kuře cca 4–5 minut z každé strany, dokud není uvnitř propečené. Podávej na nudlích v kari omáčce."
    ],
    tip: "Podle chuti přidej vejce natvrdo, jarní cibulku nebo další zeleninu.",
    nutrition: "Orientačně na 1 porci (ze 2): s tofu cca 740 kcal · B 21 g · T 28 g · S 98 g; s kuřetem cca 770 kcal · B 32 g · T 29 g · S 98 g. Bez volitelného sirupu.",
    image: ""
  },

  {
    id: "010",
    title: "Pálivé arašídové udon nudle",
    category: "HLAVNÍ JÍDLO · NUDLE",
    facts: [
      ["Porce", "1"],
      ["Příprava", "5 min"],
      ["Vaření", "cca 10 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "", items: [
        "1 balení korejských udon nudlí (200–250 g čerstvých pšeničných nudlí)",
        "3 lžíce arašídového másla",
        "1½ lžíce sójové omáčky",
        "1 lžíce čínského černého octa (jde i jiný ocet)",
        "2 stroužky česneku",
        "kousek zázvoru (cca 1 cm)",
        "2 lžíce chilli oleje",
        "1 lžička sezamového oleje",
        "1½ lžíce cukru nebo medu",
        "¼ lžičky sečuánského chilli",
        "4 lžíce vody z vaření nudlí",
        "1 jarní cibulka",
        "1 lžíce nasekaných arašídů",
        "1 lžička sezamových semínek"
      ]}
    ],
    steps: [
      "Nudle uvař podle návodu a odlož si 4 lžíce vody z vaření.",
      "Arašídové máslo, sójovou omáčku, ocet, prolisovaný česnek, nastrouhaný zázvor, chilli a sezamový olej, cukr nebo med a sečuánské chilli promíchej v míse.",
      "Přidej vodu z nudlí a zamíchej do hladké omáčky.",
      "Uvařené nudle promíchej s omáčkou, posyp jarní cibulkou, sezamovými semínky a arašídy a ihned podávej."
    ],
    tip: "Pro pálivější verzi pokapej chilli olejem při podávání.",
    nutrition: "Orientačně s porcí cca 250 g nudlí: cca 1 020 kcal · B 24 g · T 62 g · S 95 g.",
    image: ""
  },

  {
    id: "011",
    title: "Domácí kuřecí döner",
    category: "HLAVNÍ JÍDLO · DÖNER",
    facts: [
      ["Porce", "2 kebaby"],
      ["Příprava", "20 min"],
      ["Vaření", "cca 10 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "", items: [
        "2 placky (fladenbrot / flatbread), každá cca 100 g",
        "1 velké rajče",
        "½ okurky",
        "½ červené cibule",
        "1 stroužek česneku",
        "250 g kuřecího masa",
        "4 listy červeného nebo bílého zelí",
        "250 g bílého jogurtu",
        "½ citronu",
        "2 lžíce nasekané petržele",
        "1 lžička soli, ½ lžičky chilli vloček, 2 lžičky gyrosového koření",
        "1 lžíce oleje na opečení masa"
      ]}
    ],
    steps: [
      "Rajče, okurku a cibuli nakrájej, zelí nakrájej na tenké proužky.",
      "Jogurt smíchej s prolisovaným česnekem, šťávou z půlky citronu, nasekanou petrželí a polovinou soli.",
      "Kuřecí maso nakrájej na proužky, okořeň gyrosovým kořením, chilli vločkami a zbytkem soli a opeč na oleji cca 6–8 minut, dokud není uvnitř propečené.",
      "Placky nahřej, naplň masem, zeleninou a zelím a přidej jogurtovou omáčku."
    ],
    tip: "Jako vylepšení lze přidat sýr – například fetu.",
    nutrition: "Orientačně na 1 döner: cca 560 kcal · B 43 g · T 12 g · S 65 g. Počítáno s plackou cca 100 g.",
    image: ""
  },

  {
    id: "012",
    title: "Pečený cheesecake",
    category: "DEZERT · PEČENÝ",
    facts: [
      ["Porce", "12 dílků"],
      ["Příprava", "20 min"],
      ["Pečení", "15 min při 180 °C + 50 min při 120 °C"],
      ["Chlazení", "min. 4 h, ideálně přes noc"],
      ["Obtížnost", "střední"],
      ["Forma", "Ø 23–24 cm"]
    ],
    ingredients: [
      { group: "Korpus", items: [
        "200 g máslových sušenek",
        "cca 70 g rozpuštěného másla"
      ]},
      { group: "Náplň", items: [
        "1 kg cream cheese Philadelphia",
        "3 vejce",
        "150 g cukru",
        "80 ml smetany ke šlehání"
      ]},
      { group: "Na pečení a ozdobu", items: [
        "1 sklenice vody na druhý plech pro vysokou vlhkost při pečení",
        "200 ml smetany ke šlehání na ozdobu",
        "posyp dle chuti (např. ovoce, kakao, strouhaná čokoláda)"
      ]}
    ],
    steps: [
      "Sušenky nadrť a smíchej s rozpuštěným máslem. Směs natlač do formy a utlač.",
      "Philadelphii, cukr a 80 ml smetany pomalu míchej, ať se vše spojí. Nešlehej. Vejce přidávej po jednom.",
      "Náplň nalij na sušenky a nech aspoň 5 minut odstát. Pak několikrát lehce pohni formou dokola, aby vyšly bublinky.",
      "Troubu nastav na 180 °C (když ji nemůžeš nastavit přesně, raději méně než více). Na druhý plech přidej sklenici vody pro zvýšení vlhkosti v troubě.",
      "Dort peč 15 minut, pak sniž teplotu na 120 °C a peč ještě 50 minut.",
      "Troubu během pečení neotvírej, jinak unikne pára a dort nebude vláčný, ale suchý.",
      "Troubu vypni, dort vyndej a nech vychladnout při pokojové teplotě. Potom ho dej aspoň na 4 hodiny do lednice, ideálně přes noc.",
      "200 ml smetany vyšlehej, dej na vrch dortu a posyp dle chuti."
    ],
    tip: "",
    nutrition: "Orientačně na 1 z 12 dílků bez šlehačky: cca 420 kcal · B 8 g · T 31 g · S 27 g. Se šlehačkou cca 475 kcal · B 8 g · T 37 g · S 28 g.",
    image: ""
  },

  {
    id: "013",
    title: "Makové halušky z jogurtového těsta s dušenými jablky",
    category: "SLADKÉ JÍDLO · HALUŠKY",
    facts: [
      ["Porce", "cca 4"],
      ["Příprava", "20 min"],
      ["Vaření", "cca 20 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Těsto", items: [
        "400 g bílého jogurtu (nejraději 10% smetanový; na odlehčenou verzi jde i řecký)",
        "1 vejce",
        "1 lžička soli",
        "120 g hladké mouky",
        "120 g pšeničné krupice (nebo jen mouka)"
      ]},
      { group: "Na dokončení", items: [
        "50 g mletého máku",
        "40 g cukru (dle chuti)",
        "40 g rozpuštěného másla"
      ]},
      { group: "Dušená jablka", items: [
        "3 větší jablka",
        "20 g másla",
        "20–40 g skořicového cukru"
      ]}
    ],
    steps: [
      "Jogurt, vejce a sůl smíchej. Pak přidej mouku a krupici.",
      "Těsto nech 15 minut odstát, aby krupice nasákla.",
      "Těsto protlač přes haluškovač do vroucí osolené vody.",
      "Vař, dokud halušky nevyplavou na povrch, pak ještě 1–2 minuty. Slij.",
      "Uvařené halušky smíchej s rozpuštěným máslem, mletým mákem a cukrem.",
      "Jablka nakrájej na plátky a podus na másle se skořicovým cukrem cca 10–12 minut, dokud nezměknou. Podávej k haluškám."
    ],
    tip: "Jogurtové těsto se hodí i na bryndzové halušky.",
    nutrition: "Orientačně na 1 porci (ze 4): cca 665 kcal · B 13 g · T 29 g · S 86 g. Počítáno s 10% jogurtem.",
    image: ""
  },

  {
    id: "014",
    title: "Marry Me krevetové těstoviny",
    category: "HLAVNÍ JÍDLO · TĚSTOVINY",
    facts: [
      ["Porce", "3"],
      ["Příprava", "10 min"],
      ["Vaření", "cca 25 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Krevety", items: [
        "200 g velkých krevet (loupaných, bez střívka)",
        "½ lžíce uzené papriky",
        "¾ lžíce italského koření",
        "¼ lžičky černého pepře",
        "¾ lžičky soli",
        "1½ lžíce oleje ze sklenice se sušenými rajčaty"
      ]},
      { group: "Omáčka", items: [
        "3 lžíce rajčatového protlaku",
        "cca 60 g nakrájených sušených rajčat",
        "1 lžíce italského koření",
        "⅓ lžičky sladké uzené papriky",
        "½ lžičky soli",
        "¾ lžičky sušené bazalky",
        "cca 60 g nasekaného špenátu nebo petrželové natě",
        "2 lžíce másla",
        "2 lžíce nadrobno nasekané cibule",
        "2–3 stroužky nadrobno nasekaného česneku",
        "250 ml zeleninového vývaru",
        "100 ml smetany ke šlehání",
        "cca 100 g strouhaného parmezánu",
        "čerstvá bazalka a parmezán na ozdobu"
      ]},
      { group: "Těstoviny", items: [
        "200 g penne (suchých)"
      ]}
    ],
    steps: [
      "Penne uvař v osolené vodě na skus podle návodu na obalu a sceď.",
      "Krevety promíchej s paprikou, italským kořením, solí a pepřem, aby byly rovnoměrně obalené.",
      "Krevety opékej na oleji ze sušených rajčat na středním ohni cca 2 minuty z každé strany, až jsou neprůsvitné, růžové a stočené do tvaru C. Přepečené se stáčejí do tvaru O.",
      "Krevety odlož stranou.",
      "Na stejné pánvi rozpusť máslo na mírně středním ohni. Přidej česnek, cibuli, sušená rajčata, protlak, italské koření, papriku, sůl a sušenou bazalku. Restuj cca 2 minuty.",
      "Přidej vývar, smetanu a špenát nebo petrželovou nať. Vař cca 5 minut, až omáčka zhoustne. Vmíchej parmezán, dokud se nerozpustí.",
      "Jemně vmíchej scezené těstoviny, přidej krevety a opatrně znovu promíchej. Ozdob čerstvou bazalkou a posyp parmezánem."
    ],
    tip: "Místo krevet jde použít například i kuře. Samozřejmostí je použití i jiných těstovin, dle chuti.",
    nutrition: "Orientačně na 1 porci: cca 740 kcal · B 39 g · T 38 g · S 59 g.",
    image: ""
  },

  {
    id: "015",
    title: "Pečené kuřecí strips obalené v cornflakes",
    category: "HLAVNÍ JÍDLO · KUŘE",
    facts: [
      ["Porce", "4"],
      ["Příprava", "15 min"],
      ["Pečení", "25 min při 180 °C (horký vzduch 160 °C)"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Kuře", items: [
        "650 g kuřecího masa (strips)",
        "cca 190 g řeckého jogurtu 0 %",
        "cca 200 g cornflakes",
        "2 lžičky sladké papriky, 1½ lžičky soli, 1 lžička granulovaného česneku, ½ lžičky chilli vloček (na marinádu)",
        "1 lžička sladké papriky, ½ lžičky soli, ½ lžičky granulovaného česneku, špetka chilli vloček (do cornflakes)"
      ]},
      { group: "Dip", items: [
        "50 g řeckého jogurtu 0 %",
        "10 g light majonézy",
        "10–15 g srirachy (podle toho, jak ostré to chceš)",
        "dle chuti česnek a bylinky"
      ]}
    ],
    steps: [
      "Kuřecí strips promíchej s jogurtem a kořením na marinádu. Můžeš nechat 30 minut marinovat v lednici.",
      "V jiné míse rozdrť cca 200 g cornflakes a přidej do nich koření do cornflakes.",
      "Kuře obal v rozdrcených cornflakes a přitlač, aby obal držel.",
      "Rozlož na plech vyložený pečicím papírem a peč v troubě při 180 °C (horký vzduch 160 °C) 25 minut, dokud není maso uvnitř propečené.",
      "Dip smíchej z jogurtu, majonézy, srirachy a případně česneku a bylinek.",
      "Podávej s dipem a přílohou dle libosti – zelenina, salát, pečené brambory nebo hranolky."
    ],
    tip: "Místo sriracha dipu se velmi hodí také wasabi dip (sriracha se nahradí wasabi pastou).",
    nutrition: "Orientačně na 1 porci (ze 4) bez přílohy, včetně dipu: cca 420 kcal · B 47 g · T 3 g · S 44 g.",
    image: ""
  },

  {
    id: "016",
    title: "Obalované šťavnaté žampiony z trouby",
    category: "BEZMASÉ JÍDLO · Z TROUBY",
    facts: [
      ["Porce", "3"],
      ["Příprava", "20 min"],
      ["Pečení", "cca 30 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "", items: [
        "500 g žampionů",
        "3 vejce",
        "cca 120 g strouhanky na obalení",
        "1 lžička soli",
        "½ lžičky mletého pepře",
        "1 lžička sladké mleté papriky",
        "1 lžička sušeného česneku",
        "2 lžíce oleje nebo rozpuštěného sádla",
        "40 g strouhaného parmezánu",
        "2 lžíce nasekané petrželové natě"
      ]}
    ],
    steps: [
      "Žampiony očisti a ty větší rozpul. Nožičky můžeš nechat nebo odstranit, záleží na osobní preferenci.",
      "Připrav 2 misky: v první rozšlehej vejce, osol, opepři a přidej sušený česnek a sladkou papriku, ve druhé smíchej strouhanku s parmezánem.",
      "Každý klobouk obal postupně ve vejci a ve strouhance, nejlepší je toto zopakovat, aby měl každý žampion 2 vrstvy.",
      "Troubu předehřej na 200 °C. Plech vyložený pečicím papírem lehce potři olejem nebo sádlem.",
      "Obalené klobouky rozlož v jedné vrstvě, potři nebo pokapej zbytkem oleje a posyp petrželovou natí.",
      "Peč asi 30 minut, až budou zlatavé; v polovině pečení je můžeš otočit.",
      "Podávej například s vařenými bramborami a oblíbeným dipem."
    ],
    tip: "Do strouhanky můžeš přidat různé koření pro různé ochucení.",
    nutrition: "Orientačně na 1 porci: cca 365 kcal · B 20 g · T 18 g · S 30 g. Počítáno s tím, že část obalu zůstane v miskách.",
    image: ""
  },

  {
    id: "017",
    title: "Špagety aglio, olio e peperoncino",
    category: "HLAVNÍ JÍDLO · TĚSTOVINY",
    facts: [
      ["Porce", "3"],
      ["Příprava", "5 min"],
      ["Vaření", "15 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "", items: [
        "350 g silnějších špaget (suchých)",
        "5 stroužků česneku",
        "1 chilli paprička nebo 1 lžička chilli vloček",
        "cca 30 g petrželky",
        "70 ml extra panenského olivového oleje",
        "cca 30 g strouhaného parmezánu",
        "sůl do vody na těstoviny a na dochucení"
      ]}
    ],
    steps: [
      "Česnek oloupej a můžeš ho buď utřít, prolisovat, nebo nakrájet na plátky – já osobně preferuji utřený, případně lisovaný.",
      "Pokud používáš čerstvé chilli, podélně ho rozkroj, podle chuti odstraň semínka (s nimi je ostřejší) a jemně nasekej.",
      "Petrželku omyj, osuš a jemně nasekej.",
      "Uvař špagety v osolené vroucí vodě, o cca 2 minuty kratší dobu, než uvádí obal.",
      "Na pánvi rozehřej olej, přidej česnek a chilli a na mírně středním ohni smaž asi 5 minut. Často míchej, aby se nic nepřipálilo.",
      "Když jsou těstoviny zhruba ze tří čtvrtin uvařené, přendej je do pánve s olejem. Odlej si cca hrnek vody ze špaget.",
      "Dovař je na pánvi a po troškách přidávej vodu z vaření, aby vznikla krémová emulze.",
      "Sundej z ohně, vmíchej většinu nasekané petrželky. Posyp nastrouhaným parmezánem a podávej."
    ],
    tip: "Použij kvalitní extra panenský olivový olej, jídlo má jen pár surovin. Na kvalitě špaget velmi záleží – značky jako Rummo nebo La Molisana jsou lepší kvůli poréznosti a hrubšímu povrchu, který lépe drží omáčku.",
    nutrition: "Orientačně na 1 porci: cca 660 kcal · B 18 g · T 25 g · S 86 g.",
    image: ""
  },

  {
    id: "018",
    title: "Chicken fajita",
    category: "HLAVNÍ JÍDLO · Z TROUBY",
    facts: [
      ["Porce", "4"],
      ["Příprava", "15 min"],
      ["Pečení", "20 min + 5 min se sýrem"],
      ["Obtížnost", "snadná"],
      ["Trouba", "200 °C horký vzduch"]
    ],
    ingredients: [
      { group: "Základ", items: [
        "600 g kuřecích prsou na proužky",
        "3 papriky (červená, žlutá a zelená) na proužky",
        "1 velká cibule na proužky",
        "200 g žampionů na plátky",
        "2 lžíce olivového oleje",
        "šťáva z ½ citronu",
        "3 stroužky česneku, prolisované",
        "4 velké tortilly (nebo 8 menších)"
      ]},
      { group: "Koření", items: [
        "1 lžička soli",
        "1 lžička mleté papriky",
        "1 lžička kari",
        "1 lžička česnekového prášku",
        "½ lžičky pepře",
        "1 lžička římského kmínu"
      ]},
      { group: "Na zapečení", items: [
        "100 g kukuřice",
        "150 g strouhané light mozzarelly nebo cheddaru"
      ]},
      { group: "Domácí jogurtovo-česneková omáčka", items: [
        "200 g bílého jogurtu",
        "1 lžička česnekového prášku a 1 čerstvý stroužek česneku",
        "1 lžíce citronové šťávy",
        "sůl, pepř a případně bylinky dle chuti"
      ]}
    ],
    steps: [
      "Kuřecí prsa, papriky, cibuli a žampiony dej rovnou na plech.",
      "Přidej olivový olej, citronovou šťávu, prolisovaný česnek a všechno koření. Vše důkladně promíchej rukama.",
      "Peč v předehřáté troubě při 200 °C (horký vzduch) cca 20 minut, dokud není kuře uvnitř propečené.",
      "Poté navrch rozprostři kukuřici a strouhanou light mozzarellu nebo cheddar a zapékej dalších 5 minut, dokud se sýr neroztaví.",
      "Omáčku smíchej z jogurtu, česnekového prášku, prolisovaného česneku, citronové šťávy, soli, pepře a případně bylinek.",
      "Podávej s tortilami a omáčkou – tortily můžeš navíc krátce zapéct nebo nahřát na pánvi."
    ],
    tip: "Jako další dip se velmi hodí guacamole.",
    nutrition: "Orientačně na 1 porci bez tortilly: cca 410 kcal · B 45 g · T 16 g · S 17 g. S jednou velkou tortillou cca 610 kcal · B 51 g · T 19 g · S 57 g.",
    image: ""
  },

  {
    id: "019",
    title: "Kuřecí wok se zeleninou a sójovou omáčkou",
    category: "HLAVNÍ JÍDLO · WOK",
    facts: [
      ["Porce", "2–3"],
      ["Příprava", "20 min"],
      ["Vaření", "cca 12 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Maso a zelenina", items: [
        "200 g kuřecích prsou",
        "½ lžičky soli, ½ lžičky pepře, 1 lžička sušeného česneku",
        "2 lžíce solamylu (kukuřičného škrobu) na obalení",
        "200 g žampionů",
        "1 střední mrkev",
        "1 střední červená cibule",
        "1 červená paprika",
        "100 g hráškových lusků",
        "3 stroužky česneku",
        "zelená část ze dvou jarních cibulek",
        "2 lžíce oleje na smažení"
      ]},
      { group: "Omáčka", items: [
        "3 lžíce světlé sójové omáčky",
        "2 lžíce tmavé sójové omáčky",
        "1–2 lžičky sriracha omáčky – dle chuti",
        "150 ml vody + 2 lžičky solamylu"
      ]},
      { group: "K podávání", items: [
        "rýže nebo nudle dle chuti"
      ]}
    ],
    steps: [
      "Nejdříve vše nakrájej: kuřecí prsa na menší kostky, žampiony na šestiny, mrkev a papriku na silnější nudličky, cibuli na větší kousky, česnek na plátky a zelenou část jarní cibulky na kolečka.",
      "Kuřecí maso dej do misky a promíchej se solí, pepřem a sušeným česnekem.",
      "Zasyp solamylem a v něm hezky obal.",
      "Wok pánev s olejem pořádně rozpal a přidej do ní obalené maso.",
      "Maso rozprostři po dnu a nech minutu opéct.",
      "Pak za občasného promíchávání opékej další dvě minuty, dokud není maso uvnitř propečené.",
      "Přidej žampiony a společně opékej další 3 minuty.",
      "Poté přidej mrkev, cibuli, papriku a hráškové lusky a opékej další 2 minuty.",
      "Přidej plátky česneku a opékej poslední minutu.",
      "Dochuť omáčkami (dvěma druhy sójové a srirachou).",
      "Zalij solamylem rozmíchaným ve vodě.",
      "Minutu nech projít varem, až omáčka zhoustne.",
      "Dochuť solí, pepřem a případně i sójovou omáčkou.",
      "Promíchej, vypni plotnu a nech 2 minuty odstát.",
      "Na úplný závěr vmíchej zelenou část jarní cibulky a servíruj s rýží nebo nudlemi."
    ],
    tip: "Lze přidat i jinou zeleninu – zelí, brokolici. Podávej s rýží nebo nudlemi.",
    nutrition: "Orientačně na 1 porci bez přílohy (ze 3 porcí): cca 285 kcal · B 20 g · T 11 g · S 22 g. Pro 2 větší porce cca 425 kcal na porci.",
    image: ""
  },

  {
    id: "020",
    title: "Korejské popcorn chicken",
    category: "HLAVNÍ JÍDLO · KUŘE",
    facts: [
      ["Porce", "cca 2"],
      ["Příprava", "15 min"],
      ["Smažení", "cca 15 min"],
      ["Obtížnost", "střední"]
    ],
    ingredients: [
      { group: "Kuře", items: [
        "400 g kuřecího masa",
        "1 lžička soli a ½ lžičky pepře",
        "2 stroužky česneku, prolisované (nebo 1 lžička česnekového prášku)"
      ]},
      { group: "Těstíčko", items: [
        "½ hrnku (cca 60 g) kukuřičného nebo bramborového škrobu",
        "¼ hrnku (cca 60 ml) studené vody",
        "cca 30 g suchého škrobu na doobalení",
        "olej na smažení (cca 500 ml, část zůstane v hrnci)"
      ]},
      { group: "Omáčka", items: [
        "2 lžíce gochujangu",
        "1 lžíce sójové omáčky",
        "1 lžíce gochugaru (korejské chilli vločky)",
        "1 lžíce medu nebo cukru",
        "2 lžíce mirinu (rýžové víno)",
        "volitelně 1 stroužek česneku, prolisovaný"
      ]},
      { group: "Další ingredience", items: [
        "1 jarní cibulka a 1 lžička sezamových semínek na posypání",
        "příloha – např. rýže nebo zelenina"
      ]}
    ],
    steps: [
      "Kuře nakrájej na kousky o velikosti cca 2–3 cm a promíchej ho se solí, pepřem a česnekem.",
      "Těstíčko: kukuřičný škrob a vodu rozmíchej na hustou kaši.",
      "Smažení: těstíčko nalij ke kuřeti, přebytek nech okapat, kousky obal ještě v suchém škrobu a smaž v oleji rozehřátém na 170–175 °C cca 5–6 minut dozlatova a do křupava, dokud není maso uvnitř propečené. Pro extra křupavost můžeš po krátkém odpočinku smažit ještě 1–2 minuty podruhé.",
      "Omáčka: všechny suroviny na omáčku smíchej na pánvi a 2 minuty povař, nebo dokud nemá omáčka požadovanou hustotu.",
      "Obal a servíruj: usmažené kuře obal v omáčce. Podle chuti ozdob například jarní cibulkou a sezamem."
    ],
    tip: "Příloha dle obliby – např. rýže nebo zelenina.",
    nutrition: "Orientačně na 1 porci bez přílohy: cca 590 kcal · B 48 g · T 18 g · S 53 g.",
    image: ""
  },

  {
    id: "021",
    title: "Brunch burger s avokádem, uzeným lososem a sázeným vejcem",
    category: "BRUNCH · BURGER",
    facts: [
      ["Porce", "2 burgery"],
      ["Příprava", "10 min"],
      ["Vaření", "cca 10 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "", items: [
        "2 brioche housky na burger (každá cca 70 g)",
        "2 vejce",
        "4 plátky uzeného lososa (cca 80 g)",
        "1 zralé avokádo",
        "pár listů salátu nebo rukoly",
        "2 lžíce naložené červené cibule nebo cibulového chutney",
        "2 lžíce omáčky dle chuti – sriracha mayo, BBQ omáčka nebo jogurtovo-majonézový dip",
        "sůl a pepř",
        "10 g másla na smažení"
      ]}
    ],
    steps: [
      "Avokádo nakrájej na tenké plátky.",
      "Na pánvi rozpusť polovinu másla a housky opékej řeznou stranou dolů dozlatova.",
      "Na stejné pánvi rozpusť zbytek másla na mírně středním ohni. Opatrně rozklepni vejce a smaž 2–3 minuty, až jsou bílky pevné a žloutky stále tekuté.",
      "Spodní housku potři omáčkou, přidej listy salátu, plátky avokáda, naloženou cibuli nebo chutney, uzeného lososa a navrch sázená vejce.",
      "Ochuť pepřem a solí a přiklop horní polovinou housky."
    ],
    tip: "Lze přidat např. sýr, rajče nebo další ingredience dle chuti.",
    nutrition: "Orientačně na 1 burger s jogurtovým dipem: cca 615 kcal · B 26 g · T 37 g · S 47 g. S majonézovou omáčkou o cca 65 kcal více.",
    image: ""
  },

  {
    id: "022",
    title: "Snídaňový bagel s vejcem, lososem a avokádem",
    category: "SNÍDANĚ · BAGEL",
    facts: [
      ["Porce", "1"],
      ["Příprava", "10 min"],
      ["Vaření", "cca 8 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Základ", items: [
        "1 bagel (cca 100 g)",
        "1 vejce",
        "2 lžíce mléka",
        "1 lžička másla nebo oleje na pánev"
      ]},
      { group: "Náplň", items: [
        "cca 50 g okurky",
        "cca 50 g uzeného lososa",
        "½ avokáda"
      ]},
      { group: "Pomazánka a dochucení", items: [
        "30 g cream cheese Philadelphia nebo cottage sýra",
        "1 lžička nasekaného kopru",
        "šťáva z ¼ citronu",
        "sůl a pepř"
      ]}
    ],
    steps: [
      "V misce rozmíchej vejce s mlékem, solí a pepřem.",
      "Bagel rozkroj na půl. Na pánvi na středním ohni rozehřej máslo nebo olej a obě poloviny bagelu polož řeznou stranou dolů.",
      "Bagel zalij vajíčkem tak, aby bylo všude okolo bagelu. Přikryj pokličkou a nech cca 3–4 minuty ztuhnout; vejce neotáčej.",
      "Okurku nakrájej na plátky. Z cottage sýra nebo Philadelphie udělej pomazánku se solí, pepřem, koprem a citronovou šťávou.",
      "Hotový bagel s vajíčkem překlop z pánve přímo na talíř, obě strany bagelu potři pomazánkou, boční strany vajíčka překlop dovnitř a vlož plátky okurky, avokádo a lososa.",
      "Podle chuti dochuť solí a pepřem, pokapej trochou citronové šťávy a překlop druhou půlku bagelu, čímž ho uzavřeš."
    ],
    tip: "Do vajíčka lze přidat trochu sýra.",
    nutrition: "Orientačně na 1 bagel s Philadelphií: cca 710 kcal · B 34 g · T 36 g · S 64 g. S cottage sýrem o cca 40 kcal méně.",
    image: ""
  },

  {
    id: "023",
    title: "Korejský okurkový salát (Oi Muchim)",
    category: "PŘÍLOHA · SALÁT",
    facts: [
      ["Porce", "cca 2–3"],
      ["Příprava", "15–20 min (bez vaření)"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Okurky", items: [
        "200 g okurek",
        "1 lžička soli (na vypocení vody)"
      ]},
      { group: "Zálivka", items: [
        "2 jarní cibulky, nadrobno nakrájené",
        "1 stroužek česneku, prolisovaný",
        "½ lžičky gochugaru (korejské chilli, dle pálivosti)",
        "1 lžíce rýžového octa",
        "1 lžíce sójové omáčky",
        "½ lžíce oleje z praženého sezamu",
        "1 lžička cukru, medu nebo javorového sirupu"
      ]},
      { group: "Na posypání", items: [
        "1 lžička praženého sezamu"
      ]}
    ],
    steps: [
      "Vypocení okurek: okurky nakrájej na tenčí půlměsíčky nebo špalíčky. Promni je se solí a nech 5–15 minut stát, aby pustily vodu.",
      "Osušení: okurky krátce propláchni (pokud byly hodně osolené), slij v sítu a jemně osuš utěrkou, aby salát nebyl vodnatý.",
      "Zálivka: v misce rozmíchej česnek, gochugaru, ocet, sójovou omáčku, sezamový olej, sladidlo a většinu jarní cibulky.",
      "Promíchání a podávání: zálivku vlij k okurkám, dobře promíchej a posyp sezamem a zbytkem cibulky. Podávej hned, nebo nech 10–15 minut rozležet v lednici."
    ],
    tip: "Pokud nemáš čas, vynech vypocení, i tak je salát výborný. Tip na přípravu: celý proces dělej v uzavíratelné misce, abys mohl salát jednoduše protřepat a chutě se spojily.",
    nutrition: "Orientačně celé množství: cca 150 kcal · B 3 g · T 8 g · S 15 g, tedy při 2 porcích cca 75 kcal a při 3 porcích cca 50 kcal na porci.",
    image: ""
  },

  {
    id: "024",
    title: "Vánoční kapustnica",
    category: "POLÉVKA · VÁNOČNÍ",
    facts: [
      ["Porce", "6–7"],
      ["Příprava", "15 min"],
      ["Vaření", "cca 60 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "", items: [
        "1–2 uzené klobásy podle velikosti, nejlépe 2 různé (celkem cca 300 g)",
        "400 g uzené plece",
        "cca 500 g kysaného zelí",
        "2 cibule",
        "4 stroužky česneku",
        "4 bobkové listy",
        "3 lžičky mleté papriky",
        "1 lžička mletého černého pepře",
        "1–2 lžičky soli (dle slanosti klobásy a zelí, dochuť až na konci)",
        "20–30 g sušených hřibů nebo 200 g opečených žampionů na pánvi",
        "2 litry vody nebo vývaru",
        "2 lžíce vepřového sádla"
      ]},
      { group: "K podávání", items: [
        "čerstvý chléb",
        "zakysaná smetana (volitelně)"
      ]}
    ],
    steps: [
      "Sušené houby namoč aspoň na 30 minut do teplé vody; vodu z namáčení můžeš přidat do polévky.",
      "Nakrájenou cibuli pomalu osmahni na sádle. Až zesklovatí, přidej nahrubo nasekaný česnek a bobkové listy a smaž 2–3 minuty, až zavoní. Vmíchej papriku a pepř.",
      "Přidej silněji nakrájené klobásy a nech je pustit šťávu. Restuj na mírném ohni, pomalejší postup je lepší než rychlé smažení na vysokém.",
      "Přidej kysané zelí. Můžeš ho propláchnout studenou vodou, aby bylo méně kyselé a slané, a nakrátit; autorka to nedělá.",
      "Zelí promíchej s cibulí a klobásou, přidej uzenou plec ve větších kusech a pár minut orestuj.",
      "Zalij vodou nebo vývarem a přiveď k varu.",
      "Přidej houby (množství uprav podle chuti) a vař 45–60 minut, dokud není plec měkká.",
      "Plec vyndej, nakrájej na kousky a vrať do polévky. Vyndej bobkové listy, dochuť solí a pepřem.",
      "Podávej s čerstvým chlebem, případně se zakysanou smetanou."
    ],
    tip: "Sušené houby můžeš před vařením namočit, chuť bude intenzivnější. Můžeš přidat i brambory.",
    nutrition: "Orientačně na 1 porci bez chleba a smetany: cca 330 kcal · B 20 g · T 23 g · S 9 g. Hodnota hodně závisí na tučnosti klobásy a plece.",
    image: ""
  },

  {
    id: "025",
    title: "Domácí kuřecí cikánská",
    category: "HLAVNÍ JÍDLO · KUŘE",
    facts: [
      ["Porce", "2"],
      ["Příprava", "15 min"],
      ["Marinování", "30 min (volitelně)"],
      ["Vaření", "cca 35 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Náplň", items: [
        "250 g syrových kuřecích prsou",
        "1½–2 velké cibule",
        "1 stroužek česneku",
        "2 lžíce hořčice",
        "½ lžičky mletého černého pepře",
        "1 lžička sušeného česneku",
        "2 lžičky sladké mleté papriky",
        "1 lžička soli",
        "1 lžička cukru nebo medu",
        "2 lžíce oleje na smažení",
        "volitelně 100 g bílého jogurtu na naložení masa"
      ]},
      { group: "Houska", items: [
        "2 housky nebo jiné pečivo"
      ]}
    ],
    steps: [
      "Kuřecí prsa opláchni, osuš a nakrájej na steaky. Lehce naklepej, ale nech je silnější. Z obou stran dochuť solí, pepřem, paprikou a sušeným česnekem.",
      "Volitelně lze kuřecí naložit do výše uvedeného koření, prolisovaného česneku, bílého jogurtu a poloviny hořčice – bude vláčnější a chutnější. Dej na 30 minut do lednice.",
      "Na středním ohni na pánev přidej lžíci oleje a nakrájenou cibuli, okořeň špetkou soli a pepře, přidej cukr nebo med a nech 20–25 minut pomalu zkaramelizovat, občas promíchej.",
      "Když už je cibule skoro hotová, zvedni trochu teplotu, cibuli nahrň na stranu pánve, přidej zbytek oleje a naložené maso, které opeč cca 4–5 minut z každé strany, dokud není uvnitř propečené. Cibuli občas promíchej, ať se nepřipeče.",
      "Hotové maso a cibuli odeber z pánve. Pánev nech rozpálenou a dej na ni obě poloviny housky řeznou stranou dolů, ať se lehce opečou.",
      "Obě poloviny opečené housky potři zbytkem hořčice, naskládej maso a cibuli a přiklop."
    ],
    tip: "Kuřecí maso lze vyměnit i za vepřové, dle chuti.",
    nutrition: "Orientačně na 1 porci s houskou: cca 550 kcal · B 36 g · T 19 g · S 52 g. Jen náplň bez housky cca 355 kcal · B 31 g · T 17 g · S 17 g.",
    image: ""
  },

  {
    id: "026",
    title: "Burrata mísa s broskví a jedlým zlatem",
    category: "PŘEDKRM · SDÍLENÁ MÍSA",
    facts: [
      ["Porce", "4"],
      ["Příprava", "10 min"],
      ["Grilování a pečení", "cca 15 min"],
      ["Obtížnost", "snadná"],
      ["Podávání", "jako sdílený předkrm"]
    ],
    ingredients: [
      { group: "Mísa", items: [
        "3 kuličky burraty",
        "1 kompotovaná broskev (2 poloviny), okapaná",
        "cca 250 g oranžových cherry rajčat",
        "hrst pistácií, nahrubo nasekaných (cca 30 g vyloupaných)",
        "cca 1 lžíce chilli oleje na zakápnutí",
        "cca 1 lžíce pálivého medu na zakápnutí (nebo obyčejného medu)",
        "čerstvé lístky bazalky",
        "jedlé zlaté lupínky na ozdobu",
        "mořská sůl a čerstvě mletý černý pepř",
        "1 lžíce olivového oleje na grilování"
      ]},
      { group: "K podávání", items: [
        "1 bageta",
        "cca 2 lžíce olivového oleje na pokapání"
      ]}
    ],
    steps: [
      "Troubu předehřej na 180 °C. Bagetu nakrájej na plátky, pokapej olivovým olejem a peč 8–10 minut, dokud není zlatavá a křupavá.",
      "Kompotovanou broskev okapej, osuš a nakrájej na plátky. Na pánvi rozehřej olivový olej a plátky broskve opeč dozlatova. Dej je stranou.",
      "Ve stejné pánvi opeč oranžová cherry rajčata, dokud lehce nepopraskají a nezměknou.",
      "Kuličky burraty roztrhni a krémovou stracciatellu rozprostři po velkém servírovacím talíři. Zakápni chilli olejem, osol a opepři.",
      "Na burratu rozlož grilovanou broskev a rajčata. Posyp pistáciemi, přidej bazalku a zakápni pálivým medem.",
      "Nakonec opatrně polož kousky jedlého zlata. Podávej hned s křupavou bagetou na nabírání."
    ],
    tip: "Bez jedlého zlata funguje mísa stejně dobře, zlato je jen silvestrovská ozdoba. Pálivý med můžeš nahradit obyčejným medem se špetkou chilli vloček. Zdroj inspirace: Instagram @foodswings.by.jose.",
    nutrition: "Orientačně na 1 porci ze 4 včetně bagety: cca 620 kcal · B 19 g · T 39 g · S 47 g. Počítáno s burratou 3 × cca 125 g, 250 g rajčat a 30 g pistácií.",
    image: ""
  },

  {
    id: "027",
    title: "Mongolské hovězí s udon nudlemi",
    category: "HLAVNÍ JÍDLO · WOK",
    facts: [
      ["Porce", "4"],
      ["Příprava", "20 min"],
      ["Marinování", "20 min"],
      ["Vaření", "cca 15 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Maso a marináda", items: [
        "680 g hovězího flank steaku nebo roštěnce, nakrájeného na tenké plátky přes vlákno",
        "1 lžíce sójové omáčky s nižším obsahem soli",
        "1 lžíce kukuřičného škrobu",
        "1 lžíce avokádového oleje",
        "½ lžičky jedlé sody",
        "½ lžičky mletého černého pepře"
      ]},
      { group: "Wok", items: [
        "400 g čerstvých nebo předvařených udon nudlí",
        "3 lžíce rostlinného oleje",
        "6 stroužků česneku, nadrobno nasekaných",
        "1 lžíce nadrobno nasekaného zázvoru",
        "1 malá červená cibule, nakrájená na plátky",
        "1 červená paprika, nakrájená na proužky",
        "1 zelená paprika, nakrájená na proužky",
        "5 jarních cibulek, nakrájených na větší kousky (část si nech na ozdobu)"
      ]},
      { group: "Omáčka", items: [
        "6 lžic ústřicové omáčky",
        "4 lžíce tmavé sójové omáčky",
        "2 lžíce sójové omáčky s nižším obsahem soli",
        "2 lžíce tmavého hnědého cukru",
        "2 lžíce medu",
        "240 ml hovězího vývaru s nižším obsahem soli (ideálně kostního)",
        "4 lžičky čínského černého octa",
        "4 lžičky kukuřičného škrobu",
        "4 lžičky opraženého sezamového oleje",
        "1 lžička mletého černého pepře"
      ]},
      { group: "Na ozdobu", items: [
        "1 lžíce opražených sezamových semínek",
        "chilli olej k podávání (volitelně)"
      ]}
    ],
    steps: [
      "Plátky hovězího promíchej se sójovou omáčkou, škrobem, avokádovým olejem, jedlou sodou a pepřem. Nech 20 minut marinovat.",
      "Všechny suroviny na omáčku důkladně promíchej, aby se škrob rozpustil.",
      "Udon nudle připrav podle návodu na obalu, sceď je a nech okapat.",
      "Ve woku na vysokém ohni rozehřej rostlinný olej. Maso po dávkách zprudka opeč, aby se opeklo a ne dusilo, a dej ho stranou.",
      "Do woku přidej červenou cibuli a obě papriky a restuj 2–3 minuty. Přidej česnek a zázvor a restuj ještě 30 sekund, dokud nezavoní.",
      "Vrať maso do woku, přidej nudle a znovu promíchanou omáčku. Za stálého promíchávání vař 2–3 minuty, dokud omáčka nezhoustne a nebude lesklá.",
      "Vmíchej většinu jarní cibulky. Posyp sezamovými semínky a zbylou jarní cibulkou a podle chuti zakápni chilli olejem."
    ],
    tip: "Jedlé sody nepřidávej víc, maso změkčí, ale ve větším množství může zanechat nepříjemnou chuť. Tmavá sójová omáčka dodá hlavně barvu; obyčejná ji nahradí, výsledek ale bude světlejší a slanější. Zdroj inspirace: Instagram @maeshomesweethome.",
    nutrition: "Orientačně na 1 porci ze 4: cca 800 kcal · B 54 g · T 35 g · S 59 g. Počítáno s libovým hovězím, 400 g vařených udon nudlí a veškerým olejem.",
    image: ""
  },

  {
    id: "028",
    title: "Gochujang hovězí s rýží a sázeným vejcem",
    category: "HLAVNÍ JÍDLO · RÝŽOVÁ MISKA",
    facts: [
      ["Porce", "2"],
      ["Příprava", "10 min"],
      ["Vaření", "cca 15 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Maso a zelenina", items: [
        "500 g mletého hovězího masa",
        "1 bílá cibule, nakrájená na větší kousky",
        "3 stroužky česneku, nadrobno nasekané",
        "cca 20 g čerstvého zázvoru (kus o velikosti palce), nastrouhaného",
        "2 jarní cibulky, nakrájené podélně (zelené konce si nech na ozdobu)"
      ]},
      { group: "Omáčka", items: [
        "2 lžíce gochujangu",
        "2 lžíce sójové omáčky",
        "1 lžíce rýžového vinného octa",
        "1 lžíce sezamového oleje",
        "špetka MSG (volitelně)"
      ]},
      { group: "K podávání", items: [
        "cca 300 g vařené rýže (2 porce)",
        "2 vejce",
        "1 lžička oleje na sázená vejce (nebo použij výpek z masa)",
        "1 lžíce sezamových semínek"
      ]}
    ],
    steps: [
      "Rýži uvař podle návodu na obalu, nebo ohřej už vařenou.",
      "Mleté hovězí dej na rozpálenou pánev nebo do woku a zprudka ho opeč. Důkladně ho rozdrob a nech okraje masa zkřupavět.",
      "Přidej bílou cibuli, jarní cibulku, česnek a zázvor a restuj 3–4 minuty, dokud zelenina nezměkne a nezavoní.",
      "Vmíchej gochujang, sójovou omáčku, rýžový ocet a sezamový olej tak, aby se omáčka rovnoměrně rozprostřela po mase. Podle chuti přidej špetku MSG.",
      "Na troše oleje nebo výpeku z masa usmaž 2 sázená vejce.",
      "Maso podávej na rýži, navrch polož sázená vejce a posyp sezamovými semínky a zelenými konci jarní cibulky."
    ],
    tip: "MSG není nutné, jídlo funguje i bez něj. Když je maso hodně libové a lepí se k pánvi, přidej při opékání lžičku oleje. Zdroj inspirace: Instagram @olirobcooks.",
    nutrition: "Orientačně na 1 porci ze 2: cca 990 kcal · B 60 g · T 55 g · S 58 g. Počítáno s mletým hovězím s cca 15 % tuku a 300 g vařené rýže celkem; s libovějším masem budou hodnoty nižší.",
    image: ""
  },

  {
    id: "029",
    title: "Gochujang-medové kuře s naklepaným okurkovým salátem",
    category: "HLAVNÍ JÍDLO · Z TROUBY",
    facts: [
      ["Porce", "4"],
      ["Příprava", "20 min"],
      ["Pečení", "15–20 min + cca 1 min gril"],
      ["Obtížnost", "snadná"],
      ["Trouba", "200 °C"]
    ],
    ingredients: [
      { group: "Kuře", items: [
        "4–5 vykostěných kuřecích stehen, ideálně bez kůže (cca 650 g)",
        "2 lžíce gochujangu",
        "1 lžíce medu",
        "1 lžíce majonézy Kewpie",
        "1 lžíce nastrouhaného česneku",
        "1 lžíce nastrouhaného zázvoru",
        "1 lžíce sójové omáčky",
        "1 lžička sezamového oleje",
        "1 lžička rýžového octa",
        "1 kuřecí bujón v kostce, rozdrolený",
        "2 cibule, nahrubo nakrájené",
        "volitelně 1 lžička kukuřičného škrobu + 1 lžíce vody na zahuštění omáčky"
      ]},
      { group: "Naklepaný okurkový salát", items: [
        "2 střední okurky",
        "½ lžičky soli na vypocení okurek",
        "2 stroužky česneku, velmi nadrobno nasekané",
        "1–2 červené thajské chilli papričky, nadrobno nakrájené",
        "1 lžíce chilli oleje",
        "1 lžíce octa, ideálně rýžového",
        "1 lžička cukru",
        "1 lžička světlé sójové omáčky",
        "1 lžíce opražených sezamových semínek"
      ]},
      { group: "K podávání", items: [
        "cca 600 g vařené rýže (4 porce)"
      ]}
    ],
    steps: [
      "Troubu předehřej na 200 °C. Gochujang, med, majonézu, česnek, zázvor, sójovou omáčku, sezamový olej, rýžový ocet a rozdrolený bujón promíchej na marinádu a kuřecí stehna v ní důkladně obal.",
      "Cibuli rozprostři na plech nebo do zapékací mísy a navrch polož marinovaná stehna i se zbytkem marinády.",
      "Peč 15–20 minut, dokud není kuře uvnitř propečené a okraje nezačnou karamelizovat. Nakonec ho dej cca na 1 minutu pod horní gril, aby lehce zčernalo – hlídej ho, marináda s medem se rychle pálí.",
      "Mezitím okurky naklepej válečkem nebo plochou stranou nože, aby popraskaly, a nakrájej je na větší kousky. Osol je a nech 10–15 minut vypotit, pak slij uvolněnou vodu a okurky osuš.",
      "Okurky promíchej s česnekem, chilli, chilli olejem, octem, cukrem, světlou sójovou omáčkou a sezamovými semínky. Salát dej do podávání vychladit.",
      "Kuře vyndej z plechu a nech ho krátce odpočinout. Šťávu s cibulí z plechu přelij do pánve a na sporáku ji zredukuj na hustou, lesklou omáčku. Chceš-li ji ještě hustší, vmíchej škrob rozmíchaný ve vodě a krátce provař.",
      "Kuře přelij omáčkou s cibulí a podávej s rýží a studeným okurkovým salátem."
    ],
    tip: "Majonézu Kewpie můžeš nahradit obyčejnou majonézou se špetkou cukru. Další sůl ke kuřeti nepřidávej, bujón a sójová omáčka ho osolí dost. Zdroj inspirace: Instagram @priapawar_.",
    nutrition: "Orientačně na 1 porci ze 4 bez rýže: cca 440 kcal · B 35 g · T 22 g · S 22 g. S rýží cca 635 kcal · B 39 g · T 22 g · S 64 g. Počítáno s kuřecími stehny bez kůže, cca 650 g celkem.",
    image: ""
  },

  {
    id: "030",
    title: "Burrata ciabatta s broskví a prosciuttem",
    category: "PŘEDKRM · CIABATTA",
    facts: [
      ["Porce", "4"],
      ["Příprava", "10 min"],
      ["Pečení", "4 min"],
      ["Obtížnost", "snadná"],
      ["Trouba", "200 °C"],
      ["Podávání", "jako sdílený předkrm"]
    ],
    ingredients: [
      { group: "Ciabatta", items: [
        "1 ciabatta (cca 300 g)",
        "cca 2 lžíce olivového oleje na potření"
      ]},
      { group: "Obloha", items: [
        "4 kuličky burraty",
        "1 zralá, ale pevná broskev, nakrájená na plátky",
        "cca 4 lžíce pesta",
        "4 plátky prosciutta, přepůlené",
        "cca 2 lžíce balsamikové glazury na zakápnutí"
      ]}
    ],
    steps: [
      "Troubu předehřej na 200 °C. Ciabattu rozkroj podélně napůl, vnitřní strany vydatně potři olivovým olejem a peč 4 minuty, dokud není lehce křupavá.",
      "Plátky broskve opeč na grilu nebo grilovací pánvi několik minut, dokud lehce nezezlátají a nemají grilovací stopy. Nech je vychladnout.",
      "Kuličky burraty roztrhni a krémovou stracciatellu vydatně rozprostři po obou polovinách opečené ciabatty.",
      "Navrch dej lžičky pesta, grilované plátky broskve a přepůlené plátky prosciutta.",
      "Zakápni balsamikovou glazurou, nakrájej na menší kousky a podávej hned."
    ],
    tip: "Obkládej až těsně před podáváním, aby ciabatta zůstala křupavá a burrata ji nerozmočila. Zdroj inspirace: Instagram @foodswings.by.jose.",
    nutrition: "Orientačně na 1 porci ze 4: cca 725 kcal · B 27 g · T 45 g · S 51 g. Počítáno s ciabattou cca 300 g, burratou 4 × cca 125 g a odhadnutým množstvím oleje, pesta a glazury.",
    image: ""
  },

  {
    id: "031",
    title: "Japonské soufflé lívance",
    category: "SNÍDANĚ · LÍVANCE",
    facts: [
      ["Porce", "3 lívance"],
      ["Příprava", "15 min"],
      ["Vaření", "cca 10–12 min"],
      ["Obtížnost", "střední"]
    ],
    ingredients: [
      { group: "Těsto", items: [
        "2 velká vejce, bílky a žloutky zvlášť",
        "2 lžíce mléka",
        "½ lžičky vanilkového extraktu",
        "30 g hladké mouky",
        "½ lžičky prášku do pečiva",
        "2 lžíce cukru"
      ]},
      { group: "Na pánev", items: [
        "1 lžička oleje nebo másla na vymazání pánve",
        "1–2 lžičky vody na napaření"
      ]}
    ],
    steps: [
      "Žloutky promíchej s mlékem a vanilkovým extraktem. Přesej k nim mouku s práškem do pečiva a metličkou rozmíchej dohladka.",
      "Bílky v čisté, suché míse vyšlehej do pěny. Za stálého šlehání postupně přisypávej cukr a šlehej, dokud nevznikne pevný sníh.",
      "Sníh opatrně vmíchej do žloutkového těsta ve 3 dávkách. Míchej jen tak dlouho, aby se spojil – těsto nepřemíchej, jinak lívance nebudou nadýchané.",
      "Nepřilnavou pánev lehce vymaž olejem nebo máslem a rozehřej ji na velmi mírném ohni.",
      "Těsto lžící navrstvi na pánev do 3 vysokých, silných kopečků. Do volných míst pánve přidej 1–2 lžičky vody a pánev přiklop pokličkou.",
      "Lívance vař pod pokličkou 5–7 minut. Pak je opatrně obrať, znovu přiklop a vař další 4–5 minut, dokud nejsou uvnitř propečené.",
      "Podávej hned, dokud jsou vysoké a nadýchané."
    ],
    tip: "Klíčová je úplně čistá a suchá mísa na bílky a šetrné vmíchání sněhu. Zdroj inspirace: Instagram @chef.nipo, recept byl v komentáři od Jen Millán Muñoz.",
    nutrition: "Orientačně na 1 lívanec ze 3 bez oblohy: cca 135 kcal · B 5 g · T 5 g · S 17 g.",
    image: ""
  },
  
  {
    id: "026",
    title: "Burrata mísa s broskví",
    category: "PŘEDKRM · SDÍLENÁ MÍSA",
    facts: [
      ["Porce", "4"],
      ["Příprava", "15 min"],
      ["Grilování a pečení", "cca 15 min"],
      ["Obtížnost", "snadná"],
      ["Podávání", "jako sdílený předkrm"]
    ],
    ingredients: [
      { group: "Mísa", items: [
        "3 burraty",
        "1 kompotovaná/čerstvá broskev",
        "cca 250 g oranžových cherry rajčat",
        "hrst pistácií, nahrubo nasekaných (cca 30 g vyloupaných)",
        "cca 1 lžíce chilli oleje na zakápnutí",
        "cca 1 lžíce medu na zakápnutí",
        "čerstvé lístky bazalky",
        "mořská sůl a čerstvě mletý černý pepř",
        "1 lžíce olivového oleje na grilování"
      ]},
      { group: "K podávání", items: [
        "1 bageta",
        "cca 2 lžíce olivového oleje na pokapání"
      ]}
    ],
    steps: [
      "Troubu předehřej na 180 °C. Bagetu nakrájej na plátky, pokapej olivovým olejem a peč 8–10 minut, dokud není zlatavá a křupavá.",
      "Broskev osuš a nakrájej na plátky. Na pánvi rozehřej olivový olej a plátky broskve opeč dozlatova (nejlépe funguje dušení pod pokličkou, případně lze přidat i trochu vody po opečení, aby se nevysušily). Dej je stranou.",
      "Ve stejné pánvi opeč oranžová cherry rajčata, dokud lehce nepopraskají a nezměknou.",
      "Burraty rozprostři po velkém servírovacím talíři. Zakápni chilli olejem, osol a opepři.",
      "Na burratu rozlož grilovanou broskev a rajčata. Posyp pistáciemi, přidej bazalku a zakápni pálivým medem.",
      "Podávej hned s křupavou bagetou na nabírání."
    ],
    tip: "Pro chuť lze na bagetu před zapečením přidat i česnek.",
    nutrition: "Orientačně na 1 porci ze 4 včetně bagety: cca 620 kcal · B 19 g · T 39 g · S 47 g.",
    image: ""
  },

  {
    id: "027",
    title: "Mongolské hovězí s udon nudlemi",
    category: "HLAVNÍ JÍDLO · WOK",
    facts: [
      ["Porce", "4"],
      ["Příprava", "20 min"],
      ["Marinování", "20 min"],
      ["Vaření", "cca 15 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Maso a marináda", items: [
        "680 g hovězího flank steaku nebo roštěnce, nakrájeného na tenké plátky přes vlákno",
        "1 lžíce sójové omáčky s nižším obsahem soli",
        "1 lžíce kukuřičného škrobu",
        "1 lžíce avokádového oleje",
        "½ lžičky jedlé sody",
        "½ lžičky mletého černého pepře"
      ]},
      { group: "Wok", items: [
        "400 g čerstvých nebo předvařených udon nudlí",
        "3 lžíce rostlinného oleje",
        "6 stroužků česneku, nadrobno nasekaných",
        "1 lžíce nadrobno nasekaného zázvoru",
        "1 malá červená cibule, nakrájená na plátky",
        "1 červená paprika, nakrájená na proužky",
        "1 zelená paprika, nakrájená na proužky",
        "5 jarních cibulek, nakrájených na větší kousky (část si nech na ozdobu)"
      ]},
      { group: "Omáčka", items: [
        "6 lžic ústřicové omáčky",
        "4 lžíce tmavé sójové omáčky",
        "2 lžíce sójové omáčky s nižším obsahem soli",
        "2 lžíce tmavého hnědého cukru",
        "2 lžíce medu",
        "240 ml hovězího vývaru s nižším obsahem soli (ideálně kostního)",
        "4 lžičky čínského černého octa",
        "4 lžičky kukuřičného škrobu",
        "4 lžičky opraženého sezamového oleje",
        "1 lžička mletého černého pepře"
      ]},
      { group: "Na ozdobu", items: [
        "1 lžíce opražených sezamových semínek",
        "chilli olej k podávání (volitelně)"
      ]}
    ],
    steps: [
      "Plátky hovězího promíchej se sójovou omáčkou, škrobem, avokádovým olejem, jedlou sodou a pepřem. Nech 20 minut marinovat.",
      "Všechny suroviny na omáčku důkladně promíchej, aby se škrob rozpustil.",
      "Udon nudle připrav podle návodu na obalu, sceď je a nech okapat.",
      "Ve woku na vysokém ohni rozehřej rostlinný olej. Maso po dávkách zprudka opeč, aby se opeklo a ne dusilo, a dej ho stranou.",
      "Do woku přidej červenou cibuli a obě papriky a restuj 2–3 minuty. Přidej česnek a zázvor a restuj ještě 30 sekund, dokud nezavoní.",
      "Vrať maso do woku, přidej nudle a znovu promíchanou omáčku. Za stálého promíchávání vař 2–3 minuty, dokud omáčka nezhoustne a nebude lesklá.",
      "Vmíchej většinu jarní cibulky. Posyp sezamovými semínky a zbylou jarní cibulkou a podle chuti zakápni chilli olejem."
    ],
    tip: "Jedlé sody nepřidávej víc, maso změkčí, ale ve větším množství může zanechat nepříjemnou chuť. Tmavá sójová omáčka dodá hlavně barvu; obyčejná ji nahradí, výsledek ale bude světlejší a slanější. Zdroj inspirace: Instagram @maeshomesweethome.",
    nutrition: "Orientačně na 1 porci ze 4: cca 800 kcal · B 54 g · T 35 g · S 59 g. Počítáno s libovým hovězím, 400 g vařených udon nudlí a veškerým olejem.",
    image: ""
  },

  {
    id: "028",
    title: "Gochujang hovězí s rýží a sázeným vejcem",
    category: "HLAVNÍ JÍDLO · RÝŽOVÁ MISKA",
    facts: [
      ["Porce", "2"],
      ["Příprava", "10 min"],
      ["Vaření", "cca 15 min"],
      ["Obtížnost", "snadná"]
    ],
    ingredients: [
      { group: "Maso a zelenina", items: [
        "500 g mletého hovězího masa",
        "1 bílá cibule, nakrájená na větší kousky",
        "3 stroužky česneku, nadrobno nasekané",
        "cca 20 g čerstvého zázvoru (kus o velikosti palce), nastrouhaného",
        "2 jarní cibulky, nakrájené podélně (zelené konce si nech na ozdobu)"
      ]},
      { group: "Omáčka", items: [
        "2 lžíce gochujangu",
        "2 lžíce sójové omáčky",
        "1 lžíce rýžového vinného octa",
        "1 lžíce sezamového oleje",
        "špetka MSG (volitelně)"
      ]},
      { group: "K podávání", items: [
        "cca 300 g vařené rýže (2 porce)",
        "2 vejce",
        "1 lžička oleje na sázená vejce (nebo použij výpek z masa)",
        "1 lžíce sezamových semínek"
      ]}
    ],
    steps: [
      "Rýži uvař podle návodu na obalu, nebo ohřej už vařenou.",
      "Mleté hovězí dej na rozpálenou pánev nebo do woku a zprudka ho opeč. Důkladně ho rozdrob a nech okraje masa zkřupavět.",
      "Přidej bílou cibuli, jarní cibulku, česnek a zázvor a restuj 3–4 minuty, dokud zelenina nezměkne a nezavoní.",
      "Vmíchej gochujang, sójovou omáčku, rýžový ocet a sezamový olej tak, aby se omáčka rovnoměrně rozprostřela po mase. Podle chuti přidej špetku MSG.",
      "Na troše oleje nebo výpeku z masa usmaž 2 sázená vejce.",
      "Maso podávej na rýži, navrch polož sázená vejce a posyp sezamovými semínky a zelenými konci jarní cibulky."
    ],
    tip: "MSG není nutné, jídlo funguje i bez něj. Když je maso hodně libové a lepí se k pánvi, přidej při opékání lžičku oleje. Zdroj inspirace: Instagram @olirobcooks.",
    nutrition: "Orientačně na 1 porci ze 2: cca 990 kcal · B 60 g · T 55 g · S 58 g. Počítáno s mletým hovězím s cca 15 % tuku a 300 g vařené rýže celkem; s libovějším masem budou hodnoty nižší.",
    image: ""
  },

  {
    id: "029",
    title: "Gochujang-medové kuře s naklepaným okurkovým salátem",
    category: "HLAVNÍ JÍDLO · Z TROUBY",
    facts: [
      ["Porce", "4"],
      ["Příprava", "20 min"],
      ["Pečení", "15–20 min + cca 1 min gril"],
      ["Obtížnost", "snadná"],
      ["Trouba", "200 °C"]
    ],
    ingredients: [
      { group: "Kuře", items: [
        "4–5 vykostěných kuřecích stehen, ideálně bez kůže (cca 650 g)",
        "2 lžíce gochujangu",
        "1 lžíce medu",
        "1 lžíce majonézy Kewpie",
        "1 lžíce nastrouhaného česneku",
        "1 lžíce nastrouhaného zázvoru",
        "1 lžíce sójové omáčky",
        "1 lžička sezamového oleje",
        "1 lžička rýžového octa",
        "1 kuřecí bujón v kostce, rozdrolený",
        "2 cibule, nahrubo nakrájené",
        "volitelně 1 lžička kukuřičného škrobu + 1 lžíce vody na zahuštění omáčky"
      ]},
      { group: "Naklepaný okurkový salát", items: [
        "2 střední okurky",
        "½ lžičky soli na vypocení okurek",
        "2 stroužky česneku, velmi nadrobno nasekané",
        "1–2 červené thajské chilli papričky, nadrobno nakrájené",
        "1 lžíce chilli oleje",
        "1 lžíce octa, ideálně rýžového",
        "1 lžička cukru",
        "1 lžička světlé sójové omáčky",
        "1 lžíce opražených sezamových semínek"
      ]},
      { group: "K podávání", items: [
        "cca 600 g vařené rýže (4 porce)"
      ]}
    ],
    steps: [
      "Troubu předehřej na 200 °C. Gochujang, med, majonézu, česnek, zázvor, sójovou omáčku, sezamový olej, rýžový ocet a rozdrolený bujón promíchej na marinádu a kuřecí stehna v ní důkladně obal.",
      "Cibuli rozprostři na plech nebo do zapékací mísy a navrch polož marinovaná stehna i se zbytkem marinády.",
      "Peč 15–20 minut, dokud není kuře uvnitř propečené a okraje nezačnou karamelizovat. Nakonec ho dej cca na 1 minutu pod horní gril, aby lehce zčernalo – hlídej ho, marináda s medem se rychle pálí.",
      "Mezitím okurky naklepej válečkem nebo plochou stranou nože, aby popraskaly, a nakrájej je na větší kousky. Osol je a nech 10–15 minut vypotit, pak slij uvolněnou vodu a okurky osuš.",
      "Okurky promíchej s česnekem, chilli, chilli olejem, octem, cukrem, světlou sójovou omáčkou a sezamovými semínky. Salát dej do podávání vychladit.",
      "Kuře vyndej z plechu a nech ho krátce odpočinout. Šťávu s cibulí z plechu přelij do pánve a na sporáku ji zredukuj na hustou, lesklou omáčku. Chceš-li ji ještě hustší, vmíchej škrob rozmíchaný ve vodě a krátce provař.",
      "Kuře přelij omáčkou s cibulí a podávej s rýží a studeným okurkovým salátem."
    ],
    tip: "Majonézu Kewpie můžeš nahradit obyčejnou majonézou se špetkou cukru. Další sůl ke kuřeti nepřidávej, bujón a sójová omáčka ho osolí dost. Zdroj inspirace: Instagram @priapawar_.",
    nutrition: "Orientačně na 1 porci ze 4 bez rýže: cca 440 kcal · B 35 g · T 22 g · S 22 g. S rýží cca 635 kcal · B 39 g · T 22 g · S 64 g. Počítáno s kuřecími stehny bez kůže, cca 650 g celkem.",
    image: ""
  },

  {
    id: "030",
    title: "Burrata ciabatta s broskví a prosciuttem",
    category: "PŘEDKRM · CIABATTA",
    facts: [
      ["Porce", "4"],
      ["Příprava", "10 min"],
      ["Pečení", "4 min"],
      ["Obtížnost", "snadná"],
      ["Trouba", "200 °C"],
      ["Podávání", "jako sdílený předkrm"]
    ],
    ingredients: [
      { group: "Ciabatta", items: [
        "1 ciabatta (cca 300 g)",
        "cca 2 lžíce olivového oleje na potření"
      ]},
      { group: "Obloha", items: [
        "4 kuličky burraty",
        "1 zralá, ale pevná broskev, nakrájená na plátky",
        "cca 4 lžíce pesta",
        "4 plátky prosciutta, přepůlené",
        "cca 2 lžíce balsamikové glazury na zakápnutí"
      ]}
    ],
    steps: [
      "Troubu předehřej na 200 °C. Ciabattu rozkroj podélně napůl, vnitřní strany vydatně potři olivovým olejem a peč 4 minuty, dokud není lehce křupavá.",
      "Plátky broskve opeč na grilu nebo grilovací pánvi několik minut, dokud lehce nezezlátají a nemají grilovací stopy. Nech je vychladnout.",
      "Kuličky burraty roztrhni a krémovou stracciatellu vydatně rozprostři po obou polovinách opečené ciabatty.",
      "Navrch dej lžičky pesta, grilované plátky broskve a přepůlené plátky prosciutta.",
      "Zakápni balsamikovou glazurou, nakrájej na menší kousky a podávej hned."
    ],
    tip: "Obkládej až těsně před podáváním, aby ciabatta zůstala křupavá a burrata ji nerozmočila. Zdroj inspirace: Instagram @foodswings.by.jose.",
    nutrition: "Orientačně na 1 porci ze 4: cca 725 kcal · B 27 g · T 45 g · S 51 g. Počítáno s ciabattou cca 300 g, burratou 4 × cca 125 g a odhadnutým množstvím oleje, pesta a glazury.",
    image: ""
  },

  {
    id: "031",
    title: "Japonské soufflé lívance",
    category: "SNÍDANĚ · LÍVANCE",
    facts: [
      ["Porce", "3 lívance"],
      ["Příprava", "15 min"],
      ["Vaření", "cca 10–12 min"],
      ["Obtížnost", "střední"]
    ],
    ingredients: [
      { group: "Těsto", items: [
        "2 velká vejce, bílky a žloutky zvlášť",
        "2 lžíce mléka",
        "½ lžičky vanilkového extraktu",
        "30 g hladké mouky",
        "½ lžičky prášku do pečiva",
        "2 lžíce cukru"
      ]},
      { group: "Na pánev", items: [
        "1 lžička oleje nebo másla na vymazání pánve",
        "1–2 lžičky vody na napaření"
      ]}
    ],
    steps: [
      "Žloutky promíchej s mlékem a vanilkovým extraktem. Přesej k nim mouku s práškem do pečiva a metličkou rozmíchej dohladka.",
      "Bílky v čisté, suché míse vyšlehej do pěny. Za stálého šlehání postupně přisypávej cukr a šlehej, dokud nevznikne pevný sníh.",
      "Sníh opatrně vmíchej do žloutkového těsta ve 3 dávkách. Míchej jen tak dlouho, aby se spojil – těsto nepřemíchej, jinak lívance nebudou nadýchané.",
      "Nepřilnavou pánev lehce vymaž olejem nebo máslem a rozehřej ji na velmi mírném ohni.",
      "Těsto lžící navrstvi na pánev do 3 vysokých, silných kopečků. Do volných míst pánve přidej 1–2 lžičky vody a pánev přiklop pokličkou.",
      "Lívance vař pod pokličkou 5–7 minut. Pak je opatrně obrať, znovu přiklop a vař další 4–5 minut, dokud nejsou uvnitř propečené.",
      "Podávej hned, dokud jsou vysoké a nadýchané."
    ],
    tip: "Klíčová je úplně čistá a suchá mísa na bílky a šetrné vmíchání sněhu. Zdroj inspirace: Instagram @chef.nipo, recept byl v komentáři od Jen Millán Muñoz.",
    nutrition: "Orientačně na 1 lívanec ze 3 bez oblohy: cca 135 kcal · B 5 g · T 5 g · S 17 g.",
    image: ""
  }


];
