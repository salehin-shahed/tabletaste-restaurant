/* TableTaste sample menu — swap these dishes for a real restaurant's menu. */
const MENU = [
  { id: "s1", name: "Whipped Goat's Cheese & Honey", category: "Starters", price: 9.5, kcal: 340, minutes: 10, rating: 4.8, tags: ["vegetarian", "popular"], desc: "Sourdough crisp, thyme honey, toasted walnuts and rocket." },
  { id: "s2", name: "Crispy Calamari, Lemon Aioli", category: "Starters", price: 10.5, kcal: 420, minutes: 12, rating: 4.7, tags: ["popular"], desc: "Lightly spiced batter, smoked paprika and charred lemon." },
  { id: "s3", name: "Roasted Tomato Soup", category: "Starters", price: 7.5, kcal: 260, minutes: 8, rating: 4.6, tags: ["vegan", "vegetarian", "gluten-free"], desc: "Slow-roasted tomatoes, basil oil and grilled focaccia on the side." },
  { id: "s4", name: "Chicken Wings, Gochujang Glaze", category: "Starters", price: 9.0, kcal: 510, minutes: 14, rating: 4.9, tags: ["spicy", "popular"], desc: "Sticky chilli glaze, sesame, spring onion and cooling ranch." },
  { id: "s5", name: "Burrata & Heritage Tomatoes", category: "Starters", price: 11.0, kcal: 380, minutes: 8, rating: 4.8, tags: ["vegetarian", "gluten-free"], desc: "Creamy burrata, aged balsamic, basil and sea salt." },

  { id: "m1", name: "Pan-Seared Salmon", category: "Mains", price: 21.5, kcal: 640, minutes: 20, rating: 4.9, tags: ["gluten-free", "popular"], desc: "Crushed new potatoes, samphire, lemon butter and dill." },
  { id: "m2", name: "Smash Burger, Aged Cheddar", category: "Mains", price: 16.5, kcal: 890, minutes: 16, rating: 4.8, tags: ["popular"], desc: "Double smashed patties, house sauce, pickles and skin-on fries." },
  { id: "m3", name: "Wild Mushroom Risotto", category: "Mains", price: 17.0, kcal: 610, minutes: 22, rating: 4.7, tags: ["vegetarian", "gluten-free"], desc: "Arborio rice, porcini, parmesan crisp and truffle oil." },
  { id: "m4", name: "Thai Green Curry", category: "Mains", price: 16.0, kcal: 580, minutes: 18, rating: 4.7, tags: ["vegan", "vegetarian", "gluten-free", "spicy"], desc: "Coconut curry, aubergine, bamboo shoots, Thai basil and jasmine rice." },
  { id: "m5", name: "Chicken Parmigiana", category: "Mains", price: 18.5, kcal: 820, minutes: 20, rating: 4.8, tags: ["popular"], desc: "Breaded chicken, tomato sugo, mozzarella and rocket salad." },
  { id: "m6", name: "Fish & Chips, Tartare Sauce", category: "Mains", price: 17.5, kcal: 940, minutes: 18, rating: 4.6, tags: [], desc: "Beer-battered haddock, triple-cooked chips, mushy peas." },

  { id: "g1", name: "28-Day Aged Ribeye (300g)", category: "Grill", price: 29.5, kcal: 780, minutes: 25, rating: 5.0, tags: ["gluten-free", "popular"], desc: "Peppercorn sauce, watercress and beef-fat chips." },
  { id: "g2", name: "Harissa Lamb Chops", category: "Grill", price: 24.0, kcal: 690, minutes: 22, rating: 4.8, tags: ["spicy", "gluten-free"], desc: "Mint yoghurt, pomegranate and charred flatbread." },
  { id: "g3", name: "Charred Cauliflower Steak", category: "Grill", price: 15.5, kcal: 430, minutes: 18, rating: 4.6, tags: ["vegan", "vegetarian", "gluten-free"], desc: "Romesco sauce, almond dukkah and herb salad." },
  { id: "g4", name: "BBQ Short Rib", category: "Grill", price: 23.5, kcal: 860, minutes: 24, rating: 4.9, tags: ["popular"], desc: "Twelve-hour rib, bourbon glaze, slaw and pickled onion." },

  { id: "d1", name: "Dark Chocolate Fondant", category: "Desserts", price: 9.0, kcal: 520, minutes: 14, rating: 5.0, tags: ["vegetarian", "popular"], desc: "Molten centre, salted caramel and vanilla bean ice cream." },
  { id: "d2", name: "Basque Cheesecake", category: "Desserts", price: 8.5, kcal: 460, minutes: 8, rating: 4.9, tags: ["vegetarian", "popular"], desc: "Caramelised top, macerated strawberries and basil sugar." },
  { id: "d3", name: "Coconut Panna Cotta", category: "Desserts", price: 8.0, kcal: 340, minutes: 8, rating: 4.6, tags: ["vegan", "vegetarian", "gluten-free"], desc: "Mango coulis, toasted coconut and mint." },
  { id: "d4", name: "Sticky Toffee Pudding", category: "Desserts", price: 8.5, kcal: 610, minutes: 12, rating: 4.8, tags: ["vegetarian"], desc: "Date sponge, toffee sauce and clotted cream." },

  { id: "r1", name: "Fresh Mint Lemonade", category: "Drinks", price: 5.0, kcal: 120, minutes: 5, rating: 4.7, tags: ["vegan", "vegetarian", "gluten-free"], desc: "Hand-pressed lemons, mint and sparkling water." },
  { id: "r2", name: "Cold Brew Tonic", category: "Drinks", price: 5.5, kcal: 60, minutes: 5, rating: 4.6, tags: ["vegan", "vegetarian", "gluten-free"], desc: "18-hour cold brew over artisan tonic with orange peel." },
  { id: "r3", name: "Berry Garden Mocktail", category: "Drinks", price: 7.0, kcal: 140, minutes: 6, rating: 4.8, tags: ["vegan", "vegetarian", "gluten-free", "popular"], desc: "Muddled berries, elderflower, lime and soda." },
  { id: "r4", name: "Spiced Ginger Fizz", category: "Drinks", price: 6.0, kcal: 110, minutes: 5, rating: 4.5, tags: ["vegan", "vegetarian", "gluten-free", "spicy"], desc: "Fresh ginger, chilli honey and lime — warming, not fiery." },
  { id: "r5", name: "Flat White", category: "Drinks", price: 3.8, kcal: 90, minutes: 4, rating: 4.9, tags: ["vegetarian", "gluten-free", "popular"], desc: "Double shot, velvet steamed milk, single-origin beans." }
];

const CATEGORIES = ["All", "Starters", "Mains", "Grill", "Desserts", "Drinks"];
const SERVICE_RATE = 0.10;
const TIME_SLOTS = ["12:00", "12:30", "13:00", "13:30", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];
