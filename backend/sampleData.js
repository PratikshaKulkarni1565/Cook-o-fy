const mongoose = require('mongoose');
const Recipe = require('./models/Recipe');

const sampleRecipes = [
  {
    name: 'Chocolate Mug Cake',
    category: 'quick',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800',
    time: '5 min',
    difficulty: 'Easy',
    servings: 1,
    ingredients: ['4 tbsp all-purpose flour', '4 tbsp granulated sugar', '2 tbsp cocoa powder', '1 egg', '3 tbsp milk', '3 tbsp vegetable oil', '3 tbsp chocolate chips', 'Splash of vanilla extract', 'Pinch of salt'],
    instructions: ['Add flour, sugar, cocoa powder, and salt to a large microwave-safe mug and mix', 'Add egg and mix thoroughly', 'Pour in milk, oil, and vanilla extract and mix until smooth', 'Fold in chocolate chips', 'Microwave on high for 90 seconds to 2 minutes', 'Let cool for 2 minutes before eating', 'Top with ice cream or whipped cream if desired'],
    nutrition: { calories: 450, protein: '8g', carbs: '52g', fat: '24g' },
    tags: ['quick', 'dessert', 'microwave', 'chocolate']
  },
  {
    name: 'Avocado Toast',
    category: 'healthy',
    image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=800',
    time: '5 min',
    difficulty: 'Easy',
    servings: 1,
    ingredients: ['2 slices whole grain bread', '1 ripe avocado', '1 tsp lemon juice', 'Salt and pepper to taste', 'Red pepper flakes (optional)', 'Cherry tomatoes (optional)', 'Everything bagel seasoning (optional)'],
    instructions: ['Toast bread until golden and crispy', 'Cut avocado in half and remove pit', 'Scoop avocado into a bowl and mash with fork', 'Add lemon juice, salt, and pepper to mashed avocado', 'Spread avocado mixture evenly on toasted bread', 'Top with cherry tomatoes, red pepper flakes, or everything bagel seasoning', 'Serve immediately'],
    nutrition: { calories: 340, protein: '10g', carbs: '36g', fat: '18g' },
    tags: ['healthy', 'vegetarian', 'quick', 'breakfast']
  },
  {
    name: 'Spaghetti Carbonara',
    category: 'cravings',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800',
    time: '25 min',
    difficulty: 'Medium',
    servings: 4,
    ingredients: ['400g spaghetti', '200g pancetta or guanciale', '4 large egg yolks', '1 whole egg', '100g Pecorino Romano cheese (grated)', '100g Parmesan cheese (grated)', 'Black pepper (freshly ground)', 'Salt for pasta water'],
    instructions: ['Bring large pot of salted water to boil and cook spaghetti until al dente', 'Cut pancetta into small cubes and cook in large pan until crispy', 'In a bowl, whisk together egg yolks, whole egg, and grated cheeses', 'Reserve 1 cup pasta water, then drain spaghetti', 'Remove pan from heat and add hot spaghetti to pancetta', 'Quickly add egg mixture and toss vigorously, adding pasta water to create creamy sauce', 'Season generously with black pepper and serve immediately'],
    nutrition: { calories: 620, protein: '28g', carbs: '72g', fat: '24g' },
    tags: ['comfort', 'italian', 'pasta', 'dinner']
  },
  {
    name: 'Greek Salad',
    category: 'healthy',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800',
    time: '15 min',
    difficulty: 'Easy',
    servings: 4,
    ingredients: ['4 large tomatoes (cut into wedges)', '1 English cucumber (sliced)', '1 red onion (thinly sliced)', '1 green bell pepper (sliced)', '200g feta cheese (cubed)', '1 cup Kalamata olives', '1/4 cup extra virgin olive oil', '2 tbsp red wine vinegar', '1 tsp dried oregano', 'Salt and pepper to taste'],
    instructions: ['Cut tomatoes into wedges and place in large bowl', 'Slice cucumber and add to bowl', 'Thinly slice red onion and bell pepper, add to bowl', 'Add Kalamata olives', 'In small bowl, whisk together olive oil, vinegar, oregano, salt, and pepper', 'Pour dressing over vegetables and toss gently', 'Top with feta cheese cubes and serve immediately'],
    nutrition: { calories: 280, protein: '9g', carbs: '16g', fat: '21g' },
    tags: ['healthy', 'vegetarian', 'salad', 'mediterranean', 'gluten-free']
  },
  {
    name: 'Chicken Stir Fry',
    category: 'quick',
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800',
    time: '20 min',
    difficulty: 'Easy',
    servings: 4,
    ingredients: ['600g chicken breast (sliced thin)', '2 bell peppers (sliced)', '1 head broccoli (florets)', '2 carrots (julienned)', '4 cloves garlic (minced)', '1 tbsp fresh ginger (grated)', '1/4 cup soy sauce', '2 tbsp oyster sauce', '1 tbsp sesame oil', '2 tbsp vegetable oil', '1 tsp cornstarch', 'Green onions for garnish'],
    instructions: ['Slice chicken into thin strips and season with salt and pepper', 'Mix soy sauce, oyster sauce, sesame oil, and cornstarch in small bowl', 'Heat wok or large pan over high heat with vegetable oil', 'Stir fry chicken until golden and cooked through, remove and set aside', 'Add more oil if needed, stir fry garlic and ginger for 30 seconds', 'Add vegetables and stir fry for 3-4 minutes until tender-crisp', 'Return chicken to pan, add sauce and toss everything together', 'Garnish with green onions and serve over rice'],
    nutrition: { calories: 320, protein: '38g', carbs: '18g', fat: '12g' },
    tags: ['quick', 'healthy', 'asian', 'dinner', 'high-protein']
  },
  {
    name: 'Chocolate Chip Cookies',
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800',
    time: '30 min',
    difficulty: 'Easy',
    servings: 24,
    ingredients: ['2 1/4 cups all-purpose flour', '1 tsp baking soda', '1 tsp salt', '1 cup butter (softened)', '3/4 cup granulated sugar', '3/4 cup brown sugar', '2 large eggs', '2 tsp vanilla extract', '2 cups chocolate chips'],
    instructions: ['Preheat oven to 375°F (190°C)', 'Mix flour, baking soda, and salt in bowl', 'In large bowl, cream together butter and both sugars until fluffy', 'Beat in eggs one at a time, then add vanilla', 'Gradually blend in flour mixture', 'Fold in chocolate chips', 'Drop rounded tablespoons of dough onto ungreased cookie sheets', 'Bake 9-11 minutes until golden brown', 'Cool on baking sheet for 2 minutes before transferring to wire rack'],
    nutrition: { calories: 195, protein: '2g', carbs: '26g', fat: '10g' },
    tags: ['dessert', 'baking', 'cookies', 'sweet']
  },
  {
    name: 'Buddha Bowl',
    category: 'healthy',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',
    time: '35 min',
    difficulty: 'Medium',
    servings: 2,
    ingredients: ['1 cup quinoa', '1 large sweet potato (cubed)', '1 can chickpeas (drained)', '2 cups kale (chopped)', '1 avocado (sliced)', '1/4 cup tahini', '2 tbsp lemon juice', '2 tbsp olive oil', '1 tsp cumin', '1 tsp paprika', 'Salt and pepper', 'Sesame seeds for garnish'],
    instructions: ['Cook quinoa according to package directions', 'Toss sweet potato cubes with olive oil, salt, and pepper, roast at 400°F for 25 minutes', 'Toss chickpeas with cumin, paprika, and oil, roast alongside sweet potato', 'Massage kale with lemon juice and pinch of salt', 'Make tahini dressing by mixing tahini, lemon juice, water, and salt', 'Divide quinoa between two bowls', 'Arrange roasted sweet potato, chickpeas, kale, and avocado on top', 'Drizzle with tahini dressing and sprinkle with sesame seeds'],
    nutrition: { calories: 580, protein: '18g', carbs: '76g', fat: '24g' },
    tags: ['healthy', 'vegan', 'bowl', 'lunch', 'gluten-free']
  },
  {
    name: 'Beef Tacos',
    category: 'cravings',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800',
    time: '25 min',
    difficulty: 'Easy',
    servings: 4,
    ingredients: ['500g ground beef', '8 taco shells or tortillas', '1 onion (diced)', '2 cloves garlic (minced)', '2 tbsp taco seasoning', '1/2 cup water', 'Shredded lettuce', '2 tomatoes (diced)', '1 cup shredded cheese', 'Sour cream', 'Salsa', 'Lime wedges'],
    instructions: ['Heat large skillet over medium-high heat', 'Add ground beef and cook until browned, breaking it up as it cooks', 'Add diced onion and garlic, cook for 2-3 minutes', 'Stir in taco seasoning and water', 'Simmer for 5 minutes until sauce thickens', 'Warm taco shells according to package directions', 'Fill shells with beef mixture', 'Top with lettuce, tomatoes, cheese, sour cream, and salsa', 'Serve with lime wedges'],
    nutrition: { calories: 420, protein: '32g', carbs: '28g', fat: '22g' },
    tags: ['comfort', 'mexican', 'dinner', 'family']
  },
  {
    name: 'Fluffy Pancakes',
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800',
    time: '20 min',
    difficulty: 'Easy',
    servings: 4,
    ingredients: ['2 cups all-purpose flour', '2 tbsp sugar', '2 tsp baking powder', '1 tsp baking soda', '1/2 tsp salt', '2 cups buttermilk', '2 large eggs', '1/4 cup melted butter', '1 tsp vanilla extract', 'Butter for cooking', 'Maple syrup for serving'],
    instructions: ['In large bowl, whisk together flour, sugar, baking powder, baking soda, and salt', 'In separate bowl, whisk buttermilk, eggs, melted butter, and vanilla', 'Pour wet ingredients into dry ingredients and stir until just combined (batter should be lumpy)', 'Let batter rest for 5 minutes', 'Heat griddle or pan over medium heat and add butter', 'Pour 1/4 cup batter for each pancake', 'Cook until bubbles form on surface and edges look set, about 2-3 minutes', 'Flip and cook another 2 minutes until golden', 'Serve warm with butter and maple syrup'],
    nutrition: { calories: 380, protein: '12g', carbs: '58g', fat: '12g' },
    tags: ['breakfast', 'family', 'sweet', 'brunch']
  },
  {
    name: 'Margherita Pizza',
    category: 'cravings',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800',
    time: '30 min',
    difficulty: 'Medium',
    servings: 4,
    ingredients: ['Pizza dough (store-bought or homemade)', '1 cup tomato sauce', '300g fresh mozzarella (sliced)', 'Fresh basil leaves', '2 tbsp olive oil', '2 cloves garlic (minced)', 'Salt and pepper', 'Parmesan cheese (optional)'],
    instructions: ['Preheat oven to 475°F (245°C) with pizza stone if available', 'Roll out pizza dough on floured surface to 12-inch circle', 'Mix tomato sauce with garlic, salt, and pepper', 'Spread sauce evenly over dough, leaving 1-inch border', 'Arrange mozzarella slices on top', 'Drizzle with olive oil', 'Bake for 12-15 minutes until crust is golden and cheese is bubbly', 'Top with fresh basil leaves and serve immediately'],
    nutrition: { calories: 520, protein: '22g', carbs: '58g', fat: '22g' },
    tags: ['cravings', 'italian', 'pizza', 'dinner']
  },
  {
    name: 'Cheeseburger',
    category: 'cravings',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
    time: '20 min',
    difficulty: 'Easy',
    servings: 4,
    ingredients: ['600g ground beef', '4 burger buns', '4 slices cheddar cheese', 'Lettuce leaves', '2 tomatoes (sliced)', '1 onion (sliced)', 'Pickles', 'Ketchup', 'Mustard', 'Mayo', 'Salt and pepper'],
    instructions: ['Divide beef into 4 equal portions and form into patties', 'Season both sides generously with salt and pepper', 'Heat grill or pan over medium-high heat', 'Cook patties 4-5 minutes per side for medium', 'Add cheese slice in last minute of cooking', 'Toast burger buns on grill', 'Spread mayo and mustard on buns', 'Layer lettuce, tomato, burger patty with cheese, onion, and pickles', 'Top with ketchup and serve'],
    nutrition: { calories: 650, protein: '38g', carbs: '42g', fat: '36g' },
    tags: ['cravings', 'burger', 'american', 'dinner']
  },
  {
    name: 'Mac and Cheese',
    category: 'cravings',
    image: 'https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=800',
    time: '25 min',
    difficulty: 'Easy',
    servings: 6,
    ingredients: ['450g elbow macaroni', '4 tbsp butter', '4 tbsp flour', '3 cups milk', '3 cups shredded cheddar cheese', '1 cup shredded mozzarella', '1/2 tsp mustard powder', 'Salt and pepper', 'Breadcrumbs (optional)'],
    instructions: ['Cook macaroni according to package directions, drain', 'In large pot, melt butter over medium heat', 'Whisk in flour and cook for 1 minute', 'Gradually add milk, whisking constantly until smooth', 'Bring to simmer and cook until thickened', 'Remove from heat and stir in cheeses until melted', 'Add mustard powder, salt, and pepper', 'Fold in cooked macaroni', 'Optional: top with breadcrumbs and broil until golden'],
    nutrition: { calories: 580, protein: '26g', carbs: '54g', fat: '28g' },
    tags: ['cravings', 'comfort', 'pasta', 'cheese']
  },
  {
    name: 'Brownies',
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=800',
    time: '40 min',
    difficulty: 'Easy',
    servings: 16,
    ingredients: ['1 cup butter (melted)', '2 cups sugar', '4 large eggs', '3/4 cup cocoa powder', '1 cup all-purpose flour', '1/2 tsp salt', '1/2 tsp baking powder', '2 tsp vanilla extract', '1 cup chocolate chips (optional)'],
    instructions: ['Preheat oven to 350°F (175°C) and grease 9x13 inch pan', 'In large bowl, mix melted butter and sugar', 'Beat in eggs one at a time', 'Stir in vanilla extract', 'In separate bowl, combine cocoa powder, flour, salt, and baking powder', 'Gradually fold dry ingredients into wet mixture', 'Fold in chocolate chips if using', 'Pour batter into prepared pan', 'Bake 25-30 minutes until toothpick comes out with few moist crumbs', 'Cool completely before cutting'],
    nutrition: { calories: 280, protein: '4g', carbs: '38g', fat: '14g' },
    tags: ['desserts', 'chocolate', 'baking', 'sweet']
  },
  {
    name: 'Cheesecake',
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=800',
    time: '90 min',
    difficulty: 'Hard',
    servings: 12,
    ingredients: ['2 cups graham cracker crumbs', '1/2 cup melted butter', '4 packages (8oz each) cream cheese (softened)', '1 1/4 cups sugar', '4 large eggs', '1 cup sour cream', '2 tsp vanilla extract', '1/4 cup flour'],
    instructions: ['Preheat oven to 325°F (160°C)', 'Mix graham cracker crumbs with melted butter and press into 9-inch springform pan', 'Beat cream cheese and sugar until smooth and fluffy', 'Add eggs one at a time, beating well after each', 'Mix in sour cream, vanilla, and flour', 'Pour filling over crust', 'Bake 55-60 minutes until center is almost set', 'Turn off oven and leave cheesecake inside for 1 hour', 'Refrigerate at least 4 hours before serving'],
    nutrition: { calories: 480, protein: '8g', carbs: '42g', fat: '32g' },
    tags: ['desserts', 'baking', 'sweet', 'special']
  },
  {
    name: 'Apple Pie',
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1535920527002-b35e96722eb9?w=800',
    time: '75 min',
    difficulty: 'Medium',
    servings: 8,
    ingredients: ['2 pie crusts (store-bought or homemade)', '6 cups apples (peeled and sliced)', '3/4 cup sugar', '2 tbsp flour', '1 tsp cinnamon', '1/4 tsp nutmeg', '2 tbsp butter', '1 egg (beaten)', 'Vanilla ice cream for serving'],
    instructions: ['Preheat oven to 425°F (220°C)', 'Place one pie crust in 9-inch pie dish', 'In large bowl, toss apples with sugar, flour, cinnamon, and nutmeg', 'Pour apple mixture into pie crust', 'Dot with butter pieces', 'Cover with second crust, seal edges, and cut slits for venting', 'Brush top with beaten egg', 'Bake 45-50 minutes until golden brown and bubbly', 'Cool for at least 2 hours before serving'],
    nutrition: { calories: 420, protein: '4g', carbs: '62g', fat: '18g' },
    tags: ['desserts', 'pie', 'baking', 'american']
  },
  {
    name: 'Tiramisu',
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800',
    time: '30 min',
    difficulty: 'Medium',
    servings: 8,
    ingredients: ['6 egg yolks', '3/4 cup sugar', '500g mascarpone cheese', '1 3/4 cups strong espresso (cooled)', '2 tbsp coffee liqueur', '24 ladyfinger cookies', '2 tbsp cocoa powder', 'Dark chocolate shavings'],
    instructions: ['Whisk egg yolks and sugar in bowl over simmering water until thick', 'Remove from heat and cool slightly', 'Beat in mascarpone until smooth', 'Mix espresso with coffee liqueur in shallow dish', 'Quickly dip ladyfingers in espresso mixture', 'Arrange half of ladyfingers in 9x13 dish', 'Spread half of mascarpone mixture over ladyfingers', 'Repeat layers with remaining ladyfingers and mascarpone', 'Dust with cocoa powder and top with chocolate shavings', 'Refrigerate at least 4 hours or overnight'],
    nutrition: { calories: 420, protein: '9g', carbs: '48g', fat: '22g' },
    tags: ['desserts', 'italian', 'coffee', 'no-bake']
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect('mongodb://localhost:27017/cookofy');
    await Recipe.deleteMany({});
    await Recipe.insertMany(sampleRecipes);
    console.log('Sample data inserted successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();