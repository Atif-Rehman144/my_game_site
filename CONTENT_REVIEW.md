# Content review: puzzles and prices

**All prices are estimates** written without live price data. They aim at a typical delivery-app price
(Swiggy/Zomato style, before delivery fees and discounts) and a typical home cost for the same serving
in a large Indian city such as Bengaluru, Mumbai or Delhi, using everyday market prices for ingredients
and cooking fuel. Please check them against current apps before launch and edit `data/puzzles.json`.

This file is generated from the data files. After editing puzzles, run `npm run content-review` to refresh it.
Dates assume the launch date in `src/config/site.ts` (2026-12-08); after puzzle 60 the list starts again from puzzle 1.

| # | Goes live | Dish | Region | One serving | Delivery | Home | Multiple |
|---|---|---|---|---|---|---|---|
| 1 | 8 Dec 2026 | Pav Bhaji | West Indian | 1 plate, with 2 buttered buns | ₹180 | ₹40 | 4.5× |
| 2 | 9 Dec 2026 | Butter Chicken | North Indian | 1 portion of curry (about 350 g), no bread or rice | ₹380 | ₹110 | 3.5× |
| 3 | 10 Dec 2026 | Masala Dosa | South Indian | 1 dosa with sambar and chutney | ₹140 | ₹25 | 5.6× |
| 4 | 11 Dec 2026 | Margherita Pizza | Italian | 1 regular (7-inch) pizza | ₹260 | ₹70 | 3.7× |
| 5 | 12 Dec 2026 | Rasgulla | East Indian | 2 pieces | ₹80 | ₹20 | 4× |
| 6 | 13 Dec 2026 | Chole Bhature | North Indian | 1 plate: 2 fried breads with chickpea curry | ₹180 | ₹35 | 5.1× |
| 7 | 14 Dec 2026 | Vada Pav | West Indian | 1 piece, with chutneys | ₹50 | ₹10 | 5× |
| 8 | 15 Dec 2026 | Chicken Biryani | South Indian | 1 full plate with raita and salan | ₹320 | ₹90 | 3.6× |
| 9 | 16 Dec 2026 | Chicken Momos | Northeast Indian | 1 plate of 6, with red chutney | ₹150 | ₹35 | 4.3× |
| 10 | 17 Dec 2026 | Gulab Jamun | North Indian | 2 pieces | ₹90 | ₹20 | 4.5× |
| 11 | 18 Dec 2026 | Dhokla | West Indian | 1 plate (about 8 pieces) | ₹100 | ₹20 | 5× |
| 12 | 19 Dec 2026 | Shawarma | Middle Eastern | 1 wrap | ₹150 | ₹45 | 3.3× |
| 13 | 20 Dec 2026 | Idli | South Indian | 2 pieces with sambar and chutney | ₹90 | ₹15 | 6× |
| 14 | 21 Dec 2026 | Rajma Chawal | North Indian | 1 bowl of curry with rice | ₹190 | ₹35 | 5.4× |
| 15 | 22 Dec 2026 | Macher Jhol | East Indian | 1 portion of fish curry with rice | ₹300 | ₹90 | 3.3× |
| 16 | 23 Dec 2026 | Paneer Tikka | North Indian | 1 starter portion (about 8 pieces) | ₹300 | ₹90 | 3.3× |
| 17 | 24 Dec 2026 | Pani Puri | North Indian | 1 plate of 6 | ₹70 | ₹15 | 4.7× |
| 18 | 25 Dec 2026 | Pad Thai | Thai | 1 plate | ₹380 | ₹90 | 4.2× |
| 19 | 26 Dec 2026 | Filter Coffee | South Indian | 1 tumbler | ₹60 | ₹10 | 6× |
| 20 | 27 Dec 2026 | Aloo Paratha | North Indian | 2 parathas with curd and pickle | ₹130 | ₹25 | 5.2× |
| 21 | 28 Dec 2026 | Gobi Manchurian | Indo-Chinese | 1 starter portion | ₹220 | ₹40 | 5.5× |
| 22 | 29 Dec 2026 | Modak | West Indian | 4 pieces | ₹160 | ₹40 | 4× |
| 23 | 30 Dec 2026 | Kathi Roll | East Indian | 1 roll | ₹160 | ₹45 | 3.6× |
| 24 | 31 Dec 2026 | Medu Vada | South Indian | 2 pieces with sambar and chutney | ₹90 | ₹15 | 6× |
| 25 | 1 Jan 2027 | Tacos | Mexican | 3 tacos | ₹300 | ₹70 | 4.3× |
| 26 | 2 Jan 2027 | Dal Makhani | North Indian | 1 bowl (about 350 g), no bread or rice | ₹260 | ₹45 | 5.8× |
| 27 | 3 Jan 2027 | Poha | West Indian | 1 plate | ₹80 | ₹12 | 6.7× |
| 28 | 4 Jan 2027 | Litti Chokha | East Indian | 1 plate: 2 littis with chokha | ₹140 | ₹25 | 5.6× |
| 29 | 5 Jan 2027 | Chicken 65 | South Indian | 1 starter portion | ₹280 | ₹80 | 3.5× |
| 30 | 6 Jan 2027 | Brownie | American | 1 piece | ₹120 | ₹30 | 4× |
| 31 | 7 Jan 2027 | Samosa | North Indian | 2 pieces with chutney | ₹60 | ₹12 | 5× |
| 32 | 8 Jan 2027 | Goan Fish Curry | West Indian | 1 portion of curry with rice | ₹350 | ₹110 | 3.2× |
| 33 | 9 Jan 2027 | Thukpa | Northeast Indian | 1 bowl | ₹200 | ₹45 | 4.4× |
| 34 | 10 Jan 2027 | Palak Paneer | North Indian | 1 portion of curry, no bread or rice | ₹280 | ₹70 | 4× |
| 35 | 11 Jan 2027 | Upma | South Indian | 1 plate | ₹90 | ₹15 | 6× |
| 36 | 12 Jan 2027 | Sushi | Japanese | 1 roll (8 pieces) | ₹500 | ₹180 | 2.8× |
| 37 | 13 Jan 2027 | Mishti Doi | East Indian | 1 clay cup (about 100 g) | ₹80 | ₹20 | 4× |
| 38 | 14 Jan 2027 | Misal Pav | West Indian | 1 plate with 2 buns | ₹150 | ₹30 | 5× |
| 39 | 15 Jan 2027 | Tandoori Chicken | North Indian | 1 half chicken | ₹350 | ₹110 | 3.2× |
| 40 | 16 Jan 2027 | Malabar Parotta | South Indian | 2 pieces | ₹80 | ₹15 | 5.3× |
| 41 | 17 Jan 2027 | Jalebi | North Indian | 1 portion (about 150 g) | ₹80 | ₹20 | 4× |
| 42 | 18 Jan 2027 | Spaghetti Bolognese | Italian | 1 plate | ₹380 | ₹100 | 3.8× |
| 43 | 19 Jan 2027 | Rogan Josh | North Indian | 1 portion of curry, no bread or rice | ₹420 | ₹140 | 3× |
| 44 | 20 Jan 2027 | Bisi Bele Bath | South Indian | 1 bowl | ₹150 | ₹30 | 5× |
| 45 | 21 Jan 2027 | Sev Puri | West Indian | 1 plate of 6 | ₹90 | ₹20 | 4.5× |
| 46 | 22 Jan 2027 | Pancakes | American | 1 stack of 3 with syrup | ₹250 | ₹45 | 5.6× |
| 47 | 23 Jan 2027 | Malai Kofta | North Indian | 1 portion of curry, no bread or rice | ₹290 | ₹70 | 4.1× |
| 48 | 24 Jan 2027 | Chettinad Chicken | South Indian | 1 portion of curry, no bread or rice | ₹360 | ₹110 | 3.3× |
| 49 | 25 Jan 2027 | Puran Poli | West Indian | 2 pieces with ghee | ₹120 | ₹30 | 4× |
| 50 | 26 Jan 2027 | Lassi | North Indian | 1 tall glass | ₹110 | ₹25 | 4.4× |
| 51 | 27 Jan 2027 | Chicken Burger | American | 1 burger | ₹200 | ₹60 | 3.3× |
| 52 | 28 Jan 2027 | Appam | South Indian | 2 appams with vegetable stew | ₹180 | ₹40 | 4.5× |
| 53 | 29 Jan 2027 | Gajar ka Halwa | North Indian | 1 bowl (about 150 g) | ₹150 | ₹40 | 3.8× |
| 54 | 30 Jan 2027 | Pork Vindaloo | West Indian | 1 portion of curry, no bread or rice | ₹380 | ₹120 | 3.2× |
| 55 | 31 Jan 2027 | Ramen | Japanese | 1 bowl | ₹450 | ₹120 | 3.8× |
| 56 | 1 Feb 2027 | Kheer | North Indian | 1 bowl (about 150 g) | ₹120 | ₹25 | 4.8× |
| 57 | 2 Feb 2027 | Mysore Pak | South Indian | 2 pieces | ₹90 | ₹20 | 4.5× |
| 58 | 3 Feb 2027 | Falafel | Middle Eastern | 1 wrap | ₹220 | ₹40 | 5.5× |
| 59 | 4 Feb 2027 | Uttapam | South Indian | 1 uttapam with sambar and chutney | ₹140 | ₹25 | 5.6× |
| 60 | 5 Feb 2027 | Tiramisu | Italian | 1 slice | ₹300 | ₹90 | 3.3× |

**Mix:** 48 Indian (including Indo-Chinese) and 12 global dishes.

## Facts worth a second look

Clues and fun facts were written from general knowledge, not looked up. Uncertain claims are worded
with "is said to" or "often credited". These are the ones least certain:

- **Puzzle 6 (Chole Bhature):** Fun fact: Sita Ram Diwan Chand's founding date (about 1950) is from memory.
- **Puzzle 9 (Chicken Momos):** Fun fact: the origin of the word "momo" is commonly claimed, not settled.
- **Puzzle 11 (Dhokla):** Clues describe the besan version (strictly khaman), which most city shops sell; the fun fact says so.
- **Puzzle 13 (Idli):** Fun fact: the Indonesian "kedli" theory is K.T. Achaya's suggestion; origin is debated (the fact says so).
- **Puzzle 18 (Pad Thai):** Fun fact: sources date the government promotion between the late 1930s and the 1940s.
- **Puzzle 20 (Aloo Paratha):** Fun fact: "since the 1870s" for Paranthe Wali Gali is the commonly quoted date.
- **Puzzle 21 (Gobi Manchurian):** Fun fact: the Nelson Wang story is about the original chicken version.
- **Puzzle 25 (Tacos):** Fun fact: the miners' explosive-charge origin is one scholar's theory (hedged).
- **Puzzle 28 (Litti Chokha):** Fun fact: the 1857 link is folklore (hedged as "said to").
- **Puzzle 29 (Chicken 65):** Fun fact: Buhari Hotel 1965 is the most common of several origin stories.
- **Puzzle 35 (Upma):** Fun fact: "uppu maavu" is a popular explanation, not an established one.
- **Puzzle 38 (Misal Pav):** Fun fact: Aaswad's 2015 London (Foodie Hub) award is from memory.
- **Puzzle 40 (Malabar Parotta):** Fun fact: the 2020 GST ruling and #HandsOffPorotta are from memory.
- **Puzzle 43 (Rogan Josh):** Fun fact: the Persian meaning of the name is common but disputed. Clues follow the onion-free Kashmiri Pandit style.
- **Puzzle 44 (Bisi Bele Bath):** Fun fact: the Mysore Palace origin is commonly told but undocumented.
- **Puzzle 50 (Lassi):** Fun fact: the salted-lassi preference is a general observation.
- **Puzzle 57 (Mysore Pak):** Fun fact: the Kakasura Madappa story is the traditional account.
- **Puzzle 59 (Uttapam):** Clue 5 says "flip once"; some cooks cover and cook one side only.
- **Puzzle 60 (Tiramisu):** Fun fact: the Le Beccherie credit is disputed by other places.

## All clues

### 1. Pav Bhaji

1. Potatoes, tomatoes and onions.
2. Then: green peas, capsicum, cauliflower, plenty of butter and a special red spice blend.
3. Boil the vegetables until soft, then drain them.
4. Mash everything together on a wide, flat griddle with butter and spices until thick and glossy.
5. Finish with a squeeze of lime, chopped raw onion, coriander and one more knob of butter.
6. Served with soft buns toasted in butter on the same griddle; a Mumbai beach-side favourite.

*Fun fact:* It is said to have started in the 1850s as a fast, filling late meal for Mumbai's textile-mill workers.

### 2. Butter Chicken

1. Tomatoes, curd and boneless meat.
2. Then: ginger-garlic paste, Kashmiri chilli, cashews, fresh cream, kasuri methi and a spoon of honey or sugar.
3. Marinate the pieces in curd, chilli and spices, then roast them in a tandoor until lightly charred.
4. Simmer tomatoes and cashews, then blend and strain into a silky, smooth, mildly sweet gravy.
5. Add the roasted pieces and finish with a swirl of fresh cream and crushed kasuri methi.
6. Delhi's most famous restaurant murgh curry, credited to Moti Mahal; eaten with naan or jeera rice.

*Fun fact:* Who invented it is the subject of a Delhi High Court case between the families behind the Moti Mahal and Daryaganj restaurants.

### 3. Masala Dosa

1. Rice, urad dal and potatoes.
2. Then: onions, mustard seeds, curry leaves, turmeric, green chillies and a few fenugreek seeds.
3. Soak rice and dal, grind them to a batter and leave it overnight to ferment.
4. Spread a ladle of batter into a thin, wide circle on a hot iron griddle until crisp and golden.
5. Fill with a yellow potato-onion mash tempered with mustard seeds, then fold it over.
6. Served with sambar and coconut chutney; a classic Udupi restaurant breakfast across India.

*Fun fact:* It is often traced to Udupi in Karnataka, where temple-town cooks are said to have first stuffed it with spiced potato.

### 4. Margherita Pizza

1. Flour, yeast and water.
2. Then: crushed tomatoes, mozzarella, fresh basil, olive oil and a pinch of salt.
3. Knead a soft dough and let it rise for a few hours.
4. Stretch it into a thin round, spread sauce and cheese, and bake in a very hot oven until blistered.
5. Finish with fresh basil leaves and a drizzle of olive oil.
6. The plainest classic on every Italian menu, red, white and green like Italy's flag; cut into wedges.

*Fun fact:* Legend says it was named for Queen Margherita of Italy in 1889, though historians doubt the story.

### 5. Rasgulla

1. Milk, lemon juice and sugar.
2. Then: water, a little semolina or maida, and a dash of rose water or cardamom.
3. Curdle boiling milk with lemon juice and hang the chhena in muslin to drain.
4. Knead the chhena until silky, shape small balls and boil them in thin sugar syrup until they puff up.
5. Let them cool and soak in the syrup so they turn spongy and juicy.
6. Served chilled in syrup, white and spongy; Bengal and Odisha both claim it as their own.

*Fun fact:* West Bengal and Odisha both won GI tags for their own versions, Bengal in 2017 and Odisha in 2019.

### 6. Chole Bhature

1. Chickpeas, onions and tomatoes.
2. Then: maida, curd, a tea bag, dried pomegranate seeds, amchur and a dark, tangy spice mix.
3. Soak chickpeas overnight, then pressure-cook them with a tea bag for a deep, dark colour.
4. Knead maida with curd, let it rest and rise, then deep-fry flat discs until they balloon up.
5. Simmer the chickpeas in a tangy onion-tomato gravy; top with raw onion, green chilli and ginger strips.
6. Served with giant puffed breads, pickle and onion rings; a heavy Punjabi breakfast loved in Delhi.

*Fun fact:* Delhi's Sita Ram Diwan Chand in Paharganj, started by a family who came after Partition, has served it since the 1950s.

### 7. Vada Pav

1. Potatoes, besan and garlic.
2. Then: green chillies, ginger, mustard seeds, curry leaves, turmeric and a dry red garlic chutney.
3. Boil and mash potatoes, then temper them with mustard seeds, curry leaves, ginger and chilli.
4. Shape into balls, dip in besan batter and deep-fry until golden and crisp.
5. Slather soft buns with green chutney and dry red garlic chutney; add a fried green chilli on the side.
6. A spiced potato fritter stuffed in a soft bun; Mumbai's cheap street meal, sold near every local station.

*Fun fact:* It is often credited to Ashok Vaidya, who is said to have started selling it outside Dadar station in 1966.

### 8. Chicken Biryani

1. Basmati rice, bone-in meat and curd.
2. Then: fried onions, mint, coriander, saffron milk, ghee, whole spices and green chillies.
3. Marinate raw bone-in pieces overnight in curd, fried onions, mint and spices.
4. Layer the raw meat with half-cooked rice, seal the pot with dough and slow-cook on dum.
5. Break the seal at the table, fluff gently and scatter more fried onions and mint.
6. A Nizam-era Hyderabad favourite, served with mirchi ka salan and onion raita.

*Fun fact:* Swiggy's annual year-end reports have named biryani India's most-ordered dish year after year.

### 9. Chicken Momos

1. Maida, minced meat and onions.
2. Then: garlic, ginger, spring onions, coriander, soy sauce and a little oil.
3. Knead a stiff maida-and-water dough and roll it into small, thin circles.
4. Fill each with spiced mince, pleat the edges shut and steam in a bamboo or metal steamer.
5. Serve piping hot from the steamer with a fiery red tomato-garlic-chilli dip.
6. Tibetan-Nepali dumplings, sold steaming from street carts from Darjeeling to Delhi.

*Fun fact:* The name is said to come from the Chinese word momo, which in northern China means a plain steamed bun.

### 10. Gulab Jamun

1. Khoya, maida and sugar.
2. Then: a pinch of baking soda, ghee, cardamom, rose water and saffron.
3. Knead khoya with a little maida and soda into a smooth, crack-free dough.
4. Shape small balls and deep-fry them slowly in ghee on low heat until evenly dark brown.
5. Drop the hot balls into warm cardamom-rose sugar syrup and let them soak for hours.
6. Served warm, dark brown and dripping syrup; the standard sweet at Indian weddings and Diwali.

*Fun fact:* Its name joins Persian gul-ab (rose water) with jamun, a dark purple fruit it resembles in size and colour.

### 11. Dhokla

1. Besan, lemon juice and sugar.
2. Then: ginger-chilli paste, turmeric, Eno fruit salt, oil, mustard seeds, curry leaves and green chillies.
3. Whisk besan with water, sugar, lemon juice and ginger-chilli paste into a smooth batter.
4. Stir in fruit salt so it froths, then steam it in a greased tray until spongy and risen.
5. Pour over a sizzling tempering of mustard seeds, curry leaves and chillies; top with coconut and coriander.
6. Cut into soft, spongy yellow squares; Gujarat's favourite teatime snack with green chutney.

*Fun fact:* Strictly, the besan version is called khaman; traditional dhokla is made from a fermented rice and dal batter.

### 12. Shawarma

1. Thigh meat, garlic and curd.
2. Then: lemon juice, cumin, paprika, cinnamon, pickled cucumber, lettuce and thin Arabic flatbread.
3. Marinate thin slices of thigh meat overnight in curd, garlic, lemon and warm spices.
4. Stack the slices on a vertical rotating spit and roast slowly, shaving off the crisp outer layer.
5. Toss the shavings with toum, a whipped garlic sauce, and a few pickles.
6. Wrapped in thin flatbread and toasted; the Lebanese-style late-night favourite of Indian cities.

*Fun fact:* It is a cousin of the Turkish doner kebab; the name is said to come from the Turkish cevirme, meaning turning.

### 13. Idli

1. Parboiled rice, urad dal and water.
2. Then: a few fenugreek seeds, a little poha, salt and oil to grease the moulds.
3. Soak rice and dal separately, grind to a thick batter and ferment it overnight.
4. Pour the batter into round, dimpled moulds and steam for about ten minutes until fluffy.
5. Pop them out of the moulds while warm; some add a dab of ghee and spicy podi.
6. Soft white steamed cakes, served with sambar and coconut chutney; a South Indian breakfast staple.

*Fun fact:* Food historian K.T. Achaya suggested it may have come from Indonesia's steamed kedli, but its origin is debated.

### 14. Rajma Chawal

1. Dried beans, onions and tomatoes.
2. Then: ginger, garlic, green chillies, cumin, garam masala, ghee and long-grain basmati rice.
3. Soak the dark red beans overnight, then pressure-cook them until creamy and soft.
4. Simmer them slowly in a thick onion-tomato masala, mashing a few so the gravy turns creamy.
5. Finish with a spoon of ghee, chopped coriander and a pinch of kasuri methi.
6. Ladled over steamed white rice; the Sunday lunch comfort meal of Punjabi and Delhi homes.

*Fun fact:* Kidney beans are native to Central and South America and are thought to have reached India only after the 1500s.

### 15. Macher Jhol

1. Freshwater fish, potatoes and turmeric.
2. Then: mustard oil, kalonji, cumin, ginger paste, tomatoes, green chillies and coriander.
3. Rub fish steaks with salt and turmeric and shallow-fry them in mustard oil.
4. Temper the oil with kalonji, fry potato wedges, then simmer them in a thin cumin-ginger gravy.
5. Slip the fried fish back in, simmer briefly and finish with slit green chillies and coriander.
6. A thin, homely curry of rohu or katla eaten with steamed rice; everyday lunch in Kolkata homes.

*Fun fact:* A popular Bengali saying, maachhe bhaate Bangali, means that fish and rice are what make a Bengali.

### 16. Paneer Tikka

1. Curd, capsicum and onions.
2. Then: thick cubes of fresh cottage cheese, besan, ginger-garlic paste, Kashmiri chilli and mustard oil.
3. Coat the cubes in a thick, spiced hung-curd marinade and rest them for an hour.
4. Thread onto skewers with onion and capsicum and char them in a tandoor or very hot oven.
5. Brush with melted butter, sprinkle chaat masala and squeeze lemon on top.
6. The vegetarian's go-to starter at North Indian restaurants, served on skewers with mint chutney.

*Fun fact:* Tikka simply means small pieces or bits, from a Persian and Turkish word for a piece.

### 17. Pani Puri

1. Semolina, boiled potatoes and tamarind.
2. Then: mint, coriander, green chillies, black salt, roasted cumin, boondi and sweet date chutney.
3. Knead a semolina dough, roll tiny thin circles and deep-fry them until they puff into hollow balls.
4. Crack a hole in each crisp shell, stuff with potato and fill with chilled, spicy mint water.
5. Add a little sweet tamarind chutney and a pinch of boondi, then eat each one in a single bite.
6. A street vendor hands them over one at a time into your leaf bowl until you say stop.

*Fun fact:* It has many names: golgappa in Delhi, puchka in Kolkata, gupchup in Odisha and pani puri in Mumbai.

### 18. Pad Thai

1. Rice noodles, eggs and tofu.
2. Then: prawns, bean sprouts, garlic chives, tamarind paste, fish sauce, palm sugar and peanuts.
3. Soak flat rice noodles in warm water until just soft.
4. Stir-fry everything fast in a smoking wok, tossing the noodles in a sweet-sour tamarind sauce.
5. Top with crushed peanuts, raw bean sprouts, chilli flakes and a lime wedge.
6. Bangkok's most famous street noodle, now on every pan-Asian menu in Indian cities.

*Fun fact:* It is said to have been promoted as a national dish by Prime Minister Phibunsongkhram's government around the 1940s.

### 19. Filter Coffee

1. Milk, sugar and chicory.
2. Then: dark-roasted Arabica and Robusta beans, ground fine, and boiling water.
3. Pack the ground powder into the top chamber of a two-part steel brewer and pour boiling water over.
4. Let it drip slowly for about 15 minutes into a thick, strong decoction below.
5. Mix the decoction with hot frothy milk and sugar, then pour it back and forth to raise a froth.
6. Served in a steel tumbler and davara; the morning ritual of Tamil and Kannada homes.

*Fun fact:* Legend says the Sufi saint Baba Budan smuggled seven beans from Yemen to Karnataka's Chikmagalur hills in the 1600s.

### 20. Aloo Paratha

1. Whole wheat flour, potatoes and green chillies.
2. Then: onion, coriander, ajwain, amchur, red chilli powder, salt and plenty of ghee.
3. Boil, peel and mash the potatoes with chillies, coriander and spices into a dry filling.
4. Stuff a ball of filling into wheat dough, seal it and roll it out gently into a flat round.
5. Roast on a hot tawa with ghee until golden-brown spots appear on both sides.
6. A Punjabi breakfast served hot with curd, pickle and a cube of white makhan on top.

*Fun fact:* Delhi's Paranthe Wali Gali in Chandni Chowk is said to have been frying stuffed flatbreads since the 1870s.

### 21. Gobi Manchurian

1. Cauliflower, maida and cornflour.
2. Then: ginger, garlic, green chillies, capsicum, spring onions, soy sauce and red chilli sauce.
3. Cut into small florets, blanch briefly, then coat in a thin, spiced flour batter.
4. Deep-fry until crisp, then toss in a smoking-hot wok with a tangy soy-chilli sauce.
5. Finish with spring onion greens; keep it dry, or add a cornflour slurry for a gravy version.
6. The veg star of every Indo-Chinese menu and street cart, often ordered with fried rice or hakka noodles.

*Fun fact:* The original Manchurian is often credited to chef Nelson Wang, who is said to have improvised a chicken version at Mumbai's CCI club in 1975.

### 22. Modak

1. Rice flour, grated coconut and jaggery.
2. Then: cardamom powder, a little ghee, salt and sometimes poppy seeds or nutmeg.
3. Cook fresh coconut with jaggery and cardamom into a sticky, sweet filling.
4. Knead a hot rice-flour dough, shape little cups, fill them, pleat the tops into a point and steam.
5. Drizzle with warm ghee just before serving.
6. Offered to Lord Ganesha during Ganesh Chaturthi in Maharashtra; said to be his favourite sweet.

*Fun fact:* Ganesha is often shown holding one, and many families traditionally offer 21 of them during Ganesh Chaturthi.

### 23. Kathi Roll

1. Maida, eggs and boneless chicken.
2. Then: onions, green chillies, lime, curd, ginger-garlic paste, chaat masala and a dash of chilli sauce.
3. Marinate the meat in curd and spices, then grill on skewers or sear until lightly charred.
4. Fry a flaky paratha on a griddle, crack an egg over it and flip so the egg sticks to one side.
5. Pile the meat on the egg side with sliced onion, chillies, lime and chaat masala, then wrap it tight.
6. A Kolkata street-stall classic, handed over in a paper wrapper to eat on the go.

*Fun fact:* Kolkata's Nizam's restaurant is often credited with inventing it, wrapping kebabs in paratha so customers could eat without cutlery.

### 24. Medu Vada

1. Urad dal, green chillies and ginger.
2. Then: curry leaves, crushed black pepper, chopped onion, small coconut bits and salt.
3. Soak the dal for a few hours, then grind with very little water into a thick, fluffy batter.
4. With wet hands, shape the batter into a ring with a hole in the centre and slide it into hot oil.
5. Deep-fry until golden and crisp outside, soft and spongy inside.
6. A South Indian breakfast staple, served hot with sambar and coconut chutney, often next to idli.

*Fun fact:* The hole in the middle helps it cook evenly, so the thick centre turns soft while the outside crisps up.

### 25. Tacos

1. Corn tortillas, chicken and onions.
2. Then: tomatoes, coriander, lime, jalapenos, cumin, chilli powder, lettuce, cheese and sour cream.
3. Marinate the chicken in lime, garlic and spices, then sear it hot and shred or dice it.
4. Warm small tortillas on a dry griddle until soft, then fold each into a U shape around the filling.
5. Top with fresh tomato salsa, chopped onion, coriander, a squeeze of lime and a drizzle of sour cream.
6. Mexican street food eaten by hand, usually three to a plate; Tuesday is their famous day.

*Fun fact:* One theory links the word taco to paper-wrapped explosive charges that 18th-century Mexican silver miners used.

### 26. Dal Makhani

1. Whole black urad, red kidney beans and tomatoes.
2. Then: ginger, garlic, plenty of butter, fresh cream, Kashmiri chilli, garam masala and kasuri methi.
3. Soak the lentils and beans overnight, then pressure-cook until completely soft.
4. Simmer for hours on a low flame with tomato puree and butter, mashing lightly until thick and creamy.
5. Finish with a swirl of cream, a knob of butter and crushed kasuri methi; some add a smoky coal.
6. The rich Punjabi black lentil dish on every North Indian menu, eaten with naan or jeera rice.

*Fun fact:* It is often credited to Kundan Lal Gujral's Moti Mahal team in Delhi, the same kitchen said to have popularised butter chicken.

### 27. Poha

1. Flattened rice, onions and potatoes.
2. Then: mustard seeds, curry leaves, green chillies, turmeric, peanuts, a pinch of sugar and lime.
3. Rinse the flattened rice briefly in a sieve and let it soften; never soak it or it turns mushy.
4. Temper mustard seeds, peanuts and curry leaves, saute onion and potato, then fold in the rice with turmeric.
5. Cover and steam for two minutes, then finish with lime juice, coriander and grated coconut.
6. A quick yellow breakfast across Maharashtra and Indore, topped with sev and eaten with hot tea.

*Fun fact:* In Indore it is famously sprinkled with sev and a tangy jeeravan masala, and often eaten with hot jalebi.

### 28. Litti Chokha

1. Wheat flour, sattu and brinjal.
2. Then: potatoes, tomatoes, garlic, green chillies, ajwain, mustard oil, lime, pickle masala and ghee.
3. Mix sattu with mustard oil, garlic, ginger, chillies, ajwain, lime and pickle masala into a spicy filling.
4. Stuff balls of dough with it and roast them over coals or cow-dung cake fire until charred.
5. Crack them open, dunk in hot ghee, and mash fire-roasted brinjal, tomato and potato with mustard oil.
6. The rustic signature meal of Bihar and eastern UP, served with the smoky vegetable mash on the side.

*Fun fact:* Because it keeps well without spoiling, it is said to have been a travel food for fighters during the 1857 revolt.

### 29. Chicken 65

1. Boneless bird pieces, curd and red chilli powder.
2. Then: ginger-garlic paste, cornflour, rice flour, egg, curry leaves, green chillies and lime.
3. Marinate bite-sized pieces in curd, chilli, ginger-garlic, egg and flour for at least an hour.
4. Deep-fry until crisp and fiery red, then toss in a quick tempering of curry leaves, green chillies and garlic.
5. Squeeze over lime and scatter fried curry leaves and sliced onion on top.
6. A spicy deep-fried starter from Chennai, named after a number; a favourite bar snack all over India.

*Fun fact:* It is often credited to Chennai's Buhari Hotel in 1965, though many rival stories explain the number in its name.

### 30. Brownie

1. Dark chocolate, butter and sugar.
2. Then: eggs, a little flour, cocoa powder, vanilla, a pinch of salt and chopped walnuts.
3. Melt the chocolate and butter together, then whisk in the sugar and eggs until glossy.
4. Fold in just a little flour so it stays dense and fudgy, then bake in a square tin until barely set.
5. Cool, then cut into squares with a crackly, shiny top.
6. An American bakery square; Indian cafes serve it warm on a sizzling plate with vanilla ice cream.

*Fun fact:* An early version is often credited to Chicago's Palmer House hotel, made for the 1893 World's Columbian Exposition.

### 31. Samosa

1. Maida, potatoes and green peas.
2. Then: ajwain, ghee, ginger, green chillies, cumin, coriander seeds, amchur and garam masala.
3. Knead a stiff dough with ajwain and ghee, and cook spiced mashed potatoes and peas for the filling.
4. Shape half-moons of dough into cones, stuff and seal, then fry slowly in medium-hot oil until blistered.
5. Drain and serve hot with tangy tamarind and green chutneys.
6. India's favourite triangular tea-time snack, sold at every halwai shop and railway station.

*Fun fact:* It reached India from Central and West Asia with minced-meat fillings; potatoes came only after the Portuguese brought them.

### 32. Goan Fish Curry

1. Seer slices, grated coconut and tamarind.
2. Then: Kashmiri red chillies, coriander seeds, cumin, turmeric, garlic, ginger, onion and kokum.
3. Rub the slices with salt and turmeric, and grind coconut with red chillies, spices and tamarind to a paste.
4. Simmer the bright orange coconut masala, then slide in the seafood and poach gently for just a few minutes.
5. Finish with slit green chillies and an extra piece of kokum for tang; swirl the pan instead of stirring.
6. The everyday lunch of India's smallest state, eaten with boiled red rice at homes and beach shacks.

*Fun fact:* Locals call the meal xitt codi, Konkani for rice and curry, and many Goans eat it for lunch almost every day.

### 33. Thukpa

1. Wheat noodles, chicken and stock.
2. Then: onions, tomatoes, garlic, ginger, carrots, cabbage, spring onions, green chillies and soy sauce.
3. Simmer bones with ginger and garlic for a clear, light broth; boil the noodles separately.
4. Saute garlic, onion, tomato, meat and vegetables, then pour in the hot broth and simmer briefly.
5. Ladle the broth over the noodles in a deep bowl; top with spring onions, coriander and chilli.
6. A hearty Tibetan noodle soup eaten on cold evenings in Sikkim, Ladakh, Darjeeling and the Northeast.

*Fun fact:* In Tibetan the word simply means noodle soup, and variants include thenthuk, made with hand-pulled flat noodles.

### 34. Palak Paneer

1. Spinach, onions and tomatoes.
2. Then: cubes of fresh cottage cheese, ginger, garlic, green chillies, cumin, garam masala and cream.
3. Blanch the leaves for a minute, plunge them into ice water to keep them green, then puree.
4. Cook an onion-tomato masala, stir in the green puree, simmer briefly and add soft cheese cubes.
5. Finish with a swirl of fresh cream and a sizzling tempering of garlic and red chilli.
6. The classic bright green North Indian restaurant curry, ordered with butter naan or roti.

*Fun fact:* Paneer is an acid-set cheese that doesn't melt, which is why the cubes keep their shape in the hot gravy.

### 35. Upma

1. Semolina, onions and green chillies.
2. Then: mustard seeds, urad dal, chana dal, curry leaves, ginger, cashews, ghee, carrots and peas.
3. Dry-roast the semolina until fragrant without letting it colour, then set it aside.
4. Temper the seeds, lentils and curry leaves, saute onion, add boiling water, then stir in the semolina.
5. Cover and steam for a few minutes, then finish with ghee, lemon juice and coriander.
6. A quick savoury South Indian breakfast with coconut chutney; Bengaluru pairs it with sweet kesari bath.

*Fun fact:* Its name is often traced to the Tamil words uppu (salt) and maavu (flour), roughly meaning salted flour.

### 36. Sushi

1. Short-grain rice, seaweed sheets and raw fish.
2. Then: rice vinegar, sugar, salt, cucumber, avocado, sesame seeds, soy sauce, wasabi and pickled ginger.
3. Cook the rice, then fold in seasoned vinegar while fanning it cool so it turns glossy and sticky.
4. Spread rice on seaweed over a bamboo mat, lay fish and cucumber in a line, and roll it up tight.
5. Slice into eight neat rounds with a wet, very sharp knife.
6. A Japanese favourite eaten with chopsticks, soy sauce, wasabi and pink pickled ginger.

*Fun fact:* It is thought to have begun as a way of preserving fish in fermented rice, and the rice was originally thrown away.

### 37. Mishti Doi

1. Full-cream milk, sugar and curd.
2. Then: date-palm jaggery (nolen gur) in winter, and sometimes a pinch of cardamom.
3. Boil the milk and reduce it slowly until thick and creamy.
4. Caramelise the sugar, stir it into the warm milk, add a spoon of starter and set it in clay pots overnight.
5. Chill once set; it should be thick enough to hold a spoon upright.
6. The caramel-coloured set dessert of Bengal, sold in little clay pots at every Kolkata sweet shop.

*Fun fact:* The unglazed clay pot matters: it soaks up extra moisture as the milk sets, helping the dessert turn thick and creamy.

### 38. Misal Pav

1. Sprouted moth beans, onions and tomatoes.
2. Then: dry coconut, garlic, ginger, goda or kanda-lasun masala, red chilli, lime and coriander.
3. Pressure-cook the sprouts lightly with turmeric so they stay whole.
4. Make a fiery, oily red gravy called kat or tarri from roasted coconut, onion and masala; pour it over the sprouts.
5. Top with crunchy farsan, chopped raw onion, coriander and a squeeze of lime.
6. A spicy Maharashtrian favourite from Pune, Kolhapur and Nashik, eaten with soft buns.

*Fun fact:* Mumbai's Aaswad restaurant is said to have won a 2015 London award for the world's tastiest vegetarian dish with its version.

### 39. Tandoori Chicken

1. Bone-in bird pieces, hung curd and Kashmiri red chilli.
2. Then: ginger-garlic paste, lime juice, mustard oil, garam masala, kasuri methi, salt and chaat masala.
3. Cut deep slashes in the meat and rub with lime, salt and chilli for a first marinade.
4. Coat in a spiced curd marinade, rest for hours, then skewer and roast in a blazing-hot clay oven.
5. Baste with butter, roast until charred at the edges, then sprinkle with chaat masala.
6. Served red and smoky on the bone as a half or full bird, with mint chutney, onion rings and lemon.

*Fun fact:* Its famous red colour comes from Kashmiri chilli, which adds colour without much heat; many restaurants also add food colouring.

### 40. Malabar Parotta

1. Maida, sugar and oil.
2. Then: salt, milk or an egg, water and plenty of ghee or oil for layering.
3. Knead a very soft, elastic dough, coat it in oil and rest it for a couple of hours.
4. Slap and swirl each ball until paper-thin, gather it into pleats and coil it into a spiral.
5. Flatten, cook on a hot griddle with oil, then clap and scrunch it between your palms to open the layers.
6. The flaky, layered bread of Kerala and Tamil Nadu, best with beef fry or spicy salna.

*Fun fact:* A 2020 ruling that put packaged ready-to-cook parotta in a higher GST slab than roti sparked the viral #HandsOffPorotta campaign.

### 41. Jalebi

1. Maida, curd and sugar.
2. Then: a little besan or cornflour, saffron or orange colour, cardamom, and ghee for frying.
3. Mix a smooth batter and leave it to ferment overnight until slightly sour.
4. Pipe the batter in tight spirals straight into hot ghee and fry until crisp.
5. Dunk the hot coils into warm saffron sugar syrup for a minute, then lift them out.
6. Served hot and dripping, often with rabdi or warm milk; a classic Sunday breakfast and festival sweet.

*Fun fact:* A similar fried sweet called zalabiya appears in a 10th-century Arabic cookbook and is widely thought to be its ancestor.

### 42. Spaghetti Bolognese

1. Minced meat, tomatoes and onions.
2. Then: garlic, carrot, celery, olive oil, red wine, oregano and long thin dried pasta.
3. Gently soften chopped onion, carrot and celery in olive oil, then brown the mince.
4. Add wine and tomatoes, then simmer the meat sauce slowly for an hour or more until thick and rich.
5. Toss with the drained pasta and finish with grated parmesan and fresh basil.
6. Served in Italian cafes as long thin strands under a red meat sauce; named after a city in northern Italy.

*Fun fact:* In Bologna itself, the meat ragu is traditionally served with flat tagliatelle rather than spaghetti.

### 43. Rogan Josh

1. Mutton, curd and Kashmiri red chillies.
2. Then: fennel powder, dry ginger powder, cardamom, cloves, cinnamon, a pinch of asafoetida and mustard oil.
3. Sear the mutton pieces in hot oil with the whole spices until browned.
4. Simmer slowly in a whisked curd and chilli gravy until the meat is tender and the fat turns red.
5. Finish when a glossy red layer of oil floats on top, with a pinch of garam masala.
6. Served with steamed rice; a deep red mutton curry from Kashmir and a star of the wazwan feast.

*Fun fact:* Its name is often said to come from Persian, with 'rogan' meaning oil or fat and 'josh' meaning heat or intensity.

### 44. Bisi Bele Bath

1. Rice, toor dal and tamarind.
2. Then: beans, carrot, peas, jaggery, ghee and a roasted spice powder made with dry coconut.
3. Pressure-cook the rice and dal together until very soft and mushy.
4. Stir in tamarind water, cooked vegetables and a fresh-ground masala of roasted chillies, coriander seeds and coconut.
5. Temper with ghee, mustard seeds, curry leaves, cashews and a pinch of asafoetida.
6. Served hot with crunchy boondi or potato chips; a one-pot Karnataka favourite whose name means hot lentil rice.

*Fun fact:* Its Kannada name roughly means 'hot lentil rice', and it is said to have been developed in the Mysore Palace kitchens.

### 45. Sev Puri

1. Potatoes, onions and tamarind.
2. Then: flat crisp wheat discs, green chutney, garlic chutney, chaat masala and fine fried gram-flour noodles.
3. Boil and dice the potatoes, and finely chop the onions.
4. Lay the crisp discs flat on a plate and top each with potato, onion and sweet, spicy and green chutneys.
5. Bury everything under a heap of thin crunchy besan strands, then add raw mango and coriander.
6. Eaten at once before it goes soggy; a Mumbai chaat-stall classic and a flat cousin of bhel.

*Fun fact:* Unlike pani puri, it uses flat, crisp papdi, so nothing is filled or dunked in water; it is all built on top.

### 46. Pancakes

1. Flour, eggs and milk.
2. Then: sugar, baking powder, a pinch of salt, melted butter and maple syrup.
3. Whisk into a thick, slightly lumpy batter and let it rest for a few minutes.
4. Ladle rounds onto a hot greased griddle and flip each one when bubbles appear on top.
5. Stack them high and top with a pat of butter and a generous drizzle of syrup.
6. Served as a fluffy American breakfast stack, often with berries, bananas or bacon.

*Fun fact:* In the UK and Ireland, Shrove Tuesday, the day before Lent begins, is popularly known as Pancake Day.

### 47. Malai Kofta

1. Paneer, potatoes and cashews.
2. Then: fresh cream, tomatoes, onions, raisins, cornflour, kasuri methi and garam masala.
3. Mash paneer and boiled potato into a dough, and stuff small balls of it with chopped nuts and raisins.
4. Deep-fry the balls golden, then add them to a smooth, rich cashew-tomato gravy just before serving.
5. Finish with a swirl of fresh cream and a pinch of crushed kasuri methi.
6. Served with naan or jeera rice; a rich, mildly sweet Mughlai party dish of fried paneer dumplings.

*Fun fact:* Its name loosely means 'cream balls', though in most kitchens the cream goes into the gravy rather than the dumplings.

### 48. Chettinad Chicken

1. Bone-in bird pieces, onions and tomatoes.
2. Then: kalpasi (stone flower), marathi mogga, fennel, black pepper, dry red chillies, coconut and curry leaves.
3. Dry-roast the whole spices, chillies and grated coconut, then grind them into a dark, fragrant paste.
4. Cook the meat in gingelly oil with onions, tomatoes and the roasted masala until thick and fiery.
5. Finish with a fresh handful of curry leaves and chopped coriander.
6. Served with parotta or rice; a peppery, fiery curry from the Karaikudi region of Tamil Nadu.

*Fun fact:* The cuisine belongs to the Nattukottai Chettiars, a merchant community famed for its grand mansions around Karaikudi.

### 49. Puran Poli

1. Chana dal, jaggery and wheat flour.
2. Then: cardamom, nutmeg, a pinch of turmeric, a little oil and plenty of ghee.
3. Boil the chana dal until soft, drain it and cook it with jaggery into a thick sweet filling.
4. Stuff balls of soft dough with the filling and roll them out thin, like a stuffed paratha.
5. Roast on a hot tawa until golden spots appear, then brush generously with ghee.
6. Served on Holi and Gudi Padwa in Maharashtra, with ghee or a thin spiced dal called katachi amti.

*Fun fact:* In Karnataka and Andhra the same sweet flatbread goes by holige, obbattu or bobbatlu, and is a must for Ugadi.

### 50. Lassi

1. Curd, sugar and ice.
2. Then: a pinch of cardamom, a splash of rose water, a few saffron strands and thick fresh cream.
3. Chill thick, full-fat curd well before you start.
4. Churn the curd and sugar hard with a wooden churner or blender until thick and frothy.
5. Top with a slab of malai and a sprinkle of chopped pistachios.
6. Served in a tall steel glass or clay kulhad; the sweet Punjabi summer drink of every Amritsar dhaba.

*Fun fact:* Lassi also comes in a salted version, often spiced with roasted cumin and black salt, which many Punjabis prefer with a heavy meal.

### 51. Chicken Burger

1. Boneless thigh meat, maida and sesame buns.
2. Then: buttermilk, paprika, garlic powder, black pepper, cornflakes or breadcrumbs, lettuce and mayonnaise.
3. Marinate the meat in spiced buttermilk for a few hours.
4. Dredge in seasoned flour and deep-fry until the coating is shatteringly crisp.
5. Toast the buns and layer with shredded lettuce, mayo and a slice of cheese.
6. Served with fries and a cola; the crispy fried star of every fast-food chain menu.

*Fun fact:* McDonald's in India has never sold beef burgers, so chicken and veg patties took centre stage on its menu.

### 52. Appam

1. Rice, coconut and yeast.
2. Then: coconut milk, sugar, a little cooked rice, salt and coconut oil for greasing.
3. Grind soaked rice with coconut and cooked rice into a smooth batter, then ferment it overnight.
4. Pour a ladle into a small round-bottomed iron wok and swirl it so the edges go thin and lacy.
5. Cover and cook on one side only, until the centre is soft and spongy and the edges crisp.
6. Served with a mild vegetable or mutton stew in coconut milk; a Kerala breakfast and Christmas favourite.

*Fun fact:* Traditionally the batter was fermented with toddy, the fresh sap of the coconut palm, instead of yeast.

### 53. Gajar ka Halwa

1. Carrots, milk and sugar.
2. Then: ghee, green cardamom, khoya, cashews, almonds and raisins.
3. Finely grate the red winter carrots.
4. Simmer the grated carrots in full-fat milk for a long time, stirring, until the milk is fully absorbed.
5. Add sugar and khoya, roast in ghee until glossy, then stir in cardamom and fried nuts.
6. Served warm in winter, sometimes with vanilla ice cream; a Punjabi wedding and Diwali favourite.

*Fun fact:* It is best made with juicy red Delhi carrots, a winter crop, which is why it is mostly a cold-weather treat.

### 54. Pork Vindaloo

1. Fatty meat cubes, vinegar and garlic.
2. Then: Kashmiri red chillies, ginger, cumin, peppercorns, cinnamon, cloves, turmeric and a little jaggery.
3. Grind soaked dried chillies and spices with plenty of palm vinegar into a sharp red paste.
4. Marinate the meat in the paste overnight, then cook it slowly with onions until tender and fiery-sour.
5. Let it rest before serving; many Goan cooks say it tastes even better the next day.
6. Served with rice or sannas at Goan Catholic feasts; a tangy, fiery curry of Portuguese descent.

*Fun fact:* Its name comes from the Portuguese dish 'carne de vinha d'alhos', meat marinated in wine and garlic.

### 55. Ramen

1. Bones, wheat noodles and soy sauce.
2. Then: miso or salt seasoning, ginger, garlic, spring onions, nori, sesame oil and eggs.
3. Boil pork or chicken bones for many hours to make a rich, cloudy broth.
4. Marinate soft-boiled eggs in soy and slice slow-braised pork belly, called chashu.
5. Pour hot broth over springy noodles and top with the egg, chashu, nori and spring onions.
6. Served in a deep bowl and slurped loudly with chopsticks; Japan's beloved noodle soup.

*Fun fact:* Instant ramen was invented by Momofuku Ando in Japan in 1958, and there are now museums dedicated to it.

### 56. Kheer

1. Rice, milk and sugar.
2. Then: green cardamom, saffron, almonds, pistachios, raisins and a little ghee.
3. Wash and soak a small handful of short-grain rice.
4. Simmer the rice in full-fat milk on low heat, stirring often, until thick and creamy.
5. Add sugar and cardamom at the end, then garnish with slivered nuts and saffron.
6. Served warm or chilled at festivals, pujas and weddings; North India's classic rice pudding.

*Fun fact:* Its name is believed to come from the Sanskrit word 'ksheer', meaning milk.

### 57. Mysore Pak

1. Besan, sugar and ghee.
2. Then: lots more hot ghee, a little oil, water for the syrup and an optional pinch of cardamom.
3. Boil sugar and water to a one-string syrup.
4. Whisk the besan into the syrup, then keep pouring in hot ghee, stirring fast until it froths and leaves the sides.
5. Pour into a greased tray, let it set slightly and cut into squares while still warm.
6. Served as a rich, porous or fudgy gram-flour sweet; born in a royal palace kitchen in Karnataka.

*Fun fact:* It is said to have been invented by Kakasura Madappa, a cook in the Mysore Palace kitchens under Krishna Raja Wadiyar IV.

### 58. Falafel

1. Chickpeas, onions and garlic.
2. Then: fresh parsley, coriander, cumin, a pinch of baking soda, tahini, pita bread and pickles.
3. Soak dried chickpeas overnight; never boil them.
4. Grind with herbs and spices, shape into small balls and deep-fry until crunchy outside and green inside.
5. Drizzle with tahini sauce and add tomato, cucumber and pickled turnips.
6. Served wrapped in pita or khubz as a Middle Eastern street snack, often alongside hummus.

*Fun fact:* In Egypt it is usually made with fava beans instead of chickpeas and is called ta'ameya.

### 59. Uttapam

1. Rice, urad dal and onions.
2. Then: tomatoes, green chillies, capsicum, grated carrot, coriander, fenugreek seeds and oil.
3. Grind soaked rice and dal into a batter and ferment it overnight.
4. Pour a thick round of batter on a hot tawa without spreading it thin, then press the toppings into it.
5. Drizzle oil around the edges, flip once and cook until golden outside and soft inside.
6. Served with coconut chutney and sambar; the thick, topped cousin of the dosa, a South Indian breakfast staple.

*Fun fact:* It is a popular way to use up dosa batter that has turned extra sour after a day or two, since the toppings balance the tang.

### 60. Tiramisu

1. Mascarpone, eggs and sugar.
2. Then: ladyfinger biscuits, strong espresso, cocoa powder and sometimes Marsala or coffee liqueur.
3. Whisk egg yolks with sugar until pale, then fold in the mascarpone and whipped cream or egg whites.
4. Dip the biscuits briefly in cold coffee and layer them with the cream in a dish.
5. Chill for several hours, then dust thickly with bitter cocoa powder.
6. Served in squares as an Italian no-bake coffee dessert whose name means 'pick me up'.

*Fun fact:* Several Italian regions claim it, but it is most often credited to Le Beccherie restaurant in Treviso in the 1960s or 70s.
