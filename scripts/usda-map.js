/**
 * Catalog products (scripts/seed.js) mapped to USDA SR Legacy foods, for "make usda-check" (scripts/usda-check.mjs).
 *
 * USDA_MAP — name → USDA id (fdc_id), with the USDA description in the comment; the same food in the same state
 * (raw, boiled = simmered/stewed, stewed vegetables = boiled, baked = roasted). NO_USDA — name → why there is no
 * equivalent: CIS dishes, regional and branded products, Russian products that differ from US ones.
 * Every product of seed.js is in one of the two.
 */

export const USDA_MAP = {
  'Говядина, вырезка': 173988, // Beef, loin, tenderloin steak, boneless, separable lean and fat, trimmed to 0" fat, all grades, raw
  'Говядина, лопатка': 173349, // Beef, shoulder pot roast or steak, boneless, separable lean and fat, trimmed to 0" fat, all grades, raw
  'Говядина, огузок': 173371, // Beef, round, outside round, bottom round, steak, separable lean and fat, trimmed to 0" fat, all grades, raw
  'Говядина, стриплойн': 171750, // Beef, loin, top loin steak, boneless, lip off, separable lean and fat, trimmed to 0" fat, all grades, raw
  'Говядина, рибай': 173402, // Beef, rib eye steak, boneless, lip off, separable lean and fat, trimmed to 0" fat, all grades, raw
  'Говядина, грудинка': 168664, // Beef, brisket, whole, separable lean and fat, trimmed to 1/8" fat, all grades, raw
  'Говядина постная': 174760, // Beef, composite of trimmed retail cuts, separable lean only, trimmed to 0" fat, all grades, raw
  'Говядина, фарш': 174036, // Beef, ground, 80% lean meat / 20% fat, raw
  'Говяжья печень': 169451, // Beef, variety meats and by-products, liver, raw
  'Говядина': 169483, // Beef, composite of trimmed retail cuts, separable lean and fat, trimmed to 1/8" fat, all grades, raw
  'Говяжий язык': 170196, // Beef, variety meats and by-products, tongue, raw
  'Говяжьи рёбра': 172169, // Beef, rib, back ribs, bone-in, separable lean and fat, trimmed to 0" fat, all grades, raw
  'Телятина': 173815, // Veal, composite of trimmed retail cuts, separable lean and fat, raw
  'Говядина, T-bone': 172118, // Beef, short loin, t-bone steak, separable lean and fat, trimmed to 1/8" fat, all grades, raw
  'Говядина, пиканья': 174706, // Beef, loin, top sirloin cap steak, boneless, separable lean and fat, trimmed to 1/8" fat, all grades, raw
  'Говядина, денвер': 171213, // Beef, chuck, under blade center steak, boneless, Denver Cut, separable lean and fat, trimmed to 0" fat, all grades, raw
  'Говядина, топ-блейд': 168693, // Beef, shoulder top blade steak, boneless, separable lean and fat, trimmed to 0" fat, all grades, raw
  'Говядина, скерт': 173400, // Beef, plate steak, boneless, outside skirt, separable lean and fat, trimmed to 0" fat, all grades, raw
  'Говядина, фланк': 169563, // Beef, flank, steak, separable lean and fat, trimmed to 0" fat, all grades, raw
  'Говядина, вырезка запечённая': 173991, // Beef, loin, tenderloin roast, boneless, separable lean and fat, trimmed to 0" fat, all grades, cooked, roasted
  'Говядина, лопатка запечённая': 174027, // Beef, chuck, clod roast, separable lean and fat, trimmed to 0" fat, all grades, cooked, roasted
  'Говядина, огузок запечённый': 170222, // Beef, round, bottom round, roast, separable lean and fat, trimmed to 0" fat, all grades, cooked, roasted
  'Говядина, толстый край запечённый': 172153, // Beef, rib eye roast, boneless, lip-on, separable lean and fat, trimmed to 1/8" fat, all grades, cooked, roasted
  'Говядина отварная': 170609, // Beef, composite of trimmed retail cuts, separable lean and fat, trimmed to 0" fat, all grades, cooked
  'Говядина постная отварная': 170208, // Beef, composite of trimmed retail cuts, separable lean only, trimmed to 0" fat, all grades, cooked
  'Говядина, лопатка отварная': 171224, // Beef, shoulder pot roast, boneless, separable lean and fat, trimmed to 0" fat, all grades, cooked, braised
  'Говядина, грудинка отварная': 170611, // Beef, brisket, whole, separable lean and fat, trimmed to 0" fat, all grades, cooked, braised
  'Говяжья печень отварная': 168626, // Beef, variety meats and by-products, liver, cooked, braised
  'Говяжий язык отварной': 170598, // Beef, variety meats and by-products, tongue, cooked, simmered
  'Свинина, вырезка': 168312, // Pork, fresh, loin, tenderloin, separable lean and fat, raw
  'Свинина, корейка': 167818, // Pork, fresh, loin, whole, separable lean and fat, raw
  'Свинина, окорок': 168222, // Pork, fresh, leg (ham), whole, separable lean and fat, raw
  'Свинина, лопатка': 167843, // Pork, fresh, shoulder, whole, separable lean and fat, raw
  'Свинина, грудинка': 167812, // Pork, fresh, belly, raw
  'Свинина, фарш': 167902, // Pork, fresh, ground, raw
  'Свинина': 167888, // Pork, fresh, composite of trimmed retail cuts (leg, loin, shoulder, and spareribs), separable lean and fat, raw
  'Свинина постная': 168220, // Pork, fresh, composite of trimmed retail cuts (leg, loin, shoulder), separable lean only, raw
  'Свиные рёбрышки': 167853, // Pork, fresh, spareribs, separable lean and fat, raw
  'Свинина, вырезка запечённая': 167905, // Pork, fresh, loin, tenderloin, separable lean and fat, cooked, roasted
  'Свинина, корейка запечённая': 167821, // Pork, fresh, loin, whole, separable lean and fat, cooked, roasted
  'Свинина, окорок запечённый': 168223, // Pork, fresh, leg (ham), whole, separable lean and fat, cooked, roasted
  'Свинина, лопатка запечённая': 167844, // Pork, fresh, shoulder, whole, separable lean and fat, cooked, roasted
  'Свинина отварная': 168297, // Pork, fresh, composite of trimmed retail cuts (leg, loin, shoulder, and spareribs), separable lean and fat, cooked
  'Свинина постная отварная': 167855, // Pork, fresh, composite of trimmed retail cuts (leg, loin, and shoulder), separable lean only, cooked
  'Свинина, лопатка отварная': 168256, // Pork, fresh, shoulder, arm picnic, separable lean and fat, cooked, braised
  'Куриная грудка': 171077, // Chicken, broiler or fryers, breast, skinless, boneless, meat only, raw
  'Куриная грудка с кожей': 171474, // Chicken, broilers or fryers, breast, meat and skin, raw
  'Куриное бедро без кожи': 173627, // Chicken, broilers or fryers, dark meat, thigh, meat only, raw
  'Куриное бедро с кожей': 172385, // Chicken, broilers or fryers, thigh, meat and skin, raw
  'Куриная голень': 172373, // Chicken, broilers or fryers, drumstick, meat and skin, raw
  'Куриная голень без кожи': 173614, // Chicken, broilers or fryers, dark meat, drumstick, meat only, raw
  'Куриные крылья': 172390, // Chicken, broilers or fryers, wing, meat and skin, raw
  'Курица целиком': 171447, // Chicken, broilers or fryers, meat and skin, raw
  'Куриный фарш': 171116, // Chicken, ground, raw
  'Куриная печень': 171060, // Chicken, liver, all classes, raw
  'Куриные желудки': 171456, // Chicken, gizzard, all classes, raw
  'Куриные сердечки': 171458, // Chicken, heart, all classes, raw
  'Куриная грудка запечённая': 171477, // Chicken, broilers or fryers, breast, meat only, cooked, roasted
  'Куриная грудка запечённая с кожей': 171075, // Chicken, broilers or fryers, breast, meat and skin, cooked, roasted
  'Куриное бедро запечённое без кожи': 172388, // Chicken, broilers or fryers, thigh, meat only, cooked, roasted
  'Куриное бедро запечённое с кожей': 173625, // Chicken, broilers or fryers, thigh, meat and skin, cooked, roasted
  'Куриная голень запечённая': 173612, // Chicken, broilers or fryers, drumstick, meat and skin, cooked, roasted
  'Куриная голень запечённая без кожи': 172376, // Chicken, broilers or fryers, dark meat, drumstick, meat only, cooked, roasted
  'Куриные крылья запечённые': 173630, // Chicken, broilers or fryers, wing, meat and skin, cooked, roasted
  'Курица целиком запечённая': 171450, // Chicken, broilers or fryers, meat and skin, cooked, roasted
  'Куриная грудка отварная': 171478, // Chicken, broilers or fryers, breast, meat only, cooked, stewed
  'Куриная грудка отварная с кожей': 171076, // Chicken, broilers or fryers, breast, meat and skin, cooked, stewed
  'Курица целиком отварная': 171051, // Chicken, broilers or fryers, meat and skin, cooked, stewed
  'Куриное бедро отварное без кожи': 172389, // Chicken, broilers or fryers, thigh, meat only, cooked, stewed
  'Куриное бедро отварное с кожей': 173626, // Chicken, broilers or fryers, thigh, meat and skin, cooked, stewed
  'Куриная голень отварная': 173613, // Chicken, broilers or fryers, drumstick, meat and skin, cooked, stewed
  'Куриная голень отварная без кожи': 172377, // Chicken, broilers or fryers, drumstick, meat only, cooked, stewed
  'Куриные крылья отварные': 173631, // Chicken, broilers or fryers, wing, meat and skin, cooked, stewed
  'Куриная печень отварная': 171061, // Chicken, liver, all classes, cooked, simmered
  'Куриные желудки отварные': 171457, // Chicken, gizzard, all classes, cooked, simmered
  'Куриные сердечки отварные': 171059, // Chicken, heart, all classes, cooked, simmered
  'Индейка, филе': 174515, // Turkey, retail parts, breast, meat only, raw
  'Индейка, бедро': 174518, // Turkey, retail parts, thigh, meat only, raw
  'Индейка, филе с кожей': 171528, // Turkey, retail parts, breast, meat and skin, raw
  'Индейка, бедро с кожей': 171533, // Turkey, retail parts, thigh, meat and skin, raw
  'Индейка, фарш': 171505, // Turkey, Ground, raw
  'Утка целиком': 172408, // Duck, domesticated, meat and skin, raw
  'Утиное филе без кожи запечённое': 171511, // Duck, young duckling, domesticated, White Pekin, breast, meat only, boneless, cooked without skin, broiled
  'Утиное филе с кожей запечённое': 171510, // Duck, young duckling, domesticated, White Pekin, breast, meat and skin, boneless, cooked, roasted
  'Утиные ножки запечённые': 171112, // Duck, young duckling, domesticated, White Pekin, leg, meat and skin, bone in, cooked, roasted
  'Утка целиком запечённая': 172409, // Duck, domesticated, meat and skin, cooked, roasted
  'Индейка, филе запечённое': 174516, // Turkey, retail parts, breast, meat only, cooked, roasted
  'Индейка, бедро запечённое': 172877, // Turkey, retail parts, thigh, meat only, cooked, roasted
  'Индейка, филе запечённое с кожей': 171529, // Turkey, retail parts, breast, meat and skin, cooked, roasted
  'Индейка, бедро запечённое с кожей': 171137, // Turkey, retail parts, thigh, meat and skin, cooked, roasted
  'Утиные ножки отварные без кожи': 171113, // Duck, young duckling, domesticated, White Pekin, leg, meat only, bone in, cooked without skin, braised
  'Баранина, лопатка': 172553, // Lamb, shoulder, whole (arm and blade), separable lean and fat, trimmed to 1/8" fat, choice, raw
  'Баранина, нога': 174372, // Lamb, leg, whole (shank and sirloin), separable lean and fat, trimmed to 1/8" fat, choice, raw
  'Баранина, корейка': 172551, // Lamb, loin, separable lean and fat, trimmed to 1/8" fat, choice, raw
  'Баранина, фарш': 174370, // Lamb, ground, raw
  'Баранина': 172545, // Lamb, composite of trimmed retail cuts, separable lean and fat, trimmed to 1/8" fat, choice, raw
  'Бараньи рёбрышки': 174377, // Lamb, rib, separable lean and fat, trimmed to 1/8" fat, choice, raw
  'Каре ягнёнка': 174377, // Lamb, rib, separable lean and fat, trimmed to 1/8" fat, choice, raw
  'Баранина, лопатка запечённая': 174379, // Lamb, shoulder, whole (arm and blade), separable lean and fat, trimmed to 1/8" fat, choice, cooked, roasted
  'Баранина, нога запечённая': 174373, // Lamb, leg, whole (shank and sirloin), separable lean and fat, trimmed to 1/8" fat, choice, cooked, roasted
  'Баранина, корейка запечённая': 174376, // Lamb, loin, separable lean and fat, trimmed to 1/8" fat, choice, cooked, roasted
  'Баранина отварная': 172546, // Lamb, composite of trimmed retail cuts, separable lean and fat, trimmed to 1/8" fat, choice, cooked
  'Говядина тушёная': 170609, // Beef, composite of trimmed retail cuts, separable lean and fat, trimmed to 0" fat, all grades, cooked
  'Говядина, лопатка тушёная': 171224, // Beef, shoulder pot roast, boneless, separable lean and fat, trimmed to 0" fat, all grades, cooked, braised
  'Говяжья печень тушёная': 168626, // Beef, variety meats and by-products, liver, cooked, braised
  'Говяжий язык тушёный': 170598, // Beef, variety meats and by-products, tongue, cooked, simmered
  'Свинина тушёная': 168297, // Pork, fresh, composite of trimmed retail cuts (leg, loin, shoulder, and spareribs), separable lean and fat, cooked
  'Свинина, лопатка тушёная': 168256, // Pork, fresh, shoulder, arm picnic, separable lean and fat, cooked, braised
  'Баранина тушёная': 172546, // Lamb, composite of trimmed retail cuts, separable lean and fat, trimmed to 1/8" fat, choice, cooked
  'Баранина, лопатка тушёная': 172554, // Lamb, shoulder, whole (arm and blade), separable lean and fat, trimmed to 1/8" fat, choice, cooked, braised
  'Куриная печень тушёная': 171061, // Chicken, liver, all classes, cooked, simmered
  'Куриные желудки тушёные': 171457, // Chicken, gizzard, all classes, cooked, simmered
  'Куриные сердечки тушёные': 171059, // Chicken, heart, all classes, cooked, simmered
  'Куриное бедро тушёное без кожи': 172389, // Chicken, broilers or fryers, thigh, meat only, cooked, stewed
  'Куриное бедро тушёное с кожей': 173626, // Chicken, broilers or fryers, thigh, meat and skin, cooked, stewed
  'Куриная голень тушёная': 173613, // Chicken, broilers or fryers, drumstick, meat and skin, cooked, stewed
  'Куриная голень тушёная без кожи': 172377, // Chicken, broilers or fryers, drumstick, meat only, cooked, stewed
  'Курица целиком тушёная': 171051, // Chicken, broilers or fryers, meat and skin, cooked, stewed
  'Утиные ножки тушёные без кожи': 171113, // Duck, young duckling, domesticated, White Pekin, leg, meat only, bone in, cooked without skin, braised
  'Свиные рёбрышки на гриле': 169178, // Pork, fresh, spareribs, separable lean and fat, cooked, roasted
  'Куриные крылья на гриле': 173630, // Chicken, broilers or fryers, wing, meat and skin, cooked, roasted
  'Куриная голень на гриле': 173612, // Chicken, broilers or fryers, drumstick, meat and skin, cooked, roasted
  'Куриная голень на гриле без кожи': 172376, // Chicken, broilers or fryers, dark meat, drumstick, meat only, cooked, roasted
  'Курица-гриль': 171450, // Chicken, broilers or fryers, meat and skin, cooked, roasted
  'Утиные ножки на гриле': 171112, // Duck, young duckling, domesticated, White Pekin, leg, meat and skin, bone in, cooked, roasted
  'Каре ягнёнка на гриле': 174378, // Lamb, rib, separable lean and fat, trimmed to 1/8" fat, choice, cooked, broiled
  'Бараньи рёбрышки на гриле': 174378, // Lamb, rib, separable lean and fat, trimmed to 1/8" fat, choice, cooked, broiled
  'Стейк рибай': 172164, // Beef, rib eye steak, boneless, lip off, separable lean and fat, trimmed to 0" fat, all grades, cooked, grilled
  'Стейк стриплойн': 170239, // Beef, loin, top loin steak, boneless, lip off, separable lean and fat, trimmed to 0" fat, all grades, cooked, grilled
  'Стейк филе-миньон': 170237, // Beef, loin, tenderloin steak, boneless, separable lean and fat, trimmed to 0" fat, all grades, cooked, grilled
  'Стейк T-bone': 169464, // Beef, short loin, t-bone steak, separable lean and fat, trimmed to 0" fat, all grades, cooked, broiled
  'Стейк пиканья': 173061, // Beef, loin, top sirloin cap steak, boneless, separable lean and fat, trimmed to 1/8" fat, all grades, cooked, grilled
  'Стейк денвер': 170816, // Beef, chuck, under blade center steak, boneless, Denver Cut, separable lean and fat, trimmed to 0" fat, all grades, cooked, grilled
  'Стейк топ-блейд': 169479, // Beef, shoulder top blade steak, boneless, separable lean and fat, trimmed to 0" fat, all grades, cooked, grilled
  'Стейк скерт': 173397, // Beef, plate steak, boneless, outside skirt, separable lean and fat, trimmed to 0" fat, all grades, cooked, grilled
  'Стейк фланк': 168733, // Beef, flank, steak, separable lean and fat, trimmed to 0" fat, all grades, cooked, broiled
  'Колбаски свиные': 172934, // Pork sausage, link/patty, unprepared
  'Колбаски свиные на гриле': 174578, // Pork sausage, link/patty, cooked, pan-fried
  'Ветчина': 173864, // Ham, sliced, regular (approximately 11% fat)
  'Бекон': 168277, // Pork, cured, bacon, unprepared
  'Минтай': 173725, // Fish, pollock, Alaska, raw
  'Треска': 171955, // Fish, cod, Atlantic, raw
  'Хек': 173713, // Fish, whiting, mixed species, raw
  'Судак': 175128, // Fish, pike, walleye, raw
  'Камбала': 174196, // Fish, flatfish (flounder and sole species), raw
  'Тилапия': 175176, // Fish, tilapia, raw
  'Сибас': 175142, // Fish, sea bass, mixed species, raw
  'Тунец': 175159, // Fish, tuna, fresh, yellowfin, raw
  'Горбуша': 175138, // Fish, salmon, pink, raw
  'Кета': 173689, // Fish, salmon, chum, raw
  'Форель': 173717, // Fish, trout, rainbow, farmed, raw
  'Лосось': 175167, // Fish, salmon, Atlantic, farmed, raw
  'Сёмга': 175167, // Fish, salmon, Atlantic, farmed, raw
  'Щука': 173680, // Fish, pike, northern, raw
  'Сельдь': 175116, // Fish, herring, Atlantic, raw
  'Скумбрия': 175119, // Fish, mackerel, Atlantic, raw
  'Минтай запечённый': 173681, // Fish, pollock, Alaska, cooked, dry heat (may contain additives to retain moisture)
  'Треска запечённая': 171956, // Fish, cod, Atlantic, cooked, dry heat
  'Хек запечённый': 175161, // Fish, whiting, mixed species, cooked, dry heat
  'Судак запечённый': 171997, // Fish, pike, walleye, cooked, dry heat
  'Тилапия запечённая': 175177, // Fish, tilapia, cooked, dry heat
  'Сибас запечённый': 173694, // Fish, sea bass, mixed species, cooked, dry heat
  'Горбуша запечённая': 172001, // Fish, salmon, pink, cooked, dry heat
  'Форель запечённая': 173718, // Fish, trout, rainbow, farmed, cooked, dry heat
  'Лосось запечённый': 175168, // Fish, salmon, Atlantic, farmed, cooked, dry heat
  'Сёмга запечённая': 175168, // Fish, salmon, Atlantic, farmed, cooked, dry heat
  'Скумбрия запечённая': 175120, // Fish, mackerel, Atlantic, cooked, dry heat
  'Минтай отварной': 173726, // Fish, pollock, Alaska, cooked
  'Треска отварная': 175178, // Fish, cod, Pacific, cooked
  'Тунец консервированный в собственном соку': 171986, // Fish, tuna, light, canned in water, without salt, drained solids
  'Креветки': 175179, // Crustaceans, shrimp, raw
  'Кальмар': 174223, // Mollusks, squid, mixed species, raw
  'Мидии': 174216, // Mollusks, mussel, blue, raw
  'Осьминог': 174218, // Mollusks, octopus, common, raw
  'Гребешок': 174220, // Mollusks, scallop, mixed species, raw
  'Крабовое мясо': 175164, // Crustaceans, crab, alaska king, raw
  'Икра красная': 174188, // Fish, caviar, black and red, granular
  'Яйцо куриное': 171287, // Egg, whole, raw, fresh
  'Яйцо перепелиное': 172191, // Egg, quail, whole, fresh, raw
  'Молоко 2,5%': 171267, // Milk, reduced fat, fluid, 2% milkfat, with added vitamin A and vitamin D
  'Молоко 3,2%': 171265, // Milk, whole, 3.25% milkfat, with added vitamin D
  'Кефир 1%': 170904, // Kefir, lowfat, plain, LIFEWAY
  'Йогурт греческий 2%': 170903, // Yogurt, Greek, plain, lowfat
  'Сливки 20%': 170857, // Cream, fluid, light (coffee cream or table cream)
  'Масло сливочное 82,5%': 173430, // Butter, without salt
  'Сыр Гауда': 171241, // Cheese, gouda
  'Сыр Эдам': 173419, // Cheese, edam
  'Сыр Чеддер': 173414, // Cheese, cheddar (Includes foods for USDA's Food Distribution Program)
  'Пармезан': 170848, // Cheese, parmesan, hard
  'Моцарелла': 170845, // Cheese, mozzarella, whole milk
  'Сыр Фета': 173420, // Cheese, feta
  'Сыр Камамбер': 172178, // Cheese, camembert
  'Сыр Бри': 172177, // Cheese, brie
  'Сыр с голубой плесенью': 172175, // Cheese, blue
  'Сыр творожный': 173418, // Cheese, cream
  'Рис': 168877, // Rice, white, long-grain, regular, raw, enriched
  'Гречка': 170685, // Buckwheat groats, roasted, dry
  'Овсяные хлопья': 173904, // Cereals, oats, regular and quick, not fortified, dry
  'Булгур': 170688, // Bulgur, dry
  'Пшено': 169702, // Millet, raw
  'Перловка': 170284, // Barley, pearled, raw
  'Ячневая крупа': 170284, // Barley, pearled, raw
  'Кукурузная крупа': 171670, // Cereals, corn grits, yellow, regular and quick, unenriched, dry
  'Манка': 168933, // Semolina, unenriched
  'Кускус': 169699, // Couscous, dry
  'Киноа': 168874, // Quinoa, uncooked
  'Чечевица': 172420, // Lentils, raw
  'Чечевица красная': 174284, // Lentils, pink or red, raw
  'Нут': 173756, // Chickpeas (garbanzo beans, bengal gram), mature seeds, raw
  'Горох колотый': 172428, // Peas, green, split, mature seeds, raw
  'Фасоль красная': 173744, // Beans, kidney, red, mature seeds, raw
  'Фасоль белая': 175202, // Beans, white, mature seeds, raw
  'Рис варёный': 168878, // Rice, white, long-grain, regular, enriched, cooked
  'Макароны варёные': 169737, // Pasta, cooked, enriched, without added salt
  'Спагетти варёные': 169737, // Pasta, cooked, enriched, without added salt
  'Феттучини варёные': 169737, // Pasta, cooked, enriched, without added salt
  'Пенне варёные': 169737, // Pasta, cooked, enriched, without added salt
  'Фузилли варёные': 169737, // Pasta, cooked, enriched, without added salt
  'Вермишель варёная': 169737, // Pasta, cooked, enriched, without added salt
  'Лазанья, листы варёные': 169737, // Pasta, cooked, enriched, without added salt
  'Макароны цельнозерновые варёные': 168910, // Pasta, whole-wheat, cooked (Includes foods for USDA's Food Distribution Program)
  'Тальятелле яичные варёные': 169732, // Noodles, egg, enriched, cooked
  'Лапша яичная варёная': 169732, // Noodles, egg, enriched, cooked
  'Лапша для бешбармака варёная': 169732, // Noodles, egg, enriched, cooked
  'Лапша соба варёная': 168907, // Noodles, japanese, soba, cooked
  'Лапша рисовая варёная': 168914, // Rice noodles, cooked
  'Перловка варёная': 170285, // Barley, pearled, cooked
  'Пшено варёное': 168871, // Millet, cooked
  'Киноа варёная': 168917, // Quinoa, cooked
  'Кускус варёный': 169700, // Couscous, cooked
  'Чечевица варёная': 172421, // Lentils, mature seeds, cooked, boiled, without salt
  'Нут варёный': 173757, // Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled, without salt
  'Фасоль красная варёная': 175194, // Beans, kidney, red, mature seeds, cooked, boiled, without salt
  'Фасоль белая варёная': 175203, // Beans, white, mature seeds, cooked, boiled, without salt
  'Горох колотый варёный': 172429, // Peas, split, mature seeds, cooked, boiled, without salt
  'Чечевица красная варёная': 172421, // Lentils, mature seeds, cooked, boiled, without salt
  'Макароны': 169736, // Pasta, dry, enriched
  'Спагетти': 169736, // Pasta, dry, enriched
  'Феттучини': 169736, // Pasta, dry, enriched
  'Пенне': 169736, // Pasta, dry, enriched
  'Фузилли': 169736, // Pasta, dry, enriched
  'Вермишель': 169736, // Pasta, dry, enriched
  'Листы для лазаньи': 169736, // Pasta, dry, enriched
  'Макароны цельнозерновые': 169738, // Pasta, whole-wheat, dry (Includes foods for USDA's Food Distribution Program)
  'Тальятелле яичные': 169731, // Noodles, egg, dry, enriched
  'Лапша яичная': 169731, // Noodles, egg, dry, enriched
  'Лапша для бешбармака': 169731, // Noodles, egg, dry, enriched
  'Лапша соба': 168906, // Noodles, japanese, soba, dry
  'Лапша рисовая': 169742, // Rice noodles, dry
  'Фунчоза': 174258, // Noodles, chinese, cellophane or long rice (mung beans), dehydrated
  'Хлеб белый': 174924, // Bread, white, commercially prepared (includes soft bread crumbs)
  'Хлеб цельнозерновой': 172688, // Bread, whole-wheat, commercially prepared
  'Хлеб тостовый': 174924, // Bread, white, commercially prepared (includes soft bread crumbs)
  'Батон нарезной': 174924, // Bread, white, commercially prepared (includes soft bread crumbs)
  'Багет': 172675, // Bread, french or vienna (includes sourdough)
  'Чиабатта': 174913, // Bread, Italian
  'Булочка для бургера': 172796, // Rolls, hamburger or hotdog, plain
  'Булочка для хот-дога': 172796, // Rolls, hamburger or hotdog, plain
  'Пита': 174915, // Bread, pita, white, enriched
  'Тортилья пшеничная': 167535, // Tortillas, ready-to-bake or -fry, flour, shelf stable
  'Тесто слоёное бездрожжевое': 172790, // Puff pastry, frozen, ready-to-bake
  'Тесто фило': 172791, // Phyllo dough
  'Тесто для спринг-роллов и вонтонов': 172802, // Wonton wrappers (includes egg roll wrappers)
  'Картофель': 170026, // Potatoes, flesh and skin, raw
  'Картофель варёный': 170440, // Potatoes, boiled, cooked without skin, flesh, without salt
  'Картофель тушёный': 170440, // Potatoes, boiled, cooked without skin, flesh, without salt
  'Морковь тушёная': 170394, // Carrots, cooked, boiled, drained, without salt
  'Капуста белокочанная тушёная': 169976, // Cabbage, cooked, boiled, drained, without salt
  'Кабачок тушёный': 170488, // Squash, summer, all varieties, cooked, boiled, drained, without salt
  'Баклажан тушёный': 169229, // Eggplant, cooked, boiled, drained, without salt
  'Перец болгарский тушёный': 170110, // Peppers, sweet, red, cooked, boiled, drained, without salt
  'Тыква тушёная': 168449, // Pumpkin, cooked, boiled, drained, without salt
  'Фасоль стручковая тушёная': 169141, // Beans, snap, green, cooked, boiled, drained, without salt
  'Шампиньоны тушёные': 169252, // Mushrooms, white, cooked, boiled, drained, without salt
  'Морковь': 170393, // Carrots, raw
  'Свёкла': 169145, // Beets, raw
  'Лук репчатый': 170000, // Onions, raw
  'Лук зелёный': 170005, // Onions, spring or scallions (includes tops and bulb), raw
  'Чеснок': 169230, // Garlic, raw
  'Огурец': 168409, // Cucumber, with peel, raw
  'Помидор': 170457, // Tomatoes, red, ripe, raw, year round average
  'Перец болгарский': 170108, // Peppers, sweet, red, raw
  'Кабачок': 170487, // Squash, summer, all varieties, raw
  'Цукини': 169291, // Squash, summer, zucchini, includes skin, raw
  'Баклажан': 169228, // Eggplant, raw
  'Тыква': 168448, // Pumpkin, raw
  'Капуста белокочанная': 169975, // Cabbage, raw
  'Капуста краснокочанная': 169977, // Cabbage, red, raw
  'Капуста пекинская': 169979, // Cabbage, chinese (pe-tsai), raw
  'Капуста цветная': 169986, // Cauliflower, raw
  'Брокколи': 170379, // Broccoli, raw
  'Редис': 169276, // Radishes, raw
  'Репа': 170465, // Turnips, raw
  'Сельдерей корневой': 170400, // Celeriac, raw
  'Горошек консервированный': 170104, // Peas, green, canned, no salt added, drained solids
  'Фасоль стручковая': 169961, // Beans, snap, green, raw
  'Кукуруза консервированная': 169214, // Corn, sweet, yellow, canned, whole kernel, drained solids
  'Огурцы бочковые': 169379, // Pickles, cucumber, sour
  'Огурцы маринованные': 168558, // Pickles, cucumber, dill or kosher dill
  'Капуста квашеная': 169279, // Sauerkraut, canned, solids and liquids
  'Кимчи': 170392, // Cabbage, kimchi
  'Оливки зелёные': 169096, // Olives, pickled, canned or bottled, green
  'Маслины': 169094, // Olives, ripe, canned (small-extra large)
  'Мисо': 172442, // Miso
  'Темпе': 174272, // Tempeh
  'Салат листовой': 169249, // Lettuce, green leaf, raw
  'Салат айсберг': 169248, // Lettuce, iceberg (includes crisphead types), raw
  'Шпинат': 168462, // Spinach, raw
  'Щавель': 170076, // Dock, raw
  'Укроп': 172233, // Dill weed, fresh
  'Петрушка': 170416, // Parsley, fresh
  'Шампиньоны': 169251, // Mushrooms, white, raw
  'Шампиньоны консервированные': 169254, // Mushrooms, canned, drained solids
  'Вешенки': 168580, // Mushrooms, oyster, raw
  'Лисички': 168422, // Mushrooms, Chanterelle, raw
  'Яблоко': 171688, // Apples, raw, with skin (Includes foods for USDA's Food Distribution Program)
  'Груша': 169118, // Pears, raw
  'Айва': 168163, // Quinces, raw
  'Абрикос': 171697, // Apricots, raw
  'Персик': 169928, // Peaches, yellow, raw
  'Нектарин': 169914, // Nectarines, raw
  'Слива': 169949, // Plums, raw
  'Вишня': 173954, // Cherries, sour, red, raw
  'Черешня': 171719, // Cherries, sweet, raw
  'Виноград': 174683, // Grapes, red or green (European type, such as Thompson seedless), raw
  'Арбуз': 167765, // Watermelon, raw
  'Дыня': 169092, // Melons, cantaloupe, raw
  'Банан': 173944, // Bananas, raw
  'Хурма': 169941, // Persimmons, japanese, raw
  'Апельсин': 169097, // Oranges, raw, all commercial varieties
  'Мандарин': 169105, // Tangerines, (mandarin oranges), raw
  'Грейпфрут': 174673, // Grapefruit, raw, pink and red, all areas
  'Лимон': 167746, // Lemons, raw, without peel
  'Киви': 168153, // Kiwifruit, green, raw
  'Ананас': 169124, // Pineapple, raw, all varieties
  'Манго': 169910, // Mangos, raw
  'Авокадо': 171705, // Avocados, raw, all commercial varieties
  'Клубника': 167762, // Strawberries, raw
  'Малина': 167755, // Raspberries, raw
  'Смородина чёрная': 173963, // Currants, european black, raw
  'Смородина красная': 173964, // Currants, red and white, raw
  'Крыжовник': 173030, // Gooseberries, raw
  'Голубика': 171711, // Blueberries, raw
  'Клюква': 171722, // Cranberries, raw
  'Ежевика': 173946, // Blackberries, raw
  'Курага': 173941, // Apricots, dried, sulfured, uncooked
  'Изюм': 168165, // Raisins, dark, seedless (Includes foods for USDA's Food Distribution Program)
  'Чернослив': 168162, // Plums, dried (prunes), uncooked
  'Майонез 78%': 171009, // Salad dressing, mayonnaise, regular
  'Кетчуп': 168556, // Catsup
  'Томатная паста': 170459, // Tomato products, canned, paste, without salt added (Includes foods for USDA's Food Distribution Program)
  'Соус соевый': 174277, // Soy sauce made from soy and wheat (shoyu)
  'Соус сырный': 171191, // Sauce, cheese, ready-to-serve
  'Соус тысяча островов': 171402, // Salad dressing, thousand island, commercial, regular
  'Соус барбекю': 174523, // Sauce, barbecue
  'Соус терияки': 171167, // Sauce, teriyaki, ready-to-serve
  'Соус кисло-сладкий': 174066, // Sauce, sweet and sour, ready-to-serve
  'Соус тартар': 171826, // Sauce, tartar, ready-to-serve
  'Соус ранч': 173592, // Salad dressing, ranch dressing, regular
  'Соус цезарь': 169055, // Salad dressing, caesar dressing, regular
  'Соус блю чиз': 173562, // Salad dressing, blue or roquefort cheese dressing, commercial, regular
  'Соус медово-горчичный': 171043, // Salad dressing, honey mustard, regular
  'Соус шрирача': 171186, // Sauce, hot chile, sriracha
  'Соус табаско': 174528, // Sauce, ready-to-serve, pepper, TABASCO
  'Соус устричный': 174529, // Sauce, oyster, ready-to-serve
  'Соус рыбный': 174531, // Sauce, fish, ready-to-serve
  'Соус хойсин': 172886, // Sauce, hoisin, ready-to-serve
  'Соус сливовый': 172879, // Sauce, plum, ready-to-serve
  'Соус арахисовый': 174070, // Sauce, peanut, made from peanut butter, water, soy sauce
  'Соус сальса': 174524, // Sauce, salsa, ready-to-serve
  'Соус бешамель': 174525, // Sauce, homemade, white, medium
  'Соус вустерширский': 171610, // Sauce, worcestershire
  'Соус кунжутный': 171006, // Salad dressing, sesame seed dressing, regular
  'Соус песто': 171579, // Sauce, pesto, ready-to-serve, refrigerated
  'Соус маринара': 171192, // Sauce, pasta, spaghetti/marinara, ready-to-serve
  'Соус для пиццы': 172880, // Sauce, pizza, canned, ready-to-serve
  'Хрен столовый': 173472, // Horseradish, prepared
  'Заправка итальянская': 171019, // Salad dressing, italian dressing, commercial, regular
  'Заправка масло-уксус': 171417, // Salad dressing, home recipe, vinegar and oil
  'Грецкий орех': 170187, // Nuts, walnuts, english
  'Фундук': 170581, // Nuts, hazelnuts or filberts
  'Миндаль': 170567, // Nuts, almonds
  'Арахис': 172430, // Peanuts, all types, raw
  'Кешью': 170162, // Nuts, cashew nuts, raw
  'Фисташки': 170184, // Nuts, pistachio nuts, raw
  'Кедровые орехи': 170591, // Nuts, pine nuts, dried
  'Бразильский орех': 170569, // Nuts, brazilnuts, dried, unblanched
  'Пекан': 170182, // Nuts, pecans
  'Макадамия': 170178, // Nuts, macadamia nuts, raw
  'Семечки подсолнечника': 170562, // Seeds, sunflower seed kernels, dried
  'Тыквенные семечки': 170556, // Seeds, pumpkin and squash seed kernels, dried
  'Кунжут': 170150, // Seeds, sesame seeds, whole, dried
  'Масло растительное': 171025, // Oil, sunflower, linoleic, (approx. 65%)
  'Бульон говяжий': 172883, // Soup, stock, beef, home-prepared
  'Бульон овощной': 171583, // Soup, vegetable broth, ready to serve
  'Бульон из нежирной рыбы': 172885, // Soup, stock, fish, home-prepared
  'Чипсы картофельные': 169677, // Snacks, potato chips, plain, salted
  'Начос': 173143, // Tortilla chips, yellow, plain, salted
  'Сухарики': 172751, // Croutons, plain
  'Крекеры': 172746, // Crackers, saltines (includes oyster, soda, soup)
  'Попкорн солёный': 170247, // Snacks, popcorn, oil-popped, white popcorn, salt added
  'Семечки жареные': 170563, // Seeds, sunflower seed kernels, dry roasted, without salt
  'Арахис жареный солёный': 174261, // Peanuts, all types, oil-roasted, with salt
  'Snickers': 169589, // Candies, MARS SNACKFOOD US, SNICKERS Bar
  'Snickers Super': 169589, // Candies, MARS SNACKFOOD US, SNICKERS Bar
  'Twix': 168768, // Candies, MARS SNACKFOOD US, TWIX Caramel Cookie Bars
  'KitKat': 167992, // Candies, KIT KAT Wafer Bar
  'M&M\'s шоколадные': 169583, // Candies, MARS SNACKFOOD US, M&M's Milk Chocolate Candies
  'Skittles': 168843, // Candies, MARS SNACKFOOD US, SKITTLES Original Bite Size Candies
  'Сахар': 169655, // Sugars, granulated
  'Мёд': 169640, // Honey
  'Варенье': 169641, // Jams and preserves
  'Шоколад горький 70–85%': 170273, // Chocolate, dark, 70-85% cacao solids
  'Шоколад молочный': 167587, // Candies, milk chocolate
  'RC Cola': 174852, // Beverages, carbonated, cola, regular
  'Mirinda': 174854, // Beverages, carbonated, orange
  'Вода': 173647, // Beverages, water, tap, drinking
  'Tassay вода': 174158, // Water, bottled, generic
  'Асем Ай вода': 174158, // Water, bottled, generic
  'Сок апельсиновый': 169100, // Orange juice, chilled, includes from concentrate
  'Сок яблочный': 173933, // Apple juice, canned or bottled, unsweetened, without added ascorbic acid
  'Сок томатный': 170458, // Tomato juice, canned, with salt added
  'Кола': 174852, // Beverages, carbonated, cola, regular
  'Кола без сахара': 175099, // Beverages, carbonated, low calorie, cola or pepper-type, with aspartame, contains caffeine
  'Coca-Cola': 174852, // Beverages, carbonated, cola, regular
  'Coca-Cola Zero': 175099, // Beverages, carbonated, low calorie, cola or pepper-type, with aspartame, contains caffeine
  'Pepsi': 174852, // Beverages, carbonated, cola, regular
  'Pepsi Max': 175099, // Beverages, carbonated, low calorie, cola or pepper-type, with aspartame, contains caffeine
  'Dr Pepper': 173209, // Beverages, carbonated, pepper-type, contains caffeine
  'Sprite': 173206, // Beverages, carbonated, SPRITE, lemon-lime, without caffeine
  'Fanta': 174854, // Beverages, carbonated, orange
  '7Up': 173205, // Beverages, carbonated, lemon-lime soda, no caffeine
  'Пиво светлое': 168746, // Alcoholic beverage, beer, regular, all
  'Вино красное сухое': 173190, // Alcoholic beverage, wine, table, red
  'Вино белое сухое': 174837, // Alcoholic beverage, wine, table, white
  'Водка': 174818, // Alcoholic beverage, distilled, vodka, 80 proof
  'Коньяк': 174815, // Alcoholic beverage, distilled, all (gin, rum, vodka, whiskey) 80 proof
  'Виски': 174815, // Alcoholic beverage, distilled, all (gin, rum, vodka, whiskey) 80 proof
  'Ром': 174817, // Alcoholic beverage, distilled, rum, 80 proof
  'Джин': 174815, // Alcoholic beverage, distilled, all (gin, rum, vodka, whiskey) 80 proof
  'Текила': 174815, // Alcoholic beverage, distilled, all (gin, rum, vodka, whiskey) 80 proof
};

export const NO_USDA = {
  'Свинина, шея отварная': 'by design: CIS pork neck, fattier than US Boston butt',
  'Свинина, шея запечённая': 'by design: CIS pork neck, fattier than US Boston butt',
  'Свинина, шея': 'by design: CIS pork neck, fattier than US Boston butt',
  'Сидр': 'by design: dry cider, the only US cider is sweet',
  'Пиво безалкогольное': 'by design: CIS non-alcoholic beer, US malt beverage is sweeter',
  'Бульон куриный': 'by design: light broth, US home-prepared stock is fattier',
  'Пангасиус': 'by design: no pangasius in USDA SR Legacy (channel catfish is fattier); Russian label values of frozen fillet',
  'Пангасиус запечённый': 'estimate: raw pangasius with ~20% moisture loss on baking',
  'Бульон из жирной рыбы': 'estimate: fish stock 172885 with more fat for salmon, trout',
  'Крабовые палочки': 'by design: Russian crab sticks differ from US surimi',
  'Йогурт натуральный 3,2%': 'by design: Russian yogurt with more protein than US whole-milk yogurt',
  'Рикотта': 'by design: Russian ricotta label values, differs from US whole-milk ricotta',
  'Сливки 10%': 'by design: 10% cream, US half and half is 11.5%',
  'Сметана 15%': 'by design: Russian smetana, US reduced-fat sour cream is a different product',
  'Творог 5%': 'by design: Russian tvorog, US cottage cheese is a different product',
  'Творог 0%': 'by design: Russian tvorog, US cottage cheese is a different product',
  'Ячневая крупа варёная': 'by design: CIS kasha yield (thicker than USDA cooked)',
  'Манка варёная': 'by design: CIS kasha yield (thicker than USDA cooked)',
  'Кукурузная крупа варёная': 'by design: CIS kasha yield (thicker than USDA cooked)',
  'Овсянка на воде': 'by design: CIS kasha yield (thicker than USDA cooked)',
  'Булгур варёный': 'by design: CIS kasha yield (thicker than USDA cooked)',
  'Гречка варёная': 'by design: CIS kasha yield (thicker than USDA cooked)',
  'Халва подсолнечная': 'by design: sunflower halva, US halavah is sesame',
  'Хлебцы ржаные': 'by design: Russian rye crispbread differs from US rye wafers',
  'Хлеб ржано-пшеничный': 'by design: Russian rye-wheat bread, US rye bread is mostly wheat',
  'Хлеб ржаной': 'by design: Russian rye bread, US rye bread is mostly wheat',
  'Говядина, грудинка запечённая': 'USDA has brisket only braised, not roasted',
  'Говядина, вырезка отварная': 'no simmered/braised tenderloin in USDA',
  'Свиная рулька': 'no fresh pork hock in USDA (only pickled hocks)',
  'Свинина, вырезка отварная': 'no simmered/braised pork tenderloin in USDA',
  'Свинина, грудинка отварная': 'USDA has pork belly raw only',
  'Свиная рулька отварная': 'no fresh pork hock in USDA',
  'Колбаски куриные': 'no plain chicken sausage in SR Legacy (only mixed/Italian lower sodium)',
  'Утиное филе без кожи': 'no raw domestic duck breast in USDA (only wild or whole-carcass meat)',
  'Утиное филе с кожей': 'no raw duck breast with skin in USDA',
  'Утиные ножки': 'no raw duck leg in USDA',
  'Утиные ножки без кожи': 'no raw duck leg in USDA',
  'Утиные ножки запечённые без кожи': 'USDA duck leg without skin only braised',
  'Индейка, филе отварное': 'USDA turkey has no stewed/simmered cuts',
  'Индейка, бедро отварное': 'USDA turkey has no stewed/simmered cuts',
  'Индейка, филе отварное с кожей': 'USDA turkey has no stewed/simmered cuts',
  'Индейка, бедро отварное с кожей': 'USDA turkey has no stewed/simmered cuts',
  'Утиное филе без кожи отварное': 'no boiled/braised duck breast in USDA',
  'Утиное филе с кожей отварное': 'no boiled/braised duck breast in USDA',
  'Утиные ножки отварные': 'USDA duck leg with skin only roasted',
  'Свиная рулька тушёная': 'no fresh pork hock in USDA',
  'Индейка, бедро тушёное': 'USDA turkey has no stewed/braised cuts',
  'Индейка, бедро тушёное с кожей': 'USDA turkey has no stewed/braised cuts',
  'Утиные ножки тушёные': 'USDA duck leg with skin only roasted',
  'Шашлык из свинины, шея': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из свинины, корейка': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из свинины, вырезка': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из свинины, лопатка': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из свинины, окорок': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из свинины, грудинка': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из куриного бедра без кожи': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из куриного бедра с кожей': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из куриной грудки': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из куриной грудки с кожей': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Куриные сердечки на гриле': 'USDA chicken heart only raw/simmered; skewered like shashlik',
  'Шашлык из индейки, филе': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из индейки, бедро': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из индейки, филе с кожей': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из индейки, бедро с кожей': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из утиного филе без кожи': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из утиного филе с кожей': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Утиные ножки на гриле без кожи': 'USDA duck leg without skin only braised',
  'Шашлык из баранины': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из говядины, вырезка': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из говядины, лопатка': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Шашлык из телятины': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Говяжьи рёбра на гриле': 'USDA beef ribs only braised/roasted whole rib, no grilled ribs',
  'Люля-кебаб из баранины': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Люля-кебаб из говядины': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Люля-кебаб из свинины и говядины': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Люля-кебаб из курицы': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Адана-кебаб': 'shashlik/kebab: marinated, mixed — skipped by rule',
  'Колбаски куриные на гриле': 'no plain chicken sausage in SR Legacy',
  'Колбаса Докторская': 'Russian GOST sausage, no USDA equivalent (bologna differs)',
  'Сосиски молочные': 'Russian GOST sausage, no USDA equivalent',
  'Сервелат варёно-копчёный': 'CIS cooked-smoked cervelat differs from US Thuringer/summer sausage',
  'Казы': 'CIS regional food',
  'Шужук': 'CIS regional food',
  'Жая': 'CIS regional food',
  'Карта': 'CIS regional food',
  'Казы отварные': 'CIS regional food',
  'Шужук отварной': 'CIS regional food',
  'Жая отварная': 'CIS regional food',
  'Карта отварная': 'CIS regional food',
  'Дорадо': 'no gilthead sea bream in SR Legacy',
  'Сельдь солёная': 'no salted herring (only pickled with sugar / kippered)',
  'Хек отварной': 'no hake/whiting moist heat',
  'Судак отварной': 'no walleye moist heat',
  'Щука отварная': 'no pike moist heat',
  'Горбуша отварная': 'no pink salmon moist heat',
  'Шпроты в масле': 'no canned sprats',
  'Сельдь в масле': 'no herring fillet in oil',
  'Творог 9%': 'no cottage cheese near 9% fat',
  'Кефир 2,5%': 'only lowfat (1%) kefir in SR',
  'Кефир 3,2%': 'only lowfat (1%) kefir in SR',
  'Ряженка 2,5%': 'CIS product',
  'Ряженка 4%': 'CIS product',
  'Сметана 25%': 'no sour cream near 25% (regular is 19%)',
  'Творожная масса сладкая': 'CIS product',
  'Кумыс': 'regional product',
  'Шубат': 'regional product',
  'Айран 2%': 'regional product',
  'Сюзьма': 'regional product',
  'Курт': 'regional product',
  'Иримшик': 'regional product',
  'Масло сливочное 72,5%': 'no butter near 72.5% fat',
  'Сыр твёрдый': 'generic, no single equivalent',
  'Сыр Российский': 'Russian-only cheese',
  'Сыр Пошехонский': 'Russian-only cheese',
  'Сыр Маасдам': 'no Maasdam in SR',
  'Сыр Сулугуни': 'Russian-only cheese',
  'Сыр Адыгейский': 'Russian-only cheese',
  'Брынза': 'CIS brined cheese, differs from feta',
  'Маскарпоне': 'no mascarpone in SR',
  'Сыр косичка копчёный': 'CIS smoked string cheese',
  'Фунчоза варёная': 'USDA has only dehydrated cellophane noodles',
  'Хлеб Бородинский': 'CIS-specific rye bread (pumpernickel differs)',
  'Хлеб отрубной': 'no wheat-bran bread in SR Legacy (only oat/rice bran)',
  'Лаваш тонкий': 'no lavash in SR Legacy; pita is a different leavened bread',
  'Соус бургерный': 'recipe from USDA ingredients: no such sauce in SR Legacy',
  'Соус чесночный': 'recipe from USDA ingredients: no such sauce in SR Legacy',
  'Соус болоньезе': 'recipe from USDA ingredients: no such sauce in SR Legacy',
  'Соус альфредо': 'recipe from USDA ingredients: no such sauce in SR Legacy',
  'Соус карбонара': 'recipe from USDA ingredients: no such sauce in SR Legacy',
  'Соус дзадзики': 'recipe from USDA ingredients: no such sauce in SR Legacy',
  'Тесто пельменное': 'recipe from USDA ingredients: no such raw dough in SR Legacy',
  'Тесто дрожжевое постное': 'recipe from USDA ingredients: no such raw dough in SR Legacy',
  'Тесто для пиццы': 'recipe from USDA ingredients: no such raw dough in SR Legacy',
  'Тесто дрожжевое сдобное': 'recipe from USDA ingredients: no such raw dough in SR Legacy',
  'Тесто слоёное дрожжевое': 'recipe from USDA ingredients: no such raw dough in SR Legacy',
  'Тесто песочное': 'recipe from USDA ingredients: no such raw dough in SR Legacy',
  'Тесто заварное': 'recipe from USDA ingredients: no such raw dough in SR Legacy',
  'Тесто бисквитное': 'recipe from USDA ingredients: no such raw dough in SR Legacy',
  'Тесто блинное': 'recipe from USDA ingredients: no such raw dough in SR Legacy',
  'Тесто чебуречное': 'recipe from USDA ingredients: no such raw dough in SR Legacy',
  'Редька': 'black radish not in SR Legacy (only red/oriental radishes)',
  'Помидоры солёные': 'no salted tomatoes in SR Legacy',
  'Помидоры маринованные': 'no pickled tomatoes in SR Legacy',
  'Морковь по-корейски': 'CIS salad, no equivalent',
  'Яблоки мочёные': 'no equivalent',
  'Чеснок маринованный': 'no equivalent',
  'Черемша маринованная': 'no equivalent',
  'Опята маринованные': 'no equivalent',
  'Маслята маринованные': 'no equivalent',
  'Белые грибы': 'porcini not in SR Legacy',
  'Подберёзовики': 'not in SR Legacy',
  'Подосиновики': 'not in SR Legacy',
  'Опята': 'not in SR Legacy',
  'Маслята': 'not in SR Legacy',
  'Сыроежки': 'not in SR Legacy',
  'Грузди': 'not in SR Legacy',
  'Алыча': 'cherry plum not in SR Legacy',
  'Черника': 'bilberry not in SR Legacy (blueberry is a different berry)',
  'Брусника': 'lingonberry not in SR Legacy',
  'Облепиха': 'sea buckthorn not in SR Legacy',
  'Майонез 15%': 'no mayonnaise near 15% fat',
  'Майонез 30%': 'no mayonnaise near 30% fat',
  'Майонез 50%': 'no mayonnaise near 50% fat',
  'Майонез 67%': 'no mayonnaise near 67% fat (regular is 75%)',
  'Бешбармак': 'CIS dish',
  'Плов': 'CIS dish',
  'Лагман': 'CIS dish',
  'Манты': 'CIS dish',
  'Самса с мясом': 'CIS bakery',
  'Баурсаки': 'CIS bakery',
  'Куырдак': 'CIS dish',
  'Пельмени варёные': 'CIS dish, no equivalent',
  'Вареники с картофелем': 'CIS dish (pierogi absent)',
  'Вареники с творогом': 'CIS dish',
  'Чебурек': 'CIS bakery',
  'Беляш': 'CIS bakery',
  'Шаурма с курицей': 'ready meal, no equivalent',
  'Борщ': 'CIS dish',
  'Солянка мясная': 'CIS dish',
  'Салат оливье': 'CIS dish',
  'Винегрет': 'CIS dish',
  'Сырники': 'CIS dish',
  'Блины': 'thin crepes; US pancakes are leavened (close numbers to Pancakes, plain, from recipe 175009)',
  'Котлета домашняя жареная': 'CIS dish (mixed mince with bread)',
  'Голубцы': 'CIS dish',
  'Чак-чак': 'CIS sweet, no equivalent',
  'Талкан': 'regional (roasted grain flour), no equivalent',
  'Кальмар сушёный': 'no dried squid in SR Legacy',
  'Вобла вяленая': 'no dried roach in SR Legacy',
  'Мясные чипсы': 'beef jerky in SR is chopped and formed, different product',
  'Mars Max': 'EU Mars differs from US MARS (almond) bar',
  'Bounty': 'not in SR Legacy',
  'Milky Way 1+1': 'EU Milky Way differs from US MILKY WAY bar',
  'Kinder Chocolate': 'branded/CIS product, not in SR Legacy',
  'Kinder Bueno': 'branded/CIS product, not in SR Legacy',
  'Печенье Oreo': 'Oreo cookie not in SR Legacy (only crumb topping)',
  'Raffaello': 'branded/CIS product, not in SR Legacy',
  'Ferrero Rocher': 'branded/CIS product, not in SR Legacy',
  'Toffifee': 'branded/CIS product, not in SR Legacy',
  'Nutella': 'not in SR Legacy',
  'Lotte Choco Pie': 'branded/CIS product, not in SR Legacy',
  'Alpen Gold молочный': 'branded/CIS product, not in SR Legacy',
  'Чупа-Чупс': 'branded/CIS product, not in SR Legacy',
  'Мишка косолапый': 'branded/CIS product, not in SR Legacy',
  'Белочка': 'branded/CIS product, not in SR Legacy',
  'Птичье молоко': 'branded/CIS product, not in SR Legacy',
  'Коровка': 'branded/CIS product, not in SR Legacy',
  'Батончики Рот Фронт': 'branded/CIS product, not in SR Legacy',
  'Красная шапочка': 'branded/CIS product, not in SR Legacy',
  'Грильяж': 'CIS sweet, no equivalent',
  'Зефир': 'zefir is not marshmallow',
  'Пастила': 'CIS sweet, no equivalent',
  'Мармелад': 'Russian marmelad, no exact equivalent',
  'Рахат шоколад «Казахстанский»': 'branded/CIS product, not in SR Legacy',
  'Рахат конфеты «Маска»': 'branded/CIS product, not in SR Legacy',
  'Рахат конфеты «Ласточка»': 'branded/CIS product, not in SR Legacy',
  'Баян Сулу конфеты «Мишка косолапый»': 'branded/CIS product, not in SR Legacy',
  'Баян Сулу конфеты «Ананасные»': 'branded/CIS product, not in SR Legacy',
  'Алёнка шоколад молочный': 'branded/CIS product, not in SR Legacy',
  'Россия — щедрая душа, шоколад молочный': 'branded/CIS product, not in SR Legacy',
  'Юбилейное печенье традиционное': 'branded',
  'Барни бисквит с молочной начинкой': 'branded',
  'Яшкино рулет бисквитный с варёной сгущёнкой': 'branded',
  'Доширак, говядина': 'branded (close to Soup, ramen noodle, beef flavor, dry 171614)',
  'Роллтон, вермишель с курицей': 'branded',
  'Роллтон, вермишель с говядиной': 'branded',
  'Роллтон, вермишель камчатский краб': 'branded',
  'Роллтон, лапша куриная по-домашнему, пачка': 'branded',
  'Роллтон, лапша говядина по-домашнему, пачка': 'branded',
  'Роллтон, лапша куриная по-домашнему, лоток': 'branded',
  'Роллтон, лапша с говядиной по-домашнему, лоток': 'branded',
  'Роллтон, лапша камчатский краб, лоток': 'branded',
  'Роллтон, лапша с курицей, стакан': 'branded',
  'Роллтон, лапша с говядиной, стакан': 'branded',
  'Роллтон, лапша сливочная 4 сыра': 'branded',
  'Роллтон, лапша сливочная с грибами': 'branded',
  'Бигбон, курица и соус сальса': 'branded',
  'Бигбон, говядина и томатный соус с базиликом': 'branded',
  'Бигбон, курица и соус карри': 'branded',
  'Бигбон MAX, курица с пряным соусом': 'branded',
  'Бигбон MAX, говядина': 'branded',
  'Бигбон WOK, острая говядина по-китайски': 'branded',
  'Бигбон WOK, курица терияки': 'branded',
  'Бигбон WOK, ми горенг': 'branded',
  'Бигбон рамен мисо': 'branded',
  'Бигбон рамен сёю': 'branded',
  'Бигбон Discovery, рисовая лапша том ям': 'branded',
  'Бигбон Discovery, сальса по-мексикански с курицей': 'branded',
  'Агуша творог фруктовый 3,9%': 'branded',
  'Растишка творог клубничный 3,5%': 'branded',
  'Активиа йогурт питьевой 2%': 'branded',
  'Чудо йогурт питьевой 2,4%': 'branded',
  'Б.Ю. Александров сырок глазированный 26%': 'branded',
  'Простоквашино творог мягкий 5%': 'branded',
  'Lay\'s чипсы с солью': 'branded, not in SR',
  'Pringles Original': 'branded, not in SR',
  'Doritos сыр начо': 'branded, not in SR',
  'Cheetos сыр': 'branded, not in SR',
  'Кириешки сухарики ржаные': 'branded',
  'Хрусteam сухарики багет': 'branded',
  'Piala Ice Tea, чёрный чай с персиком': 'branded sweetened peach tea, only diet peach tea in SR Legacy',
  'Bombbar батончик, Солёная карамель': 'branded: manufacturer label',
  'Bombbar батончик, Двойной шоколад': 'branded: manufacturer label',
  'Bombbar батончик, Шоколад-фундук': 'branded: manufacturer label',
  'Bombbar батончик, Печенье-крем': 'branded: manufacturer label',
  'Bombbar батончик, Кокос': 'branded: manufacturer label',
  'Bombbar батончик, Клубника': 'branded: manufacturer label',
  'Bombbar в шоколаде, Фундучное пралине': 'branded: manufacturer label',
  'Bombbar в шоколаде, Шоколадный брауни': 'branded: manufacturer label',
  'Bombbar в шоколаде, Кокосовый торт': 'branded: manufacturer label',
  'Bombbar протеиновое печенье, Шоколад': 'branded: manufacturer label',
  'Bombbar низкокалорийное печенье, Печенье-крем': 'branded: manufacturer label',
  'Bombbar низкокалорийное печенье, Шоколадный брауни': 'branded: manufacturer label',
  'Bombbar протеиновый панкейк, Шоколадный крем': 'branded: manufacturer label',
  'Bombbar топпинг, Шоколадный пудинг': 'branded: manufacturer label',
  'Bombbar топпинг, Клубничный': 'branded: manufacturer label',
  'Bombbar сывороточный протеин, Шоколад': 'branded: manufacturer label',
  'Bombbar сывороточный протеин, Банан-манго': 'branded: manufacturer label',
  'Bombbar сывороточный протеин, Малиновое печенье': 'branded: manufacturer label',
  'Bombbar сывороточный протеин, Клубника со сливками': 'branded: manufacturer label',
  'Bombbar сывороточный протеин, Ванильный пломбир': 'branded: manufacturer label',
  'Bombbar сывороточный протеин, Фисташковое мороженое': 'branded: manufacturer label',
  'Bombbar сывороточный протеин, Тирамису': 'branded: manufacturer label',
  'Bombbar сывороточный протеин, Крем-брюле': 'branded: manufacturer label',
  'Bombbar сывороточный протеин, без вкуса': 'branded: manufacturer label',
  'Bombbar протеин изолят, Клубничное мороженое': 'branded: manufacturer label',
  'Bombbar протеин изолят, Ванильно-сливочный': 'branded: manufacturer label',
  'Bombbar протеин изолят, Шоколадно-сливочный': 'branded: manufacturer label',
  'Bombbar казеиновый протеин, Ванильный милкшейк': 'branded: manufacturer label',
  'Bombbar казеиновый протеин, Клубничный милкшейк': 'branded: manufacturer label',
  'Bombbar казеиновый протеин, Манго-маракуйя': 'branded: manufacturer label',
  'Bombbar казеиновый протеин, Моккачино': 'branded: manufacturer label',
  'Bombbar казеиновый протеин, Шоколадный милкшейк': 'branded: manufacturer label',
  'Bombbar многокомпонентный протеин': 'branded: manufacturer label',
  'Bombbar сывороточный протеин, Карамельный раф': 'branded: manufacturer label',
  'Bombbar сывороточный протеин, Латте макиато': 'branded: manufacturer label',
  'Bombbar сывороточный протеин, Персик-матча': 'branded: manufacturer label',
  'Snaq Fabriq батончик в шоколаде, Кокос': 'branded: manufacturer label',
  'Snaq Fabriq Qwikler, Нуга с арахисом': 'branded: manufacturer label',
  'Snaq Fabriq Qwikler, Ореховое пралине': 'branded: manufacturer label',
  'Snaq Fabriq Qwikler, Трюфель': 'branded: manufacturer label',
  'Snaq Fabriq Snaqer, Арахис с фисташкой': 'branded: manufacturer label',
  'Snaq Fabriq Snaqer Stick, Арахис-карамель': 'branded: manufacturer label',
  'Snaq Fabriq Snaqfer вафли, Фундучный крем': 'branded: manufacturer label',
  'Snaq Fabriq вафельный батончик, Молочно-ореховая паста': 'branded: manufacturer label',
  'Snaq Fabriq Milky шоколад без сахара': 'branded: manufacturer label',
  'Snaq Fabriq Milky шоколад с фундуком': 'branded: manufacturer label',
  'Snaq Fabriq Snaqy, Сливочная начинка': 'branded: manufacturer label',
  'Snaq Fabriq паста молочно-ореховая': 'branded: manufacturer label',
  'Snaq Fabriq паста шоколадно-ореховая': 'branded: manufacturer label',
  'Snaq Fabriq панкейк, Нежный шоколад': 'branded: manufacturer label',
  'Snaq Fabriq печенье в шоколаде, Арахис-изюм-карамель': 'branded: manufacturer label',
  'Snaq Fabriq Cookie Nuts, Шоколад с фундуком': 'branded: manufacturer label',
  'Snaq Fabriq батончик-мюсли, Клюква': 'branded: manufacturer label',
  'Квас': 'no equivalent',
  'Mountain Dew': 'not in SR Legacy',
  'Пиво тёмное': 'no dark beer in SR Legacy',
  'Вино полусладкое': 'no semi-sweet wine (only dessert sweet)',
  'Шампанское брют': 'no sparkling wine in SR Legacy',
  'Шампанское полусладкое': 'no sparkling wine in SR Legacy',
  'От Розумовича Колбаса Premium в синюге вареная': 'branded: manufacturer label',
  'От Розумовича «Балтийская» п/к': 'branded: manufacturer label',
  'От Розумовича Австрийская с/к': 'branded: manufacturer label',
  'От Розумовича Аппетитная п/к': 'branded: manufacturer label',
  'От Розумовича Ароматная п/к': 'branded: manufacturer label',
  'От Розумовича Банкетная п/к': 'branded: manufacturer label',
  'От Розумовича Баранья п/к': 'branded: manufacturer label',
  'От Розумовича Барселона с/к': 'branded: manufacturer label',
  'От Розумовича Батырская п/к': 'branded: manufacturer label',
  'От Розумовича Бедро куриное в маринаде': 'branded: manufacturer label',
  'От Розумовича Бедро цыпленка-бройлера': 'branded: manufacturer label',
  'От Розумовича Бедрышко «Москворецкое»': 'branded: manufacturer label',
  'От Розумовича Бекон Любимый': 'branded: manufacturer label',
  'От Розумовича Бистро': 'branded: manufacturer label',
  'От Розумовича Брауншвейгская с/к': 'branded: manufacturer label',
  'От Розумовича Вареники «С картофелем и грибами»': 'branded: manufacturer label',
  'От Розумовича Вареники «С картофелем»': 'branded: manufacturer label',
  'От Розумовича Варшавская с чесночком п/к': 'branded: manufacturer label',
  'От Розумовича Венская салями': 'branded: manufacturer label',
  'От Розумовича Ветчина «Банкетная»': 'branded: manufacturer label',
  'От Розумовича Ветчина «Нежная»': 'branded: manufacturer label',
  'От Розумовича Ветчина Говяжья': 'branded: manufacturer label',
  'От Розумовича Ветчина из курицы': 'branded: manufacturer label',
  'От Розумовича Ветчина Фитнес': 'branded: manufacturer label',
  'От Розумовича Восточная вареная': 'branded: manufacturer label',
  'От Розумовича Восточная п/к': 'branded: manufacturer label',
  'От Розумовича Говядина Деликатесная копчено-вареная': 'branded: manufacturer label',
  'От Розумовича Говяжья с/к': 'branded: manufacturer label',
  'От Розумовича Голень «Аппетитная»': 'branded: manufacturer label',
  'От Розумовича Голень курицы в маринаде': 'branded: manufacturer label',
  'От Розумовича Голень цыпленка-бройлера': 'branded: manufacturer label',
  'От Розумовича ГОСТ Докторская вареная': 'branded: manufacturer label',
  'От Розумовича ГОСТ Краковская п/к': 'branded: manufacturer label',
  'От Розумовича ГОСТовская вареная': 'branded: manufacturer label',
  'От Розумовича Грудка Забава': 'branded: manufacturer label',
  'От Розумовича Грудка цыпленка-бройлера': 'branded: manufacturer label',
  'От Розумовича Деревенская жареная п/к': 'branded: manufacturer label',
  'От Розумовича Зельц «Особый»': 'branded: manufacturer label',
  'От Розумовича Кабаноси с сыром': 'branded: manufacturer label',
  'От Розумовича Кабаноси с сыром в куттизине': 'branded: manufacturer label',
  'От Розумовича Карбонад столичный копчено-вареный': 'branded: manufacturer label',
  'От Розумовича Карпатская п/к': 'branded: manufacturer label',
  'От Розумовича Карпаччо из мяса птицы': 'branded: manufacturer label',
  'От Розумовича Киевская с чесноком п/к': 'branded: manufacturer label',
  'От Розумовича Колбаса Premium вареная': 'branded: manufacturer label',
  'От Розумовича Колбаса «Говяжья» с/к, нарезка': 'branded: manufacturer label',
  'От Розумовича Колбаса из конины Premium': 'branded: manufacturer label',
  'От Розумовича Колбаса из конины н/о': 'branded: manufacturer label',
  'От Розумовича Колбаса с говядиной': 'branded: manufacturer label',
  'От Розумовича Колбаски «Рубленые»': 'branded: manufacturer label',
  'От Розумовича Колбаски полукопченые «Керемет»': 'branded: manufacturer label',
  'От Розумовича Колбаски походные': 'branded: manufacturer label',
  'От Розумовича Колбаски ТАУЫҚноси': 'branded: manufacturer label',
  'От Розумовича Конина Батыр копчено-вареная': 'branded: manufacturer label',
  'От Розумовича Конская с/к': 'branded: manufacturer label',
  'От Розумовича Котлеты «Бабушкины»': 'branded: manufacturer label',
  'От Розумовича Кралька п/к': 'branded: manufacturer label',
  'От Розумовича Крылышки Ароматные': 'branded: manufacturer label',
  'От Розумовича Крылышки куриные в маринаде': 'branded: manufacturer label',
  'От Розумовича Крылья куриные в лотках': 'branded: manufacturer label',
  'От Розумовича Купаты «Степные»': 'branded: manufacturer label',
  'От Розумовича Лакомка п/к': 'branded: manufacturer label',
  'От Розумовича Ливер «Крестьянский»': 'branded: manufacturer label',
  'От Розумовича Любительская Premium': 'branded: manufacturer label',
  'От Розумовича Люкс': 'branded: manufacturer label',
  'От Розумовича Люкс из говядины': 'branded: manufacturer label',
  'От Розумовича Люкс из говядины с сыром': 'branded: manufacturer label',
  'От Розумовича Люкс с сыром': 'branded: manufacturer label',
  'От Розумовича Мадера п/к': 'branded: manufacturer label',
  'От Розумовича Манты «Домашние с тыквой»': 'branded: manufacturer label',
  'От Розумовича Манты из говядины': 'branded: manufacturer label',
  'От Розумовича Московская п/к': 'branded: manufacturer label',
  'От Розумовича Мусульманская вареная': 'branded: manufacturer label',
  'От Розумовича Мусульманская п/к': 'branded: manufacturer label',
  'От Розумовича Мюнхенские': 'branded: manufacturer label',
  'От Розумовича Мясное трио': 'branded: manufacturer label',
  'От Розумовича Мясной коктейль': 'branded: manufacturer label',
  'От Розумовича Окорок Столичный': 'branded: manufacturer label',
  'От Розумовича Оригинальная вареная': 'branded: manufacturer label',
  'От Розумовича Особая вареная': 'branded: manufacturer label',
  'От Розумовича Особая со шпиком': 'branded: manufacturer label',
  'От Розумовича Охотничьи': 'branded: manufacturer label',
  'От Розумовича Паштет «Венский»': 'branded: manufacturer label',
  'От Розумовича Пельмени «Восточные»': 'branded: manufacturer label',
  'От Розумовича Пельмени «Домашние»': 'branded: manufacturer label',
  'От Розумовича Пельмени «Кустанайские»': 'branded: manufacturer label',
  'От Розумовича Пельмени «Лакомка»': 'branded: manufacturer label',
  'От Розумовича Пельмени «Пяньси»': 'branded: manufacturer label',
  'От Розумовича Пельмени из говядины': 'branded: manufacturer label',
  'От Розумовича Пепперони': 'branded: manufacturer label',
  'От Розумовича Пепперони, нарезка': 'branded: manufacturer label',
  'От Розумовича Печеночная вареная': 'branded: manufacturer label',
  'От Розумовича Печень цыпленка-бройлера': 'branded: manufacturer label',
  'От Розумовича Полукопченая с чесночком п/к': 'branded: manufacturer label',
  'От Розумовича Походная п/к': 'branded: manufacturer label',
  'От Розумовича Преображенская с/к': 'branded: manufacturer label',
  'От Розумовича Романовская п/к': 'branded: manufacturer label',
  'От Розумовича Ромштекс сытный': 'branded: manufacturer label',
  'От Розумовича Рубленая п/к': 'branded: manufacturer label',
  'От Розумовича Рулет из мяса птицы в обсыпке': 'branded: manufacturer label',
  'От Розумовича Рулет Оригинальный': 'branded: manufacturer label',
  'От Розумовича Рулет по-домашнему с паприкой': 'branded: manufacturer label',
  'От Розумовича Рулет по-домашнему с чесноком': 'branded: manufacturer label',
  'От Розумовича Сабля классическая н/о': 'branded: manufacturer label',
  'От Розумовича Сало по-домашнему': 'branded: manufacturer label',
  'От Розумовича Салями': 'branded: manufacturer label',
  'От Розумовича Сардельки мусульманские классические': 'branded: manufacturer label',
  'От Розумовича Сардельки с сыром': 'branded: manufacturer label',
  'От Розумовича Сардельки сочные': 'branded: manufacturer label',
  'От Розумовича Свиные ребрышки пикантные': 'branded: manufacturer label',
  'От Розумовича Сервелат «Австрийский»': 'branded: manufacturer label',
  'От Розумовича Сервелат «Баварский»': 'branded: manufacturer label',
  'От Розумовича Сервелат «Киевский»': 'branded: manufacturer label',
  'От Розумовича Сервелат «Мусульманский»': 'branded: manufacturer label',
  'От Розумовича Сервелат «Роскошь»': 'branded: manufacturer label',
  'От Розумовича Сервелат «Тирольский»': 'branded: manufacturer label',
  'От Розумовича Сервелат «Финский»': 'branded: manufacturer label',
  'От Розумовича Сервелат «Фирменный»': 'branded: manufacturer label',
  'От Розумовича Сервелат Бородинский': 'branded: manufacturer label',
  'От Розумовича Сервелат Венский': 'branded: manufacturer label',
  'От Розумовича Сервелат Деликатесный': 'branded: manufacturer label',
  'От Розумовича Сервелат Европейский': 'branded: manufacturer label',
  'От Розумовича Сервелат Зернистый': 'branded: manufacturer label',
  'От Розумовича Сервелат Кустанайский': 'branded: manufacturer label',
  'От Розумовича Сервелат по-татарски': 'branded: manufacturer label',
  'От Розумовича Сервелат Рамазан': 'branded: manufacturer label',
  'От Розумовича Сердце куриное': 'branded: manufacturer label',
  'От Розумовича Сливочная вареная': 'branded: manufacturer label',
  'От Розумовича Слойка печеночная': 'branded: manufacturer label',
  'От Розумовича Сосиски «Лакомка»': 'branded: manufacturer label',
  'От Розумовича Сосиски «Мусульманские классические»': 'branded: manufacturer label',
  'От Розумовича Сосиски с говядиной': 'branded: manufacturer label',
  'От Розумовича Сосиски со сливками': 'branded: manufacturer label',
  'От Розумовича Сосиски фирменные': 'branded: manufacturer label',
  'От Розумовича Степная п/к': 'branded: manufacturer label',
  'От Розумовича Тушка курицы для гриля': 'branded: manufacturer label',
  'От Розумовича Тушка цыпленка-бройлера замороженная': 'branded: manufacturer label',
  'От Розумовича Ушки к пиву': 'branded: manufacturer label',
  'От Розумовича Фарш «Говяжий»': 'branded: manufacturer label',
  'От Розумовича Фарш «Домашний»': 'branded: manufacturer label',
  'От Розумовича Фарш «Куриный»': 'branded: manufacturer label',
  'От Розумовича Фермерская п/к': 'branded: manufacturer label',
  'От Розумовича Филе грудки цыпленка-бройлера': 'branded: manufacturer label',
  'От Розумовича Фирменная вареная': 'branded: manufacturer label',
  'От Розумовича Фонарик из мяса птицы': 'branded: manufacturer label',
  'От Розумовича Ханская п/к': 'branded: manufacturer label',
  'От Розумовича Хинкали': 'branded: manufacturer label',
  'От Розумовича Хлеб мясной к завтраку': 'branded: manufacturer label',
  'От Розумовича Цыпленок «Табака» в маринаде': 'branded: manufacturer label',
  'От Розумовича Цыпленок «Табака» в маринаде острый': 'branded: manufacturer label',
  'От Розумовича Цыпленок табака замороженный': 'branded: manufacturer label',
  'От Розумовича Чебуреки': 'branded: manufacturer label',
  'От Розумовича Чесночная п/к': 'branded: manufacturer label',
  'От Розумовича Чипсы из говядины': 'branded: manufacturer label',
  'От Розумовича Чипсы из конины': 'branded: manufacturer label',
  'От Розумовича Чипсы из свинины': 'branded: manufacturer label',
  'От Розумовича Чоризо': 'branded: manufacturer label',
  'От Розумовича Шашлык из баранины': 'branded: manufacturer label',
  'От Розумовича Шашлык из свинины': 'branded: manufacturer label',
  'От Розумовича Шашлык Чикерия из птицы': 'branded: manufacturer label',
  'От Розумовича Шашлычные колбаски': 'branded: manufacturer label',
  'От Розумовича Шпик Венгерский': 'branded: manufacturer label',
  'От Розумовича Шпикачки': 'branded: manufacturer label',
  'От Розумовича Шпиттер': 'branded: manufacturer label',
  'От Розумовича Шужук': 'branded: manufacturer label',
  'От Розумовича Элитная вареная': 'branded: manufacturer label',
  'От Розумовича Юбилейная вареная': 'branded: manufacturer label',
  'От Розумовича Қазы': 'branded: manufacturer label',
};
