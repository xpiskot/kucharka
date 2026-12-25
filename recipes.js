/*
 * PIŠKOTŮV PRŮVODCE VAŘENÍM – data receptů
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
 *     ["Příprava", "20 min"],
 *     ["Porce", "2"]
 *   ],
 *   ingredients: [                  // skupiny surovin (group může být "")
 *     { group: "Těsto", items: ["225 g mouky", "1 vejce"] }
 *   ],
 *   steps: ["První krok.", "Druhý krok."],
 *   tip: "Tip & variace (nepovinné, může být prázdný řetězec).",
 *   nutrition: "Výživové hodnoty (nepovinné).",
 *   image: ""                       // nepovinné; prázdné = fotka se hledá sama v img/<id>.jpg
 *                                   // (i .jpeg, .png, .webp), např. img/005.jpg
 * }
 */
window.RECIPES = [
  {
    id: "001",
    title: "Čokoládový tart s malinami",
    category: "DEZERT · NEPEČENÝ",
    facts: [
      ["Příprava", "25 min"],
      ["Tuhnutí", "cca 2 h"],
      ["Forma", "23 cm"]
    ],
    ingredients: [
      {
        group: "Korpus",
        items: [
          "220 g čokoládových sušenek Oreo (včetně náplně)",
          "55 g rozpuštěného másla"
        ]
      },
      {
        group: "Náplň",
        items: [
          "400 g tvarohu",
          "400 g Philadelphia / cream cheese",
          "340 g hořké čokolády (55–65 % kakaa)",
          "50 g krystalového cukru",
          "1–2 g soli"
        ]
      },
      {
        group: "Ozdobení",
        items: ["250–300 g čerstvých malin"]
      }
    ],
    steps: [
      "Sušenky rozmixuj najemno a smíchej s rozpuštěným máslem.",
      "Směs natlač na dno a okraje formy (23 cm). Korpus dej do mrazáku.",
      "Tvaroh a Philadelphii rozmíchej dohladka.",
      "Čokoládu rozpusť ve vodní lázni a nech krátce zchladnout.",
      "Čokoládu vmíchej do tvarohové směsi. Přidej cukr a sůl.",
      "Náplň nalij do korpusu, ozdob malinami a nech v lednici tuhnout cca 2 hodiny."
    ],
    tip: "Vyzkoušená úprava: kokosové mléko nahrazeno 400 g tvarohu + 400 g Philadelphie. Cukr snížen na polovinu.",
    nutrition: "Výživové hodnoty zatím nejsou dopočítány; závisí na značce surovin.",
    image: ""
  },
  {
    id: "002",
    title: "Extra vláčný banánový chléb",
    category: "SLADKÉ PEČENÍ",
    facts: [
      ["Příprava", "20 min"],
      ["Pečení", "cca 50 min"],
      ["Forma", "23 × 13 cm"]
    ],
    ingredients: [
      {
        group: "Těsto",
        items: [
          "225 g hladké mouky",
          "5 ml prášku do pečiva",
          "5 ml jedlé sody",
          "310 ml rozmačkaných zralých banánů",
          "65 ml mléka",
          "65 ml bílého jogurtu",
          "115 g změklého nesoleného másla",
          "105 g cukru krystal",
          "1 vejce"
        ]
      }
    ],
    steps: [
      "Troubu předehřej na 180 °C. Formu vymaž trochou másla",
      "Smíchej mouku, cukr, prášek do pečiva a jedlou sodu.",
      "V jiné míse nejdřív rozmačkej banány a poté přidej mléko, vejce a jogurt.",
      "Střídavě zapracuj suchou a banánovou směs.",
      "Těsto přendej do formy a peč cca 50 minut. Špejle má vyjít bez syrového těsta, ale bananabread musí být vlhký.",
      "Nech vychladnout na mřížce, vyklop a nakrájej."
    ],
    tip: "Po vložení těsta do formy jej můžete posypat skořicovým cukrem pro sladkou krustu.",
    nutrition: "Orientačně na 1 porci (z 9): 275 kcal · B 4,2 g · T 11,7 g · S 39,4 g.",
    image: ""
  },
  {
    id: "003",
    title: "Harvest Bowl",
    category: "HLAVNÍ JÍDLO · BOWL",
    facts: [
      ["Porce", "2"],
      ["Varianta", "klasická rýže nebo sticky rice"]
    ],
    ingredients: [
      {
        group: "Základ",
        items: [
          "250 g kuřecích prsou",
          "250 g batátů",
          "80 g rýže (suchá)",
          "1 menší jablko (cca 100 g)",
          "100 g kozího sýra",
          "20 g mandlí",
          "½ avokáda (cca 75 g)",
          "50 g salátu nebo rukoly"
        ]
      },
      {
        group: "Zálivky",
        items: [
          "Olivový olej a balsamikový ocet – dle chuti",
          "Wasabi mayo nebo sriracha mayo – dle chuti"
        ]
      }
    ],
    steps: [
      "Rýži uvař podle návodu.",
      "Batáty nakrájej, okořeň a upeč při 200 °C cca 25–30 minut.",
      "Kuřecí maso okořeň, opeč nebo upeč; nech odpočinout a nakrájej.",
      "Mandle nasucho opraž. Jablko nakrájej, avokádo nakrájej na plátky.",
      "Do misek rozděl salát, rýži, kuře a batáty. Přidej jablko, avokádo, kozí sýr a mandle.",
      "Zakápni balsamikovou zálivkou. Podávej s wasabi nebo sriracha majonézou."
    ],
    tip: "Olej, balsamiko i extra majonézu přidej dle chuti. Zvol wasabi nebo sriracha variantu.",
    nutrition: "Orientačně na 1 porci, bez extra majonézy: 775 kcal · B 45 g · T 32 g · S 71 g.",
    image: ""
  },
  {
    id: "004",
    title: "Tortilla s avokádem, vejcem a sýrem",
    category: "RYCHLÉ JÍDLO",
    facts: [
      ["Porce", "2 (2 velké wrapy)"]
    ],
    ingredients: [
      {
        group: "Náplň",
        items: [
          "2 velké pšeničné tortilly",
          "1½–2 zralá avokáda",
          "3 vejce",
          "100 g strouhaného sýra (např. cheddar)",
          "1 malá mrkev",
          "Citronová šťáva, sůl a pepř – dle chuti"
        ]
      },
      {
        group: "Dip",
        items: ["Jogurtovo-majonézový dip se srirachou, případně jiný dle chuti"]
      }
    ],
    steps: [
      "Vejce uvař natvrdo, oloupej a nahrubo nasekej.",
      "Vejce smíchej se sýrem a najemno nastrouhanou mrkví. Přidej dip, osol a opepři.",
      "Avokádo rozmačkej s citronovou šťávou, solí a pepřem.",
      "Tortilly potři avokádovou směsí a navrch rozděl vaječno-sýrovou směs.",
      "Pevně zaroluj, případně překroj. Podávej ihned nebo krátce opeč nasucho."
    ],
    tip: "Vylepšení: přidej cibulové chutney a/nebo houby opečené dozlatova na pánvi.",
    nutrition: "Orientačně na 1 wrap: 750 kcal · B 27 g · T 48 g · S 43 g. Záleží na množství avokáda a dipu.",
    image: ""
  },
  {
    id: "005",
    title: "Tvarohový trhanec s lesním ovocem",
    category: "SLADKÉ JÍDLO · NA PÁNVI",
    facts: [
      ["Porce", "3"]
    ],
    ingredients: [
      {
        group: "",
        items: [
          "8 vajec",
          "125 g bílého jogurtu",
          "500 g tvarohu",
          "Rum – dle chuti",
          "1 balíček vanilkového cukru",
          "180 g hladké mouky",
          "200 g lesního ovoce",
          "1–2 lžíce másla",
          "3 lžíce moučkového cukru"
        ]
      }
    ],
    steps: [
      "Odděl žloutky od bílků. Žloutky promíchej s jogurtem, tvarohem, rumem a vanilkovým cukrem.",
      "Vmíchej mouku. Z bílků vyšlehej pevný sníh a opatrně ho zapracuj do tvarohového těsta.",
      "Na pánvi vhodné do trouby rozpusť máslo, vlij těsto a krátce opeč zespodu. Přidej lesní ovoce.",
      "Dopeč v troubě při 180 °C, dokud těsto neztuhne. Roztrhej na větší kusy, případně krátce opeč a podávej posypané moučkovým cukrem."
    ],
    tip: "Úpravy: zakysaná smetana nahrazena 125 g bílého jogurtu; citronová kůra vynechána.",
    nutrition: "Orientačně na 1 porci: 740 kcal · B 46 g · T 28 g · S 77 g.",
    image: ""
  },
  {
    id: "006",
    title: "Proteinové langoše z cottage sýra",
    category: "PROTEINOVÉ JÍDLO",
    facts: [
      ["Porce", "2 langoše"],
      ["Pečení", "20–25 min"]
    ],
    ingredients: [
      {
        group: "Těsto",
        items: [
          "225 g cottage sýra",
          "2 vejce",
          "60 g hladké mouky"
        ]
      },
      {
        group: "Na dokončení",
        items: [
          "Bílý jogurt",
          "Česnek",
          "Trocha oleje",
          "Strouhaný sýr",
          "Kečup – dle chuti"
        ]
      },
      {
        group: "Volitelné varianty",
        items: ["Česnekový olej nebo cheddar"]
      }
    ],
    steps: [
      "Cottage sýr, vejce a mouku rozmixuj nebo důkladně promíchej do hladšího těsta.",
      "Těsto rozděl na dvě části a rozetři na plech s pečicím papírem do tvaru langošů.",
      "Peč při 180 °C přibližně 20–25 minut, až povrch zpevní a lehce zezlátne.",
      "Hotové langoše potři jogurtem smíchaným s česnekem a trochou oleje. Posyp sýrem a přidej kečup. Běžná obloha se už nezapéká.",
      "Varianta: před koncem pečení potři česnekovým olejem a dopékej asi 5 minut. S cheddarem vrať do trouby ještě na cca 5 minut."
    ],
    tip: "",
    nutrition: "Orientačně na 1 langoš, bez oblohy: 293 kcal · B 22 g · T 10 g · S 27,5 g. Závisí na tučnosti cottage sýra.",
    image: ""
  },
  {
    id: "007",
    title: "Indické Butter Chicken",
    category: "HLAVNÍ JÍDLO · Z TROUBY",
    facts: [
      ["Porce", "cca 4"],
      ["Pečení", "cca 1 h"],
      ["Podávání", "s rýží"]
    ],
    ingredients: [
      {
        group: "",
        items: [
          "600 g kuřecích prsou",
          "400 ml kokosového mléka nebo 400 g jogurtu",
          "100 g rajčatového protlaku",
          "100 g rajčatové passaty",
          "20 g zázvoru",
          "5 stroužků česneku",
          "1 velká cibule",
          "3 lžíce garam masala",
          "1 lžička kurkumy, kari a mletého kmínu",
          "1 lžička sladké papriky",
          "¼ lžičky skořice",
          "½ lžičky mletého pepře",
          "1 lžička soli",
          "2 lžíce ghí nebo másla"
        ]
      }
    ],
    steps: [
      "Troubu předehřej na 200 °C. Kuřecí prsa ponech ve větších kusech, aby zůstala šťavnatá.",
      "Všechny ingredience dej do mísy. Česnek prolisuj, zázvor nastrouhej a vše důkladně promíchej.",
      "Směs přesuň do zapékací nádoby a peč přibližně 1 hodinu při 200 °C.",
      "Po upečení kuřecí maso roztrhej dvěma vidličkami a promíchej s omáčkou. Podávej s rýží."
    ],
    tip: "",
    nutrition: "Orientačně na 1 porci, bez rýže: s kokosovým mlékem cca 490 kcal, s jogurtem cca 405 kcal. Bílkoviny 43 g / 46 g, tuky 29 g / 20 g, sacharidy 15 g / 17 g (kokosové mléko / jogurt). Počítáno pro 4 porce.",
    image: ""
  },
  {
    id: "008",
    title: "Salát s rýžovými nudlemi a arašídovou omáčkou",
    category: "SALÁT · BOWL",
    facts: [
      ["Porce", "2"]
    ],
    ingredients: [
      {
        group: "Salát",
        items: [
          "120 g rýžových nudlí (suchých)",
          "300 g kuřecích prsou",
          "150 g zelí",
          "100 g mrkve",
          "100 g avokáda",
          "150 g okurky",
          "100 g edamame",
          "20 g arašídů"
        ]
      },
      {
        group: "Arašídová omáčka",
        items: [
          "32 g arašídového másla (cca 2 lžíce)",
          "1 lžíce sójové omáčky",
          "½ lžičky medu",
          "½ lžičky citronové šťávy",
          "Chilli nebo wasabi – dle chuti"
        ]
      }
    ],
    steps: [
      "Rýžové nudle připrav podle návodu na obalu. Edamame uvař nebo rozmraz podle návodu.",
      "Kuřecí prsa opeč na pánvi nebo upeč a nakrájej na proužky. Zelí, mrkev a okurku nakrájej najemno, avokádo na plátky.",
      "Arašídové máslo rozmíchej se sójovou omáčkou, medem a citronovou šťávou. Podle chuti přidej chilli nebo wasabi.",
      "Nudle, zeleninu, edamame a kuře rozděl do misek. Přelij omáčkou a posyp arašídy."
    ],
    tip: "Jarní cibulka a sezam jsou volitelné.",
    nutrition: "Orientačně na 1 porci: 750 kcal · B 53,5 g · T 27,4 g · S 75,3 g. Výpočet pro kuřecí variantu, bez přidaného oleje; jarní cibulka a sezam nejsou započítány.",
    image: ""
  },
    {
    id: "009",
    title: "Katsu Curry - Chicken/Tofu",
    category: "HLAVNÍ JÍDLO · NUDLE",
    facts: [
      ["Porce", "2"]
    ],
    ingredients: [
      {
        group: "Omáčka",
        items: [
          "1 cibule",
          "2 stroužky česneku",
          "kousek zázvoru velikosti palce",
          "1 mrkev",
          "1 paprika",
          "3 lžíce másla (na smažení)",
          "4 lžíce (50 g) mouky",
          "1½ lžíce kari prášku",
          "750 ml zeleninového vývaru",
          "1 lžíce sójové omáčky",
          "1 lžíce kečupu",
          "Volitelné - 1 lžíce agáve nebo javorového sirupu pro sladší chuť",
          "Sůl – dle chuti",
          "200 g udon nudlí (nebo jiných předvařených nudlí)"
        ]
      },
      {
        group: "Příprava masa/tofu",
        items: [
          "200 g tofu/kuřecích prs",
          "4 lžíce kukuřičného škrobu + sůl, pepř a paprika",
          "5 lžic rostlinného mléka",
          "½ hrnku (50 g) strouhanky - nejlépe panko",
          "Olej na smažení",
        ]
      }
    ],
    steps: [
      "Cibuli, česnek, zázvor, mrkev a papriku nakrájej a orestuj na 3 lžících veganského másla.",
      "Vsyp mouku a kari a promíchej.",
      "Zalij vývarem, přidej sójovou omáčku, kečup, popř. přidej agáve nebo javorový sirup a podle chuti osol.",
      "Vař, dokud omáčka nezhoustne. Pak přidej nudle a promíchej je v omáčce.",
      "Kukuřičný škrob smíchej se solí, pepřem a paprikou.",
      "Tofu rozpul (popř. kuřecí maso) a obaluj postupně ve škrobu, rostlinném mléce, znovu ve škrobu, znovu v mléce a nakonec ve strouhance.",
      "Smaž dozlatova do křupava a podávej na nudlích v curry omáčce."
    ],
    tip: "Podle chuti přidej vejce na tvrdo, jarní cibulku nebo další zeleninu.",
    nutrition: "Orientačně na 1 porci (z 3): cca 530 kcal · B 17 g · T 20 g · S cca 70 g. Bez oleje na smažení tofu.",
    image: ""
  },
  {
    id: "010",
    title: "Pálivé arašídové udon nudle",
    category: "HLAVNÍ JÍDLO · NUDLE",
    facts: [
      ["Porce", "1"]
    ],
    ingredients: [
      {
        group: "",
        items: [
          "1 balení korejských udon nudlí (200-250 g čerstvých pšeničných nudlí)",
          "3 lžíce arašídového másla",
          "1½ lžíce sójové omáčky",
          "1 lžíce čínského černého octa (jde i jiný ocet)",
          "2 stroužky česneku",
          "kousek zázvoru (cca 1 cm)",
          "2 lžíce chilli oleje",
          "lžička sesamového oleje",
          "1½ lžíce cukru/medu",
          "¼ lžičky sečuánského chilli",
          "3 lžíce vody z vaření nudlí",
          "Jarní cibulka",
          "Arašídy",
          "Sesamové semínka"
        ]
      }
    ],
    steps: [
      "Nudle uvař podle návodu a odlož si 4 lžíce vody z vaření.",
      "Arašídové máslo, sójovou omáčku, ocet, prolisovaný česnek, nastrouhaný zázvor, chilli a sesamový olej, cukr/med a sečuánské chilli promíchej v míse.",
      "Přidej vodu z nudlí a zamíchej do hladké omáčky.",
      "Uvařené nudle promíchej s pmáčkou, posyp jarní cibulkou, sesamovými semínky a arašídy a ihned podávej."
    ],
    tip: "Pro pálivější verzi pokapeme chilli olejem při podávání.",
    nutrition: "Orientačně s běžnou porcí cca 250 g nudlí: cca 870 kcal · B 19 g · T 42 g · S 100 g.",
    image: ""
  },
  {
    id: "011",
    title: "Domácí kuřecí döner",
    category: "HLAVNÍ JÍDLO · DÖNER",
    facts: [
      ["Porce", "2 kebaby"],
    ],
    ingredients: [
      {
        group: "",
        items: [
          "2 placky - Fladenbrot/Flatbread/Dönner",
          "1 velké rajče",
          "½ okurky",
          "½ červené cibule",
          "1 stroužek česneku",
          "250 g kuřecího masa",
          "4 listy červeného/bílého zelí",
          "250 g jogurtu",
          "½ citronu",
          "Petržel",
          "Sůl, chilli vločky, gyrosové koření"
        ]
      }
    ],
    steps: [
      "Rajče, okurku a cibuli nakrájej, červené zelí nakrájej na tenké proužky.",
      "Jogurt smíchej s prolisovaným česnekem, šťávou z půl citronu, nasekanou petrželkou a solí.",
      "Kuřecí nakrájej (popř. opeč v celku), okořeň gyrosovým kořením a chilli vločkami a krátce opeč na pánvi.",
      "Placky nahřej, naplň masem, zeleninou a zelím, přidej jogurtovou omáčku."
    ],
    tip: "Jako vylepšení lze přidat sýr - například fetu.",
    nutrition: "Orientačně na 1 döner: 697 kcal · B 45 g · T 6 g · S 112 g.",
    image: ""
  },
  {
    id: "012",
    title: "Pečený cheesecake",
    category: "DEZERT · PEČENÝ",
    facts: [
      ["Pečení", "15 min při 180 °C + 50 min při 120 °C"]
    ],
    ingredients: [
      {
        group: "Korpus",
        items: [
          "200 g máslových sušenek",
          "cca 70 g másla (¼ balení)"
        ]
      },
      {
        group: "Náplň",
        items: [
          "1 kg Philadelphie",
          "3 vejce",
          "150 g cukru",
          "80 ml smetany ke šlehání"
        ]
      },
      {
        group: "Na pečení a ozdobu",
        items: [
          "1 sklenice vody na druhý plech pro vysokou vhlkost při pečení.",
          "Zbytek smetany ke šlehání vyšlehej a dej na vrch.",
          "Posyp dle chuti."
        ]
      }
    ],
    steps: [
      "Sušenky nadrť a smíchej s máslem. Směs natlač do formy a utlač.",
      "Philadelphii, cukr a smetanu pomalu míchej, ať se vše spojí. Nešlehej. Vejce přidávej po jednom.",
      "Náplň nalij na sušenky a nech aspoň 5 minut odstát. Pak několikrát lehce pohni formou dokola, aby vyšly bublinky.",
      "Troubu nastav na 180 °C (když ji nemůžeš nastavit přesně, raději méně než více). Na druhý plech přidej sklenici vody pro zvýšení vlhkosti v troubě.",
      "Dort peč 15 minut, pak sniž teplotu na 120 °C a peč ještě 50 minut.",
      "Troubu během pečení neotvírej, jinak unikne pára a dort nebude vláčný, ale suchý.",
      "Troubu vypni, dort vyndej a nech vychladnout při pokojové teplotě. Potom ho dej do lednice.",
      "Nahoru dej vyšlehanou zbylou smetanu a posyp čímkoli, co máš doma."
    ],
    tip: "",
    nutrition: "Orientačně na 1 z 12 dílků: cca 420 kcal · B 8 g · T 30 g · S 28 g. Celý dort: cca 5 000 kcal (B 92 g · T 363 g · S 338 g), s plnotučnou Philadelphií, bez ozdoby ze šlehačky.",
    image: ""
  },
    {
    id: "013",
    title: "Makové halušky z jogurtového těsta s dušenými jablky",
    category: "SLADKÉ JÍDLO · HALUŠKY",
    facts: [
      ["Porce", "cca 4"]
    ],
    ingredients: [
      {
        group: "Těsto",
        items: [
          "400 g bílého jogurtu (nejraději 10% smetanový; na odlehčenou verzi jde i řecký)",
          "1 vejce",
          "1 lžička soli",
          "120 g hladké mouky",
          "120 g pšeničné krupice (nebo jen mouka)"
        ]
      },
      {
        group: "Na dokončení",
        items: [
          "Mák, cukr a máslo – dle chuti, nešetři"
        ]
      },
      {
        group: "Dušená jablka",
        items: [
          "3 větší jablka",
          "kostička másla",
          "20-40g skořicového cukru"
        ]
      }
    ],
    steps: [
      "Jogurt, vejce a sůl smíchej. Pak přidej mouku a krupici.",
      "Těsto nech chvíli odstát.",
      "Těsto protlač přes haluškovač do vroucí osolené vody.",
      "Vař, dokud halušky nevyplavou na povrch.",
      "Uvařené halušky smíchej s máslem, mákem a cukrem.",
      "Jablka nakrájej na plátky a podus na trošce másla se skořicovým cukrem a podávej k haluškám."
    ],
    tip: "Jogurtové těsto se hodí i na bryndzové halušky.",
    nutrition: "Orientačně na 1 porci (z 4): cca 780 kcal · B 16 g · T 38 g · S 93 g.",
    image: ""
  },
    {
    id: "014",
    title: "Marry Me krevetové těstoviny",
    category: "HLAVNÍ JÍDLO · TĚSTOVINY",
    facts: [
      ["Porce", "3"],
      ["Příprava", "10 min"],
      ["Vaření", "30 min"]
    ],
    ingredients: [
      {
        group: "Krevety",
        items: [
          "200 g velkých krevet (loupaných, bez střívka)",
          "½ lžíce uzené papriky",
          "¾ lžíce italského koření",
          "¼ lžičky černého pepře",
          "¾ lžičky soli",
          "1½ lžíce oleje ze sklenice se sušenými rajčaty"
        ]
      },
      {
        group: "Omáčka",
        items: [
          "3 lžíce rajčatového protlaku",
          "cca 60 g nakrájených sušených rajčat",
          "1 lžíce italského koření",
          "⅓ lžičky sladké uzené papriky",
          "½ lžičky soli",
          "¾ lžičky sušené bazalky",
          "cca 60g nasekaného špenátu nebo petrželové naťi",
          "2 lžíce másla",
          "2 lžíce nadrobno nasekané cibule",
          "2-3 stroužky nadrobno nasekaného česneku",
          "250 ml zeleninového vývaru",
          "100 ml smetany ke šlehání",
          "cca 100 g strouhaného parmazánu",
          "Čerstvá bazalka a parmezán na ozdobu"
        ]
      },
      {
        group: "Těstoviny",
        items: ["200 g penne"]
      }
    ],
    steps: [
      "Penne uvař v osolené vodě na skus podle návodu na obalu a scedi.",
      "Krevety promíchej s paprikou, italským kořením, solí a pepřem, aby byly rovnoměrně obalené.",
      "Krevety opékej na oleji ze sušených rajčat na středním ohni cca 2 minuty z každé strany, až jsou neprůsvitné, růžové a stočené do tvaru C. Přepečené se stáčejí do tvaru O.",
      "Krevety odlož stranou vychladnout.",
      "Na stejné pánvi rozpusť máslo na mírně středním ohni. Přidej česnek, cibuli, sušená rajčata, protlak, italské koření, papriku, sůl a sušenou bazalku. Restuj cca 2 minuty.",
      "Vmíchej přidej vývar, smetanu a špenát/petrželovou nať. Vař cca 5 minut, až omáčka zhoustne. Vmíchej parmazán, dokud se nerozpustí.",
      "Jemně vmíchej scezené těstoviny, přidej krevety a opatrně znovu promíchej. Ozdob čerstvou bazalkou a posypej parmezánem."
    ],
    tip: "Místo krevet jde použít například i kuře. Samožřejmostí je použití i jiných těstovin, dle chuti.",
    nutrition: "Orientačně na 1 porci: cca 590 kcal · B 31 g · T 30 g · S 53 g.",
    image: ""
  },
  {
    id: "015",
    title: "Pečené kuřecí strips obalené v cornflakes",
    category: "HLAVNÍ JÍDLO · KUŘE",
    facts: [
      ["Porce", "3-4"],
      ["Pečení", "25 min při 180 °C"]
    ],
    ingredients: [
      {
        group: "Kuře",
        items: [
          "650 g kuřecího masa (strips)",
          "cca 190 g řeckého jogurtu",
          "cca 200 g cornflakes",
          "Paprika, sůl, granulovaný česnek, chilli vločky"
        ]
      },
      {
        group: "Dip",
        items: [
          "50 g řeckého jogurtu",
          "10 g light majonézy",
          "10–15 g sriracha (podle toho, jak ostré to chceš)",
          "Dle chuti lze přidat česnek a bylinky"
        ]
      }
    ],
    steps: [
      "Kuřecí strips obal jogurtem a veškerým kořením.",
      "V jiné míse rozdrť cca 200 g cornflakes a přidej do nich stejné koření.",
      "Kuře obal v rozdrcených cornflakes.",
      "Rozlož na plech vyložený pečicím papírem a peč v troubě při 180 °C 25 minut.",
      "Podáváme s dipem a přílohou dle libosti - zelenina, salát, pečené brambory nebo hranolky"
    ],
    tip: "Místo sriracha dipu se velmi hodi také wasabi dip (sriracha se nahradí wasabi pastou)",
    nutrition: "Orientačně na 1 porci bez přílohy: cca 405 kcal · B 59 g · T 3 g · S 31 g. Dip: 56 kcal · B 5 g.",
    image: ""
  },
    {
    id: "016",
    title: "Obalované šťavnaté žampiony z trouby",
    category: "BEZMASÉ JÍDLO · Z TROUBY",
    facts: [
      ["Porce", "3"],
      ["Příprava", "20 min"],
      ["Pečení", "cca 30 min"]
    ],
    ingredients: [
      {
        group: "",
        items: [
          "500 g žampionů",
          "3 vejce",
          "Strouhanka na obalení",
          "Sůl",
          "Mletý pepř",
          "Sladká mletá paprika – dle chuti",
          "Sušený česnek",
          "Olej",
          "Parmazán",
          "Petrželová nať"
        ]
      }
    ],
    steps: [
      "Žampiony očisti a ty větší rozpul. NOžičky můžeš nechat nebo odstranit, záleží na osobní preferenci.",
      "Připrav 2 misky: v první rozšlehej vejce, osol, opepři a přidej sušený česnek a sladkou papriku, v druhé smíchej strouhanku s parmezánem.",
      "Každý klobouk obal postupně ve vejci a ve strouhance, nejlepší je toto zopakovat, aby měl každý žampion 2 vrstvy.",
      "Troubu předehřej na 200 °C. Plech vyložený pečicím papírem lehce potři olejem nebo sádlem.",
      "Obalené klobouky rozlož v jedné vrstvě, potři nebo pokapej trochou oleje a posyp petrželovou natí",
      "Peč asi 30 minut, až budou zlatavé.",
      "Podávej například s vařenými bramborami a oblíbeným dipem."
    ],
    tip: "Do strouhanky můžeš přidat různé koření pro různé ochucení.",
    nutrition: "Orientačně na 1 porci: cca 280 kcal · B 13 g · T 12 g · S 25 g.",
    image: ""
  },
    {
    id: "017",
    title: "Špagety aglio, olio e peperoncino",
    category: "HLAVNÍ JÍDLO · TĚSTOVINY",
    facts: [
      ["Porce", "3"],
      ["Příprava", "5 min"],
      ["Vaření", "15 min"]
    ],
    ingredients: [
      {
        group: "",
        items: [
          "350 g silnějších špaget",
          "5 stroužků česneku",
          "Chilli paprička/Chilli vločky",
          "Petrželka – dle chuti",
          "70 ml extra panenského olivového oleje",
          "Parmezán",
          "Sůl"
        ]
      }
    ],
    steps: [
      "Česnek oloupeja můžeš ho buť otřít/vylisovat nebo nakrájet na plátky - já osobně preferuji otěr, popř. lis.", 
      "Pokud používáš čerstvé chilli - podélně rozkroj, podle chuti odstraň semínka (s nimi je ostřejší) a jemně nasekej.",
      "Petrželku omyj, osuš a jemně nasekej.",
      "Uvař špagety v osolené vroucí vodě.",
      "Na pánvi rozehřej olej, přidej česnek a chilli a na mírně středním ohni smaž asi 5 minut. Často míchej, aby se nic nepřipálilo.",
      "Když jsou těstoviny zhruba ze tří čtvrtin uvařené, přendej je do pánve s olejem. Odlej si cca. hrnek vody ze špaget.",
      "Dovař je na pánvi a po troškách přidávej vodu z vaření, aby vznikla krémová emulze.",
      "Sundej z ohně, vmíchej většinu nasekanou petrželku. Posyp nastrouhaným parmezánem a podávej."
    ],
    tip: "Použij kvalitní extra panenský olivový olej, jídlo má jen pár surovin. Na kvalitě špaget velmi záleží - značky jako Rummo nebo La Molisana jsou lepší kvůli poréznosti a hrubšímu povrchu, který lépe drží omáčku.",
    nutrition: "Orientačně na 1 porci: cca 500 kcal · B 13 g · T 21 g · S 75 g.",
    image: ""
  },
    {
    id: "018",
    title: "Chicken fajita",
    category: "HLAVNÍ JÍDLO · Z TROUBY",
    facts: [
      ["Pečení", "20 min + 5 min se sýrem"],
      ["Trouba", "200 °C horký vzduch"]
    ],
    ingredients: [
      {
        group: "Základ",
        items: [
          "600 g kuřecích prsou na proužky",
          "3 papriky (červená, žlutá a zelená) na proužky",
          "1 velká cibule na proužky",
          "200 g žampionů na plátky",
          "Trochu olivového oleje",
          "Šťáva z půlky citronu",
          "Česnek, prolisovaný",
          "Menší, popř. i větší tortily"
        ]
      },
      {
        group: "Koření",
        items: [
          "1 lžička soli",
          "1 lžička mleté papriky",
          "1 lžička kari",
          "1 lžička česnekového prášku",
          "½ lžičky pepře",
          "1 lžička římského kmínu"
        ]
      },
      {
        group: "Na zapečení",
        items: [
          "100 g kukuřice",
          "150 g strouhané light mozzarelly nebo cheddaru"
        ]
      },
      {
        group: "Domácí jogurtovo-česneková omáčka",
        items: [
          "bílý jogurtu",
          "1 lžička česnekového prášku a 1 čerstvý stroužek česneku",
          "Šťáva z citronu",
          "Koření - pepř, sůl, popř. i bilinky"
        ]
      }
    ],
    steps: [
      "Kuřecí prsa, papriky, cibuli a žampiony dej rovnou na plech.",
      "Přidej olivový olej, citronovou šťávu, prolisovaný česnek a všechno koření. Vše důkladně promíchej rukama.",
      "Peč v předehřáté troubě při 200 °C (horký vzduch) cca 20 minut.",
      "Poté navrch rozprostři kukuřici a strouhanou light mozzarellu/cheddar a zapékej dalších 5 minut, dokud se sýr neroztaví.",
      "Udělej česnekovou omáčku a podávej s tortilami - tortily můžeš navíc zapéct."
    ],
    tip: "Jako další dip se velmi hodí guacamole.",
    nutrition: "Orientačně na 1 porci: cca 500 kcal · B 62 g · T 17 g · S 24 g. Celé množství cca 2 000 kcal (B 248 g · T 68 g · S 97 g).",
    image: ""
  },
  {
    id: "019",
    title: "Kuřecí wok se zeleninou a sójovou omáčkou",
    category: "HLAVNÍ JÍDLO · WOK",
    facts: [
      ["Porce", "2-3"]
    ],
    ingredients: [
      {
        group: "Maso a zelenina",
        items: [
          "200 g kuřecích prsou",
          "Sůl, pepř, sušený česnek",
          "Solamyl (kukuřičný škrob) na obalení",
          "200 g žampionů",
          "1 střední mrkev",
          "1 střední červená cibule",
          "1 červená paprika",
          "Hráškové lusky",
          "3 stroužky česneku",
          "Zelená část ze dvou jarních cibulek",
          "Olej na smažení"
        ]
      },
      {
        group: "Omáčka",
        items: [
          "3 lžíce světlé sójové omáčky",
          "2 lžíce tmavé sójové omáčky",
          "Sriracha omáčka – dle chuti",
          "150 ml vody + 2 lžičky solamylu"
        ]
      }
    ],
    steps: [
      "Nejdříve vše nakrájej: kuřecí prsa na menší kostky, žampiony na šestiny, mrkev a papriku na silnější nudličky, cibuli na větší kousky, česnek na plátky a zelenou část jarní cibulky na kolečka.",
      "Kuřecí maso dej do misky a promíchej se solí, pepřem a sušeným česnekem.",
      "Zasyp solamylem a v něm hezky obal.",
      "Wok pánev s olejem pořádně rozpal a přidej do ní obalené maso.",
      "Maso rozprostři po dnu a nech minutu opéct.",
      "Pak za občasného promíchávání opékej další dvě minuty.",
      "Přidej žampiony a společně opékej další 3 minuty.",
      "Poté přidej mrkev, cibuli, papriku a hráškové lusky a opékej další 2 minuty.",
      "Přidej plátky česneku a opékej poslední minutu.",
      "Dochuť omáčkami (dvěma druhy sójové a srirachou).",
      "Zalij solamylem rozmíchaným ve vodě.",
      "Minutu nech projít varem.",
      "Dochuť solí, pepřem a případně i sójovou omáčkou.",
      "Promíchej, vypni plotnu a nech 2 minuty odstát.",
      "Na úplný závěr vmíchej zelenou část jarní cibulky a servíruj."
    ],
    tip: "Lze přidat i jinou zeleninu - zelí, brokolice. Podáváme s řýží nebo nudlemi.",
    nutrition: "Orientačně na 1 porci bez přílohy: cca 375 kcal · B 30 g · T 12 g · S 32 g.",
    image: ""
  },
  {
    id: "020",
    title: "Korejské popcorn chicken",
    category: "HLAVNÍ JÍDLO · KUŘE",
    facts: [
      ["Porce", "cca 2"]
    ],
    ingredients: [
      {
        group: "Kuře",
        items: [
          "400 g kuřecího masa",
          "Sůl a pepř ",
          "Česnek"
        ]
      },
      {
        group: "Těstíčko",
        items: [
          "½ hrnku kukuřičného nebo bramborového škrobu",
          "¼ hrnku studené vody"
        ]
      },
      {
        group: "Omáčka",
        items: [
          "2 lžíce gochujangu",
          "1 lžíce sójové omáčky",
          "1 lžíce gochugaru (korejské chilli vločky)",
          "1 lžíce medu nebo cukru",
          "2 lžíce mirinu (rýžové víno)",
          "lze přidat i česnek"
        ]
      },
      {
        group: "Další ingredience",
        items: [
          "Na posypání např. jarní cibulka a sezamové semínka",
          "Příloha - např. rýže nebo zelenina"
        ]
      },
    ],
    steps: [
      "Okořeň kuře: promíchej ho se solí, pepřem a česnekem.",
      "Těstíčko: kukuřičný škrob a vodu rozmíchej na hustou kaši.",
      "Smažení: těstíčko nalij ke kuřeti, přebytek nech okapat, kousky obal ještě v troše suchého kukuřičného nebo bramborového škrobu a smaž do zlatova a křupava.",
      "Omáčka: všechny suroviny na omáčku smíchej na pánvi a 2 minuty povař, nebo dokud nemá omáčka požadovanou hustotu.",
      "Obal a servíruj: usmažené kuře obal v omáčce. Podle chuti ozdob nepř. jarní cibulkou a sezamem."
    ],
    tip: "Příloha dle obliby - např. rýže nebo zelenina.",
    nutrition: "Orientačně celé množství bez přílohy: cca 1 300 kcal (B 100 g · T 55 g · S 102 g).",
    image: ""
  },
    {
    id: "021",
    title: "Brunch burger s avokádem, uzeným lososem a sázeným vejcem",
    category: "BRUNCH · BURGER",
    facts: [
      ["Porce", "2 burgery"],
      ["Příprava", "cca 20 min"],
      ["Vaření", "15 min"]
    ],
    ingredients: [
      {
        group: "",
        items: [
          "2 brioche housky na burger",
          "2 vejce",
          "4 plátky uzeného lososa",
          "1 zralé avokádo",
          "Pár listů salátu nebo rukoly",
          "Naložená červená cibule nebo cibulové chutney",
          "Omáčka dle chuti - sriracha mayo, bbq, jogurtovo-majonézový dip",
          "Sůl",
          "Pepř",
          "Máslo na smažení"
        ]
      }
    ],
    steps: [
      "Avokádo nakrájej na tenké plátky.",
      "Na pánvi rozpusť kousek másla a housky opékej řeznou stranou dolů dozlatova.",
      "Na stejné pánvi rozpusť další kousek másla na mírně středním ohni. Opatrně rozklepni vejce a smaž 2 až 3 minuty, až jsou bílky pevné a žloutky stále tekuté.",
      "Spodní housku potři omáčkou, přidej listy salátu, plátky avokáda, uzeného lososa a navrch sázená vejce.",
      "Ochuť pepřem a solí."
    ],
    tip: "Lze přidat např. sýr, rajče nebo další ingredience dle chuti.",
    nutrition: "Orientačně na 1 burger: cca 520 kcal · B 21 g · T 33 g · S 33 g.",
    image: ""
  },
    {
    id: "022",
    title: "Snídanový bagel s vejcem, lososem a avokádem",
    category: "SNÍDANĚ · BAGEL",
    facts: [
      ["Porce", "1"]
    ],
    ingredients: [
      {
        group: "Základ",
        items: [
          "1 bagel",
          "1 vejce",
          "Trochu mléka"
        ]
      },
      {
        group: "Náplň",
        items: [
          "Okurka",
          "Uzený losos",
          "Avokádo"
        ]
      },
      {
        group: "Pomazánka a dochucení",
        items: [
          "Philadelphia nebo cottage sýr",
          "Kopr",
          "Citron",
          "Sůl a pepř"
        ]
      }
    ],
    steps: [
      "V misce rozmíchej vejce s trochou mléka, solí a pepřem.",
      "Bagel rozkroj na půl a dej na pánev na střední oheň.",
      "Bagel zalij vajíčkem tak, aby bylo všude okolo bagelu.",
      "Okurku nakrájej na plátky. Z cottage sýra nebo Philadelphie udělej pomazánku se solí, pepřem, koprem a citronem.",
      "Hotový bagel s vajíčkem překlop z pánve přímo na talíř, obě strany bagelu potři pomazánkou, boční strany vajíčka překlop dovnitř a vlož plátky okurky, avokádo a lososa.",
      "Podle chuti dochuť solí a pepřem, pokapej trochou citronové šťávy a překlop druhou půlku bagelu, čímž ho uzavřeš."
    ],
    tip: "Do vajíčka lze přidat trochu sýra.",
    nutrition: "Orientačně na 1 bagel: cca 640 kcal · B 31 g · T 31 g · S 61 g.",
    image: ""
  },
    {
    id: "023",
    title: "Korejský okurkový salát (Oi Muchim)",
    category: "PŘÍLOHA · SALÁT",
    facts: [
      ["Porce", "cca 2–3"],
      ["Příprava", "15–20 min (bez vaření)"],
      ["Rozležení", "10–15 min v lednici (volitelně)"]
    ],
    ingredients: [
      {
        group: "Okurky",
        items: [
          "200 g okurek",
          "1 lžička soli (na vypocení vody)"
        ]
      },
      {
        group: "Zálivka",
        items: [
          "Trocha jarní cibulky, nadrobno nakrájené",
          "1 stroužek česneku, prolisovaný",
          "1/2 lžičky gochugaru (korejské chilli, dle pálivosti)",
          "1 lžíce rýžového octa",
          "1 lžíce sójové omáčky",
          "½ lžíce oleje z praženého sezamu",
          "1 lžička cukru, medu nebo javorového sirupu"
        ]
      },
      {
        group: "Na posypání",
        items: ["1 lzička praženého sezamu"]
      }
    ],
    steps: [
      "Vypocení okurek: Okurky nakrájej na tenčí půlměsíčky nebo špalíčky. Promni je se solí a nech 5–15 minut stát, aby pustily vodu.",
      "Osušení: Okurky krátce propláchni (pokud byly hodně osolené), slij v sítu a jemně osuš utěrkou, aby salát nebyl vodnatý.",
      "Zálivka: V misce rozmíchej česnek, gochugaru, ocet, sójovou omáčku, sezamový olej, sladidlo a většinu jarní cibulky.",
      "Promíchání a podávání: Zálivku vlij k okurkám, dobře promíchej a posypej sezamem a zbytkem cibulky. Podávej hned, nebo nech 10–15 minut rozležet v lednici."
    ],
    tip: "Pokud nemáte čas, vynechejte vypocení, i tak je salát výborný. <B>Tip na přípravu: celý proces dělám v uzaviratelné misce, abych mohl salát jednoduše protřepat a spojily se tak chutě.</B>",
    nutrition: "Orientačně celé množství: cca 340 kcal (B 7 g · T 22 g · S 33 g), tedy při 2 porcích cca 170 kcal a při 3 porcích cca 115 kcal na porci. Počítáno se středními hodnotami z rozmezí a bez rybí omáčky.",
    image: ""
  },
    {
    id: "024",
    title: "Vánoční kapustnica",
    category: "POLÉVKA · VÁNOČNÍ",
    facts: [
      ["Porce", "6-7"],
      ["Příprava", "10 min"],
      ["Vaření", "60 min"]
    ],
    ingredients: [
      {
        group: "",
        items: [
          "1-2 klobásy podle velikosti, nejlépe 2 různé, uzené",
          "400 g uzené plece",
          "cca 500 g kysaného zelí",
          "2 cibule",
          "4 stroužky česneku",
          "4 bobkové listy",
          "3 lžičky mleté papriky",
          "Mletý černý pepř",
          "20–30 g sušených hřibů nebo 200g opečených žampionů na pánvi",
          "2 litry vody nebo vývaru",
          "2 lžíce vepřového sádla"
        ]
      }
    ],
    steps: [
      "Nakrájenou cibuli pomalu osmahni na sádle. Až zesklovatí, přidej nahrubo nasekaný česnek a bobkové listy a smaž 2–3 minuty, až zavoní. Vmíchej papriku.",
      "Přidej silněji nakrájené klobásy a nech je pustit šťávu. Vař na mírném ohni, pomalejší postup je lepší než rychlé smažení na vysokém.",
      "Přidej kysané zelí. Můžeš ho propláchnout studenou vodou, aby bylo méně kyselé a slané, a nakrátit; autorka to nedělá.",
      "Zelí promíchej s cibulí a klobásou, přidej uzenou plec ve větších kusech a pár minut orestuj.",
      "Zalij vodou nebo vývarem a přiveď k varu.",
      "Přidej houby (množství uprav podle chuti) a vař 45-60 minut.",
      "Podávej s čerstvým chlebem, případně se zakysanou smetanou."
    ],
    tip: "Sušené houby můžeš před vařením namočit, chuť bude intenzivnější. Můžete přidat i brambory.",
    nutrition: "Orientačně na 1 porci: cca 255 kcal · B 16 g · T 17 g · S 12 g.",
    image: ""
  },
    {
    id: "025",
    title: "Domácí kuřecí cikánská",
    category: "HLAVNÍ JÍDLO · KUŘE",
    facts: [
      ["Porce", "2"],
      ["Čas", "cca 60 min"]
    ],
    ingredients: [
      {
        group: "Náplň",
        items: [
          "250 g syrových kuřecích prsou",
          "1,5-2 velké cibule",
          "1 stroužek česneku",
          "Hořčice",
          "Mletý černý pepř",
          "Sušený česnek",
          "Sladká mletá paprika",
          "Sůl",
          "Cukr nebo med",
          "Olej na smažení",
          "Volitelně bílý jogurt na naložení masa"
        ]
      }
    ],
    steps: [
      "Kuřecí prsa opláchni, osuš a nakrájej na steaky. Lehce naklepej, ale nech je silnější. Z obou stran dochuť solí, pepřem, paprikou a sušeným česnekem.",
      "Volitelně lze kuřecí na chvíli naložit do výše uvedeného koření, čerstvého česneku, bílého jogurtu a hořčice, bude vláčenější a chutnější. Dej na chvíli do lednice.",
      "Na středním ohni na pánev přidej cibulku, okořeň, přidej trochu cukru a nech zkaramelizovat.",
      "Když už je cibulka skoro hotová, zvedni trochu teplotu, cibulku nahrň na stranu pánve a přidej naložené maso, které opeč z obou stran. Cibuli občas promíchej, ať se nepřipeče.",
      "Hotové maso a cibuli odeber z pánve. Pánev nech rozpálenou a dej na ni obě strany housky, ať se lehce opeče.",
      "Obě strany opečené housky potři hořčicí, naskládej maso a cibuli."
    ],
    tip: "Kuřrcí maso lze vyměnit i za vepřové, dle chuti.",
        nutrition: "Orientačně na 1 porci, jen náplň bez housky: cca 175 kcal · B 31 g · T 2 g · S 6 g.",
    image: ""
  },
];
