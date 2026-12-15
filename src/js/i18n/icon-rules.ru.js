/**
 * Icon and category matching rules for Russian product names.
 *
 * Each rule is [category id, icon key, name pattern]; rules are checked top to bottom and the
 * first match wins. Products in the starter list are Russian, so these patterns are Russian;
 * rules for another language can live next to this file and be added to icons.js.
 */
// Whole word: \b in JS doesn't work with Cyrillic
const W = (re) => new RegExp(`(^|[^а-яё])(${re})(?![а-яё])`);

/**
 * [category, icon, name pattern] — checked top to bottom
 */
export const RULES = [
  // --- First, things that more general rules would otherwise catch
  ['cheese', 'cheese', /маскарпон/],      // before fish: "маскарпоне" contains "карп"
  ['oilsSauces', 'jar', /^(соус|заправк|хрен)/],      // sauces and dressings, before cheese, fish, nuts, honey
  ['readyMeals', 'noodles', /^(доширак|роллтон|бигбон)/],     // instant noodle brands, before "sauce", "chicken", "crab"
  ['bakery', 'flatbread', /^тесто/],      // raw dough, before pizza, dumplings, pies and sponge cake
  ['sweets', 'cookie', /oreo|choco pie|cookie/],      // before generic cookies: "Печенье Oreo" is a sweet
  ['bakery', 'cookie', /^(?!.*(батончик|сывороточн|изолят|казеин)).*печенье/],      // before "liver"; "bar, Cookies & cream flavour" is a bar
  ['sweets', 'jar', /^(?!.*батончик).*(nutella|нутелл|топпинг|орехов\S* паст|паст\S* .*орехов)/],   // before "paste/pasta"
  ['sweets', 'candy', /конфет|raffaello|ferrero|toffifee|m&m|skittles|мишка косолап|белочк|птичье молоко|коровк|рот фронт|красная шапочк|грильяж|ласточк/],
  // Protein powders (before brands: Bombbar has both bars and powders)
  ['sports', 'shake', /^(?!.*(батончик|протеинов\S* печенье|панкейк|шоколад без)).*(протеин|изолят|казеин|whey)/],
  ['sweets', 'chocolate', /^(?!.*(панкейк|вафл)).*(snickers|twix|mars(?![a-z])|bounty|milky way|kitkat|kinder|alpen gold|bombbar|snaq fabriq)/],
  ['snacks', 'bacon', /мясн\S* чипс|джерки/],
  ['snacks', 'chips', /чипс|начос|lay's|pringles|doritos|cheetos/],
  ['snacks', 'popcorn', /попкорн/],
  ['snacks', 'pretzel', /сухари|крекер|гренк|сушк/],
  ['snacks', 'squid', /кальмар\S* суш|сушен\S* кальмар/],
  ['snacks', 'fish', /вобл|вялен|сушен\S* рыб|рыб\S* суш/],
  ['cheese', 'cheese', /косичк/],
  ['snacks', 'peanut', /арахис\S* жарен|солен\S* арахис/],
  ['snacks', 'seeds', /семечки жарен/],
  // Drinks named after a fruit or vegetable ("tomato juice") or with "sugar" ("cola without sugar")
  ['drinks', 'juice', /сок(?![а-яё])|нектар(?!ин)|морс|компот|смузи/],
  ['drinks', 'tea', /ice tea|холодн\S* чай/],
  ['drinks', 'shake', /лимонад|газиров|кола(?![а-яё])|тоник|энергетик|спрайт|фант|coca-cola|rc cola|pepsi|dr pepper|sprite|fanta|7up|mountain dew|mirinda|schweppes/],
  ['oilsSauces', 'salt', /(^|[^а-яё])соль|специ|приправ|паприк|куркум|корица|молот\S* перец|перец молот/],
  ['oilsSauces', 'butter', /масло сливоч|масло топл|спред|маргарин/],
  ['fermented', 'olive', /маслин|оливк(?!ов)/],                        // before "oil/butter"
  ['oilsSauces', 'oil', /масло/],
  ['oilsSauces', 'jar', /майонез|соус|горчиц|хрен|аджик|песто|ткемали|сметанн\S* соус/],
  ['oilsSauces', 'tomato', /кетчуп|томатн\S* паст/],

  // --- Ready meals (before meat and fish: "pork dumplings" are dumplings)
  ['readyMeals', 'dumpling', /пельмен|вареник|манты|хинкал|равиол|гедза|дамплинг/],
  ['readyMeals', 'pizza', /пицц/],
  ['bread', 'bread', /^хлеб|булочк\S* для/],     // before "burger/toast": toast bread, burger buns
  ['readyMeals', 'burger', /бургер/],
  ['readyMeals', 'shawarma', /шаурм|шаверм|донер|гирос/],      // "kebab" alone is grilled meat (lula, adana)
  ['readyMeals', 'sandwich', /бутерброд|сэндвич|сендвич|тост/],
  ['readyMeals', 'sausage', /хот-?дог/],
  ['readyMeals', 'taco', /тако(?![а-яё])|буррито|кесадиль/],
  ['readyMeals', 'falafel', /фалафел|котлет|тефтел|фрикадел/],
  ['readyMeals', 'caviar', /суши|ролл(?!тон)|сашими/],
  ['readyMeals', 'soup', W('суп|борщ|щи|уха|солянк\\S*|бульон|рассольник|окрошк\\S*|харчо')],
  ['bakery', 'doughnut', /баурсак/],
  ['readyMeals', 'stew', /плов|рагу|жаркое|^гуляш|азу(?![а-яё])|^бешбармак|куырдак|голубц/],
  ['readyMeals', 'curry', /карри/],
  ['readyMeals', 'noodles', /рамен|удон|доширак|роллтон|бигбон|лапша быстр|фо бо|лагман/],
  ['readyMeals', 'salad', /салат (?!лист|айсберг|ромэн|романо)|винегрет|оливье|цезарь|шуба(?!т)/],
  ['readyMeals', 'canned', /тушёнк|тушенк|паштет/],

  // --- Baked goods
  ['bakery', 'cake', /торт(?!иль)|пирожное|эклер|чизкейк|тирамису|наполеон|медовик/],
  ['bakery', 'pie', /пирог|пирожк|пирожок|чебурек|беляш|самса|хачапури|ватрушк|кулебяк|штрудел/],
  ['bakery', 'pancakes', /блин|оладь|оладуш|сырник|панкейк/],
  ['bakery', 'waffle', /вафл/],
  ['bakery', 'croissant', /круассан|слойк/],
  ['bread', 'baguette', /багет|чиабат/],          // bread, listed with the other breads
  ['bakery', 'bagel', /бублик|бейгл|баранк/],
  ['bakery', 'cupcake', /кекс|маффин|капкейк|бисквит/],
  ['bakery', 'doughnut', /пончик|донат/],

  // --- Eggs, seafood, fish, poultry, meat
  ['eggs', 'friedEgg', /яичниц|омлет|глазун/],
  ['eggs', 'egg', /^(?!.*(лапш|тальятел|макарон)).*(яйц|яичн)/],      // egg noodles are pasta
  ['seafood', 'shrimp', /кревет/],
  ['seafood', 'lobster', /лобстер|омар|лангуст|рак(?![а-яё])|раки/],
  ['seafood', 'octopus', /осьминог/],
  ['seafood', 'squid', /кальмар|каракатиц/],
  ['seafood', 'crab', /краб/],
  ['seafood', 'oyster', /мидии|гребеш|устриц/],
  ['seafood', 'caviar', /икра/],
  ['fish', 'fish', /минтай|треск|хек|судак|камбал|тилапи|пангасиус|сибас|дорадо|тунец|горбуш|кет[аы](?![а-яё])|форел|лосос|с[её]мг|щук|сельд(?!ер)|сел[её]дк|скумбри|карп|окун|кильк|шпрот|сардин|анчоус|навага|пикш|палтус|нерк|чавыч|кижуч|сом(?![а-яё])|рыб/],
  ['chicken', 'poultry', /кур[иы]|куриц|бройлер|цыпл/],
  ['turkey', 'poultry', /индей/],
  ['duck', 'poultry', /утк|утин|гус/],
  ['poultry', 'poultry', /перепел|перепёл/],
  ['sausages', 'sausage', /сосис|сардельк|колбас|купат|шпикачк|сервелат|кабанос|пепперони|чоризо|шужук|қазы|(^|[^а-яё])казы(?![а-яё])|носи(?![а-яё])|(^|\s)[пс]\/к(?![а-яё])|вареная$/],
  ['sausages', 'bacon', /бекон|(^|[^а-яё])(жая|карта)(?![а-яё])/],
  ['sausages', 'meatBone', /ветчин|буженин|салями|карбонад|хамон|бастурм|окорок копч/],
  // Meat by animal; a mixed mince ("pork and beef") goes to the first animal named here
  ['pork', 'bacon', /сало(?![а-яё])|свинин\S*, грудинк/],
  ['pork', 'meatBone', /свин\S* р[её]бр/],
  ['pork', 'steak', /свин/],
  ['lamb', 'meatBone', /(бара|ягн)\S* р[её]бр|каре ягн/],
  ['lamb', 'steak', /баран|ягн|козлят|адана/],
  ['beef', 'meatBone', /говяж\S* р[её]бр/],
  ['beef', 'steak', /говяд|говяж|телят|телячь|стейк/],
  ['meat', 'meatBone', /р[её]бр/],
  ['meat', 'steak', /говяд|говяж|свинин|телятин|конин|баранин|ягнят|ягн[её]н|козлятин|кролик|крольч|оленин|лосятин|кабан|дичь|фарш|печень|почки|язык|сердц|вырезк|стейк|кебаб|мяс/],

  // --- Dairy
  ['sweets', 'iceCream', /морожен|пломбир|эскимо|сорбет|джелато/],
  ['cheese', 'cheese', /сыр(?!оеж|ник|ок)|брынз|моцарел|пармезан|рикотт|маскарпон|фет[аы](?![а-яё])/],
  ['dairy', 'milk', /молок|кефир|йогурт|сметан|творог|ряженк|сливк|простокваш|айран|кумыс|ацидофил|снежок|варенец|творож|сырок|сюзьм|шубат|(^|[^а-яё])курт(?![а-яё])|иримшик|(^|[^а-яё])тан(?![а-яё])/],

  // --- Grains, pasta, bread
  ['grains', 'rice', W('рис')],
  ['grains', 'porridge', /овсян|хлопь|каш|мюсли|гранол/],
  ['pasta', 'pasta', /макарон|спагет|феттучин|тальятел|пенне|фузилл|лазань|лапш|вермишел|фунчоз|(^|[^а-яё])паст[аы](?![а-яё])/],
  ['grains', 'beans', /чечевиц|фасоль(?! стручк)|(^|[^а-яё])нут(?![а-яё])|горох(?!.*консерв)|соя(?![а-яё])|маш(?![а-яё])/],
  ['bread', 'flatbread', /лаваш|лепёшк|лепешк|пита(?![а-яё])/],
  ['bread', 'taco', /тортиль/],                 // 🌯 looks like a pie on iPhone
  ['bread', 'bread', /хлеб|батон(?!чик)|булк|хлебц/],
  ['grains', 'grain', /талкан|круп|греч|булгур|киноа|перлов|пш[её]н|кус-кус|кускус|манк|ячн|мука|отруб/],

  // --- Pickled and fermented vegetables (before plain vegetables)
  ['fermented', 'cucumber', /огур\S* (маринов|сол[её]н|бочков|мало)|(маринов|сол[её]н|бочков)\S* огур/],
  ['fermented', 'tomato', /(помидор|томат)\S* (маринов|сол[её]н)|(маринов|сол[её]н)\S* (помидор|томат)/],
  ['fermented', 'mushroom', /(гриб|опят|масля|грузд|рыжик|шампиньон|лисичк|вешенк)\S* (маринов|сол[её]н)|(маринов|сол[её]н)\S* (гриб|опят|масля|грузд|рыжик)/],
  ['fermented', 'apple', /яблок\S* моч[её]н|моч[её]н\S* яблок/],
  ['fermented', 'garlic', /(чеснок|черемш)\S* маринов|маринов\S* (чеснок|черемш)/],
  ['fermented', 'carrot', /по-корейски/],
  ['fermented', 'jar', /(^|[^а-яё])мисо(?![а-яё])/],
  ['fermented', 'beans', /(^|[^а-яё])темпе(?![а-яё])/],
  ['fermented', 'cabbage', /кимчи|капуст\S* (квашен|маринов)|(квашен|маринов)\S* капуст/],

  // --- Vegetables, greens, mushrooms
  ['vegetables', 'sweetPotato', /батат/],
  ['vegetables', 'potato', /картоф/],
  ['vegetables', 'carrot', /морков/],
  ['greens', 'herbs', /лук зел[её]н|укроп|петрушк|кинз|базилик|щавел|шпинат|руккол|мят[аы]|розмарин|тимьян|эстрагон|черемш/],
  ['vegetables', 'onion', /лук|порей|шалот/],
  ['vegetables', 'garlic', /чеснок/],
  ['vegetables', 'ginger', /имбир/],
  ['vegetables', 'cucumber', /огур|кабач|цукин|патиссон/],
  ['vegetables', 'tomato', /помидор|томат/],
  ['vegetables', 'hotPepper', /чили|остр\S* перец|халапен/],
  ['vegetables', 'pepper', /перец/],
  ['vegetables', 'eggplant', /баклажан/],
  ['vegetables', 'pumpkin', /тыкв(?!енн)/],
  ['vegetables', 'broccoli', /брокколи|капуста цветн|романеско/],
  ['vegetables', 'cabbage', /капуст|сельдере|спарж/],
  ['vegetables', 'avocado', /авокадо/],
  ['vegetables', 'peas', /горош|фасоль стручк|эдамам/],
  ['vegetables', 'corn', /кукуруз/],
  ['greens', 'cabbage', /салат/],
  ['greens', 'seedling', /микрозел|ростк|проросш/],
  ['greens', 'mushroom', /гриб|шампиньон|вешенк|лисичк|опят|маслят|сыроеж|грузд|подбер|подосин|шиитаке|рыжик|трюфел/],
  ['vegetables', 'salad', /овощ|св[её]кл|редис|редьк|(^|[^а-яё])реп[аы](?![а-яё])|хрен|пастернак|топинамбур|дайкон/],

  // --- Fruits, berries, dried fruits (juice first: "lemon juice" is juice)
  ['driedFruits', 'grapes', /изюм/],
  ['driedFruits', 'peach', /кураг/],
  ['driedFruits', 'berries', /черносл|финик|инжир сушен|сухофрукт/],
  ['fruits', 'apple', /яблок/],
  ['fruits', 'pear', /груш|айв/],
  ['fruits', 'peach', /абрикос|персик|нектарин|слив|алыч|хурм/],
  ['fruits', 'cherry', /вишн|черешн/],
  ['fruits', 'grapes', /виноград/],
  ['fruits', 'watermelon', /арбуз/],
  ['fruits', 'melon', /дын/],
  ['fruits', 'banana', /банан/],
  ['fruits', 'orange', /апельсин|мандарин|грейпфрут|помело/],
  ['fruits', 'lime', /лайм/],
  ['fruits', 'lemon', /лимон/],
  ['fruits', 'pineapple', /ананас/],
  ['fruits', 'mango', /манго/],
  ['fruits', 'kiwi', /киви|фейхоа/],
  ['berries', 'strawberry', /клубник|землян/],
  ['berries', 'berries', /малин|смородин|крыжов|черник|голубик|брусник|клюкв|облепих|ежевик|жимолост|шиповник|ирг|ягод/],

  // --- Nuts
  ['nuts', 'peanut', /арахис/],
  ['nuts', 'coconut', /кокос/],
  ['nuts', 'seeds', /семечк|семен|кунжут|чиа(?![а-яё])/],
  ['nuts', 'nut', /орех|фундук|миндал|кешью|фисташ|пекан|макадам/],

  // --- Sweets and sports nutrition
  ['sports', 'pill', /витамин|омега|креатин|bcaa|аминокисл|рыбий жир|коллаген|л-карнитин/],
  ['sports', 'chocolate', /протеинов\S* батончик/],
  ['sweets', 'chocolate', /батончик|шоколад/],
  ['sports', 'shake', /протеин|гейнер/],
  ['sweets', 'honey', W('м[её]д')],
  ['sweets', 'custard', /пудинг|десерт|желе|панакот|суфле|крем-брюле/],
  ['sweets', 'lollipop', /карамел|леденц|чупа/],
  ['sweets', 'candy', /чак-чак|сахар|конфет|варень|джем|повидл|зефир|пастил|мармелад|халв|козинак|сироп/],

  // --- Drinks and alcohol
  ['drinks', 'beer', /пиво|квас/],
  ['drinks', 'greenApple', /сидр/],
  ['drinks', 'champagne', /шампан|игрист|просекко|ламбруск/],
  ['drinks', 'wine', /вино|глинтвейн/],
  ['drinks', 'martini', /вермут|мартини/],
  ['drinks', 'cocktail', /коктейл|мохито/],
  ['drinks', 'sake', /саке/],
  ['drinks', 'spirits', /водк|коньяк|виски|(^|[^а-яё])ром(?![а-яё])|(^|[^а-яё])джин(?![а-яё])|текил|бренди|настойк|ликер|ликёр|самогон|чач|абсент|бальзам/],
  ['drinks', 'bubbleTea', /бабл/],
  ['drinks', 'mate', /мате(?![а-яё])/],
  ['drinks', 'tea', /чай|чая(?![а-яё])/],
  ['drinks', 'coffee', /кофе|какао|капучин|латте|эспрессо|американо/],
  ['drinks', 'water', /вода|минерал/],

  // --- At the very end: canned goods not caught by the rules above
  ['other', 'canned', /консерв/],
];

/**
 * Liquids outside the drinks category (broths, kumys, ayran): measured in ml like drinks
 */
export const LIQUID = /бульон|кумыс|шубат|айран/;

/**
 * Liquids heavier or lighter than water: [name pattern, density g/ml]. They are measured in ml like drinks
 */
export const DENSITY = [
  [/^молоко/, 1.03],
];
