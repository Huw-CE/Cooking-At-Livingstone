const RECIPES = [
  {
    id: 1,
    title: "Sorta Salmon Niçoise",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "2",
    time: "18 mins",
    category: "Seafood",
    ingredients: [
      "2 x 120g salmon fillets, skin on, scaled, pin-boned",
      "300g green beans",
      "2 large eggs",
      "8 black olives (stone in)",
      "2 heaped tablespoons Greek yoghurt"
    ],
    method: `Place the salmon skin side down in a colander over a pan of boiling salted water, covered, to steam for 8 minutes. Line up the beans, trim off just the stalk end, then boil in the water under the salmon for 6 minutes, or until just cooked but not squeaky. Gently lower in the eggs to cook for exactly 5 1/2 minutes, alongside. Meanwhile, squash the olives and remove the stones, then finely chop the flesh. Mix half of the olives through the yoghurt with a splash of red wine vinegar, taste and season to perfection with sea salt and black pepper.

Remove the salmon to a board, then drain the eggs and beans in the colander. Toss the beans in the dressing and divide between your plates. Refresh the eggs under cold water until cool enough to handle, then peel and cut into quarters. Flake over the salmon, discarding the skin, arrange the eggs on top and dot over the remaining chopped olives. Finish with 1 teaspoon of extra virgin olive oil and a good pinch of pepper, from a height.`
  },
  {
    id: 2,
    title: "Broad Bean Salad",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "2",
    time: "15 mins",
    category: "Vegetarian",
    ingredients: [
      "200g fresh podded or frozen broad beans",
      "30g whole almonds",
      "1 x 480g jar of roasted red peppers in brine",
      "1/2 a bunch of fresh flat-leaf parsley (15g)",
      "30g Manchego cheese"
    ],
    method: `Boil the beans in a pan of boiling salted water for 3 minutes, then drain and pinch the skins off any larger beans. Toast the almonds in a dry griddle pan on a medium heat until lightly golden, tossing regularly, then remove and finely slice.

Drain the peppers and open out flat, then char on the hot griddle until bar-marked on one side only. Remove and slice 1cm thick. Finely slice the parsley stalks, pick the leaves, then toss with the broad beans, peppers, 1 1/2 tablespoons of extra virgin olive oil and 1 tablespoon each of red wine vinegar and brine from the pepper jar. Taste, season to perfection with sea salt and black pepper, and divide between your plates.

Finely shave over the cheese with a speed-peeler, drizzle with 1 teaspoon of extra virgin olive oil, scatter over the almonds, and serve.`
  },
  {
    id: 3,
    title: "Cherry Chard Wild Rice",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "2",
    time: "28 mins",
    category: "Vegetarian",
    ingredients: [
      "150g mixed wild rice",
      "200g mixed-colour chard",
      "60g dried sour cherries",
      "20g shelled unsalted walnut halves",
      "40g feta cheese"
    ],
    method: `Cook the rice in a pan of boiling salted water according to the packet instructions. Trim the chard stalks, cut them off and pop into a colander with the leaves on top, cover and steam above the rice for 3 minutes, then remove. Meanwhile, finely chop the cherries and, in a large bowl, mix with 1 tablespoon each of red wine vinegar and rice cooking water, then 1 tablespoon of extra virgin olive oil. Finely slice the walnuts, then the chard stalks, shred the leaves.

Drain the rice well, add to the cherry dressing bowl with all the chard and crumble in the feta. Toss well, then taste and season to perfection with sea salt and black pepper. Dish up, and sprinkle over the walnuts.`
  },
  {
    id: 4,
    title: "Prosciutto Celeriac Salad",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "2",
    time: "10 mins",
    category: "Salads",
    ingredients: [
      "200g celeriac",
      "2 teaspoons wholegrain mustard",
      "2 heaped tablespoons Greek yoghurt",
      "1/2 a bunch of fresh tarragon (15g)",
      "4 slices of prosciutto"
    ],
    method: `Peel the celeriac, then finely slice into matchsticks with good knife skills, using the julienne cutter on a mandolin (use the guard!), or a coarse box grater.

In a bowl, dress the celeriac with the mustard, yoghurt and 1 tablespoon each of extra virgin olive oil and red wine vinegar. Scrunch and massage together. Pick in the tarragon leaves, mix well, then taste and season to perfection with sea salt and black pepper. Divide between two plates, then wrap the prosciutto in waves around the outside. Drizzle with 1 teaspoon of extra virgin olive oil and sprinkle from a height with a pinch of pepper.`
  },
  {
    id: 5,
    title: "Super Green Spaghetti",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "2",
    time: "13 mins",
    category: "Pasta",
    ingredients: [
      "150g dried spaghetti",
      "4 cloves of garlic",
      "200g cavolo nero",
      "30g Parmesan cheese",
      "30g ricotta cheese"
    ],
    method: `Cook the pasta in a pan of boiling salted water according to the packet instructions. Meanwhile, peel the garlic. Tear the stems out of the cavolo and discard, adding the leaves and the garlic to the pasta pan for 5 minutes. Pour 1 1/2 tablespoons of extra virgin olive oil into a blender, then finely grate in the Parmesan. Use tongs to carefully transfer the cavolo leaves and garlic straight into the blender and blitz for a few minutes until super-smooth. Taste and season to perfection with sea salt and black pepper.

Drain the pasta, reserving a mugful of cooking water. Return it to the pan and toss with the vibrant green sauce, loosening with a splash of reserved cooking water, if needed, then divide between your plates. Dot over the ricotta, drizzle with a tiny bit of extra virgin olive oil, and tuck right in.`
  },
  {
    id: 6,
    title: "Lemony Courgette Linguine",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "2",
    time: "15 mins",
    category: "Pasta",
    ingredients: [
      "150g dried linguine",
      "2 mixed-colour courgettes",
      "1/2 a bunch of fresh mint (15g)",
      "30g Parmesan cheese",
      "1 lemon"
    ],
    method: `Cook the pasta in a pan of boiling salted water according to the packet instructions, then drain, reserving a mugful of cooking water. Meanwhile, slice the courgettes lengthways, then again into long matchsticks with good knife skills or using the julienne cutter on a mandolin (use the guard!). Place a large non-stick frying pan on a medium-high heat with 1 tablespoon of olive oil, then add the courgettes. Cook for 4 minutes, tossing regularly, while you finely slice the mint leaves, then stir them into the pan.

Toss the drained pasta into the courgette pan with a splash of reserved cooking water. Finely grate in most of the Parmesan and a little lemon zest, squeeze in all the juice, toss well, then taste and season to perfection with sea salt and black pepper. Dish up, finely grate over the remaining Parmesan and drizzle with 1 teaspoon of extra virgin olive oil before tucking in.`
  },
  {
    id: 7,
    title: "Hot-Smoked Salmon Frittata",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "2",
    time: "13 mins",
    category: "Seafood",
    ingredients: [
      "125g hot-smoked salmon, skin off",
      "1 bunch of spring onions",
      "4 large eggs",
      "2 heaped tablespoons half-fat crème fraîche",
      "40g Red Leicester cheese"
    ],
    method: `Preheat the grill to high. Place a 26cm non-stick ovenproof frying pan on a medium-high heat. Put the salmon into the pan, breaking it up as it starts to sizzle. Trim, finely slice and add the spring onions, along with a pinch of black pepper. Stir occasionally for 5 minutes while, in a large bowl, you vigorously whisk the eggs until they've doubled in size.

Reduce the heat to low, stir in the creme fraiche and grate in the cheese. Pour the contents of the pan into the egg bowl, mix well, then pour back into the pan, swirling it around and up the sides. Grill for 5 minutes, or until golden, set and just cooked through - keep an eye on it. Loosen the edges with a spatula, then slide on to a board, slice, and serve.`
  },
  {
    id: 8,
    title: "Roast Tikka Chicken",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "4",
    time: "1 hr 10 mins",
    category: "Poultry",
    ingredients: [
      "800g potatoes",
      "1 small head of cauliflower (600g)",
      "1 x 1.2kg whole chicken",
      "1 bunch of fresh coriander (30g)",
      "2 tablespoons tikka curry paste"
    ],
    method: `Preheat the oven to 180C/350F/gas 4. Wash the potatoes and chop into 3cm chunks. Trim the cauli stalk, remove any tough outer leaves, then chop the cauli and nice leaves the same size as the spuds. Finely slice the coriander stalks (reserving the leaves in a bowl of cold water). In a 30cm x 40cm roasting tray toss the veg and coriander stalks with a pinch of sea salt and black pepper, and 1 tablespoon each of olive oil and red wine vinegar.

Sit the chicken in the tray and rub all over with the tikka paste, getting into all the nooks and crannies. Place the chicken directly on the bars of the oven, scrunch everything in the tray and place exactly underneath the chicken to catch the tasty juices. Roast for 1 hour, or until everything is golden and cooked through, turning the veg halfway. Sit the chicken on top of the veg to rest for 5 minutes, then sprinkle over the drained coriander leaves and serve, tossing the veg in all the tasty juices before dishing up.`
  },
  {
    id: 9,
    title: "Harissa Chicken Traybake",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "4",
    time: "59 mins",
    category: "Poultry",
    ingredients: [
      "4 mixed-colour peppers",
      "2 red onions",
      "1 x 1.2kg whole chicken",
      "4 heaped teaspoons rose harissa",
      "4 sprigs of fresh mint"
    ],
    method: `Preheat the oven to 180C/350F/gas 4. Deseed the peppers and tear into big chunks, peel and quarter the onions and break apart into petals, then place it all in a 30cm x 40cm roasting tray. Use a large sharp knife to carefully cut down the back of the chicken, so you can open it out flat, then score the legs. Add to the tray with the harissa, and a little sea salt, black pepper and red wine vinegar. Toss well, making sure you get into all the nooks and crannies of the chicken.

Sit the chicken flat on top of the veg, skin side up, and roast it all for 50 minutes, or until gnarly and cooked through. Pick over the mint leaves before dishing up.`
  },
  {
    id: 10,
    title: "So Easy Fish Curry",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "4",
    time: "14 mins",
    category: "Curries",
    ingredients: [
      "500g ripe mixed-colour cherry tomatoes",
      "500g white fish fillets, such as haddock, skin off, pin-boned",
      "1 heaped tablespoon korma curry paste",
      "1 tablespoon lime pickle",
      "1 x 400ml tin of light coconut milk"
    ],
    method: `Place 1 tablespoon of olive oil in a large shallow casserole pan on a high heat. Halve the tomatoes, adding them to the pan skin side down. Blister for 2 minutes without moving them while you chop the haddock into 4cm chunks.

Stir the haddock, korma paste, lime pickle and coconut milk into the pan. Bring to the boil, then simmer for 6 minutes, taking care not to break up the fish. Taste, season to perfection with sea salt and black pepper, then dish up. Joy.`
  },
  {
    id: 11,
    title: "Asian Tuna Steak Salad",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "2",
    time: "10 mins",
    category: "Seafood",
    ingredients: [
      "200g radishes, ideally with leaves",
      "2 heaped teaspoons pickled ginger",
      "2 teaspoons low-salt soy sauce",
      "250g frozen soya beans",
      "2 x 150g tuna steaks (ideally 2cm thick)"
    ],
    method: `Finely chop 2 radishes with the pickled ginger, then dress with the soy, 1 tablespoon of extra virgin olive oil and 2 teaspoons of water and put aside. Very finely slice the remaining radishes with their leaves.

Place the beans in a non-stick frying pan on a high heat, cover with boiling kettle water, boil for 2 minutes, then drain. Return the pan to a medium-high heat. Rub the tuna with 1 teaspoon of olive oil and a pinch of sea salt and black pepper, then sear for 1 1/2 minutes on each side, so it's blushing in the middle.

Divide the beans and radishes between your plates, half-tear the tuna and place proudly on top, then spoon over the pickled ginger mixture, drizzling all the juices around the plate. Finish with 1 teaspoon of extra virgin olive oil.`
  },
  {
    id: 12,
    title: "Sticky Mango Prawns",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "2",
    time: "20 mins",
    category: "Seafood",
    ingredients: [
      "300g large raw shell-on king prawns",
      "6 cloves of garlic",
      "1 teaspoon curry powder",
      "1 heaped tablespoon mango chutney",
      "1 lime"
    ],
    method: `Quickly pull the legs and tails off the prawns and peel off the shells, leaving the heads on for bonus flavour. Run the tip of your knife down their backs and pull out the vein. Put a large non-stick frying pan on a medium heat. Peel and very finely slice the garlic, fry with 1 tablespoon of olive oil until crisp, then scoop out and put aside, leaving the garlicky oil behind.

Stir the curry powder into the oil, then add the prawns. Fry for 4 minutes, or until the prawns are cooked through, tossing regularly. Stir in the mango chutney for 30 seconds, taste, season to perfection with sea salt and black pepper, then dish up. Scatter over the crispy garlic, finely grate over half the lime zest and serve with lime wedges, for squeezing over.`
  },
  {
    id: 13,
    title: "Meltin' Mustardy Beef",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "6",
    time: "4 hrs 8 mins",
    category: "Beef",
    ingredients: [
      "900g shin of beef, bone out",
      "500g carrots",
      "2 onions",
      "120ml Worcestershire sauce",
      "2 heaped teaspoons wholegrain mustard"
    ],
    method: `Preheat the oven to 160C/325F/gas 3. Place a large shallow casserole pan on a high heat, with a large non-stick frying pan on a high heat alongside. Dice the beef into 5cm chunks and toss with a generous amount of black pepper and a pinch of sea salt, then dry fry in the hot frying pan with the bone for 8 minutes.

Meanwhile, wash and trim the carrots, chop into 5cm chunks, and place in the casserole pan with 1 tablespoon of olive oil. Peel and quarter the onions and break apart into petals, straight into the pan, stirring regularly. When the meat is nicely coloured, tip it into the casserole pan, then stir in the Worcestershire sauce and mustard, and cover with 800ml of boiling kettle water.

Cover, then cook in the oven for 4 hours, or until the beef is meltingly tender. Loosen with a splash of water, if needed. Taste, season to perfection, and serve.`
  },
  {
    id: 14,
    title: "Chickpea Chard Pork",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "4",
    time: "29 mins",
    category: "Pork",
    ingredients: [
      "400g piece of pork fillet",
      "1 x 480g jar of roasted peeled peppers in brine",
      "300g rainbow chard",
      "1 heaped teaspoon fennel seeds",
      "1 x 660g jar of chickpeas"
    ],
    method: `Put a large shallow casserole pan on a high heat. Season the pork with sea salt and black pepper, then place in the pan with 1 tablespoon of olive oil and sear for 5 minutes, turning halfway. Meanwhile, drain the peppers and quickly dice into 1cm chunks, then trim and finely slice the chard, stalks and all.

Remove the pork to a plate, then add the fennel seeds, peppers and all the chard to the pork fat left behind in the pan. Stir and fry for 2 minutes, then pour in the chickpeas and their juice, stir, and bring to the boil. Sit the pork back in so it's touching the base of the pan, pour over any resting juices, cover, and simmer gently on a medium heat for 12 minutes, or until the pork is just cooked through and it all smells incredible, turning the pork occasionally.

Rest for 2 minutes, slice the pork, season the chickpeas to perfection, adding a splash of red wine vinegar, drizzle with extra virgin olive oil, and serve.`
  },
  {
    id: 15,
    title: "Comforting Sausage Bake",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "4",
    time: "55 mins",
    category: "Pork",
    ingredients: [
      "600g ripe mixed-colour cherry tomatoes",
      "4 cloves of garlic",
      "200g rosemary focaccia",
      "1 x 660g jar of white beans",
      "12 chipolatas"
    ],
    method: `Preheat the oven to 180C/350F/gas 4. Halve the cherry tomatoes, peel and finely slice the garlic, and tear the bread into bite-sized chunks. Place it all in a 30cm x 35cm roasting tray, pour in the beans and their juice, drizzle with 1 tablespoon each of olive oil and red wine vinegar, add a splash of water, and mix it all together. Quickly pinch and twist each chipolata in the middle to make it into two mini ones, then randomly dot them around your bake, lightly pressing them into the beans and tomatoes.

Roast for 45 minutes, or until everything is golden, bubbling and delicious.`
  },
  {
    id: 16,
    title: "Aromatic Lamb Curry",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "4",
    time: "1 hr 10 mins",
    category: "Curries",
    ingredients: [
      "400g lamb shoulder, bone out",
      "2 large onions",
      "2 large aubergines (800g total)",
      "2 tablespoons rogan josh curry paste",
      "200g natural yoghurt"
    ],
    method: `Preheat the oven to 180C/350F/gas 4. Put a large shallow casserole pan on a high heat. Dice the lamb into 3cm chunks and place in the pan fat side down. Peel the onions, dice with the aubergines to the same size as the lamb, then stir into the pan. Season with sea salt and black pepper, stir in the curry paste and 1 tablespoon of red wine vinegar, then transfer to the oven for 1 hour, or until tender, stirring halfway and loosening with a splash of water, if needed.

Taste the curry, season to perfection, ripple through the yoghurt, drizzle over 1/2 a tablespoon of extra virgin olive oil, hit it with lots of black pepper, and serve.`
  },
  {
    id: 17,
    title: "Cherry Chocolate Mousse",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "6",
    time: "30 mins",
    category: "Dessert",
    ingredients: [
      "200g dark chocolate (70%)",
      "1 x 400g tin of black pitted cherries in syrup",
      "200ml double cream",
      "4 large eggs",
      "2 tablespoons golden caster sugar"
    ],
    method: `Melt the chocolate in a heatproof bowl over a pan of gently simmering water, then remove to cool for 10 minutes. Meanwhile, simmer the cherries and their syrup in a non-stick frying pan on a medium heat until thick, then remove.

Whip the cream to very soft peaks. Separate the eggs, add the yolks to the cream with the sugar, and whisk to combine. Add a pinch of sea salt to the whites and, with a clean whisk, beat until super-stiff. Fold the cooled chocolate into the cream, then very gently fold that through the egg whites with a spatula.

Divvy up the mousse between six glasses or bowls, interspersing the cherries and syrup throughout, and finishing with a few nice cherries on top.`
  },
  {
    id: 18,
    title: "Buddy's Flapjack Biscuits",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "16 biscuits",
    time: "29 mins",
    category: "Baking",
    ingredients: [
      "100g unsalted butter (at room temperature)",
      "100g mixed dried fruit and nuts",
      "100g porridge oats",
      "100g self-raising flour",
      "100g golden syrup"
    ],
    method: `Preheat the oven to 180C/350F/gas 4. Line a deep 20cm square baking tin with greaseproof paper and rub with olive oil. Pulse the butter, dried fruit and nuts, oats and flour in a food processor until the mix comes together and away from the sides, then pulse in the syrup until fully combined.

Transfer to the lined tin, flattening to the edges. Bake for 15 to 20 minutes, or until golden. Remove from the oven, slice into 16 squares ready to cut, and leave to cool in the tin for 5 minutes. Use the paper to lift out on to a wire rack, and leave to cool completely. Simple, easy, delicious - spread the word!`
  },
  {
    id: 19,
    title: "Walnut-Whip Affogato",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "4",
    time: "9 mins",
    category: "Dessert",
    ingredients: [
      "50g dark chocolate (70%)",
      "20g unsalted butter",
      "50g shelled unsalted walnut halves",
      "4 large scoops of vanilla ice cream",
      "4 long shots of espresso"
    ],
    method: `Melt the chocolate and butter with a pinch of sea salt in a heatproof bowl over a pan of gently simmering water, then remove. Reserving 4 perfect walnut halves for decoration, slice or crumble up the rest.

Roll your ice cream into nice round scoops and divide between four teacups. Scatter over the sliced or crumbled walnuts, pour a shot of hot espresso into each cup, stick a walnut proudly on top, then drizzle over the melted chocolate.`
  },
  {
    id: 20,
    title: "Berry Meringue Ripple",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "2",
    time: "8 mins",
    category: "Dessert",
    ingredients: [
      "2 large scoops of vanilla ice cream",
      "200g blueberries",
      "2 shop-bought meringues",
      "100g raspberries",
      "Dark chocolate (70%), to serve"
    ],
    method: `Get your ice cream out of the freezer. Put the blueberries into a non-stick frying pan with a splash of water and place on a high heat for 2 minutes, or until they all start to burst and get jammy, then remove from the heat.

Layering up as you like, crumble the meringues between glasses or bowls, halve and add the raspberries and a nice round scoop of ice cream to each, then spoon over the jammy blueberries and their juices. Shave or grate over a little chocolate and tuck in, rippling it all together in a wonderful collision of flavours.`
  },
  {
    id: 21,
    title: "Beef, Beets & Horseradish",
    author: "Jamie Oliver",
    book: "5 Ingredients",
    serves: "2",
    time: "14 mins",
    category: "Beef",
    ingredients: [
      "160g raw mixed-colour baby beets",
      "3 heaped teaspoons creamed horseradish",
      "3 heaped teaspoons half-fat crème fraîche",
      "50g watercress",
      "40g finely sliced bresaola"
    ],
    method: `Scrub the beets clean, reserving any nice leaves, then finely slice into matchsticks with good knife skills or using the julienne cutter on a mandolin (use the guard!). Dress with 1/2 a tablespoon each of extra virgin olive oil and red wine vinegar, the horseradish and creme fraiche, then season to perfection with sea salt and black pepper. Delicately toss with the watercress and any reserved beet leaves.

Divide up the bresaola between your plates, followed by the beet salad, then drizzle with 1 teaspoon of extra virgin olive oil, and serve.`
  },
  {
    id: 22,
    title: "Cauliflower Pickles",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "1 litre",
    time: "5 hrs 10 mins plus cooling",
    category: "Pickles & Chutneys",
    ingredients: [
      "500 g cauliflower, cut into florets",
      "2 tablespoons table salt",
      "3 tablespoons vegetable oil",
      "5 garlic cloves, finely sliced",
      "2 tablespoons finely shredded ginger",
      "10 small red chillies, thinly sliced",
      "2 teaspoons black mustard seeds",
      "1 teaspoon cumin seeds",
      "1 teaspoon ground turmeric",
      "1/2 teaspoon Kashmiri chilli powder",
      "2 cups (500 ml) apple cider vinegar"
    ],
    method: `Place the cauliflower in a colander, sprinkle with 1 teaspoon salt, cover with a lid and set aside at room temperature for 5 hours. This allows the cauliflower to soften slightly. Tip the cauliflower onto a dry cloth and rub off any excess liquid or salt. Don't rinse the cauliflower in water. Set aside.

Heat the oil in a wide-based pot over medium heat. Add the garlic, ginger and chilli and cook for 45 seconds or until softened but not coloured. Add the spices, stir to combine and cook for a further 30 seconds or until fragrant. Add the vinegar with the remaining salt, bring to the boil and simmer for 3 minutes. Remove from heat, add the cauliflower and stir to combine. Spoon into a 1 litre sterilised glass jar, making sure the cauliflower is covered with the liquid, and seal with a tight-fitting lid. Allow to cool before storing in the refrigerator until ready to serve. Enjoy these pickles within 2 weeks of making.`
  },
  {
    id: 23,
    title: "Chilli Mango Pickle",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "500 g",
    time: "40 mins plus cooling",
    category: "Pickles & Chutneys",
    ingredients: [
      "2 tablespoons vegetable oil",
      "1 red onion, minced",
      "2 garlic cloves, crushed",
      "1 teaspoon garam masala",
      "4 green cardamom pods, cracked",
      "2 small red chillies, minced",
      "1 tablespoon fresh curry leaves, finely sliced",
      "1 Granny Smith apple, peeled, cored and finely diced",
      "3 green or under-ripe mangoes, peeled and cubed",
      "330 g sugar"
    ],
    method: `Heat the oil in a large frying pan over medium heat. Add the onion, garlic, garam masala, cardamom, chilli and curry leaves and cook, stirring regularly, for 5 minutes or until softened. Add the apple and mangoes and cook for 5 minutes or until softened. Add the sugar and reduce heat to low and simmer for 30 minutes or until most of the liquid has evaporated.

Pour the hot pickle into hot sterilised glass jars and seal with tight-fitting lids. Keep for up to 1 year. Refrigerate after opening.`
  },
  {
    id: 24,
    title: "Tomato Kasundi",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "600 g",
    time: "1 hr plus cooling",
    category: "Pickles & Chutneys",
    ingredients: [
      "1 tablespoon brown mustard seeds",
      "160 ml malt vinegar",
      "1 tablespoon chopped fresh ginger",
      "6 garlic cloves",
      "8 small red chillies, minced",
      "1 tablespoon mustard oil",
      "1 tablespoon cumin seeds, toasted and ground",
      "1/2 teaspoon ground cloves",
      "2 teaspoons ground turmeric",
      "1 kg ripe tomatoes, peeled and roughly chopped",
      "1 tablespoon sea salt flakes"
    ],
    method: `Heat a frying pan over low heat. Add the mustard seeds and vinegar and cook for 5 minutes, taking care not to evaporate the vinegar. Set aside to cool.

Place the mustard seed vinegar, ginger, garlic and chilli in a food processor and blend until a smooth paste forms.

Heat the oil in a heavy-based frying pan over medium-low heat. Add the ground spices and cook for 15 seconds or until just fragrant. Add the mustard-cardamom paste and tomato, stir to combine and cook, stirring regularly, for 45 minutes or until the tomato has broken down. Add the sugar and salt, stir to combine and cook for a further 5 minutes. Taste and adjust seasoning, if necessary. Transfer to a food processor and pulse briefly to form a coarse paste. Pour into sterilised glass jars and seal with tight-fitting lids. Store in the pantry for up to 1 month. Refrigerate once opened.`
  },
  {
    id: 25,
    title: "Pork Vindaloo",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "6",
    time: "2 hrs 10 mins",
    category: "Curries",
    ingredients: [
      "1.2 kg pork neck",
      "2 teaspoons ground chilli",
      "2 teaspoons ground cumin",
      "1/2 teaspoon ground cloves",
      "1 tablespoon freshly ground black pepper",
      "1 teaspoon ground cinnamon",
      "1 teaspoon ground turmeric",
      "1/2 teaspoon ground cardamom",
      "6 garlic cloves, minced",
      "2 small red chillies, minced",
      "2 teaspoons minced ginger",
      "75 ml coconut vinegar, plus extra 2 tablespoons",
      "75 ml malt vinegar",
      "1/4 cup (60 ml) vegetable oil",
      "3 onions, thinly sliced",
      "100 ml tamarind liquid",
      "1 litre white chicken stock",
      "3 ripe tomatoes, roughly chopped",
      "1 tablespoon jaggery, shaved",
      "2 teaspoons sea salt flakes",
      "2 tablespoons fried garlic slices"
    ],
    method: `Cut the pork neck in half lengthwise then cut each piece into 4 cm-thick slices.

Place the ground spices, garlic, chilli, ginger and both vinegars in a bowl and stir to combine. Add the pork and set aside to marinate for 30 minutes.

Preheat oven to 160C. Heat the oil in a baking dish over medium heat and saute the onions for 3 minutes or until softened and starting to colour. Add the pork with the marinade and cook for 4-5 minutes on both sides. Add the tamarind liquid, stock, tomato and jaggery, cover with a lid and transfer to oven. Roast for 90 minutes or until the pork is tender.

Remove dish from oven and remove pork from the sauce. Set the pork aside in a warm place. Put the sauce in a saucepan over high heat and bring to the boil. Cook until reduced by half or until slightly thickened. Season the sauce with the extra coconut vinegar and salt, taste and adjust seasoning, if necessary.

Slice the meat into 2 cm-thick slices, arrange on plates and spoon over the sauce. Sprinkle with fried garlic and serve with steamed basmati rice.`
  },
  {
    id: 26,
    title: "Black Pepper Chicken and Onion Curry",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "4",
    time: "2 hrs 30 mins",
    category: "Curries",
    ingredients: [
      "1 tablespoon ginger garlic paste, see recipe page 436",
      "1 teaspoon sea salt flakes",
      "2 tablespoons lemon juice",
      "2 teaspoons ground turmeric",
      "2 teaspoons ground coriander",
      "1 teaspoon chilli powder",
      "1 tablespoon freshly ground black pepper",
      "4 x 180 g chicken marylands, cut into thigh and leg joints",
      "100 ml vegetable oil",
      "2 brown onions, sliced lengthwise",
      "1/2 cup onion puree (blend 1 white onion with 2 tablespoons vegetable oil)",
      "2 tablespoons finely shredded ginger",
      "4 tablespoons coriander leaves, roughly chopped",
      "2 tablespoons fried shallot slices, see Glossary"
    ],
    method: `Place the ginger garlic paste, salt, lemon juice, turmeric, coriander, chilli and half the pepper in a bowl and mix to combine. Rub into the chicken. Place in the fridge to marinate for 2 hours.

Heat the oil in a large frying pan over medium heat. Add the remaining black pepper and the onion and cook, stirring, for 5 minutes or until softened and starting to colour. Reduce heat slightly, stir in the onion puree and cook for a further 10 minutes or until onion is browned. Increase heat to medium-high, add the chicken with its marinade and cook for 5 minutes to remove any excess liquid. Add 1 cup (250 ml) water and simmer, turning the chicken halfway through, for 15 minutes or until chicken is just cooked through. Check seasoning and add a little extra salt, if necessary. Transfer to a serving dish and garnish with shredded ginger, coriander leaves and fried shallots.`
  },
  {
    id: 27,
    title: "Eggplant Pickle",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "800 g",
    time: "45 mins plus cooling",
    category: "Pickles & Chutneys",
    ingredients: [
      "4 x 300 g purple eggplants, peeled and diced into 2 cm cubes",
      "1 teaspoon table salt",
      "2 cups (500 ml) vegetable oil",
      "1/2 cup (125 ml) mustard oil",
      "1 tablespoon mustard seeds",
      "1 tablespoon fennel seeds",
      "1 tablespoon cumin seeds",
      "1/2 cup fresh curry leaves",
      "1 teaspoon Kashmiri chilli powder",
      "1 tablespoon ground turmeric",
      "160 ml white vinegar",
      "3 tablespoons tamarind puree",
      "2 tablespoons sea salt flakes"
    ],
    method: `Sprinkle the eggplant with table salt and set aside to drain in a colander for 10 minutes. Squeeze out excess moisture and pat dry with a cloth. Don't use water to wash the eggplant, as the flesh will become mushy.

Heat the vegetable oil in a deep-fryer or large saucepan until temperature reaches 180C. Add eggplant in small batches and fry for 4 minutes or until golden. Set aside to drain on paper towel.

Heat the mustard oil in a large frying pan over medium heat. Add the mustard, fennel and cumin seeds with the curry leaves and cook, being careful not to burn, for 30 seconds or until fragrant. Add the ginger garlic paste and cook for 2 minutes. Add the ground spices and cook for 30 seconds. Stir through the vinegar, tamarind, sugar and salt and cook for 5 minutes. Add the fried eggplant, reduce heat to medium-low and cook for a further 5 minutes or until flavoursome and slightly sticky. Pour into sterilised glass jars and seal with tight-fitting lids. Store in the refrigerator for up to 1 month.`
  },
  {
    id: 28,
    title: "Tomato Duck Curry",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "4",
    time: "1 hr 20 mins",
    category: "Curries",
    ingredients: [
      "100 ml vegetable oil",
      "1/2 teaspoon cumin seeds",
      "1 teaspoon black mustard seeds",
      "1 cinnamon stick",
      "4 green cardamom pods",
      "3 white onions, finely sliced",
      "1 tablespoon ginger garlic paste, see recipe page 436",
      "1 teaspoon chilli powder",
      "1 teaspoon ground turmeric",
      "2 teaspoons ground cumin",
      "4 duck marylands, cut into thigh and leg joints",
      "2 ripe tomatoes, chopped",
      "1 tablespoon tomato paste",
      "1 cup (250 ml) freshly squeezed orange or mandarin juice",
      "1/2 teaspoon garam masala",
      "2 tablespoons chopped coriander leaves"
    ],
    method: `Heat 2 teaspoons of oil in a wide-based frying pan over medium-low heat. Add the spices and cook until they start to pop, stirring occasionally and taking care not to burn, for 10 minutes or until just starting to brown. Add the chilli and ginger garlic paste and cook for 2 minutes or until fragrant. Stir through the ground cumin and cook for a further 1 minute. Add the duck pieces and mix thoroughly with the onion, using tongs to roll the pieces in the pan to coat. Cook for 2-3 minutes before adding the tomato, tomato paste, salt, orange juice and 1/2 cup (125 ml) water. Bring to the boil and reduce heat to low and simmer, turning the duck halfway through cooking, for 45 minutes or until duck is tender. Add a little extra water if the sauce dries out too much. The sauce should cling to the duck when finished, not be too wet. Remove the cinnamon stick. Season with salt and sprinkle with the garam masala. Top with the coriander leaves and serve with chapati.`
  },
  {
    id: 29,
    title: "Konkan Fish and Eggplant Curry",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "8",
    time: "1 hr 10 mins",
    category: "Curries",
    ingredients: [
      "1 dried kokum, see Glossary",
      "1/2 cup (90 g) rice flour",
      "2 teaspoons sea salt flakes",
      "1 kg white fish fillets, trimmed, skin removed and cut into 5 cm pieces",
      "1 litre vegetable oil, for deep-frying",
      "2 x 250 g purple eggplants, cut into 4 cm pieces",
      "2 tablespoons coconut oil",
      "1 teaspoon brown mustard seeds",
      "3 tablespoons fennel seeds",
      "20 fresh curry leaves",
      "1/4 teaspoon dried chilli flakes",
      "1 red onion, finely sliced lengthwise",
      "1 1/2 tablespoons ginger garlic paste, see recipe page 436",
      "3 small red chillies, minced",
      "1 teaspoon ground turmeric",
      "1 teaspoon ground cumin",
      "1 teaspoon Kashmiri chilli powder",
      "1 tablespoon freshly ground black pepper",
      "100 ml tamarind puree",
      "1/2 cup (125 ml) fresh tomato puree (blend 2 ripe tomatoes)",
      "1 1/2 cups (375 ml) coconut cream",
      "1 long red chilli, halved, deseeded and sliced diagonally",
      "1 long green chilli, halved, deseeded and sliced diagonally",
      "1/2 cup coriander leaves",
      "1/4 cup fried shallot slices, see Glossary",
      "1/4 cup fried curry leaves"
    ],
    method: `Soak the kokum in 100 ml water for 30 minutes. Discard kokum and reserve water.

Season the rice flour with a little salt and pepper and dust the fish in the flour to lightly coat, shaking off any excess. Heat the oil in a deep-fryer or large saucepan to 180C. Fry the fish in batches, 2 pieces at a time, taking care not to break it. Remove and drain on paper towel. In the same oil, fry the eggplant for 3-4 minutes or until golden. Drain and set aside.

To make the curry gravy, heat the coconut oil in a wide-based pan over low heat. Add the mustard and fennel seeds and cook for 30 seconds or until they start to pop. Add the curry leaves and chilli flakes and cook for 30 seconds. Add the onion and cook until softened, around 2 minutes. Stir through the ginger garlic paste and cook, stirring frequently, for 2 minutes or until softened.

Mix together the ground spices and salt in a small bowl. Add to the onion, stir to combine and cook for a further 1 minute or until fragrant. Add the reserved kokum water, tamarind, tomato puree and coconut cream and bring to a simmer. Reduce heat to low and simmer for 5 minutes. Add the red and green chilli, fried fish and eggplant and stir to combine. Cook for a further 5 minutes before removing from heat. Stir through the coriander and garnish with fried shallots and curry leaves. Serve with steamed rice and pappadams.`
  },
  {
    id: 30,
    title: "Yoghurt Baked Duck",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "4",
    time: "1 hr 25 mins",
    category: "Poultry",
    ingredients: [
      "4 x 180 g duck marylands",
      "170 ml mustard oil",
      "2 teaspoons freshly minced garlic",
      "1 red onion, finely diced",
      "1 tablespoon white vinegar",
      "2 tablespoons freshly chopped coriander leaves",
      "1 teaspoon freshly minced green chilli",
      "2 tablespoons mustard oil",
      "1 tablespoon Kashmiri chilli powder",
      "1 tablespoon ground coriander",
      "2 teaspoons ground turmeric",
      "2 teaspoons sea salt flakes",
      "2 tablespoons ginger garlic paste, see recipe page 436",
      "225 g thick plain yoghurt",
      "75 ml buttermilk"
    ],
    method: `To make the yoghurt marinade, place all the ingredients together in a bowl and mix to combine. Massage the marinade into the duck until thoroughly coated. Set aside for 30 minutes.

Heat the mustard oil in a large, deep saucepan over medium heat. Add the garlic and onion and cook, stirring, for 3 minutes or until softened and starting to colour. Add the duck with the marinade and 100 ml water and stir to combine. Cover with a lid, reduce heat to low and simmer for 25 minutes. Turn the duck pieces over in the gravy and cook for a further 25 minutes or until cooked. You may need to add a little extra water if the gravy dries out too much. Remove lid, add the vinegar and cook for 2-3 minutes. Remove from heat and stir through the coriander and chilli. Serve with chapati or roti.`
  },
  {
    id: 31,
    title: "Fried Turmeric Fish with Coconut Beetroot Salad",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "4",
    time: "35 mins",
    category: "Seafood",
    ingredients: [
      "1/2 teaspoon chilli powder",
      "1 teaspoon ground turmeric",
      "1 teaspoon freshly ground black pepper",
      "1 tablespoon minced ginger",
      "3 garlic cloves, minced",
      "2 teaspoons minced fresh turmeric",
      "2 teaspoons sea salt flakes",
      "1 tablespoon coconut vinegar",
      "4 x 150 g wild barramundi portions, cut from centre of the fillet for even thickness",
      "1/4 cup (60 ml) vegetable oil",
      "4 tablespoons coconut beetroot salad, to serve, see Salads page 81",
      "1 punnet Swiss chard cress, snipped",
      "1 punnet mustard cress, snipped",
      "2 tablespoons fried curry leaves"
    ],
    method: `Place the ground spices, ginger, garlic, turmeric, salt and coconut vinegar in a large bowl and mix to combine. Add the fish and toss gently to coat. Cover and set aside to marinate for 20 minutes.

Heat a frying pan over medium heat. Add the oil and fry the fish, skin-side down, for 4 minutes or until skin is crisp. Add a splash of water, making sure the paste doesn't burn, reduce the heat slightly, if necessary. Turn the fish and cook on the other side for a further 3-4 minutes, depending on the thickness of the fish, or until cooked through.

Divide fish between plates and spoon over the coconut beetroot salad. Scatter with the Swiss chard and mustard cress and fried curry leaves to serve.`
  },
  {
    id: 32,
    title: "Black Pepper Prawns",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "4",
    time: "30 mins",
    category: "Seafood",
    ingredients: [
      "1/2 cup grated fresh coconut",
      "1 tablespoon vegetable oil",
      "1 teaspoon brown mustard seed",
      "3 small garlic cloves, crushed",
      "20 fresh curry leaves",
      "1 brown onion, finely diced",
      "2 small green chillies",
      "1 tablespoon minced ginger",
      "2 tomatoes, chopped",
      "1 teaspoon freshly ground black pepper",
      "1/4 teaspoon ground turmeric",
      "2 teaspoons ground coriander seed",
      "1 teaspoon ground cumin",
      "1 teaspoon sea salt flakes",
      "12 x 120 g raw jumbo king prawns",
      "1 teaspoon lime juice",
      "1 tablespoon shredded coriander leaves"
    ],
    method: `Preheat oven to 160C. Scatter the coconut on a baking tray and roast for 5-6 minutes or until lightly coloured. Use a mortar and pestle to grind to a paste and set aside. Increase oven temperature to 200C.

Heat the oil in a deep frying pan over medium heat. Add the mustard seeds, garlic and curry leaves and cook for 1 minute or until fragrant. Add the onion and cook for 2 minutes or until softened. Stir in the green chilli and ginger and cook for 1 minute. Add the tomato and cook for 5 minutes or until softened. Add the ground spices and salt and cook for a further 1 minute. Add 3 tablespoons water, stir to combine and cook for 3 minutes or until sauce is thickened. Stir through the roasted coconut paste and remove from heat. Set aside.

Without removing the shells, butterfly the prawns by making a split down the centre of the prawn underside from head-to-tail, ensuring prawns stay in one piece. Spoon half the sauce onto a baking tray and top with the prawns, shell-side down, in a single layer. Spoon over the remaining sauce and bake for 6-8 minutes or until cooked through. Drizzle with lime juice and sprinkle with shredded coriander to serve.`
  },
  {
    id: 33,
    title: "Tamarind Prawns",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "6",
    time: "25 mins",
    category: "Seafood",
    ingredients: [
      "1 teaspoon ground turmeric",
      "1 teaspoon Kashmiri chilli powder",
      "2 teaspoons roasted ground coriander",
      "1 teaspoon sea salt flakes",
      "1/3 cup (80 ml) vegetable oil",
      "500 g raw king prawn meat, peeled (weight after shells removed), deveined and butterflied",
      "6 oven-roasted cherry tomatoes, halved",
      "3 tablespoons freshly chopped coriander leaves",
      "4 tablespoons fried curry leaves",
      "3 tablespoons sunflower oil",
      "1 teaspoon brown mustard seeds",
      "1 teaspoon fenugreek seeds",
      "6 red shallots, finely diced",
      "2 small green chillies, minced",
      "1 tablespoon ginger garlic paste, see recipe page 436",
      "12 fresh curry leaves",
      "2 ripe tomatoes, seeded and chopped",
      "1 teaspoon Kashmiri chilli powder",
      "1/2 teaspoon ground turmeric",
      "1 teaspoon roasted ground coriander",
      "2 teaspoons sea salt flakes",
      "1 tablespoon tamarind puree",
      "1 tablespoon caster sugar"
    ],
    method: `Place the turmeric, chilli powder, ground coriander, salt and vegetable oil in a bowl and mix to make a paste. Add the prawns and toss to coat well. Set aside.

To make the tamarind sauce, heat the oil in a frying pan over medium heat. Add the mustard seeds and fenugreek seeds and cook for 30 seconds or until they start to pop, taking care not to let them burn. Add the shallot and green chilli and cook for 2 minutes or until softened but not coloured. Stir in the ginger garlic paste and curry leaves and cook for 1 minute. Add the tomato and cook for 2 minutes or until softened. Add the ground spices, salt, tamarind and sugar and bring to a simmer. Cook for 5 minutes or until the sauce thickens. Remove from heat and set aside. If you want to make the sauce ahead of time, you'll need to reheat it in a frying pan or saucepan. Make sure it's hot when the prawns are being cooked, so you can do the final assembly.

To cook the prawns, heat a frying pan over high heat. Add the prawns and cook for 3 minutes or until half-cooked and starting to colour. Add the tamarind sauce to the prawns with the roasted cherry tomato and stir to combine. Cook for 1 minute only, just enough to warm through, remove from heat and stir through the chopped coriander. Top with fried curry leaves to serve.`
  },
  {
    id: 34,
    title: "Chicken Pepper Fry",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "4",
    time: "40 mins",
    category: "Poultry",
    ingredients: [
      "2 tablespoons vegetable oil",
      "1 cinnamon stick",
      "2 green cardamom pods, cracked",
      "2 white onions, finely diced",
      "2 tablespoons ginger garlic paste, see recipe page 436",
      "1 tablespoon curry leaves",
      "2 tomatoes, seeded and diced",
      "2 teaspoons sea salt flakes",
      "1 kg chicken wings, wing tips removed",
      "2 tablespoons fried curry leaves",
      "2 tablespoons coriander seeds",
      "1 1/2 teaspoons cumin seeds",
      "2 teaspoons black peppercorns",
      "2 small dried chillies"
    ],
    method: `To make the black pepper masala, place all the ingredients in a frying pan over low heat and dry roast for 1 minute or until fragrant. Allow to cool before grinding to a fine powder in a spice grinder.

Heat the oil in a heavy-based frying pan over medium heat. Add the cinnamon and cardamom and cook for 20 seconds. Add the onions and cook for 4 minutes or until softened and starting to colour. Stir in the black pepper masala and cook for 1 minute or until fragrant. Add the ginger garlic paste, curry leaves, tomato and salt and cook, stirring, for 2 minutes. Add the chicken and cook for 2 minutes, stirring to coat the chicken in the spice mix. Add 100 ml water (the water is to stop the masala base from burning, not to make a sauce), cover pan with a lid, reduce heat to low and cook for 6 minutes. Turn the chicken and cook for a further 6 minutes or until tender. The chicken should be nicely coated with the cooked masala paste. Stir through the lime juice and discard the cinnamon stick. Top with fried curry leaves and serve with appams or steamed rice.`
  },
  {
    id: 35,
    title: "Roadside Chickpea Salad",
    author: "Christine Mansfield",
    book: "Indian Cooking Masterclass",
    serves: "6",
    time: "20 mins",
    category: "Salads",
    ingredients: [
      "100 g sprouted mung bean sprouts (or mixed grains)",
      "300 g cooked chickpeas (canned is fine)",
      "75 g cooked freekeh (green wheat)",
      "2 tablespoons pomegranate seeds",
      "2 tablespoons sultanas",
      "150 g cooked potato, cut into 5 mm dice",
      "2 ripe tomatoes, seeded and diced",
      "1 small red onion, finely diced",
      "2 tablespoons shredded coriander leaves",
      "2 tablespoons pumpkin seeds",
      "1 tablespoon toasted white sesame seeds",
      "1 tablespoon pistachios, roughly chopped",
      "1 teaspoon sea salt flakes",
      "1 tablespoon lime juice",
      "1/4 cup (60 ml) grapeseed oil",
      "2 teaspoons green mango chutney, see Relishes page 361",
      "3 pappadams, cut into thin strips and deep-fried"
    ],
    method: `Place the mung bean sprouts, chickpeas, freekeh, pomegranate seeds, sultanas, potato, tomato, onion and coriander in a bowl and stir to combine. Set aside.

Place the pumpkin seeds in a frying pan over low heat and cook until toasted, taking care not to burn. Add to the salad with the sesame seeds, pistachios and grapeseed oil and stir through the salad. Add the chutney and stir thoroughly to combine. Top with the fried pappadam strips and serve immediately.`
  },
  {
    id: 36,
    title: "Spaghetti carbonara",
    author: "Andreas Papadakis",
    book: "Tipo 00",
    serves: "2",
    time: "50 mins",
    category: "Pasta",
    ingredients: [
      "75 g guanciale",
      "about 500 ml chicken stock",
      "parmesan rinds, if you have any saved up",
      "2 egg yolks",
      "3 tablespoons finely grated pecorino (pepato or romano), plus extra to serve",
      "225 g quality dried spaghetti",
      "freshly ground pepper"
    ],
    method: `Remove the skin from the guanciale (reserving it for the stock), then cut the guanciale into 5 mm (1/4 inch) dice.

Bring 400 ml (14 fl oz) of the chicken stock to the boil and add the reserved guanciale skin, along with any parmesan rinds you may have, then simmer gently for 30 minutes. You don't want the stock to reduce too much, so cook it over very low heat. You should end up with about 250 ml (1 cup) - make up this amount with more stock, if needed.

Put the diced guanciale into a frying pan over very low heat and cook slowly until all the fat is rendered and it becomes very crispy - this could take up to 15 minutes.

In the meantime, use a whisk or stick blender to mix the egg yolks and pecorino into the warm stock mixture until emulsified.

Once the guanciale is done, use a slotted spoon to remove the crisp guanciale and set aside. Strain the rendered fat into the egg yolk mixture and whisk or blend again, then pour back into the frying pan and keep warm.

Cook the spaghetti in plenty of boiling salted water until al dente, according to the instructions on the package.

Drain the pasta and add to the frying pan, then toss until the sauce thickens and coats the pasta. Grind in a generous amount of pepper, add the crisp guanciale and toss another couple of times - you may need to adjust the consistency with a little more stock.

Divide between warmed bowls and serve with more grated pecorino.`
  },
  {
    id: 37,
    title: "Stracciatella with pickled raisins, radicchio & saffron",
    author: "Andreas Papadakis",
    book: "Tipo 00",
    serves: "4",
    time: "1 hr 15 mins",
    category: "Salads",
    ingredients: [
      "50 g sorghum - optional",
      "200 g stracciatella",
      "1/2 head of radicchio, really thinly sliced",
      "sea salt",
      "75 g raisins",
      "25 ml white wine vinegar",
      "1 tablespoon caster (superfine) sugar",
      "0.25 g (3/4 teaspoon) saffron threads",
      "80 ml white wine vinegar",
      "50 ml vegetable oil",
      "50 ml olive oil"
    ],
    method: `For the pickled raisins, put the raisins into a heatproof bowl. In a small non-aluminium pan, bring the vinegar, sugar and 50 ml (1 1/2 fl oz) of water to the boil, then pour it over the raisins and let them soak, covered, for about an hour. Transfer the raisins, with their soaking liquid, to a food processor and blend into a puree.

For the saffron dressing, put the saffron and vinegar into a small non-aluminium pan with 125 ml (1/2 cup) of water and a pinch of salt. Bring to the boil, then simmer until reduced by two-thirds - you should be left with about 2 1/2 tablespoons. Let the saffron reduction cool to room temperature, then slowly drizzle in the oils, while blending with a stick blender or hand whisk to emulsify.

If using sorghum, cook it in a pan of lightly boiling salted water until tender, about an hour, then drain well.

To serve, put the stracciatella into a bowl and generously dress with most of the saffron dressing, then spoon the raisins and sorghum over the top. Dress the radicchio with the remaining saffron dressing and a pinch of salt, then use to cover the stracciatella.`
  },
  {
    id: 38,
    title: "Fermented mushroom risotto",
    author: "Andreas Papadakis",
    book: "Tipo 00",
    serves: "4",
    time: "6 days",
    category: "Risotto",
    ingredients: [
      "2 large shallots, finely chopped",
      "2 tablespoons olive oil",
      "320 g Vialone Nano rice",
      "80 ml white vermouth, such as Cocci Americano, or white wine",
      "100 g cold unsalted butter, diced",
      "125 g finely grated parmesan",
      "sea salt",
      "500 g field mushrooms, coarsely chopped",
      "2 large shallots, coarsely chopped",
      "2 teaspoons thyme leaves",
      "2 litres chicken or vegetable stock"
    ],
    method: `For the stock, lightly sprinkle the mushrooms with salt and leave in a warm place in the kitchen for a few hours, preferably overnight. This draws out the juices from the mushrooms and helps to oxidise them, intensifying their flavour.

Put the mushrooms, shallot and thyme into a stockpot or large saucepan, then pour in the stock. Bring to a simmer and cook over low heat for 1 1/2 hours, then take off the heat, cover and let it rest for 30 minutes. Strain the stock through a colander and squeeze the mushrooms to extract as much liquid as possible - you should have about 1-1.5 litres (4-6 cups). Store your stock in the fridge, where it will last well for up to a week, or freeze for longer storage. Keep the mushrooms aside for fermenting.

To lacto-ferment the mushrooms, you will need to weigh them, then make a brine using 2 per cent of the mushrooms' weight in salt - so, if the mushrooms weigh 300 g (10 1/2 oz), you'll need to dissolve 6 g (1/8 oz) of sea salt in 1 litre (4 cups) of filtered or bottled water. Pack the mushrooms into a sterilised 500 ml (2 cup) jar, then pour in enough of the brine to completely cover the mushrooms. Put the lid on the jar and leave at room temperature, away from sunlight, for 4-7 days, briefly opening the lid each day to allow any gases to escape. (If you have a vacuum sealer, you can use that to ferment the mushrooms instead: just seal the mushrooms in a bag with 2 per cent of their weight in salt - you will see that it's working once the bag starts filling up with air.)

After 4 days, taste a little of the ferment each day to check on its progress, resealing and leaving for longer, if needed. When it has reached the desired strength of flavour, strain off the liquid, transfer the fermented mushrooms to a blender or food processor and pulse to a coarsely chopped paste. (If you're not using it right away, the paste can be kept in the fridge for up to 6 months.)

When you're ready to make the risotto, bring your mushroom stock to the boil and keep warm. Place a wide pan over medium-low heat and saute the shallot in the olive oil until translucent. Add the rice and lightly toast for 2 minutes, then pour in the vermouth or wine and let it evaporate completely. Continue to cook the rice, adding the stock one ladle at a time and stirring every couple of minutes.

When almost all of the stock has been absorbed, about 15 minutes in, the rice should be 90 per cent cooked. If not, add some more stock or water and cook it for a little longer - you want the rice to have a good bite without being crunchy.

Now proceed with the 'mantecatura' (to make the risotto creamy), stirring in the cold butter one piece at a time. Once that's done, stir in 2 tablespoons of your fermented mushroom paste, then add the parmesan a handful at a time and keep stirring until the risotto is creamy and smooth. If it seems dry, add a little more stock or water. Check for seasoning, but you shouldn't need any as the fermented mushrooms are quite salty.

Serve the risotto in warmed shallow bowls.`
  },
  {
    id: 39,
    title: "Spaghetti with cured rainbow trout, mussels & tomato butter",
    author: "Andreas Papadakis",
    book: "Tipo 00",
    serves: "2",
    time: "1 hr 15 mins",
    category: "Seafood",
    ingredients: [
      "225 g quality dried spaghetti - or 1/2 quantity master pasta dough",
      "30 cm piece of rainbow trout, cut into strips 30 cm long and 2 mm wide",
      "50 g fine salt",
      "25 g white sugar",
      "2 rainbow trout fillets, skinned and pin-boned",
      "1 tablespoon olive oil",
      "1 clove of garlic",
      "1 sprig of thyme",
      "500 g mussels, scrubbed and de-bearded",
      "50 ml dry white wine",
      "60 g unsalted butter",
      "3 anchovy fillets",
      "1/2 teaspoon fennel seeds",
      "250 g ripe Black Russian tomatoes, grated on a box grater",
      "1 clove of garlic, finely chopped",
      "1/2 teaspoon fennel seeds",
      "1/2 teaspoon chilli flakes",
      "olive oil",
      "squeeze of lemon juice",
      "sea salt",
      "sea herbs, such as purslane, samphire or seablite, if available"
    ],
    method: `To cure the rainbow trout, first make a brine by bringing 500 ml (2 cups) of water, the salt and sugar to the boil and stirring until dissolved. Put the brine in the fridge until completely cold, then submerge the trout in it for 45 minutes, drain and pat dry.

To steam the mussels, place a large saucepan over medium-high heat. Add the olive oil, garlic, thyme, mussels and wine all at once, covering with a lid straightaway to create steam. Cook until the mussels are just open, 2-3 minutes. Pick the mussels out of their shells, then strain the juices through a fine sieve and reserve for the tomato butter.

For the tomato butter, melt the butter with the anchovies and fennel seeds in a saucepan over low heat. Once the anchovies start to break down, add the grated tomatoes and reserved mussel juices. Bring to a simmer, cover with a lid and cook for 45 minutes over the lowest possible heat, stirring occasionally to make sure it doesn't catch on the bottom. Let it cool for 10 minutes, then blend with a stick blender until smooth. Pass through a sieve and set aside.

To finish, place a large frying pan over medium-low heat. Saute the garlic, fennel seeds and chilli flakes in a little olive oil until the garlic is translucent. Add the mussels and tomato butter and bring to a simmer.

Preheat the oven to 70C (158F) fan-forced. Generously dress the trout fillets with olive oil and heat in the oven for 5-6 minutes until just warm.

In the meantime, cook the spaghetti in boiling salted water until al dente, according to the instructions on the package for dried, or 3-4 minutes for fresh.

Drain the pasta and add to the frying pan, toss together for 1 minute, then add the lemon juice and taste for salt.

Divide the spaghetti between warmed bowls, placing a trout fillet on top of each one. Finish with some local sea herbs, if you have them.`
  },
  {
    id: 40,
    title: "Fusilli al ferretto with puttanesca sauce",
    author: "Andreas Papadakis",
    book: "Tipo 00",
    serves: "4",
    time: "1 hr 40 mins",
    category: "Pasta",
    ingredients: [
      "300 g '00' flour",
      "100 g wholemeal flour",
      "1 teaspoon sea salt",
      "1 tablespoon olive oil",
      "1 teaspoon chilli flakes",
      "2 teaspoons fennel seeds",
      "1/2 teaspoon coriander seeds",
      "100 g anchovy fillets",
      "150 ml olive oil",
      "2 cloves of garlic, thinly sliced",
      "2 x 400 g tins of peeled tomatoes, preferably Italian",
      "40 g capers",
      "60 g mixed olive cheeks",
      "4 tablespoons finely grated pecorino"
    ],
    method: `However, this dough is also easy to mix by hand. In a large bowl, combine both flours and the salt. Make a well in the centre and pour in 200 g (7 oz) of water. With a fork, slowly mix the water with the flour until it has a crumble-like consistency. Add the olive oil, then transfer the dough to a clean work surface and knead with your palms, pushing forward and folding, until the dough is elastic and smooth but not too soft, about 10 minutes.

Wrap the dough really tightly in plastic film or reusable food wrap and set aside at room temperature for at least 30 minutes. I find it better to use this dough on the same day it's made.

To shape the fusilli, on a lightly floured workbench or wooden board, cut off a piece of dough and roll it into a long, skinny log about 5 mm (1/4 inch) thick, then cut 4-5 cm (1 1/2-2 inches) long strips off the log. Place your ferretto (or knitting needle or skewer) at a 45-degree angle on one of the long sides of the strip and slowly roll forward, lightly pressing evenly on both sides of the ferretto. When the spiral is complete, gently pull it away from the ferretto and place on a flour-dusted surface. Repeat until all the fusilli are shaped, then leave to dry for 1-2 hours.

For the puttanesca sauce, place a heavy-based saucepan over medium-low heat and toast the chilli flakes, fennel seeds and coriander seeds for 3-4 minutes, watching them carefully as they can quickly burn. Add the anchovies and their oil, together with the olive oil and garlic, and cook over the lowest possible heat until the anchovies break down, then add the tomatoes and cook, still over the lowest possible heat, for 1 hour. Pass the sauce through a fine sieve and discard all the seeds - you should have an intense, oily sauce.

Cook the fusilli in plenty of boiling salted water until al dente, about 3-4 minutes, depending on how long the pasta has been drying for.

In the meantime, to finish, place a large frying pan over medium-low heat and warm the capers and olive cheeks for 2-3 minutes. Add the sauce and bring to a simmer.

Drain the pasta and add to the frying pan, then toss thoroughly, making sure the fusilli are well coated with the sauce. Stir in the pecorino and taste for salt.

Serve in warmed bowls.`
  },
  {
    id: 41,
    title: "Casarecce with pork sausage & radicchio",
    author: "Andreas Papadakis",
    book: "Tipo 00",
    serves: "2",
    time: "20 mins",
    category: "Pork",
    ingredients: [
      "200 g sausage meat (see page 220) or Italian-style pork and fennel sausages, casings removed",
      "2 cloves of garlic, finely chopped",
      "1/2 long red chilli, finely chopped",
      "1 teaspoon finely chopped sage leaves",
      "50 ml dry white wine",
      "75 g quality radicchio (about a small head), washed and torn into large chunks",
      "2 tablespoons finely grated parmesan",
      "1 tablespoon finely chopped flat-leaf parsley leaves",
      "olive oil",
      "sea salt and freshly ground pepper"
    ],
    method: `To cook the sausage, place a large frying pan over medium-high heat and add 2 tablespoons of olive oil. When the oil is hot, add the sausage meat in large pieces and fry for about 4-5 minutes, or until golden all over.

Reduce the heat to low, add the garlic, chilli and sage and cook for 1-2 minutes, making sure the garlic doesn't get too dark. Pour in the wine, scraping to deglaze the pan, and simmer until it has almost completely evaporated.

In the meantime, cook the casarecce in plenty of boiling salted water until al dente, according to the instructions on the package.

To finish, pour a ladle of the boiling pasta water over the sausage mixture, then add the radicchio and cook for 1 minute, just to soften it a little.

Drain the pasta, reserving some of the pasta water, and add to the sausage mixture and radicchio, along with the parmesan and parsley. Toss everything together thoroughly, then taste for salt, toss again and add some of the reserved pasta water, if needed.

Serve in warmed bowls, with a drizzle of olive oil and a heap of freshly ground pepper.`
  },
  {
    id: 42,
    title: "Gnocchi with duck & porcini ragu",
    author: "Andreas Papadakis",
    book: "Tipo 00",
    serves: "2",
    time: "2 hrs 30 mins",
    category: "Poultry",
    ingredients: [
      "6 duck legs, preferably corn-fed",
      "1 carrot, diced",
      "1 brown onion, diced",
      "2 large cloves of garlic, finely chopped",
      "1/4 cup porcini, soaked in 250 ml warm water for about 15 minutes",
      "100 g tomato paste (concentrated puree)",
      "125 ml dry white wine",
      "750 ml chicken stock",
      "2 sprigs of sage",
      "1 sprig of thyme",
      "1 bay leaf",
      "sea salt",
      "1.5 kg Sebago or Muscat Burbank potatoes",
      "300 g '00' flour",
      "50 g finely grated parmesan",
      "2 teaspoons sea salt",
      "20 g egg (from 1 egg), pinch of freshly grated nutmeg, olive oil",
      "50 g unsalted butter",
      "handful of chopped flat-leaf parsley leaves",
      "35 g finely grated parmesan",
      "40 g thinly shaved pecorino pepato"
    ],
    method: `For the duck ragu, take the duck legs out of the fridge about an hour beforehand, season with salt and allow to come to room temperature.

Preheat the oven to 150C (300F) fan-forced.

Place a large heavy-based saucepan over medium heat. When it is hot, add the duck legs, skin side down, to render the fat, and cook until golden brown, about 5-6 minutes. Turn the legs over and cook on the other side for 2 minutes, then transfer to an ovenproof braising pan.

Next add the carrot, onion and garlic to the saucepan and cook over medium-low heat until soft, about 3-4 minutes.

Using a slotted spoon, gently lift out the soaked porcini, disturbing the liquid as little as possible - if any dirt has been dislodged from the mushrooms by the soaking liquid, you want it to fall to the bottom (reserve the liquid for later). Coarsely chop the porcini and add to the pan. Cook for 3 minutes, then add the tomato paste and let it caramelise for 2 minutes. Pour in the wine, stirring to deglaze, then simmer until reduced to a thick paste. Carefully add three-quarters of the mushroom liquid, leaving behind any grit or dirt, then add the stock and herbs, bring to the boil and season with salt.

Pour the contents of the frying pan over the duck legs, cover really tightly with a lid or foil and cook in the oven for 1 1/2 hours, or until the meat falls off the bone.

Meanwhile, for the gnocchi, wash the potatoes and put them into a pan of cold salted water. Bring to the boil, then simmer until tender (about 40 minutes), and drain. When the potatoes are cool enough to handle, peel off the skins and discard. Pass the peeled potatoes through a drum sieve, cover with a clean tea towel and leave to cool completely.

Weigh out 1 kg (2 lb 4 oz) of the potato and mix with the other gnocchi ingredients until you have a smooth dough. Take care not to overwork. Divide the dough into six balls. Working with one ball at a time, roll on a lightly floured surface to form a log 1.5 cm (5/8 inch) wide, then cut into pieces 1.5 cm (5/8 inch) long. Repeat with the remaining dough.

Cook a third of the gnocchi in plenty of boiling salted water until they rise to the surface, about 2 minutes. Using a slotted spoon, transfer the gnocchi to a bowl of iced water to stop the cooking, then drain and lightly oil them, so they don't stick together. (The rest of the gnocchi - if left uncooked - can be kept in the freezer for up to a month and cooked from frozen.)

Remove the ragu from the oven, uncover, and leave to rest for 15 minutes. Take the duck legs out of the liquid and, when cool enough to handle, pick the meat off the bones in big chunks, discarding the skin, bones and herb stalks. Return the meat to the ragu and stir well.

To finish, put a third of the ragu into a large frying pan and bring to a simmer before stirring through the butter and parsley.

Re-heat the gnocchi in boiling water until they float, then drain and add to the frying pan. Toss them with the ragu for 30 seconds, then add the parmesan and toss for another 30 seconds until the ragu has emulsified.

Serve in warmed bowls, with the thinly shaved pecorino pepato.`
  },
  {
    id: 43,
    title: "Tagliatelle with rabbit, olives & oregano",
    author: "Andreas Papadakis",
    book: "Tipo 00",
    serves: "2",
    time: "2 hrs 10 mins",
    category: "Game",
    ingredients: [
      "225 g dried tagliatelle - or 240 g master pasta dough, rolled out to 3 mm thickness, then cut into strips 30 cm long and 1.5 cm wide, lightly dusted with semolina flour",
      "farmed rabbit, 1.5-2 kg, cut into 6-8 large pieces",
      "plain flour, for dusting",
      "100 ml olive oil",
      "1 brown onion, diced",
      "2 cloves of garlic, crushed",
      "75 g mixed olives, pitted and chopped",
      "100 g tomato paste (concentrated puree)",
      "125 ml dry white wine",
      "1 litre chicken stock",
      "2 teaspoons dried oregano, ideally Sicilian",
      "sea salt",
      "50 g unsalted butter",
      "handful of flat-leaf parsley leaves, finely chopped",
      "50 g finely grated parmesan",
      "cracked black pepper"
    ],
    method: `Preheat the oven to 150-160C (300-315F) fan-forced.

For the rabbit ragu, season the rabbit with salt and dust lightly in flour. Place a heavy-based saucepan over medium heat and saute the rabbit pieces in the olive oil. Cook until golden brown on all sides, then transfer to an ovenproof braising pan.

Next add the onion, carrot and garlic to the saucepan and cook for 4-5 minutes until the onion is soft and translucent, then add the olives and tomato paste and cook over low heat for 2 minutes. Pour in the wine and stir to deglaze, then simmer until reduced by half. Add the stock and oregano, bring to a simmer and season with salt.

Pour the contents of the saucepan over the rabbit, cover really tightly with foil and cook in the oven for 1-1 1/2 hours, or until the meat of the back legs is falling off the bone.

Let the rabbit cool down in the ragu, then lift out and pull the meat off the bones, being careful to remove all the small bones. Return the rabbit meat to the ragu and let it rest for at least 30 more minutes.

Cook the tagliatelle in plenty of boiling salted water until al dente, according to the instructions on the package for dried, or about 3-4 minutes for fresh.

To finish, put a third of the ragu into a large frying pan and bring to a simmer, then stir in the butter.

Drain the pasta and toss with the ragu in the frying pan for 1 minute, adding the parsley and most of the parmesan. Taste for salt and toss again until the ragu thickens and coats the pasta.

Serve in warmed bowls, finishing with the remaining parmesan and some cracked pepper.`
  },
  {
    id: 44,
    title: "Cannelloni with smoked eggplant & ricotta",
    author: "Andreas Papadakis",
    book: "Tipo 00",
    serves: "4",
    time: "1 hr 10 mins",
    category: "Pasta",
    ingredients: [
      "1 quantity master pasta dough, rolled into sheets 2-3 mm thick",
      "1 quantity basic tomato sauce (see page 219)",
      "225 g eggplants (aubergines)",
      "125 g fresh ricotta",
      "50 g finely grated parmesan",
      "finely grated zest of 1 lemon",
      "1 tablespoon olive oil",
      "sea salt and freshly ground pepper",
      "4 tablespoons smoked ricotta salata, or grated parmesan, or olive oil, or fresh basil leaves"
    ],
    method: `For the cannelloni, lay out the pasta sheets on a lightly floured workbench or wooden board and cut a 9 cm (3 1/4 inch) square, using a ruler if you roll it around your rolling pin the edges should naturally overlap by 3-4 cm (depending on how much you adjust the size of the square, based on the thickness of your rolling pin). Once you get the size right, cut the pasta sheets into squares.

Lightly brush the front edge of a pasta square with water and wrap it around the rolling pin, pressing down firmly where the two edges meet. Gently pull the cannelloni off the rolling pin and place it upright on the work surface so it holds its shape. Repeat until all the cannelloni are made, then leave to dry for several hours, preferably overnight.

For the filling, preheat the barbecue or grill to medium-high. Cook the eggplants whole, turning every 5 minutes, until the skin is burned and the flesh is cooked all the way through - this should take around 30 minutes, depending on their size. When the eggplants are cool enough to handle, scoop out the flesh, discarding the burned skins and stems. Strain off any excess moisture. You should have 175 g (about 3/4 cup) eggplant flesh. Put this in a mixing bowl and mix well with the ricotta, parmesan, lemon zest, olive oil, salt and pepper.

Preheat the oven to 190C (375F) fan-forced.

The easiest way to fill the cannelloni is with a piping bag, but you can use a teaspoon. Only fill them about 90 per cent full, or the filling will come out of the pasta in the oven.

Pour two-thirds of the tomato sauce into a baking dish that just holds your filled cannelloni snugly spreading it out evenly. Place the cannelloni on top, arranging them side by side, then pour the rest of the sauce over. Sprinkle with the parmesan, cover with foil and cook in the oven for 15 minutes. Uncover and continue cooking for another 10-15 minutes until golden brown. Finish with the ricotta salata and a drizzle of basil oil.`
  },
  {
    id: 45,
    title: "Linguine with vongole & smoked cherry tomatoes",
    author: "Andreas Papadakis",
    book: "Tipo 00",
    serves: "2",
    time: "3 hrs",
    category: "Seafood",
    ingredients: [
      "500 g clams",
      "5 cloves of garlic, finely chopped",
      "1/2 long red chilli, finely chopped",
      "2 tablespoons olive oil",
      "125 ml dry white wine",
      "6 basil leaves, torn",
      "225 g quality dried linguine - or 1/2 quantity master pasta dough, cut into strips 30 cm long and 3 mm wide",
      "200 g ripe cherry tomatoes",
      "100 ml olive oil",
      "2 tablespoons smoking chips",
      "2 tablespoons finely chopped flat-leaf parsley leaves",
      "olive oil",
      "sea salt"
    ],
    method: `To purge the clams of sand and silt, leave them to soak in a bowl of lightly salted cold water for 2 hours.

In the meantime, for the smoked cherry tomatoes, preheat the oven to 90C (194F) fan-forced. Remove the skins of the tomatoes by blanching them in water kept at a rolling boil for 20 seconds, then use your fingers or a small knife to peel off the skins. Put the peeled tomatoes into a small baking dish, pour in the olive oil and season with salt, then cook in the oven for 1 1/2 hours - during this time, the tomatoes should shrink to half their size, get darker and become more concentrated in flavour.

Remove the tomatoes from the oven to smoke them. If you have a smoking gun, inject smoke from the smoking chips directly into the dish of tomatoes, cover with foil and leave the tomatoes to absorb the smoke for 20 minutes, then repeat one more time. If you don't have a smoking gun, light half of the smoking chips in a small metal container and, as soon as the flame subsides and the chips start smoking, carefully put the metal container into the dish with the tomatoes, cover and leave to smoke for 20 minutes, then repeat with the other half of the smoking chips.

To cook the clams, place a large frying pan over medium heat and fry the garlic and chilli in the olive oil until the garlic is translucent, about 1 minute. Add the clams and wine, cover with a lid and cook for 2-3 minutes or until the clams are just open. Add the tomatoes and half the basil and cook for 3 more minutes, then season with salt to taste.

Cook the linguine in plenty of boiling salted water until al dente, according to the instructions on the package for dried, or about 3-4 minutes for fresh.

Drain the pasta (reserving some of the pasta water) and add to the frying pan, then toss for 1 minute before adding the parsley and the remaining basil. Taste for salt, then toss again until the sauce thickens and coats the pasta, adding some of the reserved pasta water, if needed.

Serve in warmed bowls.`
  },
  {
    id: 46,
    title: "Spaghetti with king prawns & cavolo nero",
    author: "Andreas Papadakis",
    book: "Tipo 00",
    serves: "2",
    time: "30 mins",
    category: "Seafood",
    ingredients: [
      "4 large or extra-large king prawns, 200-250 g in total",
      "150 g cavolo nero (Tuscan kale)",
      "225 g quality dried spaghetti - or 1/2 quantity master pasta dough, cut into strips 30 cm long and 2 mm wide",
      "50 ml olive oil",
      "1 sprig of thyme",
      "30 g Napoli tomato sauce (see page 219)",
      "1 clove of garlic, finely chopped",
      "1/2 long red chilli, finely chopped, or more to taste",
      "100 ml dry white wine",
      "squeeze of lemon juice",
      "fennel fronds, to garnish - optional"
    ],
    method: `To prepare the prawns, take the head off the body, remove the liver parts under cold running water and reserve the head for the sauce. Peel the shell off the body, leaving only the tail segment, then remove the dark digestive tract that runs the length of the body. Reserve the shells for the sauce as well.

For the sauce, place a saucepan over medium heat, add half the olive oil and the reserved prawn heads and shells and cook really well for 5-6 minutes, stirring so they colour evenly. Add the herbs and Napoli tomato sauce and bring to a slow simmer. Add the remaining olive oil, cover the pan with a lid and cook the sauce over the lowest possible heat for 45 minutes, stirring occasionally to make sure it doesn't catch on the bottom. Pass through a colander with large holes, pushing with the back of a ladle to squeeze the juices out of the prawn heads.

Strip the leaves of the cavolo nero from the stalks and discard the stalks. Wash the leaves and coarsely chop into large pieces, then blanch in boiling salted water for 2 minutes. Drain well and set aside.

To cook the prawns, place a frying pan over medium-low heat. Season the prawns with salt, drizzle with olive oil and cook for 1 minute on each side until just cooked. Remove from the pan and keep warm.

To finish, in the same frying pan, briefly saute the garlic and chilli in olive oil. Deglaze with the wine and simmer until reduced by half, then add the sauce and cavolo nero and bring to a simmer. Season with salt and cook for 2 minutes.

In the meantime, cook the spaghetti in plenty of boiling salted water until al dente, according to the instructions on the package for dried, or 3-4 minutes for fresh.

Drain the spaghetti (reserving some of the pasta water) and add to the sauce. Remove from the heat and toss for 1 minute to coat the pasta. Add the lemon juice and season with salt, if needed, then add just enough of the reserved pasta water to achieve the perfect sauce consistency and toss again. Divide the spaghetti and sauce between warmed bowls. Briefly return the prawns to the frying pan, just to warm them through in the residual heat and coat them with the pan juices. Serve on top of the spaghetti and garnish with fennel fronds, if you like.`
  },
  {
    id: 47,
    title: "Master pasta dough",
    author: "Andreas Papadakis",
    book: "Tipo 00",
    serves: "4-6",
    time: "1 hr plus resting",
    category: "Basics",
    ingredients: [
      "350 g '00' flour",
      "150 g durum wheat semolina flour",
      "1 teaspoon sea salt",
      "65 g egg yolk (from about 3-4 eggs)",
      "190 g whole egg (about 4 eggs)"
    ],
    method: `If using an electric mixer, place both flours and the salt in the bowl of a mixer fitted with the dough hook attachment. Make a well in the centre and add the egg yolk and whole egg. (I find it easiest to weigh the egg yolks in a clean bowl first and then add the whole eggs to the same bowl up to the total amount of eggs, which is 255 g (9 oz) for this recipe. The total amount of egg is the important part.) Mix on slow speed for 8-10 minutes, until you start seeing large crumbs forming and the dough starts coming together. Transfer the dough to a clean benchtop and knead by hand until it comes together. Don't expect it to be really smooth, as this is a drier dough - it will come together more and get smoother in the rolling process.

To make the dough by hand, combine both flours and the salt in a mixing bowl. Make a well in the centre and add the egg yolk and whole egg. Mix with a fork until just combined, then transfer to a clean benchtop and knead by hand for 6-8 minutes until the dough comes together.

If the dough seems too dry and won't come together, you can spray it a couple of times with your spray bottle of water - just be careful not to overdo it and make the dough too wet, since it will become more hydrated and softer as it rests.

I like to shape the dough into a roughly rectangular block, rather than a ball, as I find it easier to feed through the pasta machine later. Wrap your dough really well in plastic film, making it as airtight as possible (at the restaurant we use a vacuum sealer).

If you are planning to make your pasta straight away, let the dough rest for at least an hour at room temperature - but ideally refrigerate it overnight, then take it out a couple of hours before rolling and cutting to let it come back to room temperature.

To make the rolling more manageable, it's best to work with a relatively small amount of dough, so divide it in two before you start. (If you are not using all the dough at once, you can refrigerate the rest of it, tightly wrapped, for up to 3 days.)

Set up the pasta machine on a solid benchtop. Using your hands or a rolling pin, flatten the dough enough that it will go through the widest setting on the pasta machine, then pass it through the rollers two or three times, going down one notch each time.

Bring both sides of the dough to the centre, so they meet in the middle, then fold in half to create four layers of dough.

Roll the dough through the widest setting again, then repeat the folding and rolling process one more time - but this time bring one third of the dough into the centre, laying it over the middle third, then cover with the last third to create three layers.

Flatten the dough again, so that it will go through the widest setting on your machine, then pass it through the rollers, going down one notch at a time; it should be smooth by now and starting to become elastic. Keep going until the pasta sheets are the thickness you need: for filled pasta, you want a 1-1.5 mm (1/16 inch) thickness, and for long and short shapes, 2-3 mm (1/8 inch). (4)

For long pasta (such as spaghetti and tagliatelle), the sheets are cut into strips using the cutter attachment on your pasta machine (if it has one) or a sharp knife.

For shaped pasta (such as sarganelli), the sheets are cut into squares with a pasta wheel and then formed into shapes.

For filled pasta (such as tortelloni and ravioli), the sheets are also cut into squares or circles before being filled and sealed.

And for more rustic kinds of pasta (such as fusilli al ferretto and orecchiette), the dough is not machine-rolled into sheets at all, but simply shaped by hand.`
  },
  {
    id: 48,
    title: "Hunter's Stew",
    author: "Benny Roff",
    book: "Borscht, Vodka & Tears",
    serves: "12",
    time: "2 days plus reheating",
    category: "Pork",
    ingredients: [
      "1 kg smoked pork hock",
      "1 bay leaf",
      "5 allspice berries",
      "5 juniper berries",
      "300 g pork neck",
      "10 g dried porcini mushrooms",
      "50 g pitted prunes",
      "1/4 white cabbage, finely shredded",
      "1 kg sauerkraut",
      "250 g kaiserfleisch or smoked pork belly, cut into 1 cm dice",
      "250 g Polish smoked ring sausage (wiejska kielbasa), sliced into quarters lengthwise, then into 5 mm slices",
      "500 g brown onions, halved and sliced",
      "4 garlic cloves, finely chopped",
      "2 bay leaves",
      "2 thyme sprigs",
      "1/2 teaspoon dried marjoram",
      "5 allspice berries",
      "5 whole black peppercorns",
      "1/2 teaspoon caraway seeds (optional)"
    ],
    method: `Day 1 method: Preheat the oven to 210C (415F/Gas 6-7).

Put the hock into a large saucepan or stockpot and cover with 3 litres (102 fl oz) cold water. Bring to a simmer over medium heat. Skim off any scum that rises to the surface at this point but leave the fat (this recipe will never receive the Heart Foundation tick of approval, so don't go acting like it will.)

Add the bay leaf, allspice and juniper berries and simmer, uncovered, for 3 hours, or until the meat is falling from the bone. Remove the hock from the stock, reserving the stock, and allow to cool. Put the stock into the refrigerator to thoroughly chill. Use your fingers to remove all the meat from the hock (this is easier if it is still a bit warm), separating and reserving any sinew or fat in the refrigerator for later use.

Meanwhile, place the pork neck in a roasting tin and cook in the oven for 15 minutes. Turn it over and cook for 10 minutes - it should be nicely browned. Reduce the oven temperature to 180C (350F/Gas 4) and cook for a further 10 minutes. Remove from the oven, allow to cool, then cover and refrigerate for later use.

Day 2 method: Put the porcini and prunes in a bowl and just cover with boiling water. Leave to soak until needed.

Blanch the cabbage in a saucepan of boiling water for 1 minute, then drain well, squeezing out and reserving the excess liquid - this will reduce any sulphurous smells during cooking. Coarsely chop the sauerkraut.

Cook the kaiserfleisch in a frying pan over medium-high heat, turning often, until it is well browned, about 10 minutes. Remove to a plate, leaving the rendered fat in the pan. Cook the Polish ring sausage until it is well browned. Remove the sausage and any fat to a plate with the kaiserfleisch.

Pick the meat from the pork neck and chop it into 1 cm (1/2 inch) dice. Cut the reserved hock meat into 1 cm (1/2 inch) dice.

Using a large metal spoon, remove the fat from the top of the chilled hock stock. Melt this in a large heavy-based saucepan over medium heat. Add the onion and half of the garlic and cook slowly until the onion is soft and translucent. Add the sauerkraut, cabbage, bay leaves, thyme, marjoram, allspice, peppercorns, caraway seeds, if using, hock stock, and all of the meats and their reserved fat. Cook it all over low heat for at least 3 hours, stirring often to prevent it from sticking to the base of the pan.

During the last 15 minutes of cooking, add the remaining garlic. Season with salt, black pepper and some of the reserved cabbage cooking liquid, to taste - the final result should be sweet, salty, fatty and sour in balance.`
  },
  {
    id: 49,
    title: "Phil's Veal Goulash",
    author: "Benny Roff",
    book: "Borscht, Vodka & Tears",
    serves: "4",
    time: "3 hrs",
    category: "Beef",
    ingredients: [
      "1 tablespoon plain flour",
      "2 teaspoons sweet paprika",
      "1 teaspoon hot paprika",
      "1 teaspoon salt",
      "600 g diced veal, shin or blade",
      "1 tablespoon vegetable oil",
      "1 litre Polish soup stock or water",
      "1 onion, cut into 1 cm dice",
      "1/2 large carrot, peeled and cut into 1 cm dice",
      "1/2 celery stick, cut into 1 cm dice",
      "1 garlic clove, sliced",
      "1 bay leaf",
      "1 teaspoon dried marjoram"
    ],
    method: `Preheat the oven to 130C (250F/Gas 1). In a bowl, mix together the flour, sweet and hot paprikas and the salt. Add the veal, tossing well to evenly coat the meat.

Heat half of the oil in a large saucepan over medium-high heat. Add the veal and cook, turning occasionally, until it is well browned, about 10 minutes. Transfer the veal to a casserole dish and set aside.

Add 60 ml (2 fl oz/1/4 cup) of the stock to the pan to deglaze, using a wooden spoon to remove any bits stuck to the base of the pan. Add more stock if necessary, then pour over the veal in the dish.

Add the remaining oil to the pan and cook the onion, carrot and celery until they are soft and the onion begins to colour. Repeat the deglazing procedure with more stock and add to the casserole along with the remaining ingredients. Cover and cook in the oven for 2 1/2-3 hours, or until the meat is very tender. Check it each hour for the first 2 hours, then every half hour - if it is sticking or burning, give it a stir and reduce the heat as required.

Of all the side dishes that go with this goulash, surely the least healthy and the most delicious are the potato blintzes - go ahead, doing what feels good right now is what Borsch is all about.`
  },
  {
    id: 50,
    title: "Borsch's Beef Goulash",
    author: "Benny Roff",
    book: "Borscht, Vodka & Tears",
    serves: "4",
    time: "2 hrs 30 mins",
    category: "Beef",
    ingredients: [
      "1 garlic clove",
      "1 1/2 tablespoons coriander (cilantro) leaves",
      "1 teaspoon green peppercorns",
      "1 teaspoon salt",
      "1 tablespoon vegetable oil",
      "600 g gravy beef (boneless shin), diced",
      "1 onion, finely diced",
      "1 teaspoon potato starch, cornflour or arrowroot",
      "sweet paprika, for garnish"
    ],
    method: `Use a mortar and pestle to grind the garlic, coriander, peppercorns and salt into a paste.

Heat the oil in a heavy-based casserole dish over high heat. Brown the meat evenly all over for about 5 minutes, turning a few times. Remove to a plate.

Reduce the heat to medium, add the onion to the dish and cook, stirring frequently, until it is softened, but not browned. Add the peppercorn paste and cook, stirring, for a further few minutes, then add enough water to just cover the meat. Bring to a simmer, then reduce the heat to low, cover, and cook for 2 1/2 hours, or until the meat is tender. You will need to stir the meat occasionally to prevent it sticking to the base of the dish.

When the meat is tender, mix the potato starch with 1 tablespoon of water until it is smooth. Pour into the goulash and stir to thicken. Sprinkle with a little sweet paprika, to serve.

At Borsch, we also serve goulash with a red capsicum relish (the kind where the peppers are cut into little dice) which is available prepared from Continental grocery stores and is probably labelled 'paprika relish'.`
  },
  {
    id: 51,
    title: "Uzbekistani Lamb Croquettes",
    author: "Benny Roff",
    book: "Borscht, Vodka & Tears",
    serves: "8 croquettes",
    time: "1 hr plus chilling",
    category: "Lamb",
    ingredients: [
      "a pinch of saffron threads",
      "2 tablespoons dry white wine",
      "65 g butter, softened",
      "500 g lean minced lamb",
      "15 g dried breadcrumbs",
      "1 teaspoon ground turmeric",
      "1/4 teaspoon ground coriander seeds",
      "1 garlic clove, crushed",
      "2 teaspoons mild paprika",
      "1 egg, plus 1 extra for crumbing",
      "1 teaspoon tomato sauce (ketchup) (optional)",
      "plain flour, for crumbing",
      "panko, for coating",
      "vegetable oil, for deep-frying",
      "lemon wedges, to serve"
    ],
    method: `Heat a small saucepan over medium heat, add the saffron threads and dry-toast, stirring constantly, for 10 seconds. Add the wine and simmer until the liquid reduces to 1 tablespoon. Remove from the heat and allow to cool.

Beat the butter and the saffron reduction until well combined. Wrap in plastic wrap and refrigerate until firm.

In a large bowl, mix together the lamb, breadcrumbs, turmeric, coriander, garlic, paprika, 1 egg and tomato sauce, if using. Remove the chilled saffron butter from the refrigerator and cut it into 8 batons.

Spread about 2 tablespoons of the lamb mixture on a clean work surface. Place a portion of butter in the centre and roll the lamb mixture up to enclose the butter and form a cylinder. Repeat with the remaining butter and lamb to make 8 croquettes in total.

Put the flour, extra egg and panko into separate bowls. Gently roll the croquettes first in the flour, then dip in the egg, and roll in the panko to coat.

Heat the oil in a deep-fryer or large heavy-based saucepan to 180C (350F), or until a cube of bread dropped into the oil browns in 15 seconds. Deep-fry the croquettes, in batches, for 3-5 minutes, or until crisp. Make sure the oil is not too hot, or they will become golden without cooking all the way through. Serve with lemon wedges on the side.`
  },
  {
    id: 52,
    title: "Cabbage Rolls",
    author: "Benny Roff",
    book: "Borscht, Vodka & Tears",
    serves: "4",
    time: "2 hrs",
    category: "Beef",
    ingredients: [
      "4-5 dried porcini mushrooms, soaked in 60 ml cold water for 30 minutes",
      "1 teaspoon butter, plus 1 tablespoon extra",
      "1 teaspoon plain flour",
      "375 ml beef or veal stock",
      "125 ml good-quality Italian tomato passata",
      "165 g medium-grain rice",
      "1-2 kg white cabbage, outer leaves and core removed",
      "1 onion, finely chopped",
      "300 g minced beef",
      "salt and freshly ground black pepper"
    ],
    method: `Preheat the oven to 180C (350F/Gas 4). Drain the mushrooms and reserve the soaking liquid. Squeeze the mushrooms of excess liquid, and finely chop. Set aside.

Melt the teaspoon of butter in a small saucepan over medium heat, then add the flour and stir for 2 minutes until it is thoroughly incorporated and bubbling a little bit. Slowly add the stock, a little at a time, and stir until it is well combined and starts to bubble again. When all of the stock has been used, stir in the tomato passata and the reserved porcini soaking liquid. Leave to simmer for a further 5 minutes, then remove from the heat.

Bring a medium-sized saucepan and a large saucepan of water to the boil.

Add the rice to the medium pan and stir it in. Bring back to the boil and cook until tender, about 15 minutes. Strain and refresh in cold running water, then drain well.

Put the whole cabbage carefully into the large saucepan of boiling water and cook for 5 minutes. Strain carefully (it can splash) and allow to cool for a further 5 minutes. Carefully remove the leaves, being sure not to break them. When you have eight good, unbroken leaves and a couple of spares, put the core of the cabbage away - you can shred it and heat it in butter with caraway seeds later. Using a sharp knife, carefully trim the protruding ribs on the back of each cabbage leaf so that it is flush with the rest of the leaf.

Melt the extra butter in a saucepan over medium heat. Add the onion and saute until it softens. Add to a bowl with the cooked rice, mushroom and beef. Season with salt and pepper and use your hands to mix together very well, squeezing the filling through your fingers.

Divide the filling into eight equal portions and form each into a fat cylinder. Place a cylinder at the bottom of each cabbage leaf, roll it up halfway, then fold in the sides and continue wrapping to make a neat roll. Place all the rolls in a roasting tin or baking dish so they fit snugly. Pour over the tomato sauce, cover the rolls with the extra cabbage leaves, and cook in the oven for about 1 hour, or until the filling inside them feels firm to the touch. Check the rolls after 50 minutes - you may need to place a sheet of foil over the rolls to prevent them from burning during cooking. Serve the rolls with the sauce.`
  },
  {
    id: 53,
    title: "Chicken Stroganoff",
    author: "Benny Roff",
    book: "Borscht, Vodka & Tears",
    serves: "4",
    time: "30 mins",
    category: "Poultry",
    ingredients: [
      "500 g skinless chicken thigh fillets",
      "2 tablespoons plain flour",
      "1/4 teaspoon sweet paprika",
      "1/2 teaspoon dried marjoram",
      "1/2 teaspoon black pepper",
      "1 1/2 teaspoons salt",
      "2 tablespoons vegetable oil",
      "250 ml beef stock",
      "1 brown onion, diced",
      "200 g button mushrooms, sliced",
      "250 g sour cream"
    ],
    method: `Trim any excess fat from the chicken thighs and cut them into 1 cm (1/2 inch) dice. Place in a large bowl with the flour, paprika, marjoram, pepper and 1 teaspoon of the salt. Toss well to thoroughly coat the chicken on all sides.

Heat 1 tablespoon of the oil in a large heavy-based saucepan over medium-high heat. Add the chicken and cook for about 5 minutes, stirring often and scraping the base of the pan to make sure it doesn't catch, until the chicken is cooked through and lightly browned. Remove the chicken to a bowl.

Return the pan to the heat and when any bits stuck to the base of the pan are sizzling, add the stock and use a wooden spoon to loosen them. When it is all thoroughly detached, pour the stock over the chicken.

Heat the remaining oil in a clean pan over medium heat. Add the onion and mushroom, and sprinkle in the remaining salt - this helps the vegetables to break down. Stir constantly over medium heat until the onions are soft and translucent, about 5 minutes. Return the chicken and stock to the pan with the sour cream, stirring well to incorporate. Bring the mixture to a simmer and let it cook for a further 10 minutes, stirring constantly to prevent it from sticking. Serve hot.`
  },
  {
    id: 54,
    title: "Duck Liver Pate with Green Walnut Vodka",
    author: "Benny Roff",
    book: "Borscht, Vodka & Tears",
    serves: "15-20 canape or 4 lunch",
    time: "2 hrs 30 mins",
    category: "Poultry",
    ingredients: [
      "500 g duck or chicken livers",
      "2 tablespoons butter",
      "2 French shallots, peeled and sliced",
      "a pinch of dried marjoram",
      "1 thyme stalk",
      "60 ml Orzechowa (green walnut vodka)",
      "1 teaspoon red wine vinegar",
      "125 ml pouring cream, chilled",
      "200 g clarified butter or ghee"
    ],
    method: `Carefully remove the connective tissue from the livers with a very sharp knife.

Melt the butter in a frying pan over high heat until the foam subsides, then add the shallots and saute for 30 seconds, or until they just start to soften. Add the liver, marjoram and thyme and season with salt and pepper. Continue to saute until the liver colours on the outside and just turns pink in the middle, about 90 seconds.

Add the Orzechowa to the pan and toss a few more times, then remove to a bowl and refrigerate to cool. Remove the thyme and add the vinegar.

When the liver is cool, transfer to a food processor and process to a puree. Slowly pour in the cream and stir until the mixture is smooth. Adjust the seasoning. Transfer to four 125 ml (4 fl oz/1/2 cup) ramekins.

Melt the clarified butter, allow to cool, then pour over the top of each pate and refrigerate for at least 2 hours, or until the butter has set.

Serve with pickles, buttered toast triangles and a shot of Orzechowa. Store in the refrigerator for up to 5 days.`
  },
  {
    id: 55,
    title: "Pickled Mushrooms",
    author: "Benny Roff",
    book: "Borscht, Vodka & Tears",
    serves: "600 g",
    time: "45 mins plus cooling",
    category: "Pickles & Chutneys",
    ingredients: [
      "4 large French shallots, peeled and sliced lengthwise",
      "1 carrot, peeled and sliced into rounds",
      "2 bay leaves",
      "1 teaspoon brown mustard seeds",
      "1 teaspoon allspice berries",
      "1 teaspoon black peppercorns",
      "500 ml white vinegar",
      "1 1/2 teaspoons salt",
      "2 teaspoons white sugar",
      "500 g button mushrooms"
    ],
    method: `Place all of the ingredients, except the mushrooms, in a medium saucepan with 250 ml (9 fl oz/1 cup) water. Bring to a boil, then reduce the heat and allow to simmer for 2 minutes. Add the mushrooms and bring back to the boil, stirring occasionally. Reduce the heat to low and simmer for a further 8 minutes, or until the mushrooms are just cooked through.

If you want to store the mushrooms as preserves, strain and reserve the liquid, then pack the mushrooms and vegetables into sterilised airtight jars - you will need the jars to have a combined volume of 1 litre (35 fl oz/4 cups). Pour the hot liquid over the mushrooms to fill each jar and screw the lids on tight. They should keep this way for a year or more.

If using straight away, allow the mushrooms to cool in the liquid, and transfer everything to a non-reactive bowl. Cover with plastic wrap and put in the refrigerator for 30 minutes. The mushrooms can be stored in the refrigerator for up to 3 months.`
  },
  {
    id: 56,
    title: "Eggs Baked in Caper Paste",
    author: "Benny Roff",
    book: "Borscht, Vodka & Tears",
    serves: "4",
    time: "20 mins",
    category: "Vegetarian",
    ingredients: [
      "1 garlic clove",
      "2 tablespoons small salted capers, soaked in water for 20 minutes and drained well",
      "30 g unsalted butter, plus 10 g extra",
      "20 g panko",
      "2 tablespoons finely grated parmesan cheese",
      "1 tablespoon finely chopped flat-leaf parsley",
      "4 eggs"
    ],
    method: `Put the garlic in a mortar and use a pestle to pound it to a paste (if using capers in vinegar you can aid the grinding by adding a pinch of salt).

Add the capers and the 30 g butter and continue to pound into a paste. Alternatively you can place it all into a bowl and process with a stick blender, scraping down the sides, until a paste is formed.

Melt the remaining butter and add the panko, parmesan and parsley, making sure the butter gets evenly distributed early before it can soak into the panko. Try not to break up the panko too much.

Preheat the oven to 200C (400F). Divide the caper paste (about 1 large teaspoon per portion) between four 125 ml (4 fl oz/1/2 cup) ramekins, oven-safe tea cups or even the holes of a muffin tray. Press the paste out with your fingers so that it covers the bottom of each ramekin and comes about 1 cm (1/2 inch) up the sides.

Crack an egg into each ramekin, then sprinkle the crumb mixture evenly over each egg, being careful not to break the eggs. Bake in the oven for 6-8 minutes, depending on how firm you like the yolks.`
  },
  {
    id: 57,
    title: "Honey Vodka Prawns",
    author: "Benny Roff",
    book: "Borscht, Vodka & Tears",
    serves: "4",
    time: "35 mins plus marinating",
    category: "Seafood",
    ingredients: [
      "1/2 bunch fresh coriander (cilantro), leaves picked",
      "2 cm piece of fresh ginger, peeled and grated",
      "1/2 birdseye or serrano chilli, seeds left in, thinly sliced",
      "1/2 teaspoon finely chopped garlic",
      "330 ml sweet chilli sauce",
      "60 ml Krupnik or Medos honey vodka",
      "500 g raw prawns (shrimp), peeled and deveined, heads removed and tails left intact"
    ],
    method: `Put all of the ingredients, except the prawns, into a food processor and process until a fairly smooth sauce is formed. Transfer to a bowl.

Toss the prawns in the sauce and leave to marinate for at least 30 minutes. The prawns can be stored for up to 1 day in the refrigerator at this stage.

When you are ready to start cooking, pour the prawns and the sauce into a frying pan and cook over medium-high heat, for about 5 minutes, stirring frequently once the sauce starts to bubble, until the prawns are just cooked through. Serve with steamed rice and a Flu Shot.`
  },
  {
    id: 58,
    title: "Chocolate peanut butter slice",
    author: "Donna Hay",
    book: "Balanced",
    serves: "24",
    time: "5 hrs plus chilling",
    category: "Dessert",
    ingredients: [
      "1/2 cup (120g) almonds",
      "1/2 cup (40g) desiccated coconut",
      "6 fresh dates, pitted",
      "1/4 cup (60g) coconut oil, melted",
      "3/4 cup (210g) smooth peanut butter",
      "8 fresh dates, pitted",
      "1/2 cup (125ml) rice malt syrup",
      "1/3 cup (35g) raw cacao powder",
      "1/4 cup (60g) coconut oil, melted",
      "1/2 cup (125ml) rice malt syrup"
    ],
    method: `Lightly grease a 20cm x 30cm slice tin and line with non-stick baking paper. Place the almonds in a food processor and process until finely chopped. Add the coconut, dates and oil and process until well combined. Press the mixture into the base of the prepared tin and refrigerate for 30 minutes or until firm.

To make the peanut butter filling, place the peanut butter, dates and rice malt syrup in a food processor and process until smooth. Spread over the base and refrigerate for 1 hour or until firm.

To make the cacao topping, place the cacao, oil and rice malt syrup in a heatproof bowl over a saucepan of simmering water and stir until smooth. Remove from the heat and spoon over the peanut butter filling. Refrigerate for 3-4 hours or until set. Remove from the tin and slice to serve. Store slice in an airtight container in the refrigerator for up to 1 week.`
  },
  {
    id: 59,
    title: "Banana and berry tray cake",
    author: "Donna Hay",
    book: "Balanced",
    serves: "15",
    time: "1 hr",
    category: "Cakes",
    ingredients: [
      "1 1/2 cups (390g) mashed banana (about 4 bananas)",
      "1/3 cup (40g) oat bran",
      "1/4 cup (60ml) milk",
      "1/2 cup (125ml) maple syrup, plus extra for brushing",
      "1 cup (250ml) vegetable or coconut oil",
      "2 eggs",
      "1 teaspoon vanilla extract",
      "1 teaspoon ground cinnamon",
      "1 cup (160g) buckwheat flour",
      "1 cup (130g) white spelt flour",
      "3 teaspoons baking powder",
      "1 cup (150g) blueberries, raspberries or blackberries"
    ],
    method: `Preheat oven to 160C (320F). Lightly grease a 20cm x 30cm slice tin, line with non-stick baking paper and set aside.

Place the banana, oat bran, milk, maple syrup, oil, eggs, vanilla and cinnamon in a large bowl, mix to combine and allow to stand for 15 minutes.

Sift in both the flours and the baking powder and mix to combine. Pour into the prepared tin and sprinkle with the blueberries. Bake for 45 minutes or until just cooked when tested with a skewer. Turn out onto a serving plate and, while the cake is still hot, brush with extra maple syrup. Slice and serve warm.`
  },
  {
    id: 60,
    title: "Orange and chia seed syrup cake",
    author: "Donna Hay",
    book: "Balanced",
    serves: "12",
    time: "1 hr 25 mins",
    category: "Cakes",
    ingredients: [
      "1/4 cup (50g) black chia seeds",
      "1/2 cup (125ml) milk",
      "125g unsalted butter, chopped",
      "1 tablespoon finely grated orange rind",
      "1 cup (220g) raw sugar",
      "4 eggs",
      "2 cups (240g) almond meal (ground almonds)",
      "1 cup (130g) white spelt flour",
      "1 1/2 teaspoons baking powder",
      "1/2 cup (125ml) rice malt syrup",
      "2 tablespoons orange zest",
      "1/2 cup (125ml) orange juice"
    ],
    method: `Preheat oven to 160C (320F). Lightly grease a 20cm round cake tin, line with non-stick baking paper and set aside. Place the chia seeds and milk in a bowl and set aside to soak for 10 minutes.

Place the butter, orange rind and sugar in the bowl of an electric mixer and beat for 8 minutes or until light and creamy. Add the eggs and beat until well combined. Add the chia mixture, almond meal, flour and baking powder and fold to combine. Spoon the mixture into the prepared tin and bake for 1 hour-1 hour 10 minutes or until cooked when tested with a skewer.

While the cake is baking, make the orange syrup. Place the rice malt syrup, orange rind and juice in a small saucepan over medium heat. Simmer for 12 minutes or until the syrup is reduced by half and thickened.

Invert the cake onto a cake stand and, while still hot, top with the syrup. Slice and serve warm.`
  },
  {
    id: 61,
    title: "Lemon delicious chia puddings",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4-6",
    time: "30 mins plus soaking",
    category: "Breakfast",
    ingredients: [
      "1/2 cup (100g) white chia seeds",
      "1/4 cup (60ml) lemon juice",
      "2 cups (500ml) milk",
      "1/2 cup (125ml) coconut cream",
      "1/3 cup (80ml) rice malt syrup",
      "1/2 cup (140g) coconut yoghurt, plus extra to serve",
      "toasted shredded coconut and finely grated lemon rind, to serve"
    ],
    method: `Place the chia seeds, lemon juice, milk and coconut cream in a bowl and whisk to combine. Set aside to soak for 20-30 minutes.

Add the rice malt syrup and yoghurt and stir to combine. Divide between glasses and top the puddings with extra yoghurt, toasted coconut and lemon rind to serve.`
  },
  {
    id: 62,
    title: "Apple ice-cream sandwiches",
    author: "Donna Hay",
    book: "Balanced",
    serves: "20",
    time: "6 hrs plus freezing",
    category: "Dessert",
    ingredients: [
      "2 cups (560g) plain Greek-style (thick) yoghurt",
      "3/4 cup (180g) honey",
      "1/4 cup (60ml) rice malt syrup",
      "1 cup (260g) mashed banana (about 3 bananas)",
      "1 cup (250ml) coconut cream",
      "3 apples, nectarines or peaches, very thinly sliced"
    ],
    method: `Place the yoghurt, honey, rice malt syrup, banana and coconut cream in a large snap-lock plastic bag. Seal, shake to combine and freeze for 3-4 hours or until solid.

Line a metal container with non-stick baking paper. Break up the ice-cream by bending and tapping the bag on a hard surface. Place the ice-cream in a food processor and process until smooth. Pour into the prepared tin and freeze for 2 hours or until firm.

Press scoops of the banana coconut ice-cream between slices of apple to make sandwiches. Place on trays lined with non-stick baking paper and freeze for 30 minutes or until firm.`
  },
  {
    id: 63,
    title: "Kale and cashew dip",
    author: "Donna Hay",
    book: "Balanced",
    serves: "2 cups",
    time: "1 hr 15 mins plus chilling",
    category: "Snacks",
    ingredients: [
      "1 cup (160g) cashews",
      "3 cups (750ml) warm water",
      "2 cups (60g) shredded kale leaves",
      "1 litre boiling water",
      "1/4 cup (60ml) extra virgin olive oil, plus extra to serve",
      "1/2 clove garlic, chopped",
      "2 tablespoons lemon juice",
      "1 cup (80ml) cold water",
      "sea salt and cracked black pepper",
      "baby (micro) parsley leaves (optional), to serve",
      "seeded crackers (see recipe, right), or vegetable chips, to serve"
    ],
    method: `Place the cashews in a large bowl, cover with the warm water and allow to soak for 1 hour. Drain and set aside.

Place the kale in a bowl, cover with the boiling water and allow to stand for 1-2 minutes. Drain and pat dry with paper towel. Place the cashews and kale in a food processor and process until finely chopped. Add the oil, garlic, lemon juice, tahini, cold water, salt and pepper and process until smooth. Refrigerate until chilled.

Drizzle the dip with extra oil, top with baby parsley and serve with crackers or vegetable chips.`
  },
  {
    id: 64,
    title: "Seeded crackers",
    author: "Donna Hay",
    book: "Balanced",
    serves: "6-8",
    time: "30 mins",
    category: "Snacks",
    ingredients: [
      "1/2 cup (80g) sunflower seeds",
      "1/4 cup (45g) linseeds (flaxseeds)",
      "1/4 cup (40g) sesame seeds",
      "2 tablespoons chia seeds",
      "1 teaspoon sea salt flakes, plus extra for sprinkling",
      "1 cup (130g) white spelt flour",
      "1/2 cup (125ml) water",
      "1/4 cup (80ml) extra virgin olive oil"
    ],
    method: `Preheat oven to 180C (350F). Place all the seeds, the salt and flour in a large bowl and stir to combine. Add the water and oil and mix to form a dough. Divide the dough in half and roll each piece between 2 sheets of non-stick baking paper to 3mm thick. Transfer to baking trays and remove the top sheets of paper. Sprinkle with extra salt, pressing lightly to secure, and bake for 15-20 minutes or until golden and crisp. Allow to cool on wire racks and break into large pieces to serve. Store in an airtight container for up to 2 weeks.`
  },
  {
    id: 65,
    title: "Matcha yoghurt pops",
    author: "Donna Hay",
    book: "Balanced",
    serves: "10",
    time: "10 mins plus freezing",
    category: "Dessert",
    ingredients: [
      "1 1/4 cups (350g) plain Greek-style (thick) yoghurt",
      "1 cup (250ml) coconut milk",
      "1/3 cup (120g) honey",
      "1 tablespoon matcha green tea powder",
      "finely chopped pistachios, to serve"
    ],
    method: `Place the yoghurt, coconut milk, honey and matcha in a blender and blend until smooth. Divide between 10 x 1/3-cup-capacity popsicle moulds, insert popsicle sticks and freeze for 4-5 hours or until firm. Remove from the moulds and dip each pop in pistachios to serve.`
  },
  {
    id: 66,
    title: "Cacao, banana, date and cashew bars",
    author: "Donna Hay",
    book: "Balanced",
    serves: "12",
    time: "50 mins plus cooling",
    category: "Snacks",
    ingredients: [
      "1/2 cup (35g) raw cacao powder",
      "3/4 cup (180g) firmly packed chopped pitted fresh dates (about 10 dates)",
      "1/4 cup (60ml) vegetable, nut or coconut oil",
      "1 1/2 cups (240g) cashews",
      "1 1/2 teaspoons vanilla extract",
      "3/4 cup (200g) mashed banana (about 3 bananas)",
      "coconut flakes, for sprinkling"
    ],
    method: `Preheat oven to 160C (320F). Line a 20cm square cake tin with non-stick baking paper and set aside.

Place the cacao, date, oil, cashews, vanilla and banana in a food processor and process until smooth. Spoon the mixture into the prepared tin, spread evenly and sprinkle with coconut. Bake for 40 minutes or until firm to touch. Allow to cool in the tin before slicing into bars to serve. Store bars in an airtight container in the refrigerator for up to 1 week.`
  },
  {
    id: 67,
    title: "Cacao date truffles",
    author: "Donna Hay",
    book: "Balanced",
    serves: "50",
    time: "30 mins plus chilling",
    category: "Snacks",
    ingredients: [
      "1/2 cup (80g) almonds",
      "1 cup (250ml) warm water",
      "24 fresh dates, pitted",
      "1/4 cup (25g) raw cacao powder",
      "2 tablespoons coconut oil",
      "toasted shredded coconut, almond meal or extra raw cacao powder, to coat"
    ],
    method: `Place the almonds in a bowl, cover with the water and allow to soak for 20 minutes. Drain and place in a food processor. Add the dates, cacao and oil and process until smooth. Divide and shape the mixture into 2-teaspoon balls and toss in the coconut to coat. Refrigerate for 2-3 hours or until firm before serving. Store truffles in an airtight container in the refrigerator for 10-14 days.`
  },
  {
    id: 68,
    title: "Sriracha spiced chickpeas and almonds",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4 cups",
    time: "45 mins",
    category: "Snacks",
    ingredients: [
      "1 x 400g can chickpeas (garbanzo beans), rinsed and drained",
      "1 cup (160g) almonds",
      "2 tablespoons black chia seeds",
      "1/2 cup (125ml) Sriracha chilli sauce",
      "2 tablespoons honey"
    ],
    method: `Preheat oven to 160C (320F). Place the chickpeas on layers of paper towel and dry well. Transfer to a bowl and add the chia seeds. Place the Sriracha and honey in a small bowl and mix to combine. Add to the chickpea mixture and toss to coat. Divide between 2 baking trays lined with non-stick baking paper. Roast, turning occasionally, for 30-35 minutes or until golden. Allow to cool on trays before serving. Store the mixture in an airtight container for up to 1 week.`
  },
  {
    id: 69,
    title: "Beetroot and horseradish cured salmon",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4",
    time: "3 hrs 20 mins",
    category: "Seafood",
    ingredients: [
      "1/3 cup (100g) coarse rock salt",
      "2 tablespoons caster (superfine) sugar",
      "2 tablespoons finely chopped dill",
      "1 x 500g salmon fillet, skin and bones removed",
      "1 tablespoon finely grated fresh horseradish",
      "1 large beetroot (200g), coarsely grated",
      "1/4 cup each baby parsley and basil leaves (optional), to serve",
      "2 teaspoons finely grated fresh horseradish",
      "1/4 teaspoon rice wine vinegar",
      "2 tablespoons extra virgin olive oil",
      "sea salt and cracked black pepper",
      "4 small fennel bulbs (800g), trimmed and thinly sliced"
    ],
    method: `Place the salt, sugar and dill in a bowl and stir to combine. Sprinkle both sides of the salmon with the horseradish. Place half the salt mixture in the base of a glass or ceramic dish large enough to snugly fit the salmon. Top with half the beetroot and the salmon. Layer with the remaining beetroot and salt mixture. Cover with plastic wrap, weigh down with cans of beans or tomatoes and refrigerate for 3 hours.

While the salmon is curing, make the fennel salad. Place the horseradish, vinegar, oil, salt and pepper in a large bowl and whisk to combine. Add the fennel and toss to combine.

Remove the salmon from the salt and beetroot and slice thinly. Divide between serving plates and top with the salad and baby herbs to serve.`
  },
  {
    id: 70,
    title: "Whole-wheat ramen with miso-glazed chicken and kale",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4",
    time: "25 mins",
    category: "Poultry",
    ingredients: [
      "3 x 200g chicken breast fillets, trimmed",
      "1 tablespoon vegetable oil",
      "2 tablespoons finely grated ginger",
      "2 tablespoons white miso paste",
      "1.5 litres chicken stock",
      "250g whole-wheat Japanese noodles",
      "2 cups (60g) torn kale leaves",
      "2 soft-boiled eggs, halved",
      "4 strips toasted nori",
      "baby (micro) coriander (cilantro) (optional), to serve",
      "shichimi togarashi and chilli oil, to serve",
      "2 tablespoons vegetable oil",
      "2 tablespoons white miso paste",
      "2 tablespoons mirin (Japanese rice wine)"
    ],
    method: `To make the miso glaze, place the oil, miso and mirin in a bowl and whisk until well combined.

Brush the miso glaze over the chicken. Heat the oil in a large non-stick frying pan over medium heat. Cook the chicken for 5 minutes each side or until golden and cooked through. Set aside and keep warm.

Place the ginger, miso paste and stock in a medium saucepan over medium heat. Stir to combine and bring to the boil. Reduce the heat to low and simmer for 5 minutes.

Cook the noodles in a large saucepan of salted boiling water for 4-6 minutes or until just tender. Drain and divide between serving bowls. Slice the chicken and place on top of the noodles. Top with the kale and ladle over the miso broth. Top each with half an egg, a strip of nori and baby coriander. Serve with togarashi and chilli oil.`
  },
  {
    id: 71,
    title: "Baked fish cakes with chilli lime dressing",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4",
    time: "20 mins",
    category: "Seafood",
    ingredients: [
      "450g firm white fish fillets, chopped",
      "1 cup (160g) cooked quinoa",
      "1 jalapeno chilli, finely chopped",
      "2 cloves garlic, crushed",
      "4 kaffir lime leaves, finely shredded",
      "1/2 cup each mint and coriander (cilantro) leaves, shredded",
      "2 green onions (scallions), shredded",
      "1 egg white",
      "sea salt and cracked black pepper",
      "vegetable oil, for brushing",
      "1/2 cup (40g) shredded cabbage",
      "1 cup coriander (cilantro) leaves, extra baby (micro) coriander (cilantro) leaves (optional), to serve",
      "iceberg lettuce leaves, to serve",
      "lime wedges, to serve",
      "2 tablespoons mirin (Japanese rice wine)",
      "2 tablespoons lime juice",
      "1 long green chilli, sliced"
    ],
    method: `To make the chilli lime dressing, place the mirin, lime juice and chilli in a bowl and whisk to combine. Set aside.

Preheat oven to 220C (425F). Place the fish in a food processor and process until finely chopped. Transfer to a large bowl and add the quinoa, chilli, garlic, lime leaf, mint, coriander, onion, eggwhite, salt and pepper. Mix until well combined. Divide and shape the mixture into 1/3-cup (80ml) patties, place on a baking tray lined with non-stick baking paper and brush both sides with oil. Bake for 8 minutes. Turn and cook for a further 8 minutes or until golden and crisp.

Place the cabbage and extra coriander in a bowl, toss to combine and top with baby coriander. Serve the fish cakes with the lettuce cups, cabbage salad, dressing and lime wedges.`
  },
  {
    id: 72,
    title: "Moroccan chicken and carrot salad with whole-wheat couscous",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4",
    time: "25 mins",
    category: "Poultry",
    ingredients: [
      "2 tablespoons extra virgin olive oil",
      "1 teaspoon ras el hanout",
      "1 tablespoon chopped preserved lemon rind",
      "1 teaspoon coriander seeds, crushed",
      "3 x 200g chicken breast fillets, trimmed",
      "1 1/2 cups (240g) dried whole-wheat couscous",
      "1 1/2 cups (375ml) boiling water",
      "sea salt flakes",
      "3 carrots, peeled and shredded",
      "1 cup (160g) smoked almonds, chopped",
      "1/2 cup (80g) dried currants",
      "2 tablespoons poppyseeds",
      "3 cups coriander (cilantro) leaves",
      "2 tablespoons extra virgin olive oil",
      "1/4 cup (60ml) orange juice",
      "2 tablespoons white wine vinegar",
      "1 clove garlic, crushed",
      "1 teaspoon Dijon mustard"
    ],
    method: `To make the orange dressing, place the oil, orange juice, vinegar, garlic and mustard in a bowl. Whisk to combine and set aside.

Preheat oven to 220C (425F). Place the oil, ras el hanout, lemon rind and coriander seeds in a small bowl and mix to combine. Place the chicken on a baking tray lined with non-stick baking paper and brush with the ras el hanout mixture. Roast for 12-15 minutes or until golden and cooked through. Allow to cool slightly before slicing into strips.

While the chicken is roasting, place the couscous, water and a pinch of salt in a large bowl and cover with plastic wrap. Set aside for 5 minutes or until the water is absorbed. Fluff the couscous with a fork and add the carrot, almonds, currants, poppyseeds, coriander and the chicken. Top with the orange dressing, toss to combine and divide between bowls to serve.`
  },
  {
    id: 73,
    title: "Watercress, broccoli and roasted garlic pesto",
    author: "Donna Hay",
    book: "Balanced",
    serves: "3 cups",
    time: "35 mins",
    category: "Vegetarian",
    ingredients: [
      "1 head garlic",
      "1 1/2 tablespoons extra virgin olive oil, for drizzling",
      "6 cups (360g) broccoli florets",
      "2 cups (30g) watercress sprigs, plus extra to serve",
      "1/2 cup (80g) roasted almonds",
      "2 teaspoons finely grated lemon rind",
      "2 tablespoons lemon juice",
      "1/2 cup (40g) finely grated parmesan",
      "1/2 cup (180ml) extra virgin olive oil, extra",
      "char-grilled bread and lemon wedges, to serve"
    ],
    method: `Preheat oven to 180C (350F). Place the garlic on a sheet of aluminium foil, drizzle with the oil and wrap to enclose. Roast for 30 minutes or until golden and soft. Allow to cool and squeeze the cloves from their skin into a food processor.

Add the broccoli, watercress, almonds, lemon rind, juice, parmesan and extra oil and process to a coarse paste. Serve with bread, lemon wedges and extra watercress.`
  },
  {
    id: 74,
    title: "Green vegetable salad",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4",
    time: "20 mins",
    category: "Salads",
    ingredients: [
      "200g Brussels sprouts, blanched and sliced",
      "1 bunch asparagus (150g), blanched and sliced",
      "150g green beans, trimmed, blanched and shredded",
      "1 small fennel bulb (180g), trimmed and thinly sliced",
      "150g ricotta salata, shaved",
      "1/2 cup chervil sprigs",
      "1/3 cup (45g) roasted hazelnuts, skins removed and chopped",
      "1/4 cup (70g) plain Greek-style (thick) yoghurt",
      "1/4 cup (60ml) buttermilk",
      "2 tablespoons each chopped tarragon and chopped chives",
      "2 tablespoons lemon juice",
      "1 clove garlic, crushed",
      "2 anchovies, finely chopped",
      "sea salt and cracked black pepper"
    ],
    method: `To make the green dressing, place all the ingredients in a jug and, using a hand-held stick blender, blend until smooth.

Place the vegetables in a large bowl and toss to combine. Divide between serving plates and top with the ricotta salata. Divide the dressing and top with the chervil and hazelnuts to serve.`
  },
  {
    id: 75,
    title: "Kale and spinach omelette",
    author: "Donna Hay",
    book: "Balanced",
    serves: "2",
    time: "15 mins",
    category: "Vegetarian",
    ingredients: [
      "2 stalks kale, trimmed and chopped",
      "250g frozen spinach, thawed and drained",
      "4 eggs, separated",
      "1/2 cup (80ml) milk",
      "salt and cracked black pepper",
      "1/4 cup (20g) finely grated parmesan, plus extra to serve",
      "1/4 cup (30g) grated cheddar",
      "1/4 cup (60g) soft goat's cheese",
      "1/2 cup (120g) fresh ricotta",
      "1 tablespoon chopped chives",
      "20g unsalted butter",
      "frozen peas, cooked and crushed, to serve"
    ],
    method: `Place the kale and spinach in a food processor and process until finely chopped. Place the egg yolks, milk, salt and pepper in a large bowl and whisk to combine. Add the kale mixture, parmesan and cheddar and mix to combine. Place the eggwhites in a bowl and whisk until stiff peaks form. Add to the yolk mixture and gently fold to combine. Place the goat's cheese, ricotta and chives in a small bowl and mix to combine.

Melt half the butter in a 20cm non-stick frying pan over medium heat. Add half the egg mixture and cool for 5-6 minutes or until just set. Spoon half the goat's cheese mixture onto one side of the omelette and, using a spatula, carefully fold to enclose. Cook for a further 1 minute, remove from the pan, set aside and keep warm. Repeat with the remaining butter, egg mixture and goat's cheese mixture. Place the omelettes on serving plates, top with the peas and sprinkle with extra parmesan to serve.`
  },
  {
    id: 76,
    title: "Coconut and chai chia",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4-6",
    time: "25 mins plus chilling",
    category: "Breakfast",
    ingredients: [
      "3 tablespoons chai tea",
      "1 1/2 cups (375ml) coconut milk",
      "1 1/2 cups (375ml) milk or nut milk",
      "3 tablespoons raw honey, plus extra to serve",
      "1/2 cup (100g) white chia seeds",
      "coconut yoghurt, chopped pistachios and pomegranate seeds, to serve"
    ],
    method: `Place the tea and coconut milk in a saucepan over medium heat. Bring to a gentle simmer and cook for 2 minutes. Strain the mixture into a medium bowl, discarding the solids. Add the milk, honey and chia seeds, mix to combine and refrigerate for 20 minutes or until the liquid is absorbed and the chia is soft.

Divide the chia between glasses and top with yoghurt, pistachio, pomegranate and extra honey to serve.`
  },
  {
    id: 77,
    title: "Power seed bircher with maple vanilla yoghurt",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4",
    time: "4 hrs plus chilling",
    category: "Breakfast",
    ingredients: [
      "1/3 cup (55g) sunflower seeds",
      "1/3 cup (55g) pepitas (pumpkin seeds)",
      "1/3 cup (60g) linseeds (flaxseeds)",
      "1/2 cup (60g) rolled spelt oats",
      "1 1/2 cups (375ml) milk or nut milk",
      "1/2 teaspoon ground cinnamon",
      "1 tablespoon honey",
      "1 firm pear, grated",
      "raspberries, to serve",
      "1 cup (280g) plain Greek-style (thick) yoghurt",
      "2 tablespoons maple syrup",
      "1 teaspoon vanilla bean paste"
    ],
    method: `Place the sunflower seeds, pepitas, linseeds and oats in a large bowl. Add the milk, cinnamon and honey and mix to combine. Refrigerate for 4 hours or overnight.

To make the maple vanilla yoghurt, place the yoghurt, maple syrup and vanilla in a bowl and mix to combine.

Add the pear to the bircher and stir to combine. Spoon the bircher into serving bowls or jars and top with the yoghurt and raspberries to serve.`
  },
  {
    id: 78,
    title: "No-knead seeded morning bread",
    author: "Donna Hay",
    book: "Balanced",
    serves: "1 loaf",
    time: "9 hrs plus resting",
    category: "Baking",
    ingredients: [
      "3 1/3 cups (830ml) water",
      "1 teaspoon dry yeast",
      "1 tablespoon maple syrup",
      "3 teaspoons sea salt flakes",
      "6 cups (780g) white spelt flour, plus extra for dusting",
      "1/2 cup (90g) linseeds (flaxseeds)",
      "1/2 cup (80g) sunflower seeds",
      "butter, to serve"
    ],
    method: `Place the water, yeast, maple syrup and salt in a large bowl and mix to combine. Add the flour, linseeds and sunflower seeds and mix until a sticky dough forms. Turn out the dough onto a surface dusted with flour and fold over the edges to form a rough round loaf. Place the dough in a clean bowl dusted with flour. Dust the top of the dough with flour and cover with a clean tea towel. Allow to stand for 8 hours or overnight.

Preheat oven to 250C (480F). Heat a large heavy-based cast-iron saucepan in the oven for 30 minutes or until very hot. Carefully remove the pan from the oven and dust with flour. Slide the dough into the hot pan. Using a small sharp knife, score the top of the dough with a cross pattern. Cover with a tight-fitting lid and bake for 40-45 minutes. Reduce the oven temperature to 220C (425F), remove the lid and bake, uncovered, for a further 20 minutes or until the bread sounds hollow when tapped. Slice the bread and serve warm with butter.`
  },
  {
    id: 79,
    title: "Espresso granola",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4",
    time: "1 hr",
    category: "Breakfast",
    ingredients: [
      "4 x 30ml shots espresso or strong brewed coffee",
      "1/2 cup (125ml) hot water",
      "2 cups (240g) rolled oats",
      "2/3 cup (100g) raisins",
      "1/3 cup (80ml) maple syrup, plus extra to serve",
      "2/3 cup (100g) sunflower seeds",
      "2/3 cup (50g) flaked almonds",
      "milk or nut milk, to serve",
      "figs, halved, to serve"
    ],
    method: `Preheat oven to 120C (250F). Place the espresso and water in a medium bowl and stir to combine. Add the oats and raisins, mix to combine and allow to stand for 20 minutes or until the liquid is absorbed. Add the maple syrup, sunflower seeds and almonds and mix to combine. Spread the mixture onto 2 baking trays lined with non-stick baking paper and bake, tossing occasionally, for 45 minutes or until the oats are crisp. Allow to cool on trays. Store granola in an airtight container for up to 2 weeks. To serve, divide between bowls and top with milk, fig and extra maple syrup.`
  },
  {
    id: 80,
    title: "Banana buckwheat pancakes",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4",
    time: "20 mins",
    category: "Breakfast",
    ingredients: [
      "3/4 cup (120g) buckwheat flour",
      "3/4 cup (95g) white spelt flour",
      "3 teaspoons baking powder",
      "1 teaspoon ground cinnamon",
      "3/4 cup (200g) mashed banana (about 3 bananas)",
      "1 egg",
      "1/4 cup (60ml) maple syrup, plus extra to serve",
      "3/4 cup (180ml) milk",
      "unsalted butter, to grease the pan",
      "store-bought vanilla bean yoghurt, to serve",
      "extra banana, sliced, to serve"
    ],
    method: `Place both the flours, the baking powder and cinnamon in a large bowl and mix to combine. Add the banana, egg, maple syrup and milk and whisk until smooth.

Heat a little of the butter in a non-stick frying pan over medium heat. Add 1/3 cup (80ml) of the batter to the pan and cook for 2-3 minutes each side or until golden. Set aside and keep warm. Repeat with the butter and remaining batter. Divide pancakes between serving plates and top with yoghurt and extra banana. Drizzle with extra maple syrup to serve.`
  },
  {
    id: 81,
    title: "Amaranth oats with cashews",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4",
    time: "15 mins",
    category: "Breakfast",
    ingredients: [
      "1 1/2 cups (180g) rolled oats",
      "1/2 teaspoon sea salt flakes",
      "2 cups (500ml) milk, plus extra to serve",
      "1 cup (250ml) water",
      "1/2 cup (60g) amaranth flakes",
      "1 tablespoon honey, plus extra to serve",
      "1/2 teaspoon ground cinnamon",
      "1 apple, cored and cut into matchsticks, to serve",
      "toasted cashews, to serve"
    ],
    method: `Place the oats, salt, milk and water in a saucepan over medium heat. Cook, stirring occasionally, for 10 minutes or until the oats are beginning to soften. Add the amaranth and cook, stirring, for a further 2-3 minutes or until soft. Add the honey and cinnamon and stir to combine. Spoon the oats into serving bowls and top with extra milk and honey. Sprinkle with the apple and cashews to serve.`
  },
  {
    id: 82,
    title: "Green minestrone",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4",
    time: "20 mins",
    category: "Vegetarian",
    ingredients: [
      "2 tablespoons extra virgin olive oil",
      "3 cloves garlic, thinly sliced",
      "1 white onion, finely chopped",
      "1 leek, white part only, finely chopped",
      "1.5 litres chicken or vegetable stock",
      "1 small fennel bulb (180g), trimmed and thinly sliced",
      "2 stalks celery, sliced",
      "2 cups (240g) frozen peas",
      "1 cup (150g) peeled broad beans",
      "4 cups (100g) baby spinach leaves",
      "sea salt and cracked black pepper",
      "3/4 cup (195g) store-bought kale or basil pesto",
      "finely grated parmesan, to serve"
    ],
    method: `Heat the oil in a large saucepan over high heat. Add the garlic, onion and leek and cook, stirring, for 5-7 minutes or until softened. Add the stock and bring to the boil. Add the fennel, celery, peas and broad beans and cook for a further 5 minutes or until the vegetables are tender. Add the spinach, salt and pepper and stir to combine. Divide between serving bowls and top with the pesto and parmesan to serve.`
  },
  {
    id: 83,
    title: "Kale, pea and ricotta fritters",
    author: "Donna Hay",
    book: "Balanced",
    serves: "16 fritters",
    time: "30 mins",
    category: "Vegetarian",
    ingredients: [
      "1 cup (120g) frozen peas, thawed and crushed",
      "3 cups (150g) finely shredded kale leaves",
      "1 cup (240g) fresh ricotta",
      "3 eggs",
      "1/4 cup (50g) chia seeds",
      "1 tablespoon finely grated lemon rind",
      "2 tablespoons chopped mint leaves",
      "sea salt and cracked black pepper",
      "2 tablespoons extra virgin olive oil",
      "baba ganoush, watercress sprigs and lemon wedges, to serve"
    ],
    method: `Place the peas, kale, ricotta, eggs, chia seeds, lemon rind, mint, salt and pepper in a bowl, mix to combine and allow to stand for 20 minutes.

Heat a little of the oil in a large non-stick frying pan over medium heat. Shape the mixture into 2-tablespoon patties and flatten slightly. Cook, in batches, for 2-3 minutes each side or until golden, adding more oil as necessary. Divide between serving plates and top with baba ganoush. Serve with watercress and lemon wedges.`
  },
  {
    id: 84,
    title: "Chicken caesar salad with crispy kale",
    author: "Donna Hay",
    book: "Balanced",
    serves: "4",
    time: "30 mins",
    category: "Poultry",
    ingredients: [
      "4 x 200g chicken breast fillets, trimmed",
      "extra virgin olive oil, for brushing",
      "sea salt and cracked black pepper",
      "1 cup (200g) shredded Brussels sprouts",
      "2 baby cos (romaine) lettuces (360g), trimmed and leaves separated",
      "3 cups (75g) baby spinach leaves",
      "1/2 cup (80g) pine nuts",
      "8 stalks kale, trimmed",
      "2 tablespoons extra virgin olive oil",
      "1/3 cup (25g) finely grated parmesan",
      "sea salt and cracked black pepper",
      "3 egg yolks",
      "3 cloves garlic, crushed",
      "1 tablespoon Dijon mustard",
      "1/4 cup (60ml) extra virgin olive oil",
      "1 tablespoon apple cider vinegar"
    ],
    method: `To make the dressing, place the egg yolks, garlic and mustard in a bowl and whisk until thick and creamy. Gradually add half the oil, whisking continuously until combined. Gradually add the vinegar and the remaining oil, whisking to combine. Set aside.

To make the crispy kale, preheat oven to 150C (300F). Place the kale, oil, parmesan, salt and pepper in a bowl and toss to coat. Place in a single layer on baking trays lined with non-stick baking paper. Bake for 15-20 minutes or until crisp, and set aside.

Brush the chicken with oil and sprinkle with salt and pepper. Heat a char-grill pan or barbecue over high heat. Cook the chicken for 2-3 minutes each side or until cooked through. Slice the chicken and place in a large bowl. Add the Brussels sprout, lettuce, spinach and pine nuts and toss to combine. Divide between serving plates and top with crispy kale and the dressing to serve.`
  },
  {
    id: 85,
    title: "Monkey bread",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Baking",
    serves: "Makes 1 loaf",
    time: "",
    ingredients: [
      "240 ml (8 fl oz) lukewarm full-cream milk",
      "30 g (1 oz) caster (superfine) sugar",
      "9 g (3/8 oz) instant dried yeast",
      "400 g (14 oz) plain (all-purpose) flour, plus extra for dusting",
      "1 teaspoon salt",
      "1 egg",
      "50 g (1 3/4 oz) unsalted butter, softened",
      "Oil spray or melted butter, for greasing",
      "100 g (3 1/2 oz) light brown sugar",
      "100 g (3 1/2 oz) caster (superfine) sugar",
      "1 teaspoon ground cinnamon",
      "200 g (7 oz) unsalted butter, melted",
      "150 g (5 1/2 oz) sour cream",
      "40 g (1 1/2 oz) icing (confectioners') sugar",
      "2 teaspoons vanilla bean paste"
    ],
    method: `Combine 100 ml (3 1/2 fl oz) of the milk with the sugar and yeast in a bowl. Set aside for 5-7 minutes or until the yeast is foaming.

Combine the flour and salt in the bowl of an electric mixer fitted with the dough hook attachment. Add the yeast mixture and the remaining milk and mix on low speed to form a shaggy dough. Add the egg and butter, increase the speed to medium and knead for 5-7 minutes or until the dough is smooth and elastic and pulls away from the side of the bowl.

Cover the bowl of your mixer with plastic wrap and set aside in a warm place for 1-1 1/2 hours or until the dough has doubled in size (see page 334 for my favourite proving options).

Generously spray a 27 cm (10 3/4 inch) bundt tin with oil or brush it with melted butter.

Once the dough has doubled, knock it back by pressing down on the dough to knock out the air that's trapped inside. Turn the dough out onto your lightly floured bench. Cut it into 20 g (3/4 oz) pieces and roll it into rough balls (they don't need to be exactly the same weight, just try to get them as close as possible).

For the cinnamon coating, combine the two sugars and cinnamon in a bowl. Dip one of the dough balls into the melted butter before rolling it in the cinnamon sugar. Place the ball in the bundt tin and repeat with the remaining dough balls, completely filling the tin. Combine the remaining melted butter with the left-over cinnamon sugar and pour it over the dough balls in the tin.

Put the tin in a warm place for 45 minutes or until the dough is puffy and doubled in size. Meanwhile, preheat the oven to 160C (320F).

Bake the monkey bread for 30-35 minutes or until golden (cover the tin with foil if it's browning too quickly). Allow the monkey bread to cool in the tin for 15 minutes before turning it out onto a plate.

For the glaze, whisk the sour cream, icing sugar and vanilla together, adding 3-4 tablespoons water so it reaches a drizzling consistency. Drizzle the glaze over the monkey bread. This is best eaten fresh, so dig in while it's still slightly warm and oozy.`
  },
  {
    id: 86,
    title: "Custard and apple scrolls",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Baking",
    serves: "Makes 12",
    time: "",
    ingredients: [
      "1 batch Sweet bread dough (page 336)",
      "1 batch Creme patissiere (page 385)",
      "2 large green apples, peeled and cut into 1 cm (1/2 inch) cubes",
      "100 g (3 1/2 oz) toasted flaked almonds",
      "300 g (10 1/2 oz) icing (confectioners') sugar",
      "75 g (2 3/4 oz) unsalted butter, softened",
      "50 g (1 3/4 oz) copha (white vegetable shortening or coconut oil), melted and cooled",
      "25 ml (3/4 fl oz) full-cream milk",
      "2 teaspoons vanilla bean paste",
      "1/4 teaspoon almond extract"
    ],
    method: `Knock back the risen bread dough. Turn the dough out onto your lightly floured bench and roll it into a large rectangle, approximately 30 x 40 cm (12 x 16 inches). I try to roll it out really evenly for the best end result.

Spread the creme patissiere over the dough and scatter the diced apple over the top. Roll it up into a tight log, then cut the log into 2.5 cm (1 inch) scrolls.

Line a baking tray with baking paper or a silicone baking mat and arrange the scrolls on the tray so that they are 2 cm (3/4 inch) apart. Set aside in a warm place for 45-60 minutes or until the scrolls have doubled in size. Meanwhile, preheat the oven to 170C (340F).

Bake the scrolls for 35-40 minutes or until they are golden brown. Allow to cool to room temperature.

For the icing, combine all of the ingredients in the bowl of an electric mixer fitted with the paddle attachment. Mix on medium speed until the icing is smooth, being sure to scrape down the side of the bowl to ensure there are no lumps of butter remaining.

Top the cooled scrolls with the icing and the toasted almond flakes.

Mix it up! Replace the apples in the filling with one of the following options: 2 cubed pears; 2 cubed mangoes; 200 g (7 oz) fresh berries, quartered (frozen berries will release too much liquid); 400 g (14 oz) tin black cherries in syrup, drained and patted dry.`
  },
  {
    id: 87,
    title: "Sweet bread dough",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Basics",
    serves: "Makes enough for one batch of buns or scrolls",
    time: "",
    ingredients: [
      "200 ml (7 fl oz) full-cream milk",
      "20 g (3/4 oz) caster (superfine) sugar",
      "8 g (1/4 oz) instant dried yeast",
      "1 teaspoon salt",
      "1 egg, at room temperature",
      "370 g (12 3/4 oz) bread flour, plus extra for dusting",
      "60 g (2 1/4 oz) unsalted butter, softened",
      "30 g (1 oz) bread flour",
      "130 ml (4 fl oz) full-cream milk"
    ],
    method: `For the tangzhong, combine the flour and milk in a small saucepan and cook over medium heat until a thick paste forms. Don't worry about lumps - it will be kneaded into the bread anyway.

In an electric mixer fitted with the dough hook attachment, combine the tangzhong, milk, sugar and yeast and mix briefly on medium-low speed to cool down the tangzhong. Next, add the salt, egg and flour and increase the speed of your mixer to medium to begin kneading. This is a really wet dough so it will need to be kneaded for a good 10-15 minutes. Don't be tempted to add any extra flour - as the dough is kneaded, it will eventually gather together.

Once the dough comes away from the side of the bowl, add the butter and mix until incorporated. It will look like the dough isn't going to absorb the butter, but just keep kneading with the mixer until it does.

Turn the dough out onto your lightly floured bench, flour your hands and bring the dough together into a ball.

Place the dough in a large, lightly oiled bowl and cover with plastic wrap to create a nice humid environment. Leave the dough in a warm place to rise for 1-1 1/2 hours or until it has doubled in size (see page 334 for my favourite proving options).

Once the dough has doubled, knock it back (the best bit) by pressing down on the dough to knock out all of that beautiful air trapped inside. Turn the dough out onto a very lightly floured bench and gently push out the excess air. At this point, the dough is ready to shape into whatever yeasty bake you are making.`
  },
  {
    id: 88,
    title: "English muffins",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Baking",
    serves: "Makes 10",
    time: "",
    ingredients: [
      "9 g (3/8 oz) instant dried yeast",
      "40 g (1 1/2 oz) caster (superfine) sugar",
      "170 ml (5 1/2 fl oz) lukewarm full-cream milk",
      "400 g (14 oz) bread flour, plus extra for dusting",
      "1 teaspoon salt",
      "120 ml (4 fl oz) lukewarm water",
      "50 g (1 3/4 oz) unsalted butter, melted",
      "1 egg",
      "Cornmeal or semolina, for dusting"
    ],
    method: `Combine the yeast, sugar and warm milk in a bowl and set aside for 4-5 minutes or until the yeast has bubbled up and activated.

Meanwhile, combine the flour and salt in the bowl of an electric mixer fitted with the dough hook attachment. Add the yeast mixture, warm water, butter and egg and mix for 7-10 minutes on medium speed or until the dough pulls away from the side of the bowl.

Turn the dough out onto your lightly floured bench and bring it into a ball. Transfer the dough to a lightly oiled bowl and cover the bowl with plastic wrap. Set aside in a warm place for 1-1 1/2 hours or until the dough has doubled in size (see page 334 for my favourite proving options).

Sprinkle a baking tray with cornmeal or semolina. Lightly flour your bench, gently turn the dough out and lightly press down to spread it out until it's around 2.5 cm (1 inch) thick. Use a 6 cm (2 1/2 inch) ring cutter to cut out 10 muffins. Place the muffins on the baking tray and sprinkle them with more cornmeal or semolina. Set aside in a warm place for around 30 minutes or until the muffins are puffy.

Place a frying pan over low heat and cook the muffins for 4-5 minutes on each side. If they are not quite cooked through, cook them for a further 2 minutes on each side.

Split the muffins and eat them while they're still warm, or toast them. Spread liberally with butter and jam.`
  },
  {
    id: 89,
    title: "Hazelnut and coffee scrolls",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Baking",
    serves: "Makes 9",
    time: "",
    ingredients: [
      "1 batch Sweet bread dough (page 336)",
      "100 g (3 1/2 oz) roasted hazelnuts, lightly crushed",
      "60 g (2 1/4 oz) light brown sugar",
      "2 teaspoons ground cinnamon",
      "65 g (2 1/4 oz) unsalted butter, softened",
      "100 g (3 1/2 oz) hazelnut meal",
      "2 teaspoons instant coffee powder",
      "1 1/2 tablespoons boiling water",
      "100 g (3 1/2 oz) cream cheese, softened",
      "80 g (2 3/4 oz) unsalted butter, softened",
      "90 g (3 1/4 oz) icing (confectioners') sugar",
      "1 teaspoon vanilla bean paste"
    ],
    method: `For the filling, mix the brown sugar, cinnamon and butter together to form a paste. Set aside.

Knock back the risen bread dough. Turn the dough out onto your lightly floured bench and roll it into a large rectangle, approximately 30 x 40 cm (12 x 16 inches). I try to roll it out really evenly for the best end result. Spread the butter mixture over the dough and sprinkle the hazelnut meal over the top. Roll the dough up into a tight log, then cut the log into 2.5 cm (1 inch) scrolls.

Line a baking tray with baking paper or a silicone baking mat and arrange the scrolls on the tray so that they are 2 cm (3/4 inch) apart. Set aside in a warm place for 45-60 minutes or until the scrolls have doubled in size. Meanwhile, preheat the oven to 170C (340F).

Bake the scrolls for 35-40 minutes or until they are golden brown. Allow to cool to room temperature.

For the icing, dissolve the instant coffee powder in the boiling water. Combine the remaining ingredients in the bowl of an electric mixer fitted with the paddle attachment and mix until smooth and creamy, being sure to scrape down the bowl and paddle a few times. Add the coffee and mix to combine.

Generously top each scroll with the coffee icing and sprinkle with the crushed hazelnuts.

Mix it up! If you want to go hard on the hazelnut flavour, leave out the coffee and replace it with 60 g (2 1/4 oz) hazelnut praline paste (page 388).`
  },
  {
    id: 90,
    title: "Coconut dacquoise",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Dessert",
    serves: "Makes a 23 cm (9 inch) cake",
    time: "",
    ingredients: [
      "310 g (11 oz) egg whites",
      "Pinch of salt",
      "150 g (5 1/2 oz) caster (superfine) sugar",
      "210 g (7 1/4 oz) almond meal",
      "250 g (9 oz) icing (confectioners') sugar",
      "70 g (2 1/2 oz) plain (all-purpose) flour",
      "350 g (12 oz) desiccated coconut",
      "390 g (13 3/4 oz) caster (superfine) sugar",
      "1 lemon, cut into strips",
      "400 g (14 oz) caster (superfine) sugar",
      "200 g (7 oz) egg whites",
      "350 g (12 oz) unsalted butter, softened",
      "3/4 teaspoon coconut extract",
      "Vanilla chantilly cream (page 385), to serve",
      "Fresh berries, mango and passionfruit, to serve"
    ],
    method: `Preheat the oven to 180C (350F). Line a 23 cm (9 inch) round cake tin with baking paper.

Using an electric mixer fitted with the whisk attachment, whisk the egg whites and salt until foaming. Slowly add the caster sugar and whisk until a thick meringue has formed.

Combine the almond meal, icing sugar and flour in a separate bowl and whisk well. Add the coconut and mix well. Fold the mixture through the meringue, being careful not to knock the air out of the mixture.

Spread the batter in the cake tin and bake for 35-45 minutes or until the dacquoise is lightly golden brown. Allow to cool completely in the tin.

For the syrup, combine the sugar, lemon rind and 390 ml (13 1/4 fl oz) water in a saucepan. Bring to the boil over medium heat, without stirring, and cook until the sugar has dissolved. Turn off the heat and allow the syrup to cool while you get on with the cake.

Discard the lemon rind from the cooled syrup and evenly pour the syrup over the hot cake. (Syruping rule of thumb: hot cake/cold syrup or cold cake/hot syrup. This ensures that the syrup absorbs well and doesn't pool on the top of the cake, which is what usually happens if both the cake and syrup are cold.) Set the cake aside for 1-2 hours to allow the syrup to penetrate.

For the buttercream, combine the sugar and egg whites in the heatproof bowl of your electric mixer. Sit the bowl over a saucepan of simmering water (don't let the water touch the bowl) and cook, stirring constantly, until the sugar has completely dissolved or the temperature reaches 70C (158F) on a sugar thermometer.

Use the whisk attachment of the mixer to whisk the mixture until a thick meringue forms and the bowl is cool to touch. Switch to the paddle attachment and add the butter and coconut extract. Mix for a good 7-10 minutes or until the buttercream is smooth and silky. (If the buttercream appears split, it's usually because the butter is too cold. It will come together with more mixing, so just keep going!)

Refer to the instructions on pages 100-103 to layer and assemble the cake. Once the cake has been iced with the buttercream, completely cover it with the shredded coconut.

To serve, pile the dacquoise high with the chantilly cream, berries, mango and passionfruit.`
  },
  {
    id: 91,
    title: "Whisky, orange and chocolate cheesecake",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Cakes",
    serves: "Makes a 23 cm (9 inch) cake",
    time: "",
    ingredients: [
      "30 Oreo cookies, crushed with their filling",
      "50 g (1 3/4 oz) unsalted butter, melted",
      "1 tablespoon dark cocoa powder",
      "750 g (1 lb 10 oz) cream cheese, softened",
      "200 g (7 oz) golden caster (superfine) sugar",
      "50 g (1 3/4 oz) dark cocoa powder",
      "50 ml (1 3/4 fl oz) whisky",
      "1 1/4 tablespoons vanilla bean paste or extract",
      "Grated zest of 1 orange",
      "300 g (10 1/2 oz) good-quality dark chocolate, melted",
      "4 eggs, at room temperature",
      "2 egg yolks, at room temperature",
      "200 ml (7 fl oz) thickened (whipping) cream",
      "100 g (3 1/2 oz) good-quality dark chocolate, chopped",
      "25 ml (3/4 fl oz) whisky",
      "20 g (3/4 oz) unsalted butter"
    ],
    method: `Preheat the oven to 150C (300F). Wrap the outside of a 23 cm (9 inch) spring-form cake tin in foil to ensure no water enters while the cheesecake is baking in the water bath.

For the crust, place the crushed Oreos in a food processor and process to fine crumbs. Add the melted butter and cocoa and process in short bursts until combined. Spoon the crumb mixture into the cake tin and lightly press the mixture into the base (I use the bottom of a glass or mug). Place in the fridge for 30 minutes to set.

For the filling, put the cream cheese, sugar, cocoa, whisky, vanilla and orange zest in the food processor and blend until completely smooth, stopping and scraping down the side of the bowl a few times to remove any lumps. Once smooth, add the melted chocolate, eggs, egg yolks and cream and process until just combined and the mixture is smooth and glossy.

Pour the filling over the chilled crust. Place the tin in a roasting tin and pour in enough boiling water to reach halfway up the side of the cake tin. Bake the cheesecake for 1 1/2 hours - you still want a slight jiggle in the centre to ensure a luscious texture (the cheesecake will set completely as it cools in the fridge).

Remove the cheesecake from the water bath and run a sharp knife around the edge of the tin to loosen the side - this will help prevent it from cracking as it cools and shrinks. Set aside to cool completely in the tin, then transfer to the fridge to set (overnight is best).

Remove the cheesecake from the tin and place it on a serving plate. For the ganache drip, combine the cream, chocolate, whisky and butter in a microwave-safe bowl and microwave on medium for 2-3 minutes or until completely melted. Whisk to emulsify and allow to cool slightly.

Pour the ganache all over the top of the cheesecake - it will set as it hits the cold cheesecake, so it's ready to eat straight away.`
  },
  {
    id: 92,
    title: "Cream buns (maritozzi)",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Baking",
    serves: "Makes 10",
    time: "",
    ingredients: [
      "1 batch Sweet bread dough (page 336)",
      "2 egg yolks",
      "2 tablespoons milk",
      "Vanilla chantilly cream (page 385)",
      "Icing (confectioners') sugar, for dusting"
    ],
    method: `Knock back the risen bread dough. Turn the dough out onto your lightly floured bench and divide it into 10 even pieces. To shape the dough into perfect balls, cup your hand around a dough ball and move it in a circular motion until it forms a smooth ball.

Line a baking tray with baking paper or a silicone baking mat and place the balls on the tray, leaving 5 cm (2 inches) between them to allow for rising (you don't want them to be touching each other when baking). Set aside in a warm place for 30 minutes or until puffy and doubled in size. Meanwhile, preheat the oven to 180C (350F).

Whisk the egg yolks with the milk, then brush it over the puffy buns. Bake the buns for 15-20 minutes or until golden brown. Allow to cool completely.

Slice each bun across the top without cutting through to the base. Fill the slits with the chantilly cream and use a spatula to smooth off the excess. Serve the buns dusted with icing sugar.`
  },
  {
    id: 93,
    title: "Chocolate cupcakes with cherry jam and whipped ganache",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Cakes",
    serves: "Makes 16",
    time: "",
    ingredients: [
      "100 g (3 1/2 oz) unsalted butter",
      "50 g (1 3/4 oz) dark chocolate (70%), chopped",
      "6 eggs",
      "145 g (5 oz) caster (superfine) sugar",
      "50 g (1 3/4 oz) cornflour (cornstarch)",
      "120 g (4 1/4 oz) almond meal",
      "30 g (1 oz) dark cocoa powder",
      "1 1/2 teaspoons baking powder",
      "1 large gelatine leaf (see page 16)",
      "600 ml (21 fl oz) thickened (whipping) cream",
      "1 teaspoon vanilla bean paste",
      "200 g (7 oz) dark chocolate (minimum 54%), chopped",
      "680 g (1 lb 8 oz) morello cherries in syrup",
      "150 g (5 1/4 oz) caster (superfine) sugar",
      "1 vanilla bean"
    ],
    method: `For the whipped ganache, add the gelatine to a small bowl of iced water and set aside for 5 minutes to bloom. Once softened, squeeze out any excess water and set aside.

Meanwhile, combine the cream, vanilla and salt in a small saucepan and bring to a simmer. Remove from the heat, add the gelatine and stir until completely melted. Put the chocolate in a bowl and pour in the hot cream. Once the chocolate has melted, whisk until well combined. Place in the fridge overnight or until completely chilled.

Preheat the oven to 160C (320F). Melt the butter and chocolate together, either in the microwave or in a small saucepan over low heat.

Whisk the eggs and sugar in a large bowl until just combined, then add the cornflour, almond meal, cocoa, baking powder and chocolate mixture and whisk until thoroughly combined.

Spoon the batter into a silicone mini muffin tray, filling each of the moulds three-quarters full. Bake the cupcakes for 15-20 minutes or until a skewer inserted into the centre comes out clean. Allow to cool for 5-10 minutes before turning the cakes out to cool completely.

To make the jam, pour the cherries and syrup into a saucepan and sprinkle the sugar over the top. Split the vanilla bean lengthways, scrape the seeds into the pan, add the empty pod and bring to the boil. Reduce the heat and simmer, stirring occasionally to prevent burning, for 45 minutes or until the jam is sticky and reduced.

Remove the vanilla bean. Pour the jam into a jar or container and allow it to cool completely. (It can be stored in the fridge for a couple of weeks and is great on top of Greek-style yoghurt.)

Using an electric mixer fitted with the whisk attachment, whisk the chilled ganache until stiff peaks form. Be careful not to overwhisk it because the ganache can split (especially if you use chocolate with a high percentage of cocoa solids). If the ganache does split, you will need to melt it again and let it chill before whisking.

Transfer the whipped ganache to a piping bag fitted with a round nozzle. Pipe a decent mound onto each cake and use a warm spoon to create an indent in the top. Fill the indent with cherry jam.`
  },
  {
    id: 94,
    title: "Coconut syrup cake",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Cakes",
    serves: "Makes a 20 cm (8 inch) two-layer cake",
    time: "",
    ingredients: [
      "5 eggs",
      "180 g (6 oz) caster (superfine) sugar",
      "1 teaspoon vanilla bean paste",
      "1/2 teaspoon coconut extract",
      "150 ml (6 fl oz) full-cream milk",
      "150 ml (6 fl oz) neutral-flavoured oil, such as grapeseed oil",
      "350 g (12 oz) self-raising flour",
      "1 teaspoon baking powder",
      "125 g (4 1/2 oz) desiccated coconut",
      "390 g (13 3/4 oz) caster (superfine) sugar",
      "1 lemon, cut into strips",
      "400 g (14 oz) caster (superfine) sugar",
      "200 g (7 oz) egg whites",
      "350 g (12 oz) unsalted butter, softened",
      "3/4 teaspoon coconut extract",
      "150 g (5 1/2 oz) shredded coconut, to decorate"
    ],
    method: `Preheat the oven to 170C (340F). Line two 20 cm (8 inch) cake tins with baking paper.

For the syrup, combine the sugar, lemon rind and 390 ml (13 1/4 fl oz) water in a saucepan. Bring to the boil over medium heat, without stirring, and cook until the sugar has dissolved. Turn off the heat and allow the syrup to cool while you get on with the cake.

Using an electric mixer fitted with the whisk attachment, whisk the eggs, sugar, vanilla and coconut extract until doubled in volume and light in colour. Pour in the milk and oil and mix until just combined.

Sift the flour and baking powder over the egg mixture and gently fold together until just combined. Finally, fold in the desiccated coconut.

Split the batter between the cake tins and bake for 55-65 minutes or until a skewer inserted into the centre of the cakes comes out clean. Use the skewer to poke holes in the hot cakes, right through to the base of the tin.

Discard the lemon rind from the cooled syrup and evenly pour the syrup over the hot cake. (Syruping rule of thumb: hot cake/cold syrup or cold cake/hot syrup. This ensures that the syrup absorbs well and doesn't pool on the top of the cake, which is what usually happens if both the cake and syrup are cold.) Set the cake aside for 1-2 hours to allow the syrup to penetrate.

For the buttercream, combine the sugar and egg whites in the heatproof bowl of your electric mixer. Sit the bowl over a saucepan of simmering water (don't let the water touch the bowl) and cook, stirring constantly, until the sugar has completely dissolved or the temperature reaches 70C (158F) on a sugar thermometer.

Use the whisk attachment of the mixer to whisk the mixture until a thick meringue forms and the bowl is cool to touch. Switch to the paddle attachment and add the butter and coconut extract. Mix for a good 7-10 minutes or until the buttercream is smooth and silky. (If the buttercream appears split, it's usually because the butter is too cold. It will come together with more mixing, so just keep going!)

Refer to the instructions on pages 100-103 to layer and assemble the cake. Once the cake has been iced with the buttercream, completely cover it with the shredded coconut.`
  },
  {
    id: 95,
    title: "White chocolate and morello cherry brownies",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Dessert",
    serves: "Makes 16",
    time: "",
    ingredients: [
      "225 g (8 oz) caster (superfine) sugar",
      "150 g (5 1/2 oz) unsalted butter",
      "1 tablespoon vanilla bean paste",
      "225 g (8 oz) good-quality white chocolate, chopped",
      "2 eggs, whisked",
      "100 g (3 1/2 oz) spelt flour",
      "150 g (5 1/2 oz) plain (all-purpose) flour",
      "1 teaspoon sea salt flakes",
      "180 g (6 oz) drained morello cherries"
    ],
    method: `Preheat the oven to 160C (320F). Line a 23 cm (9 inch) square cake tin with baking paper.

Combine the sugar, butter and vanilla in a large saucepan and cook over medium heat until melted and smooth. Remove from the heat, add the white chocolate and stir until completely melted.

Beat in the eggs, then stir in the flours and half of the sea salt flakes.

Pour the batter into the cake tin and smooth the top. Pat the morello cherries with paper towel to remove any excess moisture. Stud the brownie batter with the cherries and sprinkle with the remaining sea salt flakes.

Bake for 30-35 minutes or until the brownie is golden brown at the edges but still fudgy in the centre. Leave to cool in the tin, then transfer the brownie to the fridge to chill overnight (or for at least 4 hours).

Remove the chilled brownie from the tin and trim the edges. Use a wet knife to cut the brownie into 16 squares (or whatever size you wish). Serve at room temperature.`
  },
  {
    id: 96,
    title: "Lumberjack cake with caramel coconut topping",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Cakes",
    serves: "Makes a 23 cm (9 inch) cake",
    time: "",
    ingredients: [
      "2 green apples",
      "150 g (5 1/2 oz) pitted dates, chopped",
      "1 1/2 teaspoons bicarbonate of soda (baking soda)",
      "250 ml (9 fl oz) boiling water",
      "280 g (10 oz) caster (superfine) sugar",
      "115 ml (3 3/4 fl oz) neutral-flavoured oil, such as grapeseed oil",
      "2 eggs",
      "1 teaspoon vanilla extract",
      "1/2 teaspoon fine salt",
      "225 g (8 oz) plain (all-purpose) flour",
      "1 teaspoon baking powder",
      "135 g (4 3/4 oz) light brown sugar",
      "100 ml (3 1/2 fl oz) thickened (whipping) cream",
      "75 g (2 3/4 oz) unsalted butter",
      "50 g (1 3/4 oz) honey",
      "1 teaspoon vanilla extract",
      "75 g (2 3/4 oz) shredded coconut"
    ],
    method: `Preheat the oven to 170C (340F). Line a 23 cm (9 inch) spring-form cake tin with baking paper.

Peel and cut the apples into 2 cm (3/4 inch) dice and put them in a heatproof bowl along with the dates and bicarbonate of soda. Pour in the boiling water. (The bicarbonate of soda may fizz up, so use a bowl large enough to accommodate this.) Give it all a stir and allow it to sit while you get on with the rest of the cake.

Put the caster sugar, oil, eggs, vanilla and salt in a large bowl and whisk until just combined. Lightly fold in the flour and baking powder. Tip in the apple mixture (including the liquid) and gently mix until just incorporated.

Pour the batter into the tin and bake the cake for 60-65 minutes or until a skewer inserted into the centre comes out clean.

Meanwhile, for the topping, combine the brown sugar, cream, butter, honey and vanilla in a saucepan. Stir over medium-high heat until the mixture comes to the boil. Once the sugar has melted and the caramel is boiling, stir in the coconut.

Gently pour the topping over the cake and spread it in an even layer. Return the cake to the oven and bake for a further 15-20 minutes or until golden brown. Leave the cake to cool in the tin for 20 minutes (this will help the caramel set), then remove it from the tin and allow it to cool completely.`
  },
  {
    id: 97,
    title: "Sour cream blueberry cake with vanilla mascarpone icing",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Cakes",
    serves: "Makes an 18 cm (7 inch) two-layer cake",
    time: "",
    ingredients: [
      "200 g (7 oz) caster (superfine) sugar",
      "170 g (5 3/4 oz) unsalted butter, softened",
      "Grated zest of 3 lemons or 1/2 teaspoon lemon extract",
      "1 tablespoon vanilla bean paste or extract",
      "1 1/2 teaspoons baking powder",
      "1/2 teaspoon bicarbonate of soda (baking soda)",
      "1/2 teaspoon salt",
      "3 eggs",
      "120 g (4 1/4 oz) sour cream",
      "120 ml (4 fl oz) full-cream milk",
      "220 g (7 3/4 oz) cake flour (page 97) or store-bought",
      "200 g (7 oz) fresh or frozen blueberries (not thawed)",
      "125 g (4 1/2 oz) fresh blueberries, to serve",
      "Grated zest of 1 lemon, to serve",
      "250 g (9 oz) chilled mascarpone cheese",
      "200 ml (7 fl oz) chilled thickened (whipping) cream",
      "100 g (3 1/2 oz) icing (confectioners') sugar",
      "1 tablespoon vanilla bean paste"
    ],
    method: `Preheat the oven to 160C (320F). Line two 18 cm (7 inch) round cake tins with baking paper.

Using an electric mixer fitted with the paddle attachment, mix the sugar, butter and lemon zest or lemon extract until light, creamy and fluffy. Add the vanilla, baking powder, bicarbonate of soda and salt and mix until thoroughly combined. (I like to add the raising agents at this point to ensure they are evenly dispersed throughout the cake batter, creating an even rise in the final cake.) Add the eggs, one at a time, and beat until combined.

Whisk the sour cream and milk in a small jug or bowl.

Sift the flour over the egg mixture, then gently fold together until just combined. Lightly mix in the sour cream mixture until the batter just comes together.

To prevent all of the blueberries from sinking to the bottom of your cake, first divide a quarter of the batter between the cake tins and smooth the top. Mix the blueberries through the remaining batter and divide it between the tins.

Bake the cakes for 40-45 minutes or until a skewer inserted into the centre of each cake comes out clean. Allow the cakes to cool in the tins for 10 minutes before turning them out onto a wire rack to cool completely.

For the icing, whisk the mascarpone, cream, icing sugar and vanilla in a bowl until thickened. Be careful not to overwhisk the cream as it can easily split.

Use a serrated knife to level the tops of the cakes, if needed. Put one of the cakes on a serving plate and spread it with about a third of the icing. Add the second cake and spread the remaining icing all over the top and side. Garnish the cake with the fresh blueberries and lemon zest.`
  },
  {
    id: 98,
    title: "Base Cookie Recipe",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Baking",
    serves: "Makes 40",
    time: "",
    ingredients: [
      "560 g (1 lb 4 oz) plain (all-purpose) flour",
      "1 teaspoon bicarbonate of soda (baking soda)",
      "1 teaspoon baking powder",
      "1 teaspoon sea salt flakes, plus extra for sprinkling",
      "300 g (10 1/2 oz) unsalted butter, softened",
      "300 g (10 1/2 oz) light brown sugar",
      "250 g (9 oz) caster (superfine) sugar",
      "2 eggs, at room temperature",
      "1 tablespoon vanilla bean paste",
      "500 g (1 lb 2 oz) dark chocolate chips"
    ],
    method: `Combine the flour, bicarbonate of soda, baking powder and salt in a bowl. Give these dry ingredients a good whisk and set aside.

Using an electric mixer fitted with the paddle attachment, cream the butter, sugars, eggs and vanilla. Reserve some of the chocolate chips to add to the cookies after baking. Add all of the dry ingredients and the remaining chocolate chips to the butter mixture and mix until just combined. Do not overmix the dough once the flour has been added.

Refrigerate the cookie dough for 12-36 hours before baking. The longer you refrigerate the dough, the more flavour development will occur, the less the cookies will spread and the better the overall texture will be.

When you're ready to bake the cookies, preheat the oven to 180C (350F). Line two baking trays with baking paper or silicone baking mats and place six golf ball-sized rounds of dough on the trays, using about 50 g (1 3/4 oz) dough for each one. The cookies will spread, so give them space to do their thing. Sprinkle with extra sea salt flakes.

Bake the cookies in batches for 12-14 minutes or until caramelised around the edges but still soft and blond towards the centre. As soon as the cookies are out of the oven, sprinkle with the remaining chocolate chips. Allow to cool on the trays for 15 minutes, then transfer the cookies to a wire rack.`
  },
  {
    id: 99,
    title: "Cookie Variations",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Baking",
    serves: "Makes 40",
    time: "",
    ingredients: [],
    indexIngredients: [
      "Base cookie dough (omit the dark chocolate chips where noted)",
      "350 g (12 oz) white chocolate chips",
      "120 g (4 1/4 oz) dried sour cherries",
      "120 g (4 1/4 oz) roasted pistachios",
      "Melted white chocolate, for drizzling",
      "Chopped pistachios, to finish",
      "400 g (14 oz) white chocolate chips",
      "60 g (2 1/4 oz) freeze-dried blueberries",
      "Grated zest of 2 lemons",
      "350 g (12 oz) milk chocolate chips",
      "150 g (5 1/2 oz) roughly chopped roasted hazelnuts",
      "50 g (1 3/4 oz) crispy dark chocolate pearls",
      "60 g (2 1/4 oz) freeze-dried raspberries",
      "350 g (12 oz) white or ruby chocolate chips",
      "Chocolate hazelnut spread or hazelnut praline paste",
      "180 g (6 oz) mini marshmallows",
      "60 g (2 1/4 oz) cornflakes"
    ],
    method: `Use the Base Cookie Recipe as your starting point. Leave out the dark chocolate chips and you have a great base recipe for any flavoured drop cookie.

White chocolate, sour cherry and pistachio cookies: add 350 g (12 oz) white chocolate chips, 120 g (4 1/4 oz) dried sour cherries and 120 g (4 1/4 oz) roasted pistachios. Drizzle with a little melted white chocolate and sprinkle with chopped pistachios.

Blueberry, lemon and white chocolate cookies: add 400 g (14 oz) white chocolate chips, 60 g (2 1/4 oz) freeze-dried blueberries and the grated zest of 2 lemons.

Milk chocolate hazelnut crunch cookies: add 350 g (12 oz) milk chocolate chips, 150 g (5 1/2 oz) roughly chopped roasted hazelnuts and 50 g (1 3/4 oz) crispy dark chocolate pearls.

Raspberry and white chocolate cookies: add 60 g (2 1/4 oz) freeze-dried raspberries and 350 g (12 oz) white or ruby chocolate chips.

Hazelnut-stuffed chocolate-chip cookies: refrigerate or freeze a jar of chocolate hazelnut spread or hazelnut praline paste for 30 minutes to firm it up. Flatten each ball of cookie dough into a disc and fill it with a heaped teaspoon of the firm filling. Wrap the dough into a ball and make sure it's completely sealed before baking.

Cereal chocolate-chip cookies: keep the dark chocolate chips in the base dough and add 180 g (6 oz) mini marshmallows and 60 g (2 1/4 oz) cornflakes.`
  },
  {
    id: 105,
    title: "My go-to chocolate fudge cake with malted buttercream",
    author: "Emelia Jackson",
    book: "First Cream the Butter & The Sugar",
    category: "Cakes",
    serves: "Makes a 20 cm (8 inch) two-layer cake",
    time: "",
    ingredients: [
      "380 g (13 1/2 oz) light brown sugar",
      "250 g (9 oz) cake flour (page 97) or store-bought",
      "100 g (3 1/2 oz) dark cocoa powder",
      "1 1/2 teaspoons baking powder",
      "1 teaspoon bicarbonate of soda (baking soda)",
      "1 teaspoon fine salt",
      "2 teaspoons instant coffee powder",
      "200 ml (7 fl oz) boiling water",
      "100 ml (3 1/2 fl oz) neutral-flavoured oil, such as canola or vegetable oil",
      "200 g (7 oz) sour cream",
      "4 eggs",
      "320 g (11 1/4 oz) unsalted butter, softened",
      "400 g (14 oz) icing (confectioners') sugar",
      "300 g (10 1/2 oz) good-quality milk chocolate, melted and cooled",
      "150 g (5 1/2 oz) malted milk powder",
      "1 teaspoon vanilla extract or vanilla bean paste",
      "Chocolate shavings, to garnish (optional)"
    ],
    method: `Preheat the oven to 160C (320F). Line two 20 cm (8 inch) round cake tins with baking paper.

Whisk the brown sugar, flour, cocoa, baking powder, bicarbonate of soda and salt to ensure there are no lumps.

Dissolve the coffee in the boiling water in a jug, then add the oil, sour cream and eggs and whisk until thoroughly combined. Make a well in the centre of the dry ingredients and pour in the egg mixture. Fold until just combined, being careful not to overmix so you end up with a tender cake.

Split the batter between the cake tins and bake for 50 minutes or until a skewer inserted into the centre of each cake comes out clean. Allow the cakes to cool for 15 minutes before turning them out onto a wire rack to cool completely.

To make the malted buttercream, first ensure the butter is not too soft. Using an electric mixer fitted with the paddle attachment, cream the butter and icing sugar for 3-4 minutes, scraping down the side of the bowl a couple of times to ensure the mixture is completely smooth. Add the cooled melted chocolate, malted milk powder and vanilla and mix for another 2-3 minutes or until the buttercream is smooth and fluffy.

Fill and cover the cake with the malted buttercream and top it with chocolate shavings, if using.`
  },
  {
    id: 106,
    title: "Coffee and walnut streusel cake",
    author: "Emelia Jackson",
    book: "Cakes, Glorious Cakes",
    category: "Cakes",
    serves: "Makes an 18 cm (7 inch) two-layer cake",
    time: "",
    ingredients: [
      "200 g (7 oz) unsalted butter, softened",
      "125 g (4 1/2 oz) light brown sugar",
      "100 g (3 1/2 oz) caster (superfine) sugar",
      "4 eggs",
      "2 teaspoons baking powder",
      "1/2 teaspoon bicarbonate of soda (baking soda)",
      "1/2 teaspoon salt",
      "20 g (3/4 oz) instant coffee powder, dissolved in 2 tablespoons hot water",
      "250 g (9 oz) plain (all-purpose) flour or cake flour (page 97) or store-bought",
      "100 ml (3 1/2 fl oz) full-cream milk",
      "75 g (2 3/4 oz) finely chopped walnuts",
      "50 g (1 3/4 oz) unsalted butter, softened",
      "65 g (2 1/4 oz) plain (all-purpose) flour",
      "40 g (1 1/2 oz) demerara sugar",
      "30 g (1 oz) walnuts, roughly chopped",
      "1/2 teaspoon ground cinnamon",
      "Pinch of salt",
      "100 g (3 1/2 oz) egg yolks",
      "100 g (3 1/2 oz) caster (superfine) sugar",
      "1 tablespoon instant coffee powder",
      "1 teaspoon vanilla bean paste",
      "250 g (9 oz) unsalted butter, softened"
    ],
    method: `Preheat the oven to 160C (320F). Line a baking tray with baking paper or silicone baking mats. Line two 18 cm (7 inch) round cake tins with baking paper.

To make the streusel topping, combine the butter, flour and demerara sugar in a bowl and rub together with your fingertips to form coarse crumbs. Add the walnuts, cinnamon and salt and toss to combine. Spread the mixture over the baking tray and bake for 15-18 minutes or until golden brown. Set aside to cool.

Using an electric mixer fitted with the paddle attachment, cream the butter and sugars until pale and creamy. Add the eggs, one at a time, and mix until completely incorporated. The mixture may look slightly curdled, but it will come back together once the dry ingredients are added.

Add the baking powder, bicarbonate of soda, salt and coffee mixture and mix to combine. Stir in the flour, milk and walnuts until just combined, being sure to scrape down the side of the bowl.

Split the batter between the cake tins and bake for 35-40 minutes or until a skewer inserted into the centre of the cakes comes out clean. Allow to cool for 10 minutes before removing the cakes from the tins to cool completely.

For the French coffee buttercream, combine the egg yolks, sugar, coffee powder and vanilla in a heatproof electric mixer bowl. Sit the bowl over a saucepan half-filled with boiling water and cook, stirring constantly, until the sugar has dissolved. Transfer the bowl to the electric mixer fitted with the whisk attachment and whisk until the egg yolk mixture is aerated and thickened, around 6-8 minutes. Once the mixture has cooled, add the butter and whisk until light and creamy.

Place one of the cakes on a serving plate. Pipe rosettes of buttercream around the outside edge of the cake, then fill the hollow with more buttercream and liberally sprinkle with the streusel topping. Add the second cake, pipe more rosettes of buttercream on top and then garnish with the remaining streusel.`
  },
  {
    id: 107,
    title: "Peanut butter parfait, peanut dacquoise, chocolate ganache, butterscotch sauce",
    author: "Andrew McConnell",
    book: "Supernormal",
    category: "Dessert",
    serves: "10",
    time: "",
    ingredients: [
      "190 g (6 1/2 oz) caster (superfine) sugar",
      "500 ml (17 fl oz/2 cups) pouring (single/light) cream (35% fat), plus 200 ml (7 fl oz) extra pouring cream, whipped to soft peaks",
      "135 g (5 oz) liquid glucose",
      "1 teaspoon vanilla bean paste",
      "75 g (2 3/4 oz) smooth peanut butter",
      "50 g (1 3/4 oz) butter, diced",
      "4 gold-strength gelatine leaves, soaked in cold water until soft",
      "9 egg yolks",
      "Coarsely crushed roasted peanuts, to serve",
      "70 g (2 1/2 oz) peanuts, roasted then crushed",
      "125 g (4 1/2 oz/1 cup) pure icing (confectioners') sugar, sifted",
      "40 g (1 1/2 oz) ground almonds",
      "80 g (2 3/4 oz) egg whites",
      "50 g (1 3/4 oz) caster (superfine) sugar",
      "2 egg yolks",
      "50 g (1 3/4 oz) caster (superfine) sugar",
      "50 g (1 3/4 oz) powdered glucose",
      "100 ml (3 1/2 fl oz) milk",
      "300 ml (10 fl oz) pouring (single/light) cream",
      "250 g (9 oz) dark chocolate (60-70% cocoa solids)",
      "115 g (4 oz/1/2 cup) caster (superfine) sugar",
      "1 teaspoon sea salt",
      "110 g (4 oz) brown sugar",
      "75 ml (2 1/2 fl oz) thickened (whipping) cream",
      "40 g (1 1/2 oz) cold butter, diced"
    ],
    method: `To make the peanut dacquoise, preheat the oven to 170C (340F) and line a 30 x 15 cm (12 x 6 in) baking tray with baking paper.

In a bowl, mix together the peanuts, icing sugar and ground almonds.

Whisk the egg whites in an electric mixer until they form soft peaks. While still whisking, gradually sprinkle in the caster sugar and whisk until stiff and glossy. When the whites are ready, transfer them to a large bowl and gently fold the nut mixture through the meringue until combined.

Spread the mixture out on the lined baking tray to a thickness of about 3 mm (1/4 in). Bake for 8 minutes and then turn the tray 180 degrees and return it to the oven for another 8 minutes or until lightly golden. Leave to cool to room temperature.

Line a 30 x 15 x 5 cm (12 x 6 x 2 in) plastic tray with baking paper.

Heat a large saucepan over medium-high heat and scatter 140 g (5 oz) of the sugar over the base. Heat until the sugar melts and starts to colour. Continue to cook, swirling the sugar in the pan occasionally, until you have a light golden caramel, about 2-3 minutes.

Remove the pan from the heat and add 300 ml (10 fl oz) of the cream, half the glucose and the vanilla bean paste. Return to the heat and bring to a simmer, whisking to dissolve any lumps. Add the peanut butter, then the butter and whisk to combine.

Squeeze out any excess water from the softened gelatine leaves, then whisk the gelatine into the hot liquid. Remove the mixture from the heat and strain through a fine sieve into a large bowl.

Put the egg yolks in a stand mixer and whisk until pale and tripled in volume, about 2-3 minutes.

Meanwhile, bring the remaining sugar, glucose and 1 1/2 tablespoons water to the boil in a small saucepan over high heat. Cook until the temperature reaches 117C (243F).

With the mixer running on medium speed, pour the hot sugar syrup into the egg yolks in a steady stream. Continue to whisk the eggs for 3 minutes.

Fold the yolk mixture into the peanut butter mixture and cool to room temperature.

Finally, fold the whipped cream into the peanut mixture and pour it into your prepared tray or individual silicone moulds. Carefully place the dacquoise on top of your parfait, making sure the smooth bottom of the dacquoise is facing up, cover with plastic wrap and freeze overnight. If using individual moulds, cut rings of the meringue the same size as your silicone moulds.

To make the chocolate ganache, in a bowl, whisk together the egg yolks, sugar and powdered glucose.

In a small saucepan, bring the milk and 100 ml (3 1/2 fl oz) of the cream to the boil. Allow this to cool slightly for 5 minutes then pour it into the egg mixture, whisking as you pour, until thoroughly combined. Return the custard to the saucepan and stir over low heat until it starts to thicken, about 4-6 minutes. Remove from the heat and set aside.

Melt the chocolate in a bowl over a saucepan of simmering water. Do not let the water touch the base of the bowl and do not let the temperature of the chocolate rise above 50C (122F). Turn off the heat under the saucepan and mix the custard into the melted chocolate a third at a time.

Whisk the remaining cream to soft peaks and fold it into the chocolate mixture. Transfer to a container with a lid and store in the refrigerator.

To make the butterscotch sauce, heat a saucepan over medium-high heat, scatter the caster sugar over the base and cook until it turns a light golden colour, swirling the pan occasionally to cook evenly. Once the sugar has evenly caramelised to a dark golden colour, reduce the heat and add 50 ml (1 3/4 fl oz) water to the caramel. Next, whisk in the brown sugar and cream together. Once the brown sugar has dissolved, add the butter and whisk until incorporated. Strain the mixture through a fine sieve and set aside to cool to room temperature. Store in the refrigerator until ready to use.

To serve, remove the parfait from the freezer and turn it out onto a chopping board. Leave it to thaw slightly until it is a workable consistency. When soft enough, cut it into 10 even-sized pieces.

Place a portion of parfait on each serving plate. Spoon a tablespoon of butterscotch sauce over each parfait. Top with some crushed peanuts and 1 tablespoon chocolate ganache.`
  },
  {
    id: 108,
    title: "Pig's head bao with chilli tamarind dressing",
    author: "Andrew McConnell",
    book: "Supernormal",
    category: "Pork",
    serves: "Makes 12 buns",
    time: "",
    ingredients: [
      "75 g (2 3/4 oz/1/2 cup) plain (all-purpose) flour",
      "2 eggs, beaten",
      "160 g (5 1/2 oz/2 cups) fresh breadcrumbs",
      "12 buns for steaming",
      "125 ml (4 fl oz/1/2 cup) grapeseed oil",
      "24 thin slices cucumber",
      "1/4 cup picked coriander (cilantro) leaves",
      "1 teaspoon ground Chinese five-spice",
      "1 teaspoon salt",
      "1/2 pig's head or 1 kg (2 lb 3 oz) piece pork belly",
      "1 red Asian shallot, finely diced",
      "2 spring onions (scallions), white part only, thinly sliced",
      "2 tablespoons coriander (cilantro), chopped",
      "1 1/2 tablespoons lime juice",
      "1 tablespoon fish sauce",
      "2 tablespoons sriracha sauce",
      "2 tablespoons sweet soy sauce",
      "1 fresh long red chilli",
      "6 dried long red chillies, soaked and seeded",
      "1 tablespoon grapeseed oil",
      "6 red Asian shallots, thinly sliced",
      "3 garlic cloves, thinly sliced",
      "3 coriander (cilantro) roots, cleaned of all dirt and roughly chopped",
      "3 scud or bird's eye chillies, roughly chopped",
      "2 tablespoons tamarind puree",
      "1 1/2 tablespoons sugar",
      "2 tablespoons fish sauce",
      "1 tablespoon lime juice"
    ],
    method: `To make the pressed pig's head, combine the five-spice and salt and sprinkle this mixture over the pig's head. Place on a rack in a baking dish and leave overnight in the refrigerator.

Place a saucepan fitted with a steamer on the stove and bring to a simmer over medium heat. Place the pig's head in the steamer and cook for 3 hours. Remove from the steamer and, when the head is cool enough to handle, remove as much of the meat, skin and fat as possible, apart from the eyes. The head should yield approximately 1 kg (2 lb 3 oz) meat.

Thinly slice the ear. Peel the tongue and roughly chop it along with the rest of the flesh.

In a large bowl, mix the meat well with the remaining ingredients. Taste to check the seasoning.

Line a 20 x 10 cm (8 x 4 in) deep tray with plastic wrap. Press the prepared head meat into the tray. Cover with plastic wrap and cover with another tray the same size. Chill in the refrigerator until very firm. Once set, cut the meat into 2.5 cm (1 in) squares.

To make the chilli tamarind dressing, heat a chargrill pan until hot. Place the fresh chillies on the grill, turning them until nicely charred. Next grill the dried chillies. Seed the fresh chillies and roughly chop them with the dried chillies. Set aside.

In a medium saucepan over medium-low heat, gently warm the grapeseed oil. Add the shallots and garlic and cook for 3-4 minutes until aromatic and wilted. Add the chilli and cook until aromatic. Transfer the shallots and chillies to a blender along with the coriander, scud chillies, tamarind, sugar, fish sauce, 2 tablespoons water and the lime juice. Blend the sauce until completely smooth. Set aside.

Put the flour, egg and breadcrumbs in three separate shallow bowls. Dip the pork squares first in the flour, then in the beaten egg and finally in the breadcrumbs, pressing to adhere.

Prepare the buns, place them in a bamboo steamer basket lined with baking paper and set aside.

Heat the grapeseed oil in a frying pan over medium-low heat. Fry the crumbed pork until golden on all sides.

Bring some water in a saucepan large enough to fit the bamboo steamer to the boil. While the pork is cooking, steam the buns for 4-5 minutes or until soft in the centre.

To finish, open the buns and place 1/2 teaspoon of tamarind dressing onto each one, followed by a piece of fried pork, 2 slices of cucumber, 1/2 teaspoon more of tamarind dressing and some coriander.`
  },
  {
    id: 109,
    title: "Peanut and sesame cookies",
    author: "Andrew McConnell",
    book: "Supernormal",
    category: "Dessert",
    serves: "Makes 20 cookies",
    time: "",
    ingredients: [
      "200 g (7 oz) butter, at room temperature",
      "120 g (4 1/4 oz) caster (superfine) sugar",
      "120 g (4 1/4 oz) brown sugar",
      "200 g (7 oz) smooth peanut butter",
      "320 g (11 1/2 oz) plain (all-purpose) flour, sifted, plus extra for dusting",
      "8 g (1/4 oz) baking powder",
      "40 g (1 1/2 oz/1/4 cup) sesame seeds"
    ],
    method: `Preheat the oven to 180C (350F) and line a baking tray with baking paper.

In the bowl of a stand mixer, cream the butter and sugars together. Add the peanut butter and mix well. Finally, add the flour and baking powder, stirring until just combined.

Put the sesame seeds on a plate or a sheet of baking paper.

Turn the cookie mixture out onto a work surface, roll it into a 4 cm (1 1/2 in) diameter log and then roll it in the sesame seeds. Wrap the dough in plastic wrap and place it in the refrigerator to firm up.

Once firm, slice the dough into 5 mm (1/4 in) discs. Place the cookies on the lined baking tray and bake for 12-14 minutes or until golden.`
  },
  {
    id: 110,
    title: "Whole roast lamb shoulder, coriander and mint paste, Sichuan sauce",
    author: "Andrew McConnell",
    book: "Supernormal",
    category: "Lamb",
    serves: "4",
    time: "",
    ingredients: [
      "2 tablespoons light soy sauce",
      "2 tablespoons yellow bean paste",
      "2 tablespoons shaoxing rice wine",
      "1 tablespoon cumin seeds",
      "1 tablespoon Korean chilli flakes",
      "1/2 teaspoon Chinese five-spice",
      "1/2 teaspoon sugar",
      "1 x 1.5 kg (3 lb 5 oz) lamb shoulder, on the bone",
      "2 tablespoons grapeseed oil",
      "8 store-bought spring onion (scallion) pancakes",
      "1 tablespoon chilli oil",
      "1/2 teaspoon toasted and ground Sichuan peppercorns",
      "Small handful of coriander (cilantro), to serve",
      "2 shredded spring onions (scallions), to serve",
      "60 ml (2 fl oz/1/4 cup) grapeseed oil",
      "4 garlic cloves, finely chopped",
      "2 tablespoons finely chopped fresh ginger",
      "1/2 cup fermented chilli bean paste",
      "2 tablespoons shaoxing rice wine",
      "225 g (8 oz) tinned chopped tomatoes",
      "3 tablespoons yellow rock sugar",
      "3 tablespoons yellow bean paste",
      "80 ml (2 1/2 fl oz/1/3 cup) oyster sauce",
      "1 litre (34 fl oz/4 cups) chicken stock or water",
      "1 tablespoon cornflour (cornstarch)",
      "1 tablespoon rice wine vinegar",
      "1/2 avocado",
      "1 garlic clove, roughly chopped",
      "1/2 teaspoon cumin seeds, toasted",
      "1/2 bunch coriander (cilantro), washed",
      "1/2 cup loosely packed mint leaves",
      "1 1/2 tablespoons grapeseed oil",
      "1/2 teaspoon lemon juice",
      "1/2 teaspoon sea salt flakes"
    ],
    method: `To make the Sichuan sauce, in a large stainless steel saucepan, warm the grapeseed oil over medium heat. Add the garlic and ginger, cooking for 3-4 minutes until aromatic. Add the chilli bean paste and cook for 2 minutes. Deglaze the pan with the shaoxing rice wine and reduce by half. Add the tomatoes, sugar, yellow bean paste, oyster sauce and stock and bring to the boil. Reduce the heat and simmer for 30 minutes.

Combine the cornflour and vinegar with 1 tablespoon water and pour it into the sauce, stirring regularly as it thickens. Blend the sauce until it is smooth.

In a bowl, mix together the light soy sauce, yellow bean paste, shaoxing rice wine, cumin, chilli flakes, five-spice and sugar.

Take a heavy, deep roasting tin large enough to fit the lamb shoulder. Rub the marinade all over the meat, put it in the tin, cover with plastic wrap and leave to marinate for a few hours or ideally overnight in the refrigerator.

Preheat the oven to 150C (300F).

Remove the plastic wrap from the lamb and add 250 ml (8 1/2 fl oz/1 cup) water to the roasting tin. Cover the lamb tightly with aluminium foil and roast the lamb in the oven for 2 hours. Reduce the oven temperature to 110C (230F) and cook for a further 4 hours, checking every so often and adding a little more water if the tin becomes dry. Remove the foil for the last hour of roasting to crisp up the skin.

To make the coriander and mint paste, put the avocado, garlic, cumin, coriander and mint in an upright blender. Blend until you have a rough puree. Pour the oil in slowly, blending until the sauce becomes smooth. Season the sauce with the lemon juice and sea salt, adding more if necessary. Set aside.

When ready to serve, heat the grapeseed oil in a large non-stick frying pan over medium heat. Cook the spring onion pancakes for 2 minutes on each side or until golden.

Warm the Sichuan sauce over low heat.

Place the lamb in a deep dish and pour the Sichuan sauce over the top. Finish the dish with the chilli oil, ground Sichuan pepper, coriander and spring onion. Serve with the spring onion pancakes and the coriander and mint paste on the side.`
  },
  {
    id: 111,
    title: "Fried chicken with sticky sauce",
    author: "Andrew McConnell",
    book: "Supernormal",
    category: "Poultry",
    serves: "2-4",
    time: "",
    ingredients: [
      "4 chicken leg quarters (marylands), each cut into 4 pieces",
      "Sea salt",
      "125 ml (4 fl oz/1/2 cup) buttermilk",
      "2 litres (68 fl oz/8 cups) vegetable oil for deep-frying",
      "90 g (3 oz/1/2 cup) rice flour",
      "70 g (2 1/2 oz/1/2 cup) tapioca flour",
      "90 g (3 oz/1/2 cup) glutinous (sticky) rice flour",
      "5 coriander (cilantro) sprigs, picked, for garnish (optional)",
      "2 tablespoons grapeseed oil",
      "1.5 cm (1/2 in) piece fresh ginger, finely chopped",
      "8 garlic cloves, finely chopped",
      "2 tablespoons shaoxing rice wine",
      "115 g (4 oz/1/3 cup) liquid glucose",
      "80 ml (2 1/2 fl oz/1/3 cup) light soy sauce",
      "1/2 long red chilli, thinly sliced",
      "1 spring onion (scallion), white part only, thinly sliced",
      "2 tablespoons rice wine vinegar"
    ],
    method: `To make the sticky sauce, in a stainless steel saucepan over medium heat, gently warm the grapeseed oil. Add the ginger and garlic and cook for 3-4 minutes until aromatic and wilted. Pour in the shaoxing rice wine and cook until reduced by half. Add the glucose, soy sauce, chilli and spring onion and cook for 5-10 minutes until the sauce resembles a thick syrup. Remove the pan from the heat and stir through the rice wine vinegar. Set aside.

Season the chicken with a generous pinch of salt and place it in a single layer on a plate in the refrigerator for 2 hours.

Pat the chicken dry, put it in a bowl and pour over the buttermilk, stirring to coat the chicken.

Meanwhile, put the vegetable oil in a large, deep, heavy-based saucepan and heat it to 170C (340F).

While the oil is heating, mix all the flours together in a large bowl.

Remove the chicken pieces from the buttermilk and toss them through the flour until well coated.

Fry the chicken in 2 batches for 10-12 minutes each, or until the skin is golden and crisp. Remove the chicken from the oil and transfer to paper towel to drain.

When all the chicken is cooked, place it in a large bowl with the coriander sprigs, if using, and drizzle over 80 ml (2 1/2 fl oz/1/3 cup) of the sticky sauce. Gently mix the chicken through the sauce until well coated. Taste and add more sticky sauce if necessary and serve.`
  },
  {
    id: 112,
    title: "Lobster roll",
    author: "Andrew McConnell",
    book: "Supernormal",
    category: "Seafood",
    serves: "Makes 4 rolls",
    time: "",
    ingredients: [
      "1 lobster tail in its shell",
      "1 red Asian shallot",
      "1/2 bunch watercress",
      "125 g (4 1/2 oz/1/2 cup) kewpie mayonnaise",
      "2 teaspoons lemon juice",
      "1 teaspoon white wine vinegar",
      "1 teaspoon mustard powder",
      "60 ml (2 fl oz/1/4 cup) olive oil",
      "4 brioche buns",
      "40 g (1 1/2 oz) butter, softened"
    ],
    method: `Bring a large saucepan of water to the boil over high heat, then reduce the heat to medium until the water is at a constant simmer.

Poach the lobster tail in its shell in the simmering water for about 8-10 minutes. Remove the lobster from the pan and set aside to cool. Place in the refrigerator until chilled.

Shell the lobster and slice the meat into 8 discs. Finely chop any small or discoloured pieces of lobster you may have.

Cut the shallot in half lengthways and thinly slice each half.

Pick the watercress, discarding any bruised or tarnished leaves, then wash and pat dry.

Combine the kewpie mayonnaise, lemon juice, vinegar and mustard powder in a mixing bowl. Slowly add the oil while whisking continuously. Season to taste.

Preheat the oven to 180C (350F).

Cut the brioche buns in half horizontally and lightly butter them. Put the buns on a tray, butter side down, and toast them in the oven for 5 minutes or until golden brown.

Spread 1 teaspoon of the mayonnaise onto each half of the brioche. Place a tablespoon of chopped lobster on the bottom halves and season to taste. Arrange 2 discs of lobster meat on top without overlapping. Place 1/2 teaspoon mayonnaise on each lobster slice and season again to taste. Add a few slices of shallot and a few leaves of watercress, place the brioche lid on the top and serve immediately.`
  },
  {
    id: 113,
    title: "Sauteed mushrooms, crisp rice cakes, soy dressing",
    author: "Andrew McConnell",
    book: "Supernormal",
    category: "Vegetarian",
    serves: "6",
    time: "",
    ingredients: [
      "1 tablespoon Chinese black vinegar",
      "2 tablespoons light soy sauce",
      "60 ml (2 fl oz/1/4 cup) sweet soy sauce",
      "1 1/2 tablespoons grapeseed oil",
      "1 kohlrabi, peeled and diced",
      "1/2 teaspoon sea salt",
      "2 cups mixed mushrooms such as shimeji, chestnut, oyster, king brown",
      "80 ml (2 1/2 fl oz/1/3 cup) grapeseed oil",
      "2 tablespoons finely chopped garlic chives",
      "60 ml (2 fl oz/1/4 cup) grapeseed oil",
      "20 g (3/4 oz) chopped fresh ginger",
      "60 g (2 oz) chopped king brown mushrooms",
      "500 g (1 lb 2 oz) glutinous (sticky) rice",
      "650 ml (22 fl oz) water",
      "75 ml (2 1/2 fl oz) soy sauce",
      "1/4 teaspoon salt",
      "25 ml (3/4 fl oz) Chinese black vinegar",
      "50 ml (1 3/4 fl oz) light soy sauce",
      "70 ml (2 1/4 fl oz) sweet soy sauce"
    ],
    method: `To make the rice cakes, in a large saucepan over medium heat, gently heat 25 ml (3/4 fl oz) of the grapeseed oil. Add the ginger and cook for 3 minutes until soft and slightly caramelised. Add the mushrooms and cook for a further 3 minutes. Once sweated down, add the rice, stirring constantly for 5 minutes. Turn the heat to high and add the remaining ingredients. Stir well and bring to the boil.

Transfer the rice to a 25 x 20 cm (10 x 8 in) roasting tray and spread it out evenly. Place the tray in a steamer at approximately 100C (210F) and let it cook for 25-30 minutes. Remove the rice from the steamer and fluff it with a fork.

Transfer the rice to a similar sized tray lined with plastic wrap. Place another layer of plastic wrap on top and press the cake flat and even. It should be about 2 cm (3/4 in) thick. Transfer to the refrigerator until the rice cake has set. Once set, portion the cake into 3 cm (1 1/4 in) squares.

In a small bowl, whisk the black vinegar, soy sauces and 1 1/2 tablespoons grapeseed oil together until well combined.

Put the kohlrabi in a small saucepan, add the salt and pour in enough water to just cover. Bring to the boil and then turn heat to a simmer, cooking for about 20 minutes or until the kohlrabi offers no resistance to the tip of a sharp knife. Drain well, then mash and pass through a fine sieve. Check the seasoning and keep warm.

Gently warm 2 tablespoons of the grapeseed oil in a non-stick frying pan. Place 8 squares of rice cake into the pan and cook until nicely golden. Turn the cakes and repeat until golden on all sides.

Meanwhile heat the remaining grapeseed oil in another frying pan. Add the mushrooms and saute for 4-5 minutes or until golden. Add the garlic chives and cook for a further minute. Remove the mushrooms from the heat and add 1 tablespoon of the dressing.

Place a generous amount of kohlrabi puree on a serving plate, followed by the rice cakes. Arrange the mushrooms over the top and drizzle with a little more of the dressing.`
  },
  {
    id: 114,
    title: "Potsticker dumplings",
    author: "Andrew McConnell",
    book: "Supernormal",
    category: "Dumplings",
    serves: "Makes about 20 dumplings",
    time: "",
    ingredients: [
      "150 g (5 1/2 oz/2 cups) thinly sliced baby Chinese cabbage (wombok)",
      "1 tablespoon salt",
      "1 egg yolk",
      "15 g (1/2 oz/1/4 cup) thinly sliced spring onions (scallions), white part only",
      "20 g (3/4 oz/1/3 cup) finely chopped garlic chives",
      "2 garlic cloves, finely chopped",
      "1 tablespoon finely chopped fresh ginger",
      "300 g (10 1/2 oz) minced (ground) pork",
      "125 ml (4 fl oz/1/2 cup) light soy sauce",
      "2 tablespoons sesame oil",
      "1/4 teaspoon freshly ground black pepper",
      "1 teaspoon sugar",
      "2 tablespoons potato starch",
      "60 ml (2 fl oz/1/4 cup) chicken stock",
      "1/4 teaspoon Chinese five-spice",
      "1 packet gyoza wrappers",
      "1 tablespoon plain (all-purpose) flour",
      "60 ml (2 fl oz/1/4 cup) vegetable oil",
      "2 tablespoons Chinese black vinegar, to serve"
    ],
    method: `Toss the cabbage with the salt and leave it in a colander for 15 minutes to wilt. Squeeze out all excess liquid until dry.

Combine the salted cabbage with the egg yolk, spring onion, garlic chives, garlic, ginger, pork, soy sauce, sesame oil, pepper, sugar, potato starch, stock and five-spice in a bowl and mix well. It's easiest to work the ingredients into the pork by hand.

To form the dumplings, place 1 1/2-2 teaspoons of the filling in the centre of a gyoza wrapper. Lightly wet one edge of the wrapper, fold the dough over and firmly pinch the edges together. Lay the dumplings on a floured tray until ready to cook.

Combine the flour with 200 ml (7 fl oz) water, whisking well.

Heat the oil in a non-stick frying pan with a fitted lid over medium heat. Place 6 dumplings in the pan. Fry for 1 minute then add 60 ml (2 fl oz/1/4 cup) of the flour and water mixture to the pan. Put the lid on and steam for 3 minutes. Remove the lid and cook for a further 5-8 minutes until the dumplings are cooked through and their bottoms are golden. Carefully loosen the dumplings and crust and flip them onto a plate.

Serve with small bowls of Chinese black vinegar for dipping.`
  },
  {
    id: 115,
    title: "Supernormal ramen",
    author: "Andrew McConnell",
    book: "Supernormal",
    category: "Soup & Noodles",
    serves: "4",
    time: "",
    ingredients: [
      "2 tablespoons grapeseed oil",
      "2 boneless chicken thighs, skin on",
      "8 prawn and chicken dumplings (optional)",
      "500 g (1 lb 2 oz) ramen noodles",
      "2 spring onions (scallions), green tops only, thinly sliced diagonally",
      "1 tablespoon shichimi togarashi",
      "1 tablespoon sesame seeds, toasted and coarsely ground",
      "2 sheets toasted nori, each cut into 6 squares",
      "2 tablespoons sake",
      "2 tablespoons mirin",
      "4 garlic cloves, thinly sliced",
      "3 cm (1 1/4 in) piece fresh ginger, thinly sliced",
      "190 ml (6 1/2 fl oz/3/4 cup) light soy sauce",
      "2 tablespoons caster (superfine) sugar",
      "4 eggs",
      "600 g (1 lb 5 oz) chicken wings",
      "1/2 carrot",
      "1 onion",
      "2 litres (68 fl oz/8 cups) light chicken stock",
      "10 x 5 cm (4 x 2 in) piece kombu",
      "1/4 cup white miso paste",
      "4 dried shiitake mushrooms",
      "1 celery stalk",
      "3 cm (1 1/4 in) piece fresh ginger",
      "2 tomatoes, peeled and roughly chopped",
      "2 tablespoons light soy sauce"
    ],
    method: `This is not a traditional ramen whatsoever. We have taken the basic principles of ramen and created our own version, which we serve at lunchtime. Traditionally, ramen stock is made from pork and can be quite rich. I prefer a lighter-style broth, which is the reason I use a chicken stock here.

To make the soy eggs, in a small saucepan bring all the ingredients, except the eggs, to a simmer. Cook over low heat for 5 minutes. Add 500 ml (17 fl oz/2 cups) cold water, remove the pan from the heat and set aside.

Bring a saucepan of water to the boil. Pierce a small hole in the larger end of each egg using a thin metal skewer.

Carefully put the eggs in the boiling water and cook for exactly 6 minutes, stirring slowly for the first 1 1/2 minutes to distribute the heat evenly.

Meanwhile, fill a large bowl with cold water and ice. When the eggs are done, transfer them straight to the ice bath and leave to cool for 15 minutes.

Once the eggs are cool, peel them in the water. Transfer the eggs to the soy sauce mixture and marinate in the refrigerator for at least 2 and up to 6 hours, making sure they're completely submerged in the liquid by placing a small plate on top of them.

To serve, take the eggs out of the marinade and cut them in half lengthways. The soy sauce mixture can be reserved for another batch of eggs.

To make the ramen broth, preheat the oven to 220C (430F).

Chop the chicken wings into 3 cm (1 1/4 in) pieces with a cleaver. Put them in an ovenproof dish and roast for 30 minutes or until golden brown.

Heat a chargrill pan over high heat. Cook the carrot and onion for 10 minutes on one side until well charred.

Put all the broth ingredients, except the soy sauce, in a large stainless steel stockpot and bring to a simmer. Simmer for 2 hours to develop the flavours. Strain the stock through a fine sieve and add the soy sauce.

In a saucepan over medium heat, bring the strained ramen broth to a simmer. Reduce the heat to low.

Heat the grapeseed oil in a non-stick frying pan over low heat. Place the chicken thighs, skin side down, in the pan and cook gently for 5 minutes, or until golden. Turn the chicken over and cook for a further 2 minutes, or until cooked through. Remove the chicken from the pan and slice each thigh into 8 pieces.

Meanwhile, bring a large saucepan of water to the boil. Carefully drop in the dumplings, if using, and cook for 2 minutes. Drop the noodles into the same pot and cook with the dumplings for a further 3 minutes. Strain through a colander.

Divide the noodles and dumplings between four bowls. Place 1 egg and 4 slices of chicken in each bowl, then divide the hot broth among the bowls. Top with the spring onion greens and sprinkle with a combination of shichimi togarashi and ground sesame seeds. Finally, tuck 3 squares of toasted nori into the side of the bowl and serve.`
  },
  {
    id: 116,
    title: "Prawn and chicken dumplings with spiced vinegar",
    author: "Andrew McConnell",
    book: "Supernormal",
    category: "Dumplings",
    serves: "Makes about 20 dumplings",
    time: "",
    ingredients: [
      "250 g (9 oz) peeled, raw prawns (shrimp), deveined",
      "1 teaspoon egg white",
      "1/2 teaspoon salt",
      "1/2 teaspoon tapioca starch",
      "1/4 teaspoon bicarbonate of soda (baking soda)",
      "1 teaspoon grapeseed oil",
      "250 g (9 oz) minced (ground) chicken",
      "1 tablespoon finely chopped garlic chives",
      "1/4 teaspoon sesame oil",
      "Pinch of sugar",
      "1/4 teaspoon fish sauce",
      "1 1/2 teaspoons soy sauce",
      "Pinch of ground white pepper",
      "1 packet yellow wonton wrappers",
      "1 star anise",
      "1/4 teaspoon coriander seeds",
      "1/2 cinnamon stick",
      "2 cloves",
      "70 ml (2 1/4 fl oz) Chinese black vinegar",
      "70 ml (2 1/4 fl oz) soy sauce",
      "1 1/2 tablespoons sugar",
      "30 g (1 oz/1/2 cup) thinly sliced spring onion (scallion)",
      "125 ml (4 fl oz/1/2 cup) chilli crisp sauce"
    ],
    method: `In a bowl, combine the prawns with the egg white, 1/4 teaspoon of the salt, the tapioca and bicarbonate of soda and place in the refrigerator to marinate for 1 hour.

To make the spiced vinegar, toast the spices in a small, dry frying pan over medium heat until fragrant. Add 200 ml (7 fl oz) water and bring to the boil. Boil until reduced by half. Set aside to cool. When cool, strain and discard the spices. Stir in the remaining ingredients and set aside.

Heat the grapeseed oil in a small saucepan over medium heat and cook the garlic chives for 1 minute then scrape them into a bowl to cool.

Take the prawns from the refrigerator and coarsely dice one-third of them. Finely chop the remainder of the prawns into a mince. Mix the prawn and chicken mince together and combine them by repeatedly throwing the mixture against the inside of the mixing bowl. It will become a sticky, cohesive mass. Finally add the garlic chives, sesame oil, sugar, remaining salt, the fish sauce, soy sauce and white pepper. Thoroughly mix these ingredients through the mince.

To make the dumplings, place a rounded teaspoon of the filling in the centre of a wonton wrapper. Dip your finger in water and moisten the bottom edge of the wrapper. Fold the wrapper in half towards you, to enclose the filling. Press to seal.

Fold the sealed edge of the wonton back on itself then lightly moisten one corner of the folded edge with water. Finally, taking the 2 ends in your fingers, bring them together with a twisting action, and press them firmly to join. Repeat with the remaining filling and wrappers.

Cook the dumplings in batches for 4 minutes in a large saucepan of boiling water. Remove them with a slotted spoon and drain. Serve immediately with some spiced vinegar spooned over the top.`
  },
  {
    id: 117,
    title: "Drunken arma ebi prawns",
    author: "Andrew McConnell",
    book: "Supernormal",
    category: "Seafood",
    serves: "4",
    time: "",
    ingredients: [
      "1 1/2 tablespoons sugar",
      "60 ml (2 fl oz/1/4 cup) white soy sauce",
      "200 ml (7 fl oz) shaoxing rice wine",
      "3 cm (1 1/4 in) piece fresh ginger, sliced",
      "1 French shallot, peeled and cut into rings",
      "300 g (10 1/2 oz) arma ebi prawns (shrimp) or other small prawns"
    ],
    method: `Arma Ebi prawns can be found at some fishmongers. If unavailable, small Crystal Bay prawns can be used.

Bring the sugar, soy sauce, shaoxing rice wine, ginger, shallot and 150 ml (5 fl oz) water to a simmer in a saucepan over medium heat. Continue to simmer gently for 5 minutes. Transfer to a container and leave in the refrigerator to cool.

Bring a large saucepan of salted water to a simmer over medium heat. Plunge the prawns into the water and cook for 30 seconds. Remove from the heat and cool in plenty of iced water for no more than a minute. Strain and quickly pat the prawns dry before adding them to the cool wine marinade. Leave to marinate for 30 minutes before serving. Serve with a discard bowl for the shells and a finger bowl for sticky fingers.`
  },
  {
    id: 118,
    title: "Beef intercostals with Korean chilli dressing",
    author: "Andrew McConnell",
    book: "Supernormal",
    category: "Beef",
    serves: "6",
    time: "",
    ingredients: [
      "1 kg (2 lb 3 oz) beef intercostals",
      "60 ml (2 fl oz/1/4 cup) sweet soy sauce",
      "2 tablespoons grapeseed oil",
      "Toasted sesame seeds or fried shallots, to serve",
      "2 cm (3/4 in) piece fresh ginger, finely grated",
      "2 garlic cloves, finely grated",
      "1 red Asian shallot, thinly sliced",
      "2 1/2 tablespoons Korean chilli flakes",
      "2 tablespoons sesame seeds, toasted",
      "2 tablespoons Korean fish sauce",
      "2 tablespoons light soy sauce",
      "2 tablespoons rice wine vinegar",
      "60 ml (2 fl oz/1/4 cup) grapeseed oil",
      "3 teaspoons sesame oil"
    ],
    method: `Intercostal meat, also known as rib finger, is the meat found between ribs. It's not always readily available so it's a good idea to order it in advance from your butcher.

Trim the beef intercostals of any excess fat and sinew then place the meat in a baking dish just large enough to hold it in a single layer. Mix the sweet soy sauce through the beef and marinate in the refrigerator for 3 hours or overnight.

Preheat the oven to 150C (300F).

Fill the baking dish with the beef in it with just enough water to cover the meat. Cover the dish with foil and cook the beef in the oven for 3-4 hours until the meat is tender but not falling apart. Keep an eye on the water level and top up as necessary. When the meat is tender, allow it to cool in its liquid in the refrigerator.

To make the Korean chilli dressing, in a small bowl, mix all the ingredients together. Leave the sauce at room temperature for an hour before using, to let the flavour develop.

When you're ready to finish the dish, preheat a barbecue or chargrill pan to high.

Drain the beef and discard the liquid. Cut the beef into pieces roughly 6 cm (2 1/2 in) long. When the grill is hot, brush the meat with a little grapeseed oil and cook the meat on the grill for 3 minutes on each side, or until the beef is charred and hot.

Remove the beef from the heat and season with salt. Arrange on a plate with the Korean dressing and a generous sprinkling of sesame seeds or fried shallots.`
  },
  {
    id: 119,
    title: "Fried rice cakes with Korean sweet chilli sauce",
    author: "Andrew McConnell",
    book: "Supernormal",
    category: "Snacks",
    serves: "6",
    time: "",
    ingredients: [
      "500 g (1 lb 2 oz) Korean rice cakes",
      "100 ml (3 1/2 fl oz) grapeseed oil",
      "2 teaspoons sesame seeds, toasted and coarsely ground",
      "4 garlic cloves, finely grated",
      "60 g (2 oz/1/4 cup) gochujang (Korean chilli paste)",
      "110 g (4 oz/1/2 cup) sugar",
      "60 ml (2 fl oz/1/4 cup) mirin"
    ],
    method: `We've tested many types of Korean rice cakes at Supernormal. The Chongga brand is the best we've found to date. They have great texture, crisp up nicely in the pan and don't seem to soak up much oil at all.

To make the Korean sweet chilli sauce, combine all the ingredients with 60 ml (2 fl oz/1/4 cup) water in a saucepan. Bring to the boil then reduce the heat to a simmer. Cook gently for 5 minutes or until the liquid has reduced by half and slightly thickened. Remove the pan from the heat and leave to cool for 30 minutes.

Bring a large saucepan of water to the boil and drop in the rice cakes. Boil for 3 minutes or until soft. Drain them and pat dry with paper towel.

In a non-stick frying pan over high heat, heat half the grapeseed oil until hot. Carefully add half the blanched rice cakes and reduce the heat to medium. Saute the rice cakes until crunchy, about 3-4 minutes. Remove the cakes and cook the remaining rice cakes in the same manner.

When all the rice cakes are crunchy, place them in a bowl with the Korean sweet chilli sauce. Toss well with the sauce and serve immediately topped with the ground sesame seeds.`
  },
  {
    id: 120,
    title: "Tahini 'brandade'",
    author: "Joseph Abboud",
    book: "Rumi",
    category: "Seafood",
    serves: "4-6",
    time: "",
    ingredients: [
      "500 g (1 lb 2 oz) white fish fillets, such as snapper or trevally",
      "Salt, to season",
      "100 g (3 1/2 oz) Taratoor (page 42)",
      "20 g (3/4 oz) Toum (page 34)",
      "2 tablespoons extra-virgin olive oil, plus extra for brushing",
      "1 teaspoon Turkish chilli powder",
      "1 teaspoon ground sumac",
      "1 tablespoon toasted flaked almonds (optional)"
    ],
    method: `Preheat your oven to 200C (400F).

Line a baking tray with baking paper and brush it with a little olive oil.

Lay the fillets on the tray, skin side down, then sprinkle the flesh with salt. Bake for approximately 6 minutes. The fish will be ready when the flesh flakes easily when pressed. (If you're nervous about undercooked fish you can leave it a little longer as this recipe can handle it.) Set aside to cool. When cool, pull the flesh away from the skin and shred into a bowl. Add the taratoor and toum and mix well.

Arrange on a plate or in a bowl, then drizzle with the olive oil. Sprinkle with the chilli and sumac.

If using the flaked almonds, you could simply sprinkle them on top or get pretty corny and stick them into the brandade to look like fish scales. You could even use pine nuts for eyes.`
  },
  {
    id: 121,
    title: "Summer: Koussa fattoush",
    author: "Joseph Abboud",
    book: "Rumi",
    category: "Salads",
    serves: "4-6",
    time: "1 hr 15 mins",
    ingredients: [
      "50 g (1 3/4 oz) dried chickpeas, soaked overnight",
      "1 teaspoon sea salt, plus extra to taste",
      "800 g (1 lb 12 oz) white zucchini (courgette)",
      "80 ml (1/3 cup) extra-virgin olive oil",
      "1/3 red onion, very finely sliced",
      "5 cherry tomatoes",
      "Juice of 1 lemon",
      "1/2 bunch of flat-leaf parsley leaves, roughly chopped",
      "100 g (3 1/2 oz) natural yoghurt",
      "1 tablespoon Toum (page 34), or 2 finely crushed garlic cloves",
      "2 flatbreads, cut into 3 cm (1 1/4 in) triangles and fried (see page 49)",
      "Ground sumac, for garnish"
    ],
    method: `Drain the chickpeas then place in a saucepan with plenty of cold water. Bring to the boil over a high heat, then reduce the heat to low and simmer for 1 hour, or until tender. Remove from the heat, stir in the salt, then leave to cool in the liquid.

While the chickpeas are cooling, preheat a charcoal barbecue. Cut the zucchini in half lengthways and place in a bowl. Add 2 tablespoons of the olive oil, season with salt and pepper and toss to coat well.

Chargrill the zucchini for 5 minutes on both sides, or until well caramelised, charred and soft in the centre. Transfer to a serving plate that has pictures of koussa painted on it and season with sea salt, then set aside.

Place the onion and tomatoes in a small bowl and gently bash the tomatoes. Their juices will become part of the dressing. Add the drained chickpeas and combine, then add the remaining oil, chickpeas, lemon juice, parsley, combine well, then adjust to taste. It may need a little more lemon, salt or oil.

To serve, season the yoghurt with a pinch of salt and the toum, and spoon over the zucchini. Add the fried bread and spoon the chickpea mixture over the top. Sprinkle with sumac and serve immediately.`
  },
  {
    id: 122,
    title: "Circassian chicken",
    author: "Joseph Abboud",
    book: "Rumi",
    category: "Poultry",
    serves: "4-6",
    time: "35 mins",
    ingredients: [
      "2 skinless chicken breasts",
      "500 ml (2 cups) chicken stock, or salted water with 1 quartered onion",
      "160 g (5 3/4 oz) Muhammara (page 37)",
      "10 walnut halves, roughly chopped",
      "2 tablespoons Salca butter (page 28)",
      "Sprinkle of Turkish chilli powder",
      "Sprinkle of nigella seeds"
    ],
    method: `Place the chicken in a saucepan with the cold chicken stock or salted water (with the onion) and bring to the boil over a high heat. Reduce the heat to low and poach, uncovered, for approximately 15 minutes until just cooked. Remove the chicken from the liquid and let it cool.

When it is cool enough to handle, shred the chicken and place in a bowl. Add the muhammara and mix well. Spread on a plate or place in a bowl and top with one or all of the optional garnishes.`
  },
  {
    id: 123,
    title: "Broccoli tabbouleh",
    author: "Joseph Abboud",
    book: "Rumi",
    category: "Salads",
    serves: "8",
    time: "",
    ingredients: [
      "1 large head of broccoli",
      "2 ripe tomatoes, cut into 5 mm (1/4 in) dice",
      "1 bunch of flat-leaf parsley, leaves picked then finely chopped",
      "1/4 bunch of mint, leaves picked then shredded",
      "75 ml (1/3 cup) lemon juice",
      "150 ml (5 fl oz) extra-virgin olive oil",
      "1 teaspoon Lebanese 7 spice",
      "2 spring onions (scallions), finely sliced",
      "1/2 teaspoon salt"
    ],
    method: `Trim the broccoli of the fibrous end, then chop the tender stem and florets as finely as you can.

Place all the ingredients in a bowl and mix together. Be sure that everything is well coated with the lemon juice and olive oil.

I would suggest leaving it for 5 minutes after mixing then coming back to it with any adjustments to the seasoning. It should be juicy and salty.`
  },
  {
    id: 124,
    title: "Spring: Broad bean, asparagus and green almond fattoush",
    author: "Joseph Abboud",
    book: "Rumi",
    category: "Salads",
    serves: "4-6",
    time: "35 mins",
    ingredients: [
      "40 g (1/4 cup) peas (podded weight)",
      "185 g (1 cup) broad beans (podded weight)",
      "1 tablespoon extra-virgin olive oil",
      "1 bunch of asparagus, cut into 2 cm (3/4 in) lengths",
      "1 avocado, peeled and stone removed",
      "100 g (3 1/2 oz) Taratoor (page 42)",
      "1/2 bunch of flat-leaf parsley leaves, roughly chopped",
      "1/4 bunch of watercress, sprigs picked",
      "10 mint leaves, torn",
      "10 broad bean leaves, torn",
      "2 flatbreads, cut into 3 cm (1 1/4 in) triangles and fried (see page 49)",
      "1 teaspoon ground sumac, plus extra to serve",
      "50 ml (1 3/4 fl oz) Lemon dressing (page 46)",
      "3 green almonds, finely sliced"
    ],
    method: `Fill two small bowls with cold water and ice and set aside.

Fill a small pot with heavily salted water and bring to the boil over a high heat. Add the peas to the pot and boil for 1 minute before removing with a slotted spoon and placing in the iced water. Drain once cold.

Bring the water back to the boil then add the broad beans. Boil for 3 minutes then remove and place the broad beans in the second bowl of iced water. When cold, drain and remove the loose light-green skins to reveal the vibrant green centre of the broad bean. Discard the skin.

Heat the oil in a pan over a medium heat for about 30 seconds before adding the asparagus and sauteing for about 2 minutes.

Make an avocado dressing by pureeing the avocado and taratoor in a food processor until smooth.

Place all the ingredients in a bowl, adding the dressings last, and mix well. Serve on a serving platter or in a salad bowl. Scatter over the green almonds and sprinkle with a little extra sumac for presentation.`
  },
  {
    id: 125,
    title: "Tahini chicken",
    author: "Joseph Abboud",
    book: "Rumi",
    category: "Poultry",
    serves: "4-8",
    time: "",
    ingredients: [
      "1 x free-range chicken",
      "1 tablespoon vegetable oil",
      "1 tablespoon salt",
      "1 teaspoon Baharat (page 24)",
      "1 x quantity Taratoor (page 42)",
      "50 g (1 3/4 oz) fried almonds (see page 41)",
      "1 tablespoon fried pine nuts (see page 41)",
      "50 g (1 3/4 oz) walnuts, chopped",
      "1/2 bunch of flat-leaf parsley, shredded",
      "1 tablespoon ground sumac",
      "1 teaspoon Turkish chilli powder"
    ],
    method: `Remove the chicken from the fridge about 20 minutes before you want to cook it and preheat your oven to 220C (425F).

Rub the vegetable oil all over the chicken then season with the salt and baharat. Place in a roasting tin and cook for approximately 1 hour and 20 minutes. To check that your chicken is cooked, pierce the thigh with a knife - the juices should be clear. Remove from the oven and allow to rest for about 20 minutes before carving. Lower the oven temperature to 180C (350F).

Take the bird apart by removing the legs and cutting them into thighs and drumsticks. Remove the breasts from the bone and cut each breast into two or three pieces. Pick the rest of the meat off the carcass and add to the pile of chicken pieces. Drain the fat and excess juices out of the tray and set aside. Place the cut chicken in the tray and pour the taratoor over it. Return to the oven for 5 minutes. Serve on your platter of choice topped with the mixed nuts, parsley, sumac and Turkish chilli.`
  },
  {
    id: 126,
    title: "Autumn: Tomato and shanklish fattoush",
    author: "Joseph Abboud",
    book: "Rumi",
    category: "Salads",
    serves: "4-6",
    time: "15 mins",
    ingredients: [
      "2 large tomatoes, cored and cut into 5 cm (2 in) chunks",
      "1/2 ball of shanklish cheese, crumbled",
      "1/2 red onion, finely sliced",
      "1/2 bunch of flat-leaf parsley leaves, roughly chopped",
      "60 g (1/4 cup) purslane",
      "5 mint leaves, torn",
      "2 flatbreads, cut into 3 cm (1 1/4 in) triangles and fried (see page 49)",
      "1 teaspoon ground sumac, plus extra to serve",
      "60 ml (1/4 cup) Pomegranate dressing (page 46)"
    ],
    method: `Place all the ingredients in a bowl, adding the dressing last, and mix. Serve on a platter or in a salad bowl that has pictures of tomatoes painted on it. Sprinkle with a little extra sumac for presentation.`
  },
  {
    id: 127,
    title: "Freekeh, feta & pomegranate salad",
    author: "Joseph Abboud",
    book: "Rumi",
    category: "Salads",
    serves: "6-8",
    time: "35 mins",
    ingredients: [
      "250 g (9 oz) cracked freekeh",
      "2 tablespoons salt",
      "1 bunch of flat-leaf parsley, roughly chopped",
      "50 g (1 3/4 oz) Bulgarian feta, lightly crumbled",
      "100 ml (3 1/2 fl oz) Pomegranate dressing (page 46)",
      "50 g (1 3/4 oz) fried almond flakes (see page 41), to serve"
    ],
    method: `Wash the freekeh two or three times, then drain.

Place in a pot with the salt and 750 ml (3 cups) water and bring to the boil. Once it comes to the boil, simmer over a low heat until tender, then turn it off and let it sit for a further 3 minutes.

Strain the freekeh, then place in a bowl and let it cool to room temperature. Add the parsley, feta and pomegranate dressing and mix lightly but thoroughly. Be careful not to overmix: you don't want the feta to become a fine crumble and get lost in the grains. Garnish with the fried almond flakes.`
  },
  {
    id: 128,
    title: "Winter: Pumpkin and chickpea fattoush",
    author: "Joseph Abboud",
    book: "Rumi",
    category: "Salads",
    serves: "4-6",
    time: "",
    ingredients: [
      "50 g (1 3/4 oz) dried chickpeas, soaked overnight",
      "1 teaspoon salt, plus extra to season the pumpkin",
      "500 g (1 lb 2 oz) pumpkin (squash), cut into 5 cm (2 in) dice",
      "1 tablespoon extra-virgin olive oil",
      "1/2 bunch of flat-leaf parsley leaves, roughly chopped",
      "1 tablespoon Dukkah (page 25)",
      "2 flatbreads, cut into 3 cm (1 1/4 in) triangles and fried (see page 49)",
      "1 teaspoon ground sumac, plus extra to serve",
      "60 ml (1/4 cup) Taratoor (page 42)",
      "30 ml (1 fl oz) Lemon dressing (page 46)"
    ],
    method: `Drain the chickpeas then place in a saucepan with plenty of cold water. Bring to the boil over a high heat, then reduce the heat to low and simmer for 1 hour, or until tender. Remove from the heat, stir in the salt, then leave to cool in the liquid.

While the chickpeas are cooking, preheat your oven to 220C (425F).

Season the pumpkin with a pinch of salt and the olive oil. Spread on a baking tray and bake for about 20 minutes until cooked through. Alternatively, you could steam the pumpkin for around 10 minutes, then deep-fry it until dark brown.

When the chickpeas and pumpkin have cooled, place in a bowl with the remaining ingredients, adding the taratoor and lemon dressing last, and mix well.

Serve on a serving platter or in a salad bowl. Sprinkle with a little extra sumac for presentation.`
  },
  {
    id: 129,
    title: "The Albanian chicken livers that René Redzepi loved",
    author: "Joseph Abboud",
    book: "Rumi",
    category: "Poultry",
    serves: "4",
    time: "15 mins",
    ingredients: [
      "200 g (7 oz) chicken livers, connective tissue removed",
      "1 teaspoon Baharat (page 24)",
      "1/2 teaspoon salt",
      "2 tablespoons vegetable oil",
      "1/4 red onion, very finely sliced",
      "4 flat-leaf parsley sprigs, leaves picked and finely shredded",
      "1 teaspoon ground sumac",
      "Pinch of salt flakes",
      "Lemon wedges, to serve"
    ],
    method: `Marinate the chicken livers with the baharat and salt. Set aside.

Heat the oil in a heavy-based frying pan over a high heat. When the oil begins to smoke, carefully add the chicken livers to the pan, trying not to overcrowd it. Maintain a high heat and cook for 1 minute, then turn and cook for another minute.

Remove from the pan and rest on a plate for 2 minutes.

Mix the onion, parsley and sumac with a pinch of salt flakes.

Place the livers on a plate and top with the onion salad. Serve with lemon wedges on the side.`
  },
  {
    id: 130,
    title: "Labne-filled dates",
    author: "Joseph Abboud",
    book: "Rumi",
    category: "Dessert",
    serves: "Makes 20",
    time: "",
    ingredients: [
      "20 medjool dates",
      "160 g (5 3/4 oz) unsalted Labne (page 31)",
      "20 g (3/4 oz) tahini",
      "50 g (1 3/4 oz) fig and sesame jam (see Q&A)",
      "1/2 teaspoon Lebanese coffee powder",
      "10 g (1/4 oz) toasted sesame seeds (optional)"
    ],
    method: `Remove the pits from the dates by making a small incision down the length of the date and carefully pulling out the pit. Make an effort to keep the dates in shape.

Prepare the filling by mixing the labne, tahini, jam and coffee powder together.

To fill the dates, you simply open them up at the slit and use a teaspoon or a piping bag to fill the date with the labne mixture.

If using sesame seeds, dip the top of the stuffed date into the sesame seeds before serving.`
  },
  {
    id: 131,
    title: "Fried cauliflower with caramelised onion, currants and pine nuts",
    author: "Joseph Abboud",
    book: "Rumi",
    category: "Vegetarian",
    serves: "6-8",
    time: "1 hr 5 mins",
    ingredients: [
      "100 ml (3 1/2 fl oz) vegetable oil",
      "2 teaspoons pine nuts",
      "2 onions, cut into 2 cm (3/4 in) squares",
      "Salt, to taste",
      "Small pinch of ground allspice",
      "1 tablespoon currants",
      "1 small head of cauliflower",
      "Oil, for deep-frying (see page 49)",
      "Plain (all-purpose) flour, for dusting"
    ],
    method: `Heat a small frying pan over a low heat and add 2 tablespoons of the vegetable oil and the pine nuts. Fry gently until the pine nuts start to change colour and become golden. At this point, strain through a small sieve and spread them on a plate or tray lined with paper towel. They will continue to colour so be sure to take them off the heat before they get too brown.

Heat the remaining oil in a small saucepan over a high heat until very hot, then add the onion, stirring frequently until it starts to colour. Turn down the heat to low and allow the onion to caramelise slowly. Cook for approximately 30 minutes until completely soft and dark brown. Season with salt and allspice, then add the currants, stirring through the onion until well combined. Remove from the heat.

For the cauliflower, fill a saucepan with heavily salted water and bring to a rolling boil. Cut the cauliflower into florets at least the size of a golf ball and no bigger than a mandarin. Boil in the salted water for 8-10 minutes until soft, then remove from the water with a kitchen spider or strain through a sieve. Spread on a tray lined with paper towel or a tea towel and allow to cool and dry out a little.

When ready to fry, heat the oil in a saucepan or deep-fryer to 180C (350F). Dredge the cauliflower in the flour then shake off any excess in a sieve. Fry until dark brown. Yes - dark!

Remove from the oil and drain on some paper towel. Season with salt and pepper, then arrange on a plate and top with the caramelised onion, currants and pine nuts.`
  },
  {
    id: 132,
    title: "Turka mi su",
    author: "Joseph Abboud",
    book: "Rumi",
    category: "Dessert",
    serves: "12",
    time: "40 mins plus resting",
    ingredients: [
      "4 eggs, separated",
      "180 g (6 1/2 oz) caster (superfine) sugar",
      "1 teaspoon ground cardamom",
      "250 g (9 oz) mascarpone",
      "500 ml (2 cups) Lebanese (Turkish) cardamom coffee (see page 166)",
      "60 ml (1/4 cup) Marsala or coffee liqueur",
      "500 g (1 lb 2 oz) sponge finger biscuits",
      "100 g (3 1/2 oz) cocoa powder",
      "100 g (3/4 cup) finely chopped pistachio kernels"
    ],
    method: `To make a sabayon, whisk the egg yolks, sugar and ground cardamom in a mixer on high speed until thick and pale. In a large bowl, sift the mascarpone until smooth and softened. Gradually add the sabayon to the mascarpone.

In a clean bowl, whisk the egg whites until stiff peaks form. Gently fold the stiff egg whites through the mascarpone mixture to make a light custard.

Combine the coffee and liqueur in a separate shallow dish and soak the sponge finger biscuits in the coffee mix. Gently squeeze any excess liquid from the biscuits and place flat on the bottom of a serving dish. Cover the biscuits with a layer of the custard. Repeat these layers twice with a smaller amount of custard on top. Smooth over with a spatula and refrigerate for at least a couple of hours.

Serve dusted generously with the cocoa powder and finish with chopped pistachios.`
  },
  {
    id: 133,
    title: "Salted Malted Banoffee Trifle",
    author: "Molly Baz",
    book: "Cook This Book",
    category: "Dessert",
    serves: "8",
    time: "",
    ingredients: [
      "5 large ripe bananas",
      "3 cups heavy cream",
      "8 tablespoons (1 stick) unsalted butter",
      "1/2 cup sour cream",
      "1/2 cup plus 2 tablespoons packed dark brown sugar",
      "2 tablespoons red or white miso paste",
      "1 1/2 teaspoons vanilla extract",
      "Kosher salt",
      "1 1/2 cups Grape-Nuts cereal (8 ounces)",
      "1/3 cup plus 1/4 cup malted milk powder",
      "2 tablespoons granulated sugar"
    ],
    method: `Make the miso-toffee sauce: In a medium saucepan or skillet, combine 1 cup heavy cream, 1/2 cup packed dark brown sugar, 4 tablespoons unsalted butter, and 2 tablespoons miso paste. Place over high heat and whisk to combine. When the mixture begins to boil, reduce the heat as needed to maintain a lively boil and cook, whisking frequently, until the mixture has darkened a few shades and thickened, about 5 minutes. Remove from the heat and stir in 1 1/2 teaspoons vanilla extract and 1/2 teaspoon salt. Transfer to a heatproof bowl and chill in the refrigerator until cold.

Make the Grape-Nut crumbles: In a medium skillet, melt the remaining 4 tablespoons unsalted butter over medium heat. Once the butter is melted, add 1 1/2 cups Grape-Nuts and cook, stirring often, until sizzling and a shade darker, about 2 minutes. Stir in 1/4 cup malted milk powder, 2 tablespoons granulated sugar, and 3/4 teaspoon salt and cook, stirring, for 1 minute to marry the flavors. Let cool.

Whip the cream: Pour the remaining 2 cups heavy cream into the bowl of a stand mixer fitted with the whisk attachment. Beat the cream until lofty but not quite holding peaks. Add the remaining 1/3 cup malted milk powder, 2 tablespoons dark brown sugar, and a large pinch of salt. Continue to beat until soft peaks form. Do not overbeat. Beat in 1/2 cup sour cream just until incorporated.

Scoop out about 1/2 cup of the whipped cream and fold it into the chilled coffee toffee sauce, gently stirring and folding with a spatula to incorporate. This will lighten the sauce a bit.

Assemble: Thinly slice 5 large ripe bananas on a bias. Choose your assembly vessel: either 8 glass cups or ramekins or one larger glass baking dish or bowl. Layer the elements in the following order, making 2 layers: Grape-Nuts crumbles, toffee sauce, bananas, whipped cream, repeat. End with a big dollop of whipped cream, spreading it to cover the bananas. Transfer to the refrigerator and chill for at least 1 hour and up to 1 day before serving.

Serve by the big scoopful if you made one large one, or individually if not.`
  },
  {
    id: 134,
    title: "Pistachio, Brown Butter & Halva Chocolate Chunk Cookies",
    author: "Molly Baz",
    book: "Cook This Book",
    category: "Baking",
    serves: "Makes 12 large cookies",
    time: "",
    ingredients: [
      "10 tablespoons unsalted butter",
      "1 large egg",
      "3/4 cup (90g) raw, shelled pistachios",
      "4 ounces (112g) dark chocolate (not chips)",
      "1/2 cup plus 2 tablespoons (120g) packed dark brown sugar",
      "1/3 cup (66g) granulated sugar",
      "1 tablespoon vanilla extract",
      "1 cup (120g) all-purpose flour",
      "1 teaspoon kosher salt",
      "1/2 teaspoon baking soda",
      "3 ounces (85g) halva (preferably pistachio-flavored)",
      "Flaky sea salt"
    ],
    method: `Pulse the pistachios: Place 3/4 cup raw shelled pistachios in the bowl of a food processor and pulse several times until chopped but not yet finely ground. Scoop out and set aside 2 to 3 tablespoons of the chopped nuts for the cookie tops. Continue pulsing the pistachios in long pulses until very finely ground, about 1 minute.

Brown the butter: Cut 10 tablespoons butter into 1-inch pieces. Place in a medium saucepan over medium heat and cook, stirring the pot every minute or so, until the butter has turned very foamy and bubbling but not yet browned, about 6 minutes. Quickly add the finely ground pistachios and cook, stirring constantly, until they smell very nutty and are golden brown and the butter has browned, 2 to 3 minutes more. The nuts should no longer be bright green and the butter around them should be deeply speckled with brown. Using a rubber spatula, scrape the brown butter mixture into a large bowl. Add 1 ice cube to the butter and let the ice cube melt and the butter cool for 10 minutes.

Make the cookie dough: Chop 4 ounces dark chocolate into irregular 1/4-inch to 1/2-inch chunks. To the cooled butter, add 1/2 cup plus 2 tablespoons packed dark brown sugar, 1/3 cup granulated sugar, 1 large egg, and 1 tablespoon vanilla extract. Whisk vigorously until well combined and thickened, about 1 minute. Add 1 cup all-purpose flour, 1 teaspoon kosher salt, and 1/2 teaspoon baking soda, and stir well with a spatula or wooden spoon until combined and a sticky dough forms. Add half of the chopped chocolate along with 2 ounces halva, crumbling it lightly with your fingers as you add it. Gently stir to combine. Cover the top of the dough with plastic wrap and refrigerate at least 3 hours and ideally overnight.

Scoop, top, and bake: Preheat the oven to 375F. Line 2 baking sheets with parchment paper. Using a 2-ounce ice cream scoop or large spoon, scoop out 12 equal portions of dough, rolling them into a rough ball shape. Working one at a time, dip the tops of the dough balls into the reserved chopped pistachios, then place them on the baking sheets about 2 1/2 inches apart. Dot the tops of each cookie with a few more big shards of the reserved chocolate chunks and another crumble or two of halva, pressing lightly with your fingers to encourage the chunks and crumbles to adhere. Bake, rotating the baking sheets from top to bottom and front to back after about 8 minutes, until the cookies are browned at the edges and no longer wet on top, 12 to 14 minutes total.

While still warm, sprinkle the cookies with flaky sea salt. Once cool enough to handle, transfer to a wire rack to finish cooling. Store the cookies in an airtight container to make them last longer.`
  },
  {
    id: 135,
    title: "Rarebit Mac 'N' Greens",
    author: "Molly Baz",
    book: "Cook This Book",
    category: "Vegetarian",
    serves: "8",
    time: "",
    ingredients: [
      "10 garlic cloves",
      "14 ounces leafy greens, such as kale, spinach, collards, and/or mustard greens",
      "6 tablespoons unsalted butter, plus more for the pan",
      "1 1/2 pounds mixed cheeses, such as extra-sharp cheddar, Gruyere, Emmenthaler, and/or fontina",
      "1 1/2 cups heavy cream",
      "2 cups whole milk",
      "2 ounces grated Parmigiano Reggiano",
      "Kosher salt and freshly ground black pepper",
      "12 ounces curly pasta, such as cavatappi or rotini",
      "1 (12-ounce) bottle dark beer or stout, such as Guinness",
      "1/3 cup all-purpose flour",
      "3 tablespoons Dijon mustard",
      "3 tablespoons Worcestershire sauce",
      "1 cup panko bread crumbs"
    ],
    method: `Do some prep: Position a rack in the center of the oven. Preheat the oven to 400F. Butter a 9 x 13-inch baking dish. Bring a large pot of salted water to a boil. Lightly smash and peel 10 garlic cloves, then thinly slice them. Grate 1 1/2 pounds mixed cheeses on the large holes of a box grater. Strip the leaves of 14 ounces leafy greens from the stems and tear the leaves into bite-size pieces. When the water boils, stir in 12 ounces curly pasta and cook just short of al dente, 2 minutes shy of the package directions. Drain the pasta. Reserve the pot.

Build the cheese sauce: Crack open 1 bottle dark beer. In the same pot you cooked the pasta in, melt 4 tablespoons unsalted butter over medium-high heat. Add the garlic and cook, stirring constantly, until softened and fragrant, 1 minute. Sprinkle 1/3 cup all-purpose flour over the garlic and cook, whisking, for 1 minute. Gradually whisk in the beer until smooth. Whisking continuously, slowly add 1 1/2 cups heavy cream. Once incorporated, gradually add 2 cups whole milk. Bring to a simmer and cook, whisking, until slightly thickened, 2 minutes. Reduce the heat to low and add the grated cheeses, including 2 ounces grated Parm. Stir until nearly completely melted. Add a few big spoonfuls each of Dijon mustard and Worcestershire sauce, about 3 tablespoons each, but taste and add them as you see fit. Season the sauce with 1 1/2 teaspoons salt and lots and lots of freshly ground black pepper.

Stir the pasta into the cheese sauce, followed by the torn greens, stirring to distribute them evenly. They will cook down further in the oven. Transfer the contents of the pot to the prepared baking dish. Bake until the top is golden and beginning to crisp, 15 to 20 minutes.

Meanwhile, toast the bread crumbs: In a medium skillet, melt the remaining 2 tablespoons unsalted butter over medium-high heat. Add 1 cup panko bread crumbs and toast, stirring often, until deeply golden brown, 4 to 6 minutes. Transfer the bread crumbs to a bowl and season with salt.

Finish the mac: Remove the baking dish from the oven, scatter the bread crumbs evenly over the pasta, and return the dish to the oven. Continue to bake until the top is deeply golden brown and the sauce is thick and bubbling, 12 to 16 minutes. Let cool for 15 minutes before serving.`
  },
  {
    id: 136,
    title: "Salty Coffee & Peanut Slice Cream",
    author: "Molly Baz",
    book: "Cook This Book",
    category: "Dessert",
    serves: "8",
    time: "",
    ingredients: [
      "3 cups heavy cream",
      "3/4 cup whole coffee or espresso beans",
      "1 1/2 teaspoons kosher salt",
      "1 cup roasted, salted peanuts",
      "1 (14-ounce) can sweetened condensed milk",
      "Flaky sea salt"
    ],
    method: `Brew the coffee: Boil 1 cup water. Coarsely grind 3/4 cup whole coffee beans. Place the grounds in a glass measuring cup. Add the boiling water and stir. Let sit for 8 minutes, stirring twice. Strain the coffee through a fine-mesh strainer into a bowl, pressing on the solids lightly with the back of a spoon to extract 1/2 cup coffee. Chill until completely cool, about 30 minutes.

Prep the pan: Line a 9 x 5-inch loaf pan with parchment paper, leaving a 2-inch overhang on both of the long sides. Place the loaf pan in the freezer.

Whip the cream: In the bowl of a stand mixer fitted with the whisk attachment, place 3 cups heavy cream and 1 1/2 teaspoons kosher salt. Beat on medium-high until stiff peaks form.

Combine and freeze: Finely chop 1 cup roasted, salted peanuts. Into a large bowl, pour 1 can sweetened condensed milk. Add the cooled coffee, including any sludgy bits that have accumulated at the bottom, and whisk until smooth. Spoon a big dollop of the whipped cream into the condensed milk mixture and gently whisk to combine. Repeat twice more with 2 more big spoonfuls of the whipped cream. Switch to a rubber spatula and, in one go, add all of the remaining whipped cream and all but a small handful of the chopped peanuts. Gently fold once or twice, just ever so slightly, to incorporate.

Scrape the contents of the bowl into the prepared pan. No need to smooth the top because some irregularity here is good and will make for a nice tall slice. Sprinkle the top with the reserved peanuts. Freeze until frozen, covering the loaf lightly with plastic wrap once it has just set, about 8 hours or overnight.

Serve: When ready to serve, rub your palms around the exterior of the pan to warm the sides. Gently lift the semifreddo out of the pan using the parchment paper flaps and transfer to a serving platter or cutting board. Remove the parchment paper. Cut the loaf into slices and sprinkle with flaky sea salt. Let the slices sit for a minute or two before serving.`
  },
  {
    id: 137,
    title: "Spiced Lentil Burger with a Very Special Sauce",
    author: "Molly Baz",
    book: "Cook This Book",
    category: "Vegetarian",
    serves: "Makes 4",
    time: "",
    ingredients: [
      "1 large white or yellow onion",
      "3 garlic cloves",
      "1 lemon",
      "2 Persian cucumbers",
      "4 handfuls of arugula, for serving",
      "4 ounces feta cheese",
      "1/2 cup plain whole-milk yogurt (not Greek)",
      "Kosher salt and freshly ground black pepper",
      "1/2 cup brown lentils",
      "1 tablespoon coriander seeds",
      "Extra-virgin olive oil",
      "2 teaspoons ground cumin",
      "Red pepper flakes",
      "2 tablespoons dried mint",
      "1 (15.5-ounce) can chickpeas, undrained",
      "5 tablespoons all-purpose flour, plus more as needed",
      "2 tablespoons mayonnaise",
      "4 brioche buns"
    ],
    method: `Do some prep: Bring a medium pot of water to a boil over high heat. Salt generously and add 1/2 cup brown lentils. Cook until tender but not falling apart, 8 to 10 minutes. Drain and transfer to a large bowl. Finely chop 1 large onion. Smash and peel 3 garlic cloves. Crush 1 tablespoon coriander seeds. Using a peeler, peel strips of zest from 1 lemon. Thinly slice the strips lengthwise, then slice the strips crosswise to finely mince them.

Make the patties: In a medium skillet, heat a couple glugs of olive oil over medium-high heat. Add the onions, season with salt and freshly ground black pepper, and cook, stirring occasionally, until softened and just beginning to turn golden, 8 to 10 minutes. Finely grate the 3 garlic cloves into the skillet. Continue to cook, stirring, until the garlic is softened and fragrant but not browned, 1 minute. Add the crushed coriander seeds, 2 teaspoons ground cumin, and a couple pinches of red pepper flakes. Add about 1 tablespoon dried mint, crumbling it finely with your fingers as you go. Saute for 1 minute. Transfer the onion mixture to the bowl with the lentils.

Open 1 can chickpeas and pour 1/4 cup of the liquid into the lentils. Drain the rest of the liquid and measure out 1/2 cup of the chickpeas. Add the chickpeas to the bowl with the lentils. Stir in 1 tablespoon olive oil and about half of the minced lemon zest. Mash the mixture with a potato masher until the lentils and chickpeas are lightly smashed. Season to taste with salt and pepper. Add 5 tablespoons flour and stir to incorporate. Squeeze a small handful of the mixture in your hands; it should hold together in a smooshed mass. If it crumbles, add another tablespoon of flour. Crumble 4 ounces feta into the bowl and fold to combine. Form the mixture into four patties. Chill on a small baking sheet for at least 10 minutes, or until ready to cook.

Make the very special sauce: In a medium bowl, combine 1/2 cup yogurt, 2 tablespoons mayonnaise, and the remaining chopped lemon zest. With your fingers, finely crumble in the remaining 1 tablespoon dried mint. Season with salt and pepper to taste.

Prep the burger accompaniments: Split 4 brioche buns in half. Heat a large cast-iron skillet over medium heat. Add a small glug of olive oil and swirl to coat the pan. Toast the buns in the pan until golden and crisp, 1 to 2 minutes. Thinly slice 2 Persian cucumbers lengthwise into planks.

Cook the burgers and build 'em: Raise the heat to medium-high. Add 1 tablespoon olive oil and swirl to coat. Add the burgers and cook, undisturbed, until golden and crisp on the outside, 3 to 4 minutes per side. Repeat with any remaining burgers, adding more oil between batches. Build your burgers on the buns, each with some of the very special sauce, some sliced cucumbers, and a pile of arugula. Squeeze some lemon juice over the arugula. Top and serve.`
  },
  {
    id: 138,
    title: "Curried Lentil & Sweet Potato Potpie",
    author: "Molly Baz",
    book: "Cook This Book",
    category: "Vegetarian",
    serves: "6 to 8",
    time: "",
    ingredients: [
      "2 medium white or yellow onions",
      "1 (5-inch) piece fresh ginger",
      "6 garlic cloves",
      "2 medium sweet potatoes (1 1/2 pounds)",
      "Melted butter, for brushing (optional)",
      "1 large egg",
      "1 (15.5-ounce) can lentils",
      "1/4 cup extra-virgin olive oil",
      "Kosher salt and freshly ground black pepper",
      "1 tablespoon plus 1 teaspoon curry powder",
      "1 1/2 teaspoons ground turmeric",
      "1 teaspoon ground cinnamon",
      "1/4 teaspoon red pepper flakes, plus more to taste",
      "2 (13.5-ounce) cans full-fat coconut milk",
      "All-purpose flour, for dusting",
      "Flaky sea salt",
      "2 (10-ounce) packages frozen chopped spinach, thawed",
      "1 (14- to 17-ounce) package puff pastry, thawed overnight in the refrigerator"
    ],
    method: `Do some prep: Preheat the oven to 400F. Chop 2 medium onions. Finely chop enough fresh ginger to measure 1/4 cup. Finely chop 6 garlic cloves. Peel 2 medium sweet potatoes and cut them into 1/2-inch cubes. Drain and rinse 1 can lentils.

Start the aromatics: Heat a large Dutch oven over medium-high heat. Add several generous glugs of olive oil and the chopped onions and ginger and season generously with kosher salt and freshly ground black pepper. Saute, stirring occasionally, until softened and lightly golden, 8 to 10 minutes. Add the garlic. Stir until fragrant and softened but not browned, about 1 minute.

Toast the spices and build the filling: Push the aromatics to one side and add another glug of olive oil to the empty spot. To the oil, add 1 tablespoon plus 1 teaspoon curry powder, 1 1/2 teaspoons ground turmeric, 1 teaspoon ground cinnamon, and 1/4 teaspoon red pepper flakes. Cook in the oil until fragrant, 1 minute. Stir the spices into the aromatics and continue cooking for another minute. Stir in 2/3 cup cold water. Add the lentils, sweet potatoes, and 2 cans full-fat coconut milk. Bring to a boil, then reduce the heat as needed to maintain a brisk simmer. Cook, stirring occasionally to prevent scorching, until the sweet potatoes are just barely tender, 7 to 9 minutes.

Place 2 packages thawed chopped spinach in a kitchen towel and squeeze firmly to expel as much water as possible. Add the spinach and stir to distribute and warm through. Adjust the seasoning with kosher salt, black pepper, and red pepper flakes. This will need a lot of salt. Transfer the filling to a 9 x 13-inch baking dish.

Top with puff and bake: If your puff pastry comes in 2 sheets, on a lightly floured surface, unfurl one sheet, brush it lightly with melted butter, and place the second right on top, stacking them. Roll the sheets to about 10 x 14 inches, or slightly larger than the size of your baking dish. Lay the puff pastry on top of the filling. The pastry should come just over the sides of the baking dish. Press down on the pastry to allow it to slump into the dish and adhere to the inside edges, then gently fold the corners to crease and make a seal. If using one sheet, simply roll the puff pastry to a 10 x 14-inch rectangle and proceed as stated above. In a small dish, beat 1 egg. Using a pastry brush, lightly coat the top of the pastry with the egg wash. Sprinkle with flaky sea salt and black pepper. With a knife, cut a series of vent slits in the top of the pastry, about 2 inches in length and 2 inches apart. Bake for 15 minutes, then reduce the oven temperature to 350F and continue baking until the pastry is puffed and deeply golden brown, 25 to 30 minutes more. Let rest for 15 minutes before serving.`
  },
  {
    id: 139,
    title: "Spicy Green Fregola with Salty Yog",
    author: "Molly Baz",
    book: "Cook This Book",
    category: "Salads",
    serves: "4 to 6",
    time: "",
    ingredients: [
      "1 large bunch dill",
      "2 serrano chiles, or 1 jalapeno",
      "5 ounces baby spinach",
      "1 garlic clove",
      "1 lemon",
      "2/3 cup plain whole-milk yogurt (not Greek)",
      "Kosher salt and freshly ground black pepper",
      "2 1/2 cups fregola or pearl couscous",
      "2/3 cup extra-virgin olive oil",
      "Sesame seeds, for sprinkling"
    ],
    method: `Cook the fregola: Bring a large pot of salted water to a boil. Stir in 2 1/2 cups fregola and cook until al dente according to the package directions, tasting as you go. Drain in a fine-mesh strainer and rinse under cold water until cool. Transfer to a large bowl.

Make the spicy green sauce: Coarsely chop 1 large bunch of dill and 2 serrano chiles. To a blender or food processor add the dill, chiles, 5 ounces baby spinach, 1 garlic clove, and a big pinch of salt. Pour in 2/3 cup olive oil, then blend on high until smooth, 1 minute. Taste and add more salt if it needs it.

Make the salty yog and assemble: In a small bowl, season 2/3 cup plain whole-milk yogurt with salt and stir to combine. It should taste salted, but not overly salty. Pour the spicy green sauce over the fregola. Add the juice of 1 lemon and stir well to coat. Taste and adjust the seasoning with more salt or lemon if needed. Make a well in the center of the fregola and spoon the salty yog into the well. Sprinkle the whole platter with sesame seeds and a crack or two of black pepper and serve.`
  },
  {
    id: 140,
    title: "Red Curry Hot Wings Rolled in Peanuts",
    author: "Molly Baz",
    book: "Cook This Book",
    category: "Poultry",
    serves: "4 to 6",
    time: "",
    ingredients: [
      "1 1/2 cups packed cilantro leaves and tender stems",
      "2 limes",
      "3 pounds chicken wings, drumettes and flats separated",
      "1 tablespoon kosher salt",
      "3 tablespoons vegetable oil",
      "1 (4-ounce) jar or can red curry paste",
      "1 (13.5-ounce) can full-fat coconut milk",
      "1 1/2 teaspoons honey or sugar",
      "Red pepper flakes (optional)",
      "1/2 cup roasted, salted peanuts"
    ],
    method: `Season the wings: Line a rimmed baking sheet with parchment paper. Pat dry 3 pounds chicken wings with a paper towel. Toss the chicken wings with 1 tablespoon salt on the baking sheet until well coated. Leave at room temperature for at least 30 minutes and up to 1 1/2 hours.

Roast the wings: Preheat the oven to 300F. Drizzle the wings generously with vegetable oil and toss to evenly coat. Bake for 25 minutes. Raise the oven temperature to 450F and continue to cook the wings, flipping them with tongs halfway through, until the skin is very crisp and golden brown, 30 to 35 minutes.

While the wings cook, make the coconut glaze: In a medium saucepan with a lid, heat another glug of vegetable oil over medium heat. Add 1 jar red curry paste and immediately cover the pan. Cook, shaking the pan often, until you hear the violent sputtering die down, about 2 minutes, then remove the lid. Continue to cook until the paste is slightly darker and begins to stick to the pan, 2 minutes. Whisk in 1 can full-fat coconut milk and 1 1/2 teaspoons honey. Bring the mixture to a boil. Lower the heat as needed to maintain a simmer and cook, whisking often, until the liquid has reduced substantially and thickened, 10 to 12 minutes. If you like your wings hot, start stirring in red pepper flakes to taste. Cover the pot until the wings are ready.

Prep your garnishes: Finely chop 1/2 cup roasted, salted peanuts so all the pieces are around the size of a lentil. Coarsely chop 1 1/2 cups packed cilantro leaves and tender stems. Cut 2 limes in half.

Toss the wings: Transfer the cooked wings to a large bowl. Pour the hot coconut glaze over them and toss to coat. Add the peanuts and cilantro and toss again. Squeeze the juice of 1 lime over everything and toss once more. Transfer to a serving platter with the remaining lime halves and lots of napkins.`
  },
  {
    id: 141,
    title: "Chicken Piccata with Sweet Corn, Chiles & Buttermilk",
    author: "Molly Baz",
    book: "Cook This Book",
    category: "Poultry",
    serves: "4",
    time: "",
    ingredients: [
      "3 large shallots",
      "6 garlic cloves",
      "1 red Fresno chile, or 3/4 teaspoon red pepper flakes",
      "2 ears of corn",
      "1 small bunch of mint or basil",
      "2 lemons",
      "6 tablespoons unsalted butter",
      "1 1/2 cups buttermilk",
      "2 pounds boneless, skinless chicken thighs",
      "Kosher salt and freshly ground black pepper",
      "3/4 cup all-purpose flour",
      "Extra-virgin olive oil",
      "6 oil-packed anchovy fillets"
    ],
    method: `Do some prep: Thinly slice 3 large shallots, 6 garlic cloves, and 1 Fresno chile. Shuck and remove the kernels from 2 ears of corn.

Pound and dredge the chicken: Take 2 pounds boneless, skinless chicken thighs and, working with one at a time, place a thigh between 2 pieces of parchment paper. Use a rolling pin or heavy skillet to pound the chicken to a 1/2-inch thickness. Season the thighs with salt and freshly ground black pepper. In a shallow bowl, place 3/4 cup all-purpose flour. Thoroughly dredge each chicken thigh in the flour, shaking off any excess, and place on a large rimmed baking sheet.

Cook the thighs: Heat a large cast-iron skillet over high heat until hot. Add a few big glugs of olive oil and heat until you see wisps of smoke. Gently place 2 thighs in the skillet. Cook the chicken until deeply golden on the bottom, 4 to 5 minutes. Flip and cook for 2 minutes longer. Transfer to a plate, browned-side up, and repeat with the remaining thighs, adding more oil when needed.

Make the pan sauce: Reduce the heat to low and add 2 tablespoons unsalted butter, 6 oil-packed anchovy fillets, the shallots, garlic, chile, and 6 mint sprigs. Season with salt and pepper and saute, stirring, until the aromatics are softened, about 3 minutes. Add the corn and continue cooking for 2 minutes, until just softened. Add 1 1/2 cups buttermilk and adjust the heat as needed to maintain a brisk simmer. Cook, shaking the pan and stirring occasionally, until slightly reduced but still quite saucy, 3 to 4 minutes. The buttermilk will split, and you'll see small curds throughout the pan. Cube the remaining 4 tablespoons butter, add to the pan, and continue cooking, vigorously shaking the pan as you stir, until the butter is incorporated, about 2 minutes.

Cut 2 lemons in half. Divide the chicken among plates, top with the pan sauce, and serve with plenty of fresh mint and the lemon halves alongside for squeezing.`
  },
  {
    id: 142,
    title: "Stuffed Focaccia with Spicy Greens & Cheese",
    author: "Molly Baz",
    book: "Cook This Book",
    category: "Baking",
    serves: "6 to 8",
    time: "",
    ingredients: [
      "1 large white or yellow onion",
      "7 garlic cloves",
      "1 lemon",
      "1 1/2 ounces grated Parmigiano Reggiano",
      "8 ounces fresh whole-milk mozzarella cheese",
      "8 ounces fresh whole-milk ricotta cheese",
      "1 (16-ounce) package frozen chopped spinach or kale, thawed",
      "3 1/2 cups (420g) all-purpose flour",
      "3/4 teaspoon active dry yeast",
      "Kosher salt and freshly ground black pepper",
      "Extra-virgin olive oil",
      "4 large oil-packed anchovy fillets",
      "Red pepper flakes",
      "1/4 cup sesame seeds",
      "Flaky sea salt"
    ],
    method: `The day before you'd like to eat the focaccia, start the dough: In a large bowl, whisk together 3 1/2 cups all-purpose flour, 3/4 teaspoon active dry yeast, and 1 tablespoon plus 1 teaspoon kosher salt. Fill a measuring cup with 2 cups warm water and add 2 tablespoons olive oil. Gradually add the water mixture to the dry ingredients, stirring with a wooden spoon until a shaggy and very wet dough forms. Scrape down the sides of the bowl with a rubber spatula, cover with plastic wrap, and transfer to the refrigerator for at least 12 hours and up to overnight.

Proof the dough: The next day, about 5 hours before you want to eat, remove the dough from the fridge. Set the oven to 350F and let it heat up for 1 to 2 minutes, until just warm. Turn off the oven and place the dough in the bowl, still covered, inside to rise until puffy, bubbling, and doubled in size, about 3 hours.

As the dough rises, do some prep: Chop 1 large onion. Peel 7 garlic cloves. Thinly slice 5 of them and reserve the other 2 for grating later. Drain 1 package chopped spinach in a colander. Squeeze and squeeze with all your might to expel as much water as possible.

Make the filling: In a large skillet, heat 3 tablespoons olive oil over medium-high heat. Add the chopped onion and 4 large oil-packed anchovy fillets, season with kosher salt and freshly ground black pepper, and cook, stirring occasionally, until the onion is softened and just beginning to turn golden brown, about 8 minutes. Add the sliced garlic and a big pinch of red pepper flakes. Continue to cook, stirring, until the garlic is softened, about 2 minutes. Add the spinach and cook, stirring, to marry the flavors and cook off any remaining water, 2 to 3 minutes. Remove from the heat. Stir in 1 1/2 ounces grated Parm, then grate in the remaining 2 garlic cloves and the zest of 1 lemon. Mix to combine and taste and adjust the seasoning with kosher salt, black pepper, and red pepper flakes. Let cool.

Stuff the focaccia: When the dough has finished rising, lightly coat a 9 x 13-inch baking dish with olive oil. Line the baking dish generously with parchment paper and then generously oil the parchment with a few glugs of olive oil. Smear a large rubber spatula with olive oil and, in one confident movement, scrape around the bowl, tipping it over the baking dish to release the dough into the pan. Try not to disturb any bubbles that have formed in the dough. Dip your fingers in the oil that has accumulated in the baking dish and carefully dimple and stretch the dough to meet the outer edges. The dough will naturally relax and spread into the corners on its own, so don't worry if it doesn't reach the edges at this point. Using your fingers, gently pile and scatter the spinach filling over the dough, all the way to the edges. Slice 8 ounces mozzarella as thinly as possible. Distribute the mozzarella over the filling. With the oiled fingers of both hands, and working from the short end of the baking dish, confidently creep your fingers under one-half of the dough, taking hold of the underside. Lift the dough, folding it over into the center. Re-oil your fingers and repeat on the other short side, being sure to bring this second half to the middle of the dish to meet the other half of the dough, edge to edge. Pinch, seal, and poke any rogue filling back into the center or into the openings on the sides.

Cover the baking dish with plastic wrap and let rise on your countertop for 30 minutes, until the dough is a bit more puffed and the indentation from an oiled fingertip springs back ever so slightly. In the meantime, preheat the oven to 450F.

Top and bake: Drizzle the top of the dough generously with olive oil, sprinkle with 1/4 cup sesame seeds, dollop with 8 ounces ricotta cheese, and season with flaky sea salt. Transfer to the oven and bake, rotating it halfway through, until the focaccia is deeply golden on the top and bottom, 50 to 60 minutes. Let cool for 10 minutes. Run a metal spatula around the edges and under the focaccia to free it from the dish. Transfer to a wire rack, slide the parchment paper out from under it, and let the focaccia sit until just cool enough to handle. Slice into wedges, squares, or strips, and eat.`
  },
  {
    id: 143,
    title: "Malaysian Red-Sauce Chicken",
    author: "Adam Liaw",
    book: "Tonight's Dinner",
    category: "Poultry",
    serves: "6",
    time: "1 hr 20 mins plus marinating",
    ingredients: [
      "6 chicken marylands (leg quarters)",
      "2 teaspoons turmeric",
      "1 teaspoon salt, plus extra to season",
      "1/2 cup vegetable oil",
      "1 piece cassia or cinnamon stick",
      "2 star anise",
      "2 lemongrass stems, bruised",
      "700 ml tomato passata",
      "1/4 cup tomato sauce (ketchup)",
      "2 tomatoes, cut into wedges",
      "1 large brown onion, cut into 1 cm rings",
      "1 teaspoon sugar, or to taste",
      "1 tablespoon kecap manis",
      "Lime wedges, to serve",
      "10 dried chillies, soaked in hot water and drained",
      "1 brown onion, roughly chopped",
      "8 garlic cloves, peeled",
      "4 cm piece fresh ginger, peeled and roughly chopped"
    ],
    method: `Cut the chicken through the joints to separate the thighs and drumsticks. In a large bowl, sprinkle the chicken with the turmeric and salt and rub all over to coat. Refrigerate for 30 minutes, or up to a few hours if you can.

Heat a large flameproof casserole dish over a medium heat and add the oil. Fry the chicken, a few pieces at a time, until browned but not yet cooked through. Remove all the chicken from the pot and set aside.

To make the rempah, combine the soaked dried chillies, chopped onion, garlic and ginger in a blender or food processor and blend to a smooth paste. Put the same casserole dish that you used to cook the chicken over a medium-low heat and fry the paste for about 10 minutes until fragrant and the oil starts to separate.

Add the cassia or cinnamon, star anise and lemongrass and fry for 1-2 minutes, then add the passata and tomato sauce. Bring to a simmer and cook for 5 minutes, partially covered, then add the chicken pieces and keep simmering for a further 25 minutes, partially covered. Stir through the tomato, onion, sugar and kecap manis. Cook for a further 10-15 minutes until the tomato and onions have softened. Taste and adjust the seasoning. Serve with lime wedges.`
  },
  {
    id: 144,
    title: "Tomato and Barramundi Noodles",
    author: "Adam Liaw",
    book: "Tonight's Dinner",
    category: "Soup & Noodles",
    serves: "4",
    time: "25 mins",
    ingredients: [
      "250 g dried rice vermicelli",
      "300 g skinless barramundi fillets",
      "1 large red chilli, seeded and roughly chopped",
      "3 coriander plants, stalks and stems finely chopped, leaves reserved",
      "2 lemongrass stems, finely sliced",
      "3 garlic cloves",
      "1 tablespoon shrimp paste or 2-3 tablespoons fish sauce",
      "2 tablespoons vegetable oil",
      "1 teaspoon ground turmeric",
      "400 ml coconut cream",
      "1 tablespoon white sugar",
      "3 tablespoons fish sauce",
      "3 ripe tomatoes, cut into wedges",
      "Salt and black pepper, to season",
      "Lime wedges, to serve",
      "2 small bird's eye chillies, sliced, to serve (optional)"
    ],
    method: `Pour boiling water over the rice vermicelli, allow to stand for 1 minute then drain.

Bring 6 cups water to a simmer in a deep pan and add the barramundi. Poach for 6-8 minutes until completely cooked through, then remove the fish and flake with a fork, reserving the poaching water.

Pound the chilli, coriander stalk and stem, lemongrass, garlic and shrimp paste to a coarse paste, or blend with a small food processor. Heat a large saucepan over a medium heat, then add the oil and fry the paste for about 2 minutes until very fragrant. Stir in the turmeric to combine. Pour in the poaching water and bring to a simmer. Add the coconut cream, sugar, fish sauce and tomato and simmer for 5 minutes until the tomato is softened. Add the flaked fish to the liquid and stir through. Taste and adjust the seasoning as needed.

Place the noodles in a serving bowl and ladle over the soup. Serve with the coriander leaves, lime wedges and a little chilli if you like.`
  },
  {
    id: 145,
    title: "Lamb Rendang",
    author: "Adam Liaw",
    book: "Tonight's Dinner",
    category: "Curries",
    serves: "10",
    time: "4 hrs 30 mins",
    ingredients: [
      "1/4 cup vegetable oil",
      "1 cinnamon stick",
      "2 star anise",
      "3 lemongrass stems, trimmed to around 12 cm in length and bruised",
      "5 makrut lime leaves",
      "2 kg boneless lamb leg or shoulder, cut into 5 cm pieces with a bit of fat on it",
      "1 teaspoon salt",
      "2 tablespoons sugar",
      "400 ml coconut cream",
      "1/2 cup desiccated coconut",
      "Cooked rice, to serve",
      "2 large brown onions, roughly chopped",
      "2 large red chillies, seeds removed (optional)",
      "5 cm piece fresh galangal, peeled",
      "5 cm piece fresh ginger, peeled",
      "4 cm piece fresh turmeric, peeled",
      "8 garlic cloves",
      "1 teaspoon belacan (shrimp paste) or 2 tablespoons fish sauce"
    ],
    method: `To make the fragrant rempah, combine the onion, chilli, galangal, ginger, turmeric, garlic and belacan in a blender and process into a smooth paste. You can add a bit of water to the blender if you need to help the blades catch.

Heat a flameproof casserole dish over a medium heat and add the oil and rempah. Cover the pot to stop it spitting but leave it open a crack to allow steam to escape. Fry the spice paste for about 10-15 minutes, stirring frequently, until the paste is dry and starting to brown.

Add the cinnamon, star anise, lemongrass and 3 of the lime leaves and mix well. Add the lamb and mix well. Add the salt, sugar and coconut cream and about 1 cup water to cover the lamb by about three-quarters and bring to a simmer. Cook, partially covered, for 2 1/2 hours, stirring occasionally.

While the rendang is cooking, toast the coconut in a small dry saucepan over a medium heat, stirring constantly, until it is hazelnut brown. Watch it carefully as it can burn easily. Set aside until ready to use.

After the rendang has cooked for 2 1/2 hours, remove the lid and stir through the caramelised coconut, then return to a simmer and cook for a further 45 minutes until the mixture is oily and a little dry and the lamb is very tender. Taste and adjust the seasoning as required. Finely shred the remaining lime leaves and scatter them over the rendang. Serve with cooked rice.`
  },
  {
    id: 146,
    title: "Quick Barramundi Curry with Pol Sambol",
    author: "Adam Liaw",
    book: "Tonight's Dinner",
    category: "Curries",
    serves: "4",
    time: "40 mins",
    ingredients: [
      "1/4 cup vegetable oil",
      "1 tablespoon yellow mustard seeds",
      "1 teaspoon fennel seeds",
      "1 star anise",
      "6 cardamom pods",
      "1 cinnamon stick",
      "15-20 fresh curry leaves",
      "2 large green chillies, thickly sliced",
      "4 garlic cloves, roughly chopped",
      "2 cm ginger, finely chopped",
      "1 brown onion, thinly sliced",
      "2 teaspoons each ground turmeric and ground coriander",
      "1 teaspoon each ground cumin, ground black pepper and chilli powder",
      "150 ml coconut cream",
      "600 g barramundi fillets or any firm white-fleshed fish, cut into 5 cm thick pieces",
      "1 teaspoon salt",
      "2 tomatoes, diced",
      "Juice of 2 limes, plus lime to serve",
      "Steamed rice, to serve",
      "1 French shallot or 1/2 brown onion, finely minced",
      "1 teaspoon sugar",
      "1 tablespoon coconut cream",
      "1 cup fine desiccated coconut",
      "2 teaspoons chilli powder",
      "Juice of 1 lime",
      "Salt, to season"
    ],
    method: `To make the pol sambol, put the minced shallot or onion, sugar, 1 tablespoon coconut cream, desiccated coconut, 2 teaspoons chilli powder, juice of 1 lime and salt in a mortar and use a pestle to grind to a coarse but moist mixture.

Heat a large saucepan over a medium heat and add the vegetable oil, mustard seeds, fennel seeds, star anise, cardamom pods and cinnamon. Fry for about 1 minute until the seeds start to pop, then add the curry leaves and allow them to crackle. Add the chilli, garlic, ginger and onion and fry for about 4 minutes until fragrant and the onion just starts to brown.

Add the turmeric, coriander, cumin, pepper and chilli powder and stir well. Next, pour in the coconut cream and about 2 cups water. Bring to a simmer and continue to cook for about 5 minutes. Add the barramundi, salt and tomato and simmer for a further 5 minutes until the barramundi is cooked through. Stir through the juice of 2 limes.

Serve with rice, the pol sambol and extra lime.`
  },
  {
    id: 147,
    title: "Cyprian Slow-Cooked Calamari Stifado",
    author: "Nino Zoccali",
    book: "Venetian Republic",
    category: "Seafood",
    serves: "4",
    time: "1 hr 20 mins",
    ingredients: [
      "250 ml extra virgin olive oil, plus extra for drizzling",
      "1 onion, finely diced",
      "4 garlic cloves, crushed",
      "250 ml Xynisteri white wine (or any quality dry white wine)",
      "1.6 kg chopped tomatoes",
      "2 tablespoons tomato paste",
      "2 bay leaves",
      "1/2 tablespoon Greek oregano",
      "1 kg small whole calamari, cleaned",
      "8 baby potatoes, cut in half",
      "2 tablespoons chopped parsley (optional)",
      "Sea salt and freshly ground black pepper"
    ],
    method: `Place the olive oil and onion in a large saucepan over low heat and cook until the onion is translucent.

Add the garlic and cook for 1 minute. Add the white wine and cook for 2 minutes. Add the tomatoes, tomato paste, bay leaves, oregano and 500 ml water and bring to a simmer.

Add the calamari and potatoes and cook over low heat for 30-60 minutes, or until tender. Season with salt and pepper and, if you like, garnish with chopped parsley. Finish with a drizzle of extra virgin olive oil.`
  },
  {
    id: 148,
    title: "Croatian Blackberry Crumble",
    author: "Nino Zoccali",
    book: "Venetian Republic",
    category: "Dessert",
    serves: "8",
    time: "1 hr 5 mins",
    ingredients: [
      "150 g plain flour",
      "1/3 teaspoon baking powder",
      "170 g cold butter, diced",
      "110 g caster sugar",
      "2 egg yolks",
      "2 egg whites",
      "110 g caster sugar",
      "500 g blackberries",
      "Seeds from 1/2 vanilla pod",
      "1 teaspoon lemon zest",
      "1 tablespoon icing sugar"
    ],
    method: `Preheat the oven to 180C (350F).

To make the pastry, mix the flour, baking powder, butter, sugar and egg yolks in a food processor until a dough ball forms. Turn out of the processor and set aside one-third of the dough to make the topping.

Grease a 20 cm pie dish and firmly press the dough into the base and side of the dish to form a crust.

For the blackberry filling, whisk the egg whites and sugar into soft peaks. Fold in the berries, vanilla seeds and lemon zest and pour into the pie dish.

Crumble the reserved pastry dough over the top of the blackberry filling.

Bake the crumble in the oven for about 50 minutes, or until golden.

Allow to cool a little, then dust with icing sugar. This is beautiful with vanilla bean gelato or cream.`
  },
  {
    id: 149,
    title: "Braised Pag Lamb Shoulder with Olive Oil Mashed Potatoes and Grilled Baby Leeks",
    author: "Nino Zoccali",
    book: "Venetian Republic",
    category: "Lamb",
    serves: "4",
    time: "4 hrs 25 mins",
    ingredients: [
      "1.2 kg whole shankless lamb shoulder",
      "2 tablespoons olive oil",
      "120 g whole French shallots",
      "5 garlic cloves, crushed",
      "1 bottle Plavac Mali red wine (or Zinfandel, Primitivo or any medium/full-bodied red wine)",
      "125 ml red wine vinegar",
      "1 sprig thyme",
      "1 sprig rosemary",
      "2 bay leaves",
      "Sea salt and freshly ground black pepper",
      "800 g potatoes, whole and unpeeled",
      "200 ml olive oil",
      "20 baby leeks",
      "3 tablespoons extra virgin olive oil"
    ],
    method: `Preheat the oven to 160C (315F).

Season the lamb shoulder well with salt and pepper.

Heat the olive oil in a large, deep flameproof casserole dish over high heat for 2 minutes. Carefully add the lamb shoulder and brown all over. Remove the lamb and set aside.

Turn the heat to low, add the shallots and garlic and cook until softened.

Return the lamb to the dish and cover with the red wine and vinegar. Add the thyme, rosemary and bay leaves. Cover the casserole and cook in the oven for 3 1/2 hours or until the lamb is very tender.

Remove the lamb and cover with foil in a warm place. Strain the liquid through a sieve and return the cooking juices to a saucepan over low heat. Simmer the liquid until it reduces to a sauce consistency, then keep warm.

Meanwhile, to make the olive oil mashed potatoes, place the potatoes in a large deep pan of cold water and boil until cooked through. While still hot, peel the potatoes and puree in a food mill or mouli. Beat in the oil and season with salt.

To make the grilled baby leeks, trim the roots of the leeks, brush with olive oil and season with salt. Place on a hot grill and cook for 1 minute on each side.

Serve the lamb on a platter with the sauce, olive oil potato mash and baby leeks.`
  },
  {
    id: 150,
    title: "Rab Island Almond and Maraschino Liqueur Cake",
    author: "Nino Zoccali",
    book: "Venetian Republic",
    category: "Cakes",
    serves: "8",
    time: "1 hr 20 mins plus resting",
    ingredients: [
      "130 g 00 flour",
      "1 egg, beaten",
      "20 g unsalted butter, softened",
      "1 tablespoon caster sugar",
      "1 pinch sea salt",
      "200 g ground almonds",
      "200 g icing sugar, plus extra for dusting",
      "1 egg",
      "1 tablespoon maraschino cherry liqueur",
      "Zest of 1 orange",
      "Zest of 1 lemon",
      "6 almonds"
    ],
    method: `To make the dough, mix together the flour, egg and butter in a large bowl. Add 2 1/2 tablespoons water, the sugar and salt and knead for 12 minutes to form a smooth, silky dough.

Divide the dough in half, cover with plastic wrap and leave to rest for 1 hour.

Preheat the oven to 120C (235F).

To make the filling, beat together the ground almonds, icing sugar, egg, liqueur, orange zest and lemon zest in a large bowl with a spatula.

Place half the dough on a floured work surface and, using a rolling pin, roll out to a 25 x 30 cm rectangle. Place on a tray lined with baking paper.

Using a pastry wheel, cut the dough into a tight spiral snake, 5 cm wide, then top the pastry spiral with the filling to cover all the pastry.

Roll out the other half of the pastry dough to the same thickness as the base, and cut into 2 cm wide ribbons. Attach the ribbons of dough all the way around the edges of the spiral, pinching the dough together to seal.

Score the top of the cake filling with a fork to decorate, then press whole almonds into the top.

Bake for 50 minutes, or until the outside crust is firm. Just before serving, dust with icing sugar.`
  },
  {
    id: 151,
    title: "Osteria Alle Testiere Pistachio Cake with Pistachio Gelato",
    author: "Nino Zoccali",
    book: "Venetian Republic",
    category: "Cakes",
    serves: "8",
    time: "1 hr 45 mins plus overnight freezing",
    ingredients: [
      "300 g pistachio nuts, skin on",
      "6 eggs",
      "250 g caster sugar",
      "150 g butter, softened",
      "100 g potato flour starch",
      "1 teaspoon baking powder",
      "Icing sugar, for dusting",
      "500 ml milk",
      "5 egg yolks",
      "50 g honey",
      "150 g caster sugar",
      "100 g pistachio nuts, peeled",
      "150 ml single cream",
      "2 tablespoons pure pistachio paste"
    ],
    method: `To make the pistachio gelato, bring the milk to a simmer in a pan over low heat. Whisk the egg yolks, honey and sugar until thick and creamy in a heatproof bowl. Pour the milk over the egg mixture and stir until combined.

Place the heatproof bowl over a pan of simmering water and, stirring regularly, bring to 85C on a pastry thermometer. This should take 15-20 minutes. The mixture should coat the back of a spoon. Strain the mixture through a fine sieve into a clean container and chill overnight in the fridge.

Process the pistachios in a food processor to make a fine meal. Lightly whip the cream and fold in the pistachios and pistachio paste.

Place the chilled mixture in a gelato machine and churn until just set, then add the cream and pistachio mix and churn again for 2 minutes. Transfer the gelato into a plastic or metal container and store in the freezer until ready to use.

Preheat the oven to 160C (315F).

To make the pistachio cake, grind the pistachios in a food processor to make a fine meal.

Beat the eggs with the sugar. Beat in the butter. Sift the potato flour starch with the baking powder and add to the mixture gently. Finally, stir in the pistachio meal a little at a time.

Pour the mixture into a greased and lined 26 cm round cake tin and bake for 55-60 minutes, or until fully cooked. Test by inserting a skewer into the centre of the cake: if it comes out clean, the cake is cooked. Allow the cake to cool, then remove from the tin.

Once completely cool, dust the cake with icing sugar, slice and serve with a scoop of the gelato.`
  },
  {
    id: 152,
    title: "Carrot, Hazelnut and Spelt Cake with Hazelnut Gelato",
    author: "Nino Zoccali",
    book: "Venetian Republic",
    category: "Cakes",
    serves: "8",
    time: "1 hr 5 mins plus freezing",
    ingredients: [
      "670 ml milk",
      "145 g caster sugar",
      "30 g skim milk powder",
      "50 g dextrose",
      "100 g hazelnut paste",
      "200 g 70% dark chocolate",
      "200 ml thick cream",
      "5 eggs, separated",
      "1 pinch salt",
      "220 g caster sugar",
      "3 tablespoons hot water",
      "410 g grated carrot",
      "295 g ground hazelnuts",
      "60 g spelt flour",
      "1/2 teaspoon baking powder",
      "1/2 teaspoon ground cinnamon",
      "1 tablespoon rum",
      "1 teaspoon vanilla bean paste"
    ],
    method: `To make the hazelnut gelato, half fill the base pan of a double boiler with water and bring to a simmer. Place the milk in the double boiler over medium heat.

Measuring with a pastry thermometer, when the milk reaches 40C, add the combined dry ingredients to the milk and raise the heat to 65C. Continue cooking for 30 minutes at 65C, stirring regularly. Blend the mixture with a stick blender, then churn in an ice cream machine.

Meanwhile, make the chocolate icing. Place the chocolate in a heatproof bowl. Bring the cream to a simmer in a pan over low heat. Pour the cream over the chocolate and leave to stand for 30 seconds, then stir through. Cover with plastic wrap and leave at room temperature for 2 hours.

Preheat the oven to 160C (315F).

Whisk the egg whites and salt in a stainless steel bowl until light and fluffy soft peaks form. Slowly add 75 g of the sugar, increasing the speed to high until stiff peaks form.

In another bowl, with an electric mixer, beat the egg yolks and hot water on medium speed until light and foamy. Slowly add the remaining sugar and then beat on high speed for 3 minutes until pale and thick.

In another bowl, combine the carrot, ground hazelnuts, spelt flour, baking powder, ground cinnamon, rum and vanilla bean paste.

Fold the egg whites into the whipped egg yolks until combined, then fold into the carrot mixture in two batches.

Grease a 25 cm springform cake tin and pour in the batter. Bake for 50 minutes.

Remove from the cake tin and cool on a cake rack. Using a spatula, spread the chocolate icing evenly over the cake. Serve with the hazelnut gelato.`
  },
  {
    id: 153,
    title: "Venetian Carnival Fritters",
    author: "Nino Zoccali",
    book: "Venetian Republic",
    category: "Dessert",
    serves: "8",
    time: "20 mins plus soaking",
    ingredients: [
      "250 g sultanas",
      "4 egg yolks",
      "500 g 00 flour, plus extra for dusting",
      "2 teaspoons baking powder",
      "400 g caster sugar",
      "100 ml rum",
      "Juice and zest of 1 orange",
      "Zest of 1 lemon",
      "175 ml vegetable oil",
      "175 ml milk",
      "4 tablespoons egg whites",
      "2 litres grapeseed oil, for frying"
    ],
    method: `Soak the sultanas in warm water for 1 hour, drain and dry on paper towels, then dust with a little flour to absorb any excess moisture.

In a large mixing bowl, mix together the egg yolks, flour, baking powder and half the caster sugar. Add the rum, orange juice and zest, lemon zest, vegetable oil, milk and sultanas and beat until smooth.

Whisk the egg whites until stiff, then fold through the batter.

Heat the grapeseed oil in a deep pan or deep fryer to 180C (350F).

Using a tablespoon, spoon the batter into the hot oil and cook for 2-3 minutes until brown. Turn and cook for 2-3 minutes on the other side.

Remove the fritters from the oil and roll in the remaining caster sugar to serve.`
  },
  {
    id: 154,
    title: "Roasted Venetian Duck and Prunes with Potato and Zucchini Torta",
    author: "Nino Zoccali",
    book: "Venetian Republic",
    category: "Poultry",
    serves: "6",
    time: "1 hr 55 mins plus steeping",
    ingredients: [
      "100 g pistachio nuts",
      "1 deboned whole duck, skin on but excess fat removed",
      "180 ml red wine",
      "3 tablespoons orange juice",
      "4 tablespoons caster sugar",
      "2 cloves",
      "4 black peppercorns",
      "1 cinnamon quill",
      "300 g pitted prunes",
      "500 g pork mince (30% fat)",
      "3 garlic cloves, chopped",
      "30 g chopped parsley",
      "2 tablespoons olive oil",
      "Sea salt and freshly ground black pepper",
      "600 g potatoes",
      "300 g zucchini (courgettes)",
      "5 tablespoons butter, melted",
      "200 g grated Parmigiano Reggiano"
    ],
    method: `Preheat the oven to 170C (325F). Arrange the pistachio nuts evenly on a baking tray and cook for 6-8 minutes, or until lightly browned. Take the tray out of the oven and remove the nuts from the tray to prevent them from over-colouring. Allow to cool completely.

Place the deboned duck on a baking tray, season both sides and refrigerate.

In a medium-sized saucepan, bring the red wine, orange juice, sugar, cloves, peppercorns and cinnamon to the boil. Turn down the heat and simmer for 15 minutes.

Cut the prunes into quarters and place in a heatproof bowl. Pour the red wine mix over the top and let it steep for at least 2 hours.

Preheat the oven to 180C (350F).

Remove half the prunes from the marinade and combine with the pork mince, pistachio nuts, garlic and parsley. Season with salt and pepper. Roll the stuffing into a thick log, approximately the same length as the duck.

Remove the deboned duck from the refrigerator and place skin-side-down on a work surface, then spread open. Place the stuffing lengthways through the middle of the duck. Fold the sides over to form a cylindrical shape, tuck the ends under and, using butcher's twine, tie at even intervals along the duck.

Brush the duck with olive oil and place on a rack in a roasting tray. Roast for about 1 hour or until golden and crisp, basting every 15 minutes with its own fat.

Meanwhile, to make the potato and zucchini torta, slice the potatoes and zucchini as thinly as possible, then toss with the butter and season. In a medium-sized baking dish, layer the potato and zucchini alternately, sprinkling a little cheese between each layer. Finish with a layer of Parmigiano.

When the duck has been in the oven for 30 minutes, add the torta and bake for 40 minutes or until golden in colour.

Meanwhile, heat the remaining prunes and red wine marinade in a saucepan over low heat.

When cooked, remove the duck from the oven and cover with foil. Rest for about 10 minutes while the torta finishes cooking.

Remove the string from the duck and slice into portions. Serve with the potato and zucchini torta, the remaining prunes and the warm marinade as a sauce.`
  },
  {
    id: 155,
    title: "Mom's Flan with Poached Cherries",
    author: "Danielle Alvarez",
    book: "Always Add Lemon",
    serves: "8-10",
    time: "1 hr 20 mins + overnight",
    category: "Dessert",
    ingredients: [
      "150 g (5½ oz) caster (superfine) sugar",
      "1×375 ml (12½ fl oz/1½ cups) tin evaporated milk",
      "1×355 ml (12 fl oz) tin sweetened condensed milk",
      "120 ml (4 fl oz) full-cream (whole) milk",
      "2 eggs, plus 5 egg yolks",
      "2 teaspoons vanilla extract",
      "Poached cherries:",
      "100 g (3½ oz) caster (superfine) sugar",
      "2 strips lemon peel",
      "1 vanilla bean, split",
      "400 g (14 oz) sour or sweet fresh cherries (if using sweet cherries, add the juice of 1 lemon to the poaching liquid)"
    ],
    method: `Preheat the oven to 150°C (300°F) and boil a full kettle of water.

Melt the sugar in a non-stick frying pan over a medium heat until it turns a dark amber colour. Use a wooden spoon to mix it once it starts caramelising to ensure that it all melts evenly. Immediately pour the caramel into the base of a non-stick loaf (bar) tin. Whisk together the remaining ingredients and a pinch of salt in a bowl, then pour the custard through a fine-mesh sieve directly onto the caramel. Cover the tin with aluminium foil and place it inside a larger baking dish. Place the dish in the oven, then pour in enough boiling water to come halfway up the side of the loaf tin. Bake for 1 hour and 20 minutes. At this point, check the texture: it should still be quite wobbly, but not liquid. If it is still liquid in the centre, continue cooking for another 15–20 minutes. Remove from the oven and allow to cool in the water bath. Once cooled, refrigerate, still covered, overnight.

To make the poached cherries, combine the sugar, lemon peel, vanilla bean, 200 ml (7 fl oz) water and a pinch of salt in a saucepan and bring to a simmer on the stove. Pit your cherries using a cherry pitter, or push them out using a metal straw. Add the cherries to the pot and simmer until they are soft but not bursting, about 5 minutes. Set aside until ready to serve.

To unmould, cut around the sides of the custard and invert onto a flat plate. Cut slices and serve with or without the poached cherries.`
  },
  {
    id: 156,
    title: "Chocolate Torte with Baked Plums",
    author: "Danielle Alvarez",
    book: "Always Add Lemon",
    serves: "8-10",
    time: "1 hr",
    category: "Cakes",
    ingredients: [
      "225 g (8 oz) 70 per cent or higher dark chocolate",
      "220 g (8 oz) butter, plus extra for greasing",
      "1 teaspoon vanilla extract",
      "8 eggs, separated",
      "200 g (7 oz) caster (superfine) sugar",
      "300 ml (10 fl oz) cream, lightly whipped, to serve",
      "Plums:",
      "1 kg (2 lb 3 oz) juicy, ripe plums, halved and stones removed",
      "30 g (1 oz) butter, melted",
      "2 tablespoons caster (superfine) sugar"
    ],
    method: `Grease and line a 28 cm (11 in) round cake tin.

Combine the chocolate and butter in a heatproof bowl set over a saucepan of simmering water and melt, then set aside and allow to cool slightly. Once cooled, mix in the vanilla.

In a separate bowl, whisk the egg yolks and half the sugar until lightened and beginning to form ribbons.

In another bowl, whisk the egg whites with a pinch of salt until they become foamy, then gradually add the remaining sugar, little by little, while continuing to whisk. This is done easily in a freestanding electric mixer fitted with the whisk attachment.

Preheat the oven to 170°C (340°F).

Fold the whipped egg yolks into the melted chocolate, then fold in the whites in three stages. Stop folding when there are no more visible white streaks. Pour the mixture into your tin and bake for 40–50 minutes, or until the middle is no longer wobbly when tested with a skewer. Remove from the oven and allow to cool. Increase the oven temperature to 190°C (375°F).

To prepare the plums, place them in a baking dish lined with baking paper. Pour the melted butter over the top, then sprinkle with the sugar. Bake for 15–20 minutes, then remove from the oven and allow to cool slightly.

Serve slices of torte with a bit of lightly whipped cream and warm roasted plums.`
  },
  {
    id: 157,
    title: "Custard Apple and Kaffir Lime Ice Cream",
    author: "Danielle Alvarez",
    book: "Always Add Lemon",
    serves: "6-8",
    time: "30 mins + freezing",
    category: "Dessert",
    ingredients: [
      "4 ripe custard apples",
      "500 ml (17 fl oz/2 cups) cream",
      "150 g (5½ oz) caster (superfine) sugar",
      "4 kaffir lime leaves, crushed in a mortar and pestle"
    ],
    method: `Peel your custard apples using a small paring knife, then place the apple pulp, seeds and all, in a stainless-steel or other heatproof bowl and cover super tightly with plastic wrap. Make a rope of plastic wrap and tie it around the edge of the bowl to ensure no steam will escape.

Place the bowl over a saucepan of simmering water, like a bain-marie. Ensure the bowl fits snugly into the saucepan and doesn't overhang the sides of the pan too much. Steam for 20 minutes, then push the pulp through a fine-mesh sieve. Discard the remaining pulp and seeds. Mix in the cream, sugar and crushed kaffir leaves and whisk to dissolve the sugar. Add a few pinches of salt at this stage. Chill for several hours before straining once more through a fine-mesh sieve, then freeze according to your ice-cream maker's instructions.`
  },
  {
    id: 158,
    title: "Almond and Cherry Custard Ice Cream",
    author: "Danielle Alvarez",
    book: "Always Add Lemon",
    serves: "8",
    time: "30 mins + freezing",
    category: "Dessert",
    ingredients: [
      "420 ml (14 fl oz) full-cream (whole) milk",
      "500 ml (17 fl oz/2 cups) cream",
      "220 g (8 oz) caster (superfine) sugar",
      "4 large egg yolks",
      "1 teaspoon vanilla extract",
      "1 teaspoon almond extract",
      "2 tablespoons amaretto or kirsch",
      "65 g (2¼ oz) toasted slivered almonds",
      "400 g (14 oz) fresh pitted or frozen sour cherries"
    ],
    method: `Combine the milk, half the cream, the sugar and a pinch of salt in a saucepan over a medium–low heat. Warm until scalded and small bubbles appear on the edge of the pan.

To a bowl, add the remaining cream. Set a fine-mesh sieve on top of the bowl, then set aside.

Place the egg yolks in a mixing bowl and whisk until smooth. When your milk mixture has scalded, begin ladling it into the eggs while still hot, whisking with the opposite hand. Pour the whole mixture back into the pan and cook over a low heat, stirring continuously with a rubber spatula and making sure to scrape the bottom and side of the pan. When the mixture is visibly thickened and coats the back of a spoon (just before it begins to simmer and curdle the eggs), pour it through the sieve into the bowl with the cream to stop the cooking process. Mix to combine, then add the vanilla, almond extract and alcohol. Refrigerate until cold, then freeze according to your ice-cream maker's instructions. Add the nuts and cherries to the ice cream about 5 minutes before it has finished churning in the machine.`
  },
  {
    id: 159,
    title: "Bacon and Chicken Liver Parfait",
    author: "Danielle Alvarez",
    book: "Always Add Lemon",
    serves: "8-10",
    time: "Overnight + 2 hrs",
    category: "Pork",
    ingredients: [
      "Reduction:",
      "60 g (2 oz) shallot, peeled and sliced",
      "½ tablespoon olive oil",
      "1 bay leaf",
      "60 g (2 oz) dry-cured smoked bacon, diced",
      "150 ml (5 fl oz) Madeira",
      "pinch of ground allspice",
      "Parfait:",
      "500 g (1 lb 2 oz) chicken livers, at room temperature",
      "3 eggs, at room temperature",
      "7 g (¼ oz) nitrate salt for cooked goods",
      "3 g (⅛ oz) salt",
      "2 g (⅛ oz) caster (superfine) sugar",
      "pinch of freshly ground white pepper",
      "pinch of ground allspice",
      "360 g (12½ oz) clarified, warm unsalted butter or ghee",
      "To finish:",
      "50 ml (1¾ fl oz) clarified butter or ghee"
    ],
    method: `Make the reduction well before making the parfait so it has time to chill. Sweat the shallot over a low heat in the oil with the bay leaf to bring out all the sweetness. Cover with baking paper or a lid, slightly ajar, and allow to sweat gently until lightly brown in colour. Add the bacon and increase the heat to medium. Let everything become golden but not dark brown or burnt. You may need to add a splash of water to prevent it catching.

Add the Madeira and reduce by two-thirds. Season with a pinch of pepper, allspice and salt. Remove the bay leaf and discard, then blend the mixture to a paste in a high-speed blender.

Pass through a fine-mesh sieve by pressing on the paste with a ladle. You will end up with approximately 75–100 ml (2½–3½ fl oz) liquid. Allow to cool, then set aside. This can be made a day or two in advance and stored in the fridge.

Before making the parfait, make sure all your ingredients, including the reduction, are slightly warm or at room temperature. The idea is to keep everything at the same temperature when mixing so as not to break the emulsion of the butter, eggs and livers.

Clean the livers very well of any sinew and weigh them. You need to end up with 400 g (14 oz) once cleaned. Blend the livers with all the remaining ingredients except the butter until smooth, then slowly add the warm butter with the machine running on low speed. Finally, add the warmed reduction and blend. Pass through a fine-mesh sieve into a bowl. Pour this mixture into a 30×11 cm (12×4½ in) terrine mould and cover tightly with aluminium foil.

Preheat the oven to 150°C (300°F).

Place the terrine in a deep roasting tin and pour enough water into the roasting tin to come halfway up the side of the terrine. Bake until the internal temperature of the parfait reaches 58°C (136°F) on a cooking thermometer. Remove it from the oven and water bath and leave to cool completely, then refrigerate overnight.

The following day, remove the parfait from the refrigerator and use a spoon to scrape the grey top layer away. Try to smooth the top out as much as possible. Pour the clarified butter over the top to completely cover and seal it, then refrigerate again to firm up. To serve, scoop out spoonfuls and serve with a drizzle of aged balsamic vinegar and grilled sourdough or crostini, or a sharp and sweet fruit chutney.`
  },
  {
    id: 160,
    title: "Chicken al Mattone with White Bean Purée, Lemon, Brown Butter and Capers",
    author: "Danielle Alvarez",
    book: "Always Add Lemon",
    serves: "2",
    time: "30 mins",
    category: "Poultry",
    ingredients: [
      "2 boneless, skin-on chicken legs",
      "3 tablespoons clarified butter",
      "40 g (1½ oz) butter",
      "1½ tablespoons salt-packed capers, rinsed",
      "1 small lemon or ½ a large one, peeled, segmented and diced",
      "20 g (¾ oz) chopped flat-leaf (Italian) parsley",
      "White bean purée:",
      "1 garlic bulb",
      "2 tablespoons olive oil",
      "400 g (14 oz) freshly cooked cannellini or borlotti beans (cooking liquid reserved)"
    ],
    method: `To achieve crispy skin, you need to dry out the skin of the chicken. Refrigerate uncovered for one or two nights. If you don't have time for this, dry out the skin as best you can with paper towel. On the day you want to cook the chicken, remove it from the fridge, season with salt and leave it to come to room temperature.

Preheat the oven to 180°C (350°F).

To make the white bean purée, start by cutting the top quarter off the garlic bulb. Place it on a piece of aluminium foil and pour the oil on top with a pinch of salt. Wrap the garlic in the foil and bake for 30–40 minutes until it is soft and golden. Remove from the oven, unwrap and allow to cool, being careful to reserve all the oil it was cooked in. Put the beans in a blender and blitz to a purée with some of their cooking liquid. Squeeze the soft garlic out of its skin and into the blender, along with the reserved garlic oil. Blend until smooth, then check for seasoning. Add a bit more liquid or water as needed to achieve a smooth but not runny consistency. Scrape it into a small saucepan, ready to warm up before serving.

Heat a wide cast-iron pan over a high heat. When it is very hot, add the clarified butter and place one piece of chicken, skin side down, in the pan, then reduce the heat to medium. You will need to cook the chicken one piece at a time to ensure crispiness. Place a small piece of baking paper or aluminium foil on top of the chicken and use another heavy pan to weigh it down. It will take 6–8 minutes to brown the skin. Start checking it after 5 minutes. When brown and crispy, remove the chicken from the pan and repeat the process with the other piece. To finish cooking, place both pieces of chicken back in the pan, flesh side down, and cook for another 3–4 minutes until just cooked through. Remove the chicken from the pan and allow to rest. Discard the remaining oil, then add 30 ml (1 fl oz) water to the pan and deglaze, scraping all the bits from the bottom. Use this as a pan sauce. Set aside.

Clean the pan and set over a medium heat. Brown the butter until golden, fragrant and foamy. Immediately throw in the capers and sizzle in the butter. Add the lemon pieces and parsley.

To serve, place a bit of the warmed purée on the base of each plate and top with the chicken. Spoon some of the pan sauce on top and, finally, spoon over the butter caper sauce. Serve immediately.`
  },
  {
    id: 161,
    title: "Whole Roasted Pork Rack with Caramelised Apples and Mustard",
    author: "Danielle Alvarez",
    book: "Always Add Lemon",
    serves: "4-6",
    time: "1 hr + overnight",
    category: "Pork",
    ingredients: [
      "1.25 kg (2 lb 12 oz) pork rack, bone in, skin on",
      "8 g (¼ oz) sage leaves",
      "10 g (¼ oz) salt",
      "5–6 sweet apples, cored and quartered",
      "1 teaspoon dijon mustard",
      "1 teaspoon wholegrain mustard",
      "2 tablespoons crème fraîche"
    ],
    method: `To prepare the pork rack for roasting, score the skin in thin narrow lines from top to bottom. You want to cut through the fat, but not into the flesh. This will allow the fat to melt out and the skin to blister. If your kitchen knife isn't super sharp, a small serrated knife makes this job easy.

Next, make your sage salt by crushing the leaves and salt together in a mortar and pestle until you get something that is almost paste-like in consistency. Rub the sage salt around the flesh of the pork, but not the skin. Crack black pepper on the meat as well, then sprinkle plain sea salt on the skin and refrigerate, uncovered, overnight.

The next day, remove your pork from the fridge and allow it to come to room temperature.

Preheat the oven to 220°C (430°F).

Place the pork, skin side up, on a tray lined with baking paper. Roast for about 20 minutes, then add the apples to the tray and turn to coat them in a bit of the rendered pork fat. Roast for another 30 minutes, or until the internal temperature at the thickest part of the meat reads between 58–65°C (136–149°F). At this stage, place your roast under the grill (broiler) for a minute or two, but do not walk away from it. This last little blast of heat will make any last bit of skin blister and puff into crackling, but it can burn very easily. Remove it from the oven and place on a chopping board. Let it rest for at least 15 minutes while you finish the sauce.

Remove the apples from the roasting tray and pour off the juices and fat into a small saucepan. Set over a medium heat and add the mustards and crème fraîche. Bring to a simmer, then check for seasoning and set aside.

Cut the pork rack in between the bones into chops. Serve one warm chop per person with a few wedges of apple. Finally, spoon a generous tablespoon of warm sauce on top of each chop and serve straight away. A little sprinkle of salt on top of the sliced meat is also a good idea.`
  },

  // ── DANIELLE ALVAREZ — Always Add Lemon (batch 2) ──────────────────────────
  {
    id: 162,
    title: "Tomato, Onion and Cheddar Tart",
    author: "Danielle Alvarez",
    book: "Always Add Lemon",
    serves: "6-8",
    time: "1 hr 30 mins",
    category: "Vegetarian",
    ingredients: [
      "leafy salad, to serve",
      "Pastry:",
      "250 g (9 oz/1⅔ cups) plain (all-purpose) flour, plus extra for dusting",
      "150 g (5½ oz) cold unsalted butter, diced",
      "½ teaspoon salt",
      "125 g (4½ oz/½ cup) sour cream",
      "1 egg",
      "Filling:",
      "300 g (10½ oz) large heirloom tomatoes (approx. 1–2)",
      "400 g (14 oz) white onion, thinly sliced",
      "2 teaspoons chopped thyme",
      "50 g (1¾ oz) unsalted butter",
      "100 g (3½ oz) sour cream",
      "100 g (3½ oz) grated cheddar cheese",
      "3 eggs",
      "1 tablespoon plain (all-purpose) flour",
      "2 tablespoons cream",
      "2 tablespoons grated parmesan"
    ],
    method: `Start by making your pastry. In the bowl of a food processor, combine the flour, butter and salt and pulse until the mixture resembles fine crumbs. Add the sour cream and egg and pulse a few more times until the pastry comes together in a ball. Shape this into a disc, wrap in plastic wrap and chill for at least 1 hour in the fridge.

Preheat the oven to 180°C (350°F).

Remove the pastry from the fridge, dust with flour and roll out to a 2–3mm (⅛in) thickness. Try to keep as round as possible. Gently lift this into the base of a 23–25cm (9–10in) pie dish or tart tin. You want to leave 1–2cm (½–¾in) of excess pastry hanging over the edge to allow for shrinkage as it bakes. Use scissors to trim off any wider bits. Press a sheet of baking paper on top of the pastry and fill with baking weights or uncooked rice or beans to prevent the pastry puffing up as it cooks. Place the dish on a tray and bake for 20–30 minutes. When the crust is looking golden on the edges, remove the baking weights and continue baking for a further 15–20 minutes. If the crust looks like it's puffing up, poke a few holes in it with a fork to allow steam to escape. When golden all over, remove from the oven and leave to cool completely. Reduce the oven temperature to 160°C (320°F), ready to bake the pie.

Peel your tomatoes by cutting a small X on their base, dropping them into boiling water for 10–20 seconds, then immediately refreshing in iced water. The skin should now peel off easily, starting from the X. Cut into 5mm (¼in) slices. Set aside.

In a sauté pan, sauté your onions and thyme in the butter until completely soft and translucent but not coloured. Season with salt and black pepper and set aside to cool. Once cool, mix with the sour cream, cheddar, eggs and flour. Pour the mixture into the base of the tart shell, then layer the sliced tomatoes over the top. Finally, sprinkle with the cream and parmesan and place on a tray. Bake for 40–60 minutes, or until the tart is no longer wobbly and is completely set. If the crust is browning too much, wrap the edge in foil to allow the custard to continue cooking. Remove from the oven and serve warm or at room temperature with a leafy salad.`
  },
  {
    id: 163,
    title: "Pici with Chicken, Liver and Marsala Ragù",
    author: "Danielle Alvarez",
    book: "Always Add Lemon",
    serves: "4",
    time: "1 hr 30 mins",
    category: "Pasta",
    ingredients: [
      "1.2–1.5 kg (2 lb 10 oz–3 lb 5 oz) mixed chicken pieces (leg quarters, wings and chicken Maryland pieces)",
      "200 g (7 oz) cleaned chicken livers",
      "4 thyme sprigs",
      "2 tablespoons olive oil",
      "160 g (5⅔ oz) diced onion",
      "160 g (5⅔ oz) diced carrot",
      "100 g (3½ oz) diced celery",
      "15 g (½ oz) minced garlic",
      "1 teaspoon salt",
      "800 ml (27 fl oz) chicken stock (or use store-bought)",
      "100 ml (3¼ fl oz) red wine",
      "50 ml (1¾ fl oz) marsala wine",
      "30 g (1 oz) butter",
      "1 bunch chopped flat-leaf (Italian) parsley",
      "1 quantity fresh pici or use store-bought",
      "grated parmesan, to serve"
    ],
    method: `Season your chicken pieces with salt and leave to sit for at least 15 minutes.

Heat the olive oil in a large pot or Dutch oven over a high heat and add the chicken pieces to brown. You may need to do this in two batches. Brown the chicken pieces on at least two sides, then remove and set aside. This will take approximately 20 minutes. Next, add the thyme and livers to the pot and sear those as well. Remove, then add the vegetables, garlic and salt and sauté over a low heat for at least 20 minutes. Return all the chicken and livers to the pot, along with the stock, and bring to a simmer. Cover with a lid, slightly ajar, and simmer for 1 hour, then turn off the heat and let everything sit for 20 minutes.

Remove the chicken pieces and thyme from the pot. Discard the thyme and pull all the meat off the bones. Discard the bones. Then chop the chicken and skin finely and add it back to the pot. At this point, you should check the braise for seasoning, but if it's done and seasoned to your liking, you can either use it straight away or refrigerate or freeze.

To finish the dish, boil your pici for 2–3 minutes in heavily salted water until they float, then drain, reserving some of the pasta water. Add the butter and toss with the pasta in a wide sauté pan, reserving some of the braising liquid. Add the pasta to the pot and mix, taste for seasoning again. Then divide between four bowls, adding some black pepper and half of the chopped parsley, and toss together well.

Top with grated parmesan and the remaining parsley, plus a few extra cracks of black pepper.`
  },
  {
    id: 164,
    title: "Linguine with Mussels and Nduja",
    author: "Danielle Alvarez",
    book: "Always Add Lemon",
    serves: "4-6",
    time: "45 mins",
    category: "Pasta",
    ingredients: [
      "3 tablespoons olive oil",
      "1 shallot, peeled and thinly sliced",
      "1 bay leaf",
      "2 kg (4 lb 6 oz) mussels",
      "20 g (¾ oz) garlic, finely minced",
      "1 heaped tablespoon nduja",
      "1×400 g (14 oz) tin whole peeled tomatoes, peeled and chopped, or 6 fresh chopped, peeled tomatoes",
      "150 ml (5 fl oz) white wine",
      "250 ml (8½ fl oz/1 cup) chicken stock (or use store-bought)",
      "500 g (1 lb 2 oz) linguine",
      "40 g (1½ oz) butter",
      "½ bunch flat-leaf (Italian) parsley, finely chopped",
      "100 g (3½ oz) breadcrumbs, toasted"
    ],
    method: `Heat 1 tablespoon of the oil in a wide sauté pan and sauté the shallot until softened and translucent. Add the bay leaf, then the mussels and increase the heat to high. Add the white wine and cover the pan tightly with a lid. Leave the mussels to simmer and open for about 2 minutes. Remove the mussels from the pan, discarding any that remain closed and strain the mussel liquid. Remove the mussel meat from the shells and set aside, reserving it. Once cool, pull off any beards that might be attached.

In a wide sauté pan, sauté the garlic and the nduja in the remaining olive oil for 1 minute over a medium heat. Crush the tomatoes with your hands and add to the pan, but discard the liquid in the tin. Sauté for another 2 minutes. Add the stock and the reserved mussel cooking liquid. Simmer until reduced by half.

Boil the pasta in a pot of well-salted water until al dente, about 7 minutes, then remove it and add it to the sauce. Drop in the butter, mussel meat and chopped parsley and toss together well. Divide between four or six bowls and top with the breadcrumbs.`
  },
  {
    id: 165,
    title: "Whole Roasted John Dory with Lemon, Brown Butter, Capers and Nori",
    author: "Danielle Alvarez",
    book: "Always Add Lemon",
    serves: "2",
    time: "30 mins",
    category: "Seafood",
    ingredients: [
      "1×800 g (1 lb 12 oz) John Dory, cleaned and head removed",
      "2 nori sheets",
      "90 ml (3 fl oz) olive oil",
      "1 whole lemon, thinly sliced",
      "60 g (2 oz/¼ cup) butter",
      "2 tablespoons salt-packed capers, rinsed",
      "1 bunch flat-leaf (Italian) parsley, leaves picked and chopped",
      "juice of 1 lemon"
    ],
    method: `Preheat the oven to 250°C (480°F).

Start by seasoning your fish with salt and pepper, and set aside. You want the fish to come to room temperature before cooking it.

Next, make your nori oil. This can also be done well in advance. Toast the sheets of nori directly under the grill (broiler), or over the flame of a gas burner, holding the sheets with tongs and gently brushing them over the flame. Keep them moving so they don't burn. Allow to cool, then crush up and place in a blender with 50ml (1¾fl oz) of the oil and a pinch of salt. Blend on high until the oil looks black and smooth. Set aside.

Place the fish on a flat roasting tray and drizzle with the remaining oil. Arrange the lemon slices on top, then roast for 13–15 minutes, or longer if your fish is bigger. Remove from the oven and brush half the nori oil over the top of the fish. Set aside to rest.

In a small pot, heat the butter over a medium heat until foaming and brown, then add the capers and parsley to sizzle for 1 minute. Pour this over the fish and squeeze over the lemon juice.

Fillet the fish by using a fork to remove the top fillets from the three fillets on each side. Using the back of a spoon, gently do the same on the bottom. Push those fillets off the bone and place on a pre-warmed serving plate. If you've cooked it perfectly, it should look just the tiniest bit pink on the inside. Flip it over and remove the fillets from the other side. Finish by pouring all of that beautiful sauce and the remaining nori oil over the top of the fillets and serve immediately.`
  },

  // ── YOTAM OTTOLENGHI — OTK: Extra Good Things ─────────────────────────────
  {
    id: 166,
    title: "Cinnamon Apple Roulade",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "8-10",
    time: "2 hrs",
    category: "Cakes",
    ingredients: [
      "Apples:",
      "150g runny honey",
      "1 vanilla pod, halved lengthways, seeds scraped out and reserved",
      "5 fresh bay leaves",
      "1 cinnamon stick",
      "¾ tsp ground cinnamon",
      "¼ tsp flaked sea salt",
      "3½ tbsp orange juice",
      "1.1kg Braeburn apples (about 7–8), peeled, cored and each cut into 6 wedges",
      "1 tbsp olive oil",
      "Roulade:",
      "250g caster sugar",
      "100g light soft brown sugar",
      "6 large eggs (or 8 if they're larger)",
      "250g egg whites (from egg white carton)",
      "1 tbsp olive oil",
      "2 tsp cornflour",
      "1½ tsp ground cinnamon",
      "1 tbsp vanilla bean paste or vanilla extract",
      "2 tsp white wine vinegar",
      "Cream:",
      "250g mascarpone, fridge cold",
      "150ml whipping cream, fridge cold",
      "20g icing sugar",
      "1 tbsp finely grated orange zest, plus 1 tsp extra to garnish"
    ],
    method: `1. Preheat the oven to 200°C fan. Start making the filling. Put the honey, vanilla seeds and pod, bay leaves, cinnamon stick, ground cinnamon and salt into a large ovenproof sauté pan on a medium-high heat. Bring to a simmer and cook for 5–6 minutes, stirring often, until the honey is deeply brown (don't be afraid to take it to the edge; you want it to be very dark). Off the heat, whisk in the orange juice. Gently pour 65g of the burnt honey into a heatproof bowl. Pick out the bay leaves and vanilla pod and add them to the bowl.

2. Stir the apples and olive oil into the sauté pan with the remaining honey, then transfer to the oven for 20 minutes, stirring halfway through, until the apples have softened and caramelised but still retain their shape. Set aside to cool completely. Pick out the cinnamon stick and add it to the reserved burnt honey bowl.

3. Make the roulade. Line a large 40cm × 30cm baking tray with baking parchment.

4. Put the egg whites into the bowl of a stand mixer with the whisk attachment in place and whisk on medium-high speed for 1 minute, until frothy. Combine both sugars in a bowl and gradually add this to the mixer, whisking continuously on high speed for 5 minutes, until the mixture is a thick glossy meringue. Reduce the speed to low and add the vanilla, cinnamon, vinegar and cornflour. Turn the speed to medium and whisk for a minute, to fully combine.

5. Spoon the meringue on to the prepared tray and use a spatula to spread it out evenly (it's about 35cm × 25cm). Bake for 30–32 minutes, until the meringue is crusty on top and lightly brown. Set aside to cool completely.

6. Meanwhile, prepare the cream by putting the icing sugar and mascarpone into the cleaned bowl of the stand mixer with the whisk attachment. Beat on medium speed for 1–2 minutes, until soft peaks form. Add the whipping cream and beat on medium-high speed until soft peaks form. Gently fold the two creams together.

7. Place a clean tea towel on a work surface and quickly invert the whole meringue on to it, then peel away the lining paper.

8. Spread the cream evenly over three-quarters of the meringue. Top evenly with the apples (reserving any liquid burnt honey for another use).

9. Starting with the longest side closest to you, use the tea towel to help roll the meringue up and over, so that the edges come together to form a log. Gently pull the tea towel away as you roll, then slide the roulade on to a long tray or platter, seam side down. Use a serrated knife to trim off 2cm from the edges. Refrigerate to firm up, at least 30 minutes.

10. To serve, spoon the remaining burnt honey syrup down the length of the roulade. Top artfully with the bay leaves, vanilla pod halves and cinnamon stick. Sprinkle with the extra orange zest.`
  },
  {
    id: 167,
    title: "Coconut Granita with Chilli Lime Pineapple and Crispy Coconut",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "6",
    time: "1 hr + 8 hrs freezing",
    category: "Dessert",
    ingredients: [
      "Coconut granita:",
      "500ml unsweetened coconut water",
      "500ml full-fat coconut milk (70%)",
      "150ml condensed coconut milk (about 120g)",
      "4–5 limes: 3 tbsp juice, and 1 lime cut into 4 wedges to serve",
      "Crispy coconut:",
      "100g coconut flakes (aka coconut chips)",
      "½ tsp flaked sea salt",
      "⅓ tsp vanilla bean paste or vanilla extract",
      "1 tsp ground star anise",
      "Chilli pineapple:",
      "1 medium pineapple, tough skin and core discarded (420g)",
      "2 limes: 1½ tbsp juice and 1½ tbsp finely grated zest",
      "1 tsp Aleppo chilli",
      "½ tsp flaked sea salt"
    ],
    method: `1. Start with the granita. Put the coconut water and condensed coconut milk into a small saucepan and place it on a medium-high heat, stirring to dissolve the sugar. Once dissolved, remove from the heat and set aside to cool slightly, about 15 minutes. Add the lime juice and full-fat coconut milk and whisk to combine. Transfer to a container with a lid and freeze for 2 hours. Use a fork to scrape against the sides of the mixture (it'll still be a bit wet at this point). Cover and freeze, repeating this process every 45 minutes for the next 6 hours; you should be left with white granita 'snow'.

2. Meanwhile, make the crispy coconut. Preheat the oven to 160°C fan. Line a medium baking tray (roughly 34cm × 34cm) with baking parchment. Put the condensed milk, star anise, vanilla paste, salt and 1 tablespoon of water into a medium saucepan on a medium-high heat and cook, stirring often, until the mixture starts to bubble. Add the coconut flakes, stir to evenly coat, then transfer to the prepared tray and spread out. Bake for 20 minutes, stirring three times throughout, until deeply golden. Set aside to cool, then roughly break it up into clusters.

3. Cut the pineapple lengthways into three long wedges, then cut each wedge into ½cm-thick slices (they'll look like little triangles). Transfer to a large bowl with the chilli, lime juice and salt, and toss to combine.

4. Remove the granita from the freezer about 10 minutes before serving, giving it a final scrape with a fork. Divide the granita, pineapple and crispy coconut between six bowls. Sprinkle with the lime zest and serve with the lime wedges alongside.`
  },
  {
    id: 168,
    title: "Coffee Mousse with Tahini Fudge",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "6",
    time: "25 mins + chilling",
    category: "Dessert",
    ingredients: [
      "1¾ tbsp instant coffee (not granules)",
      "1¼ tsp cocoa powder",
      "1 tsp vanilla bean paste or vanilla extract",
      "1½ tbsp maple syrup",
      "250ml double cream, fridge cold",
      "2 large egg whites",
      "70g caster sugar",
      "¼ tsp salt",
      "Tahini fudge:",
      "75g tahini",
      "60ml maple syrup",
      "1½ tbsp cocoa powder",
      "1 tsp vanilla bean paste or vanilla extract",
      "¼ tsp salt",
      "50g roasted and salted mixed nuts, roughly chopped"
    ],
    method: `1. For the mousse, put the coffee, cocoa powder, vanilla bean paste, maple syrup and cream into the bowl of a stand mixer with the whisk attachment in place. Whisk on medium-high speed for 1½–2 minutes, or until you have soft peaks. Transfer to a large bowl.

2. Rinse and dry the stand mixer bowl, then add the egg whites and mix on medium-high speed for a minute, until frothy. With the machine running, stream in the sugar and ¼ teaspoon of salt. Turn the speed to high and mix for 3–4 minutes, or until shiny and stiff peaks form. Gently fold this into the cream mixture, cover and refrigerate for a couple of hours until well chilled, or until just before you want to serve. Alternatively, make the mousse and refrigerate overnight.

3. Combine all the ingredients for the tahini fudge in a bowl, add 3 tablespoons of water and whisk until smooth. Whisk again (to aerate) and divide between six small bowls or ramekins, then follow with spoonfuls of the tahini fudge sauce. Sprinkle with the nuts and serve.`
  },
  {
    id: 169,
    title: "Lemon Posset with Meringue and Burnt Lemon",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "8",
    time: "2 hrs + overnight",
    category: "Dessert",
    ingredients: [
      "Labneh:",
      "450g Greek-style yoghurt",
      "¼ tsp salt",
      "Posset:",
      "1 tbsp finely grated lemon zest",
      "200ml lemon juice (from about 4–5 lemons), plus 1 lemon to serve",
      "650ml double cream",
      "250g caster sugar",
      "200g labneh (see above)",
      "Meringue:",
      "115g egg whites (from 1–2 eggs)",
      "250g caster sugar",
      "¼ tsp cream of tartar",
      "Burnt lemon (optional), to serve"
    ],
    method: `1. For the labneh, put the yoghurt and salt into a bowl and mix well. Line a medium sieve with a piece of cheesecloth, or a clean tea towel, with plenty of cloth hanging over the sides. Add the yoghurt, using the sieve to completely encase it, then set the sieve over a bowl and place a weight on top (a couple of tins will do). Refrigerate overnight. When the labneh is ready, discard the liquid collected and store the labneh in a sealed container in the fridge for up to 3 days. You'll make about 250g of labneh. Measure out 200g for the possets and use the rest for breakfast or to spread on toast.

2. For the posset, combine the lemon zest, juice and sugar in a medium saucepan and bring to the boil on a medium-high heat, stirring occasionally to dissolve the sugar. In a separate saucepan, warm the double cream on a medium heat until just starting to gently bubble. Off the heat, pour all the cream into the lemon mixture and whisk to combine, then whisk in the labneh until smooth. Strain through a fine-mesh sieve. Divide between eight tall glasses. Refrigerate for at least 4 hours, or overnight.

3. For the meringue, set the oven to 160°C fan. Spread the sugar out on a parchment-lined tray and bake for 10 minutes. Put the egg whites and cream of tartar into the bowl of a stand mixer with the whisk attachment in place and beat on medium speed until frothy. With the mixer running, slowly stream in the warm sugar. Once all in, turn the oven temperature down to 100°C fan and bake the meringue for another 5–6 minutes until glossy and stiff peaks form.

4. Line a large 40cm × 30cm baking tray with parchment. Spread the meringue mixture on to the base (it's about 35cm × 25cm). Bake for 80–90 minutes, until completely dried out. Set aside to cool, then roughly break apart into random shards.

5. Segment one of the lemons using a small, sharp knife to trim off the pith and peel. Cut between the membranes to release the segments. Roughly chop each segment into 2–3 pieces.

6. To serve, top the possets with the lemon segments, a sprinkling of burnt lemon powder (if using) and a few meringue shards, serving any extra meringue alongside.`
  },
  {
    id: 170,
    title: "Devil's Food Cake with Hazelnut Praline",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "8",
    time: "1 hr 30 mins",
    category: "Baking",
    ingredients: [
      "75g cocoa powder",
      "190g plain flour",
      "1 tsp baking powder",
      "1 tsp bicarbonate of soda",
      "200g caster sugar",
      "150g dark soft brown sugar",
      "150g sunflower oil (by volume, not by weight), plus extra for greasing",
      "2 large eggs, plus extra for brushing",
      "150g plain kefir (or buttermilk)",
      "220ml very hot coffee, plus 20ml extra at room temperature for brushing",
      "salt",
      "Hazelnut praline:",
      "200g blanched hazelnuts",
      "180g caster sugar",
      "salt",
      "Mascarpone cream:",
      "300ml double cream",
      "100g mascarpone",
      "2 tbsp malted milk powder (we use Horlicks)",
      "30g icing sugar"
    ],
    method: `1. Preheat the oven to 180°C fan. Line the bottom of two 20cm round cake tins (that have a removable base) with baking parchment and grease the sides.

2. Put the cocoa powder, flour, bicarbonate of soda, baking powder, salt and the sugars into a large bowl and use a whisk to combine and get rid of any lumps. Put the oil, eggs and kefir into a separate bowl and whisk just to combine. Add this to the dry mixture and use a spatula to gently fold through. Lastly add the hot coffee and mix gently to combine. It will look very runny at first, but will soon come together into a glossy, pourable batter.

3. Divide the batter evenly between the two prepared cake tins (about 600g per tin). Bake for 30 minutes, or until a skewer inserted into the middle comes out clean. Set aside to cool for about 30 minutes, then slide a butter knife around the sides to help release each cake. Brush the tops lightly with the extra coffee, discarding any left over.

4. Invert one cake on to a board, remove the lining paper, then invert it again on to a cake stand or serving platter, domed side up. Invert the other cake on to a board.

5. Meanwhile, make the praline. Spread the hazelnuts out on a parchment-lined tray and bake for 12–15 minutes, shaking the tray halfway through, or until deeply golden. Set aside. Place a large saucepan on a medium-high heat and, once hot, sprinkle in a third of the caster sugar to cover the base. Swirl the pan, allowing it to melt at the sides. Gradually add another third, then the remaining third. It should melt to an amber caramel. Add the hazelnuts and mix for a couple of seconds, then quickly transfer to your parchment-lined tray and leave to cool completely.

6. Once cool, roughly break apart the praline, then transfer it to a food processor. Pulse a few times until you have very coarse crumbs, then measure out 75g and transfer to a separate bowl. Blitz the remaining mixture for about 4–5 minutes until it has the consistency of a smooth nut butter. Transfer to a separate bowl.

7. Put all the mascarpone cream ingredients plus a tiny pinch of salt into the bowl of a stand mixer and beat on medium-high speed for 1½–2 minutes, or until medium peaks form.

8. When ready to assemble, top the cake on the stand with half the mascarpone cream. Spoon over about 2 tablespoons of the smooth praline and gently swirl it through. Sprinkle with half the praline crumble.

9. Top with the second cake, removing the paper. Repeat the same process with the remaining cream, smooth praline and praline crumble. Serve right away, or refrigerate until ready to serve.`
  },
  {
    id: 171,
    title: "Black Lime Focaccia with Smoky Chipotle Oil",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "6",
    time: "1 hr + overnight",
    category: "Baking",
    ingredients: [
      "Dough:",
      "15g dried black limes (about 3 large ones)",
      "2 tbsp sesame seeds, toasted",
      "1 tsp flaked sea salt",
      "300ml lukewarm water",
      "1 tsp fast-action dried yeast",
      "2 tsp light soft brown sugar",
      "500g plain flour",
      "150ml olive oil, plus extra for greasing",
      "salt",
      "Smoky chipotle oil:",
      "8 garlic cloves, peeled and thinly sliced lengthways",
      "135ml olive oil",
      "¾ tsp chipotle chilli flakes",
      "½ tsp sweet smoked paprika"
    ],
    method: `1. Put the flour and 1 teaspoon of table salt into a large bowl. Sprinkle the yeast into the warm water, add the sugar and 4 tablespoons of the oil, then whisk to combine. Add the yeast mixture to the flour and bring the dough together using your dominant hand. It will be quite sticky but keep at it, making sure to incorporate all the dry ingredients. Lightly grease the top of the dough with a little oil, then cover with a piece of cling film or reusable plastic wrap and set aside at room temperature for 1 hour.

2. Fold the dough in the bowl, working very gently — this'll help build the air bubbles in the focaccia. Using well-oiled hands, as if it were a square, gently reach up and under the dough, folding the two opposite sides to meet in the middle. Repeat with the other two opposite sides. Turn the dough over, smooth side up, and lightly oil the top again. Cover with cling film or reusable plastic wrap and leave to rest for another half hour.

3. Repeat this folding process again, then cover the dough and refrigerate overnight.

4. The next day, remove the dough from the fridge and bring it back up to room temperature, about 1½–2 hours. Meanwhile, put 4 tablespoons of the black lime into a bowl, blitz to a coarse grind in a spice grinder and set aside. Put the garlic and olive oil into a small saucepan on a medium heat. Add the chipotle and paprika and cook for 8 minutes, until starting to crisp up. Add ⅛ teaspoon of salt. Transfer to a heatproof bowl to cool.

5. Oil a 33cm × 23cm baking tin (at least 3cm deep). Pour the remaining oil into the tin and use oiled hands to gently shape the dough into a rough rectangle to fit the tin. Sprinkle a third of the black lime mixture and fold the two shorter ends to meet in the middle, then fold over the top with another third of the black lime mixture. Cover with a clean tea towel and leave for 30 minutes.

6. Using oiled hands, very gently spread the dough out as far as it'll let you. Use your fingers to create little dimples on the surface. Sprinkle over the remaining black lime mixture, followed by the sesame seeds and flaked sea salt.

7. Make the brine by whisking together 50ml room-temperature water and ¾ teaspoon of table salt in a bowl until dissolved. Pour the brine all over the surface of the dough, allowing it to pool in the dimples. Cover with the tea towel and set aside for another 30 minutes.

8. Preheat the oven to 230°C fan. Drizzle a tablespoon of oil over the dough and bake for 15 minutes, then rotate the tray and bake for another 12 minutes. Turn the heat down to 180°C fan, drizzle another tablespoon of oil over the dough and bake for another 30 minutes.

9. Cut the focaccia into 12–16 pieces. Carefully use a spatula to release the focaccia from its tin and transfer it to a wire rack to cool completely. Serve with the chipotle oil to dip alongside.`
  },
  {
    id: 172,
    title: "Farinata with Jammy Onions",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "4-6",
    time: "30 mins + 4 hrs resting",
    category: "Snacks",
    ingredients: [
      "Farinata:",
      "180g gram flour",
      "75ml olive oil",
      "2 tsp fennel seeds",
      "1 tbsp picked and roughly chopped rosemary leaves, plus 3 sprigs",
      "1½ tbsp picked thyme leaves, plus 3 sprigs",
      "salt",
      "Jammy onions:",
      "3 tbsp olive oil",
      "3 onions, peeled, halved and finely sliced (540g)",
      "1 tbsp light soft brown sugar",
      "2 tsp white miso",
      "2 tbsp Chinkiang vinegar",
      "salt"
    ],
    method: `1. Make the batter. Put the gram flour into a large mixing bowl, whisking to get rid of any lumps. Slowly pour in 450ml of room-temperature water, adding a little at a time and whisking to create a smooth batter, sans lumps. Cover the bowl with a plate and set aside at room temperature for 4 hours or longer (up to overnight).

2. Meanwhile, make the jammy onions. Heat the oil in a large sauté pan over a medium-high heat. Add the onions and ½ teaspoon of salt and turn the heat down to medium. Cook, stirring often, for 30 minutes, or until very soft and caramelised. Add the sugar, miso and vinegar and cook for just 5 minutes more. Remove from the heat to cool down completely. If making the day before, store in a sealed jar in the fridge with a bit more oil on top of the onions to cover. Bring back to room temperature before serving.

3. Preheat the oven to 220°C fan. Line the bottom of a Swiss roll tin (measuring 33cm × 23cm, at least 3cm deep) with a piece of baking parchment to cover the base (but not the sides — we want crispy edges!). Add the 75ml of oil and swirl to coat the base and sides.

4. Add ½ teaspoon of salt to the batter and give it a good whisk (it might have separated a little). Put the batter into the prepared tin and use a fork to whisk and incorporate the froth. Sprinkle all over with the fennel seeds and over with the picked rosemary and thyme. Artfully arrange the rosemary and thyme sprigs on the batter (don't push them in). Bake for 25–30 minutes, rotating the tin halfway through, or until golden around the edges and cooked through the centre. Set aside to cool for 5 minutes, then run a small sharp knife around the edges, releasing the farinata from the tin. Gently transfer to a large wooden board. Use a pizza cutter or large knife to cut it into slabs and serve with the jammy onions alongside to smear on top.`
  },
  {
    id: 173,
    title: "Potato Slab Pie with Salsa Verde",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "8",
    time: "Prep 35 mins + Cook 1 hr 20 mins",
    category: "Vegetarian",
    ingredients: [
      "640g ready-rolled all-butter puff pastry rectangles (2 packs)",
      "200g Gruyère, roughly crumbled",
      "75g Greek feta, roughly crumbled",
      "200g spring onions, trimmed and finely sliced (100g)",
      "30g parsley, finely chopped",
      "15g mint leaves, finely chopped",
      "4 large King Edward potatoes, washed and very thinly sliced on a mandolin or by hand (540g)",
      "100g crème fraîche",
      "200ml double cream",
      "1 large egg yolk plus 3 large eggs",
      "1¼ tsp sesame seeds",
      "salt and black pepper",
      "Salsa verde:",
      "10g picked parsley leaves",
      "10g picked basil leaves",
      "15g picked mint leaves",
      "40g pitted green olives, roughly torn in half",
      "2 garlic cloves, peeled and roughly chopped",
      "15g anchovies packed in olive oil, drained and roughly chopped",
      "60ml olive oil, plus extra for greasing",
      "2 tbsp apple cider vinegar",
      "salt"
    ],
    method: `1. Preheat the oven to 180°C fan and place a large baking sheet inside to heat up.

2. Grease a 32cm × 22cm × 3cm Swiss roll tin. Line with a piece of baking parchment large enough to cover the base and rise about 4cm up and over the sides (this will help you lift out the pie later).

3. Take one of the puff pastry sheets and roll it out to form a 38cm × 28cm rectangle. Transfer to the prepared tin, making sure to push it inside the corners and up the sides. Refrigerate while you prepare the filling.

4. In a large mixing bowl, combine both the cheeses, spring onions, herbs and the olives. Add the crème fraîche and potatoes. Try to separate the potato slices as much as possible. Add a generous grind of pepper and ¼ teaspoon of salt and combine.

5. Transfer the potato mixture into the pastry-lined tin, filling the corners and pressing down so that it is tightly and evenly distributed.

6. In a medium jug or bowl, whisk the three eggs, the extra yolk, double cream and crème fraîche. Pour this evenly over the filling.

7. Unroll the second piece of puff pastry and lay it on top of the potatoes, tucking it between the pastry and the potato sides. With a slight lifting and pulling motion, fold the pastry edges over and press down gently. Brush the edges with egg wash to seal. Sprinkle over the sesame seeds. Using a sharp knife, make seven diagonal scores along the length of the pie, each around 5cm long.

8. Place the pie tin on the hot baking tray in the top of the oven and bake for 30 minutes. Rotate the tin and bake for another 30 minutes until golden and cooked through. If the top gets too dark, turn the heat down to 170°C fan. Remove from the oven and leave to cool in the tin on a wire rack for about 1 hour.

9. Use the paper overhang to lift the pie out of the tin and transfer to a wire rack to cool completely. Cut into 20 squares.

10. While the pie is cooling, make the salsa verde. Put all the herbs, olives, garlic, anchovies, olive oil, vinegar and plenty of pepper into a food processor. Blitz until you have a rough, saucy consistency. Serve the pie squares with the salsa verde alongside.`
  }  ,
  {
    id: 174,
    title: "Slow-Cooked Lamb Shoulder with Fig and Pistachio Salsa",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "6-8",
    time: "Prep 25 mins + Cook 6 hrs",
    category: "Lamb",
    ingredients: [
      "3 onions (540g), peeled, 1 roughly chopped and the other 2 each cut into 6 wedges",
      "6 garlic cloves, peeled and roughly chopped",
      "30g fresh ginger, peeled and roughly chopped",
      "2 tsp ground coriander",
      "1½ tsp ground cinnamon",
      "1 tsp ground turmeric",
      "10g parsley, roughly chopped",
      "10g dill, roughly chopped",
      "45ml olive oil",
      "2 tbsp apple cider vinegar",
      "2kg lamb shoulder, bone in",
      "3 cinnamon sticks",
      "12 cardamom pods, roughly bashed open with a pestle and mortar",
      "100g soft dried figs, chopped",
      "750ml chicken stock",
      "salt and black pepper",
      "1 lemon, cut into 6 wedges, to serve",
      "Fig and Pistachio Salsa:",
      "50g soft dried figs, chopped",
      "40g pistachios, very lightly toasted and roughly chopped",
      "5g dill, leaves picked",
      "5g parsley, leaves picked",
      "1½ tbsp lemon juice"
    ],
    method: `1. Preheat the oven to 180°C fan.

2. Put the chopped onions, garlic, ginger, spices and herbs into a food processor and blitz until finely minced. Add the oil, ¾ teaspoon of salt and a generous grind of pepper and blitz into a coarse paste.

3. Pat dry the lamb and pierce the flesh all over using a small, sharp knife (about 10–12 times). Coat the lamb well with all the paste. You can cook it right away or leave it to marinate, refrigerated, for 3 hours to overnight.

4. Put the onion wedges, cinnamon sticks, cardamom pods and figs into a large, ovenproof cast-iron saucepan (28cm in diameter) for which you have a lid. Alternatively, use a large, high-sided roasting tin and some foil to cover. Top with the lamb, fatty side up, then pour the chicken stock into the pan (but not over the lamb) and bake uncovered for 45 minutes. Lower the heat to 140°C fan, baste the lamb with the juices, then cover with the lid or foil and roast for 4½ hours, basting 3–4 times throughout. The lamb should be quite tender at this point. Turn the heat back up to 180°C fan.

5. Gently remove the lamb to a large, shallow platter or dish that has a slight lip. Pour the contents of the saucepan into a large, shallow saucepan. Check it at the 20-minute mark. Remove the lid (or foil) and cook for 30 minutes more, or until the lamb is well browned and the sauce has reduced slightly.

6. Make the fig and pistachio salsa. Combine the chopped figs with the pistachios, lemon juice and the herbs. Spoon this all over the lamb and serve with the lemon wedges alongside.`
  },
  {
    id: 175,
    title: "Root Vegetables and Harissa Chickpeas with Dukkah",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "4",
    time: "Prep 30 mins + Cook 1 hr",
    category: "Vegetarian",
    ingredients: [
      "½ celeriac (400g), peeled and cut into 6 wedges (350g)",
      "2 baking potatoes, scrubbed, skin on, each cut into 8 wedges (500g)",
      "2 small kabocha or crown prince pumpkin, skin on, deseeded and cut into 6 wedges (500g)",
      "2 tbsp olive oil",
      "2 tbsp tomato paste",
      "500ml chicken or vegetable stock",
      "1 tin of chickpeas (400g), drained and rinsed (240g)",
      "1½ tbsp rose harissa, store-bought or homemade",
      "1 lemon",
      "10g dill leaves, roughly chopped",
      "3 tbsp dukkah, store-bought or homemade",
      "75g Greek-style yoghurt",
      "115g tahini",
      "2½ tbsp lemon juice",
      "2 garlic cloves, peeled and crushed",
      "salt and black pepper",
      "Dukkah (optional):",
      "30g blanched hazelnuts, well toasted",
      "30g pine nuts, well toasted",
      "2 tbsp cumin seeds, toasted",
      "1 tsp coriander seeds, toasted",
      "1½ tbsp black and white sesame seeds, toasted",
      "1 tsp dried oregano",
      "½ tsp paprika"
    ],
    method: `1. Preheat the oven to 200°C fan.

2. Put the vegetables, tomato paste, 2 tablespoons of the oil, 1 teaspoon of salt and a good grind of pepper into a large roasting tin roughly 38cm in size and toss to combine. Pour in the stock, then bake for 30 minutes. Meanwhile, in a medium bowl toss together the chickpeas, harissa, 2 tablespoons of oil and ¼ teaspoon of salt and set aside.

3. When ready, spoon the chickpea mixture all over the baked vegetables and turn the oven temperature up to 220°C fan. Return to the oven and bake for another 20 minutes, or until everything is nicely coloured and the vegetables are well cooked. Set aside to cool slightly, about 10–15 minutes.

4. Meanwhile, top and tail the lemon and use a small, sharp knife to cut away the skin and white pith. Cut between the membranes to release the segments. Roughly chop them into 3–4 pieces. Transfer to a bowl along with the dill and any juices collected, and the remaining tablespoon of oil.

5. Separately whisk together the tahini, yoghurt, lemon juice, garlic and 55ml of water with ¼ teaspoon of salt until smooth and pourable.

6. Make the dukkah by putting all the ingredients plus ¼ teaspoon of salt into a food processor and pulsing a few times until the nuts are roughly chopped.

7. To serve, spoon a good amount of the tahini yoghurt over the vegetables, followed by all of the lemon and dill mixture. Lastly, sprinkle over 3 tablespoons of dukkah and serve the remaining dukkah alongside.`
  },
  {
    id: 176,
    title: "Coconut Broth Prawns with Fried Aromatics",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "4",
    time: "Prep 25 mins + Cook 45 mins",
    category: "Seafood",
    ingredients: [
      "750g large tiger prawns, shells and heads on",
      "2½ tbsp olive oil",
      "2 tbsp tomato paste",
      "6 garlic cloves, peeled and bashed with the side of a knife",
      "40g fresh ginger, peeled and thinly sliced",
      "50g lemongrass stalks (about 4), roughly sliced",
      "8 large makrut lime leaves",
      "3 red chillies, roughly sliced, seeds and all (45g)",
      "1 tin of full-fat coconut milk (400g)",
      "60ml double cream, plus 2 tbsp extra to serve",
      "250g datterini or cherry tomatoes",
      "1 lime, cut into 4 wedges",
      "salt",
      "Fried Aromatics:",
      "105ml olive oil",
      "6 garlic cloves, peeled and thinly sliced",
      "2 red chillies, thinly sliced at a slight angle, seeds and all",
      "30g fresh ginger, peeled and julienned",
      "15g coconut flakes (aka coconut chips)",
      "15g picked basil leaves"
    ],
    method: `1. Peel the prawns — remove the heads and shells and set these aside. Devein the peeled prawns and refrigerate until needed.

2. Heat the oil in a large sauté pan, for which you have a lid, over a medium-high heat. Add the tomato paste and prawn heads and shells and cook, stirring occasionally, for 3 minutes or until deeply red. Add the garlic, ginger, lemongrass, lime leaves and chillies, and cook for a minute more, until fragrant. Add the coconut milk, cream, 450ml of water and 1 teaspoon of salt, bring to a simmer, then turn the heat down to medium-low, cover with the lid and leave to cook for 25 minutes. Strain through a sieve set over a large bowl, pressing down on the solids to extract as much flavour as possible (discard the solids, or save them for another use). Rinse out the sauté pan; you will use it again later.

3. Meanwhile, make the fried aromatics. Put the oil, garlic, chillies and ginger into a large frying pan over a medium heat. Cook for 8 minutes, stirring occasionally, then add the coconut flakes and a tiny pinch of salt and cook for 4 minutes more, or until the garlic and coconut are golden and the chillies transparent. Use a slotted spoon to transfer the solids to a plate lined with kitchen paper. Add the basil leaves to the frying pan and cook for 2–3 minutes more, or until deeply green and translucent. Drain them in a sieve set over a bowl, reserving the aromatic oil. Transfer the basil to the plate of fried aromatics. Wipe out the frying pan; you will use it for the prawns.

4. Add a tablespoon of the aromatic oil to the large sauté pan and place over a medium-high heat. Once hot, add the tomatoes and cook for 6–7 minutes, or until charred and starting to burst. Add the strained broth and bring to a simmer. Simmer for 3 minutes, then keep on a low heat while you fry the prawns.

5. Lastly, heat the large frying pan on a medium-high heat. Toss the prawns with ⅓ teaspoon of salt and 2½ tablespoons of the aromatic oil. Once the pan is very hot, fry the prawns for 60–90 seconds per side. If you are overcrowding the pan, do this in two batches.

6. Divide the broth between four shallow bowls and top with the fried prawns. Squeeze a lime wedge over each bowl and drizzle each with ½ tablespoon of the extra cream and a teaspoon of the aromatic oil. Top with the fried aromatics.`
  },
  {
    id: 177,
    title: "Kalbi Butter Noodles",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "4",
    time: "Prep 10 mins + Cook 35 mins",
    category: "Soup & Noodles",
    ingredients: [
      "4 dried ramen noodle nests, cooked according to packet instructions (240g)",
      "1¼ tbsp sesame seeds, toasted, to serve",
      "Kalbi Butter:",
      "90ml soy sauce",
      "40g dark soft brown sugar",
      "1¼ tsp Aleppo chilli",
      "1½ tsp dark sesame oil",
      "4 garlic cloves, peeled",
      "140g spring onions: 60g sliced thinly into rounds, the rest roughly chopped",
      "20g fresh ginger, peeled and roughly chopped",
      "2½ tsp sesame seeds, toasted",
      "3 mild red chillies, roughly chopped into thirds, seeds and all (30g)",
      "250g unsalted butter, softened at room temperature and cut into 6 pieces"
    ],
    method: `1. Make the kalbi butter base by first putting the soy sauce, sugar and Aleppo chilli into a small saucepan. Cook for 7–9 minutes on medium-high heat, stirring often, until thick and syrupy. Off the heat, stir in the sesame oil and set aside to cool for 5 minutes.

2. To the bowl of a large food processor add the garlic cloves, roughly chopped spring onions, red chillies, ginger and sesame seeds and blitz until almost smooth. Add the cooled soy mixture, the butter and pulse until well mixed. Scrape the mixture into a small bowl.

3. Weigh out 300g of the kalbi butter (reserving the rest for another use) and put it into a medium-large sauté pan on a medium-high heat, cooking until melted and gently bubbling. Add the cooked ramen noodles and the thinly sliced spring onions and gently toss until the noodles are well coated in the butter.

4. Divide the noodles between four bowls, sprinkle over the sesame seeds and 1½ tablespoons of sesame seeds and serve warm.`
  },
  {
    id: 178,
    title: "Tuna, Harissa and Cheddar Croquettes with Egg Remoulade",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "4-6",
    time: "Prep 30 mins + Cook 45 mins",
    category: "Snacks",
    ingredients: [
      "600g King Edward potatoes, peeled and cut into 4cm chunks",
      "3 tbsp olive oil",
      "1 onion, peeled and finely chopped (180g)",
      "5 garlic cloves, peeled and crushed",
      "1½ tsp cumin seeds, roughly crushed with a pestle and mortar",
      "2 tbsp rose harissa, store-bought or homemade",
      "2 tins of good-quality tuna in olive oil (320g), drained",
      "3 spring onions, trimmed and thinly sliced (45g)",
      "100g mature Cheddar, roughly grated",
      "10g parsley, roughly chopped",
      "50g plain flour",
      "2 large eggs plus 2 large yolks, beaten together well",
      "150g fine dried breadcrumbs (we use Panko)",
      "700ml sunflower oil, for deep-frying",
      "1 lime, cut into 4 wedges",
      "salt and black pepper",
      "Egg Remoulade:",
      "150g Greek-style yoghurt",
      "50g mayonnaise",
      "2 eggs, hard-boiled and finely chopped",
      "5g gherkins, finely sliced",
      "5g parsley, finely chopped",
      "5g dill, leaves picked"
    ],
    method: `1. Put the potatoes into a medium saucepan with 1 tablespoon of salt and enough water to cover by about 3cm. Bring to a simmer, then lower the heat to medium-low, cover with the lid and simmer for 12–15 minutes, or until well cooked through. Drain well and transfer to a bowl, using a potato masher to coarsely mash the potatoes.

2. Meanwhile, put the oil into a medium large frying pan over a medium-high heat. Once hot, add the onion and cook for about 7 minutes, stirring occasionally, until softened and browned. Add the garlic and cumin and cook for about 1 minute more, until fragrant. Add the harissa and the tuna and cook for just a minute, breaking the tuna apart into small flakes with a spoon. Transfer to the potato bowl along with the spring onions, parsley and Cheddar, season with 1 teaspoon of salt and a good grind of pepper, and mix everything together until combined.

3. To make the egg remoulade, mix all the ingredients together in a bowl, along with ⅛ teaspoon of salt and plenty of black pepper. Refrigerate until ready to serve.

4. Set up your breading station. Put the flour on a plate, the eggs into a bowl and the breadcrumbs into another shallow bowl. Use a sharp knife to cut the potato mixture into 6–7cm cylinders. Dip each one into the flour, shaking off the excess, followed by the egg, and lastly the breadcrumbs. Transfer to a separate, lined baking tray and continue with the rest (you should make about 20 in total). Refrigerate to firm up for 30 minutes, or longer if you are getting ahead.

5. Heat the oil in a medium saucepan or high-sided sauté pan over a medium-high heat. Test that it is hot enough by sprinkling in a few breadcrumbs (they should sizzle immediately but not burn). Fry 5–6 croquettes at a time, about 4–5 minutes per batch, until golden. Use a slotted spoon to transfer them to a baking tray lined with kitchen paper while you continue with the rest.

6. Transfer the croquettes to a large plate and serve them warm, with the egg remoulade and lime wedges to squeeze alongside.`
  },
  {
    id: 179,
    title: "Rose Harissa",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "Makes 375g",
    time: "Prep 10 mins + Cook 20 mins + 30 mins rehydration",
    category: "Basics",
    ingredients: [
      "4 garlic cloves, peeled",
      "40g dried Kashmiri chillies (or another dried mild red chilli), stems and seeds removed",
      "25g dried ancho chillies, stems and seeds removed",
      "2 tsp coriander seeds, roughly crushed with a pestle and mortar",
      "1¼ tsp caraway seeds, roughly crushed with a pestle and mortar",
      "1¼ tsp Kashmiri chilli powder or paprika",
      "1 tbsp tomato paste",
      "1½ tsp flaked sea salt, plus extra",
      "120ml olive oil, plus extra",
      "1 tbsp dried rose petals",
      "1 tbsp caster sugar",
      "1 tbsp lemon juice",
      "1 tbsp apple cider vinegar",
      "2 tsp rose water"
    ],
    method: `1. Ventilate your kitchen well. Place a large frying pan on a high heat and, once very hot, add the garlic and cook for 3 minutes, or until charred on the outside. Transfer to a chopping board and roughly chop. To the same pan, still on a high heat, add the chillies and toast until fragrant, about a minute, then transfer to a heatproof bowl. Pour enough boiling water over the chillies to cover and weigh them down with a saucer to rehydrate. Leave for 30 minutes to soften and rehydrate, then strain through a sieve (saving the chilli water for another use). Set the pan aside to cool slightly.

2. Return the pan to a medium-high heat, add the coriander and caraway seeds, the Kashmiri chilli powder, tomato paste and 2 tablespoons of the oil and cook, stirring all the while, until deeply red, about 2–3 minutes. Transfer the mixture to a food processor along with the drained chillies, charred garlic, rose petals, sugar, rose water, lemon juice, vinegar, the remaining oil and ½ teaspoon of salt and pulse until you have a coarse paste, scraping down the sides of the bowl a couple of times throughout.

3. Transfer the mixture to a sterilised jar and refrigerate if not using right away. Top the harissa with more oil to seal (this will help it keep for longer).`
  },
  {
    id: 180,
    title: "Butternut Squash, Sage and Feta Filo Pie",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "6-8",
    time: "Prep 30 mins + Cook 1 hr 45 mins",
    category: "Vegetarian",
    ingredients: [
      "10 sheets of good-quality filo pastry (250g packet)",
      "100g unsalted butter, melted",
      "30g caster sugar",
      "2 tsp icing sugar, for dusting",
      "Filling:",
      "60ml olive oil, plus extra for greasing",
      "2 onions, peeled, halved and cut into ½cm-thick slices (300g)",
      "5g sage leaves, finely chopped",
      "10g parsley, roughly chopped",
      "150g Greek feta, roughly crumbled",
      "2 tsp finely grated lemon zest",
      "½ butternut squash, peeled, halved lengthways, deseeded, then cut into 1½cm-thick half-moons (650g)",
      "1 tsp ground cinnamon",
      "salt and black pepper",
      "Pickled Chillies:",
      "2 mild red chillies, thinly sliced into rounds, seeds and all",
      "3 tbsp apple cider vinegar"
    ],
    method: `1. Preheat the oven to 200°C fan. Grease and line the base and sides of a 23cm springform cake tin.

2. First, make the filling. Heat 2 tablespoons of the oil in a large sauté pan on a medium-high heat. Add the onions and ¼ teaspoon of salt, then turn the heat down to medium and cook, stirring occasionally, until nicely caramelised, about 45–50 minutes. Remove from the heat and stir in the herbs, feta, lemon zest, ⅛ teaspoon of salt and a good grind of pepper.

3. Meanwhile, line a large baking tray with baking parchment. Add the butternut squash, cinnamon, the remaining 2 tablespoons of oil, ½ teaspoon of salt and a good grind of pepper and toss everything together. Bake for 30 minutes, flipping over the butternut pieces halfway through, or until cooked through and lightly coloured. Turn the oven temperature down to 170°C fan.

4. Put the filo sheets under a slightly damp, clean tea towel. Brush one sheet with some of the melted butter and sprinkle with ½ teaspoon of the caster sugar. Transfer to the prepared cake tin, pressing the sheet into the base and letting any excess hang over the sides. Repeat this process with four more sheets of filo (five in total), rotating them slightly when you press them into the tin, so the excess hangs over at a different angle.

5. Put the squash pieces in the base of the pie, overlapping them slightly. Top with the onion mixture, pushing down to compress.

6. Take another sheet of filo, brush with melted butter and sprinkle with ½ teaspoon of caster sugar. Roughly scrunch it up like a tissue, then arrange on top of the exposed filling. Repeat with the remaining four sheets of filo, to cover the filling completely. Fold in the overhang, scrunching it up in the same way, and brush with any remaining butter. Place the tin on a flat baking tray and bake for 50 minutes.

7. Meanwhile, make the pickled chillies. Put the chillies, vinegar and a tiny pinch of salt into a bowl and mix to combine. Set aside to pickle lightly.

8. Remove the pie from the oven and use a tea towel to help release the tin, removing the outer ring and baking parchment (leaving the pie on the base). Bake for another 25 minutes, or until browned and caramelised all over. Remove from the oven and leave to cool slightly, about 15 minutes, before transferring to a plate or board. Dust with the icing sugar just before serving and serve the pickled chillies alongside.`
  },
  {
    id: 181,
    title: "Spicy Rotisserie Chicken Bake with Blue Cheese Dressing",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "4",
    time: "Prep 35 mins + Cook 1 hr 10 mins",
    category: "Poultry",
    ingredients: [
      "15g dried cascabel chillies, stems and seeds removed",
      "15g dried chipotle chillies, stems and seeds removed",
      "3 limes: 2 tbsp juice and 1 cut into 4 wedges to serve",
      "150g celery, trimmed, peeled to remove the stringy bits and very thinly sliced (100g)",
      "1 fresh red chilli, roughly chopped, seeds and all (15g)",
      "6 garlic cloves, peeled and roughly chopped",
      "400g plum tomatoes (about 4), quartered",
      "3 tbsp olive oil",
      "2 onions, peeled, halved and thinly sliced (360g)",
      "450g cooked rotisserie chicken (about 1 small chicken), skin off, roughly shredded into large pieces",
      "20g fresh coriander, roughly chopped",
      "5 spring onions (75g), trimmed and thinly sliced",
      "150g buffalo mozzarella, roughly torn",
      "salt",
      "Blue Cheese Dressing:",
      "150g soured cream",
      "100g cream cheese",
      "100g Roquefort, or Gorgonzola for a milder version, finely crumbled",
      "1 tbsp whole milk"
    ],
    method: `1. Put all the dried chillies into a small heatproof bowl and pour over enough boiling water to cover. Weigh them down with a saucer and leave to rehydrate for 20 minutes.

2. Put the lime juice, celery and a pinch of salt into a small bowl, mix well to combine, and set aside to lightly pickle while you continue with the rest.

3. Drain the rehydrated chillies (discarding or saving the liquid for another use) and then roughly chop them. Add them to a food processor along with the fresh chilli, garlic and tomatoes then blitz until smooth.

4. Preheat the oven to 240°C fan, or as high as your oven will go.

5. Put the oil into a large, ovenproof, cast-iron frying pan and place it over a medium-high heat. Once hot, add the onions and cook for 12 minutes, stirring occasionally, until softened and deeply browned (turn the heat down if necessary). Add the blitzed chilli mixture, 100ml of water and 1½ teaspoons of salt. Bring to a simmer, then turn the heat down to medium and cook for 10 minutes, stirring occasionally, until nicely thickened. Add the chicken and another 100ml of water and simmer for 10 minutes more, stirring occasionally, until nicely coated in the sauce. Off the heat, stir in the coriander and two-thirds of the spring onions.

6. In a medium bowl, combine all the ingredients for the blue cheese dressing along with ⅛ teaspoon of salt and mix until combined. Reserve half of this mixture to serve, and dollop spoonfuls of the remainder on top of the chicken mixture. Top evenly with the mozzarella and bake for 15 minutes, until nicely browned and bubbly. Leave to settle for 5 minutes.

7. Stir the remaining third of the spring onions into the celery and spoon half of this over the bake. Serve the remaining pickled celery, blue cheese dressing and lime wedges alongside.`
  },
  {
    id: 182,
    title: "Beets with Charred Spring Onions, Za'atar and Feta Cream",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "4",
    time: "Prep 15 mins + Cook 1 hr 35 mins",
    category: "Salads",
    ingredients: [
      "5–6 small/medium raw beetroots (500g), scrubbed clean",
      "150g spring onions (about 8–10), trimmed, washed well and dried",
      "3½ tbsp olive oil",
      "2 tsp za'atar",
      "10g parsley, picked leaves and soft stems",
      "5g picked mint leaves",
      "salt and black pepper",
      "Feta Cream:",
      "½ lemon, cut into 5 x ¼cm-thick slices, pips removed",
      "120g Greek feta, roughly crumbled",
      "100g crème fraîche",
      "1 garlic clove, peeled and crushed"
    ],
    method: `1. Preheat the oven to 200°C fan.

2. Put the beets into a 30cm × 20cm baking dish with 200ml of water and cover tightly with foil. Bake for 70 minutes, or until a small knife is easily inserted through the centre of one beet. Remove the foil and set aside for about 5 minutes, then, with gloved hands, gently rub away at the skins while the beetroots are still warm (they should easily come off). Cut the peeled beetroot into four wedges each, or six if they are larger. Transfer to a large mixing bowl and set aside.

3. Meanwhile, place a large frying pan over a high heat and ventilate your kitchen well. Toss the spring onions with 1 tablespoon of the oil in a large bowl and, once very hot, add to the pan and weigh them down with a saucepan of similar dimensions. Cook for 3 minutes, until nicely charred on one side, then remove the top pan and use a pair of tongs to flip them over. Weigh them down again and cook for another 3 minutes. Transfer to a board, then add the lemon slices to the frying pan, still on a high heat. Cook for 90 seconds per side (without weighing down) until nicely charred. Transfer to the board. Roughly chop the spring onions and finely chop the lemon slices and set each aside, separately.

4. To make the feta cream, first put the feta and crème fraîche into the small bowl of a food processor and blitz until smooth. Transfer to a bowl and stir in the garlic, charred lemon and a good grind of pepper.

5. In a small bowl, combine the za'atar with 1½ tablespoons of oil.

6. To the beetroot bowl, add the herbs, the remaining tablespoon of oil, a tiny pinch of salt and a generous grind of pepper.

7. Spread the feta mixture on a plate and sprinkle all over with the charred spring onion. Pile the beetroot mixture on top and spoon the za'atar oil all over.`
  },
  {
    id: 183,
    title: "Sweetcorn Nuggets with Hot Sauce",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "Makes 15 nuggets",
    time: "Prep 15 mins + Freeze 1–1.5 hrs + Cook 1 hr 20 mins",
    category: "Snacks",
    ingredients: [
      "40g plain flour",
      "½ tsp baking powder",
      "80g coarse polenta (aka coarse yellow cornmeal)",
      "50g cream cheese",
      "80g Lancashire cheese, finely grated",
      "40g pecorino romano, finely grated",
      "2 garlic cloves, peeled and crushed",
      "1 large egg",
      "15g fresh coriander, roughly chopped",
      "300g frozen sweetcorn kernels, defrosted",
      "1 litre sunflower oil, for deep frying, plus extra for oiling",
      "salt and black pepper",
      "Hot Sauce:",
      "100g mild red chillies, roughly chopped into 2cm lengths (deseeded if you like less heat)",
      "2 garlic cloves, peeled",
      "90ml apple cider vinegar",
      "1 tbsp caster sugar",
      "1 tbsp olive oil"
    ],
    method: `1. Add the flour, baking powder, 20g of the polenta, ½ teaspoon of salt and a good grind of pepper to a large bowl and whisk to combine. To a separate medium bowl add the cream cheese, Lancashire cheese, pecorino, garlic and egg then mix to combine. Stir in the coriander and a generous grind of pepper.

2. Squeeze as much moisture from the sweetcorn as possible. Transfer to a cutting board and roughly chop the kernels, then add the sweetcorn and the cheese mixture to the flour bowl and mix to combine. Set aside for 15 minutes to settle.

3. Using lightly oiled hands, roll the mixture into 35–40g balls to make 15 in total (they will be slightly sticky). Place the remaining 60g of polenta into a separate bowl and roll each ball in it, using your hands to evenly shape each ball and make sure it is nicely coated. Transfer to a parchment-lined baking tray or plate and freeze for 1–1½ hours, until semi-firm but not completely frozen through the middle.

4. Meanwhile, make the hot sauce. Put the chillies, garlic, vinegar, sugar and ½ teaspoon of salt into a small saucepan and place it on a medium-high heat. Bring to a simmer and cook for 3 minutes, then remove from the heat and leave to cool completely. Transfer to a food processor along with the olive oil and 2 tablespoons of water and blitz until completely smooth, scraping down the sides of the bowl as needed. Strain through a sieve set over a bowl, discarding the solids.

5. When ready to fry, heat the sunflower oil in a medium saucepan on a medium-high heat. Test if the oil is hot enough by sprinkling in some polenta — it should sizzle immediately. Fry the nuggets in batches of five, for about 5 minutes per batch, until browned and heated through the centre. Turn down the heat if the nuggets colour too quickly. When ready, use a slotted spoon to transfer to a baking tray lined with kitchen paper.

6. Serve the nuggets warm, with the hot sauce in a bowl alongside.`
  },
  {
    id: 184,
    title: "Cheesy Curried Butter Beans on Toast with Pickled Onion",
    author: "Yotam Ottolenghi",
    book: "OTK: Extra Good Things",
    serves: "2",
    time: "Prep 10 mins + Cook 15 mins",
    category: "Snacks",
    ingredients: [
      "2½ tbsp olive oil",
      "25g fresh ginger, peeled and finely grated",
      "4 garlic cloves, peeled and crushed",
      "½ tsp cumin seeds",
      "1 tsp mild curry powder",
      "¼ tsp chilli flakes",
      "200g jarred butter beans (or tinned butter beans), drained weight",
      "5g fresh coriander, roughly chopped",
      "60ml double cream",
      "100g mature Cheddar, roughly grated",
      "2 large slices of sourdough (or 3 small ones), cut 1½cm thick",
      "salt and black pepper",
      "Pickled Onion:",
      "1 green chilli, thinly sliced into rounds, seeds and all (10g)",
      "½ red onion, peeled and thinly sliced into rounds (60g)",
      "1 tbsp apple cider vinegar"
    ],
    method: `1. Preheat the oven to a high grill setting.

2. Make the pickled onion. Put the green chilli, onion, vinegar and a tiny pinch of salt into a small bowl and mix to combine. Set aside to soften and pickle while you continue with the rest.

3. Heat 1½ tablespoons of the oil in a medium sauté pan on a medium-high heat. Cook the ginger and garlic until lightly golden and fragrant, stirring often, about 2–3 minutes. Add the spices and cook for 30 seconds before stirring in the butter beans, ¼ teaspoon of salt and plenty of black pepper. Remove from the heat and set aside to cool slightly, about 5–10 minutes. Once cool, stir through the coriander, cream and cheese.

4. Place the bread on a small baking tray and grill for 2 minutes. Remove from the oven, flip over and drizzle the untoasted sides with the remaining tablespoon of oil. Top each with the butter bean mixture and return to the oven for 4–5 minutes, or until golden and bubbly.

5. To serve, spoon over half the pickled onion mixture, serving the rest in a bowl alongside.`
  },

  {
    id: 185,
    title: "Roasted Strawberry Victoria Sponge",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "8–10",
    time: "Prep 45 mins + Bake 30 mins + Cool 1 hr 15 mins",
    category: "Cakes",
    ingredients: [
      "Roasted strawberries:",
      "200g strawberries",
      "20g caster sugar",
      "5g flaky sea salt (about 1¼ tsp)",
      "Cake:",
      "245g butter, softened",
      "65g double cream",
      "160g caster sugar",
      "90g whole eggs (about 2)",
      "35g egg yolks (about 3)",
      "1–2 tsp good quality vanilla extract",
      "17g baking powder (about 4 tsp)",
      "245g plain flour",
      "25g whole milk",
      "Whipped cream:",
      "200g double cream",
      "40g crème fraîche",
      "15–20g caster sugar (optional)",
      "Plus:",
      "Icing sugar, to decorate (optional)"
    ],
    method: `1. Preheat the oven to 170°C/150°C fan. Line the tins with baking paper.

2. To make the roasted strawberries, wash the strawberries briefly and halve. If they're small, just leave them whole. Toss with the sugar on a baking tray. Roast for 30–40 minutes until soft, syrupy and slightly shrunken. The strawberries will go a deeper shade of red. You can keep cooking them for up to an hour. Let them cool and move into a container with all the syrup. You can store them in the fridge for 3–5 days.

3. Preheat the oven to 190°C/170°C fan and line the tins. Set aside.

4. To make the cake, cream the soft butter with the salt and sugar for 2 minutes on a medium speed using a stand mixer. This is enough for the butter and sugar to aerate slightly and become a little paler, but not so much that it is whipped. It is better to err on the side of caution — we don't want too much air at this stage!

5. Mix together the cream, whole eggs, egg yolks, vanilla extract and milk. Set aside.

6. Starting with the liquid, alternate adding the liquid and dry ingredients into the creamed butter and sugar, in around three batches, scraping down as necessary. Sprinkle one cake with the 25g sugar. This will be your tin top.

7. Divide the mixture between the two tins, around 475–500g per cake.

8. Bake for 25 minutes, then check if the sponge is golden and bouncy and pulling away from the sides slightly. Bake for an additional 5 minutes if it doesn't look or feel ready. Leave to cool in the tin for 10 minutes, then remove and cool completely on a rack.

9. To make the filling, whip the cream with the unsugared sponge, leaving a 2–3cm border so it doesn't splurge too much, followed by generous dollops of the roasted strawberries and their syrup. You may not need to use it all. As a splurging insurance policy, you can pop your assembled cake in the fridge or freezer to firm up the cream a bit.

10. Spread the cream filling over the unsugared sponge, leaving a 2–3cm border so it doesn't splurge too much, followed by generous dollops of the roasted strawberries and their syrup.

11. Place the sugared sponge on top. Sprinkle with icing sugar, if desired. Serve with any extra roasted strawberry syrup.`
  },

  {
    id: 186,
    title: "Chamomile and Toasted Flour Chiffon Cake",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "6",
    time: "Prep 30 mins + Infuse & Bake 1 hr 10 mins + Cool 1 hr 30 mins",
    category: "Cakes",
    ingredients: [
      "60g whole milk",
      "1 chamomile teabag",
      "20g plain flour, to toast",
      "40g plain flour",
      "160g whole eggs (about 3)",
      "30g vegetable oil",
      "1g flaky sea salt (about ¼ tsp)",
      "20g honey",
      "1 tsp good quality vanilla bean paste or ½ vanilla pod, scraped",
      "40g caster sugar",
      "Dusting:",
      "50g caster sugar",
      "1 chamomile teabag",
      "Honey cream:",
      "200g double cream",
      "25g honey",
      "1g flaky sea salt (about ¼ tsp)",
      "Plus:",
      "Chamomile flowers, to decorate (optional)"
    ],
    method: `1. Preheat the oven to 180°C/160°C fan.

2. Heat the milk until boiling, then add the teabag. Leave to cool completely. Press the teabag to extract as much chamomile flavour as possible. Reweigh the milk and make it up to 60g.

3. Add the 20g of flour into a frying pan and toast over a medium heat. Once it starts colouring, turn the heat down and keep it moving. Cook until dark golden in colour. It will take about 7–8 minutes. Leave to cool completely, then pass the toasted flour through a sieve into a bowl with the remaining flour.

4. Separate the eggs. Whisk the oil into the flour, followed by the chamomile milk. Then add the egg yolks, salt, honey and vanilla.

5. Whisk the egg whites and sugar to a French meringue with medium peaks according to the instructions on page 118. Add 2–3 tablespoons of meringue into the yolk/flour mixture and whisk until combined. Then fold the rest of the meringue into the mixture in thirds, trying not to deflate the mixture too much.

6. Pour the batter into the cake tin, tapping the tin a few times on the counter to burst any large bubbles and to level the batter, and bake for 50–55 minutes — it will be risen and springy. Turn the cake upside down as soon as it comes out of the oven to cool. You may need to balance it on some tins to give it some height!

7. Leave to cool for at least an hour. To demould, carefully run a sharp knife or palette knife around the edge of the tin. Gently push the cake out or lift the tin off.

8. For the dusting, whizz the caster sugar up with the chamomile tea from the teabag, then dust this over the cake. Finish with chamomile flowers, if using.

9. For the honey cream, whip the cream until it is as thick as the honey. Add the honey and salt, then whip until thickened and smooth — don't over-whip it! It should just be 'soft'. Serve dolloping tablespoons, about 30g, with slices of the cake. Leftover cake will last at room temperature in an airtight container for up to 3 days.`
  },

  {
    id: 187,
    title: "Upside-Down Sticky Pear and Walnut Cake",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "6–8",
    time: "Prep 35 mins + Bake 50 mins + Cool 10 mins",
    category: "Cakes",
    ingredients: [
      "Walnuts:",
      "60g walnuts",
      "Goo:",
      "240g soft light brown sugar",
      "80g butter",
      "120g double cream",
      "3g flaky sea salt (about 1 tsp)",
      "Cake:",
      "400g pears (about 2)",
      "100g butter, softened",
      "100g soft dark brown sugar",
      "25g caster sugar",
      "100g whole eggs",
      "90g plain flour",
      "15g buckwheat flour",
      "8g baking powder (about 2 tsp)",
      "½ tsp ground cinnamon",
      "1–2g flaky sea salt (about ½ tsp)",
      "20g toasted walnuts (from above)",
      "45g whole milk",
      "35g double cream",
      "Plus:",
      "Ice cream or pouring cream, to serve"
    ],
    method: `1. Toast the walnuts in a frying pan over a medium heat for 5–8 minutes or for 15–20 minutes in a 200°C/180°C fan oven until toasty and golden. Set 40g aside and roughly chop — you want a mixture of sizes with some halves and larger pieces.

2. To make the goo, in a saucepan combine the sugar and butter. Bring to the boil and bubble for 1–2 minutes until darkened. Whisk in the cream and salt and bubble for 1 more minute until thickened. Reserve half for serving.

3. Line the base of the springform tin with baking paper that extends about 2–3cm up the sides of the tin. This will prevent the liquid from seeping out.

4. Pour the other half of the goo mixture into the tin. Sprinkle over half of the chopped toasted walnuts.

5. Peel, halve and core the pears, then slice them into 0.5cm pieces. Arrange the pears in concentric circles, slightly overlapping, in the tin. Tuck the remaining roughly chopped walnuts into any gaps.

6. Preheat the oven to 190°C/170°C fan.

7. To make the cake in a stand mixer or by hand, cream together the butter and sugars. Add in the eggs, one by one, scraping down the sides of the bowl as you go. Sift together the dry ingredients and beat into the butter with the paddle attachment. Grind the remaining toasted walnuts and stir in. Finally, stir through the milk and double cream.

OR

To mix in the food processor, blitz the walnuts with the caster sugar until finely ground, then add the dark brown sugar and butter and blend until aerated and smooth. Add in the eggs, one by one, scraping down the bowl as you go. Sift together the flours, baking powder, cinnamon and salt, then add to the bowl. Finally, add the milk and double cream.

8. Spread the cake batter evenly over the pears. Bake for 45–50 minutes or until a skewer comes out clean. Leave to cool in the tin for 5–10 minutes. Place a plate underneath, then flip the cake over. Carefully remove the tin and paper. Serve warm with the reserved goo and ice cream or pouring cream. Leftovers should always be reheated!`
  },

  {
    id: 188,
    title: "Steamed Plum Buttermilk Sponge",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "3–4",
    time: "Prep 15 mins + Cook plums 15 mins + Steam 1 hr",
    category: "Dessert",
    ingredients: [
      "Stewed plums:",
      "170g plums",
      "1 bay leaf",
      "1 cinnamon stick",
      "40g caster sugar",
      "10g lemon juice",
      "25g water",
      "Pudding:",
      "Butter, for greasing",
      "Demerara sugar, to dust",
      "60g butter, softened",
      "80g caster sugar",
      "3g flaky sea salt (about 1 tsp)",
      "50g whole eggs (about 1)",
      "110g plain flour",
      "1–2g bicarbonate of soda (about ½ tsp)",
      "3g baking powder (about ¾ tsp)",
      "110g buttermilk",
      "1 tsp good quality vanilla extract",
      "Plus:",
      "Vanilla crème anglaise, to serve"
    ],
    method: `1. For the plums, cut the plums into six, removing the stones. In a small saucepan, combine the bay leaf, cinnamon stick, caster sugar, lemon juice and water. Heat over a medium heat, occasionally stirring until the sugar has dissolved to make a syrup. Add the plums to the saucepan and stir gently to coat them.

2. Bring the mixture to a gentle simmer, reduce the heat to low and cover the saucepan with a lid. Steam for 4–5 minutes. If the plums are still firm, cook for a further 2 minutes. You want the plums to be tender but to hold their shape. Remove the saucepan from the heat and let the plums cool in the syrup for a few minutes.

3. For the pudding, grease the pudding basin with butter and dust with demerara sugar. Strain the plums and put 100g in the base of the basin with 2 tablespoons of the syrup. Save the rest for serving.

4. In a mixing bowl, cream together the butter, sugar and salt until light and fluffy.

5. Beat in the egg. Sift in the flour, bicarbonate of soda and baking powder and fold until just combined. Stir in the buttermilk and vanilla extract until the mixture is smooth.

6. Pour the mixture into the pudding basin, over the plums, cover it with a layer of baking paper and foil and secure with string.

7. Place the pudding basin into a large pot, raised on a trivet (e.g. a tart ring) so it isn't sitting directly on the bottom. Fill with enough water to reach halfway up the sides of the basin. Cover the pot with a lid and bring the water to the boil.

8. Reduce the heat to low and let the pudding steam for 1 hour or until it is firm and cooked through — check it has reached a 97°C internal temperature (just stab a probe thermometer through the foil).

9. Carefully remove the pudding basin from the pot and let it rest for a few minutes before removing the baking paper and foil.

10. Turn out onto a plate. Serve with the additional plums, syrup and some custard.

11. The pudding is best enjoyed immediately. Store leftovers in the fridge for 2–3 days and reheat before eating.`
  },

  {
    id: 189,
    title: "Choconut Tart",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "8",
    time: "Prep 45 mins + Chill 4 hrs + Finish 15 mins",
    category: "Dessert",
    ingredients: [
      "Crust:",
      "130g dark chocolate, chopped",
      "130g toasted coconut flakes",
      "1–2g flaky sea salt (about ¼–½ tsp)",
      "Chocolate crémeux:",
      "100g whole milk",
      "190g double cream",
      "55g egg yolks (about 3)",
      "50g malt syrup",
      "190g milk chocolate, finely chopped",
      "30g butter",
      "1g flaky sea salt (about ¼ tsp)",
      "Plus:",
      "Very dark chocolate (85%+), to grate on top"
    ],
    method: `1. For the crust, melt the chocolate over a bain-marie. Slightly crush the coconut flakes (you need to be able to press them into a tart case without leaving gaps), then stir into the chocolate, followed by the salt. Mix well, then taste, adding salt if required.

2. Put a circle of baking paper on the base of the tart tin to help easily remove the tart later. Press the crust into the tart tin, trying to make sure there are no holes. There should be a fairly robust 2cm-thick crust on the edges.

3. Chill completely in the fridge or freezer. Before proceeding to the next step, check for gaps and fill in with extra melted chocolate, if required.

4. To make the crémeux, first make a crème anglaise. Heat together the milk and cream in a saucepan until simmering. Meanwhile, whisk the egg yolks with the malt syrup. Carefully pour one-third of the milk/cream over the egg yolks whilst whisking to temper the eggs. Pour this back into the saucepan and stir over a low heat until it thickens; it should read around 82°C on a probe thermometer and should coat the back of a spoon or spatula when it is lifted out of the mixture.

5. Pour the custard through a sieve over the finely chopped milk chocolate, butter and salt. Leave for 1 minute and then whisk until smooth. Pour this into the prepared tart case.

6. Leave to chill completely, at least 4–6 hours.

7. To finish, grate very dark chocolate on top using a fine grater. Store in the fridge and serve in thick slices. This will keep well in the fridge for 3 days, if it lasts that long.`
  },

  {
    id: 190,
    title: "Leek and Mustard Tart",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "6",
    time: "Prep 20 mins + Rest 1 hr 20 mins + Blind bake 1 hr + Fill & Bake 40 mins + Cool 1 hr",
    category: "Baking",
    ingredients: [
      "Tart case:",
      "½ x recipe rough puff pastry (or savoury shortcrust pastry)",
      "Egg wash",
      "Savoury custard:",
      "65g double cream",
      "65g crème fraîche",
      "65g whole milk",
      "110g whole eggs (about 2)",
      "2 tbsp Dijon mustard",
      "Filling:",
      "600g leeks",
      "3 garlic cloves",
      "40g butter",
      "2 bay leaves",
      "Parmesan rind (optional)",
      "½ vegetable stock cube or 1 tsp vegetable stock paste",
      "A grating of nutmeg",
      "50g grated hard cheese, such as Gruyere or Cheddar"
    ],
    method: `1. For the tart case, roll out the pastry using firm strokes of the rolling pin, turning it a quarter turn between each roll to keep it in an even shape. Roll it to about 2–3mm.

2. Line your tart tin. Roll the pastry up onto the rolling pin and drape over the case. Tuck carefully into the corners and press into the sides. Go over it several times with floured fingers if you need to — it's got to be super-tight to the tin. Trim the overhang with scissors so it only has 2cm left. Dock with a fork all over — sides and all. Chill in the fridge for 1 hour or the freezer for 30 minutes.

3. To blind bake, preheat the oven to 200°C/180°C fan. Press foil into the tart, ensuring it is tight to the edges (foil gets into the edges best, but please note foil does not work for sweet pastry, it will stick, but it works fabulously for flaky pastry). Pack with raw rice or baking beans. Bake the case for 30 minutes until it looks very dry when you peek inside. Remove the rice/beans and bake for another 20–30 minutes until golden brown and fully baked. Brush the baked case with egg wash (fill in all the docked holes!) and return to the oven until magnificent looking — about 10 minutes.

4. For the savoury custard, blitz all the ingredients together and pass through a sieve. Season with black pepper and salt. If you like it more tangy, add more mustard.

5. For the filling, wash the leeks and cut the thick green part off. Slice into thin rounds and reweigh — you should have around 400g. Slice the garlic thinly or grate finely. Heat the butter in a pan until foaming, then add the leeks, garlic, bay leaves and Parmesan rind, if using. Sauté over a medium heat for 15 minutes until wilted. Add the crumbled stock cube or paste and nutmeg. Taste and check if it needs salt — add as required.

6. To assemble the tart, put all of the leeks into the tart case, removing the rind, if using, and bay leaves, then pour in the custard. Sprinkle the cheese on top.

7. Bake at 190°C/170°C fan oven until the internal temperature reaches 73°C. Start checking around 20 minutes in, but it could take up to 40 minutes. Check in a few spots — it's OK if the middle is still a bit gooey or not quite up to temperature as carryover cooking will take care of that, trust me.

8. Wait for 1 hour before cutting or chill overnight, then reheat the slices before serving — 10 minutes in a 180°C/160°C fan oven should do it. If desired, trim the crust with a sharp knife. Any leftovers can be kept in the fridge for 3 days and reheated.`
  },

  {
    id: 191,
    title: "Festive Buns",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "9 buns",
    time: "Prep 30 mins + Bulk ferment 1 hr 30 mins + Shape & Proof 2 hrs + Bake 20 mins",
    category: "Breads",
    ingredients: [
      "Tangzhong:",
      "20g plain flour",
      "100g water",
      "Dough:",
      "85g golden raisins",
      "100g white chocolate",
      "25g whole milk",
      "20g honey",
      "50g whole eggs (about 1)",
      "200g strong bread flour",
      "4g dry yeast (about 1½ tsp)",
      "4g fine salt (about ¾ tsp)",
      "10g caster sugar",
      "1 vanilla pod, scraped, or 2 tsp good quality vanilla extract",
      "Zest of 1 orange",
      "60g butter, softened",
      "Egg wash",
      "Glaze:",
      "60g orange juice",
      "60g caster sugar",
      "Plus:",
      "Ground pistachios, to decorate"
    ],
    method: `1. To make the tangzhong, off the heat, whisk the flour and water together.

2. Cook over a medium heat, whisking/stirring all the time, until it thickens. It will be very thick. Take off the heat and move it into the bowl of a stand mixer, leaving it to cool slightly. Too hot and you risk harming the yeast, so if you can comfortably touch it, that is good.

3. Soak the raisins by covering in boiling water for 10 minutes, then drain before using. Chop the chocolate into 1cm pieces.

4. In the bowl of a stand mixer, add the milk, honey and egg on top of the warm tangzhong, followed by the dry ingredients, vanilla seeds and zest. Mix according to the instructions on page 123.

5. Once full gluten development is reached (this is when you can pull a thin, almost translucent layer with the dough), add the raisins and chocolate and mix for 1–2 minutes until well combined.

6. Remove from the bowl and 'round' it a few times on the benchtop so it has a smooth surface, then transfer to a clean bowl. Leave to rest/rise in a bowl, covered, for 1 hour or until puffy and doubled.

7. Divide into 9 x 70g pieces and shape into rounds with the curve of your hand — this can be tricky because there is so much filling, but just persevere! Nestle into the tin. Cover and proof for 1–1½ hours or until very puffy.

8. Preheat the oven to 195°C/175°C fan. Gently brush the buns with egg wash and then bake for 16–20 minutes or until golden and the internal dough temperature reading around 90°C.

9. Whilst the buns are baking, prepare the glaze. Heat the orange juice and sugar together until bubbling and then leave to cool.

10. Brush the warm buns with the glaze and sprinkle the ground pistachios on top. The buns can be stored in an airtight container at room temperature for 3 days.`
  },

  {
    id: 192,
    title: "Earl Grey Scones",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "5–6 scones",
    time: "Prep 10 mins + Cut & Rest 30 mins + Bake 15 mins + Cool 20 mins",
    category: "Breads",
    ingredients: [
      "220g plain flour",
      "6g Earl Grey, finely ground (about 2 teabags)",
      "30g caster sugar",
      "16g baking powder (about 4 tsp)",
      "2g fine salt (about ½ tsp)",
      "75g butter, cold",
      "130g crème fraîche",
      "Egg wash",
      "Plus:",
      "Crème fraîche",
      "Raspberry rhubarb jam",
      "Stewed plums"
    ],
    method: `1. Line a baking tray with baking paper.

2. In a large mixing bowl, whisk together the plain flour, Earl Grey, caster sugar, baking powder and salt until well combined.

3. Cut the cold butter into small, 1–2cm pieces, then rub into the flour mixture using your fingertips until it resembles coarse breadcrumbs, about 5 minutes.

4. Add the crème fraîche to the mixture and stir until just combined. You can use a round-bladed knife to cut through the dough to stir it together.

5. Lightly dust a clean surface with flour and transfer the dough onto it. Knead the dough gently by folding it over on itself several times until it is smooth and no dry bits remain, about 1 minute or so. Then, using a rolling pin or your palms, flatten it into a 2.5cm thick dough. You want to make sure the dough is evenly combined and there are no dry bits or areas where the dough isn't in one piece, otherwise it will split open during baking.

6. Using a 6.5cm round or fluted cutter, cut out scones decisively from the dough and place them upside down on the prepared baking tray. You can re-roll the scraps. They often turn out a bit oddly shaped but are still very delicious.

7. Rest the scones for about 20 minutes whilst you preheat the oven to 220°C/200°C fan.

8. Brush the tops of the scones with a little egg wash and bake in the preheated oven for 12–14 minutes or until they are golden brown. They should be towering.

9. Once baked, remove the scones from the oven and transfer them onto a wire rack to cool. Serve with crème fraîche, jam and plums.

10. Store for 2 days in an airtight container, though you will lose crispness.`
  },

  {
    id: 193,
    title: "Flaky Cheese and Pickle Scones",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "6 large scones",
    time: "Prep 20 mins + Rest 15–45 mins + Bake 25 mins + Cool 20 mins",
    category: "Breads",
    ingredients: [
      "210g plain flour",
      "30g dark rye flour",
      "10g baking powder (about 2½ tsp)",
      "4g flaky sea salt (about 1⅛ tsp)",
      "2g black pepper (about 1 tsp)",
      "100g mature Cheddar cheese, grated",
      "110g butter, very cold",
      "75g pickled gherkins, drained and chopped",
      "120g buttermilk",
      "Egg wash"
    ],
    method: `1. Get everything cold. And I mean cold. If you have time, put your dry ingredients in the freezer for 20 minutes before mixing. Your butter must be fridge-cold and firm to the touch.

2. Add all the dry ingredients into a bowl, plus half the grated Cheddar cheese.

3. Cut the butter into 2cm cubes. Using the paddle attachment or your fingertips, work the cold butter into the dry ingredients, along with the chopped gherkins for about 30 seconds. Only go so far that the butter is in irregular-sized pieces. You need some larger bits of butter to get the layers later.

4. Now, add the buttermilk in a steady stream and mix until it is looking just hydrated — there can still be dry bits.

5. Tip onto a clean surface and push together, scraping all the dry bits into the middle.

6. Roll to approximately 40cm long, sprinkle over half of the leftover cheese and perform a single fold — that's when you bring the top down two-thirds and then the bottom over the middle third, like a business letter!

7. Turn 90 degrees and roll to 40cm long, then sprinkle over the rest of the cheese and perform another single fold. Use a knife or a bench scraper to cut the folded edge — this will give you the best layers possible.

8. Pat the dough into a rectangle around 2.5–3cm high. Trim the edges (you can bake these as snack scraps!) and pat down slightly to get the dough back into proportion. Cut into six large squares. Place on a baking tray lined with baking paper and put into the freezer for 15 minutes or the fridge for 45 minutes.

9. Preheat the oven to 220°C/200°C fan.

10. Gently brush the tops of the scones with egg wash, if desired. Bake for 12–15 minutes (watch the colour), then turn the oven down to 190°C/170°C fan and continue cooking for 5–10 minutes until the scones are golden and well baked. Transfer to a cooling rack to cool, then serve warm.`
  },

  {
    id: 194,
    title: "Miso Walnut Double-Thick Chocolate-Chip Cookies",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "8 large cookies",
    time: "Prep 30 mins + Bake 20 mins + Cool 20 mins",
    category: "Baking",
    ingredients: [
      "Miso walnuts:",
      "50g mirin rice wine",
      "40g caster sugar",
      "50g white miso",
      "100g walnuts, toasted",
      "Cookies:",
      "90g butter, softened",
      "80g soft light brown sugar",
      "80g caster sugar",
      "50g whole eggs (about 1)",
      "220g plain flour",
      "3g bicarbonate of soda (about ½ tsp)",
      "4g flaky sea salt (about 1⅛ tsp), plus a sprinkle on top",
      "260g dark chocolate, chopped"
    ],
    method: `1. To make the miso walnuts, heat together the rice wine, caster sugar and white miso over a medium heat. When boiling, add the toasted walnuts and mix together, cooking for 2 minutes more over a low heat until thickened. Remove from the pan and leave to cool completely before using.

2. To make the cookies, cream the butter with the sugars until well combined but not aerated — it should look a little fluffy.

3. Add in the egg, scraping down as needed to make sure it's evenly combined. Sift the dry ingredients together, then fold through the emulsified butter/egg mixture. Add the walnuts and stir through to break them up a bit before mixing in the chocolate.

4. Form into loose 180g balls, keeping them looking and feeling airy!

5. At this stage you can chill the dough overnight if you like, or you can bake right away. I didn't notice a super significant difference.

6. Preheat the oven to 190°C/170°C fan. Line a large, flat baking tray with baking paper.

7. Spread the balls of dough on the baking tray. Bake for 18 minutes (though you could do 16 minutes or up to 20 minutes to suit your taste!). Sprinkle a little extra salt on top, if desired, then leave to cool completely on a cooling rack. Ideally enjoy whilst still a little bit warm, but they are just as good completely cooled! The texture will change from gooey to more firm.`
  },

  {
    id: 195,
    title: "Caramel Poached Oranges with Sabayon and Langues de Chat",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "4",
    time: "Prep 30 mins + Make langues de chat 20 mins + Make sabayon 15 mins + Assemble 10 mins",
    category: "Dessert",
    ingredients: [
      "Caramel poached oranges:",
      "500g oranges or mandarins",
      "200g caster sugar",
      "110g water",
      "75g sweet wine aperitif or sweet wine (such as Lillet)",
      "Langues de chat:",
      "40g butter, softened",
      "55g icing sugar",
      "Zest of ½ orange (optional)",
      "30g egg whites (about 1)",
      "45g plain flour",
      "10g cornflour",
      "Pinch of flaky sea salt",
      "Sabayon:",
      "45–50g egg yolks (about 3)",
      "30g caster sugar",
      "75g sweet wine aperitif or sweet wine (such as Lillet)",
      "Pinch of fine salt",
      "Plus:",
      "Toasted almonds, to decorate"
    ],
    method: `1. To prepare the oranges, remove the skin and pith and slice into 1cm rounds. Set aside.

2. To make the poaching syrup, put the sugar in a pan with 60g of the water and stir until it is all dissolved. If the sugar grains are on the pan's edge, use a pastry brush dipped in water to remove them or it can cause the mixture to crystallise when heating. Alternatively, place a lid on the pan for the first 3 minutes of heating. Heat the sugar/water over a high heat until you get a dark caramel, about 5–8 minutes.

3. Once the mixture is a dark golden, turn off the heat and add the remaining 50g water and the sweet wine, bit by bit — it will splutter, split and seize! Just add little bits at a time and, if it doesn't all dissolve, heat gently whilst whisking. Bring the liquid back to the boil, then add your fruit. Simmer for 1 minute, then pour into a heatproof container to cool completely. The oranges can be made 3 days in advance, kept in the fridge.

4. For the langues de chat, by hand or in a stand mixer, mix the butter and icing sugar together until well combined, as well as the zest, if using. Add the egg white, little by little — it can be a bit hard to combine, so do it slowly. If you add too much and it splits apart, you can warm up the bowl slightly, then beat it until it comes together. Finally, stir through the dry ingredients.

5. Preheat the oven to 190°C/170°C fan. Pipe long thin biscuits onto baking paper, then bake for 5–7 minutes or until just turning golden at the edges. Leave to cool on the tray. The biscuits can be made in advance and kept in an airtight container for 3 days.

6. For the sabayon, whisk the egg yolks with the sugar over a bain-marie over a medium-high heat until frothy. Once a foam begins to form, whisk in the sweet wine and salt and keep whisking until it is thick and can hold its own shape, about 10 minutes. As soon as it is ready, remove from the heat so it does not overcook. The sabayon should be used immediately whilst warm.

7. To serve, spoon the caramel oranges into individual bowls/dishes — a coupe shape works well — with a spoonful of caramel syrup. Spoon the sabayon on top. If desired, prepare the dessert in heatproof bowls, then grill for 30 seconds–1 minute until the sabayon is browned in spots. Decorate with toasted flaked almonds. Serve with the langues de chat. This dessert can also be chilled and served cold — the sabayon will set into a very light mousse.`
  },

  {
    id: 196,
    title: "Blonde Rice Pudding with Pears and Hazelnuts",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "4",
    time: "Prep 1 hr (toast choc & roast hazelnuts) + Poach pears 45 mins + Cook rice pudding 30 mins",
    category: "Dessert",
    ingredients: [
      "Blonde white chocolate:",
      "200g white chocolate",
      "Poached pears:",
      "200g caster sugar",
      "400g water, white wine or brewed chamomile tea, or a mixture",
      "Lemon peels, pink peppercorns, green cardamom pods, vanilla pods (flavourings of choice)",
      "2 Cornice pears",
      "20g lemon juice",
      "Rice pudding:",
      "700g whole milk",
      "100g double cream",
      "80g caster sugar",
      "1 vanilla pod, scraped",
      "120g pudding rice",
      "Pinch of flaky sea salt",
      "30g egg yolks (about 2)",
      "100g blonde white chocolate (from above)",
      "Plus:",
      "75g blanched hazelnuts, to serve"
    ],
    method: `1. To make the blonde white chocolate, preheat the oven to 140°C/120°C fan.

2. Break up the chocolate and put in a baking dish. Bake, stirring every 10 minutes, until golden. It will seem lumpy at first but persevere! It will take around 1 hour of regular stirring. Once it reaches a pale golden, remove it from the oven and leave to cool completely on the tray. You can break it up into pieces and store in an airtight container for 2 weeks.

3. Turn the oven temperature up to 220°C/200°C fan, then roast the hazelnuts for about 10 minutes, or until well toasted and dark brown. Roughly chop, once cool.

4. To make the poached pears, first prepare your poaching liquid. Heat the sugar, your chosen liquid and your flavourings of choice in a pan large enough to immerse the pears fully. Bring to a simmer.

5. Peel your pears and add to the poaching liquid with the lemon juice. Ensure the liquid stays at a very gentle simmer — if the pears are bobbing around, you can put some baking paper on top (a cartouche) to keep them immersed fully. Poach for around 45 minutes — check after this point and see if you can easily pierce the pear with the tip of a knife. If not, keep poaching. Try not to let the pears get mushy.

6. Take off the heat and leave to cool in the syrup. If you are poaching and the pears accidentally get a bit too soft, remove from the syrup to cool separately. Store the poached pears for up to a week in the fridge.

7. To make the rice pudding, heat the milk, double cream, sugar and scraped vanilla seeds together gently — bring to a gentle simmer to begin infusing.

8. Meanwhile, bring a pan of water to the boil. When rapidly boiling, add the rice and cook for 2 minutes (up to 3 minutes for an extra tender final pudding), boiling hard. Drain the rice and add to the simmering milk and stir.

9. One way to follow the progress of your rice pudding is to monitor the reduction in weight. To do this, note down the weight of the rice/milk mixture, then multiply by 0.8 to get the desired final weight.

10. Bring to the boil whilst whisking and then lower to simmering — 93–94°C. Cook for 30 minutes, whisking vigorously every 10 minutes to help it cook evenly and release the starch. Try not to let it boil.

11. After 30 minutes have passed, check how tender the rice is — it should be very tender and perfectly cooked, if not, cook for another few minutes. When you are satisfied with the texture, turn off the heat and whisk for about 1 minute to help release the starch.

12. Check the weight of the mixture — it should have reduced by about 20% and approximately match the desired weight you noted down earlier. It should still look quite loose and 'wave' when you shake the pan. Check the temperature of the rice — it should be about 72–75°C after whisking.

13. Add a pinch of salt and the yolks then whisk until totally incorporated and slightly thickened. Cut the blonde white chocolate into small pieces and stir through. Check the seasoning, adjusting as needed. Serve with the sliced and cored poached pears and toasted hazelnuts.`
  },

  {
    id: 197,
    title: "Jam Ripple Parfait",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "6",
    time: "Prep 25 mins + Freeze 3 hrs",
    category: "Dessert",
    ingredients: [
      "1–2 vanilla pods, scraped, or 1 tbsp good quality vanilla bean paste",
      "90g egg yolks (about 6)",
      "50g caster sugar",
      "25g honey",
      "15g water",
      "265g double cream",
      "150g good quality jam, or homemade (e.g. raspberry rhubarb jam)"
    ],
    method: `1. Split your vanilla pods, if using, scrape out the seeds and set aside.

2. To make the parfait, whisk your egg yolks on a high speed until they are very fluffy — at least 5–8 minutes. They should be pale and voluminous. You can't overmix.

3. Add the sugar, honey and water to a saucepan along with the scraped vanilla pods. Stir to make sure all the sugar is dissolved.

4. Heat the sugar syrup until it reaches 118°C. To avoid crystallisation, for the first 1–2 minutes as it's heating up, I like to add a lid. This means any random sugar crystals will be dissolved in the steamy environment.

5. Change the mixer speed to low. In a steady, thin stream, pour the sugar syrup down the edge of the bowl, avoiding the whisk so it doesn't splash. Also, be careful the vanilla pods don't fall in. You need to do this step quite slowly so as not to accidentally pool the syrup at the bottom of the bowl.

6. Turn the mixer back to high speed and whisk until cool — the mixture should be thick and fluffy. Around 10 minutes should be plenty.

7. Meanwhile, whip the cream and scraped vanilla seeds or vanilla paste until very soft peaks are reached.

8. Fold together the two mixtures — you should start by adding a third of the pâté à bombe into the cream and ensuring it's fully combined before adding the rest in.

9. Now it's time to build your ice cream! Start by putting around 100g of parfait into the loaf tin followed by a drizzle of the jam. Continue layering it up until you reach the top. Finish with a few spoonfuls of jam and stir slightly.

10. Freeze until totally firm, at least 3 hours. Let it stand for 5–10 minutes out of the freezer before scooping with a hot ice cream scoop. Parfait lasts in the freezer for 3 months, covered.`
  },

  {
    id: 198,
    title: "Ultimate Chocolate Cake",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "8",
    time: "Prep 20 mins + Bake 30 mins + Cool 30 mins + Buttercream & assemble 1 hr + Chill 30 mins + Decorate 30 mins",
    category: "Cakes",
    ingredients: [
      "Cake:",
      "90g butter, melted",
      "90g vegetable oil",
      "105g soft light brown sugar",
      "165g caster sugar",
      "90g whole eggs (about 1½)",
      "75g strong brewed coffee (warm or room temperature)",
      "3g flaky sea salt (about 1 tsp)",
      "210g plain flour",
      "50g cocoa powder",
      "3g bicarbonate of soda (about ½ tsp)",
      "6g baking powder (about 1½ tsp)",
      "210g sour cream, yoghurt or crème fraîche",
      "Chocolate buttercream:",
      "90g soft light brown sugar",
      "300g double cream",
      "300g dark chocolate",
      "350g butter, softened",
      "60g cocoa powder",
      "6g flaky sea salt (about 1¾ tsp, optional)",
      "Plus:",
      "180g dark chocolate bar, for shavings or curls"
    ],
    method: `1. Preheat the oven to 190°C/170°C fan and line the three tins with baking paper.

2. For the cake, whisk together the melted butter and oil. Whisk in the sugars followed by the eggs, coffee and salt. Sift in the flour, cocoa powder and raising agents and finally whisk in the sour cream (or whatever you are using) until combined and no streaks remain.

3. Divide amongst the cake tins, about 350g per tin, and smooth out slightly. Bake for 20–25 minutes. Check to see if the cakes are baked — they should be risen and firm with no wobble, but still tender. You can prod with a toothpick — there shouldn't be liquid but a few crumbs are fine, good, even! If not, bake for another 5 minutes and check. Overbaked chocolate cake is a tragedy so be careful to check this and err on the side of 'just' baked.

4. Leave to cool for 10 minutes in the tins, then turn out and cool completely on a cooling rack. Wrap and transfer to either the fridge overnight or the freezer. It is essential the sponges are very cold or they won't cut well.

5. Make the chocolate buttercream according to the marble cake with chocolate frosting instructions on page 144.

6. To assemble, slice each cake into three layers. Remember, they must be chilled! Semi-frozen, even. A large serrated knife is your friend here.

7. Start by placing one layer of chocolate sponge on a cake stand or serving platter. Spread a layer of chocolate buttercream on top of the sponge. Repeat this process, alternating between layers of sponge and buttercream, until you have used all nine layers.

8. Wrap the assembled cake with acetate or baking paper and chill it in the freezer for about 30 minutes. This will help to firm up the cake and make it easier to handle.

9. Remove the cake from the freezer and carefully remove the acetate or baking paper. Using a spatula or offset knife, coat the outside of the cake with a layer of chocolate buttercream. Because the cake is cold, it may set quickly.

10. Make chocolate curls or shavings by dragging a knife along a thick chocolate bar. Be careful! And go slow!

11. Once the cake is coated in buttercream, finish with the additional chocolate shavings. The cake can be made 1–2 days in advance and leftovers keep well for 5 days in the fridge.`
  },

  {
    id: 199,
    title: "Salted Vanilla and Pistachio Layer Cake with Lemon Syrup",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "12",
    time: "Make sponge 1 hr + Fillings & syrup 1 hr 30 mins + Assemble 30 mins + Chill overnight + Buttercream & decorate 1 hr",
    category: "Cakes",
    ingredients: [
      "1 x deep 20cm genoise sponge (see page 131)",
      "Vanilla custard:",
      "260g whole milk",
      "1 vanilla pod, scraped, or 2 tsp good quality vanilla bean paste",
      "50g caster sugar",
      "60g egg yolks (about 3) or whole egg (about 1)",
      "20g cornflour",
      "20g butter, cold",
      "150g double cream, whipped",
      "Pistachio mousseline cream:",
      "100g whole milk",
      "30g caster sugar",
      "55g whole egg (about 1)",
      "75g pistachio paste",
      "15g cornflour",
      "140g butter, softened",
      "Crystallised pistachios (makes more than needed):",
      "20g water",
      "75g caster sugar",
      "100g shelled pistachios",
      "Vanilla and lemon syrup:",
      "Zest of 2 lemons, in strips",
      "2 spent vanilla pods",
      "75g water",
      "75g caster sugar",
      "Salted vanilla buttercream:",
      "90g egg whites",
      "1 tbsp good quality vanilla extract",
      "120g caster sugar",
      "250g butter, softened",
      "4g flaky sea salt (about 1⅛ tsp — start with less if nervous)"
    ],
    method: `1. For the vanilla custard, make according to the instructions for the pastry cream on page 338. Once cool, whisk on a medium speed for 1–2 minutes to loosen until smooth. In a separate bowl, whip the cream till thick and can hold a peak (but not stiff!), then fold the mixtures together in two to three additions.

2. For the pistachio mousseline cream, heat the milk and half the sugar on the stovetop until simmering. Whisk the egg with the pistachio paste, cornflour and the rest of the sugar. Once the milk mixture is bubbling, pour a little over the paste mix to temper then add in the rest and return the whole mixture to the stovetop. Cook — whisking all the time — until the mixture is very thick. Pour into a clean container, cover and chill completely.

3. Once cool, whisk on a medium speed for 1–2 minutes to loosen. Once it is smooth, start adding the softened butter. Whisk on a low-medium speed until ultra-lush and smooth, around 1–2 minutes. If it splits, warm using a blow torch or warm briefly over a bain-marie and whisk.

4. For the crystallised pistachios, mix together the water and sugar in a small saucepan. Cover with a lid and heat until boiling (this helps prevent early crystallisation), then remove the lid and cook until 145°C — the syrup will be very thick and viscous. Turn off the heat and add in your pistachios. Stir vigorously. At first, it will just look sticky, but eventually, as you keep stirring, the sugar crystals will form on the nuts. Keep stirring until all the sugar has crystallised. Pour into a clean, heatproof container and cool. Store for 1 month in an airtight container.

5. For the syrup, heat all the ingredients together until boiling, then leave to cool.

6. To assemble, line the cake tin with acetate and baking paper at the base. Cut the genoise sponge into three equal layers. Place one sponge into the base of the tin and douse with syrup, about 2–3 tablespoons, using a pastry brush. Spread half the pistachio mousseline on top, going all the way to the edges. Follow with half of the custard. Repeat with the next sponge layer.

7. To finish, soak the final sponge with syrup, then flip over and place on top. Leave the cake to chill overnight and allow the flavours to meld together.

8. To make the buttercream, whisk the egg whites, vanilla and sugar together in the bowl of your stand mixer. Heat over a bain-marie until you can no longer feel the grittiness from the sugar and it has reached around 70°C. Whisk on a high speed until the mixture has made a thick, fluffy meringue and is cool to the touch, about 10 minutes. Add the butter in, bit by bit, until smooth, about 2–3 minutes. It will split. Don't panic. Keep going. If the mixture still looks split, see All About Fat on page 64.

9. When it's smooth, finally add salt to taste. I add the salt at the end because I want there to be crunchy salt crystals in the buttercream. For extra smooth buttercream, change to the paddle attachment and beat on a low speed for 10 minutes. Buttercream can be made in advance and kept at room temperature for 24 hours or for 1 week, well-wrapped, in the fridge. It needs to be rewhipped for 5–10 minutes before using.

10. Remove the tin, baking paper and acetate from the cake. Flip it upside down (the bottom is always flatter!), then coat the cake with a thin layer of buttercream, using an offset spatula to smooth it out. As the cake is cold, it might set slightly. Apply a second, thicker layer to get a smooth finish. You can also use a flat dough scraper to smooth out the sides. Finish with crystallised pistachios.

11. The cake can be made 1–2 days in advance and lasts well for 3–4 days in the fridge.`
  },

  {
    id: 200,
    title: "Fancy Rhubarb Tart",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "6–8",
    time: "Day 1: Poach rhubarb overnight 12 hrs. Day 2: Make compote 20 mins + Make & bake pastry case 1 hr 40 mins + Mix frangipane 15 mins + Make & bake 1 hr + Decorate 20 mins",
    category: "Dessert",
    ingredients: [
      "Tart:",
      "1 x recipe tart pastry or rich tart pastry (see page 119)",
      "Fancy rhubarb strips:",
      "200g pink rhubarb, cleaned but left whole (cut the ends off)",
      "30g caster sugar",
      "Enough water to cover",
      "Rhubarb compote:",
      "200g pink rhubarb, cut into chunks",
      "50g caster sugar",
      "30g water",
      "Frangipane:",
      "90g butter, chilled",
      "90g caster sugar",
      "100g whole eggs (about 2)",
      "55g ground pistachios",
      "20g plain flour",
      "3g fine salt (about ½ tsp)",
      "Plus:",
      "Melted apricot jam or a little simple syrup, to glaze (optional)"
    ],
    method: `1. To make the fancy rhubarb strips, preheat the oven to 180°C/160°C fan.

2. Add the rhubarb and sugar into a long baking dish. You want to keep the rhubarb in long pieces so you can cut long, elegant strips later. Pour over just enough water to submerge the rhubarb. Cover with foil to avoid colouring in the oven.

3. Bake the rhubarb for 15 minutes, then check every 2–3 minutes until you can just pierce it with a sharp knife. We need to be able to cut this into strips later, so it is imperative that you don't overcook it.

4. Remove from the oven and leave overnight in the fridge to cool. The pinker the rhubarb, the pinker it will be after a night in the fridge as the colours are dispersed.

5. To make the rhubarb compote, heat all the ingredients in a pan over a low heat until the rhubarb is totally broken down. Check for sweetness — if it's too sweet for you, add some lemon juice! If it isn't sweet enough, add a little more sugar and ensure it's dissolved. No exact science here, I'm afraid.

6. To make the frangipane, follow the instructions on page 339.

7. Preheat the oven to 190°C/170°C fan.

8. To line the tart, roll out the soft tart pastry in between two sheets of baking paper until it's around 3mm thick. Line and blind bake according to the instructions on page 121 until dry and light golden, about 25 minutes. Leave to cool.

9. Reduce the oven temperature to 180°C/160°C fan. Once cool, spread half the frangipane in the tart case, then spoon over the rhubarb compote, followed by the rest of the frangipane. Smooth the top. Bake for 40–50 minutes until golden. Leave to cool.

10. To finish, take your fancy rhubarb and cut lengthways into thin strips. You can follow the natural ridges of the rhubarb. Use a sharp knife! A small knife works better than a big one. Lay the strips out on a chopping board and, using a pastry cutter (measure against your tart), cut to the perfect size.

11. Carefully lay the strips over your finished tart. If desired, glaze with melted apricot jam or a little simple syrup.

12. Store leftovers well-wrapped in the fridge for 2–3 days. Bring to room temperature before enjoying.`
  },

  {
    id: 201,
    title: "Sorbets: Hibiscus and Watermelon / Pear, White Wine and Ginger",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "900g each sorbet",
    time: "Make base 30 mins + Freeze 4 hrs",
    category: "Dessert",
    ingredients: [
      "Hibiscus and watermelon sorbet:",
      "12g dried hibiscus flowers",
      "200g water",
      "200g watermelon flesh",
      "1g caster sugar",
      "35g lemon or lime juice",
      "1g flaky sea salt (about ¼ tsp)",
      "Pear, white wine and ginger sorbet:",
      "240g dry white wine",
      "100g caster sugar",
      "100g fresh ginger, peeled and grated",
      "40g lemon juice",
      "1g flaky sea salt (about ¼ tsp)",
      "Pears — weight after removing skin and core"
    ],
    method: `Hibiscus and watermelon sorbet:
1. Boil the water and add the hibiscus flowers. Leave to infuse for 15 minutes. Pass through a sieve, then blend with the watermelon, caster sugar, citrus juice and salt until smooth. Pass through a sieve. Pour into a clean container, cover and leave to freeze for at least 4 hours or overnight. The next day, break up the sorbet base and blend in a food processor until smooth. Serve immediately in scoops. You may need to re-blend after 24–36 hours for the best texture.

Pear, white wine and ginger sorbet:
2. Chop the pears into 3–4cm chunks, then simmer in the wine and sugar until soft, about 15 minutes. Use a lid to prevent excess evaporation. Add in the grated ginger, lemon juice and salt. Leave to cool completely, then blend until smooth and pass through a sieve. Pour into a clean container, cover and leave to freeze for at least 4 hours or overnight. The next day, break up the sorbet base and blend in a food processor until smooth. Serve immediately in scoops. You may need to re-blend after 24–36 hours for the best texture.

Keep in a covered container in the freezer for up to 3 months.`
  },

  {
    id: 202,
    title: "3-Day Focaccia",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "1 large or 2 small loaves",
    time: "Day 1: 5 mins. Day 2: 13 hrs. Day 3: 3 hrs",
    category: "Breads",
    ingredients: [
      "Poolish:",
      "110g strong bread flour",
      "Pinch of dry yeast",
      "110g water",
      "Dough part I:",
      "550g strong bread flour",
      "385g water",
      "2g dry yeast (about ⅔ tsp)",
      "Dough part II:",
      "13g fine salt (about 2 tsp)",
      "50g water",
      "100–150g olive oil",
      "Slow-roast tomatoes:",
      "350g cherry tomatoes",
      "1–2 tbsp olive oil",
      "Plus:",
      "Olive oil",
      "Few sprigs of rosemary",
      "Flaky sea salt"
    ],
    method: `Day 1
1. Mix the flour, yeast and water together to make a poolish. Cover and leave the poolish for 12 hours.

2. After 12 hours, it should be bubbly and 'ripe', aka ready to use. You can check it's well aerated by seeing if it floats in water.

Day 2
1. Mix the poolish, flour, water and yeast together until it forms a rough dough. It will look shaggy and ugly. Cover and leave to autolyse for 30 minutes.

2. Dissolve the salt in the water and then mix this into the dough — squeeze it in with your hands until combined. Rest for 30 minutes, keeping it covered. Now add 1–2 tablespoons of the olive oil, coat your hands and stretch and fold the dough — pick the dough up from the middle, stretching it, then folding it over itself gently. Repeat this four to five times until smooth. Cover and leave for 1 hour.

3. Add 1–2 tablespoons of olive oil and stretch and fold the dough — it should be quite puffy at this stage. I call it a puppy's belly!

4. Cover and leave for 1 hour — it should be getting puffy and big each time you leave it.

5. Check the gluten development. It should be stronger but may not be fully developed (e.g. the dough tears). If needed, add more olive oil and stretch the dough.

6. After 30 minutes, check the gluten development again — you should be able to make a thin stretchy windowpane. If it is well developed, you can move it into an oiled tub and put into the fridge. Keep it covered so it doesn't dry out.

7. After an hour, check and de-gas the dough by pressing it down. If it is bubbling up too much in the fridge (it probably will), check later to see it's in check.

8. Cover and leave for at least 8 hours, ideally overnight.

9. Make the slow-roast tomatoes. Preheat the oven to 160°C/140°C fan. Cut the cherry tomatoes in half, toss with the olive oil and lay on a baking sheet. Season with salt and black pepper. Bake for 1 hour or until wrinkled but not coloured. Cool, then move into a container and keep in the fridge.

Day 3
1. With oiled hands, move the dough onto an oiled baking tray, balling it in your hands slightly to help give it a smooth surface. Spread the dough out slightly, then cover with olive oil so it doesn't form a crust. Leave for 1–1½ hours until it relaxes.

2. Oil your hands, then dimple the top of the dough and redistribute the air bubbles. You can also lift up the edges and sides of the focaccia, which can help reveal hidden side bubbles! Leave for 30 minutes.

3. Preheat the oven to 250°C/230°C fan.

4. Dimple the dough again and press the roasted cherry tomatoes into the dough. Remember to poke them quite deep into the dough. Toss sprigs of rosemary with a little olive oil so they are lightly covered then press into the dough, followed by a little flaky salt.

5. Bake for 10 minutes, then turn the oven down to 220°C/200°C fan and bake for a further 10–15 minutes until golden. Remove from the tray and cool on a rack.

6. Focaccia is best enjoyed the day it is made, but you can store it in the fridge for 3 days and reheat in the oven.

Other toppings:
Classic salt and rosemary — toss 3–4 sprigs of rosemary with olive oil, press deeply into the dough, sprinkle flaky salt on top.
Fig and chocolate — chop 75g dark chocolate into 1–2cm pieces, slice 3 fresh figs into 5–6 pieces each, toss in olive oil, press the chocolate and figs deeply into the dough with small sprigs of rosemary, salt generously.
Crispy potato and olive — thinly slice potatoes on a mandolin (1–2mm thick), toss in olive oil and flaky salt, press black olives into the dough and scatter the potatoes on top.
Plum and rocket — stone and halve ripe plums, press deeply into the dough, drizzle with olive oil and sprinkle with flaky salt, serve along with rosemary sprigs or sage leaves and rocket on top.`
  },

  {
    id: 203,
    title: "Meringues",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "300g meringue",
    time: "10–20 mins",
    category: "Baking",
    ingredients: [
      "100g egg whites (about 3–4)",
      "200g caster sugar"
    ],
    method: `French meringue:
1. Whisk the whites on high speed until generously foamy, then turn the mixer down to medium speed (to avoid sugar explosions!) and add your sugar, bit by bit. Turn the speed back up, then whip to stiff peaks, about 2–3 minutes. Use as directed in recipe.

Swiss meringue:
1. In the bowl you are going to make the meringue in, whisk the egg whites and sugar. Place the bowl over a simmering saucepan of water and whisk until the mixture is about 68–70°C — it will be lovely and warm to the touch and there won't be any crystals of sugar if you rub a bit of the mixture between your fingers. Remove from the heat and whisk on high speed until cool and thick stiff peaks have formed, about 10 minutes. Use as directed in recipe.

Swiss-franc meringue:
1. Preheat the oven to 200°C/180°C fan.

2. Place the sugar on a low, wide baking tray and heat it in the oven for 7–10 minutes. Remove from the oven and set aside.

3. Whisk the egg whites on high speed until generously foamy, then start adding the warmed sugar bit by bit. Continue whipping for 8–10 minutes until very stiff and the meringue is cool. Use as directed in recipe.

Italian meringue:
1. In a saucepan, dissolve the sugar in a third of its weight of water to make a syrup. Make sure there aren't any sugar crystals on the edge of the pan otherwise it can create crystallisation issues later on. Alternatively, cover the pan with a lid for the first 3 minutes of cooking.

2. Heat on high and bring the syrup up to 118°C. Whilst the syrup is heating, whisk the egg whites on high speed until somewhat foamy. Turn the speed down and drizzle the hot syrup into the egg whites. Turn up the speed and whip on high until stiff, shiny and cool, about 10 minutes. Use as directed in recipe.`
  },

  {
    id: 204,
    title: "Milk Bread",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "1 loaf or 8 buns",
    time: "Make tangzhong 10 mins + Mix dough 20 mins + Proof 1 hr + Shape & proof 1 hr + Bake 20 mins",
    category: "Breads",
    ingredients: [
      "Tangzhong:",
      "50g whole milk",
      "50g water",
      "20g strong bread flour",
      "Dough:",
      "145g whole milk",
      "55g whole eggs (about 1)",
      "270g strong bread flour",
      "4g dry yeast (about 1½ tsp)",
      "5g fine salt (about 1 tsp)",
      "40g caster sugar",
      "70g butter, softened",
      "Egg wash (see page 343)"
    ],
    method: `1. To make the tangzhong, off the heat whisk the milk, flour and water together.

2. Cook over a medium heat, whisking/stirring all the time, until it thickens. It will be very thick. Take off the heat and move it into the bowl of a stand mixer, leaving it to cool slightly. Too hot and you risk harming the yeast, so if you can comfortably touch it, that is good.

3. In the stand mixer, first add the liquids on top of the warm tangzhong, followed by the dry ingredients. Mix on a medium speed for about 6–8 minutes until medium gluten development is reached. This is when you can pull on the dough and it stays together but it is still quite fragile. You can take it further than this, but this is the minimum requirement before adding the butter.

4. Add in the soft butter a teaspoon at a time with the mixer running. Mix until very smooth — another 6–8 minutes — and full gluten development is reached. This is when you can pull a thin, almost translucent layer with the dough. If you have not reached it by this stage, rest the dough for 5 minutes, then mix for another 5 minutes. Continue until full gluten development.

5. Remove from the bowl and use your hands or a bench scraper to form it into a round shape. Use the benchtop to help create some surface tension so it has a smooth surface. At this point, you can press it down and put it into the fridge to cold proof and shape the next day. Otherwise, move into a clean bowl, then leave to rest and rise for 1 hour, covered, or until puffy and doubled.

6. To make buns, divide your dough into 60g pieces and shape them into smooth balls. For a loaf, divide the dough into 3 x 170g pieces and roll into even rectangle shapes, around 1–2cm thick. Roll each piece of dough up into a sausage, then nestle into the loaf tin. Loosely cover and proof at room temperature until puffy, around 1 hour.

7. Meanwhile, preheat the oven to 220°C/200°C fan.

8. When proofed, brush gently with egg wash. This is your opportunity to add any desired toppings (a mix of black and white sesame seeds is good for buns). Immediately turn the oven down to 195°C/175°C fan and bake the buns for 12–14 minutes until golden or 18–22 minutes for the loaf.`
  },

  {
    id: 205,
    title: "Bun Dough",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "600g dough (about 10 buns)",
    time: "Make tangzhong 10 mins + Mix dough 20 mins + Proof 1 hr + Shape & proof 1 hr + Bake 20 mins",
    category: "Basics",
    ingredients: [
      "Tangzhong:",
      "25g whole milk",
      "120g water",
      "25g strong bread flour",
      "Dough:",
      "38g whole milk",
      "50g whole eggs (about 1)",
      "245g strong bread flour",
      "4g dry yeast (about 1½ tsp)",
      "5g fine salt (about 1¼ tsp)",
      "55g caster sugar",
      "40g butter, softened"
    ],
    method: `Tangzhong bun dough:
1. Follow the directions below, omitting the tangzhong.

1. To make the tangzhong, off the heat whisk the water and flour together.

2. Cook over a medium heat, whisking/stirring all the time, until it thickens. It will be very thick. Take off the heat and move it into the bowl of a stand mixer, leaving it to cool slightly. Too hot and you risk harming the yeast, so if you can comfortably touch it, that is good.

3. In the stand mixer, first add the liquids on top of the warm tangzhong, if using. Mix on a medium speed for about 8–10 minutes until medium gluten development is reached — this is when you can pull a thin, almost translucent layer with the dough. If you have not reached it by this stage, rest the dough for 5 minutes, then mix for another 5 minutes. Continue until full gluten development is reached.

4. Add in the soft butter a teaspoon at a time with the mixer running, Mix until very smooth — another 6–8 minutes — and full gluten development is reached. You can pull a thin, almost translucent layer with the dough. If you have not reached it by this stage, rest the dough for 5 minutes, then mix for another 5 minutes. Continue until full gluten development is reached.

5. Remove from the bowl and 'round' it a few times on the benchtop so it has a smooth surface, then press it down and put it into the fridge to cold proof and shape the next day. Otherwise, move into a clean bowl, then leave to rest and rise for 1 hour, covered, or until puffy and doubled. Shape the dough as directed in the recipes.`
  },

  {
    id: 206,
    title: "Rough Puff Pastry",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "500g pastry (enough for 2 x 20cm x 3.5cm tarts)",
    time: "Mix pastry & perform folds 20 mins + Chill 1 hr",
    category: "Basics",
    ingredients: [
      "95g water, ice-cold",
      "75g white wine vinegar",
      "160g butter, cold",
      "160g plain flour",
      "160g strong bread flour",
      "5g flaky sea salt (about 1¾ tsp)"
    ],
    method: `1. Weigh out the water and vinegar, chop the butter into 2cm cubes and put them all into the freezer for 20 minutes or the fridge for 1 hour, at least, along with the weighed-out flours.

2. Put the flours and salt into the bowl of a stand mixer and mix with the paddle attachment until all is combined.

3. Add in the cubed butter and mix on a low speed until the butter is in irregular-sized pieces. You want some to be breadcrumb style and some to still be large — around 1.5cm.

4. Immediately add in your cold water/vinegar and mix until it looks hydrated, about 20 seconds. You will still have dry bits at the bottom of the bowl.

5. Move the pastry onto a clean surface and add flour if you need to underneath.

6. Roll the pastry out to be 40cm long and perform a double fold. This is when you fold both edges into the middle and then fold it over itself again.

7. Roll the pastry out to be 40cm long again and perform two more double folds immediately, adding flour when you need to.

8. Chill in the fridge for 1 hour before using. Pastry will keep for 3 days well-wrapped in the fridge or 30 days in the freezer.`
  },

  {
    id: 207,
    title: "Pie Dough",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "640g dough (enough for a deep 23cm double-crusted pie)",
    time: "Mix pastry & perform folds 20 mins + Chill 1 hr 30 mins",
    category: "Basics",
    ingredients: [
      "60g water",
      "60g crème fraîche",
      "2g flaky sea salt (about 1¼ tsp)",
      "2g caster sugar",
      "210g plain flour",
      "butter, very cold"
    ],
    method: `1. Whisk the water and crème fraîche together and set aside in the fridge or freezer to chill.

2. Mix together the plain flour, salt and sugar and whisk to distribute everything evenly.

3. Cut the butter into small cubes/rectangles, add to the flour and toss to coat. Coating the butter in flour will help protect it from the warmth of your hands and getting melty, which can negatively impact the flake-factor of your pie dough.

4. Squish the butter into flat pieces, one by one.

5. Now it's time to add the liquid. Pour in half and toss the dry ingredients around the bowl until you can't see the liquid anymore. Now add the rest and squish together. Tip the dough onto your benchtop.

6. Squash everything together as best you can and then, adding flour if you need to, roll out the dough and perform a single turn. You'll see chunks of butter turn into long, thin pieces — it's quite satisfying!

7. Press the dough back together — adding more flour if you need — then perform two more single turns until the dough is evenly combined but you can still see big, lovely marble-y streaks of butter.

8. Divide the dough into 300g pieces (perfect for top and bottom crusts for a deep 23cm pie!), then wrap. Put into the fridge for at least 1½ hours for it to firm back up. The pie dough can be kept frozen, well-wrapped, for 30 days.

9. To roll the pastry out, flour your surface enough to stop any sticking, then roll the pie dough out to 2–3mm thickness. This is way thinner than you think is going to work. Trust me! I've made a lot of pie doughs that are too thick because I simply haven't trusted the process, but you do want to go quite thin here. You'll still get a fantastic chubby edge as you fold the dough in on itself anyway during lining, so don't worry about losing any drama. Pastry will keep for 3 days well-wrapped in the fridge or 30 days in the freezer.`
  },

  {
    id: 208,
    title: "Suet Pie Dough",
    author: "Nicola Lamb",
    book: "Sift",
    serves: "450g dough (enough for 1 x double-crust lattice pie in a 30cm rectangular pie dish)",
    time: "Mix pastry & perform folds 20 mins + Chill 1 hr",
    category: "Basics",
    ingredients: [
      "160g plain flour",
      "80g plain wholemeal flour",
      "30g butter, cold",
      "4g flaky sea salt (about 1⅛ tsp)",
      "80g shredded suet (I like Atora vegetable) or butter, very cold",
      "80g water",
      "¼ tsp white wine vinegar"
    ],
    method: `1. Mix the flours and salt together, then add the cold butter, cut into approx. 2–3cm pieces, and press each piece between your fingers to make fine crumbs before adding the larger pieces and flattening into flat strips.

2. Add the suet and briefly mix before adding the water and vinegar, bit by bit, and forming a rough dough.

3. Turn the dough out onto your benchtop and roll out to be about 1.5cm thick. Fold into three like a letter to add layers of flakiness and then wrap. Chill for an hour before rolling out. The pastry will keep for 3 days well-wrapped in the fridge or 30 days in the freezer.`
  },
  {
    id: 209,
    title: "New York Cookies",
    author: "Brooke Bellamy",
    book: "Bake with Brooki",
    serves: "8–10 large cookies",
    time: "50 mins plus chilling",
    category: "Baking",
    ingredients: [
      "185 g (6½ oz) unsalted butter, cubed and cold",
      "130 g (4½ oz) caster sugar",
      "130 g (4½ oz) light brown sugar",
      "2 large eggs, room temperature",
      "160 g (5½ oz) self-raising flour",
      "240 g (8½ oz) plain flour",
      "¼ teaspoon of bicarbonate of soda",
      "1½ teaspoon of baking powder",
      "pinch of salt",
      "320 g (11¼ oz) dark chocolate chips",
      "80 g (2¾ oz) walnuts, roughly chopped"
    ],
    method: `1. In the bowl of a stand mixer with the paddle attachment, beat the butter for 2 minutes on medium speed. Add the sugars and beat for a further 2–3 minutes. Scrape down the sides of the bowl to ensure all of the butter is fully incorporated.

2. Add the eggs one at a time on low speed until just incorporated.

3. Add the dry ingredients and beat until fully incorporated.

4. On low speed, add the chocolate chips and walnuts.

5. Weigh each cookie dough ball to 150 g (5¼ oz). Chill in the fridge for at least 3 hours before baking.

6. When ready to bake, preheat the oven to 180°C (400°F) and line a baking tray with baking paper. Place cookie dough balls onto the tray at least 2 cm (¾") apart and bake for 16–18 minutes until golden on top.

7. Allow to cool for 10–15 minutes before enjoying. (Try not to be impatient; the cookies need this time to continue cooking at room temperature!)`
  },
  {
    id: 210,
    title: "Tangelo Custard Creams",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "8 filled buttons",
    time: "1 hr 15 mins plus chilling",
    category: "Baking",
    ingredients: [
      "Tangelo cookies:",
      "150 g (5½ oz) unsalted butter, cool and pliable",
      "30 g (1 oz) icing (confectioners') sugar",
      "finely grated zest of 2 medium tangelos (reserve juice for filling, below)",
      "150 g (5½ oz) plain (all-purpose) flour",
      "75 g (2¾ oz) custard powder",
      "2 g (1/16 oz/¼ teaspoon) fine sea salt",
      "cooking oil spray",
      "Tangelo frosting filling:",
      "juice from 2 tangelos, reserved from cookies (above)",
      "150 g (5½ oz) icing (confectioners') sugar",
      "60 g (2 oz) unsalted butter, very soft and squidgy"
    ],
    method: `1. Don't get the base pale and fluffy as the cookie will crumble like powder when baked. Put the butter, sugar and finely grated tangelo zest in the bowl of an electric stand mixer. Using the paddle attachment, beat on speed 4 (below medium) for about 10 minutes until the mixture forms a creamy orange paste. Scrape down the side of the bowl twice during mixing.

2. Lightly combine the dry ingredients and add to the creamed butter. Mix on speed 1 (low) for 30 seconds, until cohesive and no flour or butter streaks are visible.

3. Scrape the dough out onto a lightly floured work surface. If the dough feels cool and 'easy', divide it into two portions and start rolling straight away; otherwise, form the dough into two fat discs, cover in plastic wrap and chill for 15 minutes. The dough should be around 15°C (60°F) and feel like playdough.

4. Preheat the oven to 140°C (285°F). Lightly spray two flat baking trays with cooking oil and line with baking paper.

5. On a lightly floured work surface, roll out half the dough to an even 4 mm (⅛ in) thickness. Keep moving the dough and flouring underneath as you roll. If the dough cracks, it doesn't matter – just collect it up and re-knead it lightly. If the cookies or dough stick to the work surface, shimmy an offset spatula underneath to loosen them.

6. It's a good tip to use square wooden dowel runners to help maintain an even thickness in the dough (see Top tips, page 32). Place the dowel alongside the dough after the first few rolls and keep rolling until the pin hits the top of the dowel. Use a 7 cm (2¾ in) round cutter to stamp out the cookies. Immediately lift them onto the lined baking tray. Collect up the scraps and roll again. Repeat the process with the remaining portion of dough.

7. The high ratio of butter keeps the dough tender enough to endure multiple (up to three or four) re-rolls. The re-rolled cookies may bake with a little doming, but all will be well when filled.

8. Before baking, prick three rows of marks in the centre of each cookie with a fork, so they look like deep-set buttons. Bake for 20–30 minutes until set (when you can easily lift one up) – they should be fully cooked and dry looking, but not brown. Remove from the oven and place the trays on a wire rack to cool for 20–30 minutes before filling. If you have browned the cookies, they are still fill-able and edible. They aren't the best cookie to turn into a cheesecake crumb so just call them Toasted Tangelo Custard Creams. Chin up, baker!

9. The cookies aren't super sweet but the frosting will bring the saccharine! While the cookies bake, juice the tangelos (don't strain) to give you around 120 g/ml (4½ oz) of juice. Reduce this in the microwave (preferred method) or on the stovetop to give 30 g/ml (1 oz). See Reduce the juice (page 21).

10. Place the reduced juice into the bowl of a stand mixer and add the remaining frosting filling ingredients. Beat with the paddle attachment on speed 4 (below medium) for 8 minutes, until the frosting is fluffy, ultra-creamy and pale pastel orange. It should hold its shape and not be melty or slack. If the frosting does slump, take the bowl and paddle off the mixer and chill for 30 minutes. Return to the mixer and keep beating until cool and fluffy.

11. Lay half the cooled cookies, bottom side up, on a clean tea towel (dish towel) and pipe (or spoon) a blob of frosting on each one. So the filling doesn't form a crust, quickly sandwich with the top cookie and lightly press (with a little swirly wiggle) to bring the filling out to the sides, just flush with the cookie. Chill for 10 minutes. (My top tip for piping is to put the nozzle very close and perpendicular to the bottom cookie. When you squeeze the filling out, it will form a neat, rounded blob. The blob should be about 2.5 cm (1 in) in diameter and 3–4 teaspoons in volume.)`
  },
  {
    id: 211,
    title: "Salty Sweet Lime Crisp Sandwiches",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "10 filled sandwiches",
    time: "1 hr 30 mins plus overnight",
    category: "Baking",
    ingredients: [
      "Lime cookies:",
      "100 g (3½ oz) unsalted butter",
      "30 g/ml (1 oz) good extra-virgin olive oil",
      "zest of 1 lime (reserve juice for filling, below)",
      "200 g (7 oz) plain (all-purpose) flour",
      "2 g (1/16 oz/¼ teaspoon) fine sea salt",
      "3 g (1/10 oz/½ teaspoon) baking powder",
      "50 g (1¾ oz) egg (approx. 1 egg)",
      "80 g (2¾ oz) caster (superfine) sugar",
      "cooking oil spray",
      "Sweet salty sprinkle:",
      "30 g (1 oz) caster (superfine) sugar",
      "1 g (1/32 oz/¼ teaspoon) sea salt flakes, lightly crushed",
      "Lime frosting filling:",
      "zest and juice of 1 lime, plus juice from lime used in dough (see above)",
      "240 g (8½ oz) icing (confectioners') sugar",
      "60 g (2 oz) unsalted butter, very soft and squidgy",
      "15 g/ml (½ oz) good extra-virgin olive oil",
      "1 g (1/32 oz/¼ teaspoon) sea salt flakes"
    ],
    method: `1. Start the dough: melt the butter (microwave or stovetop), then add the oil and cool completely – warm butter will make a greasy, seized dough. Add the lime zest, then set aside.

2. Weigh the flour, salt and baking powder together into a small bowl. Stir with a whisk to combine, then set aside.

3. In a large bowl, hand whisk the egg and sugar energetically for around 30 seconds until it just turns a shade paler yellow. No need to whip in lots of air. Whisk in the cool butter/oil/zest. Switch to a stiff plastic spatula and stir in the dry ingredients until the mixture forms a thick, mashed potato-like paste and the bowl has clean sides. Scrape into a piece of plastic wrap and chill for a minimum of 3 hours, or ideally overnight, before rolling out.

4. Preheat the oven to 130°C (265°F). Line a shallow baking tray with cooking oil spray and baking paper. Give the dough, still wrapped, a few firm pushes against the work surface to encourage it to yield to the rolling pin. Unwrap the dough and place onto a flour-dusted surface, then dust the top of the dough with flour. (This dough gets pliable quickly so roll from fridge cold, keeping the work surface well dusted, and do short hard rolls, rotating often until the dough starts to really grow.)

5. Roll to around 30 cm × 30 cm (12 in × 12 in) – around 3 mm (⅛ in) thick. Stamp out as many cookies as you can with a 7 cm (2¾ in) fluted square cutter, making sure you stamp hard to cut through any zesty bits lurking along the cut lines. Lift the cut cookies onto the baking tray, only slightly apart, as they won't spread at all. Collect the scraps, squeeze together lightly and roll again. Try to avoid rolling a third time, but if you have to in order to get all twenty, do it.

6. No need to chill again – these can go straight in the oven to bake for about 40–50 minutes until firmly set (when you can easily lift one up). They should look dry, not gummy, and the colour will be a honey gold hue. Remove from the oven, make the sweet salty sprinkle by mixing the sugar and salt in a small bowl and dust over the cookie tops while they are hot. Place the trays on a wire rack to cool completely for 10–15 minutes before filling, or cool in the oven overnight. (If the oven temperature is any higher or you dust the raw dough with the sprinkle pre-bake, the cookies will start to contract and dome, making them a bit funny looking, and tricky to fill without overloading the curved space with excess frosting. If they are still warm, flatten with a heavy tray on top. The edges may crack a little.)

7. Make the lime frosting filling while the cookies are baking and cooling. Zest the second lime and set aside. Reduce the lime juice in the microwave (preferred method) or on the stovetop to give 30 g/ml (1 oz). See Reduce the juice (page 21).

8. Place the reduced lime juice into the bowl of a stand mixer and add the zest and remaining ingredients on top. Beat with the paddle attachment on speed 4 (below medium) for 10 minutes until the frosting is fluffy, pale and ultra-creamy. Scrape the bowl sides down twice. The frosting should hold its shape and not be melty or slack. (If the frosting does slump, take the bowl and paddle off the mixer and chill for 30 minutes. Return to the mixer and keep beating until cool and fluffy.)

9. To fill the cookies, swipe a heaped teaspoonful of frosting on one cookie, smooth out evenly with an offset spatula, then swipe the spatula against the edges of the cookie to make a sharp finish. Sandwich the top on and give it a tiny squeeze together. Run your pinky finger around the sides to neaten up any oozy bits. (For cakeshop pro filling, scrape the frosting into a piping (icing) bag with a small sized tip (#3). Lay half the cookies, top side down, on a clean tea towel (dish towel) to prevent slipping. Pipe an outline of frosting, then fill it in. Sandwich the top cookie on.)`
  },
  {
    id: 212,
    title: "Macadamia and White Chocolate Chonky Chip Cookies",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "9 huge cookies",
    time: "1 hr 30 mins plus chilling",
    category: "Baking",
    ingredients: [
      "330 g (11½ oz) raw whole macadamia nuts",
      "160 g (5½ oz) unsalted butter, cold (5°C/41°F) and diced",
      "120 g (4½ oz) light muscovado (or brown) sugar",
      "120 g (4½ oz) demerara (or raw) sugar",
      "15 g (½ oz) vanilla paste",
      "325 g (11½ oz) plain (all-purpose) flour",
      "7 g (⅛ oz/1 slightly heaped teaspoon) baking powder",
      "6 g (⅛ oz/1 teaspoon) bicarbonate of soda (baking soda)",
      "6 g (⅛ oz/1 teaspoon) fine sea salt",
      "330 g (11½ oz) good small white chocolate chips or chopped white chocolate",
      "100 g (3½ oz) egg (approx. 2 eggs), fridge cold",
      "cooking oil spray",
      "sea salt flakes, for sprinkling"
    ],
    method: `1. Heat the oven to 130°C (265°F). Chop each macadamia in half. (If you bought macadamia halves, skip to the toasting.) Place on a shallow baking tray and toast in the oven for around 30–40 minutes until the colour of pale honey. Cool the nuts quickly in the fridge. (Low and slow toasting is imperative with macadamias, given their high oil content. I like the toasted nuts to match the dough colour for maximum cookie aesthetic.)

2. Place the cold butter, sugars and vanilla in the bowl of an electric stand mixer. Using the paddle attachment, beat on speed 2 (above low) for about 5 minutes, until the mix looks like sugary mash – no need to go to pale and fluffy. Scrape the sides down once during this process. (I keep this base mix cold and mashed rather than warmer and fluffier so my cookie dough texture is closed and dense rather than porous with air. They will also spread less when baked.)

3. Sift the flour, baking powder, bicarbonate of soda and salt into a small bowl and set aside. Weigh the white chocolate chips with the cooled chopped nuts and set aside.

4. Keeping on speed 2 (above low), add the egg to the butter mix in one go and beat for 5 minutes, scraping once or twice during this stage. The butter/sugar/egg mix will be brown with a wet porridge consistency.

5. Reduce to speed 1 (low), then add the dry ingredients and mix just until no flour is visible. Tip the chocolate and nuts in and mix until only just incorporated. Take the bowl off the mixer, scrape the dough off the paddle and tip the dough onto your work surface. Give the dough a thorough mix so any buttery seams from the bottom can be mixed in well. (Buttery seams can cause funny spreadin' cookies. Good to eat, just not a nice round cookie.)

6. Lightly grease a baking tray with cooking oil spray. Weigh nine balls of dough to 165 g (6 oz) each, or a slightly heaped half-cup measure. (This is NOT A TYPO! It is a huge cookie.) (If the size perplexes or horrifies you, that's cool, just make the balls smaller and bake for less time. You'll just have to do a little test bake to get the timing right.)

7. Roll each ball gently but don't compact the dough – it should be a lumpy sphere. Place closely together on the tray. I like to cover and chill for a minimum of 12 hours, but you can also bake these straight away. (The overnight hydrate/rest makes a better textured (a little less spread, more hump and no external greasy feel post-bake) cookie, but you can bake these straight away, too. If you do, they'll only need 18–20 minutes and will be a smidge flatter.)

8. When you are ready to bake the cookies, preheat the oven to 160°C (320°F). Spray a flat baking tray with cooking oil and line with baking paper. Arrange the dough balls on the tray, spacing them a roomy 5–7 cm (2–2¾ in) apart, then sprinkle the tops with salt (totally optional). Bake for 25–30 minutes until the cookies have settled with a mild dome, have a crisp butterscotch-coloured upper crust and soft sides, but are squidgy just under the top crust. Because they are big'uns, and you may be nervous, take an internal temperature: 75°C (167°F) will give you doughy interior perfection.

9. Cool the baked cookies on the tray for 10–15 minutes for optimum eating – the warmest, stickiest, softest cookie dough joy! When the cookie cools completely it is also good, just not GOOD good.`
  },
  {
    id: 213,
    title: "The Brownie (That Is My Favourite)",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "10 bars or 9 large squares",
    time: "1 hr 5 mins plus cooling",
    category: "Baking",
    ingredients: [
      "cooking oil spray",
      "200 g (7 oz) egg (approx. 4 eggs)",
      "300 g (10½ oz) raw caster (superfine) sugar",
      "110 g (4 oz) good bittersweet chocolate (around 50–60% cocoa)",
      "240 g (8½ oz) unsalted butter",
      "90 g (3 oz) plain (all-purpose) flour",
      "60 g (2 oz) Dutch (unsweetened) cocoa powder",
      "5 g (⅛ oz/heaped ½ teaspoon) sea salt flakes",
      "180 g (6½ oz) good extra-dark chocolate (around 70% cocoa)",
      "110 g (4 oz) full-fat cream cheese, softened to room temperature"
    ],
    method: `1. Heat the oven to 150°C (300°F). Lightly spray a 23 cm (9 in) square, 5 cm (2 in) deep cake tin with cooking oil and line the base and sides with baking paper. Ensure any flappy paper edges are trimmed flush with the tin.

2. Combine the egg and sugar in the bowl of an electric stand mixer. Using the paddle attachment, beat on speed 4 (below medium) for 8 minutes until you have a thick and pale foam.

3. While the mix beats, weigh the bittersweet chocolate into a small heatproof bowl. Heat the butter to bubbly hot (stovetop or microwave) and pour it over. Stir until the chocolate has melted and is smooth. (Don't worry about a small lump of chocolate or two, but any more and you should set up a double boiler and continue to heat the chocolate/butter a little further until properly melted.)

4. Scrape the warm chocolate/butter mix into the egg mix and beat for 5 minutes on speed 5 (medium) – it will look like a fluffy and flowy chocolate mousse. While it mixes, weigh the flour and cocoa together and sift into a small bowl. Weigh the salt flakes on top. Chop the extra-dark chocolate into fine shards and add 130 g (4½ oz) to a separate bowl. Tear up the cream cheese into small hazelnut-sized chunks to sit on top of the chocolate. Set aside.

5. Stop the mixer and tip in the sieved dry ingredients. Beat on speed 2 (above low) for 1 minute until the flour is absorbed. Take the bowl off the mixer and stir in the chocolate and cream cheese. Some cream cheese lumps will remain and some will smear through, lightening the batter slightly – all of this is good. Scrape the batter into the prepared tin and smooth the top with an offset spatula. Scatter the remaining extra-dark chocolate on top. (If you find a few too-large nuggets of cream cheese when scraping and smoothing, massage them into the ideal size with the tip of your offset spatula.)

6. Bake for 25–30 minutes until the top of the brownie is slightly puffed, has a noticeable cracked border about 2 cm (¾ in) from the edge and fine fissures further across the surface. My PST (Perfect Squidge Temperature) hits at 95°C (205°F), with sticky clumps of mottled paste (not liquid chocolate). Bake for 5–10 minutes longer if you want a more cakey brownie (internal temperature 100°C/210°F). If you want super-gooey filling, cook it for 5–10 minutes less, but you will definitely have to chill before cutting. Internal temperature taking is genius for brownies – no matter the batter, recipe or oven, you can always get the squidge right.

7. Cool at room temperature for around 30 minutes before cutting with a hot, damp knife, or chill it for a creamy fudge texture. Cut the square in half and then cut each half into five equal rectangles (get the ruler out for portioning precision). The first warm bar, with still-molten chocolate chunks, is one of the greatest kitchen gifts bestowed upon a home baker.`
  },
  {
    id: 214,
    title: "Brisee Butter Crust",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "370g pastry (one 23–24cm tart case)",
    time: "20 mins plus overnight chilling",
    category: "Basics",
    ingredients: [
      "175 g (6 oz) plain (all-purpose) flour",
      "130 g (4½ oz) unsalted butter, cold and sliced into small tiles 2 cm (¾ in) square and 5 mm (¼ in) thick",
      "3 g (1/10 oz/heaped ¼ teaspoon) fine sea salt",
      "60 g/ml (2 oz) iced water"
    ],
    method: `1. Lightly toss the flour, butter tiles and salt together in a wide mixing bowl and chill for 30 minutes. Then break and flake the butter pieces between your fingers while tossing with the flour until the butter pieces are the size of a thick thumbnail. The flour will have taken on just the faintest yellow hue. Scatter the water over the flour/butter mix and lightly toss through – it won't look like anything has changed with the mix but the smear (fraisage) will really bring the dough together.

2. Tip the crumbly dry flour/butter mix onto your work surface and make a pile which we will call pile A. Imagine pile A is sitting at 4 o'clock on a clock face. Using the taut heel of your palm, smear the dough 20 cm (8 in) away from the pile, across the bench to 11 o'clock to form pile B. The smearing will start to cohere the dough. Employ your non-smearing hand to stop the back end of the dough from scattering back away from the starting pile.

3. Drag all of pile B back to 4 o'clock and smear it again. Do this four to eight times (kitchen temperature dependent – it will take far less time in a warm kitchen) until the dough does two things: 1. The VERY dry shaggy patches disappear, and 2. The dough forms an almost cohesive mass when softly squeezed together. It's okay if a few dry, shaggy bits remain.

4. Wrap loosely in plastic wrap and firmly squeeze into a flat, fat disc – this will be the final step in bringing the dough together, and the dough will feel like quite stiff playdough. Chill the dough overnight to hydrate fully.

5. To roll, bring the dough to cool and pliable temperature (around 15–30 minutes at room temperature) and place it on a lightly floured surface. Press the dough out a little with the palm of your hand to ease it into the start of rolling. This helps to prevent large cracks. Give the dough one or two short pressured rolls with the pin before lifting and moving the dough 90 degrees, making the rolls longer as the dough circle widens. Dust underneath the dough at regular intervals to prevent sticking.

6. For a 24 cm (9½ in) round × 4 cm (1½ in) tart tin, roll out the dough to a 35 cm (13¾ in) circle, about 4 mm (⅛ in) thick. Trim, then gently lift and flop the dough into the tin.

7. If you're making smaller tarts and need to re-roll, stack the offcuts and press together. Rest for 10 minutes and re-roll once only. The shrinkage gets worse with each re-roll.

8. Working in sections, tuck the dough right into the corner and against the side of the tart tin to prevent air pockets, then use your fingers to push the excess dough off the top. For individual tins, cut circles slightly larger than the tins and line in the same way, cutting off the excess.

9. If lining a classic pie dish, loosely position the side dough on the lip, then press the excess off. Take a wooden skewer and deeply press lines along the lip at around 1 cm (½ in) intervals, radiating out.

10. Freeze for at least 1 hour before blind baking.

11. To blind bake, preheat the oven to 200°C (390°F). Cover the frozen dough with a large piece of aluminium foil (dull side down), tucking it snugly into the corner of the tin. Fill the foil liner with approximately 750 g (1 lb 11 oz) caster (superfine) sugar, then place the tart shell on a heavy baking tray. Reduce the heat to 170°C (340°F) and bake for 1 hour until the crust base is a fully realised tan brown colour. If the base crust is still a little pale, remove the foil and return to the oven for 5 minutes – watching closely until the crust base reaches peak crisp and brown. ---`
  },
  {
    id: 215,
    title: "Yoghurt Rough Puff Pastry",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "750g pastry (enough for 6 hand pies)",
    time: "2 hrs",
    category: "Basics",
    ingredients: [
      "225 g (8 oz) unsalted butter, cold and in a block",
      "300 g (10½ oz) plain (all-purpose) flour",
      "5 g (⅛ oz/heaped ½ teaspoon) fine sea salt",
      "3 g (1/10 oz/½ teaspoon) baking powder",
      "170 g/ml (6 oz) full-fat yoghurt, natural or Greek style, cold"
    ],
    method: `1. Grate the butter on the coarse side of a box grater. Line a shallow tray with baking paper and loosely distribute the butter over the surface – tease it out if it is clumping. Freeze for at least 30 minutes. (Grate chilled not frozen butter. I lost the skin off my knuckles too often when using frozen butter. Baking should not be a blood sport!)

2. While the butter freezes, swizzle the flour, salt and baking powder together in a large mixing bowl.

3. Add the grated butter to the flour. Rub it in lightly with your fingertips until the grated butter flakes are half their starting size. The flour will just start becoming pale yellow. Don't take it to breadcrumb consistency.

4. Stir the yoghurt before weighing so it's not just whey. Add to the mix and toss to distribute the yoghurt through. Then start squeezing/pressing with firm intent until the dough is one rough, yet cohesive pat of firm playdough. The dough will seem resistant to come together, but keep pressing, and don't add extra yoghurt. (A dry dough gives fine flake – too wet and the 'leaves' will be doughy. Sometimes there will be a few straggly dry patches that can be brought into the mix by pressing them against a moister part of the dough.)

5. Form the dough into a flat and fat rectangle 20 cm × 15 cm (8 in × 6 in), then wrap loosely in plastic wrap and rest (countertop in a cool kitchen, fridge in a warm kitchen) for 15 minutes before the first roll. The dough should still be cool to the touch.

6. Place the dough on a lightly floured surface. Press the dough out a little with the palm of your hand to ease it into rolling submission. Start rolling the dough into a large rectangle 15 cm × 45 cm (6 in × 17½ in). Dust underneath and the top at regular intervals to prevent sticking.

7. Fold the dough into thirds like a buttery business letter: with the short end of the dough closest and facing you, imagine the rectangle has three equal sections. Fold the top dough third down over the middle section and press lightly. Lift the bottom third up and fold it over the top section and press lightly. Smooth the cracked edges with a smooshy massage – they will also get neater after each roll. Wrap lightly in plastic and chill for 30 minutes. Repeat the roll and fold steps twice more with a 30-minute chill in between.

8. Chill the dough, wrapped, for a minimum of 1 hour (or up to 3 days) before the final roll for your baking undertakings. (Re-rollability: if you have offcuts, stack them and press together. Rest for 10 minutes and re-roll only once.)`
  },
  {
    id: 216,
    title: "Super Flaky Buckwheat Crust (Not Gluten Free)",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "700g pastry (one double-crusted 24cm pie)",
    time: "20 mins plus 1 hr chilling",
    category: "Basics",
    ingredients: [
      "225 g (8 oz) plain (all-purpose) flour",
      "135 g (5 oz) buckwheat flour",
      "2 g (1/16 oz/¼ teaspoon) fine sea salt",
      "225 g (8 oz) unsalted butter, cold and sliced into small tiles 2 cm (¾ in) square and 5 mm (¼ in) thick",
      "110 g/ml (4 oz) iced water",
      "20 g (¾ oz) egg yolk (from approx. 1 egg)"
    ],
    method: `1. Put the flours and salt in a wide mixing bowl. Using your fingertips, rub the butter into the dry ingredients just until the butter lumps are the size of whole almonds and the surrounding flour feels like silky almond meal with buttery lumps throughout. (These large butter lumps are going to melt during baking, creating steam, which will flake the pastry apart unbelievably!)

2. Combine the iced water and egg yolk together and then add to the buttery flour. Keep mixing with your hands, lightly squeezing the dough together, until it looks like crumbly/shaggy playdough. Wrap the dough lightly in plastic, then flatten, by squeezing, into a 2 cm (¾ in) thick round disc with smooth sides. If you are making this for a double-crusted pie, halve the batch into two 350 g (12½ oz) pats to make rolling easier.

3. Chill this dough for a minimum of 1 hour or up to 2 days – just ensure that the pastry is nicely pliable before rolling.

4. For a 23 cm (9 in) tart or pie dish, roll out the dough to 35 cm (13¾ in) circle, about 3–4 mm (⅛ in) thick. Trim to a smooth-edged 32 cm (12½ in) circle, then gently lift and flop the dough into the tin.

5. Trim cracked edges before lifting the circle. The movement can exacerbate the cracks.

6. Working in sections, tuck the dough right into the corner and against the side of the tart tin to prevent air pockets, then use your fingers or rolling pin to push/trim the excess dough off the top. Freeze for at least 1 hour before blind baking. (Hold a little of the excess dough to patch any cracks after blind baking. With the remaining offcuts, stack and press together. They can be re-rolled twice.)

7. To blind bake, preheat the oven to 200°C (390°F). Cover the frozen dough with a piece of aluminium foil (dull side down), tucking it snugly into the corner of the tin. Fill the lined tin with approximately 750 g (1 lb 11 oz) caster (superfine) sugar. Place in the oven, then reduce the heat to 165°C (330°F) and bake for 50–60 minutes. Remove the foil and bake for another 5–10 minutes so the base crust is a biscuity brown colour. ---`
  },
  {
    id: 217,
    title: "Chocolate Rum Maple Pecan Pie",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "6–10",
    time: "1 hr 30 mins plus cooling",
    category: "Dessert",
    ingredients: [
      "1 × batch Brisee butter crust (page 71) or ½ batch Super flaky buckwheat crust (page 76), rolled into a 25 cm (10 in) pie dish or a 23 cm (9 in) round × 5 cm (2 in) deep tart tin and blind baked to golden brown",
      "Filling:",
      "180 g (6½ oz) whole pecans",
      "280 g/ml (10 oz) pure maple syrup",
      "160 g (5½ oz) demerara sugar",
      "150 g (5½ oz) egg (approx. 3 eggs)",
      "20 g (¾ oz) egg yolk (from approx. 1 egg, reserving the egg white to seal the tart shell)",
      "100 g (3½ oz) unsalted butter, super soft",
      "60 g/ml (2 oz) cream (35% milkfat)",
      "20 g/ml (¾ oz) dark rum (or extra maple syrup for booze-free)",
      "15 g (½ oz) Dutch (unsweetened) cocoa powder",
      "5 g (⅛ oz/½ teaspoon) vanilla paste",
      "4 g (⅛ oz/1 teaspoon) sea salt flakes",
      "To finish:",
      "200 g/ml (7 oz) thick cream (45% milkfat)",
      "10 g/ml (¼ oz) dark rum (optional)",
      "3 g (1/10 oz/¼ teaspoon) vanilla paste",
      "teeny pinch of sea salt flakes"
    ],
    method: `1. Heat your oven to 130°C (265°F) and scatter the pecans onto a shallow baking tray. Bake for 25–30 minutes until they're just starting to darken on the outside and are the palest brown inside – cut or snap one open to assess. Set 20 g (¾ oz) aside for the end decoration and use the rest for the filling. Keep the oven on 130°C (265°F) and set a rack on a low shelf and remove the upper racks.

2. Set up a double boiler: heat 5 cm (2 in) deep water in a 20 cm (8 in) saucepan to a low simmer and choose a heatproof bowl large enough that the base won't touch the water when resting on top of the saucepan.

3. Weigh all the remaining ingredients, except the pecans, into the bowl and whisk together thoroughly. The butter and cocoa will be lumpy but all will melt and combine together as it heats.

4. Set the bowl over the double boiler and whisk occasionally until the mix thickens and the chocolate and butter melt. This should take around 10 minutes. The mix will read 55–60°C (131–140°F) on a digital thermometer, and will look like a lustrous brown milkshake. Take care it doesn't overcook and get chunky/curdled at any stage. Scrape the filling into a jug. (If the mix does start cooking firm at the edge, act fast. Take the bowl off the double boiler and whisk vigorously to release the steam and regulate the temperature. If the mix gets very overcooked, strain out the cooked egg chunks and whisk the drained filling into a fresh whole egg. Continue!)

5. Place the blind-baked crust, still in the tin, on a shallow baking tray. If there are any large cracks or dipped sides, soften some leftover dough and gently patch any large fissures – taking care not to press hard and break the crust. Meticulously brush a light layer of the egg white on the inside of the tart to seal any fine cracks, then bake for 3 minutes to seal the egg white. See Don't leak: How to win at liquid-filling tart life (page 94). The pie police may imprison me for this but I declare that desperate dessert times call for desperate dessert measures. So, if you break the crust pre-fill, pop to the shop and buy a ready-baked pastry case/crust and continue your pie project. This filling will glorify any Plan B crust.

6. Bring the tart crust back out and crush the toasted pecans with force in your hands while letting them fall onto the base of the crust. (Par-crushed pecans give the top a nougatty texture and make cutting the tart easier than whole pecans.)

7. Return the crust to the oven. Keeping your eye on where the crust edge is lowest, carefully pour the filling into the crust, being careful not to overfill. Tease the pecans back up to float on the surface with your finger or a spoon, ensuring there are no pecan-less gaps on the top.

8. Bake for 50–60 minutes. The wobble check is different for this pie because of the crusty nut raft: touch the top of the pie to feel how cooked it is below. If liquid and jiggly, bake longer. Gently peel off a pecan from the centre to check underneath – it will look like a stable yet soft cream. There should be gooey residue on an inserted skewer (85°C/185°F internal).

9. Cool at room temperature for a least an hour (2 is good) or chill for a chewier bite. To finish, whip the cream with the rum, vanilla and salt and pile onto the centre of the cooled pie. With an offset spatula, gently spread the cream over the pie, leaving a 6 cm (2½ in) border all around so you can see the pie goodness underneath. Hold a handful of the reserved toasted pecans in your fist and crush them as you let them fall onto the cream (just like the filling). To serve, saw gently through the cream, pecan top and side crust with a fine serrated knife, clean the knife, then cut through fully along the slice line to chomp through to the base.`
  },
  {
    id: 218,
    title: "Vanilla Malted Milk Custard Tart",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "6–8",
    time: "1 hr plus chilling",
    category: "Dessert",
    ingredients: [
      "1 × batch Vanilla malt crème anglaise (page 262)",
      "1 × batch Crème fraîche shortbread crust (page 68) or Brisee butter crust (page 71) rolled into a 23 cm (9 in) round × 5 cm (2 in) deep fluted tart tin and blind baked (deeper tins are best to get that classic thick custard layer)",
      "30 g (1 oz) egg white (from approx. 1 egg), lightly whisked",
      "½ to 1 whole nutmeg, depending on your nutmeg love level"
    ],
    method: `1. Cook and strain the crème anglaise as per the recipe. This can be done just before baking the tart or the day before and slowly re-warmed. If the filling is cool, the tart will take longer to bake. Remove the vanilla pod. (Pre-cooking the filling makes a creamier baked custard.)

2. Preheat your oven to 120°C (250°F) and adjust the oven racks – set one in the lower part of the oven, then remove all the ones above so there's space to manoeuvre a jug in easily to pour the filling in later. (See Don't leak: how to win at liquid-filling tart life, page 94.)

3. Place the blind-baked crust, still in the tin, on a shallow baking tray. If there are any large cracks or dipped sides, massage a little leftover dough to a soft paste consistency and gently patch any large fissures – taking care not to press hard and break the crust. Then meticulously brush the inside of the tart with enough whisked egg white to lightly coat. I have given you a little extra mix in case you need it (slightly larger tin, super tall sides with no blind-baking shrinkage – you genius!). Save any excess for a personal serve of crème anglaise.

4. Return the baking tray and crust to the oven and bake for 3 minutes to seal the crust before filling. With the tart in place, and your eye on where the crust edge is lowest, carefully and slowly pour the custard into the crust to fill as far as you can. If your jug, when tilted, is too big for the oven, switch to a smaller cup to scoop out the last of the mix. Don't overfill, or the filling will cascade between the crust and tin.

5. Hover your microplane over the custard top and grate the nutmeg over, blanketing the top with a fine spiced snowdrift. (Hold tight to your nutmeg – if you lose control and it plonks into the custard, carefully fish it out and grate more nutmeg over the part where the nutmeg fell in. If you have an under-counter oven, a deep squat will be required. It's leg day! Phew!)

6. Set the timer for 40 minutes and then do the first wobble check. If it's still liquid, bake an extra 5 minutes and check again. Keep checking every 5 minutes until there is a 7 cm (2¾ in) diameter centre of quivering eggy (not milkshakey) wobble to the custard (78–80°C/172–176°F internal temperature). Keep in mind that the tart will continue cooking after the heat is turned off (like a steak does after grilling).

7. Turn the oven off and keep the door closed and leave for 5 minutes. The wobbly centre should have set firm and feel like a delicately bouncy custard trampoline when touched lightly with your fingertips. Leave it 5 minutes longer if it's not quite set.

8. Remove from the oven and allow to cool at room temperature for at least 2 hours, then chill for another hour to reach the optimal eating moment. If you have chilled your tart overnight, allow it to come to room temperature before eating. To slice, very gently slide your knife through the top custard skin and then push through the middle to crunch-cut the base. Grate extra nutmeg over the top, cut and eat your first wobbly slice. The inner tart sides left behind will bulge slightly, threatening to collapse. You have achieved tart nirvana. It is perfect. You are perfect. If the crust has broken, turn the filling into crème caramel. Pour a chestnut-coloured caramel made from boiling 150 g (5½ oz) caster (superfine) sugar and 50 g/ml (1¾ oz) water into a leakproof small loaf tin or 20 cm (8 in) shallow round tin. When the caramel has set but is still warm (a push mark from a spoon leaves a dent), pour the custard in. Bake at 140°C (285°F) in a water bath, covered tightly with foil (poke a few holes in the foil) for 80 minutes, until the custard has a viscous wobble (use the jiggle clues for the tart above). Cool in the water bath to room temperature and then chill for a minimum of 3 hours before unmoulding.`
  },
  {
    id: 219,
    title: "Jammy Crumble Crostata",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "6–8",
    time: "1 hr 30 mins plus freezing",
    category: "Dessert",
    ingredients: [
      "240 g (8½ oz) plain (all-purpose) flour",
      "80 g (2¾ oz) fine polenta",
      "50 g (1¾ oz) flaked almonds",
      "70 g (2½ oz) demerara (or other coarse) sugar",
      "2 g (1/16 oz/¼ teaspoon) fine sea salt",
      "2 g (1/16 oz/¼ teaspoon) baking powder",
      "170 g (6 oz) unsalted butter, cool and pliable",
      "60 g (2 oz) egg yolk (from approx. 3 eggs)",
      "finely grated zest of 1 lemon, orange or mandarin",
      "cooking oil spray",
      "300 g (10½ oz) jam",
      "sea salt flakes"
    ],
    method: `1. Make the dough by mixing all the dry ingredients, then rub the butter in until you have a breadcrumby texture. Loosen the egg yolk with a fork and stir in the zest. Add to the bowl with the dry ingredients and butter, massaging to a stiff dough. Divide the dough into two equal portions of 360 g (12½ oz) each, form each into a rough log and wrap in plastic wrap. Freeze for a minimum of 1 hour, or overnight.

2. When ready to assemble, preheat the oven to 180°C (360°F) and place a heavy baking tray in the oven to heat up too. Lightly spray a 24 cm (9½ in) round × 4 cm (1½ in) deep loose-bottomed tart tin OR 23 cm (9 in) square tin with cooking oil.

3. Start grating the first log of dough on the coarse side of a grater onto the work surface, then pile into the tart tin. Break any end nuggets up between your fingers – no bloody knuckles please. Level out the grated dough pile, then start to press down firmly. Push the dough a little higher on the sides to form a shallow dish for the jam. Re-spray the sides with cooking oil. (The slight shallow will hold the jam, preventing it from touching the sides and fusing to the tin during baking.)

4. Scrape the jam onto the base dough and smooth, leaving a clear 1 cm (½ in) border so the jam stays hidden (a hidden filling is my preferred aesthetic, but this also prevents side stickage).

5. Grate the second dough log on the coarse side of a grater for flossy flakes. When the inside of the box grater is two-thirds full, lift the grater off and start a new pile so the flakes don't get compacted. Pick up handfuls and, starting around the edges first, place gently and evenly on the top. Let it fall from your hands and remain fluffy. Even out the grated dough with light fingers, but don't compress – it will settle when baking. Place on the preheated tray in the oven.

6. Bake for 45–50 minutes until the top is toasted sandy brown. Cool for 30 minutes before unmoulding. Sprinkle a few salt flakes on top. Always perfect with ice cream. ---`
  },
  {
    id: 220,
    title: "Lemon Cream Tart",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "6–8",
    time: "1 hr plus resting",
    category: "Dessert",
    ingredients: [
      "1 × Brisee butter crust (page 71) rolled into a 24 cm (9½ in) round × 4 cm deep (1½ in) tart tin and blind baked to medium golden brown",
      "Lemon custard filling:",
      "300 g (10½ oz) egg (approx. 6 eggs)",
      "20 g (¾ oz) egg yolk (from approx. 1 egg, reserving the white to seal the tart shell)",
      "4 best lemons",
      "240 g (8½ oz) caster (superfine) sugar",
      "300 g/ml (10½ oz) cream (35% milkfat)",
      "1 g (1/32 oz/¼ teaspoon) sea salt flakes"
    ],
    method: `1. Fill a 25 cm (10 in) wide saucepan with 5 cm (2 in) of water, place on the stovetop and bring to a low simmer. Choose a stainless-steel bowl to sit on top that is slightly wider than the pan so the bottom of the bowl won't touch the water.

2. Into that bowl (before placing it over the saucepan), place the 300 g of egg and the yolk. Place the egg white in a separate small bowl and lightly whisk to break it up – you'll use this to seal the tart shell later.

3. Finely grate the zest of 1 lemon, then juice all the lemons, strain and weigh 180 g/ml (6½ oz) of juice. Add the zest into the juice and set aside. (For the next step, have all the components separate and ready to build the filling fast. This will stop the sugar and lemon juice reacting with the egg yolk and little hard orange lumps forming.)

4. Add the sugar into the egg bowl and hand whisk together until combined, but not frothy. Whisk in the lemon juice/zest, then whisk in the cream and salt until fully combined. Place the bowl on the double boiler, gently whisking often until the mix reaches 60°C (140°F) – around 10–12 minutes. The custard will get a little thicker, the foam will dissipate and the custard will turn a more sunshiny yellow.

5. If the filling cooks fast and gets chunky and set at the edges of the bowl, just give the mix a vigorous whisk off the stove to redistribute the heat. Pre-cooking the filling gives you a creamier mouthfeel and means the custard won't separate into layers during baking.

6. Remove the bowl from the heat and pour the filling through a fine sieve into a measuring jug. Discard the zest. If you have a little froth on the top you can spoon this off, but it's not vital. Set the filling aside at room temperature while you prepare the crust.

7. Preheat your oven to 120°C (250°F) and adjust the oven racks – set one in the lower part of the oven and remove all the ones above it, allowing space to manoeuvre a jug in easily to pour the filling in later. (See Don't leak: how to win at liquid-filling tart life, page 94.)

8. Place the blind-baked crust, still in the tin, on a shallow baking tray. If there are any large cracks or dipped sides, massage a little leftover dough to a soft paste consistency and gently patch any large fissures – taking care not to press hard and break the crust. Then meticulously brush the inside of the tart with the whisked egg white.

9. Return the baking tray and crust to the oven and bake for 3 minutes to seal the crust before filling. With the tart still in the oven, and your eye on where the crust edge is lowest, carefully and slowly pour the custard into the crust to fill as far as you can. If your jug, when tilted, is too big for the oven, switch to a smaller cup to scoop in the last of the mix. Don't overfill, or the filling will cascade between the crust and tin. (I have given you a little extra filling in case you need it (slightly larger tin, super tall crust sides with no blind-baking shrinkage – you genius!). You can cook the leftover on the double boiler to 80°C (175°F), then chill to set in a wee dish. Eat with cream.)

10. Bake for 40–50 minutes (I always check after 40, and then check in 5-minute increments) until there is a 7 cm (2¾ in) diameter centre of quivering, thickshakey filling in the middle of the tart. This wobbly centre will continue to cook and set firmer upon cooling. Turn the oven off, keep the door closed and leave for 5 minutes. The wobbly centre should have set firm and feel like the most delicate bouncy custard trampoline when touched lightly with your fingertips. Leave another 5 minutes if you think it's still a bit too wobbly. (I try to avoid breaking the surface with a probe thermometer but if you need the assurance, the read should be 70°C (160°F) internal before you turn the oven off to rest the tart.)

11. Remove from the oven and allow to cool at room temperature for at least 1 hour (longer for deeper tarts) before cutting the first slice. You can also chill to hasten the setting (and eating). (Cracks along the crustline will appear if overcooked or over time, if you keep the tart for a few days. To repair, a little smear across the crack towards the crust with a small palette knife will cover it up.)

12. Tart-eating temperature: Cool to room temperature for 1 hour, then chill for 30 minutes (unchilled is a little too tremulous). Or chill further for creamier, stable slices.

13. Dust with icing sugar and brûlée (see Burn it, page 93) or leave it pure sunshiny yellow. Overcooked? Slightly browned overcooked lemon tarts can be salvaged! Get the tart into the fridge as soon and as carefully as possible. When it is chilled to just cold, spread the top with billowy whipped cream and a fresh grating of lemon zest. Hello, lemon cream pie! Or follow the brûlée steps (see Burn it, page 93). The filling will be a little cottage cheesy curd-like at the side, but the centre should still be silky smooth and lemon delicious.`
  },
  {
    id: 221,
    title: "Cocoa Sour Cream Layer Cake",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "8–16",
    time: "2 hrs plus overnight",
    category: "Cakes",
    ingredients: [
      "cooking oil spray",
      "250 g/ml (9 oz/1 cup) water",
      "20 g (¾ oz) Dutch (unsweetened) cocoa powder, plus extra for dusting",
      "90 g (3 oz) good bittersweet chocolate – chopped or buttons",
      "5 g (⅛ oz/½ teaspoon) vanilla paste",
      "350 g (12½ oz) caster (superfine) sugar",
      "170 g (6 oz) unsalted butter, squidgy soft",
      "20 g/ml (¾ oz) vegetable oil",
      "300 g (10½ oz) soft plain (all-purpose) flour",
      "10 g (¼ oz/2 teaspoons) baking powder",
      "4 g (⅛ oz/heaped ½ teaspoon) bicarbonate of soda (baking soda)",
      "5 g (⅛ oz/heaped ½ teaspoon) fine sea salt",
      "150 g (5½ oz) egg (approx. 3 eggs), room temperature (or warm the uncracked eggs in warm water)",
      "240 g (8½ oz) full-fat sour cream, room temperature",
      "1 × batch German brown butter buttercream – Dark chocolate Adaptrix (page 251)",
      "125 g (4½ oz) fresh raspberries OR 30–40 g (1–1½ oz) extra freeze-dried raspberries",
      "20 g (¾ oz) freeze-dried raspberries",
      "extra cocoa for dust"
    ],
    method: `1. Preheat the oven to 160°C (320°F). Lightly spray the sides of two 20 cm (8 in) round × 5 cm (2 in) deep cake tins with cooking oil. Line the sides with baking paper strips, then line the base with a circle of baking paper.

2. Bring the water to the boil on the stove. Weigh the Dutch cocoa and chocolate together in a medium bowl, then weigh in 130 g/ml (4½ oz) boiling water. Let it sit for 30 seconds, then whisk until smooth. Add the vanilla paste. Chill the mix, stirring occasionally while you build the batter. (Boiling water awakens cocoa to be its most chocolatey self. Weigh the water after it boils for liquid precision – evaporation causes water weight loss.)

3. Put the sugar, butter and oil in the bowl of an electric stand mixer. Using the paddle attachment, cream the ingredients on speed 4 (below medium) for about 8 minutes until the mix is super pale and fluffy. Stop and scrape the bowl sides down twice during this process.

4. Swizzle the flour, baking powder, bicarb soda and salt in a bowl and set aside with a sieve ready. Still on speed 4 (below medium), add the egg in three batches, beating well between each addition and scraping down occasionally. (Adding eggs in batches keeps the base fluffy and not looking like curdled soup. So, add some egg, and don't add the next batch until the mix has re-fluffed.)

5. Remove the bowl from the mixer and transfer the mix into a large and wide mixing bowl. Sift over half the flour mix and start folding with a sturdy plastic spatula. When it is almost fully mixed in, fold in half the sour cream. Repeat with the remaining flour mix then sour cream. Finally, mix in the cooled cocoa/chocolate mix and ensure the final mix is uniformly brown with no streaks.

6. Divide the batter equally between the two prepared cake tins – about 700 g (1 lb 9 oz) in each – and lightly smooth the tops with an offset spatula. Transfer to the oven and bake for 45–55 minutes until the cake has risen proudly and cracked a little (this will settle to flat), and has a crisp, thin crust. A skewer inserted into the centre comes out clean (internal temperature is 95°C/203°F).

7. The cakes are VERY fragile. Cool the cakes in their tins on a wire rack for 8 minutes. Place a second wire rack or baking tray over the cakes and carefully flip them upside down. Remove the tins and paper carefully, then gently re-invert onto the wire rack so they are top side up again. Leave to cool for a few hours (up to overnight, ideally) before assembling. Chill them if you need extra layering security. While the cakes cool, make the buttercream.

8. To assemble, follow Lovely layer cake-ing (see page 144). Push fresh raspberries into the buttercream layer. Pile the buttercream on for the top coat, keeping the top thick. Push a deep swirl into the top. Run your offset spatula around the sides to expose a little of the cake. Dust extra cocoa powder across the top and strew a relaxed coronet of freeze-dried raspberries around the swirl edge – some left whole and some crushed into a ruby crumb. Post-strew, press the raspberries in lightly for a secure attachment to the buttercream. Serve at room temperature so the cake and buttercream textures are at their best! #### Layering structure: Top: Dutch cocoa dusting + fresh or freeze-dried raspberry crown Layer 4 (top): Cake layer + chocolate buttercream Layer 3: Cake layer + chocolate buttercream + fresh raspberries Layer 2: Cake layer + chocolate buttercream + fresh raspberries Layer 1 (base): Cake layer + chocolate buttercream + fresh raspberries`
  },
  {
    id: 222,
    title: "Flourless Chocolate Cake",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "6–10",
    time: "1 hr 30 mins plus cooling",
    category: "Cakes",
    ingredients: [
      "cooking oil spray",
      "150 g (5½ oz) unsalted butter",
      "140 g (5 oz) good bittersweet chocolate (50–60% cocoa)",
      "140 g (5 oz) good milk chocolate (30%-plus cocoa)",
      "140 g (5 oz) egg yolks (from approx. 7 eggs) + 210 g (7½ oz) egg whites (from approx. 7 eggs)",
      "100 g (3½ oz) dark brown sugar",
      "2 g (1/16 oz/½ teaspoon) sea salt flakes",
      "70 g (2½ oz) Dutch (unsweetened) cocoa powder, plus extra for dusting",
      "90 g (3 oz) crème fraîche",
      "3 g (1/10 oz/heaped ¼ teaspoon) cream of tartar",
      "140 g (5 oz) caster (superfine) sugar"
    ],
    method: `1. Preheat the oven to 160°C (320°F). Spray the base and side of a 20 cm × 7.5 cm (8 in × 3 in) round cake tin with cooking oil spray. Place 10 cm (4 in) tall baking paper strips along the tin wall, using cooking oil spray to seal the strips where they overlap. Place a snug paper circle on the base.

2. Make a double boiler by filling a saucepan with 5 cm (2 in) of water and bring to a low simmer on the stove. Chop up the butter and place with the chocolates in a 35 cm (13¾ in) heatproof bowl, then place over the pan. Heat until the chocolate and butter have just melted, stirring occasionally with a balloon whisk. Keep the mix warm – I usually turn the double boiler off but leave the bowl on top until I'm ready for the next step. (The temperature of the batter components is crucial: overheat the chocolate base and it will look like thick, oily lumps. You can keep using it – the cake will just bake flatter and denser. If the chocolate base is too cool, it will firm up by the time the whites are folded in, requiring more vigorous (air-killing) folding – 70°C (160°F) is ideal!)

3. While the chocolate melts, start the egg yolk foam. Whip the egg yolks, dark brown sugar and salt in the bowl of an electric stand mixer with the whisk attachment on speed 8 (under high) for 5 minutes until pale brown and thick. If you are a one-bowl house (like me), scrape the foam out into a small mixing bowl and set aside. (Egg yolk and sugar foams are sturdy and can hold more than egg white-based ones.)

4. Weigh the cocoa into a small bowl and set aside with a sieve for later. Weigh the crème fraîche into a container to heat it in (stovetop or microwave) and set aside for later.

5. Clean the stand mixer bowl well and put the egg whites and cream of tartar in. Using the whisk attachment, whip on speed 8 (under high) until the whites have changed from foamy to stiff and white – around 2–3 minutes.

6. Start adding the caster sugar to the whites – VERY gradually – about a heaped tablespoon every 30 seconds, so the whole process takes around 3–4 minutes. It is imperative to the success of the cake that the meringue is very stiff and shiny. Reduce to speed 1 (low) for 1 minute at the end to even out the air bubbles.

7. While the final sugar is being added to the meringue, return to building the chocolate base. Check your chocolate/butter mix is quite warm, then fold in the egg yolk foam. Sift over the cocoa powder and fold in. Heat the crème fraîche until melty/steamy (it doesn't matter if it looks curdled) and fold that in too. Finally, fold in one-third of the whipped meringue. When the first addition is almost completely incorporated (still streaky), fold in the remaining meringue until very few streaks remain. Do a final fold with a clean flexible plastic spatula to eradicate any final streaks. The mix should look fluffy, like chocolate mousse. Scrape the batter carefully into the lined tin. Smooth the top with an offset spatula. (Adding the second portion of whites/meringue before it's completely incorporated maintains more air overall. Concentrate on making the batter streak-free after the final whites addition.)

8. Bake for 45–55 minutes. The cake is cooked when there are puffed cracks at the edges, the top is matt dark brown and a poke of the tin produces a firm-set wobble (internal temperature 80–85°C/176–185°F). (If you are using a skewer to test the cake, there will be batter on the skewer but it will look gooey, not liquid.)

9. Remove from the oven and cool for a minimum of 2 hours (warm and fragile) or overnight (more set) before gently inverting the cake onto a cooling rack and then re-inverting it onto a cake stand. Dust with the extra Dutch cocoa. If leaving overnight to cool, drape a clean, dry tea towel (dish towel) over the top and leave at room temperature. (I love this cake the most when it has matured overnight. A cute little waist may form on the side of the cake if the cake is removed from the tin while too warm – totally natural as it is totally flourless. Allow the cake to cool in the tin overnight for a reduced waist. Overcooked cake will still be servable – just send to the table with some extra cream and juicy berries. Undercooked cake should have a sturdy wall around its too gooey centre. Serve as a molten chocolate pudding cake!)`
  },
  {
    id: 223,
    title: "Ban-Almond Double Crunch Cheesecake with Tropical Fruits",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "10–12",
    time: "2 hrs plus overnight",
    category: "Cakes",
    ingredients: [
      "cooking oil spray",
      "Toasted almond crumb:",
      "80 g (2¾ oz) raw (natural) almonds, skin on",
      "100 g (3½ oz) unsalted butter, roughly chopped",
      "80 g (2¾ oz) light brown sugar",
      "120 g (4½ oz) plain (all-purpose) flour",
      "2 g (1/16 oz/¼ teaspoon) fine sea salt",
      "Cheesecake filling:",
      "300 g (10½ oz) ripe banana (approx. 2–3 large), roughly torn",
      "120 g (4½ oz) caster (superfine) sugar",
      "20 g/ml (¾ oz) lemon juice",
      "1 g (1/32 oz/⅛ teaspoon) fine sea salt",
      "500 g (1 lb 2 oz) full-fat cream cheese, room temperature",
      "200 g (7 oz) egg (approx. 4 eggs)",
      "50 g (1¾ oz) crème fraîche",
      "1 tonka bean",
      "Tropical fruit topping:",
      "2 limes",
      "40 g (1½ oz) caster (superfine) sugar",
      "tropical fruits – passionfruit, pineapple, mango"
    ],
    method: `1. Preheat the oven to 140°C (285°F). Line a shallow baking tray with baking paper.

2. Start the crumb base by chopping the almonds finely by hand. Melt the butter (stovetop or microwave), then combine with the almonds and the remaining crumb ingredients in a wide mixing bowl. Mix together with your hands to very damp clumps. (Double-crust cheesecakes work best with a more buttery, moist crumb that are sturdier and prevent a too-dry, crumbly top crust.)

3. Scatter the mix onto the tray and bake for 15 minutes. Take the tray out and, using a metal spoon, stir and break up the mix to help the crumb brown evenly (it can darken faster on the base). Return to the oven and continue to bake for another 15 minutes, then cool.

4. Reduce the oven to 130°C (265°F). While the crumb cools, start the cheesecake mix by putting the banana flesh, sugar, lemon juice and salt into the bowl of a food processor. Whiz to a smooth liquid. Sometimes a chunk of banana will refuse to break down. Don't stress, it will yield when the cream cheese is added. (Adding the lemon juice with the banana will stop the flesh from oxidising.)

5. Add the softened cream cheese through the feed tube, breaking it into chunks as you add it. The goal is silky smooth, so stop the processor and scrape a few times or break up large chunks that aren't processing. (If you have a tiny processor (like me at home), process the banana/sugar with the cream cheese, then scrape the mix out into a bowl and whisk the rest of the ingredients in by hand.)

6. Weigh the egg and crème fraîche and finely grate the tonka bean on top. Add this in one addition and process until the mixture forms a smooth, homogenous mix. Hand whisk or strain any obstinate lumps out at the end if needed. This mix is deliriously good – like the most extra, extra banana smoothie. Transfer to a bowl and set aside. Clean the food processor bowl.

7. When the crumb has cooled, whiz in a food processor to a coarse damp sand consistency – a few small pea-sized almond pieces are fine to remain, and will give lovely texture. (Don't over-process or you'll end up with a buttery cookie paste!)

8. Lightly spray a 20 cm (8 in) round × 7.5 cm (3 in) deep cake tin with cooking oil and line the base and side with baking paper. Set up a high-sided roasting tin for the water bath and place a piece of paper towel in the base to stop the cheesecake tin slipping. (If you choose a tin where the base is welded to the side (or a springform tin), you will need to wrap the outside of the tin with a triple layer of extra-wide foil so water won't breach the tin. If you use a tin made from a single piece of metal, you won't need to do this – this is the type of tin that I prefer to use.)

9. Fill the base of the tin with half the crumb – approximately 160 g (5½ oz). Pack it down lightly – the weight and moisture of the cheesecake mix will do the rest of the work, and you don't want a base you have to really crunch through when eating. Reserve the remaining crumb for the top.

10. Pour the filling into the prepared cake tin, then place the cake tin in the roasting tin. Gently scatter the reserved crumb evenly over the top, being careful not to make any sudden movements that could slosh the filling and crumb together. With an angel's touch, smooth out the crumb top with an offset spatula. (Mythbuster: there is no need to re-bake the crumb base before filling. The base will hold together fine with the extra moisture from the filling.)

11. Pour enough hot tap water into the roasting tin to just reach the first joint on your index finger. (The finger depth gauge works better than trying to see how far the water is up the side of the dish, because water distorts depth perception.)

12. Carefully lift the roasting tray into the oven. Bake for 60–70 minutes until the cheesecake, when jiggled, barely wobbles. The internal temperature will be 70°C (158°F) – it can be hard to tell with a top crust, so internal temperature is the best way to achieve cheesecake confidence. (With its crunchy top crust, I bake this cheesecake a bit further. If the cheesecake is cooking too fast or far, the filling will puff and cause the crumb to crack on top. If this happens, lower the heat and continue to bake to doneness. The puffing will subside a little upon cooling. The best thing about water-bath baking is that it is super hard to fully overcook the cheesecake.)

13. When ready, turn the oven off and leave the door ajar for 30 minutes before removing the cheesecake. If you are using foil around the tin and you can see some water has breached the foil, lift the cheesecake tin out immediately and remove the foil so the base doesn't become sodden, then leave to cool to room temperature. Lightly cover with plastic wrap and refrigerate overnight until set.

14. The next day, juice the limes and simmer to a syrup with the caster sugar. Cut the tropical fruits into thin slices and lay on a plate. Cool the lime syrup, then pour it over the fruit. Set aside.

15. Immerse the tin in a shallow roasting tray of hot water for 20 seconds to warm the butter in the crust and loosen the cheesecake from the tin. Place a flat plate or board (the base from a tart tin works well here) on top of the cake in its tin. Flip over confidently and place the plate on the work surface. Lift a side of the tin and gently tease out the baking paper. This will loosen the cheesecake and, with a wiggle and a shake and a push on the base, it should release. Peel the paper off the crumb crust and re-invert. (If the cheesecake is stubborn and won't come out, warm the tin further by giving it a quick flash with a brûlée torch. Warming the butter in the base will help it release.)

16. Decorate the top with pretty and relaxedly strewn peeled slices of tropical fruits. Serve chilled.`
  },
  {
    id: 224,
    title: "Lemon (Make It Meyer If You Can) Buttermilk Chiffon Cake",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "10–16",
    time: "1 hr 20 mins plus cooling",
    category: "Cakes",
    ingredients: [
      "300 g (10½ oz) caster (superfine) sugar",
      "200 g (7 oz) soft plain (all-purpose) flour",
      "40 g (1½ oz) cornflour (cornstarch)",
      "15 g (½ oz/3 teaspoons) baking powder",
      "2 g (1/16 oz/¼ teaspoon) fine sea salt",
      "300 g (10½ oz) egg white (from approx. 10 eggs) + 140 g (5 oz) egg yolk (from approx. 7 eggs)",
      "4 g (⅛ oz/½ teaspoon) cream of tartar",
      "190 g/ml (6½ oz) buttermilk",
      "110 g/ml (4 oz) neutral vegetable oil",
      "finely grated zest and juice of 3 golfball-sized Meyer lemons",
      "½ × batch Citrus crisps (page 288) made with a Meyer lemon",
      "1 × batch Fluffy yoghurt frosting (page 259)"
    ],
    method: `1. Preheat the oven to 150°C (300°F). You will need a 25 cm (10 in) two-part angel food cake tin, preferably aluminium (NOT dark metal or non-stick). Do not grease the tin. (Contrary to everything else you know about cakes, this one needs an ungreased tin. The cake MUST stick to the side of the tin, especially when it is inverted, so it stays in the tin to cool. The sound of a chiffon cake falling out of the tin is heartbreaking and I never want that to happen to you. Set up a bottle to place the chiffon tin on. Check that the bottle is the right size for the hole in the tin. It is best not to face this question when you have a hot cake, quickly deflating, in your oven mitt. Found one that works? Great! Resume the bake.)

2. Weigh the sugar into a small bowl and then take out 2 tablespoons and set aside to add to the egg whites later on. Weigh the flours, baking powder and salt into a bowl and sift into a second bowl. Sift back into the original bowl, then set aside with a sieve on top. (Cornflour lightens the crumb colour to snowy white. The multiple siftings will merge the flours (which absorb moisture differently) so they enter the batter as equal starches.)

3. Put the egg white and cream of tartar in the bowl of an electric stand mixer. Using the whisk attachment, whip on speed 8 (under high) until the whites have changed from foamy to stiff and white. Just after you have started the whites, put the buttermilk, oil, egg yolks and finely grated lemon zest in a wide bowl and combine with a whisk.

4. Start adding the reserved sugar to the whipped whites in four additions. It is imperative to the success of the cake that the meringue forms very stiff-medium peaks. Reduce to speed 1 (low) for 1 minute to even out the air bubbles.

5. Sift the dry ingredients over the buttermilk/yolk/oil mix and whisk in by hand to form a loose batter, then gently and thoroughly fold in one-third of the meringue. Gently fold in the remaining meringue until no white streaks remain. Pour the mix into the ungreased angel food cake tin. The batter should come up to about 5 cm (2 in) from the top of the tin. (If the batter sits higher, it may bake and soufflé a little over the sides. To avoid this, give the batter a swizzle with a small knife in the tin.)

6. Wipe any batter smears that are around the side of the tin or on the centre tube, as they can impede the rise.

7. Bake for 55–60 minutes until golden and puffed. The cake around the inner tube should have a dry appearance. Remove from the oven and immediately invert the centre tube onto a bottle – carefully and with courage! Let it hang for 2–3 hours, until the base of the tin is completely cool to the touch.

8. While the cake bakes, start the citrus crisps so you can get them in the oven when the chiffon comes out.

9. Make the frosting. Strain and weigh the lemon juice, then reduce (see Reduce the juice, page 21) to a quarter of its original volume and stir into the softened Fluffy yoghurt frosting before topping the cake.

10. To release the cake, run a thin knife or metal offset spatula around the edge of the tin. This may take a little practice. Start where one of the legs is soldered on and shimmy the knife down alongside the rivet (if it's easier, lay the tin on its side to do this). Make sure the knife is super close to the tin and then, with a slight angle, drag the knife around the side of the tin to the next leg point. Repeat this action at each leg point. Do not run a knife around the centre tube – it will naturally release when cut from the base. Turn the chiffon cake out onto a serving plate and cut it from the base plate.

11. If there is a delay between unmoulding and frosting, wrap the cake in plastic wrap to prevent it drying out. The cooled cake can be removed from the tin and kept wide-side up and lightly wrapped for up to 2 days.

12. Spoon three blobs of the frosting on top and smooth to cover and just reach the edge. Angle your offset spatula to swipe the top frosting edge, making it sharp and neat. Don't worry about any errant smears underneath the frosting edge. Place the citrus crisps on top and serve at room temperature. The cake was hanging upside down and then fell out! This is because it was underbaked or the meringue wasn't folded into the base thoroughly. Discard it. I am so sorry it can't be saved, but the scraps are yours for snacking! If it didn't come out of the tin cleanly and looks messily hacked, make double the frosting and ice the top and sides like the Gingerspice angel food cake (see page 172). Press finely crushed white chocolate or Crisp rye streusel (page 274) on the sides. Pop the lemon slices on the top. Brava!`
  },
  {
    id: 225,
    title: "Chicory Caramel Mascarpone Layer Cake",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "8–16",
    time: "2 hrs plus overnight",
    category: "Cakes",
    ingredients: [
      "cooking oil spray",
      "330 g (11½ oz) unsalted butter, squidgy soft",
      "200 g (7 oz) dark brown sugar",
      "75 g (2¾ oz) caster (superfine) sugar",
      "100 g (3½ oz) vegetable oil",
      "320 g (11½ oz) soft plain (all-purpose) flour",
      "15 g (½ oz/3 teaspoons) baking powder",
      "2 g (1/16 oz/¼ teaspoon) bicarbonate of soda (baking soda)",
      "3 g (1/10 oz/heaped ¼ teaspoon) fine sea salt",
      "150 g (5½ oz) full-cream (whole) milk",
      "15 g (½ oz) chicory powder",
      "5 g (⅛ oz/½ teaspoon) vanilla paste",
      "250 g (9 oz) egg (approx. 5 eggs), room temperature (or warm the uncracked eggs in warm water)",
      "Dark caramel ganache:",
      "500 g (1 lb 2 oz) good white chocolate",
      "5 g (⅛ oz/½ teaspoon) vanilla paste",
      "6 g (⅛ oz/heaped ½ teaspoon) fine sea salt",
      "200 g (7 oz) caster (superfine) sugar",
      "50 g (1¾ oz) water",
      "400 g/ml (14 oz) cream (35% milkfat)",
      "50 g (1¾ oz) unsalted butter, soft and cubed",
      "Mascarpone whip:",
      "250 g (9 oz) mascarpone",
      "150 g/ml (5½ oz) cream (35% milkfat)"
    ],
    method: `1. Heat the oven to 135°C (275°F). Lightly spray the sides of two 20 cm (8 in) round × 5 cm (2 in) deep cake tins with cooking oil. Line the sides with baking paper strips, then line the base with a circle of baking paper.

2. Put the butter, sugars and oil in the bowl of an electric stand mixer. Using the paddle attachment, cream the ingredients on speed 4 (below medium) for about 4 minutes until the mix is pale malty brown and fluffy. Stop and scrape the bowl side down twice during this process.

3. Swizzle the flour, baking powder, bicarb soda and salt in a bowl and set to the side with a sieve ready. Lightly whisk the milk, chicory and vanilla together and set aside. Still on speed 4 (below medium), add the eggs in three batches, beating well between each addition and scraping down occasionally. (Adding eggs in batches keeps the base fluffy and not looking like curdled soup. So, add some egg, and don't add the next batch until the mix has re-fluffed.)

4. Remove the bowl from the mixer and push the mix off the paddle into a large and wide mixing bowl. Scrape out the remaining mix, sift over half the flour mix and start folding with a sturdy plastic spatula. When it is almost fully incorporated, fold in half the chicory milk. Repeat with the remaining flour mix then the remaining chicory milk.

5. Divide the batter equally between the two prepared cake tins – about 700 g (1 lb 9 oz) in each – and lightly smooth the tops with an offset spatula. Transfer to the oven and bake for 45–50 minutes until the cakes have risen proudly. A skewer inserted into the centre should come out clean (internal temperature is 95°C/203°F).

6. While the cakes bake, start the ganache so it has plenty of time to thicken. Weigh the chocolate, vanilla and salt into a large bowl and set aside. Read Caramel control (page 268): boil the sugar and water over a high heat until pale golden. Drop the heat and cook until dark brown and pluming with wisps of caramel smoke (190°C/375°F). Remove the saucepan from the heat and add the cream carefully, protecting yourself from spatters. Return the mixture to the heat to melt any hardened caramel. Pour the hot caramel cream over the chocolate and whisk slowly to melt. Cool for 5 minutes, whisking occasionally, then add the butter cubes one by one until dissolved. Set aside at room temperature to thicken slowly – 2 hours (or accelerate in the fridge), stirring every so often until it reaches a softly spreadable consistency – around 18°C (65°F). (If re-warming the ganache, it can appear oily on top. No stress, just completely melt to hot then re-cool, whisking often.)

7. Cool the cakes in their tins on wire racks for 8 minutes, then place a second wire rack or baking tray over the cakes and carefully flip them upside down. Remove the tins and paper carefully, then gently re-invert onto the wire rack so they are top-side up again. Leave to cool for a few hours (up to overnight, ideally) before assembling. Chill them if you need extra layering security. While the cakes cool, make the mascarpone whip by gently mixing the cream and mascarpone together until it holds its form – medium peak. Give it a vigorous whip if it is runny.

8. Follow Lovely layer cake-ing (page 144). On the base cake layer, smooth one-third of the mascarpone and drizzle on around 80 g (2¾ oz) of the ganache. Repeat this for the next layers, then place the top layer on. Smooth enough ganache (you will have spare) thickly over the sides and top, and use the tip of your offset spatula to kick up a little texture on the sides, leaving the top smooth. ---`
  },
  {
    id: 226,
    title: "Sumac Blackberry Shortcakes with Kefir Cream",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "6 shortcakes",
    time: "1 hr 10 mins",
    category: "Dessert",
    ingredients: [
      "1 × batch Sumac blackberries (page 279)",
      "cooking oil spray",
      "Shortcake:",
      "300 g (10½ oz) self-raising flour",
      "5 g (⅛ oz/heaped ½ teaspoon) fine sea salt",
      "3 g (1/10 oz/heaped ¼ teaspoon) bicarbonate of soda (baking soda)",
      "120 g (4½ oz) unsalted butter, cool and smooshable, sliced into small tiles",
      "2 large eggs, in shell",
      "200 g/ml (7 oz) kefir, cold",
      "Kefir cream filling:",
      "300 g/ml (10½ oz) cream (45% milkfat)",
      "100 g (3½ oz) kefir",
      "5 g (⅛ oz/½ teaspoon) vanilla paste"
    ],
    method: `1. Make the Sumac blackberries first, for a sumptuous soak.

2. In a wide mixing bowl, swizzle the flour, salt and bicarb soda together. Add the butter and smoosh between your fingers into thumbnail-sized flakes. The surrounding flour will just start to turn a pale yellow. Chill while you prepare the egg yolks.

3. Bring a small saucepan of water to just under a high-heat boil. Lower the eggs in on a slotted spoon and simmer for 9 minutes to hard-boiled. Cool immediately under cold water, then peel off the shell. Break the cooked white open and pluck out the yolky orbs. Set aside in a small fine sieve. (The expendable cooked egg whites can be chopped up into a herb mayo for a sandwich. Or a treat for your pet. Hi pups!)

4. Push the cooked egg yolks through the sieve with your fingers, then scrape the underside of the sieve to release the egg yolk threads. Toss lightly through the flour mix and chill while you get the tray ready. This dough has to be cold.

5. Line a 30 cm × 40 cm (12 in × 15¾ in) shallow baking tray with cooking oil spray and a piece of baking paper. Preheat your oven to 210°C (410°F).

6. Add the kefir to the flour mix and toss together with gentle intent to make a shaggy/clumpy dough. Don't overmix – you'll get tough biscuits. Add a sprinkle of extra kefir if it needs – kefir can vary in viscosity (and therefore) moistening power.

7. Place the clumpy dough mass on a lightly floured surface, clean your fingers and then press the dough into a rectangle around 25 cm × 10 cm (10 in × 4 in). Push a bench scraper against the sides to keep the edges neat. Fold into thirds like a doughy business letter, then pat out again to 25 cm × 10 cm (10 in × 4 in). (Feel free to roll with a pin if that feels more comfortable.)

8. Trim 1–2 mm (1/16 in) off all the edges to allow for an unimpeded edge crust rise. Cut into six even bars and space 2 cm (¾ in) apart in a row on the baking tray. You can freeze them at this point and bake them later/the next day. (Freezing is a helpful prep step and gives the baked shortcake more defined edges.)

9. Bake for 12–15 minutes, until the shortcakes are deep honey golden (internal temperature 90°C/195°F). The probe may look gummy with dough but the biscuit will continue to cook as it rests post-bake. Cool completely for 30 minutes before filling.

10. While they cool, hand whip (my preferred method, but beaters are fine) the kefir cream filling ingredients together to billowy soft peaks and keep chilled.

11. To fill, split each shortcake with small serrated knife. Spoon a generous spoonful of the macerating blackberry syrup on each exposed crumb side. Divide the berries between the bars and top with a luxurious scoop of the kefir whip.`
  },
  {
    id: 227,
    title: "Cold-Start Thick Custard",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "320g (small batch)",
    time: "15 mins plus 1 hr cooling",
    category: "Basics",
    ingredients: [
      "Small batch:",
      "50 g (1¾ oz) caster (superfine) sugar",
      "20 g (¾ oz) cornflour (cornstarch)",
      "1 g (1/32 oz/⅛ teaspoon) fine sea salt",
      "40 g/ml (1½ oz) cream (35% milkfat)",
      "40 g (1½ oz) egg yolk (from approx. 2 eggs)",
      "200 g/ml (7 oz) full-cream (whole) milk",
      "4 g (⅛ oz/½ teaspoon) vanilla paste, or ½ vanilla bean"
    ],
    method: `1. In a medium bowl, weigh the sugar, cornflour, salt and cream. Add the egg yolks last and hand whisk to make a creamy paste. Stream the milk in then the vanilla (paste or scraped pod and seeds) and whisk well. Scrape the mix into a 20 cm (8 in) saucepan. (Adding the egg yolks last helps stop them forming little hard orange 'cooked' granules at the start.)

2. Place the saucepan on a medium-high heat and hand whisk at a slow pace to allow the heat to suffuse through the mix. Work the small balloon whisk into the corners of the saucepan (where the custard thickens first). After around 3 minutes of whisking, the custard will start to look like a creamy liquid.

3. Speed up the whisking now – the custard will thicken fast. It will look lumpy but just whisk quickly and it will all come together into an evenly thick paste in another 1 minute.

4. Don't give up at the lumpy stage. It is NOT failure – just the custard cooking at different rates. Keep whisking to achieve silky, evenly thick success.

5. As soon as it looks smooth and thick, slow down the whisking and wait for a few burp-like bubbles to pop over the surface. It's a super thick custard and your whisk should leave obvious furrows as it moves through the mix. (Letting the custard visibly boil means the starches are fully cooked, making a thick, stable custard.)

6. Take the pan off the heat and remove the vanilla pod (if using). Scrape the custard into a bowl and press a piece of plastic wrap on the surface of the custard to prevent a rubbery skin forming. Chill for at least 1 hour. If you haven't been moving the custard well enough as it cooks, you will notice brown flecks of overcooked custard starting to show. To fix this, use a spatula to push the custard through a sieve into a clean bowl at the end of cooking. If, after chilling, the custard appears gloopy then it's undercooked. Simply return it to a saucepan over a low heat and VERY slowly bring it to the boil again. ---`
  },
  {
    id: 228,
    title: "German Brown Butter Buttercream (or GBBBC)",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "550g buttercream",
    time: "1 hr",
    category: "Basics",
    ingredients: [
      "1 × small batch Cold-start thick custard (page 247)",
      "240 g (8½ oz) unsalted butter, squidgy (at approx. 20°C/70°F)",
      "40 g (1½ oz) crème fraîche (at approx. 20°C/70°F)"
    ],
    method: `1. When the custard is cooked, cool to approximately 20–30°C (70–85°F) – it will take about 30 minutes at ambient temperature – stirring regularly to prevent a skin forming. The custard can be cooked the day before and gently warmed back to target temperature in the microwave or over a double boiler.

2. When the custard is cooled, place it in a stand mixer bowl with 160 g (5½ oz) of the butter and the crème fraîche. Attach the whisk and whip on speed 5 (medium) for 3–4 minutes. Stop and scrape down the sides a few times.

3. Don't panic! At this stage, the mix will look lumpy and sometimes a broken/split mess, but the hot brown butter will elevate the temperature and bring it back to smooth and creamy. If the buttercream still looks broken after adding the brown butter, elevate the temperature again by scooping out a heaped spoonful, warming it to melty hot, then streaming it back in. Keep warming and whipping, and never ever give up on a buttercream!

4. While the mix whips, cook the remaining 80 g (2¾ oz) butter over a medium-high heat until it's a light toasted brown and bubbling hot. Immediately slow the mixer to low speed and stream the butter slowly into the custard mix while the mixer is still whipping. Stop and scrape the sides, then increase to speed 8 (under high) and whip for another 5–6 minutes to smooth fluffiness.

5. See Buttercream top tips (page 252) for extra info.`
  },
  {
    id: 229,
    title: "Vanilla Malt Crème Anglaise (Thin Custard)",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "960g custard",
    time: "30 mins",
    category: "Basics",
    ingredients: [
      "180 g (6½ oz) egg yolk (from approx. 9 eggs)",
      "90 g (3 oz) sweetened condensed milk",
      "40 g (1½ oz) barley malt extract/syrup (Barley malt syrup is readily available in supermarkets – look near the honey. Don't use the powder.)",
      "1 g (1/32 oz/¼ teaspoon) sea salt flakes",
      "1 vanilla bean, split and scraped OR 10 g (¼ oz) vanilla paste",
      "250 g/ml (9 oz) full-cream (whole) milk",
      "400 g/ml (14 oz) cream (35% milkfat)"
    ],
    method: `1. Set up a double boiler by filling a 25 cm (10 in) wide saucepan with 5 cm (2 in) of water. Place it on the stovetop and bring to a low simmer. Choose a stainless-steel bowl to sit on top that is slightly wider than the pan. Don't let the bottom of the bowl touch the water. (Just a thing before we start: the custard needs to cook to a spot-on 80°C (175°F). Past that, you'll find yourself in the Valley of Broken Custard (it will look split, curdled or separated). Hover the thermometer tip into the custard, making sure it doesn't touch the side. If the thermometer tip hits the bowl, the temperature read will be higher and your custard won't actually be cooked enough.)

2. Put the egg yolk, condensed milk, malt syrup, salt and vanilla seeds or paste in the stainless-steel bowl and hand whisk until the mixture forms a creamy paste – it doesn't have to be pale and fluffy. Whisk in the milk and cream and add in the scraped-out vanilla bean pod (if using). Place the bowl on the double boiler. Using the hand whisk, whisk the custard occasionally until the mix comes up to 70°C (160°F).

3. Sometimes, as you are whisking, you may notice the custard has set at the bottom or side of the bowl. Don't panic! Just give it a brisk whisk and take the temperature again – as long as you are still under 80°C (175°F) the whole mix isn't overcooked. Continue!

4. After the custard reaches 70°C (160°F), it's time to switch the whisk for the spatula and become a full-time custard carer. Constantly and gently stir/scrape the custard until it reaches the 80°C (175°F) target. If you don't have a thermometer, use visual clues – the custard will be thicker and glossier. The foam will have dissipated and the custard will be buff coloured, like a manila folder. It will have a soft custardy quiver when you lightly tap the surface with your spatula.

5. Remove the bowl from the pan, strain through a fine sieve into a fresh bowl, then use a whisk to stir often (not briskly) at room temperature for about 10 minutes to keep releasing the heat. Return the scraped vanilla bean to the anglaise so it can keep on releasing its floral goodness for as long as the custard is around.

6. Cool to lukewarm, then chill in a bottle or jar. If storing in a bowl or tub, press a piece of plastic wrap onto the surface to prevent a skin forming. Pour with abandon or take sneaky sips while it graces your fridge. If it does start to look split, there are three fixes. Use one or multiple: 1. Immediately scrape the mix into a fresh bowl (this stops the heat) and whisk furiously to reduce the temperature. 2. Add a good slurp of cold cream to quickly cool it down. 3. Pour the custard into a food processor or blender and whiz until smooth. The custard may retain a little graininess but will still be pourable. If it is too grainy (feels textured on your palate), it's R.I.P. custard.`
  },
  {
    id: 230,
    title: "Sumac Blackberries",
    author: "Natalie Paull",
    book: "Beatrix Bakes: Another Slice",
    serves: "400g macerated berries",
    time: "10 mins plus macerating",
    category: "Basics",
    ingredients: [
      "400 g (14 oz) blackberries",
      "80 g (2¾ oz) sugar",
      "40 g/ml (1½ oz) lemon juice",
      "1 g (1/32 oz/¼ teaspoon) sea salt flakes",
      "10 g (¼ oz) sumac"
    ],
    method: `1. Start with the blackberries so they get a long, luxurious maceration by picking through your bowl (non-reactive, please) of blackberries and halving roughly a quarter of them. (Be mindful of the starting size of your fruit pieces, as macerating shrinks pieces to around ¾ of their original size.)

2. Toss gently with the sugar, lemon juice, salt flakes and sumac. Cover and leave at room temperature for up to 3 hours. Chill if you need to hold onto them longer.`
  },
  {
    id: 231,
    title: "Prawn, okra & mango juice stew",
    author: "Ixta Belfrage",
    book: "Fusão",
    serves: "4",
    time: "20 mins",
    category: "Seafood",
    ingredients: [
      "400g peeled and deveined king prawns (800g if starting with shell-on prawns)",
      "200g okra, halved diagonally",
      "2 bird's-eye chillies, thinly sliced into rounds, plus extra to serve",
      "3 tbsp olive oil, plus extra for cooking",
      "1 tsp fine sea salt",
      "1½ tsp ground cumin",
      "¼ tsp ground turmeric",
      "¼ tsp ground cinnamon",
      "15 saffron threads",
      "60 twists of freshly cracked pepper",
      "flaked sea salt",
      "1 lime, halved",
      "Broth:",
      "300g mango juice (see note)",
      "50g water",
      "35g tomato purée/paste",
      "1½ tbsp ginger–garlic mix (page 26, or 1 large garlic clove + 10g peeled fresh ginger + ⅛ tsp fine sea salt, very finely minced together)"
    ],
    method: `1. Put the prawns, okra and chillies into a large bowl with the oil, salt, spices, saffron and pepper. Mix and leave to marinate for 10 minutes.

2. In a separate bowl, whisk together the mango juice, water, tomato paste and ginger–garlic mix.

3. Lightly grease a 30cm sauté pan and place on a high heat. Once hot, add the prawns, okra and marinade, spread out as much as possible and fry undisturbed for 2 minutes, then stir-fry for another 30 seconds to 1 minute, or until the prawns are all pink. Pour over the broth, cover with a lid and cook until the broth is just hot, 2–3 minutes. Don't overcook – you want the okra to remain vibrant and crunchy, and the prawns juicy.

4. Squeeze over plenty of fresh lime and serve. Note: Make sure you're using juice with no added sugar or fake flavourings. If you can't get pure mango juice, mango and apple juice would also work well, and pineapple juice would be a good alternative. ---`
  },
  {
    id: 232,
    title: "Coconut & cassava fried fish",
    author: "Ixta Belfrage",
    book: "Fusão",
    serves: "4 as a snack",
    time: "20 mins plus marinating",
    category: "Seafood",
    ingredients: [
      "400g firm, skinless fish (such as sea bass, sea bream, tilapia)",
      "200g full-fat coconut milk (from a tin, not carton; mix well before measuring)",
      "2 tsp lime juice",
      "10g fine sea salt",
      "500g mild/light olive oil, for shallow-frying",
      "5g mix of fresh coriander and small basil leaves",
      "flaked sea salt",
      "1 lime and 1 tangerine, to serve",
      "Coating:",
      "100g desiccated coconut",
      "100g farinha de mandioca or polenta (see intro)",
      "30g cornflour",
      "½ tsp medium curry powder, plus extra to serve",
      "½ tsp fine sea salt",
      "plenty of freshly cracked pepper"
    ],
    method: `1. Cut the fish into diagonal strips weighing around 25g each.

2. Put the coconut milk, lime juice and salt into a medium container, mix well, then add the fish and gently stir to coat. Marinate for up to 2 hours at room temp, but preferably overnight, refrigerated (in which case remove from the fridge 1½ hours before frying).

3. Thoroughly mix all the coating ingredients together in a medium container.

4. A few strips at a time, remove the fish from the marinade – you want the strips to be covered in the coconut milk but not dripping – and place in the container of coating ingredients. Turn to thoroughly coat each piece, squeezing to help the coating adhere to the fish. Place the coated fillets on a tray and continue with the rest.

5. Line a flat tray with kitchen paper.

6. Put the oil into a medium pan and place on a medium heat. Once the oil is hot (180°C, if you have a temperature probe), carefully lower the fish pieces into the oil (it should sizzle if the oil is hot enough) and fry, turning every now and then, until crisp and golden brown all over (1½–2 minutes). Use a slotted spoon to transfer the fried fish to the lined tray, then continue frying the rest.

7. Use the slotted spoon to remove all the bits from the oil. Very carefully add the herbs to the oil (stand back, as the oil may spit) and very quickly fry until crisp and bright green – this should only take about 10 seconds, so keep a close eye on it. Remove with a slotted spoon.

8. Transfer the fish to a platter and top with the crispy herbs. Finish with flaked salt and curry powder, squeeze over some fresh lime and tangerine juice and serve. ---`
  },
  {
    id: 233,
    title: "Coconut chicken with charred okra",
    author: "Ixta Belfrage",
    book: "Fusão",
    serves: "4",
    time: "1 hr 20 mins",
    category: "Poultry",
    ingredients: [
      "8 chicken drumsticks",
      "1 Scotch bonnet chilli, whole (optional)",
      "Sauce:",
      "1 tbsp olive oil",
      "1 tsp Urfa chilli",
      "1 tsp ground coffee",
      "1 tsp fine sea salt",
      "½ tsp smoked paprika",
      "about 20 twists of freshly cracked pepper",
      "Marinade:",
      "1 x 400g tin of full-fat coconut milk",
      "150g sweet cherry tomatoes",
      "1 red bell pepper, deseeded and quartered (170g)",
      "3 small garlic cloves, peeled",
      "5g fresh ginger, peeled",
      "1 Scotch bonnet chilli, deseeded and finely chopped (or a milder chilli if you prefer)",
      "2 tbsp runny honey (or maple/agave syrup)",
      "1 tbsp red palm oil (see page 20) or coconut oil",
      "1½ tsp fine sea salt",
      "1 tsp rice vinegar",
      "½ tsp medium curry powder",
      "¼ tsp smoked paprika",
      "¼ tsp ground turmeric",
      "about 50 twists of freshly cracked pepper",
      "To serve:",
      "140g okra, halved at an angle",
      "olive oil",
      "15g picked fresh coriander leaves",
      "15g spring onions, green ends thinly sliced",
      "2 limes, halved",
      "rice or flatbreads"
    ],
    method: `1. Put the chicken and all the marinade ingredients into a large bowl and mix very well to coat the chicken evenly.

2. Put all the sauce ingredients into a blender and blitz until smooth.

3. Heat a 26cm-wide high-sided pan, for which you have a lid, on a high heat. Once hot, add the chicken drumsticks, spaced apart as much as possible. Fry for about 8 minutes, turning every 2 minutes until browned all over.

4. Pour the sauce into the pan and mix so all the chicken drumsticks are coated. Add the whole Scotch bonnet (if using), cover with a lid and cook on high for 5 minutes. Lower the heat all the way down and cook for another 40 minutes, until the chicken is very soft. Leave to rest for 10 minutes. Squeeze the Scotch bonnet into the sauce to release its flavour (if using).

5. Meanwhile, heat a frying pan on a high heat. Toss the okra with a little oil and fine salt, then add to the hot pan. Cook for about 6 minutes, turning a few times until charred all over. In a separate bowl, toss the charred okra with the coriander and spring onions.

6. Squeeze the juice of ½ a lime over the chicken, top with the okra and herbs and serve with rice or flatbreads and the rest of the limes. Note: The marinade will make the pan a bit smoky, so make sure to open windows and turn on the extraction. ---`
  },
  {
    id: 234,
    title: "Lamb with pineapple pimenta & toasted cassava",
    author: "Ixta Belfrage",
    book: "Fusão",
    serves: "4",
    time: "30 mins",
    category: "Lamb",
    ingredients: [
      "1 extra ripe pineapple (1.2kg)",
      "2 large yellow tomatoes (500g)",
      "flaked sea salt",
      "4 x 125g lamb neck fillets (500g)",
      "5g mint leaves",
      "1 lime, halved, to serve",
      "Marinade:",
      "20g ghee (from a jar, not a tin) or butter, softened",
      "1 tbsp olive oil",
      "2 tsp fine sea salt",
      "1 tsp ground urucum (aka annatto/achiote, see page 23) or ¼ tsp sweet paprika and plenty of freshly cracked pepper",
      "1 tsp Urfa or chipotle chilli flakes",
      "Pickled shallots:",
      "1 banana shallot, thinly sliced into rounds",
      "3 tbsp lime juice",
      "½ tsp fine sea salt",
      "Toasted cassava:",
      "2 tbsp farinha de mandioca or polenta (see intro)",
      "1 tbsp black sesame seeds",
      "1 tsp flaked sea salt",
      "½ tsp medium curry powder",
      "Dressing:",
      "60g pineapple pimenta (page 30)",
      "1½ tbsp lime juice",
      "1 tbsp runny honey (or maple/agave syrup)",
      "2 tsp rice vinegar"
    ],
    method: `1. Peel and core the pineapple. Halve lengthways, then use half to make the pineapple pimenta (page 30) or skip to the next step if you have some already made.

2. Cut the other half of the pineapple into 4mm-thick slices. Slice the tomatoes into 4mm-thick rounds. Arrange on a platter, sprinkle with flaked sea salt and set aside.

3. Mix all the marinade ingredients together in a bowl, add the lamb and mix to thoroughly coat the fillets. Set aside to marinate for 1 hour at room temperature.

4. Put all the pickled shallot ingredients into a small bowl and mix. Set aside.

5. Preheat the oven to 170°C fan/190°C. Prepare a baking tray to finish the lamb in the oven.

6. Put all the toasted cassava ingredients into a medium frying pan and place on a high heat. Cook for about 5 minutes, tossing the pan until the cassava is golden brown and toasted. Transfer to a bowl and put the pan back on a high heat.

7. Make sure the pan is very hot, then add the lamb, spaced apart. Fry for 3 minutes or until nicely browned. Flip and cook for another 3 minutes on the other side, or until browned. Flip to cook on the last two sides for about 1 minute each, or until browned.

8. Transfer to the prepared baking tray and roast in the oven for 3 minutes, then flip the fillets and cook for another 3 minutes. Remove from the oven, transfer the lamb to a board or plate and set aside to rest for 15 minutes.

9. Meanwhile, mix all the dressing ingredients together.

10. Slice the lamb into ¾cm-thick slices and season generously with flaked sea salt. Arrange on top of the sliced tomatoes and pineapple, then spoon over plenty of the dressing.

11. Finish with the pickled shallots, mint leaves and some of the toasted cassava and sesame mix, crushing it between your fingertips. Squeeze over some fresh lime juice and serve. ---`
  },
  {
    id: 235,
    title: "Charutos with spicy tomato broth & garlic oil",
    author: "Ixta Belfrage",
    book: "Fusão",
    serves: "12 rolls",
    time: "30 mins",
    category: "Lamb",
    ingredients: [
      "250g rainbow chard or Swiss chard",
      "1 tbsp olive oil",
      "1 Scotch bonnet chilli",
      "2 limes, halved",
      "Filling:",
      "400g lamb mince",
      "40g tomato purée/paste",
      "15g fresh coriander, finely chopped",
      "½ a brown onion, peeled and grated (60g)",
      "1 garlic clove, finely grated/crushed",
      "½ tsp medium curry powder",
      "½ tsp dried mint",
      "1 tsp fine sea salt",
      "¼ tsp ground allspice",
      "about 50 twists of freshly cracked pepper",
      "Broth:",
      "15g tomato purée/paste",
      "¼ tsp fine sea salt",
      "Garlic oil:",
      "1½ tbsp olive oil",
      "20g salted butter",
      "3 garlic cloves, very finely chopped",
      "¼ tsp Urfa chilli flakes",
      "⅛ tsp fine sea salt"
    ],
    method: `1. Put all the filling ingredients into a bowl, mix well and set aside.

2. Fill your kettle to its max and boil. For the broth, whisk 200g of boiling water with the tomato purée and salt in a medium bowl. Set aside.

3. To blanch the leaves, hold the bunch of chard by the stalk over a large pan (see photo overleaf). Pour the rest of the boiling water from the kettle all over the leaves, to soften them and make them easier to roll.

4. Cut the stalks off the leaves (check the photo overleaf to see how much stalk to cut off). Chop 100g of the stalks as finely as possible and mix with the lamb filling. Use the rest of the stalks in another recipe.

5. Clean your surface and lightly grease with olive oil. Lay the leaves flat, rib side up, taking care not to rip them. If the leaves are larger you'll need just one per roll; if they're smaller you may need to use two or three overlapping each other – as per the photo overleaf.

6. Fill each leaf with about 50g of the lamb filling, then fold in the sides and roll them up tightly. You should make about 12 rolls. Place on a tray, seam-side down.

7. Place a 28cm-wide pan, for which you have a lid, on a high heat. Add 1 tablespoon of olive oil and once hot, place the chard rolls in the pan, seam side down. Fry for 2½ minutes on each side, so both sides are nicely browned. Pour over the tomato broth and add the whole Scotch bonnet. Turn down the heat to low, cover with a lid and cook for 4 minutes.

8. Meanwhile, put all the garlic oil ingredients into a small saucepan on a medium heat. Gently cook for 3 minutes, or until the garlic is soft, golden brown and fragrant (take care not to burn the garlic!).

9. Squeeze the Scotch bonnet into the sauce to release its flavour. Drizzle the rolls with some of the garlic oil, serving the rest on the side. Squeeze over plenty of fresh lime juice, and serve. ---`
  },
  {
    id: 236,
    title: "Chicken in beetroot sauce",
    author: "Ixta Belfrage",
    book: "Fusão",
    serves: "4",
    time: "1 hr 45 mins",
    category: "Poultry",
    ingredients: [
      "Marinade (tempero verde):",
      "100g olive oil",
      "50g spring onions (about 3), roughly chopped",
      "25g fresh coriander",
      "25g fresh parsley",
      "15g garlic (about 3 cloves)",
      "10g fresh ginger, peeled",
      "1 mild green chilli, stalk removed",
      "1 tsp fine sea salt",
      "Chicken:",
      "4 skin-on chicken drumsticks",
      "4 skin-on, bone-in chicken thighs",
      "1 tbsp rice vinegar",
      "fine sea salt",
      "olive oil",
      "2 small brown onions, peeled and finely chopped (220g)",
      "¾ tsp ground ginger",
      "¾ tsp ground cumin",
      "freshly cracked pepper",
      "500g beetroot juice",
      "2 lemons, halved"
    ],
    method: `1. Put all the ingredients for the marinade into a food processor and pulse to get a finely chopped paste.

2. Put the chicken into a large bowl with 60g of the marinade, the rice vinegar and 1 teaspoon of fine sea salt. Mix well and leave to marinate for 20 minutes.

3. Place a 30cm casserole pan (for which you have a lid) on a medium–high heat and brush with a little oil. Once hot, add the chicken and fry for 8–10 minutes, turning halfway until browned on both sides. Don't worry if the bottom starts to catch and burn – this is creating flavour and depth that you'll scrape into the sauce later. Transfer the chicken to a plate.

4. Without cleaning the pan, add 1 tablespoon of olive oil, the onions, tomatoes, spices, ¾ teaspoon of fine sea salt and plenty of freshly cracked black pepper (about 100 twists of the grinder). Fry, stirring, until soft and deeply browned, 8–10 minutes. Again, don't worry that the mixture is catching.

5. Pour over the beetroot juice and use a wooden spoon to get all that flavour off the bottom of the pan and into the sauce. Return the chicken to the pan, skin side down, then cover with a lid. Turn the heat all the way down and cook for 45 minutes.

6. Remove the lid and turn the chicken skin side up. Increase the heat to medium and continue to cook, uncovered, for 12–15 minutes, stirring every now and then, until the sauce has thickened and reduced to the consistency in the picture.

7. Leave to rest for 5 minutes, then skim away any excess fat. Mix 2 tablespoons of the marinade with the juice of a lemon and serve with the chicken, along with more lemon wedges. Note: You can use a whole chicken chopped into parts instead of the legs and thighs, if you prefer, in which case use the carcass to make a stock for another recipe (e.g. page 96). ---`
  },
  {
    id: 237,
    title: "Slow-cooked pineapple pork with green vinagrete",
    author: "Ixta Belfrage",
    book: "Fusão",
    serves: "4",
    time: "3 hrs 15 mins",
    category: "Pork",
    ingredients: [
      "1kg pork collar or shoulder",
      "180g soft, extra ripe pineapple, cut into 4cm pieces",
      "1 lime, halved",
      "Sauce:",
      "1 litre pineapple juice",
      "1 medium brown onion, peeled, halved and thinly sliced (120g)",
      "4 garlic cloves, peeled",
      "2 cinnamon sticks",
      "1 Scotch bonnet chilli",
      "½ tsp sweet paprika",
      "1 tbsp ground urucum (aka annatto/achiote, see page 23) or add another ½ tsp sweet paprika",
      "1 tsp smoked chilli flakes (such as Urfa, chipotle or ancho)",
      "1 tbsp rice vinegar",
      "½ tbsp fine sea salt",
      "½ tbsp mixed peppercorns, crushed",
      "Vinagrete:",
      "15g fresh coriander",
      "½ a brown onion, peeled",
      "1 green chilli",
      "4 tbsp olive oil",
      "2 tsp rice vinegar",
      "¼ tsp fine sea salt"
    ],
    method: `1. Preheat the oven to 150°C fan/170°C.

2. Remove the skin from the pork and cut it into 7cm chunks. Put the pork and all the ingredients for the sauce into a 30cm Dutch oven or casserole pot with a lid. Mix well, then cover the pork with a circle of parchment paper and place the lid on the pot. Transfer to the oven for 2½ hours.

3. After 2½ hours, increase the oven temperature to 190°C fan/210°C. Remove the pot from the oven and take off the lid and parchment. Add the pineapple pieces, stir gently and return to the oven for 20 minutes, uncovered, until the meat has browned on top and the fruit has softened. Remove the Scotch bonnet (squeeze it first to release its flavour into the sauce). Stir the pork together with the sauce and leave to rest for 15 minutes.

4. For the vinagrete, very finely chop the coriander, onion and green chilli and mix with the oil, vinegar and salt.

5. Squeeze the juice of a lime over the pork, spoon over the vinagrete and serve. ---`
  },
  {
    id: 238,
    title: "Picadinho & sweet potato bake",
    author: "Ixta Belfrage",
    book: "Fusão",
    serves: "6",
    time: "1 hr 10 mins",
    category: "Beef",
    ingredients: [
      "1kg beef mince",
      "2 red romano peppers, deseeded and finely chopped",
      "900g sweet potatoes, peeled and roughly grated",
      "3 tbsp olive oil",
      "½ tsp fine sea salt",
      "30g Parmesan, finely grated",
      "100g yoghurt, to serve",
      "1 lime, halved, to serve",
      "Umami paste:",
      "2 brown onions, peeled and roughly chopped (240g)",
      "8 garlic cloves, peeled (25g)",
      "4 mild red chillies, deseeded and roughly chopped",
      "120g olive oil",
      "160g tomato purée/paste",
      "40g dried mixed/wild mushrooms",
      "1 tbsp rice vinegar",
      "1 tbsp Worcestershire sauce",
      "2½ tsp fine sea salt",
      "2 tsp ground cumin",
      "½ tsp ground cinnamon",
      "¼ tsp ground allspice",
      "a good grating of nutmeg",
      "about 100 twists of freshly cracked pepper"
    ],
    method: `1. Preheat the oven to 220°C fan/240°C.

2. Put all the umami paste ingredients into a food processor and blitz until smooth, scraping down the sides as needed.

3. Put the paste into a 30cm ovenproof casserole dish, for which you have a lid (or a similar-sized baking tray), along with the mince and chopped peppers. Mix very well, then bake for 20 minutes until browned and bubbling.

4. Break up the mince, mix again and return to the oven for 10 minutes.

5. In a large bowl, mix the grated sweet potato with 2 tablespoons of olive oil and ½ teaspoon of fine sea salt, then spread out over the mince. Cover with a lid (or foil) and bake for 20 minutes.

6. Remove from the oven and turn the grill to the highest setting.

7. Drizzle the surface evenly with the remaining tablespoon of olive oil, then scatter over the Parmesan.

8. Place under the grill for 10 minutes, or until crisp and browned – use a blowtorch if your grill isn't particularly powerful.

9. Drizzle with oil and serve with the yoghurt and fresh lime. ---`
  },
  {
    id: 239,
    title: "Chicken livers with urucum, paprika & coffee butter",
    author: "Ixta Belfrage",
    book: "Fusão",
    serves: "4 as a starter",
    time: "10 mins plus marinating",
    category: "Poultry",
    ingredients: [
      "300g chicken livers, at room temperature",
      "1 lemon, halved",
      "1 lime, halved",
      "1 tbsp maple syrup",
      "flaked sea salt",
      "a good pinch of Urfa chilli flakes",
      "Marinade:",
      "3 whole red bird's-eye chillies",
      "2 tsp olive oil",
      "¾ tsp fine sea salt",
      "½ tsp ground urucum (aka annatto/achiote, see page 23 for alternatives)",
      "½ tsp ground coffee",
      "¼ tsp garlic powder",
      "50 twists of freshly cracked pepper",
      "Butter:",
      "30g salted butter",
      "2 tbsp olive oil",
      "10g tomato purée/paste",
      "1 garlic clove, peeled and very finely chopped",
      "½ tsp sweet paprika (not smoked)",
      "To serve:",
      "5g fresh parsley, picked but with some stalks left on",
      "5g fresh coriander, picked but with some stalks left on",
      "½ a small brown onion, peeled and thinly sliced",
      "chilli vinegar or hot sauce"
    ],
    method: `1. Rinse and drain the livers to remove any blood, then thoroughly pat them dry with kitchen paper. Remove any connective tissues. Put the livers into a bowl with all the marinade ingredients and mix well. Leave to marinate for 30 minutes to 1 hour at room temperature.

2. Put all the butter ingredients into a small bowl and set aside.

3. Place a non-stick frying pan on a high heat. Once the pan is very hot, add the livers and the chillies, spaced apart as much as possible. Fry until nicely charred on the bottom, about 2½ minutes. Turn the livers over and fry for another 1 minute on the other side.

4. Turn the heat down to low, then add the butter ingredients and gently fry, swirling the pan until the ingredients meld together, about 1½ minutes. Squeeze over the juice of 1 lemon and ½ a lime and swirl to incorporate it into the sauce.

5. Remove from the heat, add the maple syrup and swirl the pan again. Season with flaked salt, plenty of pepper and a sprinkle of Urfa chilli flakes.

6. Transfer to a platter and top with the herbs, onion slices and a good squeeze of lime. I like to drizzle the livers with chilli vinegar or hot sauce. You can also chop up the chillies in the sauce for extra heat, if you like. ---`
  },
  {
    id: 240,
    title: "Passion fruit & white chocolate mousse with cacao-cinnamon crumble",
    author: "Ixta Belfrage",
    book: "Fusão",
    serves: "6",
    time: "35 mins plus overnight",
    category: "Dessert",
    ingredients: [
      "4 large eggs, separated",
      "300g double cream",
      "½ tsp vanilla bean paste",
      "300g good-quality white chocolate, finely chopped",
      "60g passion fruit purée (or the strained pulp from 5–6 passion fruits)",
      "zest of 2 tangerines",
      "½ tsp chilli flakes",
      "¼ tsp ground cinnamon",
      "⅛ tsp fine sea salt",
      "5g cocoa powder (100% cocoa solids), to dust",
      "Crumble:",
      "60g coconut oil",
      "180g ginger nut biscuits, roughly broken",
      "60g dark chocolate, broken into chunks",
      "30g cocoa powder (100% cocoa solids)",
      "¾ tsp ground cinnamon",
      "¼ tsp fine salt"
    ],
    method: `1. Put the yolks into a large heatproof bowl with the cream and vanilla. Set the bowl over a pan of very gently simmering water on a low heat. Cook for about 15 minutes, stirring constantly until thickened to a pouring custard consistency. If the eggs start to scramble at all, remove from the heat for a minute to lower the temperature.

2. Remove from the heat and add the chopped white chocolate to the warm custard. Let it sit for 5 minutes, then gently stir until the chocolate is fully incorporated and the mixture is smooth. Add the passion fruit, tangerine zest, chilli flakes, cinnamon and fine salt. Gently mix to combine, but don't overmix. Cover and refrigerate for at least 4 hours, or until completely chilled.

3. After 4 hours or once very well chilled and set, whip the egg whites. Put them into the bowl of a stand mixer with the whisk attachment in place, and whip on a medium–high speed to get stiff peaks, about 2 minutes.

4. Add a spoonful of the egg whites to the cooled custard and gently stir until incorporated. Fold in the remainder of the egg whites in stages until just incorporated – don't overmix or you'll knock out the air. Transfer to a 2-litre container and dust the surface liberally with cocoa powder. Refrigerate overnight.

5. For the crumble, gently melt the coconut oil and let it cool. Put it into a food processor with the rest of the crumble ingredients and pulse to get a finely chopped mixture. Make sure you don't over-process – you want small chunks of biscuit and dark choc, not a powder. Tip into a container and refrigerate until cool and hardened. Once hard, break up into small chunks again.

6. Serve the mousse with the crumble on top. Note: If you don't have a food processor, put the biscuits into a bag and bash with a rolling pin to get fine crumbs. Very finely chop the chocolate, then mix all the crumble ingredients together. ---`
  },
  {
    id: 241,
    title: "Roasted banana ice cream with choc fudge sauce",
    author: "Ixta Belfrage",
    book: "Fusão",
    serves: "4",
    time: "1 hr plus freezing",
    category: "Dessert",
    ingredients: [
      "Ice cream:",
      "5 extra ripe bananas, peeled and roughly chopped (540g)",
      "150g maple syrup",
      "200g coconut cream (you'll need another 200g for the sauce)",
      "30g white miso paste",
      "1 tsp vanilla bean paste",
      "½ tsp instant coffee powder",
      "50g dark chocolate, very finely chopped",
      "Spiced caramelised nuts:",
      "100g pistachio kernels, shelled",
      "100g whole hazelnuts",
      "25g soft light brown sugar",
      "1½ tbsp maple syrup",
      "2 tsp mild olive oil",
      "½ tsp ground coffee",
      "¼ tsp fine sea salt",
      "freshly cracked pepper",
      "Choc fudge sauce:",
      "200g coconut cream",
      "100g maple syrup",
      "2 tbsp cocoa powder (100% cocoa solids)",
      "1 tsp vanilla bean paste",
      "1½ tsp white miso paste",
      "½ tsp instant coffee powder (or coffee grounds)",
      "¼ tsp ground cinnamon"
    ],
    method: `1. Preheat the oven to 190°C fan/210°C.

2. Line a baking dish with parchment paper, then place the bananas and maple syrup in the dish. Mix and bake for 25–30 minutes, gently stirring halfway, until the bananas are soft and browned and the syrup has reduced a little. Leave to cool, then lift the parchment, along with the bananas and syrup, into a container and freeze overnight.

3. Lower the heat to 160°C fan/180°C.

4. Chop the nuts roughly into halves (you want nice chunks, so don't chop them too much). Line a flat baking tray with parchment. Put the nuts on the tray along with the sugar, maple syrup, oil, coffee, salt and pepper and mix well. Bake for about 17 minutes, stirring halfway, until well browned. Set aside to cool, break the clumps of nuts apart, then store in an airtight container.

5. The next day, break up the frozen banana and solidified maple syrup and put into a food processor or blender with the coconut cream, miso, vanilla and coffee. Blitz until completely smooth, scraping down the sides as needed. Transfer to a container and freeze for 2 hours, or until set but still soft. At this point, fold in the chocolate, then return to the freezer until set but still scoopable – about another 4 hours.

6. Put all the fudge sauce ingredients into a medium saucepan and whisk until smooth. Place on a medium heat and cook, stirring often, until thickened to a pourable fudge sauce consistency, about 7 minutes (it will thicken more as it cools).

7. Serve the ice cream with the warm fudge sauce and the spiced nut crumble. Notes: The roasted banana will need to freeze overnight, and then you'll need another 4 hours to freeze the ice cream once it's been blitzed, so make sure to factor that in. Once the ice cream has frozen solid it will need about 40 minutes at room temperature to come back to scooping consistency before serving.`
  },
  {
    id: 242,
    title: "Malted & Salted Caramel Pudding",
    author: "Claire Saffitz",
    book: "What's for Dessert",
    serves: "8",
    time: "30 mins plus chilling",
    category: "Dessert",
    ingredients: [
      "3 cups heavy cream (25.4 oz / 720g), chilled, divided",
      "1¼ cups sugar (8.8 oz / 250g), divided",
      "3 cups whole milk (25.4 oz / 720g), at room temperature",
      "Seeds scraped from 1 vanilla bean (pod reserved) or 2 teaspoons vanilla paste or extract",
      "¼ cup cornstarch (1.1 oz / 31g)",
      "3 tablespoons malted milk powder",
      "1½ teaspoons Diamond Crystal kosher salt or ¾ teaspoon Morton kosher salt, plus more to taste",
      "4 large egg yolks (2.1 oz / 60g), at room temperature",
      "2 large eggs (3.5 oz / 100g), at room temperature",
      "1.8 ounces (50g) Biscoff or gingersnap cookies (about 6), lightly crushed, for serving"
    ],
    method: `1. Warm some of the cream: In a small saucepan, heat 2 cups (16.9 oz / 480g) of the cream over medium heat, whisking once or twice, just until it's steaming, then remove it from the heat. (Alternatively, microwave the cream in a heatproof liquid measuring cup in 30-second bursts until it's hot, then set aside.)

2. Make the caramel: Fill a glass with water, place a pastry brush inside, and set it next to the stove. In a large saucepan, combine ¼ cup (2 oz / 57g) water and 1 cup (7 oz / 200g) of the sugar and stir gently with a heatproof flexible spatula over medium-high heat just until the sugar dissolves to form a clear syrup and the mixture comes to a boil, about 3 minutes. Cook the mixture to a deep amber caramel following steps 3 through 5 in Cooking a Wet Caramel (page 346), then immediately remove the saucepan from the heat and proceed to the next step.

3. Stream in the cream: Slowly stream the warm cream into the caramel to halt the cooking, stirring gently with the spatula (take care, it will sputter at first). Once all the cream is added and you have a smooth, liquid caramel, pour in the milk, followed by the vanilla seeds and pod or vanilla paste (if using vanilla extract, set it aside to add later). Return the saucepan to medium heat and heat until the mixture is steaming and just starting to ripple beneath the surface, about 5 minutes. Remove the saucepan from the heat. Potential Pitfall: If your cream was cool, or if you added it a bit too quickly, the caramel may have hardened in places, which is okay. If this happens, whisk the mixture over the heat until the caramel dissolves.

4. Blanch and temper the eggs: In a medium bowl, whisk the cornstarch, malted milk powder, salt, and remaining ¼ cup (1.8 oz / 50g) sugar until combined and lump-free. Add the yolks and whole eggs and whisk to combine, then whisk vigorously until the mixture is pale and thick, about 2 minutes. Whisking the egg mixture constantly, slowly pour or ladle about half of the hot caramel mixture into the egg mixture to temper it, then pour the warmed egg mixture into the saucepan (for more information, see Blanching and Tempering Eggs, page 348).

5. Cook the pudding: Have a separate medium bowl at the ready for transferring the cooked pudding. Set the saucepan back over medium heat and cook, whisking constantly and scraping around the sides and bottom of the saucepan, until the pudding is thickened, the foam on the surface has subsided, and it holds the marks of the whisk, about 4 minutes. Stop whisking for a few seconds and check for slow bubbling beneath the surface, indicating the mixture is at a boil, then continue to whisk vigorously for another 15 seconds. Immediately remove the saucepan from the heat and pour the pudding into the reserved bowl. Potential Pitfall: Don't scrape the bottom of the saucepan where you might have a bit of curdling, since it will mar the smooth texture of the pudding.

6. Chill the pudding: If using vanilla extract, whisk it in now. Press a piece of plastic wrap directly onto the surface of the pudding and refrigerate until the pudding is cold and set, at least 4 hours.

7. Whip the cream: In a medium bowl, with a whisk or a hand mixer, whip the remaining 1 cup (8.5 oz / 240g) cream on low speed to start and gradually increase the speed to medium-high as it thickens, until you have a softly whipped cream that holds a droopy peak (see Whipping Cream, page 355).

8. Serve: Whisk the cold pudding to even out the consistency, then taste it and add more salt if desired. Dividing evenly, spoon the pudding into serving bowls or glasses. Top with a dollop of the whipped cream and a sprinkling of the crumbled cookies.`
  },
  {
    id: 243,
    title: "Crystallized Meyer Lemon Bundt Cake",
    author: "Claire Saffitz",
    book: "What's for Dessert",
    serves: "12",
    time: "1 hr 45 mins plus cooling",
    category: "Cakes",
    ingredients: [
      "Butter and flour for the pan",
      "3 cups all-purpose flour (14.2 oz / 405g)",
      "2½ teaspoons baking powder",
      "1 teaspoon Diamond Crystal kosher salt or ½ teaspoon Morton kosher salt",
      "½ teaspoon baking soda",
      "1 cup whole milk (8.5 oz / 240g), at room temperature",
      "2 teaspoons vanilla extract",
      "¾ cup Meyer lemon juice (6 oz / 170g), divided",
      "1 tablespoon finely grated Meyer lemon zest, from about 2 lemons",
      "1¾ cups plus ⅔ cup sugar (17 oz / 483g)",
      "4 large eggs (7 oz / 200g), at room temperature",
      "1⅓ cups plus 2 tablespoons extra-virgin olive oil (11.5 oz / 327g)"
    ],
    method: `1. Preheat the oven and prepare the pan: Arrange an oven rack in the upper third of the oven and preheat the oven to 350°F. Brush the inside of a 12-cup metal Bundt pan with room temperature butter, making sure to coat every facet and crevice. Dust the inside with several pinches of flour, then shake and tilt the pan in all directions to coat the buttered surfaces completely. Tap out any excess flour and set the pan aside.

2. Mix the dry ingredients: In a medium bowl, whisk together the flour, baking powder, salt, and baking soda to combine. Set aside.

3. Mix the wet ingredients: In a separate medium bowl or 2-cup liquid measuring cup, stir together the milk, vanilla, and ¼ cup (2 oz / 57g) of the Meyer lemon juice. Set aside.

4. Beat the eggs and sugar, then stream in the oil: In a large bowl, combine the lemon zest and 1¾ cups (12.3 oz / 350g) of the sugar and massage the mixture with your fingertips until it's fragrant and looks like wet sand. Add the eggs and beat with a hand mixer on medium-low speed until the eggs are broken up, then increase the speed to medium-high and beat until the mixture is light, thick, and mousse-y, about 3 minutes. Beating constantly, very gradually stream in 1⅓ cups (10.5 oz / 99g) of the olive oil and continue to beat just until the mixture is smooth, thick, and emulsified.

5. Make the batter: Reduce the mixer speed to low and add about one-third of the dry ingredients, mixing just until the flour disappears, then stream in half of the milk mixture and mix until combined. Add the remaining dry ingredients in two additions, alternating with the remaining milk mixture, and mix just until you have a smooth, thick batter with no traces of flour. Switch to a flexible spatula and fold the batter several times, scraping the bottom and sides of the bowl, to make sure it's evenly mixed.

6. Bake: Pour the batter into the prepared Bundt pan and bake until the top is risen, split, and golden brown, and a skewer or cake tester inserted into the tallest part of the cake comes out clean, 45 to 55 minutes. Set the cake aside to cool in the pan for 15 minutes.

7. Meanwhile, make the glaze: In a small bowl, combine the remaining ½ cup (4 oz / 113g) Meyer lemon juice, ⅔ cup (4.7 oz / 133g) granulated sugar, and 2 tablespoons olive oil and stir vigorously with a fork or whisk to dissolve some of the sugar.

8. Glaze the cake: While the cake is still hot inside the pan, use a toothpick to poke holes all over the surface, then generously brush some of the glaze over the top to soak it. Use a paring knife to cut down carefully between the cake and the pan all the way around and along the inner tube to loosen it. Invert the cake onto a wire rack, lift away the Bundt pan, and set the rack on a sheet pan to catch drips. Poke more holes across the entire surface and brush with the remaining glaze. It will seem like too much liquid, but keep applying it layer by layer until you've used it all, letting the cake absorb it gradually. Use the brush to pick up drips of glaze from the sheet pan and reapply to the cake. Let it cool completely.`
  },
  {
    id: 244,
    title: "Raspberry Almond Thumbprints",
    author: "Claire Saffitz",
    book: "What's for Dessert",
    serves: "About 22 cookies",
    time: "2 hrs 30 mins",
    category: "Baking",
    ingredients: [
      "2¼ cups almond flour (7.6 oz / 216g)",
      "1 teaspoon baking soda",
      "½ teaspoon Diamond Crystal kosher salt or ¼ teaspoon Morton kosher salt",
      "1 teaspoon finely grated lemon zest",
      "1 teaspoon vanilla extract",
      "½ teaspoon almond extract",
      "3 tablespoons plus ½ cup raspberry jam (7.8 oz / 220g)",
      "2 large egg whites (2.5 oz / 70g), at room temperature",
      "⅓ cup granulated sugar (2.3 oz / 66g)",
      "½ cup plus ⅓ cup confectioners' sugar (3.2 oz / 92g)",
      "1 cup freeze-dried raspberries (1 oz / 28g)"
    ],
    method: `1. Mix the dry ingredients: In a medium bowl, whisk together the almond flour, baking soda, and salt to combine. Set aside.

2. Mix the wet ingredients: In a small bowl, stir together the lemon zest, vanilla, almond extract, and 3 tablespoons of the raspberry jam until smooth. Set aside.

3. Beat the egg whites and sugar: In a clean, large, nonplastic bowl, with a hand mixer, beat the egg whites on medium-low speed until they're broken up and frothy, about 20 seconds. Increase the speed to medium-high and continue to beat until the whites are foamy and opaque, about 30 seconds, then gradually add the granulated sugar in a slow, steady stream, beating constantly. Once all the sugar is added, continue to beat just until you have dense, glossy egg whites that hold stiff peaks (see page 339 for what this stage looks like). Set the bowl aside.

4. Make and chill the dough: Use a large flexible spatula to gently fold the dry ingredients into the beaten egg whites until well combined, then scrape in the jam mixture and continue to fold until you have an evenly mixed, stiff, and tacky dough (for more on the proper technique, see Folding a Mixture, page 351). The baking soda will react with the acidity in the jam and turn the batter grayish, which is normal. Cover the bowl and refrigerate the dough for at least 1 hour to let it rest.

5. Portion and freeze the dough: Scoop a rounded tablespoon of dough and roll it between your palms to form a smooth sphere, then transfer it to a plate. If the dough sticks to your palms, dampen your palms lightly with a drop or two of water. Repeat until you've rolled all of the dough into spheres and transferred them to the plate. You should have about 22 spheres. Transfer the plate to the freezer and chill uncovered until the spheres are cold and no longer tacky to the touch (but not frozen solid), 15 to 20 minutes.

6. Preheat the oven and prepare the pan: Arrange an oven rack in the center position and preheat the oven to 325°F. Line a large sheet pan with parchment paper and set aside.

7. Coat the cookies: Place ½ cup (1.9 oz / 55g) of the confectioners' sugar in a small bowl. Remove the plate from the freezer and, working one piece at a time, toss the spheres in the confectioners' sugar until generously coated all over, then place on the prepared sheet pan, spacing them about 2 inches apart. You should be able to fit all the spheres (they spread just a little during baking).

8. Bake and form the thumbprints: Transfer the sheet pan to the oven and bake until the cookies have a crinkled surface and are golden brown around the edges, 12 to 15 minutes, rotating the pan front to back after 10 minutes. While the cookies are still hot from the oven, press the handle end of a wooden spoon straight down into the center of each cookie and wiggle slightly to make an impression, but don't press all the way through to the sheet pan. Allow the cookies to cool completely on the sheet pan, then carefully peel them away from the parchment paper one by one and transfer to a wire rack.

9. Pulverize the raspberries: Place the freeze-dried raspberries in a resealable bag, press out the air, and seal. Use a rolling pin, mallet, or heavy-bottomed saucepan to crush the raspberries to a fine powder. Add the remaining ⅓ cup (1.3 oz / 36g) confectioners' sugar to the bag and seal again, then shake well to combine. Transfer the mixture to a fine-mesh sieve and shake it over the cookies to coat them completely in the pink sugar (sift any remaining sugar into a container and save for another use; discard any larger pieces trapped in the sieve).

10. Fill the thumbprints: In a small saucepan, warm the remaining ½ cup (5.6 oz / 160g) jam over medium-low heat, whisking occasionally, just until it's fluid (or microwave it in a small bowl in 15-second bursts). Remove the saucepan from the heat and use a teaspoon to fill the impressions with the warm jam. Let the thumbprints sit uncovered until the jam is mostly set, 15 to 20 minutes.`
  },
  {
    id: 245,
    title: "Seedy Whole Wheat Chocolate Chip Skillet Cookie",
    author: "Claire Saffitz",
    book: "What's for Dessert",
    serves: "One 12-inch cookie",
    time: "45 mins plus cooling",
    category: "Baking",
    ingredients: [
      "2 tablespoons pumpkin seeds",
      "2 tablespoons sunflower seeds",
      "1 tablespoon sesame seeds",
      "2 tablespoons chia and/or poppy seeds, preferably a mix",
      "1 stick plus ½ tablespoon unsalted butter (4.2 oz / 120g)",
      "1 cup whole wheat flour (4.8 oz / 135g)",
      "1 teaspoon Diamond Crystal kosher salt or ½ teaspoon Morton kosher salt",
      "¼ teaspoon baking soda",
      "½ cup packed light brown sugar (3.9 oz / 110g)",
      "¼ cup granulated sugar (1.8 oz / 50g)",
      "1 large egg (1.8 oz / 50g), beaten, at room temperature",
      "1½ teaspoons vanilla extract",
      "5 ounces (142g) semisweet chocolate, (64%–70% cacao) chopped",
      "Flaky sea salt, for sprinkling (optional)"
    ],
    method: `1. Preheat the oven: Arrange an oven rack in the center position and preheat the oven to 350°F.

2. Toast the seeds: In a 12-inch skillet, preferably cast-iron, toast the pumpkin, sunflower, and sesame seeds over medium heat, stirring constantly with a heatproof flexible spatula, until they're golden and fragrant, about 5 minutes. Transfer the seeds to a medium bowl and set the skillet aside. Add the chia and/or poppy seeds to the bowl and toss to combine. Set the seeds aside to cool.

3. Brown the butter: Add 1 stick (4 oz / 113g) of the butter to the skillet and melt over medium heat, stirring with the spatula, until it comes to a boil and starts to sputter. Cook, stirring constantly and scraping the bottom and sides of the skillet, until the sputtering subsides and you see tiny golden brown specks floating in the butter, about 5 minutes (see Browning Butter, page 353). Remove the skillet from the heat and continue to stir until the specks turn a deep coppery brown, about 30 seconds. Add an ice cube and stir vigorously until the ice is melted (it will sputter). Set the skillet aside, stirring the browned butter occasionally, until the bottom of the skillet is warm to the touch but not hot, 10 to 15 minutes.

4. Meanwhile, mix the dry ingredients: To the bowl with the seed mixture, add the whole wheat flour, kosher salt, and baking soda and whisk to combine. Set aside.

5. Make the batter: To the skillet with the browned butter, add the brown sugar and granulated sugar and stir with the spatula until the mixture is well blended and smooth, about 1 minute. Add the beaten egg and vanilla and mix vigorously with the spatula until the mixture is smooth, very evenly mixed, and slightly thickened, about 1 minute. Add the dry ingredients (reserve the bowl) and stir with the spatula, scraping the bottom and sides thoroughly, until the batter is evenly mixed. Add the chocolate and stir until the pieces are distributed and some of it has melted and streaked through the batter.

6. Form the cookie: Scrape the batter into the reserved bowl you used for the dry ingredients and set aside. Rinse and dry the skillet, then set over low heat and add the remaining ½ tablespoon butter and swirl until the butter is melted. Remove the skillet from the heat. Scrape the batter back into the skillet and press it into an even layer with the spatula, working it all the way to the sides. Lightly sprinkle flaky salt (if using) across the surface.

7. Bake and cool: Transfer the skillet to the oven and bake until the cookie is golden brown across the surface and firm to the touch around the edge, 16 to 22 minutes. Transfer the skillet to a wire rack and let cool. Use a sharp knife or wheel cutter to slice the cookie into wedges, then use a small offset spatula to lift the wedges out of the skillet one at a time.`
  },
  {
    id: 246,
    title: "Coconut Seafood Cakes (Bánh Dừa Hải Sản)",
    author: "Tracey Lister & Andreas Pohl",
    book: "Real Vietnamese Cooking",
    serves: "6",
    time: "50 mins",
    category: "Seafood",
    ingredients: [
      "100 g (3½ oz/⅔ cup) plain (all-purpose) flour",
      "2 tablespoons rice flour",
      "½ teaspoon baking powder",
      "⅓ teaspoon salt",
      "pinch of sugar",
      "1 egg yolk",
      "1 teaspoon rice vinegar",
      "80 ml (2½ fl oz/⅓ cup) coconut milk",
      "1 small squid",
      "4 raw prawns (shrimp), peeled, deveined and chopped into 2 cm (¾ inch) pieces",
      "50 g (1¾ oz) crabmeat",
      "2 teaspoons fish sauce",
      "¼ teaspoon freshly ground black pepper",
      "1 pale-fleshed sweet potato",
      "vegetable oil, for deep-frying",
      "Vegetable pickle (see page 343), or Classic dipping sauce (see page 323) to serve"
    ],
    method: `1. Sift the flour and rice flour into a bowl. Add the baking powder, salt and sugar, then make a well in the centre. Add the egg yolk, vinegar, coconut milk and 125 ml (4 fl oz/½ cup) water to the well then mix to form a batter. Cover with a damp cloth and leave to rest for 15 minutes.

2. Clean the squid by holding the body with one hand and the head with the other. Gently pull, taking care not to burst the ink sac; the head and tentacles will come away. Remove the clear cartilage, rinse the squid inside and out, then pat dry. Using a sharp knife, cut the head from the tentacles and discard the head.

3. Cut the body open and rinse away any membranes from the surface. Lay the squid flat on a board, with the inside facing up. Cut the body and the tentacles into 2 cm (¾ inch) pieces.

4. Marinate the squid, prawns and crabmeat in the fish sauce and pepper for 15 minutes.

5. Peel the sweet potato and cut into thin strips about 4 cm (1½ inches) long.

6. Mix the sweet potato and seafood into the batter.

7. Heat about 12 cm (4¾ inches) of oil in a wok or deep saucepan. To test the oil, place the tip of a wooden chopstick into the oil — when bubbles slowly rise to the surface, the oil is hot enough to use.

8. Gently place a mould or ladle into the hot oil to heat up; this will prevent the cakes sticking to the mould. Remove from the oil and place 2 generous tablespoons of the mixture into the mould. Lower into the hot oil. When the cake floats, turn it over and remove the mould from the oil. Cook for 3–4 minutes, until golden brown.

9. Remove from the oil and drain on paper towel. Repeat with the remaining batter.

10. Serve hot, with the pickle or dipping sauce. ---`
  },
  {
    id: 247,
    title: "Fried Rockling with Turmeric, Dill and Vermicelli (Chả Cá)",
    author: "Tracey Lister & Andreas Pohl",
    book: "Real Vietnamese Cooking",
    serves: "6",
    time: "40 mins plus marinating",
    category: "Seafood",
    ingredients: [
      "800 g (1 lb 12 oz) rockling fillets, skin and bones removed, cut into 3 cm (1¼ inch) chunks",
      "200 g (7 oz) dried rice vermicelli",
      "vegetable oil, for pan-frying",
      "2 large handfuls dill sprigs",
      "12 spring onions (scallions), thickly sliced",
      "80 g (2¾ oz/½ cup) roasted peanuts, chopped",
      "1 small handful Thai basil",
      "1 small handful coriander (cilantro) leaves",
      "Classic dipping sauce (see page 323), to serve",
      "Marinade:",
      "3 cm (1¼ inch) knob fresh galangal, roughly chopped",
      "1 long red chilli, seeded and roughly chopped",
      "2 tablespoons ground turmeric",
      "1 tablespoon sugar",
      "60 ml (2 fl oz/¼ cup) mam tom (fermented shrimp paste) or fish sauce"
    ],
    method: `1. To make the marinade, pound the galangal, chilli, turmeric and sugar to a paste in a mortar. Add the mam tom and 2½ tablespoons water and stir until the sugar dissolves. Smear the marinade over the fish and marinate for about 2 hours.

2. Heat a chargrill or barbecue to medium. Have a hot wok or frying pan ready for the second fish cooking stage.

3. Meanwhile, soak the vermicelli in boiling water for 5 minutes. Gently stir to separate the noodles, then drain and refresh under cold water. Cut into easy-to-manage lengths.

4. Thoroughly pat the fish dry with paper towel; excess liquid will make the fish stick to the grill. Chargrill for 2–3 minutes on each side, until charred areas appear, but remove before the fish is cooked all the way through.

5. Heat about 2 cm (¾ inch) of oil in the hot wok or frying pan. Test if it is ready by dropping a small piece of bread into the pan: it should quickly turn lightly golden. Add one-third of the fish and cook for 3–4 minutes, turning once. Add one-third of the dill and spring onion and toss until wilted.

6. Divide one-third of the noodles among six deep serving bowls. Top with the fish, then one-third of the peanuts.

7. Cook the remaining fish and herbs; serve up the remaining ingredients, for diners to help themselves. ---`
  },
  {
    id: 248,
    title: "Baby Chicken Chargrilled with Kaffir Lime Leaves (Gà Lá Chanh)",
    author: "Tracey Lister & Andreas Pohl",
    book: "Real Vietnamese Cooking",
    serves: "4",
    time: "40 mins plus marinating",
    category: "Poultry",
    ingredients: [
      "1 small chicken, weighing about 1 kg (2 lb 3 oz)",
      "12 kaffir lime leaves",
      "2 garlic cloves",
      "½ long red chilli, seeded",
      "2 cm (¾ inch) knob fresh galangal, peeled",
      "1 lemongrass stem, white part only",
      "2 red Asian shallots, peeled",
      "¼ teaspoon five-spice",
      "¼ teaspoon brown sugar",
      "½ teaspoon freshly ground black pepper",
      "1 tablespoon fish sauce",
      "1 tablespoon vegetable oil",
      "Lime and chilli dipping salt (see page 328), to serve"
    ],
    method: `1. To bone the chicken, remove the wing tips using a sharp knife. Then run your knife in a straight line down either side of the backbone. Take the backbone in one hand and hold the breast with the other. Pull the backbone towards you. If you have cut all the way through the skin and tendons, the bones should come away easily. Discard the wing tips and the backbone and lay the chicken on a plastic tray while preparing the marinade.

2. Roughly chop the lime leaves, garlic, chilli, galangal, lemongrass and shallots. Place in a mortar or food processor. Add the five-spice, sugar, pepper, fish sauce and oil and work into a paste.

3. Coat the chicken in the lime leaf paste. Cover and marinate in the fridge for 4 hours.

4. When ready to cook, heat a chargrill or barbecue to medium. Place the chicken onto the hot grill, skin side down. When char lines appear, turn the bird over and continue cooking for a further 15 minutes, or until the juices run clear when a skewer is inserted into the thigh.

5. Cut the chicken into eight pieces and arrange on a platter. Serve with the dipping salt. ---`
  },
  {
    id: 249,
    title: "Chicken Cooked in Rice Wine (Gà Hầm Rượu)",
    author: "Tracey Lister & Andreas Pohl",
    book: "Real Vietnamese Cooking",
    serves: "6",
    time: "1 hr",
    category: "Poultry",
    ingredients: [
      "vegetable oil, for pan-frying",
      "4 red Asian shallots, diced",
      "3 cm (1¼ inch) knob fresh ginger, thinly sliced",
      "2 teaspoons annatto oil (see page 320)",
      "1 small chicken, about 1 kg (2 lb 3 oz), left on the bone and cut into bite-sized pieces",
      "2 tablespoons rice wine",
      "2 teaspoons chilli sauce (see page 322)",
      "2 teaspoons oyster sauce",
      "60 ml (2 fl oz/¼ cup) coconut milk",
      "8 garlic cloves, peeled but left whole",
      "1 tablespoon sugar",
      "1 teaspoon salt",
      "1 handful Thai basil",
      "Boiled rice (see page 18), to serve"
    ],
    method: `1. Heat 2 tablespoons of vegetable oil in a large saucepan over medium heat. Add the shallot and fry until fragrant. Add the ginger and annatto oil and stir for 1 minute.

2. Place the chicken pieces in the saucepan and continue cooking for 8–10 minutes, or until the chicken is evenly coloured, turning the pieces so they brown evenly.

3. Pour in the rice wine, chilli sauce, oyster sauce, coconut milk and 125 ml (4 fl oz/½ cup) water. Add the garlic, sugar and salt. Bring to the boil, then reduce the heat and simmer for 15 minutes, or until the chicken is cooked through.

4. Mix the basil through. Serve in bowls, with boiled rice. ---`
  },
  {
    id: 250,
    title: "Chicken Noodle Soup (Phở Gà)",
    author: "Tracey Lister & Andreas Pohl",
    book: "Real Vietnamese Cooking",
    serves: "6",
    time: "1 hr 30 mins",
    category: "Soup & Noodles",
    ingredients: [
      "8 red Asian shallots, unpeeled",
      "4 cm (1½ inch) knob fresh ginger, unpeeled and cut in half",
      "1 × 1.6 kg (3½ lb) chicken",
      "1 teaspoon salt",
      "1 cinnamon stick",
      "4 star anise",
      "1 tablespoon sugar",
      "1 tablespoon fish sauce, plus extra to serve",
      "600 g (1 lb 5 oz) fresh pho noodles",
      "½ white onion, thinly sliced",
      "6 spring onions (scallions) — 3 sliced, the other 3 cut into strips",
      "1 handful coriander (cilantro) leaves",
      "4 kaffir lime leaves, cut into thin strips",
      "1 lime, cut into wedges",
      "1 long red chilli, sliced"
    ],
    method: `1. Chargrill the whole unpeeled shallots and ginger on a barbecue or gas burner over medium heat for 5 minutes, or until they are fragrant and the skin is lightly charred. Remove and cool slightly. Using your fingers, flake off the outer thin layer of skin.

2. Wash the chicken under cold running water. Place in a large saucepan, cover with cold water and add the salt. Slowly bring to the boil, skimming off any froth that rises to the surface. Immediately reduce the heat, then add the shallots, ginger, cinnamon stick and star anise. Gently simmer for 1 hour, skimming the surface regularly. To ensure a clear broth and moist, tender meat, it is important not to boil the chicken.

3. Remove the chicken from the broth. Test that it is cooked by inserting a skewer into the thigh — the juices should run clear. Set aside to rest while you finish preparing the broth.

4. Strain the broth through a fine sieve and discard the aromatics. Return the broth to the saucepan and add the sugar and fish sauce. Now keep the broth at a gentle simmer over low heat.

5. Cut the breasts and legs from the chicken. Remove all the meat from the bones and slice it into strips.

6. Bring a saucepan of water to the boil. Drop the noodles into the boiling water and stir with a chopstick for about 20 seconds to separate the noodles. Drain thoroughly and divide among six deep bowls.

7. Place the chicken on top of the noodles, then top with the onion, spring onion, coriander and lime leaves. Ladle in the hot broth.

8. Serve with the lime wedges, chilli and some extra fish sauce for diners to adjust the flavour, if desired. ---`
  },
  {
    id: 251,
    title: "Chicken with Lemongrass and Chilli (Gà Xào Sả Ớt)",
    author: "Tracey Lister & Andreas Pohl",
    book: "Real Vietnamese Cooking",
    serves: "6",
    time: "25 mins plus marinating",
    category: "Poultry",
    ingredients: [
      "5 boneless, skinless chicken thighs",
      "2½ tablespoons fish sauce",
      "1 teaspoon freshly ground black pepper",
      "1 teaspoon sugar",
      "2 lemongrass stems, white part only, finely chopped",
      "1 long red chilli, cut into thin rings",
      "2 garlic cloves, roughly chopped",
      "vegetable oil, for pan-frying",
      "10 spring onions (scallions), sliced",
      "1 small handful coriander (cilantro) sprigs",
      "Lime and chilli dipping salt (see page 328), to serve"
    ],
    method: `1. Cut the chicken into about six cubes per thigh. Marinate the pieces for 30 minutes in the fish sauce, pepper and sugar.

2. Fry the lemongrass, chilli and garlic in a lightly oiled hot wok, keeping the wok moving so they don't burn or stick. Once fragrant, add the chicken pieces and keep tossing the wok over medium–high heat to cook them evenly.

3. When the chicken is lightly coloured, add 80 ml (2½ fl oz/⅓ cup) water. Turn the heat up very high and finish cooking the chicken for another few minutes, until tender and just cooked through.

4. Add the spring onion and coriander and give the dish a final toss. Serve with the dipping salt. ---`
  },
  {
    id: 252,
    title: "Crispy Chicken Wings with Fish Sauce (Cánh Gà Chiên Mắm)",
    author: "Tracey Lister & Andreas Pohl",
    book: "Real Vietnamese Cooking",
    serves: "6",
    time: "40 mins plus marinating",
    category: "Poultry",
    ingredients: [
      "9 chicken wings",
      "125 g (4½ oz/1 cup) cornflour (cornstarch)",
      "vegetable oil, for deep-frying",
      "2 garlic cloves, finely chopped",
      "60 ml (2 fl oz/¼ cup) fish sauce",
      "55 g (2 oz/¼ cup) sugar",
      "1 long red chilli, cut into thin rings",
      "1 handful coriander (cilantro)",
      "1 handful mint",
      "Marinade:",
      "2 garlic cloves, finely chopped",
      "2 tablespoons fish sauce",
      "½ teaspoon freshly ground black pepper"
    ],
    method: `1. Cut each chicken wing through the joints into three pieces and place in a shallow tray. Mix together the marinade ingredients, pour over the chicken and toss to coat. Cover and place in the refrigerator for 1–2 hours to allow the flavours to develop.

2. Remove the chicken from the marinade and dry thoroughly with paper towel. Place on a tray and dust liberally with the cornflour. Toss the wings through the cornflour and shake to remove any excess.

3. Heat about 4 cm (1½ inches) of oil in a wok or frying pan over medium heat. Gently place the chicken pieces in the oil and fry for 8–10 minutes, until the skin is golden brown and crisp. Remove and drain on paper towel.

4. Carefully empty the oil into a container for later use and wipe the wok clean.

5. In a small bowl, mix together the garlic, fish sauce, sugar and 60 ml (2 fl oz/¼ cup) water, stirring to dissolve the sugar.

6. Return the wok to the heat, add the fish sauce mixture and reduce over medium heat for 4–5 minutes, until syrupy. Add the chilli and the chicken wings and toss to coat the wings with the hot, salty sauce.

7. Serve on a platter, scattered with the herbs. ---`
  },
  {
    id: 253,
    title: "Barbecued Lemongrass-Marinated Pork with Rice Vermicelli (Bún Thịt Nướng)",
    author: "Tracey Lister & Andreas Pohl",
    book: "Real Vietnamese Cooking",
    serves: "6",
    time: "45 mins plus marinating",
    category: "Pork",
    ingredients: [
      "350 g (12½ oz) pork shoulder",
      "4 garlic cloves, roughly chopped",
      "3 lemongrass stems, white part only, roughly chopped",
      "2 teaspoons sugar",
      "½ teaspoon salt",
      "1 teaspoon freshly ground black pepper",
      "2 tablespoons fish sauce",
      "1 tablespoon sesame seeds",
      "Peanut sauce:",
      "4 red Asian shallots, finely diced",
      "2 garlic cloves, finely chopped",
      "vegetable oil, for pan-frying",
      "4 tablespoons unsalted peanuts, roasted",
      "4 tablespoons sesame seeds, toasted",
      "2 teaspoons peanut butter",
      "1 teaspoon salt",
      "1 teaspoon sugar",
      "To serve:",
      "600 g (1 lb 5 oz) dried rice vermicelli",
      "1 small butter lettuce, thinly sliced",
      "100 g (3½ oz) bean sprouts",
      "1 small handful Thai basil",
      "1 small handful mint"
    ],
    method: `1. Cut the pork into slices about 1 cm (½ inch) thick, so they are easy to pick up with chopsticks.

2. Using a mortar and pestle or a food processor, form a paste out of the garlic, lemongrass, sugar, salt, pepper and fish sauce. Add the sesame seeds and slightly crush them. Rub the paste into the sliced pork and let it sit for about 1 hour for the flavours to develop.

3. To make the peanut sauce, sauté the shallot and garlic in 1 tablespoon of oil until fragrant. Add 250 ml (8½ fl oz/1 cup) water and the remaining peanut sauce ingredients and stir until well combined. Slowly bring to the boil, then remove from the heat.

4. Soak the vermicelli in boiling water for 4–5 minutes. Gently stir to separate the noodles, then drain and refresh under cold water. Use kitchen scissors to cut the vermicelli into easy-to-manage lengths, then divide among six bowls.

5. Heat a chargrill or barbecue to medium–high. Chargrill the pork for approximately 1–2 minutes on each side.

6. To serve, top the noodles with the lettuce, bean sprouts and herbs. Arrange the pork over the top and ladle the warm peanut sauce over each dish. ---`
  },
  {
    id: 254,
    title: "Goat Curry (Cà Ri Dê)",
    author: "Tracey Lister & Andreas Pohl",
    book: "Real Vietnamese Cooking",
    serves: "6",
    time: "1 hr 45 mins plus marinating",
    category: "Curries",
    ingredients: [
      "1 kg (2 lb 3 oz) diced goat, preferably from the shoulder",
      "vegetable oil, for pan-frying",
      "2 onions, finely diced",
      "¾ teaspoon salt",
      "750 ml (25½ fl oz/3 cups) milk",
      "800 ml (27 fl oz) coconut milk",
      "5 lemongrass stems, white part only, cut in half lengthways",
      "2 eggplants (aubergines)",
      "150 g (5½ oz) butter",
      "1 small handful coriander (cilantro) sprigs",
      "Curry paste:",
      "4 lemongrass stems, white part only, finely chopped",
      "1 long red chilli, seeded and finely chopped",
      "vegetable oil, for frying",
      "35 g (1¼ oz/⅓ cup) curry powder",
      "250 ml (8½ fl oz/1 cup) milk",
      "2 tablespoons sugar"
    ],
    method: `1. To make the curry paste, fry the lemongrass and chilli in 1 tablespoon of oil over medium heat until fragrant. Add the curry powder and stir for 1 minute, ensuring the spices don't burn as they will become bitter. Add the milk and sugar and bring to the boil. Remove from the heat and allow to cool.

2. Put the goat in a bowl, pour over the curry paste and toss to coat. Allow to marinate for 30 minutes.

3. Heat 1 tablespoon of oil in a large saucepan and sauté the onion over medium heat for 3–4 minutes, until soft and translucent. Add the goat and sprinkle with the salt. Stirring regularly, cook for 4–5 minutes, until the meat has browned.

4. Pour in 500 ml (17 fl oz/2 cups) of the milk, then add the coconut milk and lemongrass. Simmer for about 1 hour, or until the meat is tender.

5. Meanwhile, cut the eggplants into 3 cm (1¼ inch) chunks. Place in a colander and sprinkle with extra salt. Leave to sit 30 minutes to remove the bitter tannin. Wash the salt from the eggplant and pat dry with paper towel.

6. Heat 2 tablespoons of oil in a frying pan. Cook the eggplant in batches over medium heat until golden brown all over, adding more oil to the pan to cook each batch. Drain on paper towel to remove any excess oil.

7. When the goat is tender, stir in the eggplant and the remaining milk and butter. After the butter has melted, transfer the curry to a serving bowl. Scatter with the coriander and serve. ---`
  },
  {
    id: 255,
    title: "Chilli Sauce (Sốt Ớt)",
    author: "Tracey Lister & Andreas Pohl",
    book: "Real Vietnamese Cooking",
    serves: "750ml",
    time: "30 mins",
    category: "Basics",
    ingredients: [
      "1 kg (2 lb 3 oz) long red chillies",
      "500 g (1 lb 2 oz) tomatoes",
      "165 g (6 oz/¾ cup) sugar",
      "3 garlic cloves, cut in half",
      "2 teaspoons salt",
      "2 teaspoons vinegar"
    ],
    method: `1. Cut the chillies in half lengthways. Remove the seeds, then place the seeds in a small saucepan. Put the chilli halves in a separate saucepan.

2. Remove the seeds from the tomatoes by cutting the tomatoes in half, then scooping out the seeds with a teaspoon. Add the tomato seeds to the same pan as the chilli seeds. Roughly chop the tomatoes and place them in the same pan as the chilli halves.

3. Add the sugar, garlic and 250 ml (8½ fl oz/1 cup) water to the pan containing the tomato seeds and chilli seeds. Bring to the boil, then reduce the heat and simmer for 2 minutes. Remove from the heat.

4. Strain the seed liquid into the pan containing the chillies and tomatoes, discarding the seeds. Stir in the salt, vinegar and 310 ml (10½ fl oz/1¼ cups) cold water and slowly bring to the boil. Now reduce the heat and simmer for 8–10 minutes, until the chillies are soft.

5. Remove from the heat and purée the mixture in a food processor. Strain the sauce through a fine sieve, into an airtight container, discarding the skins.

6. The sauce will keep in an airtight container in the refrigerator for up to 1 month. ---`
  },
  {
    id: 256,
    title: "Chilli and Lemongrass Dipping Salt (Chấm Muối Ớt, Sả)",
    author: "Tracey Lister & Andreas Pohl",
    book: "Real Vietnamese Cooking",
    serves: "6",
    time: "5 mins",
    category: "Basics",
    ingredients: [
      "1½ tablespoons sea salt",
      "½ long red chilli, seeded and finely chopped",
      "1 lemongrass stem, white part only, finely chopped"
    ],
    method: `1. Place the salt, chilli and lemongrass on a chopping board and chop for about 10 seconds to combine the flavours.

2. Divide among six dipping bowls. ---`
  },
  {
    id: 257,
    title: "Classic Dipping Sauce (Nước Chấm Truyền Thống)",
    author: "Tracey Lister & Andreas Pohl",
    book: "Real Vietnamese Cooking",
    serves: "6",
    time: "5 mins",
    category: "Basics",
    ingredients: [
      "100 ml (3½ fl oz) lime juice",
      "1 teaspoon rice vinegar",
      "110 g (4 oz/½ cup) sugar",
      "60 ml (2 fl oz/¼ cup) fish sauce",
      "2 garlic cloves, finely chopped",
      "1 long red chilli, finely chopped"
    ],
    method: `1. Combine the lime juice, vinegar and sugar in a small bowl. Stir until the sugar has completely dissolved.

2. Stir in the fish sauce, garlic and chilli and divide among six dipping bowls. ---`
  },
  {
    id: 258,
    title: "Fish Sauce and Coconut Dipping Sauce (Nước Chấm Dừa)",
    author: "Tracey Lister & Andreas Pohl",
    book: "Real Vietnamese Cooking",
    serves: "6",
    time: "5 mins",
    category: "Basics",
    ingredients: [
      "80 ml (2½ fl oz/⅓ cup) coconut juice",
      "80 ml (2½ fl oz/⅓ cup) rice vinegar",
      "110 g (4 oz/½ cup) sugar",
      "80 ml (2½ fl oz/⅓ cup) fish sauce",
      "2 garlic cloves, finely chopped",
      "1 long red chilli, seeded and finely chopped"
    ],
    method: `1. Put the coconut juice, vinegar and sugar in a bowl and whisk until the sugar has dissolved.

2. Stir in the fish sauce, garlic and chilli and divide among six dipping bowls.`
  },
  {
    id: 259,
    title: "Gujarati potato and cabbage curry",
    author: "Meera Sodha",
    book: "Dinner",
    serves: "4",
    time: "50 mins",
    category: "Curries",
    ingredients: [
      "800g Maris Piper potatoes, peeled and cut into 3cm cubes",
      "salt and ground black pepper",
      "3 tbsp rapeseed oil",
      "a pinch of fenugreek seeds",
      "½ tsp black mustard seeds",
      "1 tsp cumin seeds",
      "1 large onion, finely chopped",
      "4 cloves of garlic, finely chopped",
      "½ a tin (200g) of plum tomatoes in their juice",
      "500g white cabbage (½ a large one), shredded",
      "1 tsp ground coriander",
      "⅓ tsp ground turmeric",
      "1½ tsp Kashmiri chilli powder",
      "To serve:",
      "shop-bought or home-made chapattis (p 307)",
      "Greek or dairy-free yoghurt",
      "a handful of fresh coriander, leaves chopped"
    ],
    method: `1. Put the potatoes into a pan, cover with cold water, add a teaspoon of salt and bring to a boil. Cook for 15 minutes, or until tender, then drain and leave to steam.

2. While the potatoes are cooking, heat the oil over a medium heat in a large frying pan for which you have a lid. Once it's very hot, add the fenugreek, mustard and cumin seeds and, when they start to crackle, stir in the onion and fry for 6 minutes, until soft. Add the garlic, cook for 2 minutes, then add the tomatoes, tipping them in with one hand and crushing them with the other before they hit the pan. Cook until the tomatoes become concentrated and paste-like and the oil floats to the top – about 8 to 10 minutes.

3. Turn up the heat, add the cabbage and stir until well coated in the tomato mixture, then cover the pan and leave to cook for about 10 minutes, stirring infrequently, so the cabbage caramelizes a little while it softens.

4. When the cabbage is soft, fold in the potatoes, the ground spices and 1½ teaspoons of salt, and mix gently, so the potatoes don't break up too much. Add 250ml of lukewarm water bit by bit, stirring after each addition, and leave to cook down, lid off, for 5 minutes, until the liquid thickens into a sauce. Check and adjust the seasoning if need be, then take off the heat.

5. Serve generous helpings of the curry with warmed chapattis, a large spoonful of yoghurt and a handful of fresh coriander. ---`
  },
  {
    id: 260,
    title: "Tandoori cauliflower with coriander and cashew sauce",
    author: "Meera Sodha",
    book: "Dinner",
    serves: "4",
    time: "1 hr 10 mins",
    category: "Vegetarian",
    ingredients: [
      "Pickles and sauce:",
      "½ red onion, very finely sliced",
      "4 tbsp lemon juice, from 2 lemons",
      "salt",
      "100g unsalted cashews",
      "100g fresh coriander, roughly chopped",
      "¾ tsp caster sugar",
      "3 green finger chillies, chopped",
      "2 tbsp rapeseed oil",
      "Tandoori cauliflower:",
      "450g Greek yoghurt",
      "2 tbsp lemon juice, from 1 lemon",
      "5 cloves of garlic, crushed",
      "2cm x 2cm ginger, grated",
      "¾ tsp ground turmeric",
      "2 tsp Kashmiri chilli powder",
      "2 tsp salt",
      "1½ tsp garam masala",
      "4 tbsp rapeseed oil",
      "2 tsp Colman's English mustard",
      "2 large cauliflowers (1.6kg), trimmed",
      "To serve:",
      "shop-bought or home-made hot, buttered naan (p 306), to serve"
    ],
    method: `1. Make the pickles: Place the onion in a small bowl, add 2 tablespoons of lemon juice and ½ teaspoon of salt, scrunch with your hands to wilt the onion a little and set aside.

2. Make the sauce: Place the cashews in a small heatproof bowl, cover with 125ml of boiling water and leave to soak for 5 minutes, then put the cashews and their water into a blender. Add the coriander, sugar, chillies, ½ teaspoon of salt, the oil and 2 tablespoons of lemon juice, blend until smooth, then taste and adjust the salt, lemon or chilli as you wish.

3. Line two large baking trays with baking paper and oil them lightly. Preheat the oven to 220°C fan/240°C/gas 9.

4. Prepare the marinade & cauliflower: Place all the marinade ingredients except the cauliflowers in a large bowl and whisk to mix. Sit each cauliflower upright on your board and cut down its centre, then, starting from the cut side, slice vertically into 1½cm-thick 'steaks'. You should get two to four intact steaks from each cauliflower and a lot of smaller pieces alongside.

5. Dip the larger steaks into the marinade to cover each nook and cranny, then shake off any extra and place on a baking tray. Pop the remaining florets into the bowl and mix with your hands to coat well, then lift out, shake off, and place on the second tray, leaving a couple of centimetres between each piece.

6. Put the trays into the oven, near the top, and bake the florets for 20 minutes and the steaks for 25 minutes, rotating the trays after 10 minutes, until tender and blackening in spots.

7. To serve: Spread a quarter of the cashew and coriander sauce on each plate with the back of a spoon. Top with a cauliflower steak or two and several small florets, and scatter over the pickled onions. Eat with hot fresh buttered naan. Note: You'll need a blender for this recipe and some naan and some pickles alongside. ---`
  },
  {
    id: 261,
    title: "Miso butter greens pasta",
    author: "Meera Sodha",
    book: "Dinner",
    serves: "4",
    time: "55 mins",
    category: "Pasta",
    ingredients: [
      "60g unsalted butter, vegan or dairy",
      "5 cloves of garlic, chopped",
      "½ tsp fennel seeds",
      "½ tsp chilli flakes",
      "100g broccoli, chopped",
      "400g cavolo nero, leaves stripped and sliced",
      "¾ tsp salt",
      "2½ tbsp white miso paste",
      "3 tbsp extra virgin olive oil",
      "500g orecchiette",
      "chilli oil or extra virgin olive oil, to finish"
    ],
    method: `1. Melt the butter in a large pot on a medium heat. When it's bubbling, add the garlic, fennel seeds and chilli flakes, and fry, stirring, for 2 to 3 minutes, until the garlic smell changes from raw to cooked and a bit like garlic bread.

2. Add the broccoli, cavolo nero, salt and 250ml of water, stir (this will be challenging, but believe in yourself), cover, turn down the heat to medium-low and cook, stirring every few minutes, for 8 to 10 minutes, until the greens have wilted and become tender.

3. Scrape all the contents of the cavolo nero pan into a blender or food processor, add the miso and olive oil, and blend to a smooth sauce, scraping down the sides as necessary; add a little water, if needed, to create a silky-smooth sauce (I add about 4 tablespoons).

4. Rinse out the greens pot, fill with water (do not salt it: miso is already quite salty, and you can always adjust the seasoning later) and bring to a boil. Cook the pasta according to the packet instructions and, when it's got a minute to go, gently lower a large mug into the water and scoop out a mugful of the starchy cooking water.

5. Drain the pasta, return it to the pot, add the sauce and toss with around 6 to 8 tablespoons of the cooking water to get it to a consistency you like. Taste and add salt, if need be.

6. Spoon out on to a serving platter and drizzle with chilli oil or extra virgin olive oil. Note: You'll need a blender and a very large pot (around 5 litres) with a lid. ---`
  },
  {
    id: 262,
    title: "Baked butter paneer",
    author: "Meera Sodha",
    book: "Dinner",
    serves: "4",
    time: "1 hr 25 mins",
    category: "Curries",
    ingredients: [
      "Paneer:",
      "rapeseed oil",
      "500g hard paneer, cut into 2½cm cubes",
      "6 cloves of garlic, crushed",
      "2cm x 2cm ginger, finely grated",
      "1 tsp Kashmiri chilli powder",
      "½ tbsp lemon juice, from ½ lemon",
      "¾ tsp salt",
      "½ tsp ground turmeric",
      "5 tbsp Greek yoghurt",
      "Butter sauce:",
      "1 tsp Kashmiri chilli powder",
      "1 tsp garam masala",
      "1 tsp ground cumin",
      "½ tsp ground cardamom",
      "¾ tsp salt",
      "2 tbsp runny honey",
      "2 x 400g tins of finely chopped tomatoes",
      "150ml double cream",
      "1½ tbsp kasoori methi",
      "To serve:",
      "naan (p 306)",
      "optional: a slab of butter"
    ],
    method: `1. Preheat the oven to 200°C fan/220°C/gas 7 and line a deep baking tray or oven dish (roughly 20cm x 30cm) with non-stick baking paper. Brush the paper with a little oil.

2. Put the paneer cubes into a mixing bowl and add half the garlic, half the ginger and then the chilli powder, lemon juice, salt, turmeric and yoghurt. Mix well, tip on to the baking tray and bake for 25 minutes, or until the paneer is crisp and starting to blacken ever so slightly at the edges.

3. Take the baking tray out of the oven and very carefully remove the baking paper, leaving the paneer in the tray. Add 3 tablespoons of oil and the remaining ginger and garlic, stir to coat the paneer in the garlicky oil, then add the spices for the butter sauce, the salt and the honey. Stir to mix, then tip in the tomatoes, making sure the paneer is completely covered, and pop back in the oven for 30 minutes.

4. Remove the tray, stir through the cream, crumble over the kasoori methi, then stir again and pop back in the oven for 10 minutes. Remove the tray once more, stir in the butter now if you'd like, then serve straight from the tray with hot naan. Note: I should address the awkward truth that I don't use butter here but cream instead. You could, if you're a stickler for tradition (and not a heretic like me), add a big slab of butter to the finished curry. Kasoori methi are dried fenugreek leaves, which you can find in South Asian supermarkets or online (p 310). This recipe goes really well with the asparagus and cashew thoran on p 268. ---`
  },
  {
    id: 263,
    title: "Rojak salad with avocado, tofu and tamarind",
    author: "Meera Sodha",
    book: "Dinner",
    serves: "2 with leftovers",
    time: "30 mins",
    category: "Salads",
    ingredients: [
      "2 tbsp tamarind paste",
      "1 tbsp sambal oelek, or to taste",
      "1 tbsp rice or agave syrup",
      "4 tbsp light soy sauce",
      "rapeseed oil",
      "1 x 450g pack of extra-firm tofu, drained",
      "¼ white cabbage (150g), finely shredded",
      "⅓ cucumber (150g), deseeded and thinly sliced",
      "50g baby-leaf spinach",
      "1 Braeburn apple, cut into 2mm slices",
      "1 avocado, stoned and cut into wedges",
      "a large handful of fresh mint leaves, torn",
      "60g salted peanuts, very finely chopped",
      "lime wedges, to serve"
    ],
    method: `1. Make the dressing: In a small bowl, whisk the tamarind paste, sambal oelek and rice or agave syrup with 3 tablespoons of soy sauce and a tablespoon of oil. Taste the dressing, making sure you're happy with the balance of heat, sour, sweet and salt, and adjust as required.

2. Pat the tofu dry with kitchen paper and cut into 2½cm cubes. Put a tablespoon of oil into a non-stick frying pan over a medium heat and, when hot, fry the tofu cubes for 8 minutes, turning them with tongs or two forks, or until golden brown all over, then add the remaining tablespoon of soy sauce, take off the heat and tip into a serving bowl.

3. Add the cabbage, cucumber, spinach, apple, avocado wedges, mint leaves and half the peanuts to the bowl, then toss with clean hands. Add the dressing and mix again. Garnish with the remaining peanuts and serve with lime wedges on the side. Note: Sambal oelek is a zingy chilli sauce used in many Indonesian and Malaysian dishes which you can buy from East Asian supermarkets and online (p 310). Once you have it, you can also make the chickpea and potato curry with quick paratha on p 190. ---`
  },
  {
    id: 264,
    title: "Pakistani-style aloo palak",
    author: "Meera Sodha",
    book: "Dinner",
    serves: "4",
    time: "1 hr 15 mins",
    category: "Curries",
    ingredients: [
      "120ml rapeseed oil",
      "1 tsp black mustard seeds",
      "1 tsp cumin seeds",
      "2 brown onions, finely chopped",
      "6 cloves of garlic, crushed",
      "3cm x 2cm ginger, grated",
      "1–2 green finger chillies, finely chopped",
      "200g tomatoes, chopped",
      "1½ tsp ground cumin",
      "2 tsp ground coriander",
      "½ tsp ground turmeric",
      "1 tsp Kashmiri chilli powder",
      "2 tsp salt",
      "450g Maris Piper potatoes (2 medium), peeled, halved and cut into 1½cm-thick slices",
      "1kg frozen whole leaf spinach, defrosted",
      "2–3 tsp lemon juice, from 1 lemon",
      "cooked basmati rice (p 305), to serve"
    ],
    method: `1. Put the oil into a large, deep pan over a medium heat until very hot, then carefully tip in the mustard and cumin seeds, and leave to fizz and crackle for up to a minute. Add the onions, cook for 8 minutes, until soft and golden, then add the garlic, ginger and chillies and cook, stirring, for about 3 minutes, until the raw garlic smell disappears.

2. Stir in the tomatoes, spices and salt, and cook for about 5 minutes, until you can see the oil separate from the tomato mixture. Add the potatoes, spinach and 200ml of just-boiled water, then pop the lid on the pan and leave to cook for about 15 minutes, stirring every 5 minutes or so. Take off the lid and cook for a final 15 to 20 minutes, until the liquid has been driven off and you are left with a lovely, thick curry with tender potatoes that don't resist a prodding from the tip of a knife.

3. Stir through 2 teaspoons of lemon juice, mix, then taste. Add some more lemon to balance the sweet and spicy flavours if need be, then serve hot with basmati rice. Note: Frozen spinach works brilliantly here; either defrost overnight or run warm water over it, while still in the bag, until thawed.`
  },
  {
    id: 265,
    title: "Chicken Tikka",
    author: "Shamil & Kavi Thakrar",
    book: "Dishoom",
    serves: "4 as a starter",
    time: "15 mins plus marinating",
    category: "Poultry",
    ingredients: [
      "500g boneless chicken thighs, with skin",
      "Marinade:",
      "30g fresh root ginger",
      "10g garlic (2-3 cloves)",
      "10g green chillies (2-3)",
      "30ml rice vinegar",
      "1 tsp deggi mirch chilli powder",
      "1 tsp ground turmeric",
      "1½ tsp fine sea salt",
      "2 tsp granulated sugar",
      "1 tbsp vegetable oil",
      "To grill and serve:",
      "25g unsalted butter, melted",
      "Lime wedges"
    ],
    method: `1. Cut each chicken thigh into 3 pieces and pat dry with kitchen paper. Place in a large bowl.
2. For the marinade, blitz the ingredients together in a blender or mini food processor to a smooth paste.
3. Spoon the marinade over the chicken pieces and turn them to coat. Cover and leave to marinate in the fridge for 6-24 hours.
4. Take the marinated chicken out of the fridge 20 minutes before cooking. (If you are using wooden skewers, soak them now.)
5. Heat the grill to high. Thread the marinated chicken onto skewers, leaving enough space between the pieces for the heat to penetrate. Grill for 12-15 minutes, turning and basting regularly with the melted butter, until deep golden brown with some charring. Check that the chicken pieces are cooked through.
6. Let the cooked chicken rest for 5 minutes before serving, with lime wedges for squeezing.`
  },
  {
    id: 266,
    title: "Prawn Koliwada",
    author: "Shamil & Kavi Thakrar",
    book: "Dishoom",
    serves: "4 as a starter or snack",
    time: "3 mins plus marinating",
    category: "Seafood",
    ingredients: [
      "20g rice flour",
      "20g chickpea (gram) flour",
      "2½ tsp deggi mirch chilli powder",
      "1½ tsp garam masala (page 356)",
      "1½ tsp ground cumin",
      "½ tsp ground turmeric",
      "¾ tsp fine sea salt",
      "7g ginger paste (page 353)",
      "10g garlic paste (page 353)",
      "2 tbsp fresh curry leaves, very finely chopped",
      "40ml lime juice",
      "300g raw king prawns",
      "Vegetable oil for deep-frying",
      "To serve:",
      "Lime wedges",
      "Tamarind chutney (page 377) and/or coriander-mint chutney (page 378)"
    ],
    method: `1. Mix the flours, spices and salt together in a bowl.
2. Add the ginger and garlic pastes, chopped curry leaves and lime juice and mix to a smooth, thick paste.
3. Pat the prawns as dry as you can using kitchen paper. Spread the spice paste over them and massage well to ensure they are evenly coated. Cover and leave to marinate in the fridge for 6-24 hours.
4. Heat the oil in a deep-fryer or other suitable deep, heavy-based pan to 180°C. Deep-fry the prawns, in batches if necessary, for 2-3 minutes, until deep golden brown and cooked through.
5. Serve with lime wedges for squeezing and tamarind and/or coriander-mint chutney for dipping.

> The prawns can be cooked in a generous amount of oil in a frying pan rather than deep-fried if you prefer, though deep-frying gives a slightly better, more evenly cooked result.`
  },
  {
    id: 267,
    title: "Rajma",
    author: "Shamil & Kavi Thakrar",
    book: "Dishoom",
    serves: "2-4",
    time: "25 mins",
    category: "Curries",
    ingredients: [
      "35ml vegetable oil",
      "5g ginger paste (page 353)",
      "5g garlic paste (page 353)",
      "1 black cardamom pod",
      "1 bay leaf",
      "1 cinnamon stick",
      "1 tsp ground cumin",
      "¼ tsp deggi mirch chilli powder",
      "15g tomato purée",
      "1g fine sea salt",
      "100g onion-tomato masala (page 354)",
      "400g tin kidney beans",
      "½ tsp garam masala (page 356)",
      "50g tomatoes, chopped",
      "A good handful of coriander leaves, chopped",
      "3cm fresh root ginger, cut into matchsticks",
      "25g butter",
      "To serve:",
      "Red onion, finely sliced",
      "Ginger matchsticks",
      "Coriander leaves, roughly torn",
      "Lime wedges"
    ],
    method: `1. Warm the oil in a medium saucepan over a medium heat. When hot, add the ginger and garlic pastes and sauté for 3-4 minutes, stirring almost constantly, until the garlic loses its raw smell.
2. Add the cardamom pod, bay leaf and cinnamon stick and cook for 1 minute. Add the ground cumin, chilli powder, tomato purée and salt, and cook for 3 minutes, or until you can see the oil start to separate around the edges.
3. Add the onion-tomato masala and bring to a simmer, stirring, then add the kidney beans, along with their liquid. Simmer for about 15 minutes, until the liquor has reduced and thickened.
4. Add the garam masala, tomatoes, chopped coriander and ginger matchsticks and simmer for 2-3 minutes. Stir in the butter.
5. Serve garnished with the red onion, ginger matchsticks and torn coriander, with lime wedges for squeezing on the side.

> To make this recipe vegan, leave out the butter at the end. You can swirl in a little oil from the onion-tomato masala instead, if you wish.`
  },
  {
    id: 268,
    title: "Salli Boti",
    author: "Shamil & Kavi Thakrar",
    book: "Dishoom",
    serves: "4-6",
    time: "2 hrs 15 mins",
    category: "Curries",
    ingredients: [
      "150ml vegetable oil",
      "1 cinnamon stick",
      "2 bay leaves",
      "500g red onions, diced",
      "1kg boneless leg of lamb, cut into 3cm pieces",
      "50g garlic paste (page 353)",
      "35g ginger paste (page 353)",
      "2 tsp deggi mirch chilli powder",
      "1 tsp ground turmeric",
      "2 tsp fine sea salt",
      "400g tin chopped tomatoes",
      "40ml distilled white vinegar (pickling vinegar)",
      "35g jaggery",
      "1 tsp garam masala (page 356)",
      "To serve:",
      "Salli (page 173)",
      "Chapatis (page 368)",
      "Kachumber (page 121)"
    ],
    method: `1. Warm a large saucepan or flameproof casserole dish over a medium-high heat and add the oil. Toss in the cinnamon stick and bay leaves and sauté for 1 minute; they should sizzle.
2. Add the red onions and cook until well caramelised, but still soft. This will take around 25 minutes, and needs to be done over a reasonably high heat, stirring very regularly, rather than "low and slow".
3. Add the lamb pieces and stir well. Turn the heat down a little and let them cook for 5 minutes, so the meat starts to release some moisture.
4. Stir in the garlic and ginger pastes and sauté for 4-5 minutes, being careful not to let the garlic burn (add a little water if you need to). Add the chilli powder, turmeric and salt and cook for 2 minutes.
5. Tip in the chopped tomatoes and cook until they have completely broken down and you see the oil separate from the sauce; this should take around 15 minutes. If the pan starts to become dry before the tomatoes have completely fallen apart, add a splash of water.
6. Top up with 150-200ml water, so that the lamb is just covered, and turn the heat down low. Put the lid on, at a slight angle so there is a gap to let some heat escape, and simmer gently for 1½ hours, or until the lamb is very tender, stirring occasionally. Top up with a little water if the lamb becomes exposed above the level of the liquid, but don't add more than you need to, as this will dilute the flavour.
7. Once the lamb is tender, add the vinegar, jaggery and garam masala and cook gently for a final 15 minutes. Serve garnished with a big handful of salli, with the bread and kachumber on the side.`
  },
  {
    id: 269,
    title: "Tacos Gobernador (Cheesy Prawn Tacos)",
    author: "Rosa Cienfuegos",
    book: "Comida Mexicana",
    serves: "Makes 10 tacos",
    time: "35 mins",
    category: "Seafood",
    ingredients: [
      "1 tablespoon unsalted butter",
      "½ white or brown onion, finely diced",
      "2 garlic cloves, finely chopped",
      "1 poblano chilli or banana chilli, cut into strips",
      "500g (1 lb 2 oz) peeled raw king prawns (shrimp), roughly diced",
      "1 teaspoon table salt",
      "pinch of freshly ground black pepper",
      "1 roma (plum) tomato, finely diced",
      "2 tablespoons chipotle in adobo sauce",
      "1 tablespoon whole egg mayonnaise",
      "1 tablespoon sour cream",
      "100g (3½ oz) tasty cheese, grated",
      "10 Tortillas de maíz (see page 228)",
      "vegetable oil spray",
      "To serve:",
      "Guacamole falso (see page 212)",
      "lime wedges"
    ],
    method: `1. Melt the butter in a frying pan over medium heat, add the onion and garlic and cook, stirring, for 3-4 minutes, until the onion is soft. Add the poblano chilli strips and stir for 5 minutes until soft, then add the prawns, salt and pepper.
2. Cook, stirring, until half the liquid in the pan has evaporated. Add the tomato, reduce the heat to low and add the chipotle in adobo sauce, mayonnaise and sour cream. Stir until all the ingredients are combined and heated through, then remove from the heat.
3. Divide the cheese and the prawn mixture among the tortillas and fold in half like a quesadilla.
4. Heat a comal or frying pan over medium heat and spray with vegetable oil. Add the folded tortillas and cook, turning occasionally, until the cheese melts.
5. Serve the tacos hot with guacamole falso drizzled over the top and lime wedges on the side.`
  },
  {
    id: 270,
    title: "Cacahuate y Chile de Árbol (Peanut & Chile de Árbol Salsa)",
    author: "Rosa Cienfuegos",
    book: "Comida Mexicana",
    serves: "Makes 250ml",
    time: "25 mins",
    category: "Basics",
    ingredients: [
      "125ml (½ cup) olive oil",
      "4 garlic cloves",
      "20 dried chiles de árbol",
      "50g (1¾ oz) unsalted raw peanuts",
      "1 teaspoon table salt",
      "pinch of freshly ground black pepper"
    ],
    method: `1. Heat 60ml (¼ cup) of the oil in a saucepan over medium heat, add the garlic and fry, stirring, until browned on both sides (not burnt). Using a slotted spoon, scoop the garlic into a molcajete or blender.
2. Add the chillies to the oil, reduce the heat to low and cook, stirring, for 3 minutes until dark red in colour (no more than that or they'll taste bitter). Transfer the chillies to the molcajete or blender.
3. Add the remaining oil and the peanuts to the pan and fry, stirring constantly, for 6 minutes or until lightly browned. Add the peanuts to the garlic and chillies and set the oil aside to cool to room temperature.
4. Add 125ml (½ cup) of water to the molcajete or blender, along with the salt and pepper, and pound or blend until smooth. Transfer the salsa to a serving bowl and stir through the cooled oil until completely incorporated.
5. Store any leftover salsa in an airtight container in the pantry for up to 6 months.`
  },
  {
    id: 271,
    title: "Tacos de Papas con Chorizo (Potato & Chorizo Tacos)",
    author: "Rosa Cienfuegos",
    book: "Comida Mexicana",
    serves: "Makes 8 tacos",
    time: "50 mins plus overnight",
    category: "Pork",
    ingredients: [
      "500g (1 lb 2 oz) potato, cut into 4mm (¼ in) dice",
      "2 tablespoons pork lard",
      "1 large white onion, diced",
      "pinch of sweet paprika",
      "Chorizo:",
      "2 dried guajillo chillies",
      "2 bay leaves",
      "1 teaspoon table salt",
      "½ teaspoon ground cumin",
      "½ teaspoon dried Mexican oregano",
      "½ teaspoon ground cloves",
      "1 teaspoon crushed garlic",
      "½ teaspoon ground coriander",
      "1 teaspoon freshly ground black pepper",
      "pinch of ground cinnamon",
      "1¾ tablespoons white vinegar",
      "3 teaspoons white tequila",
      "350g (12½ oz) minced (ground) pork",
      "50g (1¾ oz) pork lard",
      "To serve:",
      "8 Tortillas de maíz (see page 228)",
      "Guacamole falso (see page 212)"
    ],
    method: `1. To make chorizo, place the guajillo chillies and bay leaves in a small saucepan, cover with cold water and bring to the boil over high heat. Simmer for 5 minutes or until the chilli is soft. Strain, reserving the cooking water, and allow the chillies to cool. Discard the bay leaves.
2. Place the chillies, salt, cumin, oregano, cloves, garlic, coriander, pepper, cinnamon, vinegar, tequila and 2½ tablespoons of the chilli cooking water in a blender and blend until smooth.
3. Place the pork and lard in a non-reactive bowl and add the chilli mixture, mixing it through the meat with your hands until well combined. Cover and leave to marinate overnight in the fridge.
4. The next day, place the potato in a saucepan and cover with cold water. Bring to the boil over high heat, then reduce the heat to medium and simmer for 10 minutes or until just tender. Drain.
5. Heat a comal or heavy-based frying pan over medium heat, add the marinated pork and cook, stirring occasionally, for 15-20 minutes, until tender and crisp.
6. Heat the pork lard in a frying pan over medium heat, add the onion and cook for about 7 minutes or until slightly browned and crisp. Add the potato, chorizo and paprika and cook, stirring occasionally, for about 5 minutes or until heated through.
7. Pile the potato and chorizo mixture onto tortillas and serve with the guacamole falso.`
  },
  {
    id: 272,
    title: "Camarones a la Diabla (Devilled Shrimp)",
    author: "Rosa Cienfuegos",
    book: "Comida Mexicana",
    serves: "4",
    time: "40 mins",
    category: "Seafood",
    ingredients: [
      "1kg (2 lb 3 oz) raw prawns (shrimp), peeled and deveined, tails left intact and shells reserved",
      "1 white onion, cut in half, half finely sliced",
      "8 garlic cloves, crushed, plus 2 garlic cloves extra, peeled",
      "1 teaspoon table salt",
      "2 dried guajillo chillies",
      "2 dried ancho chillies",
      "5 dried chiles de árbol",
      "3 chipotle chillies in adobo sauce",
      "125ml (½ cup) vegetable oil",
      "2 large roma (plum) tomatoes, cut into large chunks",
      "180ml (¾ cup) tomato ketchup",
      "freshly ground black pepper",
      "50g (1¾ oz) unsalted butter",
      "Arroz Mexicano, to serve (see page 237)"
    ],
    method: `1. Place the prawn shells, the unsliced onion half, one peeled garlic clove, the salt and 250ml (1 cup) of water in a saucepan and bring to the boil. Immediately remove from the heat and strain the stock into a bowl. Discard the solids.
2. Remove the stalks from all the chillies and devein and deseed the guajillo and ancho chillies (the spiciness of the sauce comes from the árbol and chipotle chillies).
3. Heat 2 tablespoons of the oil in a frying pan over medium heat, add the sliced onion and remaining peeled garlic clove and sauté for about 4 minutes until soft and golden. Add the tomato, stock and all the chillies, then cover and cook for 7 minutes or until the chillies are soft. Transfer the mixture to a blender and purée until smooth, then strain the sauce into a bowl. Discard any remaining solids.
4. Heat the remaining oil in the frying pan over medium heat. Add the puréed tomato mixture and tomato ketchup, then reduce the heat to low and cook for 5 minutes or until the sauce darkens in colour and is reduced. Season with black pepper.
5. Meanwhile, melt the butter in a frying pan over low heat, add the crushed garlic and stir for 2 minutes until fragrant, then add the prawns and cook for 2 minutes each side or until opaque and just cooked through. Add them to the sauce and stir to combine.
6. Serve the camarones a la diabla with arroz Mexicano.`
  },
  {
    id: 273,
    title: "Mole de Cacahuate (Peanut Mole)",
    author: "Rosa Cienfuegos",
    book: "Comida Mexicana",
    serves: "4-6",
    time: "1 hr 30 mins",
    category: "Pork",
    ingredients: [
      "500g (1 lb 2 oz) boneless pork shoulder, cut into 5cm (2 in) dice",
      "1 white onion, cut in half",
      "5 bay leaves",
      "2 tablespoons table salt",
      "250g (9 oz) roma (plum) tomatoes, roughly chopped",
      "1 garlic clove",
      "3 tablespoons vegetable oil",
      "300g (10½ oz) unsalted raw peanuts",
      "5 dried chiles de árbol, stems removed",
      "35g (⅓ cup) dried breadcrumbs",
      "pinch of sweet paprika",
      "To serve:",
      "chile de árbol flakes (optional)",
      "Arroz Mexicano (see page 237)",
      "Tortillas de maíz (see page 228)"
    ],
    method: `1. Place the pork, one onion half, the bay leaves and 1 tablespoon of the salt in a saucepan. Cover with about 2 litres (2 qts) of water, then bring to the boil over medium heat. Reduce the heat to medium-low and simmer for about 45 minutes, until the pork is tender. Strain the pork and reserve the stock. Discard the onion.
2. Place a comal or heavy-based frying pan over medium-high heat and add the tomato, remaining onion half, garlic clove and 1 tablespoon of the oil. Cook for about 7 minutes, until the tomato is slightly reduced, then transfer the mixture to a blender, along with the remaining salt, the peanuts, chillies, breadcrumbs and paprika. Blitz for 1-2 minutes, until you have a mostly smooth sauce, adding a little of the reserved pork stock, if necessary, to get the mixture moving.
3. Heat the remaining oil in a saucepan over medium heat, add the mole sauce and stir well, then add enough of the reserved pork stock (up to 1 litre / 34 fl oz) to make a thick sauce. Add the pork and cook, stirring occasionally, for 15 minutes for the flavours to develop.
4. Sprinkle the mole with a few chile de árbol flakes, if desired, and serve with arroz Mexicano and tortillas.`
  },
  {
    id: 274,
    title: "Mixiotes (Steamed Lamb Pockets)",
    author: "Rosa Cienfuegos",
    book: "Comida Mexicana",
    serves: "6",
    time: "2 hrs 15 mins plus overnight",
    category: "Lamb",
    ingredients: [
      "10 dried guajillo chillies, stems removed and deveined",
      "2 dried ancho chillies, stems removed",
      "2 dried morita chillies, stems removed",
      "3 bay leaves",
      "5 garlic cloves",
      "1 tablespoon table salt",
      "1 teaspoon dried Mexican oregano",
      "1 teaspoon dried thyme",
      "1 teaspoon ground cumin",
      "1 teaspoon freshly ground black pepper",
      "1 teaspoon ground cloves",
      "1½ tablespoons white vinegar",
      "400g (14 oz) boneless lamb shoulder, cut into 5cm (2 in) pieces, excess fat trimmed",
      "400g (14 oz) boneless lamb leg, cut into 5cm (2 in) pieces, excess fat trimmed",
      "Pickled red onion:",
      "2 red onions, finely sliced",
      "1 tablespoon white vinegar",
      "1 teaspoon dried Mexican oregano",
      "pinch of table salt",
      "To serve:",
      "12 Tortillas de maíz (see page 228)",
      "lime wedges",
      "Salsa de habanero con zanahoria (see page 220)"
    ],
    method: `1. To make the pickled red onion, bring 300ml (10 fl oz) of water to the boil in a small saucepan, add the onion and boil for 3 minutes. Drain and transfer the onion to a small bowl. Add the vinegar, oregano and salt. Stir well, then cover and place in the fridge for 3-4 hours to pickle.
2. Heat the chillies, bay leaves and 500ml (2 cups) of water in a saucepan over medium heat, bring to the boil, then reduce the heat to a simmer and cook for 5 minutes. Remove the chillies using a slotted spoon and set aside to cool. Transfer the chillies to a blender with the garlic, salt, oregano, thyme, cumin, pepper, cloves, vinegar and 200ml (7 fl oz) of the chilli cooking water and blitz to a thick sauce.
3. Place the lamb in a large non-reactive bowl and add the sauce. Toss to combine, then set aside in the fridge to marinate overnight.
4. The next day, evenly divide the lamb and sauce among six 20cm (8 in) squares of foil. Bring the edges together to make small foil packets and secure with kitchen string. Transfer the foil packets to a large steamer set over a saucepan of simmering water. Cover the steamer with a large tea towel, seal with the lid and steam for 2 hours or until the lamb is tender. (Check the water level in the pan every 30 minutes and top it up when necessary.)
5. Serve the mixiotes with the tortillas, pickled red onion, lime wedges and salsa de habanero con zanahoria. Enjoy.`
  },
  {
    id: 275,
    title: "Alitas de Pollo (Chicken Wings)",
    author: "Rosa Cienfuegos",
    book: "Comida Mexicana",
    serves: "4",
    time: "45 mins",
    category: "Poultry",
    ingredients: [
      "20 chicken wings, drumettes and wingettes separated",
      "35g (¼ cup) plain (all-purpose) flour",
      "1 teaspoon sweet paprika",
      "2 teaspoons table salt",
      "500ml (2 cups) vegetable oil",
      "1 x quantity Salsa de habanero con mango (see page 221)",
      "2 teaspoons brown sugar",
      "1½ tablespoons white vinegar",
      "2 teaspoons olive oil"
    ],
    method: `1. Clean the chicken wings, then place them in a bowl and add the flour, paprika and half the salt. Cover the bowl with plastic wrap, then shake the bowl to fully coat the chicken in the flour mixture.
2. Heat the vegetable oil in a very large heavy-based saucepan over high heat to 200°C (400°F) on a kitchen thermometer. Add half the wings to the hot oil and cook, turning occasionally, for 15 minutes or until they are dark golden and very crisp. Using a slotted spoon, remove the wings and transfer to a tray lined with paper towel to drain. Bring the oil back to temperature and cook the remaining chicken wings.
3. Meanwhile, whisk the salsa, sugar, remaining salt, the vinegar and 1½ tablespoons of water in a bowl until combined. Heat the olive oil in a saucepan over medium heat, add the sauce and cook, stirring, for 2-3 minutes, until heated through.
4. Place the wings in a large serving bowl, add most of the sauce and toss to combine. Serve immediately, with the remaining sauce drizzled over the top.`
  },
  {
    id: 276,
    title: "Silvana's Tortelli di Patate with Meat Sauce",
    author: "Vicky Bennison",
    book: "Pasta Grannies",
    serves: "6-8",
    time: "4 hrs",
    category: "Pasta",
    ingredients: [
      "Pasta:",
      "400g (14 oz / 3⅓ cups) 00 flour or plain (all-purpose) flour",
      "4 eggs",
      "1 tablespoon extra-virgin olive oil",
      "Tomato sauce:",
      "2 garlic cloves, minced",
      "a handful of parsley, finely chopped",
      "50ml (1¾ fl oz / 3 tablespoons) extra-virgin olive oil",
      "250g (9 oz) passata (sieved tomatoes)",
      "salt and pepper",
      "Filling:",
      "1.5kg (3 lb 5 oz) old floury potatoes (unpeeled weight)",
      "3 tablespoons grated Parmigiano Reggiano",
      "freshly grated nutmeg (to taste)",
      "Meat sauce:",
      "2 red onions, finely diced",
      "1 small carrot, finely diced",
      "1 celery stick, finely diced",
      "1 tablespoon chopped parsley",
      "3-4 tablespoons extra-virgin olive oil",
      "500g (1 lb 2 oz) ground beef steak or ground wild boar",
      "400g (14 oz) passata (sieved tomatoes)",
      "salt and pepper"
    ],
    method: `1. Make the dough as described on page 18, adding the oil along with the eggs. Silvana says the absolute minimum her dough should rest is 30 minutes - it's okay to leave it for longer.
2. For the tomato sauce, mix the garlic and parsley together. Heat the oil in a small saucepan and fry the mixture with a generous pinch of salt until the garlic is tender but not golden. Add the passata with a tablespoon of water and continue cooking for another 15 minutes or so, until the sauce has darkened and reduced. Adjust the seasoning with a little pepper and more salt if necessary. Set aside.
3. Boil the potatoes until tender, then remove their skins while they are still warm. Use a potato ricer to mash them. Stir through the cheese and half the tomato sauce (about 250ml / 8 fl oz / 1 cup), turning the mash pink. Taste it; you should add enough tomato sauce to give it a savoury flavour. Add some more if necessary; any excess sauce can be added to the meat sauce. Season with some freshly grated nutmeg.
4. For the meat sauce, mix the diced vegetables with the chopped parsley. Silvana starts frying this mixture for a good 10 minutes without any oil. Only when she thinks she has driven off most of the moisture in the vegetables does she add the olive oil and continues to sauté the mixture for another 15 minutes until everything is very soft. She was taught to make the soffritto this way by her mother. You may want to cook the soffritto in the usual way by softening it in oil in a casserole. Either way, the key is to cook it slowly for at least 25 minutes.
5. Crumble the minced meat into the vegetable pan, give it a good stir and continue to fry for another 20 minutes or so, until the meat is properly browned and looks like a fine rubble. Add the passata, season generously with salt and pepper, and pour in 500ml (17 fl oz / 2 cups) water. Let this simmer away gently, covered, for 2 hours.
6. Meanwhile, make the tortelli. With this amount of dough, you may want to roll it out in two batches. Cut the pasta sheet into strips 12cm (5 in) wide. Roll the mashed potato into walnut-sized balls and place them 5cm (2 in) apart along the middle of the pasta strips. Fold the pasta over the line of potato balls and press down around each ball to remove the air from within each tortello. Take a fluted pastry cutter and cut equidistant between each mound. Trim the cut edges with the cutter and then press down around the filling with the prongs of a fork to ensure the edges are properly sealed. Place on a tray or on the table. They can be left like this for a couple of hours before cooking.
7. Once the ragù has cooked and reduced to a thick sauce, bring a large saucepan of salted water to the boil. Warm a serving platter. For this amount of tortelli you will need to cook them in batches. Add some of the tortelli and once the water has returned to the boil, cook for 4 minutes. Scoop them out with a slotted spoon or sieve and lay them on the warmed platter. Dress with some ragù and repeat until they are all cooked and anointed with meat sauce. Locals do not add cheese to the finished dish.`
  },
  {
    id: 277,
    title: "Angelina's Papparelle with Liver",
    author: "Vicky Bennison",
    book: "Pasta Grannies",
    serves: "4-6",
    time: "1 hr 15 mins",
    category: "Pasta",
    ingredients: [
      "Pasta:",
      "400g (14 oz / 3⅓ cups) 00 flour or plain (all-purpose) flour",
      "4 eggs",
      "Broth:",
      "Meat stock (page 203)",
      "6 juniper berries",
      "3 cloves",
      "Fegadini:",
      "knob of butter",
      "1 tablespoon extra-virgin olive oil",
      "1 small white onion, finely diced",
      "250g (9 oz) cleaned, chopped chicken livers (in a more rustic version you can also add chicken hearts)",
      "½ glass of dry white wine (Luca says, the other half is for the chef)",
      "1 bay leaf",
      "½ tablespoon finely chopped rosemary",
      "salt"
    ],
    method: `1. If you have an earthenware pot, add the butter, oil, onion and livers and place the pot over a very gentle heat. Once it is bubbling, add the wine and herbs. Season with salt and let it cook for 20 minutes.
2. If you are using an ordinary sauté pan, then heat it over a gentle heat, melt the butter in the oil and add the onion. Let the onion turn pale gold without burning, then add the chicken livers. Turn up the heat a little and stir them about with a wooden spoon, giving them a bit of colour. Next pour in the wine and stir through the herbs. Cook for 20 minutes and check for seasoning. If you have added hearts, your stew is going to need to cook for another 15 minutes or so. Add a little of the broth to stop the meat from drying out.
3. Make the pasta as described on page 18. Roll up your sfoglia like a carpet then cut across the pasta as thinly as possible to create very fine ribbons. Shake out the ribbons and keep them spread out while you cut the rest.
4. Bring the stock to a simmer in a large saucepan and shovel in the papparelle. They will cook in about 1 minute. Angelina says, "How much broth you serve is up to you. Some people plate up the pasta without any broth at all. I like a little bit."
5. Strain the livers of any juice and remove the bay leaf. Plate up the pasta and add the livers to the middle of each serving.

> Another tip from Angelina is that if you have any leftover livers, keep the juices, add a little more butter and blitz them to make a pâté, which is excellent on crostini for Sunday supper.`
  },
  {
    id: 278,
    title: "Cornelia's Pansotti with Walnut Pesto",
    author: "Vicky Bennison",
    book: "Pasta Grannies",
    serves: "4-5",
    time: "1 hr 35 mins",
    category: "Pasta",
    ingredients: [
      "Pasta:",
      "400g (14 oz / 3⅓ cups) 00 flour or plain (all-purpose) flour",
      "1 egg",
      "1 tablespoon extra-virgin olive oil",
      "about 150ml (5 fl oz / ⅔ cup) water",
      "Filling:",
      "500g (1 lb 2 oz) mixture of green leaves (see introduction)",
      "3 teaspoons fresh marjoram leaves",
      "1 garlic clove, crushed in a little salt",
      "1 tablespoon extra-virgin olive oil",
      "1 egg, beaten",
      "50g (2 oz) Parmigiano Reggiano",
      "Walnut pesto:",
      "50g (2 oz) breadcrumbs (see page 47)",
      "about 300ml (10 fl oz / 1¼ cups) milk",
      "100g (3½ oz) walnuts",
      "50g (2 oz) Italian pine nuts (see page 37)",
      "1 garlic clove",
      "3 teaspoons fresh marjoram leaves",
      "salt and pepper"
    ],
    method: `1. Make the pasta dough as described on page 18. Leave it to rest while you make the filling.
2. Blanch the greens in a large pan of boiling salted water for a few minutes. Drain and squeeze the mixture dry as soon as it is cool enough to handle. You should end up with around 270g (10 oz) of cooked leaves. Chop them up until it is nice and mushy. Mix with the remaining filling ingredients.
3. To make the pansotti, roll out the dough to about 1mm thickness (i.e. quite thin). Cut a grid of 5-6cm (2 in) squares. Add a teaspoon of filling to each square and fold the square over to form a triangle. Press the edges firmly together, then bring the two small-angled corners together and press the points. They should point away from the other corner, and the pansotti should look bulbous; *pansotti* means belly in Ligurian.
4. To make the walnut pesto, first soak the breadcrumbs in the milk and squeeze out any excess - keep the milk so you can add it when you blitz the ingredients. Preheat your oven to 140°C (275°F / gas ½) and spread the walnuts and pine nuts across two separate baking trays. Toast them for 10 minutes until golden and fragrant. One set of nuts may cook quicker than the other so keep an eye on them. Leave to cool, then blitz in a high-speed blender with the rest of the pesto ingredients, adding enough milk for it to reach a luscious and quite thick consistency, similar to a slightly runny hummus. Season to taste, adding more marjoram if you like.
5. Bring a large pan of salted water to the boil and simmer the pansotti for 5 minutes. Drain them and then dress with the pesto. Any leftover pesto can be used as a dip or spooned over vegetables or poached chicken.`
  },
  {
    id: 279,
    title: "Rosa's 'Straw and Hay' Tagliatelle with Peas",
    author: "Vicky Bennison",
    book: "Pasta Grannies",
    serves: "6",
    time: "1 hr 20 mins",
    category: "Pasta",
    ingredients: [
      "'straw' pasta:",
      "300g (10½ oz / 2½ cups) 00 flour or plain (all-purpose) flour",
      "3 eggs",
      "'hay' pasta:",
      "300g (10½ oz / 2½ cups) 00 flour or plain (all-purpose) flour",
      "2 eggs",
      "100g (3½ oz) fresh spinach",
      "Pea dressing:",
      "3 tablespoons extra-virgin olive oil",
      "50g (2 oz) unsmoked pancetta, cubed",
      "1 large onion, finely sliced",
      "200g (7 oz) small peas (fresh or frozen, depending on the time of year)",
      "250g (9 oz) passata (sieved tomatoes)",
      "salt",
      "To serve:",
      "grated Parmigiano Reggiano"
    ],
    method: `1. Make the two types of pasta dough (straw and hay) as described on page 18. For the spinach dough, do as Rosa says and blend the spinach and eggs together before adding the mixture to the flour, then continue making the dough as normal. Roll out both pastas into large discs, about 2mm thick. While the sfoglias rest, make the pea dressing.
2. Heat the olive oil in a sauté pan and add the pancetta. Fry it to release some of its fat, then add the sliced onion. Continue to sauté until the onion is soft, which will take around 7 minutes. Stir in the peas and passata and season with some salt. Add a cup of water and then let the sauce reduce until it is thick; so that when you push your spoon through it, you can see the base of the pan briefly.
3. Roll up the yellow sfoglia as you would a carpet and cut across the pasta to create folded over ribbons about 7mm (¾ in) wide. Shake them out, then repeat with the spinach sfoglia. Rosa rolls up the sfoglias together, as shown in the photo, but it's much easier to do them separately. Mix up the ribbons by tossing them together with your fingers.
4. Bring a large pan of salted water to the boil. Drop in the pasta ribbons and once the pan has returned to the boil, cook them for 2-3 minutes - test them for doneness.
5. Keeping back a couple of ladles of pasta water just in case you want to loosen the pea mixture, drain the tagliatelle, and toss it with the peas - you want the two colours to be evenly coated with the sauce. Serve with plenty of grated Parmigiano Reggiano.`
  },
  {
    id: 280,
    title: "Rhubarb Crumble Cake",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "8-12",
    time: "50 mins",
    category: "Cakes",
    ingredients: [
      "220g (8 oz / 1 cup) sugar, plus 1 tablespoon extra",
      "250g (9 oz / 1 cup) plain yoghurt",
      "¼ teaspoon natural vanilla extract",
      "3 eggs",
      "300g (10½ oz / 2 cups) plain (all-purpose) flour",
      "1 teaspoon baking powder",
      "2 tablespoons sour cream",
      "10 rhubarb stalks (approx. 550g / 1 lb 3 oz), trimmed and cut into 2cm (¾ in) cubes",
      "1 teaspoon ground cinnamon",
      "ice cream or whipped cream, to serve",
      "Crumble:",
      "125g (4½ oz) plain (all-purpose) flour",
      "50g (1¾ oz) soft brown sugar",
      "50g (1¾ oz) unsalted butter, at room temperature",
      "½ teaspoon ground cinnamon"
    ],
    method: `1. Preheat the oven to 230°C (445°F) and line a 28 x 22cm (11 x 8¾ in) cake tin with baking paper.
2. In a bowl, whisk the 220g (8 oz / 1 cup) sugar, yoghurt, vanilla extract and two of the eggs to a light, fluffy mass. Sift over the flour and baking powder and fold through to form a batter. Set aside.
3. **To make the crumble:** Mix all the crumble ingredients in a separate bowl until the mixture resembles rough breadcrumbs.
4. In another bowl, mix the remaining egg and the extra 1 tablespoon of sugar together with the sour cream.
5. Pour the cake batter into the prepared tin and sprinkle over the rhubarb pieces and cinnamon, then spread over the beaten egg mixture and top with the crumble. Bake for 30 minutes, or until the tip of a skewer inserted into the centre of the cake comes out clean.
6. Remove from the oven and leave to cool slightly, then remove from the tin and transfer to a wire rack to cool further. Serve warm or at room temperature, with ice cream or whipped cream, if you like.

> The rhubarb here can be replaced with other fruit. Apples or pears are perfect, for example, but plums or other stone fruit would also work.`
  },
  {
    id: 281,
    title: "Pork & Cranberry Stuffed Cabbage Rolls",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "6",
    time: "1 hr 30 mins",
    category: "Pork",
    ingredients: [
      "1 savoy cabbage, approx. 1kg (2 lb 3 oz)",
      "1 tablespoon cornflour (cornstarch)",
      "50ml (1¾ fl oz) cold water",
      "500ml (17 fl oz / 2 cups) chicken stock",
      "Filling:",
      "200g (7 oz / 1 cup) short-grain rice",
      "400g (14 oz) minced (ground) pork",
      "1 large egg",
      "1 leek (approx. 120g / 4¼ oz), white part only, finely diced",
      "1 celery stalk (approx. 60g / 2 oz), grated",
      "1 teaspoon fennel seeds, crushed",
      "2 tablespoons dried cranberries, roughly chopped",
      "1½ teaspoons salt",
      "½ teaspoon freshly ground black pepper"
    ],
    method: `1. **To make the filling:** Boil the rice for half the suggested cooking time. Drain and leave to cool, then add to a large bowl together with all the remaining filling ingredients and mix together well. Set aside.
2. Preheat the oven to 180°C (350°F).
3. Using a sharp knife, cut a triangle out of the base of the cabbage to remove some of the stem and central core.
4. Bring a large stockpot or a very large saucepan filled with salted water to the boil. Reduce the heat to a simmer, carefully lower the whole cabbage into the water and cook for 8 minutes, or until the cabbage has softened enough that the tip of a sharp knife enters it easily. Drain the cabbage and leave until cool enough to handle, then carefully peel away 12 large leaves. Trim the thick central vein from each leaf so it rolls easily.
5. Place a couple of tablespoons of the filling onto each cabbage leaf, fold in the sides and roll up tightly into parcels.
6. Arrange the cabbage rolls snugly seam-side down in a baking dish. Pour over the chicken stock. Cover with foil and bake for 45 minutes.
7. Mix the cornflour with the cold water until smooth. Pour the cooking juices from the baking dish into a small saucepan, bring to a simmer, whisk in the cornflour mixture and cook for 2 minutes until thickened into a glossy sauce. Pour back over the cabbage rolls and serve warm.`
  },
  {
    id: 282,
    title: "Kama Cream, Pears in Mead, Linseed Brittle",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "4",
    time: "2 hrs 45 mins",
    category: "Dessert",
    ingredients: [
      "4 firm pears, peeled, halved and cored",
      "300ml (10 fl oz) mead (see page 197)",
      "100g (3½ oz) honey",
      "1 cinnamon quill",
      "2 strips lemon peel",
      "Kama cream:",
      "250ml (8½ fl oz / 1 cup) thickened (whipping) cream",
      "200g (7 oz) curd cheese or quark",
      "50g (1¾ oz / ½ cup) kama flour (or substitute toasted rye/barley flour)",
      "40g (1½ oz) icing (confectioners') sugar",
      "1 teaspoon vanilla extract",
      "Linseed brittle:",
      "100g (3½ oz) sugar",
      "50g (1¾ oz) linseeds (flaxseeds)",
      "pinch of sea salt"
    ],
    method: `1. **For the pears:** Place the mead, honey, cinnamon quill, lemon peel and 200ml water in a saucepan over medium heat. Bring to a gentle simmer, add the pears, cover and poach gently for 20-25 minutes until tender. Remove from heat and allow the pears to cool in the syrup.
2. **For the linseed brittle:** Line a baking tray with baking paper. Melt the sugar in a small heavy saucepan over medium heat until it turns a deep amber caramel. Stir in the linseeds and salt, then quickly pour onto the prepared tray and spread thin. Allow to cool completely and harden, then break into shards.
3. **For the kama cream:** Whip the cream with the icing sugar and vanilla until soft peaks form. Whisk the curd cheese in a separate bowl until smooth, then fold into the cream along with the kama flour until well combined and light.
4. **To serve:** Spoon the kama cream into bowls, place the mead-poached pears alongside, drizzle with a little reduced poaching syrup and top with shards of linseed brittle.`
  },
  {
    id: 283,
    title: "Blueberry & Sweet Curd Cheesecake",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "12",
    time: "1 hr 30 mins",
    category: "Cakes",
    ingredients: [
      "500g (1 lb 2 oz) curd cheese (or farmer's cheese / dry curd cottage cheese)",
      "4 large eggs, separated",
      "100g (3½ oz) sour cream",
      "finely grated zest of 1 lemon",
      "2 tablespoons cornflour (cornstarch)",
      "150g (5½ oz) caster (superfine) sugar",
      "200g (7 oz) fresh or frozen blueberries",
      "Pastry crumble:",
      "250g (9 oz) plain (all-purpose) flour",
      "125g (4½ oz) cold unsalted butter, diced",
      "80g (2¾ oz) sugar",
      "1 egg yolk",
      "pinch of salt"
    ],
    method: `1. Preheat the oven to 180°C (350°F). Line a 28 x 22cm (11 x 8¾ in) baking tin or a 25cm (10 in) round flan/tart tin with baking paper.
2. **For the pastry crumble:** Put the flour, cold diced butter, sugar, egg yolk and salt in a bowl. Rub together with your fingertips until the mixture resembles coarse, uneven breadcrumbs.
3. **For the filling:** Mix the curd cheese together with the egg yolks, sour cream and lemon zest in a bowl. In a separate bowl, mix the cornflour together with the sugar, then add them to the cheese mixture and stir until smooth.
4. Whisk the egg whites in a clean bowl until firm peaks form, then gently fold them through the curd filling.
5. Take two-thirds of the pastry crumble mixture and press it evenly into the base of your prepared tin. Pour over the cheese filling, scatter over the blueberries, and top evenly with the remaining pastry crumble.
6. Bake in the oven for 1 hour, or until a cake tester inserted into the centre of the cake comes out clean.
7. Remove from the oven and leave to cool to room temperature in the tin. Cut into squares and enjoy as a snack either on its own or with a cup of coffee.`
  },
  {
    id: 284,
    title: "Layered Rye Bread, Fresh Cheese & Berries",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "6",
    time: "40 mins plus resting",
    category: "Dessert",
    ingredients: [
      "approx. 200g (7 oz) dark rye bread, torn into chunks",
      "1 teaspoon ground cinnamon",
      "1 teaspoon ground cardamom",
      "80g (2¾ oz / ⅓ cup) caster (superfine) sugar",
      "350ml (12 fl oz) thickened (whipping) cream",
      "250g (9 oz) mascarpone (or Latvian fresh curd cheese)",
      "¼ teaspoon natural vanilla extract",
      "250g (9 oz) frozen cranberries or other tart berries (such as currants or raspberries), defrosted and rinsed",
      "icing (confectioners') sugar, to serve"
    ],
    method: `1. Add the bread to a food processor and blitz to rough crumbs. Transfer to a non-stick frying pan set over a medium-low heat together with the spices and 2 tablespoons of the sugar and toast for about 10 minutes, stirring every now and then, until the breadcrumbs are evenly brown and nutty. Remove the pan from the heat and leave to cool completely.
2. Whip the cream in a bowl until firm peaks form, then whisk in another 2 tablespoons of the sugar briefly before folding through the mascarpone and vanilla. Set aside.
3. Heat 200g (7 oz) of the berries over a low heat with the remaining sugar until the sugar is just melted. Remove from the heat and leave to cool.
4. Layer the dessert in a large serving bowl or individual bowls or glasses as you would a tiramisu, starting with about a third of the breadcrumb mixture, then half of the cream mixture, then half the cranberries. Repeat these layers in the same order and quantities before, finally, topping with a layer of the remaining breadcrumbs.
5. Transfer to the refrigerator and leave to chill and set for 4 hours.
6. Serve garnished with the remaining cranberries and dusted with icing sugar.`
  },
  {
    id: 285,
    title: "Baltic Layered Honey Cake",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "18",
    time: "1 hr 30 mins plus overnight",
    category: "Cakes",
    ingredients: [
      "50g (1¾ oz) sugar",
      "200g (7 oz) honey",
      "115g (4 oz) unsalted butter",
      "3 large eggs, whisked",
      "1 teaspoon bicarbonate of soda (baking soda)",
      "1 teaspoon ground allspice",
      "1 teaspoon ground cinnamon",
      "approx. 610g (1 lb 6 oz) plain (all-purpose) flour, plus extra for dusting",
      "Icing (Frosting):",
      "250ml (8½ fl oz / 1 cup) thickened (whipping) cream",
      "750g (1 lb 11 oz / 3 cups) thick sour cream",
      "220g (8 oz) icing (confectioners') sugar"
    ],
    method: `1. Add the sugar, honey and butter to a medium saucepan and melt over a medium-low heat, whisking occasionally, for 5-7 minutes, until the sugar has dissolved fully. Remove from the heat and leave until it has cooled to under 80°C (175°F) when measured with a sugar thermometer.
2. Whisking vigorously, add the beaten egg in a slow, steady stream until incorporated. Whisk in the bicarbonate of soda and spices until no lumps remain, then use a spatula to fold in the flour 100g (3½ oz / ¾ cup) at a time until the dough is no longer sticky and has the consistency of clay.
3. Preheat the oven to 180°C (350°F).
4. Cut the dough into eight equal-sized pieces. Take one piece and roll it out on a well-floured surface into a 22.5cm (9 in) circle about 2.5mm (⅛ inch) thick, sprinkling the top with a little flour as you go to keep the dough from sticking to your rolling pin. Place a 22.5cm (9 in) circular plate or the base from a springform tin over your rolled dough and cut around it, reserving the scraps for later, then transfer the dough to a large sheet of baking paper and prick all over with a fork. Repeat with a second piece of dough, then bake the two circles for 4-5 minutes, or until golden. Transfer to a wire rack and leave to cool. Repeat with the remaining layers.
5. Finally, arrange the scraps on a sheet of baking paper and bake until golden brown, about 5 minutes. Leave to cool and firm, then pulse in a food processor to fine crumbs. Set aside.
6. **For the icing:** Beat the thickened cream in a bowl with an electric mixer for 1-2 minutes on high speed, or until fluffy and stiff peaks form. Whisk the sour cream and icing sugar in a separate bowl, then fold in the whipped cream. Refrigerate for at least 30 minutes, or until ready to use.
7. To assemble, spread about 100ml (3½ fl oz) icing over one cake layer, then place a second layer on top. Repeat with the remaining layers, pressing them down gently as you go, until they have all been evenly sandwiched together with the icing. Spread the remaining icing over the top layer, then dust the top and sides with the crumbs, reserving 20g (¾ oz / ½ cup) for serving. Cover with plastic wrap and chill overnight.
8. When ready to eat, sprinkle the remaining crumbs over the cake and give the bottom of the cake a wipe to tidy it up. Serve with coffee or tea. It will keep for up to 4 days in the refrigerator.`
  },
  {
    id: 286,
    title: "Potato Whistles with Chanterelles",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "6",
    time: "1 hr 30 mins",
    category: "Vegetarian",
    ingredients: [
      "1kg (2 lb 3 oz) floury potatoes, peeled",
      "2 eggs, beaten",
      "150g (5½ oz / 1 cup) plain (all-purpose) flour, plus extra for dusting",
      "50g (1¾ oz / ¼ cup) potato starch",
      "1 teaspoon salt",
      "2 tablespoons butter, melted",
      "Chanterelle sauce:",
      "300g (10½ oz) fresh chanterelles (or other wild mushrooms), cleaned and trimmed",
      "50g (1¾ oz) butter",
      "1 small onion, finely chopped",
      "150ml (5 fl oz) sour cream",
      "100ml (3½ fl oz) vegetable or chicken stock",
      "salt and freshly cracked black pepper",
      "fresh dill, chopped, to serve"
    ],
    method: `1. Boil the potatoes in salted water until tender, then drain and allow to steam dry. Mash thoroughly through a ricer while still hot, then spread out on a tray to cool.
2. Preheat the oven to 200°C (400°F) and line two large baking trays with baking paper.
3. Mix the cooled mashed potato with the eggs, plain flour, potato starch and salt until a soft dough forms. Do not over-knead.
4. On a lightly floured surface, roll the dough into long ropes about 2cm (¾ in) thick. Cut diagonally into diamond-shaped pillows (whistles) about 3-4cm (1¼-1½ in) long.
5. Place the whistles onto the prepared trays, brush lightly with melted butter, and bake for 20-25 minutes until golden and puffed.
6. **For the sauce:** Melt the butter in a large frying pan over medium heat. Add the onion and cook until translucent. Add the chanterelles and sauté for 6-8 minutes until any liquid released evaporates and the mushrooms are golden. Pour in the stock and sour cream, bring to a gentle simmer, and season with salt and pepper.
7. Toss the hot baked potato whistles into the chanterelle sauce to coat, scatter with plenty of fresh dill, and serve immediately.`
  },
  {
    id: 287,
    title: "Potato Pudding",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "6",
    time: "1 hr 55 mins",
    category: "Pork",
    ingredients: [
      "140g (5 oz) smoked bacon, diced",
      "1 large onion, finely chopped",
      "1.5kg (3 lb 5 oz) starchy potatoes, peeled",
      "250ml (8½ fl oz / 1 cup) whole milk",
      "3 large eggs, beaten",
      "1 teaspoon salt",
      "½ teaspoon freshly ground black pepper",
      "1 tablespoon butter, for greasing",
      "sour cream, to serve",
      "extra crispy bacon or chopped dill, to serve"
    ],
    method: `1. Preheat the oven to 190°C (375°F). Grease a heavy baking dish (approx. 20 x 30cm / 8 x 12 in) with butter.
2. In a frying pan over medium heat, fry the diced bacon until crisp. Add the chopped onion and cook in the bacon fat until soft and translucent. Remove from heat.
3. Finely grate the potatoes using the finest star teeth of a box grater (or a specialized potato grating machine) into a large bowl.
4. Heat the milk in a small saucepan until just boiling, then immediately pour the scalded hot milk over the grated potatoes (this stops the potatoes from oxidising and turning dark).
5. Stir in the bacon and onion mixture (along with the rendered fat), beaten eggs, salt and black pepper. Mix thoroughly until evenly combined.
6. Pour the potato mixture into the prepared baking dish.
7. Bake uncovered for 1¼ to 1½ hours, until the top is deeply golden brown and crisp, and the pudding is set throughout.
8. Slice into squares and serve hot with generous dollops of sour cream.`
  },
  {
    id: 288,
    title: "Spiced Honey Cake with Brown Butter Icing",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "18",
    time: "1 hr 25 mins",
    category: "Cakes",
    ingredients: [
      "400g (14 oz) honey",
      "4 large eggs, separated",
      "100g (3½ oz) sugar",
      "100g (3½ oz) unsalted butter, melted and cooled",
      "250g (8½ oz / 1 cup) light sour cream (about 12% fat solids)",
      "1 teaspoon bicarbonate of soda (baking soda)",
      "2 teaspoons mixed spice",
      "500g (1 lb 2 oz / 3⅓ cups) plain (all-purpose) flour, sifted",
      "Brown butter icing (frosting):",
      "200g (7 oz) unsalted butter",
      "225g (8 oz) icing (confectioners') sugar",
      "250ml (8½ fl oz / 1 cup) thickened (whipping) cream"
    ],
    method: `1. Add the honey to a saucepan set over a low heat, bring to a simmer and cook for 5 minutes until it foams up, darkens and caramelises. Remove from the heat and leave to cool.
2. Preheat the oven to 180°C (350°F). Line a 40 x 14cm (16 x 6¼ in) loaf/bar tin with baking paper.
3. Whisk the egg yolks, sugar and cooled melted butter together in a bowl until pale and fluffy. Whisk in the sour cream, bicarbonate of soda, mixed spice and honey, then fold in the sifted flour to form a batter.
4. Whisk the egg whites in a separate bowl until stiff peaks form. Fold the egg whites into the cake batter, then pour it into the prepared tin. Bake for 1 hour, or until a cake tester inserted into the centre of the cake comes out clean.
5. **Meanwhile, make the icing:** Melt the butter in a saucepan over a medium-low heat for 3-4 minutes until it foams, develops some brown flecks and smells nutty. Pour it into a mixing bowl and leave to cool in the refrigerator for about 30 minutes.
6. Once cool, beat the butter until creamy, pale and fluffed up. Beat the icing sugar into the butter until combined. In a separate bowl, whisk the cream until stiff peaks form, then fold the whipped cream through the butter mixture until it has been incorporated and you have a light, fluffy frosting.
7. Remove the cake from the oven and turn it out on to a wire rack to cool completely.
8. Using a bread knife, cut the cake in half horizontally. Spread half the icing over the cut side of the bottom half, then sandwich the cake back together. Spread the remaining icing over the top of the cake and cut it into 18 evenly-sized squares. Serve.

> The decadent cake batter here can also be used to make individual honey cakes or cupcakes, which suit the cake's richness. To do so, divide it evenly between the holes of a regular muffin tin and bake as above; once a cake tester or skewer inserted into the centre comes out clean, they are ready.`
  },
  {
    id: 289,
    title: "Fish in Beetroot Sauce, Parsnip Purée, Brown Butter & Spruce",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "4",
    time: "40 mins",
    category: "Seafood",
    ingredients: [
      "100ml (3½ fl oz) white wine",
      "500ml (17 fl oz / 2 cups) water",
      "200g (7 oz) beetroot (beet), grated",
      "1 small onion, sliced",
      "1 small carrot, finely sliced",
      "4 parsley stalks",
      "4 x 150g (5½ oz) white fish fillets (such as cod, sea bass or sea bream)",
      "20g (¾ oz) butter",
      "1 tablespoon plain (all-purpose) flour",
      "50g (1¾ oz) sour cream",
      "dill sprigs, to serve",
      "Purée:",
      "300g (10½ oz) parsnips, finely sliced",
      "250g (9 oz) potatoes, finely sliced",
      "2 garlic cloves, finely sliced",
      "30g (1 oz) unsalted butter",
      "125ml (4 fl oz / ½ cup) pouring (single/light) cream",
      "125ml (4 fl oz / ½ cup) full-cream (whole) milk",
      "Spruce butter:",
      "30g (1 oz) unsalted butter",
      "2 tablespoons pickled spruce tips (see note) or capers, rinsed and patted dry"
    ],
    method: `1. **To make the purée:** Add the parsnips, potatoes, garlic and butter to a saucepan, pour over the cream and milk and bring to a simmer. Reduce the heat, cover with a lid and simmer for 10-15 minutes, or until the parsnips are very soft, stirring occasionally to ensure they don't stick to the bottom. Season with salt, transfer to a blender or food processor and purée very briefly until smooth. Set aside.
2. Preheat the oven to 180°C (350°F).
3. Add the white wine, water, beetroot, onion, carrot and parsley stalks to a saucepan, bring to a simmer and cook for 10 minutes, or until the beetroot and carrots are tender. Strain and set aside, reserving the liquid.
4. Arrange the fish fillets in a small ovenproof saucepan or dish, ensuring that they are not overlapping. Pour over the broth, cover first with foil and then with a lid and cook in the oven for 10 minutes.
5. Meanwhile, melt the butter in a separate saucepan over a medium heat. Add the flour and stir together with a wooden spoon to form a smooth paste (roux). Cook for 1 minute, stirring, then remove from the heat.
6. Take the covered saucepan from the oven, remove the fish fillets and set the pan back on the stove top over a low heat. Add the roux to the pan and whisk until the sauce begins to thicken. Remove from the heat and whisk in the sour cream. Return the fish to the pan and turn it over once or twice in the sauce. Warm the purée through in a saucepan on the stove top.
7. **For the spruce butter:** Melt the unsalted butter over a medium heat, add the spruce tips and cook until the butter browns slightly and smells nutty. Remove from the heat.
8. Divide the purée among serving plates, top with the fish and sauce, spoon over the spruce butter and garnish with a little dill. Serve.

> To make up a quick pickle for the spruce tips, bring 3 parts water, 2 parts white vinegar and 1 part sugar to a simmer. Add your chosen spices, leave to cool completely, then pour the liquid over the spruce tips. Refrigerate until needed and pickled to your liking.`
  },
  {
    id: 290,
    title: "Quince Syrup",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "Makes 400ml (13½ fl oz)",
    time: "20 mins plus resting",
    category: "Basics",
    ingredients: [
      "500g (1 lb 2 oz) Japanese quinces (or regular quinces), washed and dried",
      "500g (1 lb 2 oz) caster (superfine) sugar"
    ],
    method: `1. Cut the quinces in half and use a small spoon or melon baller to remove the seeds and fibrous core. Slice the quince flesh into thin pieces (about 2-3mm thick).
2. Layer the sliced quince and sugar alternately in a large, clean, sterilised glass jar, finishing with a layer of sugar on top.
3. Seal the jar tightly and leave it at room temperature for 3-4 days, shaking or turning the jar upside down once or twice a day until the sugar has completely dissolved and a clear, fragrant, golden syrup has formed.
4. Strain the syrup through a fine sieve into sterilised bottles. (The leftover candied quince slices can be dried in a low oven to make chewy fruit candies or added to herbal tea.)
5. Store the sealed syrup in the refrigerator, where it will keep for up to 1 year.`
  },
  {
    id: 291,
    title: "Rhubarb Kissel",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "Makes 1.5 litres (51 fl oz / 6 cups)",
    time: "30 mins",
    category: "Drinks",
    ingredients: [
      "500g (1 lb 2 oz) rhubarb stalks, trimmed and chopped into 2cm pieces",
      "1.2 litres (40 fl oz / 5 cups) water",
      "120g (4¼ oz / ½ cup) sugar",
      "2 tablespoons cornflour (cornstarch) or potato starch",
      "60ml (¼ cup) cold water",
      "caster sugar, for sprinkling"
    ],
    method: `1. Place the chopped rhubarb and water into a large saucepan over medium-high heat. Bring to the boil, then reduce the heat and simmer for 10-12 minutes until the rhubarb has completely softened and broken down.
2. Strain the mixture through a fine sieve into a bowl, pressing gently on the pulp with a spoon to extract the juices. Return the strained liquid to the saucepan.
3. Add the sugar to the liquid and simmer for 5 minutes, or until the sugar has completely dissolved.
4. Mix the cornflour and cold water together in a small bowl until completely smooth and lump-free.
5. Remove the saucepan from the heat and, whisking constantly to prevent lumps, pour the cornflour mixture into the hot liquid in a thin, steady stream.
6. Return the pan to the stove top and heat gently until just beginning to simmer and thicken. Pour into a serving jug or divide among bowls.
7. Sprinkle a light dusting of caster sugar on top to prevent a skin from forming, then transfer to the refrigerator to chill. Serve cold, optionally garnished with fresh rhubarb curls.

> The rhubarb here can be substituted for the same quantity of sour berries, such as cranberries, redcurrants or raspberries. For a thicker kissel to serve with cream or ice cream, double the quantity of cornflour and water.`
  },
  {
    id: 292,
    title: "Mead",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "Makes 1.8 litres (61 fl oz / 7 cups)",
    time: "30 mins plus fermenting",
    category: "Drinks",
    ingredients: [
      "50ml (1¾ fl oz) orange juice",
      "1 x 2.5g (1/12 oz) sachet wine yeast (see note)",
      "500g (1 lb 2 oz) unpasteurised raw honey",
      "approx. 1.8 litres (61 fl oz) spring water or pre-boiled tap water, at room temperature"
    ],
    method: `1. Sterilise a 2-litre (68 fl oz / 8 cup) glass fermentation bottle and a separate glass jar by washing them thoroughly in hot soapy water, rinsing well, then putting them on a baking tray in a low oven (120°C / 250°F) for 20 minutes. Leave to cool.
2. Heat the orange juice in a small saucepan until it reaches 35°C (95°F) when measured with a sugar thermometer, then pour into the sterilised jar and add the yeast. Seal with a lid and shake well, then set aside.
3. Add the honey to the sterilised fermentation bottle together with 500ml (17 fl oz / 2 cups) of the room-temperature water. Add the yeast mixture and shake again, then pour over the rest of the water to fill up the bottle, leaving around 5cm (2 in) of empty headspace at the top.
4. Stretch a balloon over the top of the bottle neck and secure it tightly with a rubber band. Prick the tip of the balloon with a clean pin or needle.
5. Set the bottle aside in a dark spot out of direct sunlight for 3 weeks. Check on the bottle during this time - the balloon should expand, showing fermentation in action.
6. After 3 weeks, use a siphon to decant the clear liquid into clean sterilised bottles, separating out and discarding the yeast sediment at the bottom.
7. Transfer to the refrigerator to chill for 3 weeks (this slows down initial fermentation), then store in a cellar or cool, dark cupboard. The longer you leave the mead, the clearer it will become and the better the flavours will mature - it will keep for 15-20 years and only improves with age!

> Wine yeasts are special high-tolerance yeasts bred to live through to about 14% alcohol. They are widely available at homebrew shops or online retailers together with the bottling equipment needed here.`
  },
  {
    id: 293,
    title: "Porter Liqueur",
    author: "Simon Bajada",
    book: "Baltic",
    serves: "Makes 1 x 800ml (27 fl oz) bottle",
    time: "30 mins plus resting",
    category: "Drinks",
    ingredients: [
      "300ml (10 fl oz) vodka",
      "20g (¾ oz) prunes, diced",
      "2 teaspoons ground coffee",
      "1 litre (34 fl oz / 4 cups) Baltic porter (dark beer or stout)",
      "1 tablespoon honey"
    ],
    method: `1. Sterilise a glass bottle by washing it thoroughly in hot soapy water, rinsing well, then putting it on a baking tray in a low oven (120°C / 250°F) for 20 minutes. Leave to cool.
2. Add the vodka, prunes and coffee to the bottle. Seal with a cork or lid and leave to stand for 1 week in a cool, dark cupboard, shaking on occasion.
3. After 1 week, strain the liquid through a paper coffee filter into a heavy-based saucepan, discarding the solids.
4. Add the porter to the pan, bring to a simmer and cook for 8-10 minutes, until reduced by half.
5. Stir in the honey, remove from the heat and leave to cool completely.
6. Pour the cooled liqueur back into the bottle, seal and leave to stand for 1 more week before serving.`
  },
  {
    id: 294,
    title: "Milk Toffee",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "Makes 52 squares",
    time: "55 mins",
    category: "Dessert",
    ingredients: [
      "200g (7 oz) cashews",
      "2 x 395g (14 oz) tins condensed milk",
      "400g (14 oz) caster (superfine) sugar",
      "220g (8 oz) butter, diced",
      "5g (¼ oz) Sweet spice mix (see page 47)",
      "salt flakes"
    ],
    method: `1. Preheat the oven to 150°C (300°F).
2. Spread out the cashews on a baking tray and toast for 15-20 minutes until they are uniformly pale golden, giving them a jiggle every 5 minutes to ensure they are cooking evenly. Set aside to cool, then very roughly chop.
3. Line a rectangular cake tin (approximately 28cm x 18cm / 11in x 7in) with baking paper.
4. Place the cashews, condensed milk, sugar, butter and spice mix in a wide-based saucepan and stir over a high heat until melted and combined. A wooden spoon is fine but a heatproof spatula is better.
5. Reduce the heat to low and keep stirring, gently and evenly, as it can catch very easily. It will take about 20 minutes to cook. It's ready when it darkens and you start to see patches that look a little foamy.
6. Carefully turn out the mix into the prepared tin and spread it out evenly with your spatula, gently pressing it down as you go. Tap the tin firmly on a hard surface a few times to compress the mixture a little and make it easier to cut. Finish with a nice sprinkle of salt flakes and gently press them down with the spatula.
7. Allow to cool to room temperature, then turn out the toffee slab and cut it into 3cm (1¼ in) squares. A ruler is a helpful tool here if you want to be precise. You may find that bits crumble off but that's OK. If it's too hard and crumbly it can be a sign that you have cooked it a little too much; if it doesn't set to firm, the mix is slightly undercooked.
8. Milk toffee can be stored at room temperature for up to a month, although I find it rarely lasts that long.`
  },
  {
    id: 295,
    title: "Eggplant Pahi",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "4",
    time: "1 hr 15 mins",
    category: "Curries",
    ingredients: [
      "700g (1 lb 9 oz) eggplants (aubergines)",
      "13g (¼ oz) turmeric powder",
      "4g (⅛ oz) cooking salt",
      "25g (1 oz) coconut oil",
      "8g (¼ oz) coriander seeds",
      "8g (¼ oz) mustard seeds",
      "5g (⅛ oz) curry leaves",
      "300g (10½ oz) finely sliced red onion",
      "50g (1¾ oz) finely chopped garlic",
      "30g (1 oz) finely chopped ginger",
      "2 long red chillies, sliced into thin rounds",
      "salt flakes and freshly ground black pepper",
      "30g (1 oz) jaggery, finely chopped",
      "350g (12½ oz) ripe tomatoes, quartered or chopped into 4cm (1½ in) dice",
      "7g (¼ oz) chilli flakes",
      "14g (½ oz) tamarind concentrate",
      "vegetable oil, for deep-frying"
    ],
    method: `1. Cut the tops off your eggplants, slice them down the middle and then cut each half into angular chunks about 8-10cm (3¼-4 in) long and 3cm (1¼ in) at the widest point, making sure each piece has some skin on it. Don't get too caught up in exact measurements; the pieces just need to be big enough to retain their shape and hold up in the sauce. I suggest angular pieces because when fried, the pointy bits add to the overall texture of the dish.
2. Place the eggplant chunks in a mixing bowl and sprinkle over the turmeric and cooking salt. Put on a pair of prep gloves to prevent staining, then give it all a good mix to make sure all the eggplant pieces are evenly coated. (My mum's trick is to combine the salt and turmeric in a plastic bag and add a few eggplant pieces at a time, shaking every batch.) Once coated, place the eggplant pieces in a colander and set aside for at least 30 minutes.
3. While the eggplants are soaking up the spice, start your sauce. Melt the coconut oil in a wide-based saucepan over a medium heat, add the coriander seeds and mustard seeds and cook, stirring, for a minute until they start to pop. Add the curry leaves and cook briefly to crisp up.
4. Add the onion, garlic, ginger and chilli, season with salt and pepper and cook, stirring occasionally, for 8-10 minutes until the onion has softened. Add the jaggery, increase the heat a little and cook, stirring occasionally, for 5-6 minutes until melted and slightly caramelised. Add the tomato, chilli flakes and tamarind and stir well, then reduce the heat to medium and simmer gently for 5 minutes until the tomato pieces just start to break down. Add 180ml (6 fl oz) water and cook for another 5 minutes until the sauce is rich and thick. Taste and check your seasoning.
5. In a large heavy saucepan or deep-fryer, heat vegetable oil to 180°C (350°F). Deep-fry the eggplant chunks in batches for 4-5 minutes until golden brown and tender. Drain on kitchen paper.
6. Gently fold the fried eggplant into the warm sauce and simmer together for 2-3 minutes so the flavours meld. Serve warm.`
  },
  {
    id: 296,
    title: "Pineapple Chutney",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "8-10",
    time: "1 hr 5 mins",
    category: "Pickles & Chutneys",
    ingredients: [
      "1 small sweet pineapple (approximately 750g / 1 lb 11 oz)",
      "30g (1 oz) ghee or coconut oil",
      "10g (⅓ oz) mustard seeds",
      "5g (⅛ oz) curry leaves",
      "150g (5½ oz) red onion, finely chopped",
      "30g (1 oz) ginger, finely grated",
      "20g (¾ oz) garlic, finely grated",
      "2 long red chillies, finely chopped",
      "1 cinnamon quill",
      "200g (7 oz) jaggery or brown sugar",
      "60ml (¼ cup) apple cider vinegar",
      "1 teaspoon salt flakes",
      "1 teaspoon chilli powder"
    ],
    method: `1. Peel the pineapple, remove the eyes and core, and cut the flesh into small 1cm (½ in) dice.
2. Heat the ghee or coconut oil in a heavy-based saucepan over medium heat. Add the mustard seeds and curry leaves and fry for 1 minute until the seeds begin to pop and crackle.
3. Add the onion, ginger, garlic and chillies, and cook for 6-8 minutes until soft and translucent.
4. Add the diced pineapple, cinnamon quill, jaggery, vinegar, salt flakes and chilli powder. Stir well to dissolve the jaggery.
5. Bring to a gentle boil, then reduce the heat to low and simmer uncovered for 35-40 minutes, stirring occasionally, until the pineapple is tender, translucent and the syrup has reduced to a thick, glossy jam-like consistency.
6. Remove from heat and discard the cinnamon quill. Allow to cool completely before transferring to sterilised jars.`
  },
  {
    id: 297,
    title: "Malay Pickle / Acharu (Lata Pata)",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "8-10",
    time: "45 mins plus resting",
    category: "Pickles & Chutneys",
    ingredients: [
      "250g (9 oz) red eschalots, peeled (see note)",
      "200g (7 oz) long green beans, trimmed and cut into 4cm lengths",
      "200g (7 oz) small green chillies, left whole with stems trimmed",
      "200g (7 oz) carrots, cut into 4cm batons",
      "200ml (7 fl oz) white vinegar or coconut vinegar",
      "100g (3½ oz) sugar",
      "1½ tablespoons salt flakes",
      "30g (1 oz) black mustard seeds, freshly ground into a coarse paste with 2 tbsp vinegar",
      "15g (½ oz) fresh ginger, grated",
      "15g (½ oz) garlic cloves, crushed",
      "1 teaspoon turmeric powder",
      "1 teaspoon chilli powder"
    ],
    method: `1. Bring a large pot of water to a rolling boil. Blanch the beans and carrots separately for 1 minute each, removing with a slotted spoon and plunging immediately into ice water to retain their crispness. Drain and pat completely dry with paper towels.
2. In a large saucepan, combine the vinegar, sugar, salt flakes, turmeric, ground mustard seed paste, grated ginger and crushed garlic. Bring to a gentle simmer over medium heat until the sugar dissolves completely.
3. Add the peeled whole eschalots, green chillies, blanched carrots and green beans to the hot pickling liquor. Stir well to coat, simmer for 1-2 minutes, then immediately remove from the heat.
4. Transfer the pickle and all its liquid to sterilised glass jars. Seal tightly and leave at room temperature for 2 days before eating to allow the flavours to penetrate and mature.

> Use small whole pickling eschalots or pearl onions so they retain a crunchy bite.`
  },
  {
    id: 298,
    title: "Wattalappam",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "10",
    time: "1 hr 5 mins",
    category: "Dessert",
    ingredients: [
      "360g (12¾ oz) jaggery, grated",
      "400ml (13½ fl oz) coconut cream",
      "6 eggs",
      "½ teaspoon ground cardamom",
      "¼ teaspoon freshly grated nutmeg",
      "¼ teaspoon ground cloves",
      "pinch of fine salt",
      "30g (1 oz) cashew nuts, toasted and roughly chopped, to serve"
    ],
    method: `1. Preheat the oven to 150°C (300°F). Lightly grease a 20cm (8 in) baking dish or 10 individual ramekins.
2. In a small saucepan over low heat, gently warm the grated jaggery with 60ml water, stirring until completely melted and smooth. Strain through a fine sieve to remove any impurities and leave to cool slightly.
3. In a large mixing bowl, gently whisk the eggs with the ground cardamom, nutmeg, cloves and salt. Do not beat too vigorously or create excess froth.
4. Stir the coconut cream into the eggs, then slowly pour in the warm jaggery syrup while stirring constantly until thoroughly incorporated.
5. Strain the custard mixture through a fine sieve into the prepared baking dish or ramekins.
6. Place the baking dish into a large roasting pan and pour boiling water into the pan until it reaches halfway up the sides of the dish (a water bath / bain-marie).
7. Bake for 40-45 minutes (or 25-30 minutes for individual ramekins), until the custard is just set with a slight gentle wobble in the centre.
8. Remove from the water bath and allow to cool to room temperature, then chill in the refrigerator for at least 2 hours. Serve scattered with toasted chopped cashews.`
  },
  {
    id: 299,
    title: "Snake Bean Curry",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "4",
    time: "35 mins",
    category: "Curries",
    ingredients: [
      "80g (2¾ oz) ghee",
      "300g (10½ oz) sliced brown onion",
      "10g (⅓ oz) cumin seeds",
      "10g (⅓ oz) mustard seeds",
      "5g (⅛ oz) curry leaves",
      "15g (½ oz) Maldive fish flakes, pounded",
      "500g (1 lb 2 oz) snake beans, trimmed and cut into 5cm (2 in) lengths",
      "1 teaspoon turmeric powder",
      "1 teaspoon unroasted curry powder",
      "250ml (8½ fl oz / 1 cup) thin coconut milk",
      "150ml (5 fl oz) thick coconut cream",
      "2 green chillies, sliced",
      "salt flakes, to taste"
    ],
    method: `1. Melt the ghee in a wide saucepan over medium heat. Add the cumin seeds and mustard seeds and cook for 1 minute until popping. Add the sliced onion and curry leaves and cook for 6-8 minutes until golden.
2. Stir in the pounded Maldive fish flakes and green chillies, cooking for another minute until fragrant.
3. Add the snake beans, turmeric and curry powder. Season with salt flakes and toss well to coat the beans in the spiced ghee.
4. Pour in the thin coconut milk, bring to a gentle simmer, cover and cook for 8-10 minutes until the beans are tender but still have slight bite.
5. Pour in the thick coconut cream, reduce heat to low and simmer uncovered for 3-4 minutes until the sauce is creamy and coats the beans. Taste and adjust seasoning before serving.`
  },
  {
    id: 300,
    title: "Pineapple Curry",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "6-8",
    time: "50 mins",
    category: "Curries",
    ingredients: [
      "1 small pineapple (approximately 750g / 1 lb 11 oz; see note)",
      "45g (1½ oz) coconut oil",
      "10g (⅓ oz) black mustard seeds",
      "5g (⅛ oz) curry leaves",
      "150g (5½ oz) red onion, finely chopped",
      "20g (¾ oz) garlic, minced",
      "20g (¾ oz) ginger, finely grated",
      "1 stick cinnamon",
      "1 teaspoon turmeric powder",
      "1½ teaspoons unroasted curry powder",
      "1 teaspoon chilli powder",
      "2 tablespoons sugar or jaggery",
      "250ml (1 cup) water or thin coconut milk",
      "150ml (5 fl oz) thick coconut milk",
      "salt flakes, to taste"
    ],
    method: `1. Peel the pineapple, remove the eyes and core, and cut into 3cm (1¼ in) triangular chunks.
2. Heat the coconut oil in a saucepan over medium heat. Add the mustard seeds and curry leaves and cook until the seeds start to crackle.
3. Add the onion, garlic, ginger and cinnamon stick and sauté for 6-8 minutes until soft and golden.
4. Add the turmeric, curry powder, chilli powder and salt. Stir for 1 minute until fragrant.
5. Add the pineapple chunks and sugar, tossing well to coat in the spices.
6. Pour in the water or thin coconut milk, bring to a simmer, cover and cook gently for 15 minutes until the pineapple has softened and absorbed the flavours.
7. Pour in the thick coconut milk and simmer gently uncovered for 5 minutes until the curry sauce is luscious and slightly thickened. Serve warm with rice.

> Use a ripe but firm pineapple so the chunks hold their shape during cooking.`
  },
  {
    id: 301,
    title: "Water Spinach (Kangkung)",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "2-4",
    time: "20 mins",
    category: "Vegetarian",
    ingredients: [
      "30g (1 oz) ghee",
      "80g (2¾ oz) red onion, cut in half and then across the grain into thin slices",
      "3 garlic cloves, thinly sliced",
      "2 green chillies, sliced into rounds",
      "1 tablespoon Maldive fish flakes",
      "1 bunch water spinach (kangkung), washed, thick lower stems trimmed and remaining stems and leaves chopped into 5cm lengths",
      "½ teaspoon turmeric powder",
      "salt flakes, to taste",
      "juice of ½ lime"
    ],
    method: `1. Melt the ghee in a wok or wide frying pan over medium-high heat.
2. Add the sliced red onion, garlic, green chillies and Maldive fish flakes. Sauté for 3-4 minutes until the onion is soft and fragrant.
3. Add the water spinach stems first and toss for 1 minute, then add the leaves, turmeric powder and salt flakes.
4. Stir-fry vigorously over high heat for 2-3 minutes until the leaves have completely wilted and the stems are tender-crisp.
5. Remove from heat, squeeze over the fresh lime juice, toss once more and serve immediately.`
  },
  {
    id: 302,
    title: "Goat Curry",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "4-6",
    time: "2 hrs 20 mins plus marinating",
    category: "Curries",
    ingredients: [
      "500g (1 lb 2 oz) goat shoulder, cut into 2cm (¾ in) dice, at room temperature",
      "2 tablespoons Black curry powder (see page 52)",
      "1 teaspoon turmeric powder",
      "1 teaspoon salt flakes",
      "60g (2 oz) ghee or coconut oil",
      "200g (7 oz) red onion, finely chopped",
      "30g (1 oz) garlic, finely grated",
      "30g (1 oz) ginger, finely grated",
      "2 lemongrass stalks, bruised and tied in a knot",
      "5g (⅛ oz) curry leaves",
      "2 pandan leaf pieces (5cm lengths)",
      "2 long green chillies, sliced",
      "1 tablespoon vinegar",
      "250ml (1 cup) water"
    ],
    method: `1. Place the diced goat in a bowl with the black curry powder, turmeric and salt. Rub the spices thoroughly into the meat and leave to marinate for at least 30 minutes.
2. Heat the ghee in a heavy flameproof casserole or deep saucepan over medium-high heat. Add the onion, garlic, ginger, lemongrass, curry leaves, pandan and chillies. Fry for 8-10 minutes until the aromatics are golden brown and fragrant.
3. Add the marinated goat meat to the pan and sear over high heat for 6-8 minutes, stirring frequently, until well browned on all sides.
4. Add the vinegar and water, bring to a simmer, then reduce the heat to very low. Cover tightly with a lid and simmer gently for 1½ to 2 hours, stirring occasionally, until the goat meat is meltingly tender and the liquid has reduced to an intensely dark, glossy spice coating clinging to the meat.
5. Discard the lemongrass and pandan, taste for seasoning and serve hot with rice or rotti.`
  },
  {
    id: 303,
    title: "Pork Belly Curry",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "6-8",
    time: "2 hrs 55 mins",
    category: "Curries",
    ingredients: [
      "1kg (2 lb 3 oz) piece pork belly, skin on, chilled",
      "2 tablespoons coconut oil or lard",
      "250g (9 oz) red onion, sliced",
      "40g (1½ oz) garlic, crushed",
      "40g (1½ oz) ginger, grated",
      "5g (⅛ oz) curry leaves",
      "2 tablespoons roasted black curry powder",
      "1 teaspoon turmeric powder",
      "1 teaspoon crushed black pepper",
      "1 teaspoon chilli powder",
      "2 tablespoons dark roasted curry powder",
      "2 tablespoons tamarind water or vinegar",
      "1 tablespoon jaggery",
      "2 teaspoons salt flakes",
      "250ml (1 cup) water"
    ],
    method: `1. Preheat the oven to 160°C (320°F).
2. Cut the chilled pork belly into 3cm (1¼ in) chunks.
3. In a large ovenproof casserole dish (such as a Spanish cazuela or Dutch oven), heat the coconut oil over medium-high heat. Add the pork pieces in batches and sear until browned on all sides, then remove and set aside.
4. In the rendered fat in the casserole, add the sliced onion, garlic, ginger and curry leaves. Sauté for 8-10 minutes until soft and caramelised.
5. Return the pork to the dish. Add the black curry powder, turmeric, black pepper, chilli powder, tamarind, jaggery, salt flakes and water. Stir well to coat all the pork pieces.
6. Cover the casserole tightly with a lid (or double layer of foil) and transfer to the oven. Bake for 2 to 2½ hours, stirring once or twice, until the pork belly is unctuous, spoon-tender, and the curry sauce has reduced to a dark, rich glaze.
7. Skim off any excess floating oil from the surface if desired, taste for seasoning, and serve with rice and a fresh mallung.`
  },
  {
    id: 304,
    title: "Fried Egg Curry",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "6-8",
    time: "55 mins",
    category: "Curries",
    ingredients: [
      "12 eggs, at room temperature",
      "100g (3½ oz) plain (all-purpose) flour",
      "10g (⅓ oz) turmeric powder",
      "1 teaspoon salt",
      "oil, for deep-frying",
      "40g (1½ oz) coconut oil or ghee",
      "200g (7 oz) red onion, finely chopped",
      "30g (1 oz) garlic, minced",
      "20g (¾ oz) ginger, grated",
      "5g (⅛ oz) curry leaves",
      "2 green chillies, sliced",
      "1 tablespoon roasted curry powder",
      "1 teaspoon chilli powder",
      "400g (14 oz) ripe tomatoes, chopped",
      "250ml (1 cup) thin coconut milk",
      "150ml (5 fl oz) thick coconut cream",
      "salt flakes, to taste"
    ],
    method: `1. Place the eggs in a large saucepan of boiling water and cook for 8 minutes for hard-boiled eggs. Plunge immediately into cold water, peel and pat dry.
2. In a shallow bowl, mix the flour, turmeric powder and 1 teaspoon salt. Roll each peeled egg in the flour mixture to coat evenly.
3. Heat oil in a deep saucepan or deep-fryer to 190°C (375°F). Carefully drop in the coated eggs and fry for 2-3 minutes, turning, until the outside forms a blistered, golden-yellow, chewy crust. Drain on paper towels.
4. Heat the coconut oil in a wide saucepan over medium heat. Add the onion, garlic, ginger, curry leaves and green chillies and cook for 8 minutes until softened.
5. Add the roasted curry powder, chilli powder and tomatoes. Cook, stirring, for 6-8 minutes until the tomatoes break down into a thick sauce.
6. Pour in the thin coconut milk and simmer for 5 minutes.
7. Cut the fried eggs in half lengthways or leave whole, and gently nestle them into the sauce. Pour over the thick coconut cream and simmer gently for 3-4 minutes until hot. Season to taste and serve with rice.`
  },
  {
    id: 305,
    title: "Mallungs (Green Papaya Mallung & Cabbage Mallung)",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "4 per mallung",
    time: "25 mins",
    category: "Salads",
    ingredients: [
      "Cabbage Mallung:",
      "30g (1 oz) ghee",
      "14g (½ oz) black mustard seeds",
      "6g (⅕ oz) curry leaves",
      "300g (10½ oz) white cabbage, finely sliced",
      "salt flakes and freshly ground black pepper",
      "4g (⅛ oz) turmeric powder",
      "50g (1¾ oz) grated coconut",
      "Green Papaya Mallung:",
      "260g (9 oz) green papaya, julienned and washed under cold water",
      "75g (2¾ oz) eschalot, finely sliced",
      "2 long green chillies, finely chopped",
      "3g (1/10 oz) freshly ground black pepper",
      "3g (1/10 oz) turmeric powder",
      "130g (4½ oz) grated coconut",
      "salt flakes",
      "juice of 1-2 limes"
    ],
    method: `CABBAGE MALLUNG

1. Melt the ghee in a wok or wide-based frying pan over a high heat, add the mustard seeds and curry leaves and cook for a minute or so until the seeds start to pop and the leaves are fried.
2. Add the cabbage, season generously with salt and pepper and give everything a good mix. Cook, stirring, for 1-2 minutes, then add the turmeric and cook for another minute. While you need to keep the cabbage moving in the high heat of the wok, allow for some moments of stillness to encourage a little char.
3. Add the coconut and taste again for seasoning, then cook for another 2-3 minutes until the cabbage has wilted but still has a little crunch. This dish will be dry, the flavour a little buttery with hints of smoky char, rounded out by the soft sweetness of the coconut. Serve hot or at room temperature.

GREEN PAPAYA MALLUNG

1. Combine the papaya, eschalot, chilli, pepper, turmeric and 70ml (2¼ fl oz) water in a medium wide-based saucepan over a medium heat and cook, stirring occasionally, for 2-3 minutes until the papaya has started to soften.
2. Stir in the coconut, season to taste with salt and cook for another minute or so until the papaya is soft but still has a little crunch to it.
3. Remove from the heat and squeeze in some lime juice. The mix should be quite dry with a distinct heat from the chilli and pepper. Serve at room temperature.`
  },
  {
    id: 306,
    title: "Beetroot Curry",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "6-8",
    time: "45 mins",
    category: "Curries",
    ingredients: [
      "50g (1¾ oz) ghee",
      "8g (¼ oz) curry leaves",
      "6g (⅕ oz) mustard seeds",
      "200g (7 oz) sliced red onion",
      "25g (1 oz) chopped garlic",
      "20g (¾ oz) chopped ginger",
      "2 green chillies, sliced",
      "1kg (2 lb 3 oz) beetroot, peeled and cut into 1cm batons",
      "1 teaspoon turmeric powder",
      "1½ teaspoons unroasted curry powder",
      "1 teaspoon chilli powder",
      "1 teaspoon salt flakes",
      "250ml (1 cup) thin coconut milk",
      "150ml (5 fl oz) thick coconut cream"
    ],
    method: `1. Melt the ghee in a wide saucepan over medium heat. Add the curry leaves and mustard seeds and cook until the seeds pop.
2. Add the red onion, garlic, ginger and green chillies and sauté for 6-8 minutes until soft.
3. Add the beetroot batons, turmeric, unroasted curry powder, chilli powder and salt flakes. Stir well to coat the beetroot in the spices.
4. Pour in the thin coconut milk, bring to a simmer, cover with a lid and cook for 15-20 minutes until the beetroot is tender when pierced with a fork.
5. Stir in the thick coconut cream and simmer uncovered for 5 minutes until the curry is thick, vibrant purple-red and aromatic. Serve warm.`
  },
  {
    id: 307,
    title: "Red Curry Powder & Black Curry Powder",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "Makes 130g (4½ oz)",
    time: "35 mins",
    category: "Basics",
    ingredients: [
      "Red Curry Powder:",
      "5g (⅛ oz) curry leaves",
      "24g (⅞ oz) sweet paprika",
      "20g (¾ oz) chilli powder",
      "20g (¾ oz) coriander seeds",
      "15g (½ oz) white peppercorns",
      "13g (½ oz) chilli flakes",
      "12g (½ oz) cumin seeds",
      "10g (⅓ oz) cardamom seeds",
      "8g (¼ oz) fennel seeds",
      "8g (¼ oz) cinnamon quill, roughly crushed",
      "7g (¼ oz) turmeric powder",
      "5g (⅛ oz) fenugreek seeds",
      "3g (1/10 oz) cloves",
      "3g (1/10 oz) star anise",
      "Black Curry Powder:",
      "16g (½ oz) coriander seeds",
      "16g (½ oz) cumin seeds",
      "16g (½ oz) nigella seeds",
      "8g (¼ oz) fennel seeds",
      "16g (½ oz) black peppercorns",
      "20g (¾ oz) mustard seeds",
      "8g (¼ oz) curry leaves",
      "1g (1/32 oz) pandan leaf, cut into 5mm pieces",
      "5g (⅛ oz) cardamom seeds",
      "5g (⅕ oz) cloves",
      "3g (1/10 oz) cinnamon quill, roughly crushed",
      "16g (½ oz) chilli powder",
      "16g (½ oz) chilli flakes",
      "1g (1/32 oz) freshly grated nutmeg"
    ],
    method: `RED CURRY POWDER

1. Place the curry leaves in a frying pan over a medium-high heat and cook gently for about 2 minutes. Reduce the heat a little and cook for another 1-2 minutes until they are dry and toasted, but not browned.
2. Allow the leaves to cool completely, then combine them with the remaining spices and grind in a spice grinder to a fine powder. Store in an airtight container.

BLACK CURRY POWDER

1. Place a wide shallow frying pan over a medium-high heat, add the coriander, cumin, nigella and fennel seeds and toast gently, tossing regularly for even cooking. After about 2 minutes the spices will start popping and releasing their aromas. Reduce the heat and keep toasting for another 6-7 minutes until the spices start to darken and the aroma becomes stronger and sweeter. Tip them into a bowl.
2. Add the peppercorns, mustard seeds, curry leaves and pandan to the pan and toast over a medium-high heat for 2 minutes. Reduce the heat and toast for another 4-5 minutes until the pepper smell is pronounced, the mustard seeds are popping and grey in colour and the fresh leaves are dark and dry. Tip them into the bowl with the seed mix.
3. Next, toast the cardamom seeds, cloves and cinnamon over a medium-low heat for 4-5 minutes, then add to the bowl with the other spices.
4. Reduce the heat to low, add the chilli powder to the pan and stir constantly with a wooden spoon to keep the powder moving as it will burn very quickly. Toast for 4-5 minutes until the powder is dark with a strong chilli aroma. Add to the bowl of spices.
5. Toast the chilli flakes in the same way, though they will take a little longer, 8-9 minutes. They are ready when they release an acrid aroma and the flakes are so dark they are almost black. Add to the bowl of spices and allow to cool completely.
6. Grind the spices in a spice grinder to a fine powder, then mix through the grated nutmeg. Store in an airtight container.`
  },
  {
    id: 308,
    title: "Pumpkin Curry",
    author: "Tama Carey",
    book: "Lanka Food",
    serves: "4-6",
    time: "40 mins",
    category: "Curries",
    ingredients: [
      "12g (½ oz) rice (any variety)",
      "40g (1½ oz) grated coconut",
      "50g (1¾ oz) ghee",
      "15g (½ oz) Maldive fish flakes",
      "8g (¼ oz) curry leaves",
      "6g (⅕ oz) mustard seeds",
      "150g (5½ oz) sliced red onion",
      "25g (1 oz) chopped garlic",
      "20g (¾ oz) chopped ginger",
      "2 green chillies, sliced",
      "1kg (2 lb 3 oz) Jap or butternut pumpkin, peeled, seeded and cut into 3cm (1¼ in) chunks",
      "1 teaspoon turmeric powder",
      "1½ teaspoons unroasted curry powder",
      "1 teaspoon salt flakes",
      "250ml (1 cup) thin coconut milk",
      "150ml (5 fl oz) thick coconut cream"
    ],
    method: `1. In a dry frying pan over medium heat, toast the raw rice and grated coconut together, stirring constantly, until golden brown and aromatic. Tip into a spice grinder and grind to a coarse powder. Set aside.
2. Melt the ghee in a wide saucepan over medium heat. Add the curry leaves and mustard seeds and cook until the seeds pop.
3. Add the Maldive fish flakes, red onion, garlic, ginger and green chillies and cook for 6-8 minutes until soft and fragrant.
4. Add the pumpkin chunks, turmeric, unroasted curry powder and salt flakes, stirring to coat the pumpkin.
5. Add the thin coconut milk, bring to a simmer, cover and cook for 12-15 minutes until the pumpkin is tender but still holding its shape.
6. Stir in the thick coconut cream and the toasted rice-coconut mixture. Simmer gently uncovered for 4-5 minutes until the curry is thick, rich and creamy. Serve warm.`
  },
  {
    id: 309,
    title: "Lamb Pies (Empanadas de Cordero)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "Makes 8 individual pies",
    time: "1 hr 30 mins",
    category: "Baking",
    ingredients: [
      "Pastry:",
      "500g (1 lb 2 oz) plain (all-purpose) flour",
      "100g (3½ oz) pork lard, melted",
      "100ml (3½ fl oz) warm water",
      "100ml (3½ fl oz) freshly squeezed orange juice",
      "1 egg yolk",
      "1 teaspoon fine sea salt",
      "Filling:",
      "500g (1 lb 2 oz) boneless leg of lamb, cut into 1cm (½ in) dice",
      "100g (3½ oz) pancetta or sobrassada, diced",
      "3 garlic cloves, minced",
      "1 tablespoon sweet pimentón (Spanish paprika)",
      "1 teaspoon dried oregano",
      "salt flakes and freshly cracked black pepper",
      "2 tablespoons extra virgin olive oil"
    ],
    method: `1. **To make the pastry:** Sift the flour and salt into a large bowl. Make a well in the centre and pour in the melted lard, warm water, orange juice and egg yolk. Stir with a fork until the dough begins to come together, then turn out onto a lightly floured surface and knead for 5 minutes until smooth and pliable. Shape into a disc, wrap in plastic wrap and leave to rest at room temperature for 30 minutes.
2. **To make the filling:** In a bowl, toss the diced lamb and pancetta or sobrassada with the garlic, sweet pimentón, oregano, salt flakes, black pepper and olive oil. Mix well and set aside.
3. Preheat the oven to 180°C (350°F) fan-forced and line a baking tray with baking paper.
4. Divide the pastry into 8 equal portions. From each portion, pinch off about a quarter to use for the pie lid.
5. Roll the larger portions into balls, then hollow out the centre with your thumbs to form a cup shape with walls about 5mm (¼ in) thick and 5cm (2 in) high.
6. Fill each pastry case generously with the lamb mixture.
7. Roll out the reserved small balls of pastry into circles for the lids. Place a lid over each pie, then pinch and crimp the edges together with your fingers to seal tightly.
8. Prick the top of each pie with a fork once or twice to let steam escape.
9. Bake for 40-45 minutes, until the pastry is golden brown and crisp and the meat is tender. Allow to cool for 10 minutes before serving.`
  },
  {
    id: 310,
    title: "Chateau Salad (Xatonada)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "4",
    time: "20 mins",
    category: "Salads",
    ingredients: [
      "150g (5½ oz) bacalao (salt cod) fillets",
      "1 frisée (curly endive), washed, dark green leaves discarded",
      "150g (5½ oz) tuna chunks in olive oil",
      "4 salted anchovy fillets",
      "2 tablespoons Arbequina olives or green manzanilla olives",
      "280g (1 cup) Salsa romesco (see page 261)"
    ],
    method: `1. To prepare the bacalao, submerge the fish in cold water for 4-8 hours (depending on the thickness of the fish), changing the water every 2 hours. Tear the flesh away from any skin, bones and fins and taste for texture and saltiness. It should be soft with a hint of salt. If the bacalao is still too salty or dry, return it to fresh, clean water and change the water regularly until you've reached the desired texture and flavour.
2. Roughly tear any large frisée leaves, then remove any excess water with a clean tea towel and place the leaves on a large serving platter.
3. Place the shredded bacalao, drained tuna chunks, anchovy fillets and olives on top of the frisée.
4. Finish with generous dollops of salsa romesco. Serve immediately with crusty bread.`
  },
  {
    id: 311,
    title: "Roast Chicken with Chorizo Stuffing (Pollo Relleno)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "4",
    time: "2 hrs",
    category: "Poultry",
    ingredients: [
      "1 x 1.8kg (4 lb) free-range chicken, rinsed",
      "100ml (3½ fl oz) grape juice (mosto) or verjuice",
      "100ml (3½ fl oz) sherry vinegar",
      "100ml (3½ fl oz) vi ranci or port",
      "2 teaspoons chopped marjoram or oregano leaves",
      "salt flakes and freshly cracked black pepper",
      "2 tablespoons extra virgin olive oil",
      "1 large onion, finely diced",
      "4 garlic cloves, minced",
      "1 fresh bay leaf",
      "1 fresh chorizo sausage, de-cased",
      "200g (7 oz) pork and fennel sausages, de-cased",
      "30g (¼ cup) raisins",
      "90g (3 oz) black grapes, quartered",
      "50g (1¾ oz) freshly blitzed breadcrumbs",
      "20g (¾ oz) slivered almonds, toasted",
      "½ teaspoon ground cinnamon",
      "1 tablespoon chopped tarragon",
      "30g (1 oz) pork lard or butter"
    ],
    method: `1. Pat the chicken dry, then transfer to a wire rack, breast side up, set over a roasting tin and set aside in the fridge.
2. Make a basting dressing in a bowl with the grape juice, vinegar, vi ranci or port and marjoram or oregano. Season with salt and pepper and set aside.
3. **To make the stuffing:** Heat the oil in a frying pan over medium heat. Add the onion, garlic and bay leaf and cook for 12-15 minutes, until the onion is golden. Increase the heat to high and add the chorizo, then stir through the sausage meat and cook, stirring, for 3-4 minutes. Transfer to a large bowl, add the raisins, grapes, breadcrumbs, almonds, cinnamon and tarragon and season with salt and pepper. Discard the bay leaf.
4. Preheat the oven to 180°C (350°F) fan-forced. Remove the chicken from the fridge.
5. Tightly roll three-quarters of the stuffing into three large balls, then pack each ball into the chicken cavity. Wrap the remaining stuffing in baking paper and a layer of foil.
6. Rub the lard all over the chicken and pour half the basting dressing into the roasting tin with 250ml (1 cup) water. Roast for 45 minutes, then remove the tin and turn over the chicken. Give the liquid in the tin a stir and puncture a few holes into the chicken with a kitchen skewer. Baste the top of the chicken with 2 tablespoons of the dressing, then return to the oven with the wrapped remaining stuffing and roast for another 30 minutes.
7. Increase the temperature to 220°C (430°F) and remove the tin again. Turn the chicken back over breast-side up and pierce a few more holes on each side of the spine. Baste with another 2 tablespoons of dressing and add a little more water to the tin if the liquid is drying out. Roast for another 8-10 minutes, until the skin is golden and crisp.
8. Turn the oven off, open the door to let the heat out and leave the chicken to rest for 12-15 minutes before carving and serving.`
  },
  {
    id: 312,
    title: "Braised Pork & Broad Beans (Chuleta de Cerdo y Habas Rehogadas)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "4",
    time: "1 hr",
    category: "Pork",
    ingredients: [
      "4 pork chops (approx. 200g / 7 oz each)",
      "3 tablespoons extra virgin olive oil",
      "1 large onion, finely chopped",
      "3 garlic cloves, finely sliced",
      "100g (3½ oz) pancetta or butifarra negra / chorizo, diced",
      "1 fresh bay leaf",
      "1 sprig fresh rosemary",
      "100ml (3½ fl oz) dry white wine",
      "500g (1 lb 2 oz) broad beans (fresh podded or frozen)",
      "250ml (1 cup) chicken stock",
      "a handful of fresh mint leaves, torn",
      "salt flakes and freshly cracked black pepper"
    ],
    method: `1. Season the pork chops generously with salt flakes and cracked black pepper.
2. Heat 2 tablespoons of the olive oil in a large flameproof casserole or deep frying pan over medium-high heat. Add the pork chops and sear for 3-4 minutes on each side until deeply golden. Transfer to a plate.
3. In the same pan, add the remaining olive oil, chopped onion, garlic, diced pancetta, bay leaf and rosemary. Sauté over medium heat for 8-10 minutes until the onion is soft and golden.
4. Pour in the white wine, scraping up any browned bits from the bottom of the pan, and simmer for 2 minutes until reduced by half.
5. Add the broad beans and chicken stock. Return the pork chops and any rested juices to the pan, nestling them among the beans.
6. Bring to a simmer, then reduce the heat to low, cover with a lid and braise gently for 20 minutes until the beans are tender and the pork is succulent.
7. Uncover, remove from heat, stir through the fresh mint leaves, and serve hot with crusty bread.`
  },
  {
    id: 313,
    title: "Fideos / Pasta Paella (Fideuà)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "4",
    time: "40 mins",
    category: "Pasta",
    ingredients: [
      "350g (12 oz) fideos (short cut pasta noodles, or broken angel hair pasta)",
      "4 tablespoons extra virgin olive oil",
      "300g (10½ oz) squid or cuttlefish, cleaned and cut into bite-sized pieces",
      "8 large raw prawns (shrimp), shells on",
      "1 onion, finely diced",
      "3 garlic cloves, minced",
      "1 teaspoon sweet pimentón",
      "2 ripe tomatoes, grated (skins discarded)",
      "1 litre (4 cups) hot fish or shellfish stock, infused with a pinch of saffron threads",
      "salt flakes",
      "Alioli (garlic mayonnaise), to serve",
      "lemon wedges, to serve"
    ],
    method: `1. Preheat the oven to 200°C (400°F).
2. Heat 2 tablespoons of the olive oil in a 34-38cm paella pan over medium heat. Add the dry fideos and toast, stirring constantly, for 3-5 minutes until golden brown and toasted. Transfer to a bowl.
3. Add the remaining oil to the pan over medium-high heat. Sear the prawns for 1-2 minutes on each side until pink, then remove to a plate.
4. Add the squid to the pan and cook for 2 minutes, then add the diced onion and garlic and cook for 5 minutes until soft. Stir in the sweet pimentón and grated tomato, cooking for 3-4 minutes until thick and jammy (*sofrito*).
5. Add the toasted fideos back to the pan and stir well to coat in the sofrito.
6. Pour over the hot saffron fish stock, season with salt, and bring to a vigorous boil. Cook undisturbed on the stove top for 6 minutes.
7. Arrange the prawns over the top of the pasta, then transfer the pan to the oven and bake for 6-8 minutes, until all the liquid has been absorbed and the top noodles curl up and become delightfully crisp.
8. Rest for 5 minutes, then serve directly from the pan with dollops of alioli and fresh lemon wedges.`
  },
  {
    id: 314,
    title: "Baked Fish with Vegetables (Cazuela de Pescado)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "6",
    time: "1 hr 10 mins",
    category: "Seafood",
    ingredients: [
      "400g (14 oz) English spinach, washed and stems trimmed",
      "1½ teaspoons fine sea salt",
      "4 tablespoons extra virgin olive oil",
      "500g (1 lb 2 oz) waxy potatoes, peeled and sliced into 3mm rounds",
      "1 large onion, finely sliced",
      "2 garlic cloves, finely sliced",
      "3 ripe tomatoes, sliced into rounds",
      "4 x 180g (6 oz) firm white fish fillets (such as snapper, sea bass, or cod)",
      "100ml (3½ fl oz) dry white wine",
      "freshly cracked black pepper",
      "fresh parsley, chopped, to serve"
    ],
    method: `1. Preheat the oven to 180°C (350°F) fan-forced.
2. Place the spinach in a large colander over a bowl, toss with 1 teaspoon of the salt and set aside for 20 minutes to wilt. Squeeze out excess liquid thoroughly with your hands.
3. Pour 2 tablespoons of the olive oil into a large round earthenware dish or baking dish and layer the potato slices on the bottom. Sprinkle with ½ teaspoon of the remaining salt and freshly cracked black pepper.
4. Scatter over the sliced onion, garlic and the wilted spinach, then arrange the tomato slices over the top.
5. Drizzle with 1 tablespoon of olive oil and pour in the white wine. Cover the dish with foil and bake for 25 minutes, until the potatoes are tender when pierced.
6. Remove the foil, season the fish fillets with salt and pepper and nestle them on top of the vegetables. Drizzle the fish with the remaining tablespoon of olive oil.
7. Return uncovered to the oven and bake for another 12-15 minutes until the fish is opaque, moist and flakes easily with a fork.
8. Scatter with chopped fresh parsley and serve hot.`
  },
  {
    id: 315,
    title: "Roasted Vegetable Salad (Tumbet de Verduras)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "4",
    time: "1 hr 15 mins",
    category: "Vegetarian",
    ingredients: [
      "1kg (2 lb 3 oz) ripe roma (plum) tomatoes, grated, skins discarded",
      "salt flakes and freshly cracked black pepper",
      "2 teaspoons dried oregano",
      "3 fresh bay leaves",
      "½ teaspoon caster (superfine) sugar",
      "2 eggplants (aubergines), sliced into 2cm (¾ in) thick rounds",
      "2 teaspoons fine sea salt",
      "250ml (1 cup) extra virgin olive oil",
      "400g (14 oz) potatoes, peeled and sliced into 1.5cm (½ in) thick rounds",
      "1 large zucchini (courgette), sliced into 2cm (¾ in) thick rounds",
      "1 red capsicum (bell pepper), sliced into 2cm (¾ in) thick rings",
      "1 green capsicum (bell pepper), sliced into 2cm (¾ in) thick rings",
      "1 red onion, sliced into 2cm (¾ in) thick rings",
      "3 garlic cloves, thinly sliced",
      "90g (¼ cup) honey",
      "80g (2¾ oz) walnuts, chopped"
    ],
    method: `1. Place the grated tomato in a fine sieve over a bowl to drain off some of the liquid. Transfer to a bowl, season with salt and pepper and mix through the oregano, bay leaves and sugar.
2. Place the eggplant in a large colander with a bowl underneath and sprinkle over the fine sea salt. Set aside for 6-8 minutes to draw out the eggplant's bitter juices. Rinse off the salt and squeeze the slices dry with a clean tea towel, removing as much moisture as possible.
3. Heat the olive oil in a large heavy-based frying pan over medium heat. Add the potato and cook each side for 8-12 minutes, until golden and cooked through. Transfer to a large plate lined with paper towel to absorb excess oil.
4. Repeat this process for each vegetable, cooking the eggplant and zucchini for 5-7 minutes each side and the capsicum and onion for 3-5 minutes each side.
5. In the same pan, fry the grated tomato for 6-8 minutes, until starting to darken in colour.
6. Preheat the oven to 180°C (350°F) fan-forced.
7. Spoon a layer of the tomato sauce in the base of a large earthenware baking dish and top with half the garlic. Cover with a layer of potato, followed by the zucchini, capsicum, onion and finally the eggplant, seasoning with salt and pepper between each layer. Spoon over the remaining tomato sauce and garlic and tuck the bay leaves in between the vegetables. Drizzle over the honey.
8. Transfer the dish to the oven and roast for 30 minutes or until you see the juices starting to bubble. Throw the walnuts on top and return to the oven for 10 minutes to toast them slightly.
9. Serve the vegetables on their own or as part of a spread to accompany whatever you like. This dish goes particularly well with fish, lamb or even big spoonfuls of fresh ricotta.`
  },
  {
    id: 316,
    title: "Spanish Potatoes (Patatas Bravas)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "4",
    time: "45 mins",
    category: "Snacks",
    ingredients: [
      "Brava Sauce:",
      "60ml (¼ cup) extra virgin olive oil",
      "½ onion, finely diced or grated",
      "2 small red chillies, chopped",
      "pinch of salt flakes",
      "1 tablespoon sweet pimentón",
      "1 teaspoon spicy pimentón (hot smoked paprika)",
      "pinch of cayenne pepper",
      "1 tablespoon plain (all-purpose) flour",
      "1 tablespoon sherry vinegar",
      "200ml (7 fl oz) chicken or vegetable stock",
      "Potatoes & Alioli:",
      "1kg (2 lb 3 oz) floury potatoes (such as Sebago or Russet), peeled and cut into 3cm (1¼ in) irregular chunks",
      "vegetable oil or olive oil, for deep-frying",
      "sea salt flakes",
      "100g (3½ oz) Alioli (garlic mayonnaise)"
    ],
    method: `1. **To make the brava sauce:** Heat the olive oil in a frying pan over medium heat, add the onion, chilli and salt, then reduce the heat to low and slowly sweat the onion for 5-7 minutes, until translucent. Add both pimentóns and the cayenne and stir well. Add the flour and cook, stirring, for 1 minute or until you have a roux consistency. Add the sherry vinegar, then gradually pour in the stock, whisking constantly to prevent lumps. Simmer for 5-10 minutes until thickened into a smooth, glossy red sauce. Blitz with a stick blender if desired.
2. Place the potato chunks in a large saucepan of cold salted water. Bring to the boil and simmer for 5 minutes until parboiled. Drain and shake vigorously in the colander to rough up the edges, then leave to steam dry.
3. Heat the oil in a deep-fryer or deep heavy saucepan to 160°C (320°F). Fry the potatoes in batches for 5 minutes until pale and cooked through. Remove with a slotted spoon and drain on paper towels.
4. Increase the oil heat to 190°C (375°F). Fry the potatoes a second time for 3-4 minutes until deeply golden brown and crunchy.
5. Drain, toss with sea salt flakes, pile onto serving plates, and top with generous dollops of alioli and warm brava sauce.`
  },
  {
    id: 317,
    title: "Mackerel Escabeche (Escabeche de Caballa)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "4",
    time: "35 mins plus resting",
    category: "Seafood",
    ingredients: [
      "4 x 200g (7 oz) small mackerel, filleted (you can also use sardines or an 800g whole fish)",
      "4 tablespoons extra virgin olive oil, plus 1 tablespoon extra for searing",
      "salt flakes and freshly ground black pepper",
      "1 large onion, sliced into rings",
      "1 carrot, thinly sliced into rounds",
      "6 garlic cloves, unpeeled and lightly crushed",
      "2 fresh bay leaves",
      "1 sprig fresh thyme",
      "1 teaspoon black peppercorns",
      "1 teaspoon sweet pimentón",
      "150ml (5 fl oz) white wine vinegar or sherry vinegar",
      "100ml (3½ fl oz) dry white wine"
    ],
    method: `1. Heat a non-stick frying pan over high heat. Drizzle the mackerel with 1 tablespoon of the oil, sprinkle with a little salt, then add to the pan skin-side down and sear for 1 minute on each side until lightly browned. Transfer the mackerel to a heatproof ceramic or glass dish.
2. Heat 60ml (¼ cup) of the oil in a saucepan over medium heat. Add the onion, carrot, garlic, bay leaves, thyme and peppercorns. Cook for 8-10 minutes until the vegetables are softened.
3. Stir in the sweet pimentón and immediately pour in the vinegar and white wine to stop the paprika from burning. Bring to a simmer and cook for 3-4 minutes.
4. Carefully pour the hot aromatic vinegar marinade over the seared mackerel fillets, ensuring they are submerged.
5. Allow to cool completely to room temperature, then cover and refrigerate for at least 4 hours (or up to 3 days). Serve at room temperature with crusty baguette.`
  },
  {
    id: 318,
    title: "Baked Eggs from Sóller (Huevos al Horno de Sóller)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "4",
    time: "40 mins",
    category: "Breakfast",
    ingredients: [
      "1 tablespoon extra virgin olive oil",
      "1 garlic clove, smashed",
      "1 carrot, finely diced",
      "1 celery stalk, finely diced",
      "1 small leek, washed and finely sliced",
      "100g (3½ oz) sobrassada or cured chorizo, cut into small pieces",
      "60ml (¼ cup) dry white wine",
      "150ml (5 fl oz) chicken or vegetable stock",
      "100g (3½ oz) fresh or frozen peas",
      "4 large free-range eggs",
      "salt flakes and freshly ground black pepper",
      "crusty bread, to serve"
    ],
    method: `1. Preheat the oven to 200°C (400°F) fan-forced.
2. Heat the olive oil and garlic in a frying pan over medium heat. Add the carrot, celery and leek and cook for 10 minutes or until the vegetables are just beginning to colour and soften.
3. Add the sobrassada pieces and cook for 2 minutes to release their fragrant red oil.
4. Splash the wine into the pan and simmer until the liquid evaporates, then pour in the stock and bring to the boil. Reduce the heat, stir in the peas, and simmer for 3 minutes. Season with salt and pepper.
5. Divide the vegetable mixture among four individual earthenware dishes (cazuelitas) or spread into one medium baking dish.
6. Make an indentation in the vegetables for each egg and crack an egg into each well.
7. Bake for 8-10 minutes, until the egg whites are just opaque and set, but the yolks remain soft and runny.
8. Serve immediately with warm crusty bread for dipping into the yolks.`
  },
  {
    id: 319,
    title: "Red Pepper Sauces: Salsa Salvitxada & Salsa Romesco",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "Makes approx. 750ml (3 cups)",
    time: "40 mins",
    category: "Basics",
    ingredients: [
      "Salsa Salvitxada:",
      "2-3 dried ñora peppers (see page 8)",
      "4 ripe tomatoes",
      "100g (3½ oz) blanched almonds, toasted",
      "50g (1¾ oz) hazelnuts, toasted and skinned",
      "4 garlic cloves, roasted in their skins",
      "1 slice crusty bread, fried in olive oil",
      "150ml (5 fl oz) extra virgin olive oil",
      "40ml (2½ tbsp) sherry vinegar",
      "1 teaspoon sweet pimentón",
      "salt flakes and black pepper",
      "Salsa Romesco:",
      "2 dried ñora peppers",
      "1 whole head of garlic",
      "3 ripe roma tomatoes",
      "80g (2¾ oz) blanched almonds, toasted",
      "60g (2 oz) toasted hazelnuts",
      "1 small dried chilli or pinch of cayenne",
      "1 slice stale sourdough bread, fried in olive oil",
      "160ml (⅔ cup) extra virgin olive oil",
      "3 tablespoons sherry vinegar",
      "salt flakes"
    ],
    method: `SALSA SALVITXADA

1. Rehydrate the dried ñora peppers in hot water for 20 minutes until soft, then drain, slice open and scrape the flesh from the skins into a bowl. Discard skins and seeds.
2. Heat a barbecue grill plate or frying pan to high. Blister the tomatoes until the skins peel away, then peel and discard the skins.
3. In a food processor, blitz the almonds, hazelnuts, fried bread, roasted garlic (squeezed from skins) and ñora pulp until finely ground.
4. Add the peeled tomatoes, sherry vinegar and sweet pimentón, pulsing until combined.
5. With the motor running on low, slowly drizzle in the olive oil in a steady stream until emulsified into a thick, rustic sauce. Season with salt flakes and pepper.

SALSA ROMESCO

1. Preheat the oven to 200°C (400°F). Roast the whole garlic head and tomatoes for 25-30 minutes until charred and softened.
2. Rehydrate the ñora peppers in boiling water for 20 minutes, then scrape the pulp from the skins.
3. Squeeze the soft garlic cloves from their papery skins into a food processor. Add the roasted tomatoes, nuts, fried bread, ñora pulp and cayenne.
4. Process until a thick paste forms, then gradually stream in the olive oil and sherry vinegar until rich, creamy and textured. Season with salt flakes.`
  },
  {
    id: 320,
    title: "Spanish Tomato Sauce (Sofrit)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "Makes 850ml (3½ cups)",
    time: "1 hr 35 mins",
    category: "Basics",
    ingredients: [
      "300ml (10 fl oz) extra virgin olive oil",
      "4 large brown onions, finely diced",
      "8 garlic cloves, minced",
      "2kg (4 lb 8 oz) ripe roma (plum) tomatoes, halved and coarsely grated (skins discarded)",
      "1 teaspoon sugar",
      "2 teaspoons fine sea salt",
      "1 teaspoon freshly ground black pepper"
    ],
    method: `1. Heat the olive oil in a large heavy-based saucepan or paella pan over medium heat. Add the onion and stir through the oil. Bring to a gentle simmer, then reduce the heat to medium-low and cook, stirring often, for about 25-30 minutes until the onions are completely soft, melting and pale golden.
2. Add the garlic and cook for another 3-4 minutes until fragrant.
3. Add the grated tomato, sugar, salt and black pepper and increase the heat to medium until it bubbles.
4. Reduce the heat to low and cook gently, stirring frequently, for 45-50 minutes until the water has completely evaporated, the oil begins to separate, and the sofrito has reduced to a thick, dark, sweet, jam-like consistency.
5. Set aside to cool completely. Store in an airtight container in the fridge for up to 1 week, or freeze in portions for up to 6 months.`
  },
  {
    id: 321,
    title: "Orange Custard Caramel (Flan de Naranja)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "4-6",
    time: "1 hr 5 mins plus overnight",
    category: "Dessert",
    ingredients: [
      "zest of 4 oranges (reserve 1 zested orange to serve)",
      "juice of ½ orange",
      "220g (8 oz) caster (superfine) sugar",
      "500ml (2 cups) full-cream (whole) milk",
      "4 large eggs plus 2 egg yolks",
      "1 teaspoon vanilla extract",
      "orange segments and mint leaves, to serve"
    ],
    method: `1. Preheat the oven to 160°C (320°F) fan-forced. Place a 23cm (9 in) oval baking dish (or 6 individual ramekins) in a large deep roasting tin.
2. Combine the orange zest and juice in a small bowl and set aside for 5-10 minutes.
3. **To make the caramel:** Heat half the caster sugar (110g) and 60ml (¼ cup) of water in a small saucepan over medium-high heat and gently swirl the pan (do not stir) until the sugar dissolves and turns a deep golden caramel colour. Immediately pour the caramel into the baking dish, tilting quickly to coat the base evenly. Set aside to harden.
4. In a saucepan, warm the milk and orange zest over low heat until steaming, then remove and leave to infuse for 10 minutes.
5. In a mixing bowl, gently whisk the eggs, yolks, remaining sugar and vanilla until smooth and combined.
6. Strain the warm infused milk into the egg mixture, whisking gently to combine without creating excess air bubbles.
7. Pour the custard through a fine sieve over the caramel in the prepared dish.
8. Pour boiling water into the roasting tin until it reaches halfway up the sides of the dish.
9. Bake for 40-45 minutes until the flan is set around the edges but retains a slight jiggle in the centre.
10. Remove from the water bath and allow to cool completely, then refrigerate for at least 6 hours, or preferably overnight.
11. Run a thin knife around the edge of the dish and invert onto a lipped serving platter, letting the amber caramel pool around the flan. Garnish with orange segments and mint.`
  },
  {
    id: 322,
    title: "Cherry Sangria (Sangría de Cereza)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "8",
    time: "10 mins plus resting",
    category: "Drinks",
    ingredients: [
      "180g (6½ oz) fresh or frozen cherries, pitted and halved",
      "1 x 750ml (25½ fl oz) bottle dry Spanish red wine (such as Tempranillo or Garnacha)",
      "200-250ml (7-8½ fl oz) cherry liqueur (such as Kirsch or Maraschino)",
      "150ml (5 fl oz) freshly squeezed orange juice",
      "1 orange, thinly sliced into rounds",
      "1 lime, thinly sliced into rounds",
      "2 tablespoons caster sugar (optional, to taste)",
      "500ml (2 cups) club soda or lemonade, chilled",
      "ice cubes, plenty"
    ],
    method: `1. Combine the pitted cherries, red wine, cherry liqueur, orange juice, sugar (if using), and half the orange and lime slices in a large glass pitcher or jug.
2. Stir well with a wooden spoon to dissolve any sugar, then refrigerate for at least 2 hours (or overnight) to allow the fruit flavours to infuse the wine.
3. Just before serving, pour in the chilled club soda or lemonade and fill the pitcher with plenty of ice.
4. Stir gently, divide among ice-filled glasses, top with the remaining fresh orange and lime slices, and serve immediately.`
  },
  {
    id: 323,
    title: "Spanish Pesto (Picada)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "Makes 250ml (1 cup)",
    time: "18 mins",
    category: "Basics",
    ingredients: [
      "2 tablespoons extra virgin olive oil, plus extra for drizzling",
      "3 garlic cloves, finely chopped",
      "1 slice day-old crusty white bread, torn into pieces",
      "50g (1¾ oz) blanched almonds, toasted",
      "30g (1 oz) hazelnuts, toasted and skinned",
      "½ teaspoon pimentón or pinch of chilli powder (optional)",
      "a handful of fresh flat-leaf parsley leaves",
      "pinch of coarse sea salt"
    ],
    method: `1. Heat the olive oil in a frying pan over medium heat, add the chopped garlic and bread pieces and sauté for 6-8 minutes until golden and crisp. Remove from heat and allow to cool.
2. Place the toasted almonds, hazelnuts, fried bread and garlic into a mortar and pestle (or small food processor). Add the parsley leaves and salt.
3. Pound or pulse into a coarse, textured paste. With the motor running or while grinding, drizzle in a little extra virgin olive oil until a thick, moist paste forms.
4. Stir a couple of spoonfuls of the picada into stews, fish cazuelas, or braises during the last 5 minutes of cooking to thicken the sauce and impart a wonderful nutty aroma.
5. The picada will keep in an airtight container in the fridge for up to 1 week.`
  },
  {
    id: 324,
    title: "Braised Pork Cheeks (Carrilleras de Cerdo)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "4",
    time: "2 hrs 50 mins",
    category: "Pork",
    ingredients: [
      "80ml (⅓ cup) extra virgin olive oil",
      "4 x 300g (10½ oz) pork cheeks, jowls attached (or 8 smaller trimmed cheeks)",
      "1 garlic bulb, halved crossways",
      "1 large leek, white and pale green parts, washed and sliced",
      "100g (3½ oz) smoked bacon or pancetta, diced",
      "4 fresh thyme sprigs",
      "2 fresh bay leaves",
      "2 tablespoons plain (all-purpose) flour",
      "350ml (12 fl oz) full-bodied Spanish red wine (such as Rioja)",
      "400ml (14 fl oz) beef or chicken stock",
      "1 tablespoon dark honey",
      "salt flakes and freshly ground black pepper"
    ],
    method: `1. Preheat the oven to 180°C (350°F) fan-forced.
2. Heat 2 tablespoons of the olive oil in a large flameproof casserole dish over high heat and sear the pork cheeks for 5-6 minutes on each side until deeply golden brown. Remove the cheeks from the dish and set aside on a plate.
3. Add the remaining oil to the dish, reduce the heat to medium, and add the halved garlic bulb, leek, bacon, thyme and bay leaves. Cook for 10 minutes until the vegetables are softened and fragrant.
4. Sprinkle over the flour and stir well for 1 minute to coat.
5. Pour in the red wine and bring to a boil, scraping up the caramelized bits from the base of the dish. Simmer for 3-4 minutes until reduced by half.
6. Pour in the stock and honey, and season with salt and black pepper.
7. Return the pork cheeks and any resting juices to the dish, immersing them in the liquid.
8. Cover tightly with a lid and bake in the oven for 2 to 2½ hours, turning the cheeks once or twice, until meltingly tender and easily pierced with a spoon.
9. Skim off any excess fat from the sauce, adjust seasoning, and serve hot with mashed potatoes or crusty bread.`
  },
  {
    id: 325,
    title: "Beef Fricassee (Fricandó de Ternera)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "4",
    time: "1 hr 35 mins",
    category: "Beef",
    ingredients: [
      "4 dried porcini mushrooms (or dried moixernons)",
      "600g (1 lb 5 oz) thinly sliced topside or chuck steak, lightly pounded",
      "110g (¾ cup) plain (all-purpose) flour",
      "sea salt and freshly cracked black pepper",
      "60ml (¼ cup) extra virgin olive oil",
      "1 large onion, finely chopped",
      "2 ripe tomatoes, grated (skins discarded)",
      "125ml (½ cup) dry white wine",
      "500ml (2 cups) beef stock",
      "2 tablespoons Picada (see page 258)"
    ],
    method: `1. Rehydrate the dried mushrooms in a small bowl of boiling water for 15 minutes. Drain, strain and reserve the mushroom soaking liquid, and roughly chop the mushrooms.
2. Season the flour with salt and black pepper. Lightly dredge the beef slices in the flour, shaking off any excess.
3. Heat half the olive oil in a large frying pan over medium-high heat and sear the beef slices for 1 minute on each side until browned. Transfer to a plate.
4. Add the remaining oil and the onion to the pan and cook over medium heat for 10 minutes until soft and caramelised. Add the grated tomato and cook for 5 minutes until reduced and thick.
5. Pour in the white wine and boil for 2 minutes to cook off the alcohol.
6. Return the beef and any juices to the pan, along with the chopped mushrooms, the reserved mushroom soaking liquid and the beef stock.
7. Cover and simmer gently over low heat for 50 minutes until the beef is very tender.
8. Stir through the picada and cook uncovered for a final 5 minutes until the gravy is rich, fragrant and glossy. Serve hot.`
  },
  {
    id: 326,
    title: "Duck with Roasted Cherries (Magret de Pato con Cerezas al Horno)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "4",
    time: "35 mins",
    category: "Poultry",
    ingredients: [
      "1 tablespoon extra virgin olive oil",
      "4 duck breasts (approx. 200g each), skin scored in a criss-cross pattern",
      "500g (1 lb 2 oz) fresh or frozen sweet cherries, pitted",
      "2 tablespoons balsamic vinegar or Pedro Ximénez sherry",
      "1 tablespoon brown sugar",
      "2 fresh rosemary sprigs",
      "salt flakes and freshly cracked black pepper"
    ],
    method: `1. Preheat the oven to 200°C (400°F) fan-forced.
2. Season the duck breasts on both sides with salt flakes and black pepper.
3. Place the duck breasts skin-side down in a cold, dry heavy-based ovenproof frying pan. Place over medium-low heat and cook undisturbed for 8-10 minutes, allowing the duck fat to render and the skin to become deeply golden and crisp.
4. Turn the breasts over and cook on the flesh side for 2 minutes. Transfer the duck to a plate and pour off all but 1 tablespoon of duck fat from the pan.
5. In a baking dish or in the same pan, toss the pitted cherries with the balsamic vinegar, brown sugar, rosemary sprigs, salt and pepper.
6. Place the duck breasts on top of the cherries, skin-side up.
7. Transfer to the oven and roast for 8-10 minutes for medium-rare (or 12 minutes for medium).
8. Remove the duck to a warm plate, cover loosely with foil, and rest for 5 minutes.
9. Place the roasting dish on the stove top over medium heat and simmer the cherries and pan juices for 2-3 minutes until syrupy.
10. Thickly slice the duck breasts across the grain and serve draped over the roasted cherries with spoonfuls of the pan sauce.`
  },
  {
    id: 327,
    title: "Charcoal Sardines (Sardinas a la Parrilla)",
    author: "Emma Warren",
    book: "Spanish at Home",
    serves: "4",
    time: "21 mins",
    category: "Seafood",
    ingredients: [
      "12-16 whole fresh sardines, gutted and rinsed, patted dry with paper towels",
      "10-12 fresh fig leaves (washed and patted dry) or vine leaves",
      "3 tablespoons extra virgin olive oil",
      "2 tablespoons sea salt flakes",
      "2 lemons, halved, to serve"
    ],
    method: `1. Fire up a charcoal or wood-fired barbecue 40-60 minutes before you want to start grilling. You want to get it to a point where the coals have stopped smoking and you can't hold your palm 15cm (6 in) above the coals for more than 4 seconds without really feeling a sting.
2. Drizzle the sardines with olive oil and season generously with sea salt flakes.
3. Place a layer of fresh fig leaves directly onto the clean barbecue grill grate. Arrange the sardines on top of the fig leaves and cover with another layer of fig leaves.
4. Grill over the hot coals for 3 minutes, then carefully flip the leaves and sardines together and cook for another 2-3 minutes until the fish is cooked through and aromatic.
5. Transfer the sardines to a platter, discard the charred fig leaves, drizzle with extra virgin olive oil, and serve hot with charred lemon halves for squeezing.`
  },
  {
    id: 328,
    title: "Chocolate Mousse Tart with Ginger-Poached Pears",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "6–8",
    time: "1 hr 45 mins plus chilling",
    category: "Dessert",
    ingredients: [
      "Chocolate pastry:",
      "265 g plain flour, plus extra for dusting",
      "100 g icing sugar",
      "35 g unsweetened cocoa powder (preferably Dutch-processed)",
      "¼ teaspoon fine sea salt",
      "200 g unsalted butter, cold and cut into roughly 10 pieces, plus extra, softened, for greasing",
      "1 egg yolk",
      "20 ml water, ice-cold",
      "1 teaspoon vanilla extract",
      "Ginger-poached pears:",
      "220 g demerara (or caster) sugar",
      "juice and peel of 1 small lemon",
      "1 cinnamon stick",
      "60 g fresh ginger, sliced",
      "750 ml water",
      "3 ripe small pears, peeled, quartered and cored",
      "Chocolate mousse filling:",
      "200 g dark chocolate (about 70% cocoa), roughly chopped",
      "150 g unsalted butter, diced",
      "3 large eggs",
      "50 g caster sugar",
      "To finish:",
      "dolloping cream, to serve"
    ],
    method: `1. To make the pastry, place the flour, icing sugar, cocoa powder and salt in a food processor and pulse a few times to combine. Add the butter and process until the mixture is the consistency of crumbs. In a separate bowl, lightly whisk together the egg yolk, water and vanilla and add this to the dough crumbs, then pulse until the mix just comes together.

2. Tip the dough out onto a lightly floured work surface – it will be slightly soft and tacky to the touch. Dust your hands lightly with flour and pat the dough into a ball, then divide it in two. Wrap each half loosely in plastic wrap and press gently to form 2 flattish discs. You will only be using one disc for this recipe – refrigerate this for at least 1 hour (and up to 3 days) before using. Freeze the other disc for another time.

3. To poach the pears, combine all the ingredients except the pears in a small but deep saucepan and place over medium–high heat. Bring to a boil, then reduce the heat and simmer for 5 minutes. Lower the pears into the simmering syrup and cover with a piece of baking paper. Place a small heatproof plate on top to keep the pears submerged and lower the heat to medium–low. Cook the pears until just tender, 15–20 minutes depending on their size and ripeness. Remove the pan from the heat, then lift the pears out with a slotted spoon and transfer to a plate to cool.

4. To reduce the poaching liquid to a syrup, remove all but 250 ml of the liquid from the pan (dilute this excess with sparkling water for a refreshing drink), then return the pan to the stove. Boil the liquid over high heat (I like to keep the aromatics in) for 6–7 minutes, until it develops a syrupy consistency. Remove from the heat and set aside to glaze the warm tart later.

5. To line the tart shell, use butter to lightly grease the base and sides of a 23 x 3.5 cm tart tin with a removable base. Remove the pastry from the fridge. If it has been in the fridge for more than an hour, allow it to rest at room temperature for a few minutes. Tap the pastry with a rolling pin to soften it slightly before rolling out to about 4 mm thick. Roll the pastry up around the floured rolling pin, then carefully unroll it over the tin. Using your thumb, gently press the pastry into the edges of the tin and trim the overhang with a small metal spatula. Chill in the fridge for about 30 minutes (and up to 1 day ahead).

6. When you are ready to blind-bake the pastry, preheat the oven to 180°C fan-forced. Remove the tart case from the fridge and line it with a large piece of baking paper. Fill with baking beans, then place the tart case onto a baking tray and onto the middle rack of the oven. Bake for 20 minutes, then remove from the oven, scoop out the baking beans and remove the baking paper. Return the tart (still on the baking tray) to the oven for another 10 minutes, until the base is cooked. Remove from the oven (leave the oven on) and set aside.

7. Meanwhile, blot the excess syrup from the pears using paper towel. Leaving the pears intact at the tip, cut each into thin slices, then leave them on the chopping board.

8. Next, make the chocolate mousse filling. Place the chocolate and butter in a large heatproof bowl over a saucepan of simmering water, making sure the base of the bowl is not touching the water. Stir occasionally until melted, then remove from the heat and set aside to cool for about 10 minutes.

9. Place the eggs and sugar in the bowl of an electric mixer fitted with the whisk attachment and beat on high speed for about 10 minutes, until the mixture is very pale, thick and foamy and has tripled in volume. Remove the bowl from the machine and, using a large slotted spoon or hand-held whisk, gently fold one-third of the egg and sugar mix into the melted chocolate and butter. Gently fold in the rest of the mixture until thoroughly combined, then scrape the chocolate mousse into the tart case. Take care not to knock out the air you've worked so hard to create!

10. Now place the pears on top of the mousse: using a small metal spatula, pick up one of the sliced pears and gently lay it on top of the mousse, fanning the slices out slightly. Repeat with the remaining pears until the tart is covered, then bake for about 30 minutes, until just set. To test, gently tap the centre of the tart with your fingers – it should feel set, but not too firm.

11. Remove the tart from the oven and place onto a wire rack. While still warm, brush the pears gently with the reduced poaching liquid. When the tart has cooled down, remove it from the tin and transfer to a plate. Serve with a dollop of cream on the side.

Preparation Tips:

The chocolate pastry can be made up to 3 days ahead and kept refrigerated.

The pears can be poached a day ahead and refrigerated until ready to bake.`
  },
  {
    id: 329,
    title: "Pistachio & Dried Sour Cherry Scrolls",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "Makes 12",
    time: "1 hr 30 mins plus overnight proving",
    category: "Baking",
    ingredients: [
      "Pistachio paste:",
      "150 g raw, shelled and unsalted pistachios",
      "120 g caster sugar",
      "2 tablespoons water",
      "1 tablespoon neutral oil",
      "⅛ teaspoon flaky sea salt",
      "150 g white chocolate, roughly chopped",
      "¼ teaspoon almond extract (optional, but recommended)",
      "Milk bun dough:",
      "280 ml full-cream milk",
      "550 g plain flour",
      "1¼ teaspoons active dried yeast",
      "30 g caster sugar",
      "1 teaspoon fine sea salt",
      "2 eggs",
      "50 g unsalted butter, softened, plus extra for greasing",
      "150 g dried sour cherries, roughly chopped if they are large (or dried cranberries or currants)",
      "350 g pistachio paste (see recipe opposite, or store-bought; see Preparation tip)",
      "Lemon cream cheese icing:",
      "160 g cream cheese, chopped into chunks if firm",
      "finely grated zest of 1 small lemon",
      "200 g icing sugar, sifted",
      "1 teaspoon vanilla extract",
      "To finish:",
      "finely chopped pistachios, for sprinkling"
    ],
    method: `1. If making the pistachio paste, follow the recipe below at least a day before commencing the rest of this recipe. The paste will need this time to firm up so it's easier to spread.

2. Preheat the oven to 120°C fan-forced. Spread the pistachios on a baking tray lined with baking paper and place the tray in the oven while making the caramel. The aim here is not to toast the nuts but merely to warm them so they can be folded more easily into the caramel.

3. Combine the sugar and water in a small saucepan and stir over low heat until the sugar dissolves. Increase the heat to medium and bring the syrup to a boil. Do not stir the syrup, but swirl the pan gently a few times. Continue to simmer for about 4–5 minutes, until the mixture forms a honey-coloured caramel. Remove the nuts from the oven and tip them into the caramel, then return the baking paper to the tray. Stir to coat the nuts, then scrape the pistachio caramel back onto the lined tray. Using a spatula, spread out into a single layer and leave for about 30 minutes to harden.

4. When the praline has hardened, use a rolling pin to bash it into rough pieces, then transfer to a food processor. Process until the mixture goes from a coarse powder to a rough paste – this will take 5–10 minutes depending on the strength of the machine. Stop every so often to scrape the sides. Add the oil and salt and continue to blitz until smooth and runny, about 5 minutes. Leave the mix in the food processor and set aside.

5. Melt the white chocolate in a small heatproof bowl over a saucepan of just-simmering water, making sure the base of the bowl is not touching the water. Stir the chocolate occasionally to evenly melt, then scrape it into the food processor with the pistachio paste and almond extract (if using). Process for about 3 minutes, until smooth, then transfer to a clean jar.

6. To make the bun dough, combine 100 ml of the milk and 20 g of the flour in a small saucepan over medium–low heat. Cook, whisking continually, until a thick paste forms. Remove from the heat, scrape the paste into a small bowl and cool to room temperature.

7. Warm the remaining 180 ml of milk in the same saucepan over medium–low heat. When lukewarm, remove from the heat, add the yeast and set aside for 5 minutes.

8. Meanwhile, place the remaining 530 g of flour and the sugar and salt in the bowl of an electric mixer. Use a hand whisk to combine, then add the eggs, yeast mixture and the cooled flour paste. Attach the dough hook and beat on medium–low speed for about 2 minutes, scraping the bowl down with a spatula once or twice to ensure the dough is evenly mixed. Add the butter, about a tablespoon at a time, then increase the speed to medium and beat for another 2 minutes. The dough will begin to leave the side of the bowl and wind itself up the dough hook. Scrape down the hook and the side of the bowl and continue to beat for another minute or two.

9. Reduce the speed to low and add the sour cherries. Knead for a few seconds to incorporate, then transfer the dough into a buttered bowl. Cover and set aside in a warm place for 20–30 minutes to activate the yeast, then refrigerate overnight.

10. When the dough has doubled in size and is ready to be baked, line a baking tray (about 30 x 20 cm) with baking paper.

11. Remove the dough from the fridge and scrape it out onto a lightly floured work surface. Roll out into a rectangle 50 x 30 cm with the long side closest to you, stretching and pulling it to size if necessary. Spread the pistachio paste over the rectangle, leaving a 1 cm border all around.

12. Starting from the long side, roll the dough into a sausage. Gently squeeze or pull the roll to coax it to an even thickness. With the seam-side down, trim the ends, then cut the roll into 12 equal scrolls, 4–5 cm thick. Arrange the scrolls on the tray in a 4 x 3 arrangement, close together (but not touching), then cover and leave in a warm place to prove until almost doubled in size – 60–90 minutes.

13. Preheat the oven to 180°C fan-forced. Bake the scrolls for about 25 minutes until golden brown.

14. While the buns are in the oven, prepare the icing. Place the cream cheese and lemon zest in the bowl of an electric mixer fitted with the paddle attachment and beat on medium–high speed until light and creamy. Add the sifted icing sugar and the vanilla extract and beat on medium–low speed until smooth.

15. Remove the scrolls from the oven and leave to stand for about 10 minutes before spooning the icing over the top and sprinkling with chopped pistachios. Allow the buns to cool for about 30 minutes, then gently tear them apart to serve.

Preparation Tips:

I include a recipe here for pistachio paste (which should be made at least a day and up to a week ahead of the buns), but it is increasingly available in specialist stores and some supermarkets, and you can absolutely use the store-bought option. Buy one that is sweetened and creamy, rather than the pure nut paste (you'll need around 350 g for this recipe). The milk bun dough has little sugar, and the bun is all the more delicious when the filling has some sweetness and creamy luxury.

The dough is much easier to work with if chilled, so after an initial rest at room temperature, place it in the fridge to slowly prove overnight.`
  },
  {
    id: 330,
    title: "Dutch Baby Pancake with Mortadella & Rocket",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "4–6",
    time: "40 mins",
    category: "Breakfast",
    ingredients: [
      "75 g plain flour",
      "20 g parmesan cheese, finely grated, plus extra, shaved, for topping",
      "¼ teaspoon fine sea salt",
      "⅛ teaspoon freshly cracked black pepper",
      "2 large eggs",
      "125 ml full-cream milk",
      "15 g unsalted butter",
      "2 teaspoons olive oil",
      "30 g rocket leaves",
      "olive oil and lemon juice, to dress the rocket",
      "4 thin slices edam cheese (about 60 g)",
      "4 large slices mortadella (about 60 g)"
    ],
    method: `1. Whisk the flour, parmesan, salt and pepper in a medium mixing bowl and make a well in the centre. Crack the eggs into the well, whisk to break them up, then slowly add the milk. Continue to whisk, gradually drawing in the flour until the mixture is smooth. Transfer the batter to a jug, cover and refrigerate until ready to bake (it can be kept in the fridge for up to 2 days).

2. Preheat the oven to 190°C fan-forced and place a large, deep ovenproof frying pan, about 25 cm in diameter, into the oven to heat up for about 5 minutes. Meanwhile, take the batter out of the fridge and stir well.

3. Remove the empty pan from the oven and add the butter and olive oil. Swirl the pan until the butter has melted, then return it to the oven. Pull the oven rack out slightly, then carefully pour the batter into the pan all at once. Push the rack back into the oven and bake for about 25 minutes, until the pancake is golden brown and puffed up.

4. Meanwhile, dress the rocket leaves lightly with olive oil and lemon juice.

5. When the pancake is cooked, lift it out of the pan with a spatula and slide it onto a large plate. Drape the slices of cheese on the base of the pancake, followed by the slices of mortadella. Top with the dressed rocket leaves and shave extra parmesan cheese all over. Serve immediately.

Preparation Tips:

Have the pan very hot before pouring the batter in – this is key to the pancake's impressive rise.

Have your toppings ready to go as soon as the pancake comes out of the oven because it will deflate almost immediately. While that doesn't affect the taste or texture, you won't want to miss the gasps when your guests see that glorious puffed-up pancake emerge.`
  },
  {
    id: 331,
    title: "Plum & Pistachio Bars",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "Makes 8",
    time: "1 hr 30 mins plus chilling",
    category: "Baking",
    ingredients: [
      "Pastry base:",
      "300 g plain flour, plus extra for dusting",
      "90 g icing sugar",
      "¼ teaspoon fine sea salt",
      "200 g unsalted butter, cold, cut into cubes",
      "1 large egg yolk",
      "20 ml water, ice-cold",
      "Plum and pistachio filling:",
      "80 g self-raising flour",
      "½ teaspoon baking powder",
      "¼ teaspoon fine sea salt",
      "150 g unsalted butter, softened",
      "150 g caster sugar",
      "zest of 1 lemon",
      "3 eggs",
      "40 g ground almonds",
      "40 g ground pistachios",
      "¼ teaspoon almond extract (optional)",
      "6 small red plums, de-stoned, each cut into 6 wedges/slices",
      "To finish:",
      "icing sugar, for dusting"
    ],
    method: `1. To make the pastry, combine the flour, icing sugar and salt in a food processor. Process for a few seconds, then add the butter and pulse a few times until the mixture is the consistency of crumbs. Lightly whisk together the egg yolk and water, then add this to the mix, pulsing just to combine.

2. Tip the dough out onto a lightly floured work surface – it will be quite soft and slightly sticky. Dust your hands lightly with flour, pat the dough to form a ball, then divide it in two. Wrap each half loosely in plastic wrap and press gently to form 2 flattish discs. You will only be using one disc for this recipe – refrigerate for at least 1 hour (and up to 3 days) before using. Freeze the other for another time.

3. Meanwhile, line the base and sides of a 20 cm square cake tin, ideally with a removable base, with baking paper. If your tin doesn't have a removable base, extend the baking paper 5 cm over the side of the tin; this will help with removing the cake later.

4. Remove the pastry from the fridge. If it has been in the fridge for longer than 1 hour, allow it to rest at room temperature for a few minutes. Tap the pastry with a rolling pin to soften it slightly before rolling it out to 4 mm thick. Place the cake tin on the pastry to use as a guide to cut out a 20 cm square. Using your rolling pin to help lift the square, gently lower it into the base of the tin and prick it all over with a fork. Refrigerate for 30 minutes. Meanwhile, preheat the oven to 180°C fan-forced.

5. Bake the pastry base for 15–17 minutes or until golden brown. Remove from the oven and set aside to cool slightly. Reduce the oven temperature to 160°C fan-forced.

6. To make the filling, sift the flour, baking powder and salt into a medium bowl. Place the butter, caster sugar and lemon zest in the bowl of an electric mixer fitted with the paddle attachment and beat on medium speed until just combined – not light and fluffy. Add the eggs, one at a time, and beat for a minute between each addition. Once the eggs are incorporated, reduce the speed to low and add the sifted dry ingredients, followed by the ground almonds, pistachios and almond extract (if using). Mix until just combined, then scrape onto the pastry base and smooth into an even layer using an offset spatula or spoon. Place the plums in a single layer on top – they will eventually sink, but need to be exposed to the heat of the oven in the first instance.

7. Bake for about 45 minutes or until golden brown and firm – tap the centre of the cake with your three middle fingers to check. When cooked, transfer to a wire rack and cool completely. Using the baking paper, lift the cake out of the tin. Dust liberally with icing sugar and slice into 8 even bars.

Preparation Tip:

You can substitute the plums with apricots, raspberries or pitted cherries (the sour morello variety are particularly good here).`
  },
  {
    id: 332,
    title: "Jude's 'Bababka' with Chocolate & Halva",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "8",
    time: "1 hr 15 mins plus overnight proving",
    category: "Baking",
    ingredients: [
      "Dough:",
      "200 ml full-cream milk, lukewarm",
      "2 teaspoons instant active dried yeast",
      "525 g plain flour, plus extra for dusting",
      "50 g caster sugar",
      "1 teaspoon fine sea salt",
      "1 egg, plus 1 egg yolk",
      "finely grated zest of 1 orange",
      "150 g unsalted butter, softened, plus about 15 g for greasing",
      "Chocolate halva filling:",
      "80 g dark chocolate (70% cocoa), roughly chopped",
      "70 g unsalted butter",
      "50 g soft light brown sugar",
      "25 g unsweetened cocoa powder (preferably Dutch-processed)",
      "1½ tablespoons cream or full-cream milk",
      "1 teaspoon vanilla extract",
      "⅛ teaspoon fine sea salt",
      "150 g halva",
      "Glaze:",
      "60 g soft light brown sugar",
      "60 ml water",
      "To finish:",
      "icing sugar, for dusting"
    ],
    method: `1. Combine the milk and yeast in a medium bowl or jug. Stir well and set aside for a few minutes.

2. Meanwhile, place the flour, sugar and salt in the bowl of an electric mixer and use a hand whisk to combine. Add the whole egg, egg yolk and orange zest, followed by the milk and yeast mixture. Attach the dough hook to the mixer and mix on medium speed for about 2 minutes.

3. Reduce the speed to medium–low, then add the butter, about a tablespoon at a time. When all the butter has been added, increase the speed to medium and keep mixing for about 5 minutes, until the dough starts to come away from the side of the bowl. Scrape down the side a few times with a flexible spatula to make sure it is mixed evenly – it will feel soft and supple and slightly sticky.

4. Scrape the dough out onto a lightly floured work surface and knead for a couple of minutes until smooth (a dough scraper is your best friend here – use it to lift and scrape the dough off the bench as you knead it), then place the dough into a lightly buttered bowl. Cover and set aside in a warm place for 20–30 minutes for the yeast to start working its magic, then refrigerate for 4–6 hours, until the dough has doubled in size. (If proving overnight, it's fine to leave in the fridge for up to 15 hours.)

5. Make the filling by putting all the ingredients except the halva in a small saucepan. Place over low heat and stir gently until smooth and combined, then set aside for about 5 minutes, to cool to a spreadable paste.

6. Brush the inside of a 23 cm bundt tin liberally with the extra softened butter, then sprinkle with some flour. Rotate and tap the tin to coat it in flour, then turn upside down over the sink or a bin and tap to remove the excess flour. Set aside for now.

7. When the dough has risen, lightly dust your work surface with flour, then remove the dough from the fridge and roll into a rectangle about 50 x 40 cm. Using a small spatula, spread the chocolate paste across the dough, leaving a 2 cm border all around, then crumble the halva all over.

8. Starting with the long side, carefully roll up the dough until you have a long, sausage-shaped bundle. Pinch the seam to seal, then with the seam facing up, gently lower into the prepared bundt tin, coiling it around the central funnel. Pinch the ends together to form a closed circle, then cover with a plate or plastic wrap and allow the dough to rise until doubled in size; this should take 1–2 hours, depending on the temperature in the kitchen.

9. Preheat the oven to 180°C fan-forced.

10. When the dough has risen, bake it for about 40 minutes, until deep golden brown, and a skewer inserted into the centre comes out with just a few chocolate streaks. Remove from the oven and let the babka cool in the tin for about 5 minutes.

11. Meanwhile, make the glaze. Combine the sugar and water in a small saucepan and stir over low heat. When the sugar has dissolved, increase the heat to medium–low and simmer the glaze for about 2 minutes.

12. Invert the babka onto a wire rack and brush with the glaze. Allow to cool for at least 30 minutes before dusting with icing sugar and slicing.

13. The babka will keep for up to 3 days, covered in an airtight container.

Preparation Tip:

This soft dough is much easier to handle when allowed to rise slowly in the fridge after a brief initial prove. The cold dough is easier to roll out, and the chocolate filling will spread more evenly. To streamline the process, start the dough the day before you want to bake the babka and prove in the fridge overnight.`
  },
  {
    id: 333,
    title: "Matildas Tribute Cake",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "8–10",
    time: "1 hr 30 mins",
    category: "Cakes",
    ingredients: [
      "Sponge:",
      "170 g unsalted butter, at room temperature, cut into 2 cm cubes",
      "130 g caster sugar",
      "finely grated zest of 1 large lemon",
      "4 egg yolks (reserve the whites for the meringue)",
      "170 g plain flour",
      "2 teaspoons baking powder",
      "¼ teaspoon fine sea salt",
      "30 g desiccated coconut",
      "100 ml full-cream milk",
      "1 teaspoon vanilla extract",
      "Meringue:",
      "4 egg whites (reserved from the sponge)",
      "1 teaspoon lemon juice",
      "¼ teaspoon fine salt",
      "1 teaspoon vanilla extract",
      "220 g caster sugar",
      "Filling:",
      "6 large kiwi fruit (about 700 g unpeeled)",
      "pulp from 4 large passionfruit (about 150 g)",
      "250 ml crème fraîche",
      "250 ml thickened (double) cream",
      "50 g icing sugar",
      "1½ teaspoons vanilla extract"
    ],
    method: `1. Grease and line two 23 cm springform cake tins with baking paper.

2. To make the sponge, place the butter, sugar and lemon zest in the bowl of an electric mixer fitted with the paddle attachment and beat on medium–high speed for about 2 minutes, until light and creamy. Add the egg yolks, one at a time, beating well until combined.

3. Sift the flour, baking powder and salt together in a bowl, then stir in the coconut. With the mixer on low speed, gradually add the dry ingredients to the butter mixture, alternating with the milk and vanilla. Divide the batter evenly between the prepared tins (about 340 g in each), then use a small spatula to spread it into a thin, even layer. Set aside for now.

4. Preheat the oven to 180°C fan-forced.

5. To make the meringue, clean the mixing bowl and dry well. Place the egg whites, lemon juice, salt and vanilla into the bowl then, using the whisk attachment, beat on medium–high speed for about 1 minute, until the mixture turns white and soft peaks begin to form. Add the sugar, a tablespoon at a time, and continue to whisk on high speed for 2–3 minutes, until the egg whites are stiff and glossy.

6. Divide the meringue evenly between the cake tins – about 175 g in each. (Yes, the meringue goes directly on top of the cake batter!) Using a small spatula, spread the meringue to form an even layer over the cake batter, then place the tins in the oven. Immediately lower the temperature to 160°C and bake for 30 minutes, until the meringue has formed a hard crust and is just beginning to brown. Remove from the oven and place the tins on a wire rack to cool completely.

7. Meanwhile, peel and cut the kiwi fruit into small pieces – about 1½ cm. You should have about 550 g. Store in an airtight container until serving.

8. Just before serving, transfer half the kiwi fruit to a medium bowl, then add half the passionfruit pulp. Using a potato masher or fork, roughly crush the kiwi. This will form the middle fruit layer.

9. Place the crème fraîche, cream, icing sugar and vanilla in the bowl of an electric mixer fitted with the whisk attachment and whisk on medium–high speed for about 2 minutes, until soft peaks form. Be careful not to overwhip – you want soft undulating waves that just hold their shape.

10. To assemble, release the cakes from the springform tins. Place one of the cakes, meringue-side up, on a serving plate. Spoon about one-quarter of the cream on top and spread to form a thin layer, then spoon the crushed kiwi–passionfruit mix evenly all over. Now spread another quarter of the cream over the fruit, leaving a clear border all around so that the fruit is visible at the edges (the cream helps to keep the two layers together). Place the second cake on top, meringue-side up, and spread the remaining cream on top. Spoon chopped kiwi fruit evenly all over and dribble the remaining passionfruit pulp over the cake.

11. Serve immediately. This cake is best eaten on the day it's made, but leftovers can be refrigerated for another day.

Preparation and Serving Tips:

The method of baking the meringue directly on top of the cake batter and then stacking the cakes makes this quite a showstopper. You'll need 2 tins with removable bases because the cake, with its delicate meringue top, cannot be inverted to release it from the tin.

The cakes can be made a day ahead, but assemble and decorate on the day of serving.`
  },
  {
    id: 334,
    title: "Chocolate Tahini Cake with Sesame Brittle",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "10–12",
    time: "1 hr 45 mins",
    category: "Cakes",
    ingredients: [
      "Cake:",
      "230 g plain flour",
      "280 g caster sugar",
      "1 teaspoon bicarbonate of soda",
      "½ teaspoon fine sea salt",
      "125 g dark chocolate (70% cocoa), chopped into roughly 1 cm pieces",
      "125 ml water from a recently boiled kettle",
      "130 g tahini",
      "120 ml sunflower oil",
      "finely grated zest of 1 large orange",
      "100 g plain kefir drink or buttermilk",
      "2 large eggs, at room temperature, lightly beaten",
      "Sesame brittle:",
      "45 g white sesame seeds",
      "15 g black sesame seeds",
      "50 g liquid glucose",
      "50 g caster sugar",
      "25 g unsalted butter",
      "pinch of fine sea salt",
      "Buttercream:",
      "200 g unsalted butter, soft but not oily",
      "200 g icing sugar",
      "140 g tahini",
      "pinch of fine sea salt"
    ],
    method: `1. Preheat the oven to 175°C fan-forced and line the base and sides of two 20 cm round cake tins with baking paper.

2. To make the cake, combine the flour, sugar, bicarbonate of soda and salt in a medium bowl and set aside for now.

3. Place the chocolate in a large heatproof mixing bowl and pour the hot water over it. Let it stand for a minute, then whisk lightly using a hand whisk until the chocolate has melted. Add the tahini, oil and orange zest, whisk to combine, then add the kefir (or buttermilk) and eggs. Whisk together until the mixture is smooth, then sift the combined dry ingredients into the chocolate mixture. Gently fold the dry ingredients into the wet mixture until fully combined, then divide the batter between the two lined cake tins.

4. Bake for about 35 minutes, until a skewer inserted into the middle of the cakes comes out clean. Remove from the oven and transfer to a wire rack to cool for 30 minutes before taking the cakes out of the tins. Cool completely before icing.

5. Meanwhile, make the sesame brittle. Preheat the oven to 170°C fan-forced and line a baking tray with baking paper. Spread the sesame seeds out on the tray and toast in the oven for 10 minutes. Leave the oven on at the same temperature after removing the seeds.

6. Cut 2 large pieces of baking paper to fit a large baking tray, then set aside.

7. Combine the liquid glucose, sugar, butter and salt in a small saucepan and place over low heat. Stir gently until the butter melts, then increase the heat and bring the mixture to a boil. Remove the pan from the heat and add the sesame seeds by lifting the baking paper and tipping the seeds straight into the syrup. Stir through to combine.

8. Place one of the sheets of baking paper on a heatproof work surface and, taking care as it will be very hot, pour the sesame caramel onto the centre of the baking paper. Cover with the other sheet of baking paper, then use a rolling pin to spread and flatten the sesame caramel to about 2 mm thick.

9. Slide the paper and caramel onto the large baking tray, then slowly peel off the top sheet of baking paper. Bake for 15–20 minutes until golden brown. Remove from the oven and set aside to cool completely until the brittle hardens.

10. To make the buttercream, combine the butter and icing sugar in the bowl of an electric mixer fitted with the paddle attachment and beat on low speed for about 1 minute, then increase the speed to medium–high and continue beating for about 2 minutes, until light and fluffy. Add the tahini and salt, then beat for another minute, until fully combined and smooth.

11. When you are ready to assemble, place one of the cakes on a serving plate and spread half the tahini buttercream evenly over the top. Stack the second cake on top and spread the remaining buttercream over, keeping it loose and wavy. Just before serving, break up pieces of the sesame brittle and press them gently onto the buttercream. Place the extra sesame brittle in a small bowl to serve alongside the cake.

Preparation and Serving Tips:

Use the best tahini you can find, and remember to stir the jar well before using.

Liquid glucose can be bought from large supermarkets or online.

The sesame brittle can be made ahead and stored in an airtight container. This recipe makes more brittle than is needed for the cake, so serve the extra alongside the cake, or keep it in an airtight container for snacking. In theory, it will last up to a week, but trust me, it will be gone long before that. If you don't want to make the sesame brittle, buy the commercial type, or leave it out altogether.`
  },
  {
    id: 335,
    title: "Celebration Cake",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "12–16",
    time: "2 hrs 30 mins plus chilling",
    category: "Cakes",
    ingredients: [
      "Sponge:",
      "6 large eggs, separated",
      "230 g caster sugar, plus 50 g extra",
      "100 ml sunflower oil",
      "180 ml champagne (or sparkling wine such as prosecco)",
      "1 teaspoon vanilla extract",
      "½ teaspoon fine sea salt",
      "225 g self-raising flour",
      "1¼ teaspoon cream of tartar",
      "Filling:",
      "6 egg yolks (freeze the egg whites for another recipe)",
      "110 g caster sugar",
      "190 ml champagne (or sparkling wine such as prosecco)",
      "350 g blackcurrant jam",
      "220 ml pure (double) cream",
      "Blackcurrant icing:",
      "150 g unsalted butter, at room temperature",
      "300 g icing sugar, sifted",
      "1 teaspoon vanilla extract",
      "pinch of fine sea salt",
      "30 ml (double) cream",
      "To finish (optional):",
      "fresh blackcurrants (or other berries) and blackcurrant or mint leaves, to garnish"
    ],
    method: `1. Preheat the oven to 160°C fan-forced. Line the base of two deep 20 cm round cake tins with baking paper – do not line or grease the sides.

2. To make the sponge, place the 6 egg yolks and 230 g of sugar in a large mixing bowl and use a hand-held whisk to mix together until light and creamy. Stir in the oil, champagne, vanilla and salt, then sift in the flour and whisk gently to combine.

3. Place the 6 egg whites in the bowl of an electric mixer fitted with the whisk attachment and whisk on medium–high speed until frothy, about 30 seconds, then add the cream of tartar. Whisk for about 1 minute, until soft peaks form, then, still on medium–high speed, drizzle in the extra 50 g of sugar. When all the sugar has been added, increase the speed to high and beat until firm peaks form, about 1 minute.

4. Transfer about one-third of the egg white mixture into the champagne batter and fold through gently with a large whisk until almost incorporated. Fold in the remaining egg whites, using a light hand to avoid deflating the batter too much, but ensuring the egg whites are fully blended into the batter.

5. Scrape the batter into the two prepared tins (about 560 g each) then, one at a time, drop the tins onto the kitchen bench from about a 20 cm height to break the large air bubbles. Bake for about 40 minutes or until a skewer inserted into the middle of the cakes comes out clean.

6. When the cakes come out of the oven, immediately drop the tins twice on the heatproof work surface from about a 20 cm height – this feels counterintuitive, I know, but it helps to prevent the cakes from sinking in the middle. Place the cakes on a wire rack to cool completely in their tins.

7. While the cakes are in the oven, make the champagne cream filling. Start by making a champagne sabayon: place the egg yolks, sugar and champagne in a medium heatproof bowl and whisk until combined. Set the bowl over a saucepan of gently simmering water, making sure the base of the bowl is not touching the water. Whisk the mixture continually in a figure-8 pattern, making sure the whisk is always in contact with the base and sides of the bowl. When the mixture thickens, after around 5–7 minutes, remove the bowl from the heat but keep whisking (ideally, over a bowl of ice) for another 2 minutes, then whisk occasionally until the mixture is cool. Scrape the mix into a container and refrigerate until cold – it will be whipped with cream before assembling.

8. Meanwhile, put the blackcurrant jam in a small saucepan over low heat. Stir regularly until warm, then remove from the heat. Pass the jam through a fine-mesh sieve into a small bowl, pressing firmly to extract as much jam as possible. Discard the solids. This will leave you with approximately 250 g of sieved jam, although it may be a little more depending on the jam. Set aside 50 g of the sieved jam in another small bowl for the blackcurrant icing. The larger quantity will be used to spread on the cake layers.

9. When the cakes are completely cool and ready to be assembled, finish making the champagne cream filling. Place the 220 ml of cream in the bowl of an electric mixer fitted with the whisk attachment and beat on medium–high speed until soft waves form. Remove the cold champagne sabayon from the fridge and add it into the whipped cream. Mix on low speed until smooth, thick and combined, then place in the fridge.

10. Run a thin, flexible knife or a long metal spatula around the sides of the tins, pressing as close as possible to avoid tearing the cakes. Turn the cakes out and slice them in half horizontally, so that you have four equal round cakes.

11. To assemble, place one of the sponge circles on a serving plate or cake stand. Spread one-third (60 g) of the sieved blackcurrant jam evenly over the cake, then spread 165 g of the champagne cream evenly on top. Place another sponge neatly on top and repeat with the same amount of jam and cream. Continue layering with the remaining two cake circles, ending with exposed sponge on the top layer (without jam or champagne cream). Wrap the whole cake in plastic wrap and refrigerate for at least 2 hours or overnight.

12. When the cake has had its time in the fridge, make the blackcurrant icing. Place the butter and icing sugar in the bowl of an electric mixer fitted with the paddle attachment and beat on medium speed for about 2 minutes, until smooth and creamy. Add the vanilla, salt and cream, then beat on medium–high speed for another 2 minutes, until light and creamy. Finally, add the reserved 50 g of sieved blackcurrant jam and beat on low just to combine.

13. Remove the cake from the fridge and run a spatula around the sides to tidy it up before spreading the blackcurrant icing over the top and sides of the cake. Refrigerate for at least 2 hours or overnight. Garnish with blackcurrants or berries and blackcurrant or mint leaves (optional) before serving.

Preparation and Serving Tips:

Strawberry is a great substitute for blackcurrant in this cake. Indeed, I suspect a strawberry and champagne pairing might be many people's preference. Simply substitute strawberry jam for the blackcurrant variety. Just make sure to sieve the jam to remove the seeds – this will make it easier to apply onto the delicate sponge layers.

All the elements can be prepared a day ahead, and the assembled cake will slice more neatly if it has been refrigerated for at least 2 hours to help the layers meld together.`
  },
  {
    id: 336,
    title: "Italian Breakfast Cake with Olive Oil & Polenta",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "8",
    time: "1 hr 10 mins",
    category: "Cakes",
    ingredients: [
      "10 g butter, softened, for brushing",
      "200 g plain flour, plus a little extra for dusting",
      "100 g polenta",
      "1½ teaspoons baking powder",
      "¼ teaspoon fine sea salt",
      "200 g caster sugar",
      "finely grated zest of 1 large orange",
      "seeds from ½ vanilla bean",
      "3 eggs, plus 2 egg whites",
      "100 ml light olive oil",
      "250 ml thickened (double) cream",
      "marmalade and yoghurt, to serve"
    ],
    method: `1. Brush the inside of a 23 cm bundt tin with the softened butter, then sprinkle with the extra flour and rotate to coat the whole inner surface. Turn the tin upside down over the sink or a bin and tap to remove the excess flour, then place the tin in the fridge until ready to bake.

2. Preheat the oven to 170°C fan-forced.

3. Sift the flour, polenta, baking powder and salt into a bowl and set aside for now.

4. Place the sugar, orange zest and vanilla seeds into the bowl of an electric mixer and rub together firmly between your thumb and fingers. After a couple of minutes, the sugar will be very fragrant and be tinged orange. Add the eggs and egg whites and beat with the whisk attachment on medium–high speed until light and frothy, about 3–4 minutes. Gradually add the oil, then the cream and mix until well combined. Reduce the speed to low and add the sifted dry ingredients in a few batches, mixing just until combined.

5. Scrape the batter into the prepared tin and bake for about 50 minutes, or until a skewer inserted into the cake comes out clean.

6. Allow to cool for about 20 minutes before turning the cake out onto a plate. If not eating for several hours, invert the cake but leave the tin on top to keep it from drying out.

7. Serve sliced with marmalade and yoghurt.`
  },
  {
    id: 337,
    title: "Favourite Orange Cake",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "8–10",
    time: "2 hrs 30 mins",
    category: "Cakes",
    ingredients: [
      "2 medium oranges, about 170 g each",
      "330 g plain flour",
      "2 teaspoons baking powder",
      "¼ teaspoon bicarbonate of soda",
      "¼ teaspoon fine sea salt",
      "170 g unsalted butter, cut into roughly 6 pieces, then left at room temperature",
      "330 g caster sugar",
      "3 large eggs, at room temperature",
      "170 ml full-cream milk",
      "Icing:",
      "60 g unsalted butter, cut into roughly 4 pieces, then left at room temperature",
      "180 g icing sugar, sifted",
      "finely grated zest of 1 orange",
      "20 ml full-cream milk",
      "½ teaspoon vanilla extract"
    ],
    method: `1. Put the oranges in a small saucepan (for which you have a lid) and cover with cold water. Place the pan over medium–high heat and when it comes to a boil, reduce the heat to low and partially cover with the lid. Simmer gently for about 1 hour, until the oranges are completely soft. Use a small knife with a sharp point to check; it should penetrate the orange without resistance.

2. With a slotted spoon, lift out the oranges (discard the water) and place on a plate. When cool enough to handle, cut the oranges into roughly 8 pieces and place in a food processor, along with any juice. Process to a fine purée, then measure out 250 g and scrape into a small bowl. The remainder will not be used and can be frozen for another use (it is uncommonly good in a carrot cake, for example).

3. Preheat the oven to 175°C fan-forced and line the base and sides of a 20 cm round cake tin with baking paper.

4. Sift the flour, baking powder, bicarbonate of soda and salt into a medium bowl.

5. Combine the butter and sugar in the bowl of an electric mixer fitted with the paddle attachment and beat on medium speed for 2–3 minutes, until fully combined and pale but not quite fluffy. It won't be entirely creamy, as there is proportionally more sugar than butter.

6. Scrape down the sides of the bowl, then add the eggs, one at a time, beating well between each addition. Add the orange purée and mix on low speed just until combined, then add one-third of the flour mix, followed by half the milk. Keeping the mixer on low speed, mix for a few seconds, then repeat with another third of the flour mix and the remaining milk. Remove the bowl from the mixer and fold through the remaining third of the flour mix with a rubber spatula.

7. Scrape the batter into the prepared cake tin and bake for about 70 minutes, or until a skewer inserted into the middle of the cake comes out clean. Place on a wire rack to cool for about 20 minutes, then turn the cake out to cool completely.

8. For the icing, combine the butter, icing sugar and orange zest in the bowl of the electric mixer fitted with the paddle attachment. Beat on low speed for 30 seconds to combine, then increase to medium speed and beat for about 3 minutes. Return the speed to low, add the milk and vanilla, then increase the speed to high and beat for another 3 minutes until light and fluffy.

9. Transfer the cooled cake to a serving plate, spread the icing thickly on top and serve.

Preparation Tips:

Choose oranges that are heavy for their size and with relatively thin skin – they're less likely to be full of the white bitter pith. Boiling the whole oranges tempers the bitterness without diluting the flavour. They take about an hour to soften, but do so largely unattended.

The purée can be prepared up to 2 days ahead and kept refrigerated until needed.`
  },
  {
    id: 338,
    title: "Kopi Cakes with Peanut Honeycomb",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "Makes 1 loaf or 8 mini loaves",
    time: "1 hr 15 mins",
    category: "Cakes",
    ingredients: [
      "Cake:",
      "180 g self-raising flour",
      "1 teaspoon ground cinnamon",
      "¼ teaspoon fine sea salt",
      "180 g unsalted butter, cut into roughly 6 pieces, then left at room temperature",
      "100 g caster sugar",
      "80 g soft dark brown sugar",
      "3 large eggs, at room temperature",
      "10 g instant coffee powder, dissolved in 20 ml water from a recently boiled kettle",
      "Icing:",
      "1 tablespoon instant coffee powder",
      "2 teaspoons boiling water",
      "130 g unsalted butter, cut into roughly 4–5 pieces, then left at room temperature",
      "200 g condensed milk",
      "pinch of fine sea salt",
      "Peanut honeycomb (optional):",
      "70 g caster sugar",
      "30 g golden syrup or honey",
      "1 tablespoon water",
      "70 g roasted peanuts",
      "pinch of fine sea salt",
      "¼ teaspoon bicarbonate of soda"
    ],
    method: `1. Grease and line the base and sides of 8 mini loaf tins (approximately 7 x 4 x 4 cm deep) or 1 standard loaf tin (approximately 1 kg capacity, roughly 20 x 10 cm) with baking paper.

2. Preheat the oven to 160°C fan-forced.

3. To make the cake, sift the flour, cinnamon and salt into a medium bowl and set aside. Place the butter and sugars in the bowl of an electric mixer fitted with the paddle attachment and beat on medium–high speed until light and creamy – about 2 minutes.

4. Reduce the speed to medium and add the eggs one at a time, beating well and scraping down the base and sides of the bowl after each addition. The mixture will look curdled at this stage, but don't worry – it will come together at the end. Add the sifted dry ingredients and the coffee, then mix on medium–low speed just until it is combined.

5. Scrape the batter into the prepared tins and bake for about 25 minutes (50–55 minutes for the larger loaf tin) – a skewer inserted into the middle of the cake should come out clean. Place the tins on a wire rack and allow to cool for about 15 minutes before turning the cakes out to cool completely.

6. While the cakes are in the oven, make the icing. Place the coffee in a small bowl and pour the boiling water over. Stir well to combine, then set aside to cool to room temperature. Place the butter in the bowl of an electric mixer fitted with the whisk attachment and whisk on medium–high speed for about 1 minute, until the butter is light and creamy. Reduce the speed to medium and very slowly drizzle in the condensed milk, stopping the mixer to scrape the base and sides of the bowl from time to time. Add the coffee, 1 teaspoon at a time, ensuring each addition is combined before adding the next. Add the salt and whisk for a further minute or until the icing is soft and silky. Set aside in a cool place until ready to assemble. If it is a hot day, refrigerate for 30 minutes before using. If the icing is in the fridge for longer and firms up, you may need to re-whip it.

7. To make the peanut honeycomb, if using, line a baking tray with baking paper. Combine the caster sugar, golden syrup (or honey) and water in a small saucepan. Place over low heat, stirring until the sugar has dissolved. Without stirring, bring to a low simmer and cook until the mixture has just turned golden brown and reached 149°C (hard crack stage) on a candy thermometer (about 3–5 minutes). Add the peanuts and salt, stir to combine, then quickly stir in the bicarbonate of soda. When it foams up, pour the honeycomb onto the lined baking tray, then set it aside to cool completely.

8. When you are ready to serve, break the honeycomb into smaller pieces and place it in a ziplock bag. Roughly bash the bag a few times with a rolling pin to lightly crush the honeycomb. Spread (or pipe) the icing thickly on top of the little loaves, then sprinkle with the peanut honeycomb. Serve at room temperature.

Preparation Tip:

The peanut honeycomb is gilding the lily somewhat, so don't feel you have to make it, but for textural crunch, it adds another dimension to the cake. It can be made in advance and stored in an airtight container for up to 2 days.`
  },
  {
    id: 339,
    title: "Roasted Vegetable 'Pasties' with Kimchi & Cheddar",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "Makes 16 small pasties",
    time: "2 hrs plus chilling",
    category: "Baking",
    ingredients: [
      "Pastry:",
      "360 g plain flour, plus extra for dusting",
      "140 g plain wholemeal flour",
      "1 teaspoon fine sea salt",
      "½ teaspoon freshly cracked black pepper",
      "300 g unsalted butter, fridge-cold, cut into ¾ cm cubes",
      "60 ml water, ice-cold",
      "60 ml full-cream milk, fridge-cold",
      "2 teaspoons lemon juice or vinegar",
      "Filling:",
      "400 g kabocha squash or pumpkin (squash), peeled and cut into 1½ cm pieces",
      "250 g parsnips, peeled and cut into 1½ cm pieces",
      "150 g celery (2 large ribs), cut into 1½ cm pieces",
      "50 ml extra virgin olive oil",
      "1½ teaspoons fine sea salt",
      "½ teaspoon freshly cracked black pepper",
      "1 small onion, peeled and finely diced",
      "1 small leek, trimmed, halved lengthways and sliced thinly",
      "2 teaspoons gochugaru (optional; see Preparation tip)",
      "150 g of your favourite kimchi, roughly chopped",
      "200 g mature cheddar cheese, coarsely grated",
      "15 g flat-leaf parsley leaves, roughly chopped",
      "To finish:",
      "1 egg, for egg wash",
      "a pinch of fine sea salt"
    ],
    method: `1. Begin by making the pastry. Place the flours, salt and pepper in the bowl of a food processor and pulse to combine. Add the butter and pulse until the butter is distributed through the flour and the mixture looks crumbly. Combine the cold water, milk and lemon juice or vinegar and drizzle this over the flour mix, then pulse until the pastry looks like it's just about to come together. At this point, stop and tip the mix out onto a clean work surface. Gather the pieces and press together until the dough forms one craggy piece, then knead gently for just a few moments until smooth. Divide the dough into 2 roughly equal pieces, then wrap each piece loosely in plastic wrap or wax paper. Press gently to form 2 flattish discs and refrigerate for at least 1 hour and up to 2 days.

2. To make the vegetable filling, preheat the oven to 165°C fan-forced.

3. In a mixing bowl, toss the squash, parsnips and celery with 30 ml of the oil, 1 teaspoon of the salt and ¼ teaspoon of the pepper, then spread the vegetables on a large baking tray in a single layer. Roast for 50 minutes, turning the vegetables occasionally, until they are tender but have not taken on too much colour.

4. While the vegetables are roasting, heat the remaining 20 ml of olive oil in a sauté pan and cook the onion and leek over medium–low heat, seasoning with the remaining ½ teaspoon of salt and ¼ teaspoon of black pepper. Cook, stirring regularly, for 8–10 minutes, until they soften but haven't taken on too much colour. Add the gochugaru (if using) and cook for 1 minute, then transfer to a large mixing bowl.

5. When the roasted vegetables have had their time in the oven, transfer them to the bowl with the onion and leek. Add the kimchi, cheese and parsley, then toss everything gently to combine. The pasty filling can be used once cooled, or keep it refrigerated for up to 2 days.

6. When you are ready to make the pasties, line 2 baking trays with baking paper. To prepare the egg wash, place the egg in a small bowl, add a pinch of salt and whisk lightly with a fork.

7. Remove one of the pastry discs from the fridge and allow it to soften a little – for about 15 minutes – before unwrapping onto a lightly floured work surface. Flour the rolling pin lightly as well, then tap it firmly all over the pastry to soften it a little further, so it is less likely to crack. As the pastry becomes more malleable, roll it out to a thickness of around 3 mm then, using a side plate or a saucepan approximately 12 cm in diameter as a template, cut out 5 or 6 circles. Re-roll the offcuts, flouring the bench lightly as you go, and cut out another 2 or 3 circles. You should have 8 altogether. If you didn't manage to get 8, re-roll the offcuts once more.

8. Place a heaped tablespoon of filling (about 45 g) onto the centre of each pastry circle, leaving a clear border all around. Brush the borders with the egg wash then, working one at a time, gather the sides up and over the filling to form a half-moon shape and press firmly to seal the edges. Crimp the edges in any style you please, then transfer to one of the lined baking trays. Brush the pasties evenly with the egg wash, then place in the fridge to chill. Repeat with the remaining pastry disc to make 8 more pasties. The pasties may be frozen for up to 2 months at this stage.

9. When ready to bake, preheat the oven to 180°C fan-forced. Bake the pasties for 30–35 minutes until crisp and golden. Allow the pasties to cool on the tray for a few minutes before transferring onto a wire rack to cool further. The pasties are best eaten when they are warm.

Preparation Tips:

Both the filling and pastry can be made up to 2 days ahead, and assembled on the day of serving. The pasties freeze well if 16 seems too many for 1 day.

Gochugaru is a coarsely ground Korean red pepper with a smoky, sweet and moderately spicy flavour. Substitute with paprika and a pinch of cayenne.`
  },
  {
    id: 340,
    title: "Lemon Ricotta Cheesecake",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "10–12",
    time: "1 hr 30 mins plus chilling",
    category: "Dessert",
    ingredients: [
      "Base:",
      "110 g plain flour",
      "100 g ground almonds",
      "40 g caster sugar",
      "40 g soft light brown sugar",
      "1 teaspoon baking powder",
      "¼ teaspoon fine sea salt",
      "65 g unsalted butter, at room temperature, diced",
      "Cheesecake:",
      "200 g caster sugar",
      "finely grated zest of 2 lemons",
      "450 g cream cheese, chopped into chunks if firm",
      "150 g ricotta cheese",
      "25 g potato (or plain) flour",
      "¼ teaspoon fine sea salt",
      "4 large eggs, separated",
      "50 ml lemon juice",
      "a drop or 2 of Boyajian lemon oil (optional but recommended; see Preparation tip)",
      "150 g pure (double) cream, cold",
      "To finish:",
      "crème fraîche and raspberries, to serve"
    ],
    method: `1. Preheat the oven to 190°C fan-forced and line the base and sides of a 23 cm round cake tin with a removable base with baking paper.

2. To make the cheesecake base, place the flour, ground almonds, sugars, baking powder and salt in the bowl of a food processor and pulse a few times to aerate and combine. Add the butter and pulse until the mix looks like fine crumbs. Tip the crumbs into the base of the prepared cake tin, then use the back of a spoon to spread into an even layer. Press the crumbs firmly to form an even base, using the spoon to smooth it out further if necessary. Bake for 15 minutes, then remove it from the oven and set aside to cool. Leave the oven on at the same temperature, ready to bake the cheesecake.

3. To make the cheesecake, place 150 g of the sugar and the lemon zest in the food processor and process for about 15 seconds. Add the cream cheese, ricotta, flour and salt and process until smooth, then add the egg yolks. Process for a few seconds to combine, then add the lemon juice and lemon oil if you have it. Process briefly to a smooth, runny mix, then pour into a large mixing bowl and set aside for now.

4. Without washing the bowl of the food processor, add the cream. Process until soft waves form, about 45 seconds, then scrape it into the bowl with the cream cheese mix. Using a hand whisk, whisk gently until just combined, then set aside.

5. Place the egg whites in the bowl of an electric mixer fitted with the whisk attachment and beat on medium–high speed until white and foamy. Drizzle in the remaining 50 g of sugar and continue to beat until soft peaks form. Add half of the whipped egg whites into the bowl with the cream cheese mixture and fold through with the hand whisk until almost combined, then repeat with the remaining egg whites, folding through until fully combined. Scrape the mix into the cooled cheesecake base and give the tin a couple of raps on the kitchen bench to dispel some air bubbles.

6. Bake for 10 minutes then, without opening the oven door, lower the oven temperature to 150°C fan-forced. Bake for another 50 minutes, then switch the oven off, leaving the cheesecake in the oven for another hour or so. Remove from the oven and, when completely cooled, cover and refrigerate for at least 4 hours and up to 3 days.

7. When ready to serve, remove the ring from the cake tin and peel away the baking paper, then transfer the cheesecake onto a serving plate. Top with crème fraîche and raspberries. Slice the cheesecake with a hot knife (dip the knife in hot water, then wipe dry) before serving.

Preparation Tip:

A drop of Boyajian lemon oil adds a beautiful fragrance to this cheesecake. It's expensive, but lasts for a long time if kept in the fridge.`
  },
  {
    id: 341,
    title: "Fruit & Nut Biscotti with Orange & Fennel",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "Makes about 30",
    time: "1 hr 20 mins",
    category: "Baking",
    ingredients: [
      "240 g plain flour",
      "100 g caster sugar",
      "1 teaspoon baking powder",
      "½ teaspoon fine sea salt",
      "finely grated zest of 1 orange",
      "3 teaspoons fennel seeds, toasted and lightly crushed",
      "50 g unsalted butter, softened",
      "2 large eggs, lightly beaten",
      "1 teaspoon vanilla extract",
      "40 g pistachios, raw, shelled and unsalted",
      "120 g roasted whole almonds (preferably with skin on), roughly chopped",
      "80 g dried apricots, roughly chopped",
      "60 g dried blueberries or cranberries",
      "50 g currants",
      "200 g white chocolate, roughly chopped, for coating"
    ],
    method: `1. Line the base and sides of a 30 x 20 cm baking tin with baking paper, allowing a generous overhang on all sides to help lift the biscotti out once baked.

2. Preheat the oven to 175°C fan-forced.

3. Sift the flour, sugar, baking powder and salt into a large bowl. Stir in the orange zest and crushed fennel seeds, then add the softened butter. Rub the butter between your fingers to incorporate it into the flour until the mixture looks slightly sandy.

4. Whisk the eggs and vanilla in a small bowl, then add this to the flour mix. Use a large spatula to mix until it is a craggy dough, then add the pistachios, almonds, apricots, blueberries (or cranberries) and currants. Mix and knead gently to bring together, forming a heavy, tacky dough.

5. Transfer the dough to the prepared baking tin. Using a spatula, press the dough into an even layer as best you can, then, with a damp hand, pat the dough with your palm to even it further.

6. Bake for about 30 minutes, until the top is golden brown all over. Remove the tin from the oven and allow it to rest for about 10 minutes, until just cool enough to handle. Meanwhile, reduce the oven temperature to 150°C fan-forced.

7. Using the overhanging baking paper as a handle, lift the slab of biscotti out of the tin and place it on a cutting board. Cut the biscotti into fingers roughly 2 cm wide x 10 cm long... the best way to do this is to firstly cut the slab in half to get two rectangular pieces measuring 30 x 10 cm. Using a big sharp knife and pressing down on the biscotti rather than using a sawing motion, cut parallel to the short side into 2 cm wide fingers. You will have 15 fingers per rectangle, though it's common for a few pieces at the ends to break or crumble.

8. Arrange the biscotti fingers over 2 large baking trays spaced a few centimetres apart, then place the trays into the oven. Bake for about 20 minutes – the biscotti should take on just a little colour during that time and be firm in the middle. Remove from the oven and cool completely.

9. When the biscotti have cooled, melt the white chocolate in a small heatproof bowl over a small saucepan of barely simmering water. Stir gently until melted, then remove from the heat.

10. Line a large baking tray with baking paper. Dip one side of each biscotti into the melted chocolate, then use a small spatula to even out the chocolate. Place on the lined baking tray and leave in a cool place for the chocolate to set firmly before storing in an airtight container.

Preparation Tips:

Unlike regular biscotti, the method of smooshing the sticky dough into a baking tin for the first bake is easy and unfussy. Once baked a second time, the biscotti will keep in an airtight container for a week.

Don't forgo the white chocolate, even if you think it's a bit naff. It goes so well, and adds a note of luxury to this down-homey but special treat.`
  },
  {
    id: 342,
    title: "'Iced VoVo'™ Mini Cakes",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "Makes 12",
    time: "1 hr 30 mins",
    category: "Cakes",
    ingredients: [
      "Cakes:",
      "180 g unsalted butter, soft but not oily, cut into roughly 6 cubes, plus extra 15 g for greasing",
      "180 g plain flour, plus extra for dusting",
      "180 g caster sugar",
      "50 g ground almonds",
      "1½ teaspoons baking powder",
      "¼ teaspoon fine sea salt",
      "3 large eggs, at room temperature",
      "50 ml full-cream milk, at room temperature",
      "2 teaspoons sunflower or other neutral oil",
      "1 teaspoon vanilla extract",
      "Jam:",
      "350 g sour cherry (or other red) jam",
      "1 tablespoon water",
      "Mascarpone cream:",
      "100 g mascarpone",
      "100 g thickened (double) cream",
      "50 g icing sugar, sifted",
      "To finish:",
      "60 g desiccated coconut",
      "12 fresh cherries"
    ],
    method: `1. Preheat the oven to 170°C fan-forced. Brush 12 dariole moulds or a 12-hole muffin tin with the extra softened butter. Sprinkle a little of the extra flour in each mould or muffin hole, then rotate to ensure the base and sides are floured. Turn it upside down over a sink or bin and tap to remove the excess flour.

2. To make the cake batter, sift the flour, sugar, ground almonds, baking powder and salt into the bowl of an electric mixer fitted with the paddle attachment, then add the butter. Beat on low speed for 1 minute, until the mixture resembles large wet crumbs.

3. Place the eggs, milk, oil and vanilla extract in a medium bowl or jug and whisk with a fork to combine. With the mixer on low speed, add the egg mixture to the bowl and beat on low speed for 30 seconds, then increase the speed to medium–high and beat for about 1 minute, until the batter is smooth and light. Divide the batter evenly between the moulds or muffin holes, about 65 g each, then bake on the middle rack of the oven (if using dariole moulds, place them on a baking tray) for 20 minutes, or until a skewer inserted into one of the cakes comes out clean.

4. Allow the cakes to cool for 10 minutes before loosening the edges with a small palette knife. Place a sheet of baking paper on top of the muffin tin, then place a wire rack on top and invert to release the cakes. If the cakes were baked in individual moulds, invert and release the cakes one at a time onto a baking tray lined with baking paper. Set aside for the cakes to cool completely. Trim to level the cakes if they have formed a dome (see Preparation tip).

5. Meanwhile, combine 250 g of the jam and the water in a small saucepan. Place over medium heat until the jam is warm and loosened. Using a sieve, strain the jam into a heatproof bowl and set aside to cool completely.

6. To prepare the mascarpone cream, place the mascarpone, cream and icing sugar in the bowl of an electric mixer fitted with the whisk attachment. Whisk on low speed until combined (around 1 minute), scrape down the bowl, then increase the speed to medium and whip for around 2 minutes, until peaks form. Scrape the mascarpone cream into a piping bag fitted with a 1½ cm nozzle and refrigerate until needed.

7. To assemble, place the coconut in a small bowl. Brush the sides of each cake with the cooled jam, then, working one at a time, roll the cakes in the coconut so that the sides brushed with jam are covered in the coconut.

8. Place the cakes on a serving plate and pipe a ring of mascarpone cream around the top of each sponge. Fill the space created by the ring with about 1 teaspoon of the remaining jam, then place a cherry on top.

Preparation Tips:

If the cakes have domed in the centre during baking, level the tops (which will become the base when they are inverted) so the cakes sit stably on the serving plate.

If you don't have a piping bag to pipe the mascarpone cream around the edges of the cakes, use a ziplock bag and snip one of the ends to create a hole for piping.`
  },
  {
    id: 343,
    title: "Anzac Cake",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "8",
    time: "1 hr 15 mins",
    category: "Cakes",
    ingredients: [
      "Cake:",
      "100 g rolled oats",
      "200 ml coconut milk (see Preparation tip)",
      "170 g plain flour",
      "1¼ teaspoons baking powder",
      "¼ teaspoon bicarbonate of soda",
      "¼ teaspoon fine sea salt",
      "120 g unsalted butter, at room temperature, plus extra for greasing",
      "100 g soft light or dark brown sugar",
      "100 g golden syrup",
      "2 large eggs, at room temperature",
      "Topping:",
      "75 g unsalted butter",
      "95 g soft light brown sugar",
      "95 g dried shredded coconut",
      "60 ml thickened or pure (double) cream",
      "¼ teaspoon fine sea salt",
      "To finish:",
      "icing sugar, for dusting",
      "whipped cream, to serve"
    ],
    method: `1. Preheat the oven to 175°C fan-forced. Grease a 20 x 10 cm loaf tin (1 kg capacity), then line with baking paper, leaving some overhang to lift the cake out once baked.

2. Place the oats in a food processor and pulse a few times. Transfer to a bowl with the coconut milk, stir to combine, then set aside to soak.

3. Sift the flour, baking powder, bicarbonate of soda and salt into a bowl and set aside.

4. Combine the butter, brown sugar and golden syrup in the bowl of an electric mixer fitted with the paddle attachment and mix on medium–high for about 2 minutes, until creamy. Add the eggs, one at a time, beating well after each addition. Scrape down the sides of the bowl, then add the soaked oats and liquid. Beat on low speed until just combined, then add the sifted dry ingredients. Mix for a few seconds, then fold them in by hand using a flexible spatula until combined. Scrape the batter into the prepared tin.

5. Place the tin on a baking tray, then bake for 45–50 minutes, or until a skewer inserted into the cake comes out clean.

6. Meanwhile, place all the topping ingredients in a saucepan and stir over low heat until the butter is melted. Spoon the topping mixture evenly over the surface of the cake when it comes out of the oven, then pop back into the oven for 15 minutes until golden brown.

7. Cool in the tin for 15 minutes before lifting out onto a wire rack to cool completely. Sift some icing sugar over and serve with whipped cream.

Preparation and Serving Tips:

Coconut milk from a tin, rather than the kind sold in a carton, will yield a richer, more fragrant crumb.

The cake needs no adornment except for a light dusting of icing sugar and perhaps a sprig of rosemary in the centre.`
  },
  {
    id: 344,
    title: "Apple Cakes with Ginger Glaze",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "Makes 8 mini cakes or 1 large cake",
    time: "1 hr 20 mins",
    category: "Cakes",
    ingredients: [
      "Apples:",
      "4 large apples, preferably 2 Granny Smith and 2 Pink Lady",
      "50 g caster sugar",
      "30 ml apple cider vinegar",
      "¼ teaspoon ground cinnamon",
      "⅛ teaspoon fine sea salt",
      "20 g unsalted butter, plus extra, softened, for brushing",
      "Cake:",
      "225 g plain flour, plus extra for dusting",
      "1 teaspoon ground ginger",
      "1 teaspoon ground cinnamon",
      "1½ teaspoons baking powder",
      "½ teaspoon bicarbonate of soda",
      "¼ teaspoon fine sea salt",
      "160 g caster sugar",
      "zest of 1 large lemon (reserve juice for the glaze)",
      "2 large eggs",
      "100 g sour cream",
      "150 ml light olive (or sunflower) oil",
      "1 teaspoon vanilla extract",
      "Glaze:",
      "120 g icing sugar, sifted",
      "½ teaspoon ground ginger",
      "1–2 tablespoons lemon juice"
    ],
    method: `1. Peel and core the apples, then cut into roughly 1 cm dice – you should have about 500 g in total. Place the apples, sugar, cider vinegar, cinnamon and salt into a medium bowl and toss to combine. Allow to macerate at room temperature for about 20 minutes (and up to 1 hour), until the apples have softened a little and released their juices.

2. Meanwhile, grease 8 mini bundt tins (see Preparation tip) with the extra softened butter, then sprinkle each with some flour and rotate to cover the entire tin. Turn the tins upside down over the sink or a bin and tap to remove the excess flour, then set aside in a cool place.

3. When the apples have had their macerating time and have exuded their juices, place a large, wide (preferably non-stick) sauté pan over medium–high heat and add the butter and the apples, along with the juices. Cook, tossing regularly, for about 8 minutes, until the juices evaporate and the apples are beginning to soften and take on some colour. Remove from the heat and set aside to cool to room temperature.

4. Preheat the oven to 165°C fan-forced.

5. To make the cake batter, sift the flour, ginger, cinnamon, baking powder, bicarbonate of soda and salt into a medium mixing bowl and set aside.

6. Combine the sugar and lemon zest in a large mixing bowl and rub together firmly between your thumb and fingers for a few minutes to release the fragrant oils. Add the eggs and whisk together until smooth, then add the sour cream, oil and vanilla. Whisk until thoroughly combined, then add the cooled apple mix and stir gently to combine. Add the sifted dry ingredients and fold everything together with a large flexible spatula until just combined.

7. Using a large spoon, divide the batter evenly between the prepared bundt tins (about 130 g each), then place them on a baking tray. Bake for 15–17 minutes or until a skewer inserted in the middle comes out clean. Let the cakes sit on a wire rack for 10 minutes to cool slightly before turning them out onto a tray lined with baking paper.

8. While the cakes are cooling, combine all the ingredients for the glaze in a small bowl and whisk until smooth. The glaze should be thick but still able to run off a spoon. When the cakes are just barely warm, drizzle the glaze over the top – it should spread itself out evenly, then begin to set into a thin, crusty icing after a few minutes.

Preparation Tip:

Instead of 8 mini bundt cakes, the recipe can be used to bake 1 large bundt cake (same temperature, but bake for 40–45 minutes) or a round 20 cm cake (same temperature, but bake for 55–60 minutes). The bundt has a shorter oven time because the central tube of the tin helps to conduct heat, meaning it bakes faster.`
  },
  {
    id: 345,
    title: "Perfect Vanilla Cupcakes",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "Makes 12",
    time: "1 hr",
    category: "Cakes",
    ingredients: [
      "Cupcakes:",
      "190 g plain flour",
      "½ teaspoon baking powder",
      "¼ rounded teaspoon bicarbonate of soda",
      "¼ rounded teaspoon fine sea salt",
      "2 large eggs",
      "200 g caster sugar",
      "140 g unsalted butter, very soft",
      "2 teaspoons sunflower or other neutral oil",
      "seeds from ½ vanilla bean",
      "1 teaspoon vanilla extract",
      "130 ml plain unsweetened kefir drink or buttermilk",
      "Vanilla icing:",
      "130 g unsalted butter, soft but not oily",
      "500 g icing sugar, sifted",
      "2 teaspoons vanilla extract",
      "⅛ teaspoon fine sea salt",
      "60 ml full-cream milk, at room temperature"
    ],
    method: `1. Preheat the oven to 160°C fan-forced, and line a 12-hole muffin tin with cupcake liners.

2. To make the cupcakes, first sift the flour, baking powder, bicarbonate of soda and salt into a medium bowl, and set aside for now.

3. Place the eggs and sugar in a food processor and process for 30 seconds to combine. Add the softened butter and process for about a minute, until the mixture is smooth and creamy and the butter is fully incorporated. Add the oil and vanilla (both seeds and extract) and pulse for a few seconds to combine. Now add about half of the sifted dry ingredients and half the kefir (or buttermilk). Pulse 10 times, then add the remaining flour and kefir and pulse another 10 times. Scrape the bowl down with a flexible spatula and pulse a further 10 times until the batter is smooth and creamy.

4. Spoon the batter into the 12 muffin holes, filling them about two-thirds up the sides – about 60 g per cupcake. A large latch-release ice-cream scoop is very useful here if you have one.

5. Bake the cakes for about 20 minutes, or until a skewer inserted into the middle of the cakes comes out clean. Transfer the muffin tin to a wire rack to cool for a few minutes. When cool enough to handle, remove the cupcakes and place on the rack to cool completely. Meanwhile, make the icing.

6. For the vanilla icing, place the butter and half the icing sugar in the bowl of an electric mixer fitted with the paddle attachment and beat on medium–low speed for about 1 minute, until the mixture comes together. Add the vanilla and salt, then increase the speed to medium and beat for another couple of minutes until light and creamy. Reduce the speed to low and gradually add the milk, then add the rest of the icing sugar, 1 heaped spoonful at a time, mixing well between each addition. When all the icing sugar has been added, increase the speed to medium–high and beat for another couple of minutes until light and fluffy. Cover and leave at room temperature for up to 1 day until ready to use.

7. Spread the tops of the cooled cupcakes with the icing, swirling decoratively as you please. Leave the cupcakes plain or scatter cake sprinkles on top.

Preparation and Serving Tips:

The key to success with this beautiful crumb is the consistency of the butter – it must be soft without any part of it melting. Leave the butter at room temperature on the kitchen bench overnight for best results.

Small fresh fruit like berries are delightful as a decoration, especially if making the cakes for an afternoon tea or as part of a dessert table for an event. Alternatively, scatter with sprinkles if making the cupcakes for a birthday party.`
  },
  {
    id: 346,
    title: "Napkin Cakes with Jam & White Chocolate Cream",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "Makes 12 individual cakes",
    time: "1 hr 30 mins plus chilling",
    category: "Cakes",
    ingredients: [
      "Fresh blackberry and lime jam:",
      "600 g blackberries, halved if large",
      "200 g caster sugar",
      "finely grated zest of 1 lime, plus 2 tablespoons juice",
      "White chocolate cream:",
      "100 g white chocolate buttons (or chopped into 1 cm pieces, if in a block)",
      "100 ml pure (double) cream, plus 160 ml extra",
      "Sponge cake:",
      "70 ml full-cream milk",
      "1 teaspoon vanilla bean paste",
      "4 eggs, separated",
      "50 ml sunflower oil",
      "40 g plain flour",
      "35 g cornflour",
      "¼ teaspoon fine sea salt",
      "¼ teaspoon cream of tartar",
      "70 g caster sugar",
      "To serve:",
      "icing sugar, for dusting"
    ],
    method: `1. To make the jam, put the blackberries in a medium pan and cook over low heat for about 3 minutes, to a soft pulp, pressing on the fruit as it cooks. Add the sugar and lime juice and stir over low heat until the sugar dissolves, then increase the heat to medium–high and boil rapidly for 20–25 minutes, until the setting point is reached, 105°C on a candy thermometer. Remove from the heat and stir in the lime zest, then set aside to cool completely.

2. To make the white chocolate cream, start by making a ganache: place the white chocolate in a medium bowl and set aside. Put the 100 ml cream in a small, heavy-based saucepan and place over medium–low heat. Cook until just starting to simmer, then pour the cream over the chocolate. Allow to sit for 3 minutes, for the chocolate to soften, then gently stir until melted and fully combined. Cover and refrigerate until cold – about 3 hours (and up to 3 days).

3. To make the sponge cake, preheat the oven to 160°C fan-forced.

4. Line the base of a large baking tray (approximately 40 x 33 cm) with baking paper; do not line or grease the sides.

5. Combine the milk and vanilla bean paste in a small saucepan, bring to a simmer, then set aside and cool to tepid.

6. In a large mixing bowl, whisk the egg yolks and oil together, then add the tepid vanilla milk. Use a hand whisk to combine, then sift in the flour, cornflour and salt, folding through to incorporate.

7. Place the egg whites and cream of tartar in the bowl of an electric mixer fitted with the whisk attachment and beat on medium–high speed until soft peaks form. Continue to beat while drizzling in the sugar, 1 tablespoon at a time, and keep beating for another minute or so, until firm peaks form. Using a large hand whisk, gently fold about one-third of the egg white mix into the yolk mixture, then fold in the remaining two-thirds. Swap the whisk for a large flexible spatula and gently fold until the egg white mixture is incorporated into the yolk mixture.

8. Scrape the batter evenly into the prepared baking tray, using a palette knife to gently smooth the surface. Bake for 10–12 minutes, or until the cake bounces back when lightly pressed, then transfer to a wire rack to cool for about 10 minutes.

9. To release the cake from the tin, run a small knife around the sides, then sift some icing sugar to lightly dust the top of the cake. Place a large piece of baking paper on top of the cake, then put a large cutting board on top of the tray and flip it over to release the cake. Carefully peel away the original sheet of baking paper, which will now be on top. Cut the cake into 12 even squares of 10 cm. (Depending on the size of your baking tray, you may have some offcuts or end up with fewer than 12 squares.)

10. To complete the white chocolate cream filling, place the cold white chocolate ganache in the bowl of an electric mixer fitted with the whisk attachment. Add the remaining 160 ml of cream and whip on medium–high speed until soft waves form. The cream should be firm enough to spoon onto the cakes, but do not overwhip, or it will turn grainy.

11. To assemble the little cakes, place a spoonful of the white chocolate cream in the middle of each square, top with a spoonful of the blackberry lime jam, then gently fold the sponge diagonally so that 2 points join. To serve, arrange the napkin cakes, slightly overlapping, on a serving plate and dust lightly with icing sugar.`
  },
  {
    id: 347,
    title: "Donovans Chocolate Hazelnut Bombe Alaska",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "12–16",
    time: "2 hrs plus overnight freezing",
    category: "Dessert",
    ingredients: [
      "No-churn ice cream:",
      "1 tin (400 g) condensed milk",
      "120 g hazelnut praline paste (or Nutella)",
      "30 g unsweetened cocoa powder",
      "1 teaspoon vanilla extract",
      "pinch of fine sea salt",
      "500 ml pure (double) cream",
      "Chocolate cake base:",
      "250 g caster sugar",
      "120 g dark chocolate (about 70% cocoa), roughly chopped",
      "100 g unsalted butter, cut into a few pieces",
      "200 ml water from a recently boiled kettle",
      "230 g plain flour",
      "10 g unsweetened cocoa powder",
      "¾ teaspoon bicarbonate of soda",
      "¼ teaspoon fine sea salt",
      "100 g plain unsweetened kefir drink (or buttermilk)",
      "1 egg, plus 1 egg yolk",
      "1 teaspoon vanilla extract",
      "Meringue:",
      "210 g caster sugar",
      "60 ml water",
      "140 g egg whites (from about 4 large eggs)",
      "1 teaspoon lemon juice or ½ teaspoon cream of tartar",
      "Chocolate sauce:",
      "40 g caster sugar",
      "25 g unsweetened cocoa powder",
      "pinch of flaky sea salt",
      "80 g dark chocolate (about 70% cocoa), finely chopped",
      "1 teaspoon vanilla extract",
      "200 ml pure (double) cream",
      "2 tablespoons water from a recently boiled kettle",
      "To finish:",
      "120 g roasted hazelnuts, roughly chopped, to serve (optional)"
    ],
    method: `1. Start by making the no-churn ice cream. Line a 1 litre pudding-shaped bowl with plastic wrap, making sure there is a generous overhang all around.

2. Place the condensed milk, hazelnut praline paste, cocoa powder, vanilla and salt in a large mixing bowl and use a hand whisk to mix together until fully combined. Set aside for now.

3. Put the cream in the bowl of an electric mixer fitted with the whisk attachment and beat on medium–high speed until soft waves form. Working with about one-third of the whipped cream at a time, fold into the hazelnut mixture – be gentle but thorough. The cream should remain airy and there should not be any visible white streaks.

4. Pour the mixture into the prepared bowl, smooth the top so it is even, then fold the plastic wrap over to cover. Place into the freezer until completely frozen, about 12 hours.

5. Once the ice cream has frozen, make the cake base. Preheat the oven to 160°C fan-forced. Line the base and sides of a rectangular baking tin (approximately 20 x 30 cm) with baking paper.

6. Combine the sugar, chocolate and butter in a large saucepan, pour the hot water over, then place the pan over low heat. Stir occasionally until melted and smooth, then remove from the heat. Sift the flour, cocoa powder, bicarbonate of soda and salt directly into the mixture in the pan, then use a hand whisk to combine until smooth. Add the kefir (or buttermilk), whole egg, egg yolk and vanilla and whisk until smooth. Pour the batter into the prepared baking tin and bake for 20–25 minutes, until a skewer inserted into the centre of the cake comes out clean. Remove from the oven and place on a wire rack to cool.

7. Once the cake has cooled, you are ready to assemble the ice-cream cake. Unmould the ice cream by wetting a clean tea towel under the hot tap, then wringing it out and draping it over the round surface of the bowl. After about a minute, tug gently on the plastic wrap to loosen the ice cream then, using the plastic wrap, lift the ice cream out of the bowl and invert it onto the centre of the sponge – the flat side of the ice cream should now be sitting stably on the cake. Leave the plastic wrap on. With a sharp knife, cut the cake around the ice cream (you may need to raise the plastic wrap from the edges a little to avoid it being snagged) so that the now-circular cake matches the base of the ice cream. Save the offcuts for snacking, they're delicious.

8. Now the ice-cream cake is ready to go back into the freezer. Transfer it to a serving plate (this is the plate on which you will both freeze and eventually serve the bombe) and place it in the freezer, where it will stay until you are ready to cover it with the meringue (you can do this anytime up to a week after freezing).

9. To make the syrup for the meringue, combine 150 g of the sugar with the water in a small saucepan. Place the pan over low heat and stir gently. When the sugar has dissolved, increase the heat to medium–high and bring the syrup to a boil. Do not stir the syrup once it starts to boil, but swirl the pan gently from time to time. Using a candy thermometer, boil the syrup for about 5 minutes, until it reaches 121°C ('firm ball' stage).

10. While the syrup is cooking, place the egg whites in the bowl of an electric mixer fitted with the whisk attachment. The trick here is in the timing – the whites need to be whipped to softly stable peaks at the same time as the sugar syrup reaches the right temperature. Beat the egg whites on medium–low speed until frothy. Add the lemon juice or cream of tartar and continue beating on medium–low until soft peaks form. When the syrup is nearly at 117°C, gradually drizzle in the remaining 60 g of sugar, then increase the speed of the mixer to medium–high and continue to whip the egg whites.

11. When the syrup reaches 121°C, 'firm ball' stage, remove the pan from the heat and slowly pour the hot syrup into the beating egg whites in a thin and steady stream. Try to pour the syrup close to the edge of the bowl to avoid getting it directly onto the whisk, to prevent splattering. When all the syrup has been added, increase the speed to high and continue whisking for about 5–8 minutes, until the meringue is thick, glossy and has cooled to room temperature.

12. You are now ready to cover the ice-cream cake with the meringue. If you are piping little 'kisses', spoon some of the meringue into a large piping bag fitted with a 1 cm nozzle and pipe kisses onto the ice-cream cake, starting at the base. Spoon more of the meringue into the piping bag as needed, until the whole bombe is covered. If you are not piping the meringue, spread it thickly all over the ice-cream cake with a spatula, creating peaks and swirls as you go.

13. When the ice-cream cake is covered with meringue, return the bombe alaska to the freezer, where it will keep until ready to serve (for up to another 7 days).

14. When you are almost ready to serve, make the chocolate sauce. Place the sugar, cocoa powder and salt in a heatproof bowl, add the chocolate and vanilla, then set aside. Put the cream in a small saucepan and place over medium–low heat. When it comes to a simmer, remove from the heat and pour it over the chocolate mix. Add the hot water and allow it to sit for 30 seconds, then whisk to a smooth sauce and decant it into a pouring jug.

15. When ready to serve, remove the bombe alaska from the freezer and use a kitchen blowtorch to gently caramelise the meringue until golden brown.

16. Cut the bombe alaska into thin slices with a hot knife (dip the knife into a jug of hot water then wipe dry before cutting each slice), drizzle with chocolate sauce and scatter the roasted hazelnuts on top, if using. Serve immediately.

Preparation and Serving Tips:

A simpler alternative to piping the meringue is to thickly spread it over the ice-cream cake and then use a spatula to form swirls all over (as shown in the photo). It will be just as impressive!

Once taken out of the freezer, the ice cream won't melt, but will soften into a mousse-like consistency, so don't worry if it can't be served immediately.

The whole bombe can be assembled and kept for up to 1 week in the freezer until ready to serve.`
  },
  {
    id: 348,
    title: "Carrot Layer Cake with Buckwheat Praline GF",
    author: "Helen Goh",
    book: "Baking and the Meaning of Life",
    serves: "8",
    time: "1 hr 30 mins",
    category: "Cakes",
    ingredients: [
      "Cake:",
      "50 g raisins",
      "30 ml orange juice",
      "170 g buckwheat flour",
      "150 g soft dark brown sugar",
      "50 g ground almonds",
      "1 teaspoon (gluten-free) baking powder",
      "1 teaspoon bicarbonate of soda",
      "1 teaspoon ground ginger",
      "¼ teaspoon fine sea salt",
      "150 ml vegetable oil",
      "2 large eggs",
      "1 teaspoon vanilla extract",
      "200 g carrots, coarsely grated",
      "Buckwheat praline:",
      "30 g buckwheat groats",
      "30 g caster sugar",
      "Icing:",
      "100 g unsalted butter, softened",
      "100 g soft dark brown sugar",
      "220 g cream cheese, chopped into chunks if firm",
      "1 teaspoon vanilla extract",
      "pinch of flaky sea salt"
    ],
    method: `1. For the cake, combine the raisins and orange juice in a small jar and leave on the kitchen bench to macerate.

2. Preheat the oven to 160°C fan-forced. Grease and line a baking tin approximately 23 x 33 x 2½ cm with baking paper, allowing a generous overhang on the sides to help lift the cake out once baked.

3. Place the buckwheat flour, brown sugar, ground almonds, baking powder, bicarbonate of soda, ground ginger and salt in a large bowl and use a hand whisk to combine.

4. In a separate, medium bowl, whisk together the oil, eggs and vanilla extract, then pour this mixture into the dry ingredients. Add the grated carrot and raisins (including the orange juice) and mix with a large flexible spatula until just combined. Scrape the mixture into the tin and spread to form one even, shallow layer. Bake for about 20 minutes, or until a skewer inserted into the centre comes out clean. Allow the cake to cool in the tin for about 15 minutes before lifting it out onto a wire rack to cool completely.

5. Meanwhile, to make the praline, line a small baking tray with baking paper and set aside. Place the buckwheat groats in a small, dry frying pan and shake gently over medium–low heat for about 3 minutes, until they just begin to take on some colour. Tip the groats out onto a plate. Return the still-warm frying pan to the stove over medium heat and add the caster sugar. Without stirring, allow the sugar to slowly melt, then gently swirl and tilt the pan so the sugar melts and caramelises evenly. When it turns amber and just begins to smoke a little, remove from the heat and stir in the toasted buckwheat groats. Tip the mix onto the lined baking tray and allow to cool completely before breaking it up into small pieces. Store in an airtight container until you are ready to sprinkle the praline on the cake.

6. To make the icing, place the butter and brown sugar in the bowl of an electric mixer fitted with the paddle attachment and beat on medium speed, scraping down the bowl occasionally, for about 2 minutes, until pale and creamy. Add the cream cheese, one-quarter at a time, and continue to beat for 2–3 minutes, until the icing is smooth and light. Add the vanilla and salt, beating until just combined, then set the icing aside until ready to use.

7. To assemble, transfer the cake to a cutting board. With the long side of the cake facing you, cut the cake into 3 even pieces (approximately 11 x 23 cm). Evenly spread one-third of the icing onto one piece of the cake, top with a second piece of cake and another one-third of the icing, then place the third piece of cake on top. Spread evenly with the remaining icing, then refrigerate for at least 1 hour.

8. To serve, trim the edges of the cake using a long serrated knife, to form a neat rectangle, then sprinkle the top with the buckwheat praline.

Preparation and Serving Tips:

Buckwheat in all forms – groats, flakes and flour – is available in health food stores or online.

The cake is best sliced and served when cold.`
  }];


const CUISINE_META = {
  "Jamie Oliver":        { cuisine: "British",            flag: "🇬🇧" },
  "Donna Hay":           { cuisine: "Australian",         flag: "🇦🇺" },
  "Danielle Alvarez":    { cuisine: "Californian",        flag: "🇺🇸" },
  "Yotam Ottolenghi":    { cuisine: "Middle Eastern",     flag: "🫒"  },
  "Adam Liaw":           { cuisine: "Japanese",           flag: "🇯🇵" },
  "Joseph Abboud":       { cuisine: "Lebanese",           flag: "🇱🇧" },
  "Andrew McConnell":    { cuisine: "Modern Australian",  flag: "🇦🇺" },
  "Andreas Papadakis":   { cuisine: "Greek",              flag: "🇬🇷" },
  "Molly Baz":           { cuisine: "American",           flag: "🇺🇸" },
  "Benny Roff":          { cuisine: "Modern Australian",  flag: "🇦🇺" },
  "Nino Zoccali":        { cuisine: "Italian",            flag: "🇮🇹" },
  "Christine Mansfield": { cuisine: "Indian",             flag: "🇮🇳" },
  "Emelia Jackson":      { cuisine: "Australian",         flag: "🇦🇺" },
  "Nicola Lamb":         { cuisine: "British",            flag: "🇬🇧" },
  "Brooke Bellamy":      { cuisine: "Australian",         flag: "🇦🇺" },
  "Natalie Paull":       { cuisine: "Australian",         flag: "🇦🇺" },
  "Ixta Belfrage":       { cuisine: "Brazilian",          flag: "🇧🇷" },
  "Claire Saffitz":      { cuisine: "American",           flag: "🇺🇸" },
  "Tracey Lister & Andreas Pohl": { cuisine: "Vietnamese", flag: "🇻🇳" },
  "Meera Sodha":         { cuisine: "Indian",             flag: "🇮🇳" },
  "Shamil & Kavi Thakrar": { cuisine: "Indian",           flag: "🇮🇳" },
  "Rosa Cienfuegos":     { cuisine: "Mexican",            flag: "🇲🇽" },
  "Vicky Bennison":      { cuisine: "Italian",            flag: "🇮🇹" },
  "Simon Bajada":        { cuisine: "Baltic",             flag: "🌲" },
  "Tama Carey":          { cuisine: "Sri Lankan",         flag: "🇱🇰" },
  "Emma Warren":         { cuisine: "Spanish",            flag: "🇪🇸" },
  "Helen Goh":           { cuisine: "Australian",         flag: "🇦🇺" }
};

const RECIPE_SUMMARIES = {
  1: "Steamed salmon with green beans, jammy eggs and olive yoghurt dressing for a bright, elegant, fast Nicoise-style plate.",
  2: "Broad beans, charred peppers, almonds and Manchego tossed with parsley and vinegar for a fresh, punchy Mediterranean salad.",
  3: "Wild rice with chard, sour cherries, feta and walnuts creates a tangy, textured, wholesome bowl with vibrant colour.",
  4: "Crunchy celeriac with mustardy yoghurt and tarragon, wrapped with prosciutto, makes a sharp, creamy, savoury quick salad.",
  5: "Spaghetti tossed in silky cavolo nero, garlic and Parmesan sauce, finished with ricotta for creamy, vibrant comfort.",
  6: "Linguine with julienned courgette, mint, lemon and Parmesan delivers a light, zesty pasta full of fresh flavour.",
  7: "Smoky salmon, spring onions, eggs, creme fraiche and cheese make a quick, creamy frittata with strong savoury character.",
  8: "Whole chicken roasted over tikka-spiced potatoes and cauliflower, creating a bold, warming tray roast with rich pan juices.",
  9: "Spatchcocked chicken with peppers, red onions and rose harissa roasts into a smoky, spicy, mint-finished traybake.",
  10: "Blistered tomatoes, white fish, korma paste and coconut milk make a fast, creamy curry with lively tang.",
  11: "Seared tuna with radishes, soya beans and pickled ginger dressing makes a fresh, sharp, protein-rich salad plate.",
  12: "King prawns cooked in curry-garlic oil and mango chutney, finished with lime, for sticky, sweet-hot seafood flavour.",
  13: "Beef shin slow-cooked with carrots, onions, Worcestershire and mustard until meltingly tender in a rich, comforting casserole.",
  14: "Pork fillet simmered with chickpeas, peppers, chard and fennel for a hearty one-pan dish with balanced acidity.",
  15: "Chipolatas baked with tomatoes, garlic, focaccia and white beans create a rustic, bubbling tray of savoury comfort.",
  16: "Lamb, onions and aubergines roasted with rogan josh, then rippled with yoghurt for a mellow aromatic curry.",
  17: "Silky dark chocolate mousse layered with syrupy cherries for a rich dessert balanced by fruity sharpness.",
  18: "Oats, dried fruit, nuts and syrup baked into chewy-crisp flapjack biscuits for an easy, comforting sweet treat.",
  19: "Vanilla ice cream, espresso, walnuts and warm chocolate combine for a quick, indulgent affogato with hot-cold contrast.",
  20: "Meringue, raspberries and vanilla ice cream topped with jammy blueberries and chocolate for a fast layered dessert.",
  21: "Baby beets with horseradish creme fraiche, watercress and bresaola create a sharp, earthy, elegant salad.",
  22: "Tangy cauliflower pickle with chilli, ginger and mustard, made to keep in jars and serve with grilled meats.",
  23: "A sweet-hot mango pickle with onion, apple and chilli, cooked down until sticky and intensely fragrant.",
  24: "A bold tomato kasundi with mustard, chilli and ginger, perfect as a punchy condiment for grilled food.",
  25: "Fiery pork vindaloo with vinegar, tamarind and tomatoes, slowly cooked until tender in a reduced sauce.",
  26: "A robust chicken curry driven by black pepper, onions and ginger, finished with coriander and fried shallots.",
  27: "Soft fried eggplant folded through a sharp, spiced pickle base with tamarind, vinegar and curry leaves.",
  28: "Duck curry with tomato, citrus and warming spices, simmered until tender and finished with coriander.",
  29: "Crisp fish and fried eggplant in a coconut-rich Konkan curry with tamarind, chillies and kokum.",
  30: "Duck braised in a yoghurt marinade with mustard oil, garlic and chilli for a rich, gently tangy dish.",
  31: "Turmeric-marinated fish served over coconut beetroot salad with cress and fried curry leaves.",
  32: "Butterflied prawns baked with roasted coconut, black pepper, curry leaves and tomato-spice sauce.",
  33: "Tamarind prawns in a fast spiced sauce with roasted tomato, coriander and crisp curry leaves.",
  34: "Chicken wings coated in an assertive black pepper masala, cooked dry and served with fried curry leaves.",
  35: "A lively chickpea salad with sprouts, freekeh, pomegranate, seeds, chutney and crisp pappadam strips.",
  36: "Rich carbonara with crisp guanciale, pecorino and yolks, loosened with stock for a glossy, savoury sauce.",
  37: "Creamy stracciatella topped with pickled raisins, saffron dressing and bitter radicchio for a refined sweet-savoury salad.",
  38: "Deeply savoury mushroom risotto enriched with fermented mushroom paste, butter and parmesan for layered umami richness.",
  39: "Spaghetti with warm trout, mussels and silky tomato butter creates a refined seafood pasta with layered depth.",
  40: "Hand-rolled fusilli in intense puttanesca sauce with anchovy, tomatoes and aromatics for a punchy southern Italian pasta.",
  41: "Casarecce with sausage, radicchio and parmesan balances rich pork, bitterness and gentle heat in a fast pasta.",
  42: "Soft gnocchi folded through rich duck and porcini ragu for a deeply comforting bowl with earthy depth.",
  43: "Tagliatelle with slow-cooked rabbit ragu, olives and oregano offers a robust, savoury pasta with Mediterranean character.",
  44: "Cannelloni filled with smoky eggplant and ricotta, baked in tomato sauce until golden and bubbling.",
  45: "Linguine with clams and smoked cherry tomatoes delivers briny sweetness, smoke and basil in a glossy sauce.",
  46: "Spaghetti with king prawns and cavolo nero uses prawn head sauce for concentrated seafood flavour and freshness.",
  47: "A versatile master pasta dough for long, filled and shaped pasta, made with eggs and semolina.",
  48: "A deep, meaty Polish stew of smoked pork, sauerkraut, sausage, prunes and cabbage, built over two days.",
  49: "Tender veal goulash with paprika, root vegetables and marjoram, slowly baked until rich and comforting.",
  50: "A simpler beef goulash scented with coriander and green peppercorns, finished with paprika for warmth.",
  51: "Crisp lamb croquettes hiding saffron butter, warmly spiced and served with lemon for brightness.",
  52: "Tender cabbage rolls stuffed with beef, rice and porcini, baked in a light tomato sauce.",
  53: "Chicken thigh stroganoff with mushrooms, sour cream and paprika, rich enough for cold-weather comfort.",
  54: "Silky duck liver pate lifted with green walnut vodka, cream and thyme for a rich spread.",
  55: "Tart pickled mushrooms with shallots, carrot and spices, ideal for platters, salads and cold spreads.",
  56: "Baked eggs set over caper-garlic paste and topped with buttery parmesan crumbs for a sharp starter.",
  57: "Prawns in sweet chilli, honey vodka, ginger and coriander for a sticky, spicy, quick seafood dish.",
  58: "A no-bake slice with nutty date base, creamy peanut filling and glossy cacao topping.",
  59: "A moist banana tray cake studded with berries and brushed with maple syrup while warm.",
  60: "A tender orange almond cake soaked with citrus syrup and thickened gently with chia seeds.",
  61: "Creamy lemon chia puddings with coconut, yoghurt and toasted coconut for a bright, spoonable breakfast.",
  62: "Frozen banana coconut yoghurt pressed between fruit slices for a cool, playful ice-cream sandwich.",
  63: "A creamy green dip of kale and soaked cashews with lemon and garlic, served chilled.",
  64: "Crisp seeded crackers baked until golden, sturdy enough for dips and good snack boards.",
  65: "Creamy matcha yoghurt pops with honey and coconut milk, finished with chopped pistachios.",
  66: "Soft cacao bars made with banana, dates and cashews, finished with coconut flakes.",
  67: "Rich cacao date truffles rolled into bite-sized balls for a quick, fridge-friendly snack.",
  68: "Roasted chickpeas and almonds glazed with Sriracha and honey for a sweet-hot crunchy snack.",
  69: "Beetroot-cured salmon served with sharp fennel and horseradish for a fresh, elegant plate.",
  70: "Whole-wheat ramen in miso broth with glazed chicken, kale, eggs and nori for a balanced bowl.",
  71: "Baked fish cakes with chilli-lime dressing, crisp lettuce cups and a bright herb salad.",
  72: "Moroccan-spiced chicken with couscous, carrot, currants and almonds in a bright orange dressing.",
  73: "A vivid broccoli and watercress pesto with roasted garlic, almonds and parmesan for spreading or spooning.",
  74: "A crisp green salad of sprouts, beans, fennel and ricotta with a herby yoghurt dressing.",
  75: "A fluffy folded omelette packed with kale, spinach and cheeses, topped with crushed peas.",
  76: "Chai-infused chia pots with coconut milk, yoghurt, pistachios and pomegranate for a fragrant breakfast.",
  77: "Seeded bircher with pear and maple vanilla yoghurt, built for an easy make-ahead breakfast.",
  78: "A crusty no-knead spelt loaf packed with seeds and baked in a hot cast-iron pan.",
  79: "Espresso granola with oats, raisins, seeds and almonds for a bitter-sweet breakfast crunch.",
  80: "Soft banana pancakes with buckwheat and cinnamon, served with yoghurt and extra maple syrup.",
  81: "Creamy oats enriched with amaranth, cinnamon, apple and toasted cashews for a warming bowl.",
  82: "A green, pesto-topped minestrone with fennel, peas, beans and spinach for a light meal.",
  83: "Golden ricotta fritters with kale, peas and lemon, served with baba ganoush and greens.",
  84: "A lighter chicken Caesar with crunchy kale, Brussels sprouts, pine nuts and creamy dressing.",
  85: "Pull-apart cinnamon monkey bread with vanilla sour cream glaze and a buttery, sugary coating.",
  86: "Soft sweet scrolls layered with creme patissiere, apple and almond icing.",
  87: "A soft enriched dough base for buns, scrolls and other sweet bakes.",
  88: "Yeasted breakfast muffins with a tender crumb, cooked on the stovetop and perfect toasted.",
  89: "Soft scrolls with hazelnut filling, coffee icing and roasted hazelnuts on top.",
  90: "Light coconut dacquoise layered simply with chantilly cream and fresh fruit.",
  91: "Rich baked chocolate cheesecake scented with orange and whisky, finished with glossy ganache.",
  92: "Soft Italian-style cream buns filled generously with vanilla chantilly and dusted with icing sugar.",
  93: "Tender chocolate cupcakes topped with whipped ganache and tart morello cherry jam.",
  94: "Moist coconut cake soaked with lemon syrup and finished with silky coconut buttercream.",
  95: "Chewy white chocolate brownies studded with tart morello cherries and a little sea salt.",
  96: "A sticky apple-and-date cake finished with bubbling caramel coconut topping.",
  97: "Soft blueberry layer cake with lemon, sour cream and a light mascarpone icing.",
  98: "A deeply flavoured base chocolate-chip cookie with a long chill, crisp edges and a soft chewy centre.",
  99: "Six mix-and-match cookie ideas built on the base dough, from pistachio-cherry to cereal-studded.",
  105: "A rich one-bowl chocolate fudge cake paired with fluffy malted buttercream and optional chocolate shavings.",
  106: "A buttery coffee-walnut layer cake with crisp streusel and French coffee buttercream.",
  107: "Frozen peanut parfait layered with nutty dacquoise, rich ganache and butterscotch for a full-scale restaurant dessert.",
  108: "Crisp fried pressed pork tucked into steamed bao with sharp chilli tamarind dressing and cucumber.",
  109: "Crumbly peanut butter cookies rolled in sesame seeds and baked until golden.",
  110: "Slow-roasted lamb shoulder served with sticky Sichuan sauce, spring onion pancakes and a bright coriander-mint paste.",
  111: "Crisp fried chicken tossed in a glossy ginger-garlic sticky sauce with just enough heat.",
  112: "Chilled lobster in soft toasted brioche with kewpie dressing, shallot and watercress.",
  113: "Golden rice cakes with sauteed mushrooms, kohlrabi puree and a sweet-salty soy dressing.",
  114: "Traditional Shanghai-style pork potstickers with a lacy crisp base and black vinegar on the side.",
  115: "A lighter-style chicken ramen with soy eggs, roasted broth, noodles, dumplings and crisp nori.",
  116: "Juicy prawn and chicken wonton dumplings served with aromatic spiced vinegar and chilli crisp.",
  117: "Lightly poached prawns chilled in a sweet soy-shaoxing marinade for a cold, shell-on snack.",
  118: "Braised then charred beef intercostals with a punchy Korean chilli dressing.",
  119: "Chewy Korean rice cakes fried until crisp and tossed through sticky sweet chilli sauce.",
  120: "Baked white fish folded through taratoor and toum for a creamy tahini-style brandade.",
  121: "Charred zucchini, chickpeas and fried bread layered with lemon, yoghurt and toum in a summer fattoush.",
  122: "Poached shredded chicken folded through muhammara and finished with warming garnishes.",
  123: "A raw, juicy broccoli tabbouleh with herbs, tomato, lemon and Lebanese seven spice.",
  124: "Spring vegetables and herbs tossed with avocado-taratoor dressing, fried bread and green almonds.",
  125: "Roast chicken smothered in taratoor and finished with nuts, parsley, sumac and chilli.",
  126: "Soft tomatoes, shanklish, herbs and fried bread in a sharp autumn fattoush.",
  127: "Tender freekeh mixed with feta, parsley and pomegranate dressing, finished with fried almonds.",
  128: "Roast pumpkin and chickpeas tossed with taratoor, lemon dressing, dukkah and crisp bread.",
  129: "Fast-seared chicken livers with sumac onion salad and lemon on the side.",
  130: "Medjool dates filled with coffee-scented labne, tahini and fig-sesame jam.",
  131: "Deeply fried cauliflower topped with dark caramelised onion, currants and toasted pine nuts.",
  132: "A cardamom-spiked tiramisu-style dessert built with coffee-soaked biscuits and chopped pistachios.",
  133: "A layered banana trifle with malted whipped cream, miso-toffee sauce and crunchy Grape-Nut crumble.",
  134: "Brown butter pistachio cookies packed with halva and dark chocolate for a deeply nutty sweet-salty finish.",
  135: "Beer-cheese mac baked with leafy greens and toasted bread crumbs in a full rarebit-inspired casserole.",
  136: "Salty coffee semifreddo folded with peanuts and condensed milk, sliced from a loaf tin and finished with sea salt.",
  137: "Spiced lentil-and-chickpea burgers with feta, mint and lemon, served with a creamy special sauce.",
  138: "Curried lentils, sweet potato, spinach and coconut milk tucked under a puff pastry lid for a rich vegetarian potpie.",
  139: "Fregola tossed in a vivid dill-spinach chile sauce and finished with a pool of salted yogurt.",
  140: "Crisp oven-hot wings glazed with red curry coconut sauce, then rolled in peanuts, cilantro and lime.",
  141: "Chicken piccata reworked with anchovy, corn, chile and buttermilk for a saucy, summery skillet dinner.",
  142: "An overstuffed sesame focaccia folded around spicy greens, anchovies and three cheeses.",
  143: "Chicken braised in a spiced tomato-red chilli sauce with lemongrass, star anise and lime for a Malaysian-style dinner.",
  144: "Rice vermicelli in a fast coconut-tomato barramundi broth, finished with lime, coriander and optional chilli.",
  145: "A long-cooked lamb rendang with aromatic rempah, coconut cream and toasted coconut cooked down until rich and dry.",
  146: "A quick Sri Lankan-style barramundi curry served with bright, punchy pol sambol and rice.",
  147: "Small calamari and potatoes slowly simmered in tomato, wine and oregano until tender in a Cyprian stifado.",
  148: "A light summer blackberry crumble with a pressed pastry crust, meringue-like berry filling and icing sugar finish.",
  149: "Wine-braised lamb shoulder served with olive oil mash and quickly grilled baby leeks for a rich Croatian main.",
  150: "An almond-rich spiral cake scented with citrus and maraschino liqueur, finished with whole almonds and icing sugar.",
  151: "A simple pistachio cake served with pistachio gelato, built for pure nut flavour and soft, light texture.",
  152: "Carrot, hazelnut and spelt cake with glossy chocolate icing and a matching hazelnut gelato.",
  153: "Rum-and-citrus Venetian carnival fritters studded with sultanas and rolled in caster sugar while warm.",
  154: "Roasted stuffed duck with prunes, pistachios and pork mince, paired with a layered potato-zucchini torta.",
  155: "A rich, silky vanilla caramel flan made with evaporated and condensed milk, served with poached sour cherries.",
  156: "Dense dark chocolate torte made with separated eggs, served alongside baked plums and lightly whipped cream.",
  157: "Custard apple pulp and cream infused with kaffir lime leaves, churned into a fragrant tropical ice cream.",
  158: "Vanilla-almond custard base enriched with egg yolks and cream, churned with cherries for a rich ice cream.",
  159: "Silky smooth chicken liver parfait layered with smoked bacon and a Madeira reduction, rich and deeply savoury.",
  160: "Brick-pressed chicken cooked until deeply crisp, served over white bean purée with brown butter, lemon and capers.",
  161: "Scored pork rack roasted until crackling-crisp, paired with caramelised apples and a sharp wholegrain mustard sauce.",
  162: "A buttery shortcrust tart filled with slow-cooked onions, ripe tomatoes and sharp cheddar in a custard base.",
  163: "Hand-rolled pici pasta tossed through a slow-cooked chicken and liver ragù, lifted with Marsala and herbs.",
  164: "Linguine tossed with steamed mussels, spicy nduja, white wine and garlic in a bold, briny, flavour-packed sauce.",
  165: "Whole John Dory roasted on nori oil with brown butter, capers and lemon for a rich, elegant seafood centrepiece.",
  166: "A light sponge roulade filled with honey-cinnamon baked apples and cream, rolled and served at room temperature.",
  167: "Icy coconut granita paired with chilli-lime marinated pineapple and crispy coconut flakes for a refreshing dessert.",
  168: "Whipped coffee cream mousse served alongside a square of tahini fudge for a bitter-sweet, textured dessert.",
  169: "Set lemon posset on labneh, topped with crisp meringue and charred lemon for a tart, creamy, elegant dessert.",
  170: "A dark, moist cocoa layer cake frosted with hazelnut praline buttercream for a rich, deeply indulgent centrepiece.",
  171: "Yeasted focaccia dimpled with ground black limes and sesame seeds, drizzled with smoky chipotle-infused oil.",
  172: "Crisp chickpea flour pancake baked with fennel, rosemary and thyme, topped with slowly caramelised jammy onions.",
  173: "Puff pastry slab loaded with gruyère, feta, spring onions and thinly sliced potato, served with herb salsa verde.",
  174: "Spice-rubbed lamb shoulder braised until completely tender, served with a bright fig and pistachio salsa.",
  175: "Roasted celeriac, potato and pumpkin paired with harissa-glazed chickpeas and finished with nutty dukkah.",
  176: "Tiger prawns poached in a prawn-shell coconut broth, finished with fried ginger, lemongrass and crisp aromatics.",
  177: "Ramen noodles tossed in a rich kalbi butter of soy and brown sugar, finished with toasted sesame seeds.",
  178: "Crisp potato croquettes stuffed with tuna, rose harissa and cheddar, served alongside a sharp egg remoulade.",
  179: "A deeply fragrant homemade rose harissa blended from Kashmiri and ancho chillies with caraway and coriander.",
  180: "Layered filo pie filled with roasted butternut squash, sage and feta, baked until golden and shatteringly crisp.",
  181: "Chipotle-glazed rotisserie chicken baked until sticky and charred, served with cool, tangy blue cheese dressing.",
  182: "Roasted beetroot with charred spring onions, za'atar and a creamy whipped feta dressing for a bold, earthy salad.",
  183: "Crisp cornmeal nuggets made with cream cheese and Lancashire cheese, served with a fiery homemade hot sauce.",
  184: "Spiced butter beans grilled under melted cheese on sourdough toast, topped with quick-pickled chilli onion.",
  185: "A classic Victoria sponge lifted by slow-roasted strawberries and their syrup, layered with lightly whipped crème fraîche cream.",
  186: "A featherlight chiffon cake perfumed with chamomile-infused milk and toasted flour, finished with chamomile sugar and honey cream.",
  187: "Caramel-drenched pears and toasted walnuts top a buckwheat and brown sugar sponge, served warm with sticky goo and cream.",
  188: "A no-fuss steamed buttermilk sponge with bay-and-cinnamon stewed plums hidden beneath, turned out with a dramatic reveal.",
  189: "A no-bake dark chocolate and toasted coconut shell holds a silky malt syrup milk chocolate crémeux, topped with bitter chocolate shavings.",
  190: "Crisp flaky pastry encases buttery wilted leeks and a sharp mustard custard, finished with a crown of golden gruyere.",
  191: "Orange zest, golden raisins, white chocolate and pistachios packed into a honey tangzhong bun, glazed and fragrant from the oven.",
  192: "Earl Grey tea ground into the dough gives these tall, crème fraîche scones a floral bitterness that pairs beautifully with rhubarb jam.",
  193: "Layered with rye flour and gherkin chunks, these laminated Cheddar scones have a flaky, deli-sandwich character unlike any other.",
  194: "Unashamedly thick miso walnut cookies with a high ratio of dark chocolate, gooey-centred and crisp-edged straight from the oven.",
  195: "Caramelised orange rounds poached in sweet wine sit beneath a warm grilled sabayon with crisp langues de chat for dipping.",
  196: "Pudding rice cooked low and slow in vanilla milk, enriched with egg yolks and blonde white chocolate, topped with poached pears and hazelnuts.",
  197: "A no-churn frozen parfait made silky with pâté à bombe and whipped cream, layered with swirls of rhubarb or raspberry jam.",
  198: "An eighteen-layer showstopper of rich coffee-spiked chocolate sponge and dark chocolate buttercream, finished with hand-shaved chocolate curls.",
  199: "A genoise drenched in lemon-vanilla syrup, layered with pistachio mousseline and vanilla custard, coated in salted Swiss meringue buttercream.",
  200: "Forced rhubarb strips arranged over a pistachio frangipane and rhubarb compote tart, their colour deepened overnight for a jewel-bright finish.",
  201: "Two vivid sorbets — hibiscus and watermelon, and pear with white wine and ginger — each blended smooth and frozen without a machine.",
  202: "A three-day slow-fermented focaccia with a poolish base, dimpled with slow-roast tomatoes, rosemary and flaky salt for extraordinary depth.",
  203: "A foundational guide to four meringue styles — French, Swiss, Swiss-franc and Italian — each suited to different textures and applications.",
  204: "A soft, pillowy milk bread made with a tangzhong paste for extraordinary tenderness, shaped as a loaf or glazed pull-apart buns.",
  205: "A versatile enriched bun dough at 75% hydration, built with a tangzhong for a fluffier, longer-lasting crumb across all enriched bun recipes.",
  206: "A fast rough puff pastry using ice-cold butter and white wine vinegar for pronounced flakiness with a fraction of the fuss.",
  207: "A crème fraîche pie dough with visible butter streaks laminated through for a flaky, tender double-crust suitable for sweet or savoury pies.",
  208: "A wholemeal and plain flour suet crust with a distinctive crumbly, layered texture — ideal for hearty double-crust and lattice pies.",
  209: "Brooki's bakery-famous cookie — cold butter, two sugars, dark chocolate chunks and walnuts baked into a crisp-edged, molten-centred 150g monster.",
  210: "Buttery tangelo custard-powder shortbread buttons sandwiched with tangy reduced-tangelo frosting for a grown-up custard cream.",
  211: "Olive oil and lime shortbread rounds, sugar-crusted and salted, filled with sharp lime frosting for a salty-sweet crisp sandwich.",
  212: "Toasted macadamias and chunky white chocolate in a muscovado dough, rested overnight and baked into nine enormous chewy cookies.",
  213: "A dense, fudgy bittersweet brownie with cream cheese and extra-dark chocolate, best chilled then softened back to room temperature.",
  214: "A classic all-butter brisée tart pastry, chilled overnight for a tender, sturdy crust that blind bakes without shrinking.",
  215: "A quick rough puff made with full-fat yoghurt, resting through several folds to build flaky layers for hand pies.",
  216: "Buckwheat and plain flour with big flakes of butter for a nutty, shatteringly flaky pie and tart crust.",
  217: "Maple, demerara and dark rum baked into a cocoa-rich pecan filling, poured into brisée or buckwheat pastry.",
  218: "A deep tart shell filled with vanilla malt crème anglaise custard and grated nutmeg for silky, milky depth.",
  219: "A polenta and flaked almond dough pressed and crumbled around jam, frozen then baked into a golden free-form crostata.",
  220: "Whole eggs, lemon juice and cream cooked into a set lemon cream, baked in a blind-baked brisée shell.",
  221: "Cocoa and bittersweet chocolate bloomed in hot water with sour cream for a deeply dark layer cake, rested overnight.",
  222: "Bittersweet and milk chocolate with crème fraîche and whipped whites for a rich, truffly flourless cake.",
  223: "A double almond crumb crunch under tonka-scented banana cheesecake, topped with tropical fruit.",
  224: "A tall, airy buttermilk chiffon perfumed with Meyer lemon zest and juice, finished with fluffy yoghurt frosting and citrus crisps.",
  225: "Chicory powder and caramel through the layers, iced with white chocolate mascarpone ganache for a bittersweet, coffee-adjacent cake.",
  226: "Kefir-enriched shortcake biscuits split and piled with macerated sumac blackberries and softly whipped kefir cream.",
  227: "Crème pâtissière started from cold — sugar, cornflour, cream, yolks and milk whisked over heat to a thick, boil-cooked custard.",
  228: "Cold-start custard whipped with butter and crème fraîche into a silky German buttercream with a brown butter backbone.",
  229: "A flour-free pouring custard of yolks, condensed milk and barley malt, gently cooked with vanilla for tarts and desserts.",
  230: "Blackberries macerated with sugar, lemon juice, salt and lemony sumac for a crimson, citrus-spiked fruit compote.",
  231: "King prawns and okra marinated in saffron and warm spices, then simmered in a brothy mango juice, tomato and ginger–garlic broth.",
  232: "White fish marinated in coconut milk and lime, coated in desiccated coconut and coarse cassava flour, then fried until crunchy.",
  233: "Drumsticks rubbed with Urfa chilli, coffee and smoked paprika, braised in coconut milk and served with charred okra.",
  234: "Lamb neck seared in ghee with urucum, served over a pineapple and yellow tomato pimenta with toasted cassava.",
  235: "Chard-wrapped lamb and rice charutos poached in a Scotch bonnet tomato broth, finished with garlic oil and lime.",
  236: "Chicken drumsticks braised with deeply caramelised onions and beetroot juice for a rich, glossy, blood-free molho pardo.",
  237: "Pork collar slow-cooked with pineapple juice, cinnamon and Scotch bonnet until falling apart, cut with a sharp green vinagrete.",
  238: "Brazilian picadinho beef mince with romano peppers and dried mushrooms, baked under sweet potato and Parmesan.",
  239: "Chicken livers marinated in urucum, paprika and ground coffee, flash-fried in salted butter with maple and citrus.",
  240: "Passion fruit and tangerine folded through a white chocolate mousse, served with a bitter cocoa-cinnamon biscuit crumble.",
  241: "Roasted bananas blitzed with coconut cream, miso and maple into a no-churn ice cream, with coffee choc fudge sauce and nuts.",
  242: "A silky stovetop pudding built on deep amber caramel and malted milk powder, chilled and topped with whipped cream and gingersnaps.",
  243: "An olive oil Meyer lemon Bundt finished with a lemon and olive oil glaze that crystallises into a crunchy shell.",
  244: "Almond flour cookies rolled in sugar, thumbprinted with raspberry jam and dusted with freeze-dried raspberry.",
  245: "A whole wheat chocolate chip cookie loaded with toasted seeds and baked in a cast-iron skillet, sliced into wedges.",
  246: "Squid, prawns and crab folded through a coconut batter with sweet potato and deep-fried in moulds until golden.",
  247: "Turmeric-marinated rockling grilled then fried with masses of dill and spring onion, served over rice vermicelli.",
  248: "Baby chicken marinated in galangal, lemongrass and five-spice, chargrilled and showered with shredded kaffir lime leaves.",
  249: "A whole small chicken braised in rice wine and coconut milk with annatto oil, ginger and Thai basil.",
  250: "Chicken simmered with charred shallot, ginger, cinnamon and star anise into a clear pho broth, poured over fresh noodles.",
  251: "Chicken stir-fried fast with bruised lemongrass, red chilli and garlic, finished with spring onion and coriander.",
  252: "Cornflour-dusted wings fried crisp then tossed in a caramelised garlic, chilli and fish sauce glaze.",
  253: "Pork shoulder marinated in lemongrass and garlic, barbecued and served over rice vermicelli with peanut sauce.",
  254: "Diced goat marinated with curry powder and lemongrass, braised in milk and coconut milk with eggplant.",
  255: "Long red chillies and tomatoes cooked down with garlic, sugar and vinegar into a keeping chilli sauce.",
  256: "Sea salt pounded with fresh red chilli and lemongrass for a fragrant dry dipping salt.",
  257: "The everyday nước chấm — lime, rice vinegar, sugar and fish sauce with garlic and chilli.",
  258: "Coconut juice in place of water gives this nước chấm a rounder, sweeter edge alongside garlic and chilli.",
  259: "Boiled potatoes folded through caramelised onion, tomato and shredded cabbage with mustard seeds, fenugreek and Kashmiri chilli.",
  260: "Cauliflower roasted under a spiced yoghurt tandoori marinade, served on a bright coriander and cashew sauce.",
  261: "Broccoli and cavolo nero cooked down with fennel seeds and chilli, blitzed with white miso butter into a green pasta sauce.",
  262: "Paneer baked in a spiced yoghurt marinade then folded into a rich, buttery tomato sauce with garam masala.",
  263: "Cabbage, cucumber, apple, avocado and tofu tossed in a tamarind and sambal oelek dressing with salted peanuts.",
  264: "Potatoes and spinach cooked down with mustard seeds, ginger, green chilli and tomato into a soft, savoury aloo palak.",
  265: "Chicken thighs marinated in a sweet vinegar and spice paste, then grilled over high heat until charred and buttery.",
  266: "Prawns marinated in ginger, garlic and chilli, then deep-fried in a spiced gram flour batter until crisp and golden.",
  267: "Red kidney beans simmered with tomato, ginger and warm spices into a thick, comforting Punjabi tiffin curry.",
  268: "A Parsi lamb curry sweetened with apricots and jaggery, sharpened with vinegar and crowned with crisp potato straws.",
  269: "Sinaloan prawn and poblano tacos bound with chipotle, mayonnaise and sour cream, then griddled until the cheese melts.",
  270: "A fiery Mexican table salsa of fried peanuts and chiles de árbol blended to a nutty, smoky, deeply savoury paste.",
  271: "Home-made chorizo fried with potato and folded into corn tortillas for a rich, spiced, satisfying taco filling.",
  272: "Prawns bathed in a chilli-and-tomato devil sauce built from guajillo and chipotle for punchy, garlicky heat.",
  273: "Tender simmered pork shoulder in a toasted peanut and chile de árbol mole, thickened with breadcrumbs and its own stock.",
  274: "Lamb marinated overnight in a dried chilli adobo, wrapped into parcels and steamed slowly until falling apart.",
  275: "Mexican-style chicken wings glazed in a tangy chipotle and butter sauce for sticky, spicy, crowd-pleasing antojitos.",
  276: "Tuscan potato-filled tortelli under a slow-cooked meat sauce, built on a soffritto cooked dry before the oil goes in.",
  277: "Hand-rolled papparelle dressed with a rustic chicken liver sauce, rich, iron-deep and traditionally Umbrian.",
  278: "Ligurian herb-and-ricotta pansotti served under a creamy walnut pesto loosened with milk-soaked bread.",
  279: "Egg and spinach tagliatelle tangled together with peas, pancetta and cream for an Emilian classic of contrasts.",
  280: "A yoghurt-batter sheet cake scattered with rhubarb and cinnamon under a buttery crumble, baked fast in a hot oven.",
  281: "Lithuanian balandeliai: cabbage leaves rolled around pork and rice, braised in a sweet-sour cranberry tomato sauce.",
  282: "Estonian toasted grain kama whipped into cream, served with mead-poached pears and shards of linseed brittle.",
  283: "A Latvian baked cheesecake of fresh curd and blueberries, lighter and tangier than its cream cheese cousins.",
  284: "Rupjmaizes kartojums: toasted sweetened rye crumbs layered with whipped fresh cheese and berries, chilled until set.",
  285: "Medaus tortas: thin honey-dough discs stacked with sour cream frosting and left overnight to soften into one tender cake.",
  286: "Svilpikai, Lithuanian ridged potato dumplings, pan-fried and tossed with chanterelles in sour cream.",
  287: "Kugelis: finely grated potato bound with egg, milk, bacon and onion, baked until set with a dark, crisp crust.",
  288: "A dark, spiced Lithuanian honey cake finished with a nutty brown butter icing that sets to a soft fudge.",
  289: "White fish plated on silky parsnip purée with a vivid beetroot sauce, brown butter and a hit of spruce.",
  290: "Latvian cidoniju sirups: raw quince layered with sugar and left for days to draw out a fragrant, honeyed syrup.",
  291: "A Baltic rhubarb kissel thickened lightly with potato starch, drunk cold or spooned warm over cream.",
  292: "Midus: honey, water and yeast fermented for three weeks into a gently sparkling, floral Baltic mead.",
  293: "Dark porter steeped with sugar and spirit for a fortnight into a bittersweet, malty Lithuanian liqueur.",
  294: "Sri Lankan condensed milk toffee studded with toasted cashews and sweet spice, stirred to a fudgy set and cut into squares.",
  295: "Fried eggplant slow-cooked in a sweet-sour tamarind and chilli pahi until dark, oily and intensely savoury.",
  296: "Pineapple cooked down with vinegar, chilli and spice into a glossy, sweet-hot Sri Lankan chutney.",
  297: "Sri Lankan Malay-style acharu: crunchy vegetables in a mustard, chilli and vinegar pickle left two days to mature.",
  298: "A Sri Lankan steamed coconut and jaggery custard, fragrant with cardamom and set to a wobbling, caramel-dark cream.",
  299: "Snake beans tempered with mustard seed and curry leaf, then simmered in coconut milk with roasted curry powder.",
  300: "Sweet pineapple simmered in a spiced coconut gravy, balancing sugar, chilli and tang in one Sri Lankan dish.",
  301: "Water spinach flashed through a hot wok with garlic, chilli and Maldive fish for a fast, punchy green side.",
  302: "Goat marinated in black curry powder and slow-simmered for two hours into a dark, aromatic Sri Lankan curry.",
  303: "Pork belly braised gently in black roasted spices and vinegar until the fat renders and the sauce turns treacle-dark.",
  304: "Whole eggs fried until blistered, then dropped into a coconut and chilli gravy that clings to the crinkled whites.",
  305: "Two Sri Lankan mallungs: cabbage charred fast in a wok, and green papaya barely cooked, both finished with grated coconut.",
  306: "Beetroot cooked in coconut milk with curry leaf and chilli into a sweet, magenta curry with a gentle bite.",
  307: "The two foundational Sri Lankan spice blends: bright unroasted red, and dark-roasted black for meat curries.",
  308: "Pumpkin simmered in coconut milk with roasted rice and coconut for a thick, mellow, faintly nutty curry.",
  309: "Balearic empanadas with a lard and orange juice pastry, hand-sculpted around spiced lamb and sobrassada.",
  310: "The Catalan xatonada: salt cod, escarole, olives and tuna dressed in romesco for a bracing winter salad.",
  311: "A whole chicken stuffed with chorizo, pine nuts and dried fruit, roasted until the skin crackles and the juices run rich.",
  312: "Pork chops braised over broad beans stewed with pancetta, mint and sweet paprika for a Mallorcan spring plate.",
  313: "The Valencian pasta paella: short noodles toasted then cooked in seafood stock until the base catches and crisps.",
  314: "Whole fish baked in an earthenware cazuela over potatoes, peppers and tomato until everything is soft and sauced.",
  315: "Mallorcan tumbet: fried layers of potato, eggplant and pepper baked under tomato sauce and served at room temperature.",
  316: "Twice-cooked potatoes under a smoky pimentón brava sauce and garlic aioli, the definitive Spanish tapa.",
  317: "Mackerel fried then steeped in a warm vinegar, bay and pimentón escabeche, better on the second day.",
  318: "Eggs baked over sobrassada and a sweet pea and onion sofrit, a Mallorcan brunch dish from the Sóller valley.",
  319: "The two Catalan pepper sauces side by side: salvitxada for calçots, romesco for everything else.",
  320: "The slow-cooked onion, garlic and tomato base that underpins most Spanish cooking, reduced for over an hour.",
  321: "A Spanish flan set with orange juice and zest, baked in a bain-marie and turned out under its own caramel.",
  322: "Red wine steeped with fresh cherries, brandy and citrus, chilled for a couple of hours before serving over ice.",
  323: "The Catalan picada: fried bread, nuts, garlic and parsley pounded to a paste that thickens and lifts a finished stew.",
  324: "Pork cheeks braised for hours in red wine and sofrit until they collapse into a glossy, deeply savoury sauce.",
  325: "The Catalan fricando: thin veal or beef slices braised with wild mushrooms and finished with a picada.",
  326: "Duck breast rendered to a crisp skin and served pink with roasted cherries and their sharp, syrupy pan juices.",
  327: "Whole sardines salted and grilled hard over charcoal, served with nothing more than lemon and good olive oil.",
  328: "Crisp chocolate pastry filled with airy dark chocolate mousse and fanned ginger-poached pears, glazed with spiced syrup.",
  329: "Enriched milk bun scrolls rolled with homemade pistachio praline paste and dried sour cherries, finished with lemon cream cheese icing.",
  330: "A dramatic oven-puffed parmesan pancake, crisp at the edges and custardy in the centre, draped with edam, mortadella and dressed rocket.",
  331: "A Bakewell reimagined: crisp shortcrust under a nutty almond-pistachio frangipane studded with fresh plums, cut into portable bars.",
  332: "A buttery orange-scented babka baked in a bundt tin, swirled with dark chocolate paste and crumbled halva, brushed with sugar glaze.",
  333: "Coconut sponge baked under a crisp meringue crust, layered with crème fraîche cream, kiwi fruit and passionfruit in Aussie green and gold.",
  334: "A double-decker chocolate cake enriched with tahini and orange zest, iced with tahini buttercream and shattered sesame brittle.",
  335: "Champagne-soaked sponge layered with blackcurrant jam and custard cream, capturing the flavour of a Kir Royale in cake form.",
  336: "A rustic olive oil and polenta bundt with orange and vanilla, crumbly and fragrant, served with marmalade and yoghurt.",
  337: "Whole boiled oranges puréed into a dense, moist citrus cake, crowned with creamy orange icing for a creamsicle finish.",
  338: "Cinnamon-spiced coffee loaves in the Malaysian kopi style, iced with whipped condensed milk butter and shards of peanut honeycomb.",
  339: "Flaky wholemeal pasties packed with slow-roasted squash, parsnip and celery, sharpened with kimchi and bound with mature cheddar.",
  340: "A Polish-style baked cheesecake on an almond crumb base: dense yet creamy, sharp with lemon, served with crème fraîche and raspberries.",
  341: "Twice-baked biscotti loaded with almonds, pistachios, apricots and currants, scented with orange and fennel and coated in white chocolate.",
  342: "A homage to the Iced VoVo biscuit: almond sponge cakes topped with sour cherry jam, mascarpone cream, coconut and a fresh cherry.",
  343: "Anzac biscuit flavours in loaf form: oats soaked in coconut milk, golden syrup and brown sugar, under a chewy coconut topping.",
  344: "Mini bundts folded with cider-macerated caramelised apples and warm spice, finished with a sharp lemon and ginger glaze.",
  345: "Tender, moist vanilla cupcakes made in a food processor with kefir and vanilla bean, piled with silky vanilla buttercream.",
  346: "Featherlight sponge squares folded like napkins around fresh blackberry lime jam and whipped white chocolate cream.",
  347: "A showstopper of no-churn hazelnut praline ice cream on chocolate cake, cloaked in Italian meringue with warm chocolate sauce.",
  348: "A gluten-free layered carrot cake built on buckwheat flour and ground almonds, iced with brown sugar cream cheese and buckwheat praline.",
};

// Build ingredient → recipe map
function normalizeIngredientForIndex(ingredient) {
  const raw = ingredient.toLowerCase().trim();

  // Section headers e.g. "Dough:", "Filling:", "Apples:"
  if (raw.endsWith(':')) return null;

  if (/\bcurry leaves?\b|\bfried curry leaves?\b/.test(raw)) return "curry leaves";

  const cleaned = raw
    .replace(/\(.*?\)/g, "")
    .replace(/^[-–]\s*/, "")
    .replace(/^plus\s+/, "")
    // Unicode fractions at start
    .replace(/^\d*[½¼¾⅓⅔⅛⅜⅝⅞]\s*(?:a\s+)?/, "")
    // Standard numeric prefixes
    .replace(/^\d+\s*[-–]\s*\d+\s+/, "")
    .replace(/^\d+\s*[x×]\s*/, "")
    .replace(/^\d+(?:\.\d+)?\s+/, "")
    .replace(/^\d+\s*\/\s*\d+\s+/, "")
    .replace(/^\d+(?:\.\d+)?\s*(?:kg|g|mg|ml|l)\s+/, "")
    .replace(/^\d+(?:\.\d+)?\s*(?:cm|mm|inch|inches|lb|lbs|oz)\s+/, "")
    .replace(/^(?:g|kg|mg|ml|l)\s+/, "")
    .replace(/^g\s+/, "")
    .replace(/^(?:oz|ounces?|lb|lbs|pounds?)\s+/, "")
    .replace(/^(?:tablespoons?|teaspoons?|tbsp|tsp|cups?|cup)\s+(?:of\s+)?/, "")
    .replace(/^\d+(?:\.\d+)?\s*(?:heaped\s+)?(?:tablespoons?|teaspoons?|tbsp|tsp|cloves?|sprigs?|slices?|shots?|scoops?|cups?|nests?)\s+(?:of\s+)?/, "")
    .replace(/^\d+(?:\.\d+)?\s*(?:packages?|packets?|cans?|jars?|bottles?|tins?)\s+(?:of\s+)?/, "")
    .replace(/^(?:half|quarter)\s+(?:a\s+)?/, "")
    .replace(/^1\/2\s+(?:a\s+)?/, "")
    .replace(/^1\/4\s+(?:a\s+)?/, "")
    .replace(/^3\/4\s+(?:a\s+)?/, "")
    .replace(/^\d+\s+(?:large|small|medium)\s+/, "")
    .replace(/^\d+\s+(?:punnets?|pods?|fillets?|portions?|pieces?|tails?|marylands?|wings?)\s+(?:of\s+)?/, "")
    .replace(/^\d+\s+(?:a\s+)?bunch(?:es)?\s+(?:of\s+)?/, "")
    .replace(/^1\/2\s+(?:a\s+)?bunch of\s+/, "")
    .replace(/^bunch of\s+/, "")
    .replace(/^(?:can|cans|package|packages|packet|packets|jar|jars|bottle|bottles|tin|tins)\s+(?:of\s+)?/, "")
    .replace(/^(?:small|medium|large)\s+/, "")
    .replace(/^small\/medium\s+/, "")
    .replace(/^baby\s+/, "")
    .replace(/^(?:sticks?|stalks?)\s+of\s+/, "")
    .replace(/^(?:head|heads)\s+of\s+/, "")
    .replace(/^(?:half|quarter)\s+head\s+of\s+/, "")
    .replace(/^(?:quality|good-quality|italian|polish|french|japanese|plain|skinless|lean|boneless|smoked|active)\s+/, "")
    .replace(/^piece of\s+/, "")
    .replace(/^tin of\s+/, "")
    .replace(/^jar of\s+/, "")
    .replace(/^extra\s+/, "")
    .replace(/^dry-cured\s+/, "")
    .replace(/^dry\s+/, "")
    .replace(/^whole-?wheat\s+/, "")
    .replace(/^(?:coarse|finely|thinly|lightly)\s+/, "")
    .replace(/^ripe\s+/, "")
    .replace(/^mixed-colour\s+/, "")
    .replace(/^mixed colour\s+/, "")
    .replace(/^fresh\s+/, "")
    .replace(/^dried\s+/, "")
    .replace(/^raw\s+/, "")
    .replace(/^cooked\s+/, "")
    .replace(/^frozen\s+/, "")
    .replace(/^shelled\s+/, "")
    .replace(/^unsalted\s+/, "")
    .replace(/^low-salt\s+/, "")
    .replace(/^half-fat\s+/, "")
    .replace(/^natural\s+/, "")
    .replace(/^whole\s+/, "")
    .replace(/^self-raising\s+/, "")
    .replace(/^extra virgin\s+/, "")
    .replace(/^shop-bought\s+/, "")
    .replace(/^hot-smoked\s+/, "")
    .replace(/^freshly squeezed\s+/, "")
    .replace(/^(?:coarse|finely|thinly|lightly|roughly|softly|firmly)\s+/, "")
    .replace(/^(?:grated|shredded|chopped|crushed|mashed|ground|flaked|rolled|diced|cubed|sliced|minced)\s+/, "")
    .replace(/^(?:peeled|seeded|pitted)\s+/, "")
    .replace(/^(?:juice|zest)\s+of\s+/, "")
    .replace(/\s+(?:fillets?|portions?|pieces?|tails?|heads?|cloves?|sprigs?|leaves?|sticks?|stalks?|bulbs?|fronds?|tablespoons?|teaspoons?|tbsp|tsp|cups?|cup|ml|l|g|kg|mg)$/, "")
    .replace(/\s+(?:flakes?|powder|meal|bran|flours?)$/, "")
    .replace(/\s+(?:for\s+serving|to\s+serve|for\s+garnish|for\s+dusting|to\s+season|for\s+steaming|optional)$/, "")
    .replace(/,\s*.*$/, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return null;

  // Single-word / short junk
  const junkWords = ["baking","00","'00'","all purpose","all-purpose","vegetable","peeled",
    "boneless","clarified","gram","juicy","roasted","wholemeal","white spelt",
    "whitespelt","raw","quantity fresh pici or use store-bought",
    "firm","soft","soft plain","skin-on"];
  if (junkWords.includes(cleaned)) return null;

  if (/\bsweetened condensed milk\b/.test(cleaned)) return "sweetened condensed milk";
  if (/\bwhole milk yoghurt\b|\bwhole-milk yogurt\b/.test(cleaned)) return "yoghurt";
  if (/\bdark beer\b|\bstout\b|\bbeer\b/.test(cleaned)) return null;
  if (/\bmalted milk\b/.test(cleaned)) return null;
  if (/\bdextrose\b/.test(cleaned)) return null;
  if (/\borzechowa\b/.test(cleaned)) return null;
  if (/\bdates?\b/.test(cleaned)) return "dates";
  if (/\bhazelnut spread\b|\bhazelnut praline\b|\bpraline paste\b/.test(cleaned)) return "nuts";

  const spiceOrDetailPatterns = [
    /\bbaking powder\b/,
    /\bbicarbonate of soda\b/,
    /\bbaking soda\b/,
    /\byeast\b/,
    /\bcurry powder\b/,
    /\bcurry paste\b/,
    /\bcurry\b/,
    /\bgaram masala\b/,
    /\bmasala\b/,
    /\brogan josh\b/,
    /\bkorma\b/,
    /\bharissa\b/,
    /\bturmeric\b/,
    /\bcumin\b/,
    /\bcardamom\b/,
    /\bcinnamon\b/,
    /\bcloves?\b/,
    /\bfenugreek\b/,
    /\bfennel seeds?\b/,
    /\bblack pepper\b/,
    /\bpeppercorns?\b/,
    /\bchilli powder\b/,
    /\bkashmiri chilli\b/,
    /\bshichimi togarashi\b/,
    /\bschichimi togarashi\b/,
    /\blebanese 7 spice\b/,
    /\bchinese five[- ]spice\b/,
    /\bsaffron\b/,
    /\bginger garlic paste\b/,
    /\bmustard\b/,
    /\bsoy sauce\b/,
    /\bpickle\b/,
    /\bvinegar\b/,
    /\boil\b/,
    /\bbutter\b/,
    /\bsugar\b/,
    /\bsyrup\b/,
    /\bjaggery\b/,
    /\bchutney\b/,
    /\bmixed dried fruit\b/,
    /\bmixed dried fruit & nuts\b/,
    /\bpapp?adams?\b/,
    /\bpapads?\b/,
    /\bappams?\b/,
    /\bstock\b/,
    /\bwater\b/,
    /\brace flour\b/,
    /\bflour\b/,
    /\bsalt\b/,
    /\btamarind\b/,
    /\bkokum\b/,
    /\bpaste\b/,
    /\bpuree\b/,
    /\bpurée\b/,
    /\bcream\b/,
    /\bskim milk\b/,
    /\bcapers?\b/,
    /\bsalad\b/,
    /\bfried curry\b/,
    /\bfried shallot\b/,
    /\bfried garlic\b/,
    /\bvodka\b/,
    /\bliqueur\b/,
    /\bpaprika\b/,
    /\bmarjoram\b/,
    /\ballspice\b/,
    /\bjuniper\b/,
    /\bcaraway\b/,
    /\bghee\b/,
    /\bbreadcrumbs?\b/,
    /\bpanko\b/,
    /\bpotato starch\b/,
    /\bcornflour\b/,
    /\barrowroot\b/,
    /\bcopha\b/,
    /\bglucose\b/,
    /\bkecap manis\b/,
    /\bkewpie mayonnaise\b/,
    /\bmuhammara\b/,
    /\btaratoor\b/,
    /\bfig and sesame jam\b/,
    /\bseeded crackers\b/,
    /\boreo cookies?\b/,
    /\bsmoking chips\b/,
    /\bbread\b/,
    /\bbrioche\b/,
    /\bbuns?\b/,
    /\bwrappers?\b/,
    /\bvanilla (?:bean )?(?:paste|extract)\b/,
    /\bcookie dough\b/,
    /\bsweet bread dough\b/,
    /\bcreme patissiere\b/,
    /\bchantilly cream\b/,
    /\bhoney\b/,
    /\bmilk\b/,
    /\bcocoa\b/,
    /\bcacao\b/,
    /\bmayonnaise\b/,
    /\bworcestershire\b/,
    /\bmirin\b/,
    /\boyster sauce\b/,
    /\bsake\b/,
    /\brum\b/,
    /\bwhisky\b/,
    /\bmadeira\b/,
    /\bamaretto\b/,
    /\bkirsch\b/,
    /\brose water\b/,
    /\brose petals?\b/,
    /\bstar anise\b/,
    /\bbaharat\b/,
    /\bras el hanout\b/,
    /\bza'atar\b/,
    /\bsriracha\b/,
    /\bpomegranate dressing\b/,
    /\bevaporated milk\b/,
    /\bvanilla bean\b/,
    /\bvanilla pod\b/,
    /\bpuff pastry\b/,
    /\bfilo pastry\b/,
    /\bsourdough\b/,
    /\bflatbreads?\b/,
    /\bkecap\b/,
    /\bmiso\b/,
    /\bsea herbs\b/,
    /\btoum\b/,
    /\bgochujang\b/,
    /\bkasoori methi\b/,
    /\bcornstarch\b/,
    /\bcustard\b/,
    /\bcrème anglaise\b/,
    /\bfive[- ]spice\b/,
    /\bsambal\b/,
    /\burucum\b|\bannatto\b|\bachiote\b/,
    /\bnaan\b|\bchapat(?:t)?is?\b/,
    /\bgingersnap\b|\bbiscoff\b/,
    /\bdipping sauce\b/,
    /\bhome-?made\b/,
  ];
  if (spiceOrDetailPatterns.some((re) => re.test(cleaned))) return null;

  const aliasPatterns = [
    { re: /\bspaghetti\b|\blinguine\b|\borecchiette\b|\btagliatelle\b|\bpasta\b|\bpici\b/, value: "pasta" },
    { re: /\bshin of beef\b|\bbeef\b|\bveal\b/, value: "beef" },
    { re: /\bporridge oats?\b|\boats?\b/, value: "oats" },
    { re: /\bbaby beets?\b|\bbeets?\b|\bbeetroot\b/, value: "beetroots" },
    { re: /\bespresso\b|\bcoffee\b/, value: "coffee" },
    { re: /\bcoriander\b|\bcilantro\b/, value: "coriander" },
    { re: /\bparsley\b|\btarragon\b|\bsage\b|\bthyme\b|\bbasil\b|\bchervil\b|\bchives?\b/, value: "herbs" },
    { re: /\bdill\b/, value: "dill" },
    { re: /\bmint\b/, value: "mint" },
    { re: /\brosemary\b/, value: "rosemary" },
    { re: /\boregano\b/, value: "oregano" },
    { re: /\bcauliflowers?\b/, value: "cauliflower" },
    { re: /\bmango(es)?\b/, value: "mango" },
    { re: /\bapples?\b/, value: "apple" },
    { re: /\bbananas?\b/, value: "banana" },
    { re: /\bberries?\b|\bblackberries?\b|\bblueberries?\b|\braspberries?\b|\bstrawberries?\b|\bcranberries?\b|\bmulberries?\b|\bcherries?\b/, value: "berries" },
    { re: /\bbrovolli\b|\bbrocolli\b|\bbroccoli(?: florets?)?\b/, value: "broccoli" },
    { re: /\bginger\b/, value: "ginger" },
    { re: /\bgalangal\b|\bglangal\b/, value: "galangal" },
    { re: /\bhorseradish\b/, value: "horseradish" },
    { re: /\bred fresno chil(?:e|i)\b|\bchilli(es)?\b|\bchiles?\b/, value: "chillies" },
    { re: /\bcurry leaves?\b|\bfried curry leaves?\b/, value: "curry leaves" },
    { re: /\bolives?\b/, value: "olives" },
    { re: /\bpeppers?\b/, value: "peppers" },
    { re: /\bbay(?: leaf)?\b/, value: "bay leaf" },
    { re: /\bbaba ganoush\b/, value: "eggplant" },
    { re: /\basparagus\b/, value: "asparagus" },
    { re: /\bshallots?\b/, value: "shallots" },
    { re: /\bleeks?\b/, value: "leeks" },
    { re: /\bonions?\b|spring onions?/, value: "onions" },
    { re: /\bcelery(?: stick| sticks| stalk| stalks)?\b/, value: "celery" },
    { re: /\bguanciale\b|\bpork\b|\bsmoked pork belly\b|\bpolish smoked ring sausage\b|\bwiejska kielbasa\b|\bkaiserfleisch\b|\bsausage meat\b|\bnduja\b|\bbacon\b/, value: "pork" },
    { re: /\bduck\b/, value: "duck" },
    { re: /\bchicken\b/, value: "chicken" },
    { re: /\blamb\b/, value: "lamb" },
    { re: /\brabbit\b/, value: "rabbit" },
    { re: /\btuna\b/, value: "tuna" },
    { re: /\blobster\b/, value: "lobster" },
    { re: /\bsalmon fillets?\b|\bsalmon\b/, value: "salmon" },
    { re: /\brainbow trout\b|\btrout\b|\bwhite fish\b|\bhaddock\b|\bbarramundi\b|\bmahi mahi\b|\bbass groper\b|\bsnapper\b|\bjohn dory\b|\brockling\b|\bfish\b/, value: "fish" },
    { re: /\bmussels?\b|\bclams?\b|\bvongole\b/, value: "shellfish" },
    { re: /\bking prawns?\b|\btiger prawns?\b|\bprawns?\b|\bshrimp\b/, value: "prawns" },
    { re: /\bchipolatas?\b|\bsausage(s)?\b/, value: "sausages" },
    { re: /\bbroad beans?\b|\bsoya beans?\b|\bwhite beans?\b|\bbutter beans?\b|\bcannellini\b|\bborlotti\b/, value: "beans" },
    { re: /\blentils?\b/, value: "lentils" },
    { re: /\bchickpeas?\b/, value: "chickpeas" },
    { re: /\bmung bean sprouts?\b|\bsprouts?\b/, value: "sprouts" },
    { re: /\bchia\b|\blinseeds?\b|\bflaxseeds?\b|\bsunflower seeds?\b|\bpepitas\b|\bpumpkin seeds?\b|\bsesame seeds?\b|\bpoppyseeds?\b|\bpoppy seeds?\b|\bpomegranate seeds?\b|\bseeds?\b/, value: "seeds" },
    { re: /\bcornmeal\b|\bsemolina\b|\bpolenta\b/, value: "polenta" },
    { re: /\bamaranth\b|\bsorghum\b|\bvialone nano rice\b|\bfreekeh\b|\bmixed wild rice\b|\brice\b|\bcouscous\b|\bquinoa\b|\bspelt\b|\bbuckwheat\b|\bgrains?\b/, value: "grains" },
    { re: /\bwalnuts?\b|\balmonds?\b|\bcashews?\b|\bhazelnuts?\b|\bpistachios?\b|\bpeanuts?\b|\bpecans?\b|\bmacadamias?\b|\bnuts?\b/, value: "nuts" },
    { re: /\bcherry tomato(?:es)?\b|\bnapoli tomato sauce\b|\btomato sauce\b|\bpassata\b|\btomato(?:es)?\b/, value: "tomatoes" },
    { re: /\bradicchio\b/, value: "radicchio" },
    { re: /\bcourgettes?\b|\bzucchini\b|\bzuchinni\b/, value: "zuchinni" },
    { re: /\baubergines?\b|\beggplants?\b|\bbrinjal\b/, value: "eggplant" },
    { re: /\brainbow chard\b|\bchard\b/, value: "chard" },
    { re: /\bfennel(?: bulb| bulbs| fronds)?\b/, value: "fennel" },
    { re: /\bcavolo nero\b|\bkale\b|\bleafy greens?\b|\bgreens\b/, value: "greens" },
    { re: /\bfield mushrooms?\b|\bbutton mushrooms?\b|\bmushrooms?\b|\bporcini\b/, value: "mushrooms" },
    { re: /\banchov(?:y|ies)\b/, value: "anchovy" },
    { re: /\bdark chocolate\b|\bchocolate\b/, value: "chocolate" },
    { re: /\bparmigiano reggiano\b|\bparm\b|\bparmesan\b|\bmanchego\b|\bfeta\b|\bred leicester\b|\bricotta\b|\bpecorino\b|\bstracciatella\b|\bgruy[eè]re\b|\bemmenthaler\b|\bfontina\b|\bmozzarella\b|\bcheddar\b|\bblue cheese\b|\broquefort\b|\bgorgonzola\b|\blancashire\b|\bmascarpone\b|\bcheeses?\b|\bcheese\b/, value: "cheese" },
    { re: /\byoghurt\b|\byogurt\b|creme fraiche|crème fraîche|buttermilk|\bkefir\b|\blabneh?\b/, value: "yoghurt" },
    { re: /\blivers?\b/, value: "liver" },
    { re: /\bspinach\b/, value: "spinach" },
    { re: /\bice cream\b/, value: "ice cream" },
    { re: /\bmeringues?\b/, value: "meringue" },
    { re: /\beggs?\b/, value: "eggs" },
    { re: /\bgarlic\b/, value: "garlic" },
    { re: /\bcarrots?\b/, value: "carrot" },
    { re: /\bcoconut\b/, value: "coconut" },
    { re: /\bdry white wine\b|\bwhite wine\b|\bvermouth\b|\bwine\b/, value: "wine" },
    { re: /\bwhole ?wheat japanese noodles\b|\bramen noodles?\b|\bnoodles\b/, value: "noodles" },
    { re: /\bpotato(?:es)?\b/, value: "potato" },
    { re: /\bsauerkraut\b|\bcabbage\b/, value: "cabbage" },
    { re: /\bwatercress\b|\bcress\b/, value: "watercress" },
    { re: /\blettuce\b|\bcos lettuces?\b|\biceberg lettuces?\b/, value: "lettuce" },
    { re: /\barugula\b|\brocket\b/, value: "rocket" },
    { re: /\bcucumbers?\b|\bpersian cucumbers?\b/, value: "cucumber" },
    { re: /\bcorn\b|\bsweetcorn\b/, value: "corn" },
    { re: /\bpears?\b/, value: "pear" },
    { re: /\bgelatine\b|\bgelatin\b/, value: "gelatine" },
    { re: /\bkombu\b/, value: "kombu" },
    { re: /\bnori\b/, value: "nori" },
    { re: /\btapioca(?: starch)?\b/, value: "tapioca" },
    { re: /\bhalva\b/, value: "halva" },
    { re: /\bsweetened condensed milk\b/, value: "sweetened condensed milk" },
    { re: /\blemons?\b/, value: "lemon" },
    { re: /\blimes?\b|\bkaffir lime\b|\bmakrut lime\b/, value: "limes" },
    { re: /\boranges?\b/, value: "orange" },
    { re: /\bmandarins?\b/, value: "mandarin" },
    { re: /\bbresaola\b|\bprosciutto\b/, value: "cured meat" },
    { re: /\bpineapple\b/, value: "pineapple" },
    { re: /\bplums?\b/, value: "plums" },
    { re: /\bfigs?\b/, value: "figs" },
    { re: /\bpeas\b/, value: "peas" },
    { re: /\bpumpkin\b|\bbutternut squash\b|\bbutternut\b|\bkabocha\b|\bcrown prince pumpkin\b/, value: "pumpkin" },
    { re: /\blemongrass\b/, value: "lemongrass" },
    { re: /\bceleriac\b/, value: "celeriac" },
    { re: /\bkohlrabi\b/, value: "kohlrabi" },
    { re: /\bsumac\b/, value: "sumac" },
    { re: /\bdukkah\b/, value: "dukkah" },
    { re: /\btahini\b/, value: "tahini" },
    { re: /\bpomegranate\b/, value: "pomegranate" },
    { re: /\bavocado\b/, value: "avocado" },
    { re: /\bradish(?:es)?\b/, value: "radishes" },
    { re: /\btangelos?\b/, value: "tangelo" },
    { re: /\btangerines?\b/, value: "tangerine" },
    { re: /\bnutmeg\b/, value: "nutmeg" },
    { re: /\bpaneer\b/, value: "paneer" },
    { re: /\btofu\b/, value: "tofu" },
    { re: /\bpassion ?fruits?\b/, value: "passionfruit" },
    { re: /\bokra\b/, value: "okra" },
    { re: /\bsquid\b|\bcalamari\b/, value: "squid" },
    { re: /\bcrab(?:meat)?\b/, value: "crab" },
    { re: /\bgoat\b/, value: "goat" },
    { re: /\bjam\b/, value: "jam" },
  ];

  for (const alias of aliasPatterns) {
    if (alias.re.test(cleaned)) return alias.value;
  }

  return cleaned || raw;
}

function titleCaseIngredient(value) {
  return value.replace(/\b\w/g, (c) => c.toUpperCase());
}

function getIndexableIngredients(recipe) {
  return recipe.indexIngredients || recipe.ingredients;
}

function buildIndex(recipes) {
  const map = {};
  recipes.forEach(r => {
    getIndexableIngredients(r).forEach(ing => {
      const key = normalizeIngredientForIndex(ing);
      if (!key) return;
      if (!map[key]) map[key] = { display: titleCaseIngredient(key), recipes: [] };
      map[key].recipes.push(r.id);
    });
  });
  return map;
}

// Build author → recipes map
function buildAuthorIndex(recipes) {
  const map = {};
  recipes.forEach(r => {
    const key = r.author;
    if (!map[key]) map[key] = { books: new Set(), recipes: [] };
    map[key].recipes.push(r.id);
    map[key].books.add(r.book);
  });
  return map;
}

const INDEX = buildIndex(RECIPES);
const AUTHOR_INDEX = buildAuthorIndex(RECIPES);

const ALL_INGREDIENTS = Object.keys(INDEX).sort();


// ══════════════════════════════════════════════════════
//  AUTHOR METADATA
// ══════════════════════════════════════════════════════
const AUTHOR_META = {
  "Yotam Ottolenghi":   { initials:"YO", color:"#2C6B8A", bg:"rgba(44,107,138,0.12)",  desc:"The Ottolenghi Test Kitchen series distils the creativity of Yotam Ottolenghi and his team into inventive, pantry-driven cooking. OTK: Extra Good Things builds flavour from scratch with bold, reusable components." },
  "Danielle Alvarez":   { initials:"DA", color:"#8B5E3C", bg:"rgba(139,94,60,0.12)",  desc:"Sydney-based chef and restaurateur whose cooking draws on California and Mediterranean influences. Always Add Lemon is a love letter to bright, generous, seasonal food." },
  "Jamie Oliver":       { initials:"JO", color:"#C05A2C", bg:"rgba(192,90,44,0.12)",  desc:"Quick, fresh and accessible recipes stripped back to their essentials. Jamie's 5 Ingredients collection proves great cooking doesn't need to be complicated." },
  "Donna Hay":          { initials:"DH", color:"#7A8C6E", bg:"rgba(122,140,110,0.12)", desc:"Elegant, beautifully balanced recipes from Australia's queen of accessible food styling. Donna's Balanced collection focuses on wholesome, fuss-free everyday cooking." },
  "Emelia Jackson":     { initials:"EJ", color:"#D4A847", bg:"rgba(212,168,71,0.12)",  desc:"Joyful baking from MasterChef Australia winner Emelia Jackson. Her recipes celebrate the pleasure of making something truly wonderful from scratch." },
  "Christine Mansfield":{ initials:"CM", color:"#8B4B8B", bg:"rgba(139,75,139,0.12)", desc:"A masterclass in the depth and complexity of Indian cuisine. Christine brings warmth and expertise to spiced dishes, aromatic chutneys and fragrant curries." },
  "Joseph Abboud":      { initials:"JA", color:"#C05A2C", bg:"rgba(192,90,44,0.12)",  desc:"Modern Middle Eastern cooking from one of Melbourne's finest chefs. Rumi's recipes are bold, generous and deeply rooted in the flavours of the Levant." },
  "Andrew McConnell":   { initials:"AM", color:"#2C6B8A", bg:"rgba(44,107,138,0.12)",  desc:"Refined, produce-driven cooking from the mind behind Melbourne's Supernormal and Cumulus Inc. Andrew's recipes are relaxed but technically impeccable." },
  "Andreas Papadakis":  { initials:"AP", color:"#8A2C2C", bg:"rgba(138,44,44,0.12)",   desc:"The soul of an Italian trattoria in Melbourne's Fitzroy. Andreas's Tipo 00 recipes bring handmade pasta and honest Italian cooking to the home kitchen." },
  "Molly Baz":          { initials:"MB", color:"#2C8A5A", bg:"rgba(44,138,90,0.12)",   desc:"Bold, confident and endlessly useful. Molly's Cook This Book teaches you to think like a cook, with recipes designed to build real kitchen instincts." },
  "Benny Roff":         { initials:"BR", color:"#6B4C35", bg:"rgba(107,76,53,0.12)",   desc:"The warmth and wit of Eastern European food told through a distinctly Melbourne lens. Benny's Borscht, Vodka & Tears is food with history and heart." },
  "Nino Zoccali":       { initials:"NZ", color:"#C0882C", bg:"rgba(192,136,44,0.12)",  desc:"Celebrating the food of Venice and the northern Italian kitchen. Nino's Venetian Republic is a love letter to lagoon cooking and the pleasures of the table." },
  "Adam Liaw":          { initials:"AL", color:"#2C6B6B", bg:"rgba(44,107,107,0.12)",  desc:"Clear-eyed, accessible weeknight cooking from MasterChef Australia winner and food journalist Adam Liaw. Tonight's Dinner is dinner, sorted." },
  "Nicola Lamb":        { initials:"NL", color:"#8A5C2C", bg:"rgba(138,92,44,0.12)",   desc:"A technically precise and endlessly inspiring baking book from Nicola Lamb. Sift demystifies the science behind pastry, bread and patisserie with warmth and clarity." },
  "Brooke Bellamy":     { initials:"BB", color:"#D4A847", bg:"rgba(212,168,71,0.12)", desc:"The Brisbane baker behind Brooki Bakehouse, whose enormous New York-style cookies built a global following. Bake with Brooki brings the bakery's formulas home." },
  "Natalie Paull":      { initials:"NP", color:"#9C6B4A", bg:"rgba(156,107,74,0.12)", desc:"Melbourne's most exacting baker, from the much-missed Beatrix. Another Slice is generous with technique, tolerances and the reasoning behind every gram." },
  "Ixta Belfrage":      { initials:"IB", color:"#5A8A2C", bg:"rgba(90,138,44,0.12)",  desc:"Bold, layered flavour drawn from Brazil, Mexico and Italy. Fusão is a love letter to her mother's Brazil, built on chilli, coconut, cassava and urucum." },
  "Claire Saffitz":     { initials:"CS", color:"#6B5CA5", bg:"rgba(107,92,165,0.12)", desc:"Meticulous, deeply tested American baking with the reasoning shown. What's for Dessert grades every recipe by difficulty and flags exactly where it can go wrong." },
  "Tracey Lister & Andreas Pohl": { initials:"TL", color:"#1F7A6B", bg:"rgba(31,122,107,0.12)", desc:"Written from the Hanoi Cooking Centre, Real Vietnamese Cooking is a regional, street-level guide to the herbs, broths and dipping sauces of Vietnam." },
  "Meera Sodha":        { initials:"MS", color:"#C74A3C", bg:"rgba(199,74,60,0.12)",  desc:"Gujarati heritage, a Lincolnshire childhood and a cook's eye for vegetables. Dinner is unfussy vegetarian and vegan food with real spice confidence." },
  "Shamil & Kavi Thakrar": { initials:"ST", color:"#A8452C", bg:"rgba(168,69,44,0.12)", desc:"The cousins behind Dishoom, written with executive chef Naved Nasir. From Bombay with Love recreates the Irani cafes of old Bombay, from the first-day-of-the-week bacon naan to the black daal." },
  "Rosa Cienfuegos":    { initials:"RC", color:"#2E7D5B", bg:"rgba(46,125,91,0.12)",  desc:"The Sydney tamaleria owner who cooks the Mexico City food she grew up with. Comida Mexicana is street food, salsas and antojitos, unapologetically home-style." },
  "Vicky Bennison":     { initials:"VB", color:"#A0803A", bg:"rgba(160,128,58,0.12)", desc:"The filmmaker behind the Pasta Grannies films, recording Italian women in their eighties and nineties making pasta by hand before the knowledge goes." },
  "Simon Bajada":       { initials:"SB", color:"#4A6B8A", bg:"rgba(74,107,138,0.12)", desc:"An Australian food writer and photographer living in Stockholm. Baltic maps the rye, dairy, forest and preserving traditions of Estonia, Latvia and Lithuania." },
  "Tama Carey":         { initials:"TC", color:"#CC7A22", bg:"rgba(204,122,34,0.12)", desc:"Chef at Sydney's Lankan Filling Station. Lanka Food is Sri Lankan cooking taken seriously: two curry powders, coconut everywhere, and heat that is built rather than added." },
  "Emma Warren":        { initials:"EW", color:"#A63A3A", bg:"rgba(166,58,58,0.12)",  desc:"Spanish home cooking from a cook who learned it in Catalan and Balearic kitchens. Spanish at Home is sofrit, picada and long braises, the foundations rather than the flourishes." },
  "Helen Goh":          { initials:"HG", color:"#B0583F", bg:"rgba(176,88,63,0.12)", desc:"Ottolenghi's long-time pastry collaborator and co-author of Sweet, writing from Melbourne and London. Baking and the Meaning of Life is baking as an act of giving, remembering and belonging, with the precision to back it up." }
};

// ══════════════════════════════════════════════════════
//  CATEGORY METADATA
// ══════════════════════════════════════════════════════
const CAT_META = {
  "Dessert":            { icon:"🍮", bg:"rgba(192,90,44,0.08)",   grad:"linear-gradient(135deg,#C05A2C,#D4A847)", img:"images/categories/dessert.webp" },
  "Poultry":            { icon:"🍗", bg:"rgba(212,168,71,0.09)",  grad:"linear-gradient(135deg,#D4A847,#7A8C6E)", img:"images/categories/poultry.webp" },
  "Vegetarian":         { icon:"🥦", bg:"rgba(122,140,110,0.09)", grad:"linear-gradient(135deg,#7A8C6E,#2C8A5A)", img:"images/categories/vegetarian.webp" },
  "Seafood":            { icon:"🦐", bg:"rgba(44,107,138,0.09)",  grad:"linear-gradient(135deg,#2C6B8A,#7A8C6E)", img:"images/categories/seafood.webp" },
  "Salads":             { icon:"🥗", bg:"rgba(122,140,110,0.09)", grad:"linear-gradient(135deg,#7A8C6E,#D4A847)", img:"images/categories/salads.webp" },
  "Baking":             { icon:"🎂", bg:"rgba(212,168,71,0.09)",  grad:"linear-gradient(135deg,#D4A847,#C05A2C)", img:"images/categories/baking.webp" },
  "Cakes":              { icon:"🍰", bg:"rgba(192,90,44,0.08)",   grad:"linear-gradient(135deg,#C05A2C,#D4A847)", img:"images/categories/cakes.webp" },
  "Breads":             { icon:"🍞", bg:"rgba(192,136,44,0.08)",  grad:"linear-gradient(135deg,#C0882C,#D4A847)", img:"images/categories/breads.webp" },
  "Breakfast":          { icon:"🍳", bg:"rgba(192,90,44,0.08)",   grad:"linear-gradient(135deg,#C05A2C,#D4A847)", img:"images/categories/breakfast.webp" },
  "Beef":               { icon:"🥩", bg:"rgba(138,44,44,0.08)",   grad:"linear-gradient(135deg,#8A2C2C,#C05A2C)", img:"images/categories/beef.webp" },
  "Pork":               { icon:"🥓", bg:"rgba(192,90,44,0.08)",   grad:"linear-gradient(135deg,#C05A2C,#8A2C2C)", img:"images/categories/pork.webp" },
  "Snacks":             { icon:"🧆", bg:"rgba(212,168,71,0.08)",  grad:"linear-gradient(135deg,#D4A847,#7A8C6E)", img:"images/categories/snacks.webp" },
  "Lamb":               { icon:"🫕", bg:"rgba(138,92,44,0.08)",   grad:"linear-gradient(135deg,#8A5C2C,#C05A2C)", img:"images/categories/lamb.webp" },
  "Pasta":              { icon:"🍝", bg:"rgba(192,136,44,0.09)",  grad:"linear-gradient(135deg,#C0882C,#C05A2C)", img:"images/categories/pasta.webp" },
  "Pickles & Chutneys": { icon:"🫙", bg:"rgba(122,140,110,0.09)", grad:"linear-gradient(135deg,#7A8C6E,#D4A847)", img:"images/categories/pickles.webp" },
  "Soup & Noodles":     { icon:"🍜", bg:"rgba(44,107,138,0.09)",  grad:"linear-gradient(135deg,#2C6B8A,#7A8C6E)", img:"images/categories/soup-and-noodles.webp" },
  "Curries":            { icon:"🍛", bg:"rgba(192,136,44,0.09)", grad:"linear-gradient(135deg,#C0882C,#8A2C2C)", img:"images/categories/curries.webp" },
  "Dumplings":          { icon:"🥟", bg:"rgba(192,90,44,0.08)",   grad:"linear-gradient(135deg,#C05A2C,#D4A847)", img:"images/categories/dumplings.webp" },
  "Basics":             { icon:"🧂", bg:"rgba(107,76,53,0.08)",   grad:"linear-gradient(135deg,#6B4C35,#9C8B7A)", img:"images/categories/basics.webp" },
  "Risotto":            { icon:"🍚", bg:"rgba(192,136,44,0.09)",  grad:"linear-gradient(135deg,#C0882C,#D4A847)", img:"images/categories/risotto.webp" },
  "Game":               { icon:"🦌", bg:"rgba(107,76,53,0.08)",   grad:"linear-gradient(135deg,#6B4C35,#8A2C2C)", img:"images/categories/game.webp" },
  "Drinks":             { icon:"🍹", bg:"rgba(138,44,44,0.08)",   grad:"linear-gradient(135deg,#8A2C2C,#C0882C)", img:"images/categories/drinks.webp" }
};

// ══════════════════════════════════════════════════════
//  SHARED UTILITIES
// ══════════════════════════════════════════════════════
function groupByLetter(arr) {
  const g = {};
  arr.forEach(item => { const l = item[0].toUpperCase(); (g[l]||(g[l]=[])).push(item); });
  return g;
}

function normalizeIng(ingredient) {
  if (!ingredient) return null;
  return Object.keys(INDEX).find(key =>
    INDEX[key].display.toLowerCase() === ingredient.toLowerCase() ||
    ingredient.toLowerCase().includes(INDEX[key].display.toLowerCase())
  ) || null;
}

function safeid(str) { return String(str).replace(/[^a-z0-9]/gi,'_'); }

// Some recipes store a yield ("Makes 12 buns") rather than a serving count, so
// the "Serves" prefix has to be dropped or swapped out - not doubled up into
// "Serves Makes 12 buns".
function servesParts(serves) {
  const v = String(serves || '?').trim();
  const m = v.match(/^makes\s+(.*)$/i);
  return m ? { label: 'Makes', value: m[1] } : { label: 'Serves', value: v };
}
function servesLabel(serves) {
  const p = servesParts(serves);
  return p.label + ' ' + p.value;
}

function escHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

function loadFavs() {
  try { return new Set(JSON.parse(localStorage.getItem('lv_favs')||'[]')); } catch { return new Set(); }
}
function saveFavs(favIds) {
  try { localStorage.setItem('lv_favs', JSON.stringify([...favIds])); } catch {}
}

// ══════════════════════════════════════════════════════
//  SHARED CARD RENDERER
// ══════════════════════════════════════════════════════
function recipeCardHtml(r, favIds) {
  const summary = RECIPE_SUMMARIES[r.id] || '';
  const isFav = favIds && favIds.has(r.id);
  return `
    <a href="recipe.html?id=${r.id}" class="r-card">
      <button class="r-fav-btn ${isFav?'is-on':''}" data-fav="${r.id}" aria-label="Favourite">${isFav?'❤️':'♡'}</button>
      <div class="r-cat">${escHtml(r.category)} · ${escHtml(r.author)}</div>
      <div class="r-title">${escHtml(r.title)}</div>
      <div class="r-meta">
        <span>⏱ ${escHtml(r.time)}</span>
        <span>👤 ${escHtml(servesLabel(r.serves))}</span>
        ${r.ingredients.length ? `<span>🥕 ${r.ingredients.length} ingredients</span>` : ''}
      </div>
      <p class="r-summary">${summary}</p>
    </a>`;
}

function attachFavListeners(container, favIds) {
  container.querySelectorAll('[data-fav]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      const id = parseInt(btn.dataset.fav);
      const adding = !favIds.has(id);
      if (adding) favIds.add(id); else favIds.delete(id);
      saveFavs(favIds);
      btn.textContent = favIds.has(id) ? '❤️' : '♡';
      btn.classList.toggle('is-on', favIds.has(id));
      if (window.sbSyncFav) window.sbSyncFav(id, adding);
    });
  });
}

// Expose globals for auth.js search (IIFE can't see const from other scripts)
window.RECIPES = RECIPES;
