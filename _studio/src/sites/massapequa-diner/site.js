import '@fontsource/federo'
import '@fontsource-variable/instrument-sans'

const i = (name, desc) => (desc ? { name, desc } : { name })
const list = (arr) => arr.map((n) => i(n))

export default {
  name: 'Massapequa Diner',
  shortName: 'Massapequa Diner',
  town: 'Massapequa',
  phone: '(516) 799-5234',
  tel: '+15167995234',
  colors: {
    paper: '#f7f2ec', paper2: '#efe6dc', ink: '#221814', inkSoft: '#5b4a41',
    brand: '#b0471f', brandDeep: '#8c3716', onBrand: '#fff8f2', accent: '#f0b48a',
    rule: '#e0d4c8', night: '#22161a', nightInk: '#f8f1ea', nightSoft: '#cbb9ad',
  },
  fonts: { display: "'Federo', 'Times New Roman', serif", body: "'Instrument Sans Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Parties' },
  hero: {
    photo: 'counter.jpg', alt: 'The counter at the Massapequa Diner with copper stools and the bakery case', position: '62% 55%',
    size: 'text-[clamp(3.2rem,9.5vw,7.6rem)]',
    tagline: 'A Sunrise Highway classic since 1950. Breakfast all day, open till 2 AM, and all night on Fridays and Saturdays.',
    secondary: { label: 'Order online', href: 'https://ordering.chownow.com/order/9426/locations' },
    facts: ['Established 1950', 'Open 24 hours Fri and Sat', '4.7 stars, 3,000+ Uber Eats ratings'],
  },
  story: {
    title: 'Everything a diner should be',
    paragraphs: [
      'The Massapequa Diner has been feeding Sunrise Highway since 1950. In its own words it is the quintessential Long Island Greek diner, and a touchstone in the early coffee-drinking career of a local kid named Jerry Seinfeld. There is even an omelette named after him.',
      'Nothing fancy: fresh, well-prepared food, good portions and friendly faces, from the 6 AM coffee crowd to the after-midnight pancake run. The copper stools, chrome and deco sign out front make it one of the best-looking diners on the Island.',
    ],
    photo: { src: 'exterior.jpg', alt: 'The Massapequa Diner building with its art deco sign and chrome entrance', aspect: 'aspect-[3/4]', position: '50% 6%', caption: 'The deco sign on Sunrise Highway' },
  },
  menu: {
    intro: 'The whole menu written out, from the griddle to the carving board. Search for a favorite or tap a section. Breakfast is served all day.',
    searchHint: 'Search the menu, try “pancakes”',
    tabs: [
      { id: 'breakfast', label: 'Breakfast', sections: [
        { title: 'Omelettes and eggs', note: 'Three-egg omelettes, served all day', items: [
          i('The Seinfeld Omelette', 'Mozzarella, tomato sauce and basil'), i('Massapequa Omelette', 'Sausage, mozzarella, tomatoes and onions'),
          i('Yiayia’s Omelette', 'Our famous spinach pie, minus the filo'), i('Capone Omelette', 'Italian sausage, roasted peppers, basil, mozzarella'),
          i('Bronx Tale Omelette', 'Grilled chicken, mushrooms, spinach, onions, mozzarella'), i('Noriega Omelette', 'Chorizo, peppers, onions, pepper jack'),
          i('Garden Omelette', 'Artichoke hearts, peppers, onions, tomatoes, spinach, broccoli'), i('Leo Omelette', 'Lox, eggs and onions'),
          i('Western Omelette', 'Ham, peppers and onions'), i('Greek Omelette', 'Feta, tomato and spinach'), i('Mexican Omelette', 'Bacon, pepper jack, jalapeños'),
          i('Farmers Omelette', 'Bacon, ham and sausage'), i('Spanish Omelette'), i('Create Your Own Omelette'),
          i('Two Eggs Any Style', 'With your choice of bacon, ham or sausage'), i('Two Eggs with Homemade Corned Beef Hash'),
          i('MD Hash and Two Eggs', 'Pastrami, sweet potato, peppers, onions'), i('Angus Skirt Steak and Eggs', 'With home fries and toast'),
        ] },
        { title: 'The gourmet griddle', items: [
          i('Massapequa Famous House Pancakes', 'Chocolate chips and bananas'), i('Lemon-Ricotta Pancakes', 'With blueberries'), i('Sunrise Stack', 'Nutella and strawberries'),
          i('Cinnamon Swirl Pancakes', 'Vanilla icing'), i('Bananas Foster Pancakes'), i('Cookie Dough Pancakes'), i('Oreo Pancakes'), i('Funfetti Pancakes'),
          i('Fresh Berry Pancakes'), i('Cinnamon Apple Pancakes'), i('Angel Food Pancakes', 'Sugar free'), i('French Toast Bites', 'Strawberries and vanilla cream'), i('Cinnamon Waffle'),
        ] },
        { title: 'From our griddle', items: list(['Golden Brown Pancakes', 'Silver Dollar Pancakes', 'Short Stack', 'Belgian Waffle', 'Challah French Toast', 'Old Fashioned French Toast', 'Gluten Free French Toast']) },
        { title: 'Eggs Benedict', items: [
          i('Eggs Benedict', 'Poached eggs, English muffin, Canadian bacon, hollandaise'), i('Surf and Turf Benedict', 'With a crab cake'), i('Lox Benedict'),
          i('Italian Benedict', 'Prosciutto and baby spinach'), i('Avocado Benedict'),
        ] },
        { title: 'Morning favorites', items: [
          i('MD Breakfast Sandwich', 'Scrambled eggs, bacon, cheddar, tomato butter, pickled red onions'), i('Breakfast Tacos', 'Scrambled eggs, bacon, pepper jack, hash browns'),
          i('Breakfast Burrito', 'Scrambled eggs, black bean and corn salsa, cheddar jack'), i('Skinny Burrito', 'Egg whites, chicken sausage, peppers, onions'),
          i('Breakfast Quesadilla'), i('Avocado Toast', 'Poached eggs, smashed avocado, mixed greens'), i('Italian Avocado Toast', 'Tomato, pesto, fresh mozzarella'), i('Mexican Avocado Toast', 'Pico, on a bagel'),
          i('Bagel All the Way', 'Nova Scotia lox, cream cheese, lettuce, tomato, onion'), i('Homemade Muffin'),
        ] },
      ] },
      { id: 'burgers', label: 'Burgers and sandwiches', sections: [
        { title: 'Half-pound specialty burgers', note: 'Deluxe with fries, lettuce, tomato and red onion', items: [
          i('Steakhouse Burger', 'Angus, gorgonzola, bacon, fried onions, A-1'), i('French Onion Burger', 'Onion jam and Swiss'), i('Brooklyn Burger', 'Pastrami, Swiss, sauerkraut'),
          i('Chipotle Burger', 'Pepper jack, fresh jalapeño, chipotle mayo'), i('Santa Fe Burger', 'Cheese sauce, sweet corn relish'), i('Thanksgiving Burger', 'Homemade turkey burger, stuffing, country gravy'),
          i('Classic Patty Melt', 'Swiss, grilled onions, marble rye'), i('Low Carb Topless Burger', 'Pepper jack, avocado, grilled onions, field greens'),
          i('Half-Pound Burger or Cheeseburger', 'Angus, turkey or black bean'), i('Angus Pizza Burger'), i('Twin Burger Deluxe'),
        ] },
        { title: 'Specialty sandwiches', note: 'With fries, pickles and slaw', items: [
          i('Dip Melt Sando', 'Roast beef, mozzarella, horseradish cream, garlic semolina hero'), i('Reuben’s Father', 'Corned beef, pastrami and turkey, sauerkraut, Swiss'),
          i('Sliced Steak Melt', 'Skirt steak and provolone on a garlic semolina hero'), i('Tricolor Chicken Parm', 'Pesto, vodka sauce, tomato sauce, mozzarella'),
          i('Chicken Cutlet BLT', 'Bacon, avocado, lettuce, tomato'), i('MD Chicken Sandwich', 'Crispy chicken, jack, avocado-ranch, brioche'),
          i('Grilled Shrimp BLT'), i('Beer Battered Cod Sandwich', 'Malt vinegar aioli'), i('Turkey Carver', 'Roast turkey, stuffing, country gravy'),
          i('Brooklyn’s Finest', 'Pastrami, corned beef, sauerkraut, Swiss on grilled rye'), i('Reuben'), i('Philly Cheese Steak'), i('Sausage and Peppers'),
          i('Caprese Sandwich'), i('Fried Eggplant Sandwich'), i('Tuna Melt Deluxe'),
        ] },
        { title: 'Paninis and gourmet grilled cheese', items: [
          i('Capri Panini', 'Grilled chicken, burrata, basil, tomato, balsamic'), i('Steakhouse Panini', 'Skirt steak, caramelized onions, gorgonzola'),
          i('Greek Panini', 'Gyro, tomato, feta, oregano'), i('Cuban Chicken Panini'), i('Chipotle Chicken Panini'), i('Portobello Mushroom Panini'), i('Pastrami Panini'),
          i('MD Grilled Cheese', 'Braised short rib, caramelized onions, provolone'), i('Buffalo Chicken Grilled Cheese'), i('Margarita Grilled Cheese'),
        ] },
        { title: 'Wraps, clubs and the carving board', items: [
          i('Tequila Lime Shrimp Wrap'), i('Chipotle Chicken Wrap'), i('California Wrap'), i('Chicken Florentine Wrap'), i('Shrimp Caesar Wrap'), i('Grilled Fresh Veggie Wrap'),
          i('Greek Salad Wrap', 'Plain, or with chicken, gyro or chicken gyro'), i('Triple Decker Clubs', 'Turkey, grilled chicken, chicken salad or tuna salad'),
          i('From the Carving Board', 'Roast turkey, corned beef, pastrami, roast beef'),
        ] },
      ] },
      { id: 'dinner', label: 'Dinners', sections: [
        { title: 'Entrées and roasts', note: 'With soup or salad, potato and vegetables', items: [
          i('Roast White Meat Turkey', 'Stuffing and country gravy'), i('Roast Beef au Jus'), i('Alabama Fried Chicken', 'Homemade mashed potatoes, brown gravy'),
          i('Honey Dipped Fried Chicken'), i('Broiled Half Chicken'),
        ] },
        { title: 'Char-grilled steaks', items: [i('Angus Skirt Steak'), i('Sirloin Steak'), i('16 oz Angus Chopped Steak', 'With onion rings')] },
        { title: 'Seafood', items: [
          i('Shrimp Scampi', 'Garlic, butter and white wine'), i('Stuffed Filet of Sole', 'Crabmeat stuffing'), i('Stuffed Jumbo Shrimp', 'Crabmeat stuffing'),
          i('Broiled Filet of Sole'), i('Broiled Salmon'), i('Fried Jumbo Shrimp'), i('Fish and Chips', 'Beer battered cod'),
        ] },
        { title: 'Greek, Italian and south of the border', items: [
          i('Gyro Platter', 'In a pita with Greek salad and fries'), i('Chicken Souvlaki Platter'), i('Chicken Gyro Platter'), i('Spanakopita', 'With Greek salad'),
          i('Chicken Cutlet Parmigiana', 'With spaghetti'), i('Eggplant Parmigiana', 'With spaghetti'),
          i('Quesadillas', 'Cheese, chicken or skirt steak'), i('Fried Shrimp Tacos'), i('Steak Tacos'),
        ] },
        { title: 'Hot open sandwiches', items: list(['Roast Beef', 'Roast Turkey']) },
      ] },
      { id: 'salads', label: 'Salads', sections: [
        { title: 'Specialty salads', items: [
          i('Steakhouse Salad', 'Skirt steak, baby spinach, roasted peppers, gorgonzola'), i('Burrata Salad', 'Tomatoes, roasted peppers, basil, spinach'),
          i('South Beach Salad', 'Grilled shrimp, avocado, cheddar, avocado-lime dressing'), i('Soho Salad', 'Grilled chicken, candied walnuts, cucumber, orange'),
          i('Herb Crusted Salmon Salad'), i('Chicken Kebab Salad', 'Feta, peppers, cherry tomatoes, pita chips'), i('Asian Noodle Bowl', 'Grilled chicken, brown rice noodles'),
          i('Grilled Chicken Quinoa Salad'), i('Greek Quinoa Salad'), i('Chicken or Turkey Cobb Salad'), i('Buffalo Chicken Salad'), i('Mexican Caesar Salad'),
          i('Greek Chicken Caesar Salad', 'Dill-Caesar dressing'), i('Baby Arugula Salad'), i('Baby Spinach Salad'), i('Chef’s Salad'), i('Greek Salad'), i('Caesar Salad'),
        ] },
        { title: 'Platters and lighter plates', items: list(['Tuna Salad Platter', 'Chicken Salad Platter', 'Lo-Carb Angus Burger Salad', 'Lo-Carb Chicken Salad']) },
      ] },
      { id: 'starters', label: 'Starters and sides', sections: [
        { title: 'Starters', items: [
          i('Reuben Spring Rolls', 'Russian dressing'), i('Disco Tots', 'Mozzarella, brown gravy'), i('Kickin’ Tots', 'Bacon, jack cheese'), i('Mozzarella Fries', 'With brown gravy'),
          i('Gouda Mac and Cheese Bites'), i('Buffalo Chicken Empanadas'), i('Philly Cheesesteak Rolls'), i('Cheeseburger Sliders'), i('Spinach Pie'),
          i('Texas Chili', 'Cheddar jack and scallions'), i('Nachos', 'Beef chili, cheddar jack, jalapeños'), i('Spicy Jack Fries'), i('Baked Stuffed Clams'),
          i('Buffalo Wings'), i('Chicken Tenders'), i('Mozzarella Sticks'), i('Bacon and Cheddar Potato Skins'),
        ] },
        { title: 'Soups', items: [i('Homemade Soup of the Day'), i('Onion Soup', 'With melted provolone')] },
        { title: 'Sides', items: list(['Homemade Onion Rings', 'Sweet Potato Fries', 'Seasoned Curly Fries', 'Home Fries', 'Tater Tots', 'Mac and Cheese', 'Homemade Mashed Potatoes', 'Applewood Smoked Bacon', 'Corned Beef Hash', 'Side Greek Salad']) },
      ] },
      { id: 'desserts', label: 'Desserts and drinks', sections: [
        { title: 'Baked on the premises', items: list(['Plain Cheesecake', 'Strawberry Cheesecake', 'Chocolate Cheesecake', 'Oreo Cheesecake', 'Chocolate Overload Cake', 'Chocolate Mousse Layer Cake', 'Carrot Cake', 'Strawberry Shortcake', 'Tiramisu', 'Rice Pudding', 'Bread Pudding', 'Linzer Tart', 'Pound Cake', 'Jumbo Black and White Cookie', 'Jumbo Chocolate Chip Cookie', 'Jumbo Rainbow Sprinkle Cookie']) },
        { title: 'From the fountain', items: list(['Milk Shake', 'Egg Cream', 'Ice Cream Soda', 'Two Scoops of Ice Cream']) },
        { title: 'Coffee and more', items: list(['Coffee and Decaf', 'Sail Away Cold Brew', 'Hot Chocolate', 'Fresh Orange Juice', 'Lemonade', 'Arnold Palmer']) },
      ] },
    ],
    footnote: 'Menu items from the Massapequa Diner’s current menu. Prices are on the in-house menu; ask your server about today’s specials.',
    cta: { label: 'Plan a party', href: '#order' },
  },
  gallery: {
    title: 'Off the griddle',
    intro: 'Real plates from the Massapequa Diner kitchen.',
    items: [
      { src: 'french-toast.jpg', alt: 'French toast with caramelized bananas and strawberries', caption: 'Bananas foster French toast' },
      { src: 'strawberry-pancakes.jpg', alt: 'Pancakes with strawberries, whipped cream and chocolate drizzle', caption: 'Strawberry pancakes' },
      { src: 'red-velvet-pancakes.jpg', alt: 'Red velvet pancakes with cream cheese icing and a strawberry', caption: 'Red velvet pancakes' },
      { src: 'panini.jpg', alt: 'A grilled panini with cherry tomatoes and pesto', caption: 'Grilled panini' },
      { src: 'chicken-wrap.jpg', alt: 'A grilled chicken wrap with peppers and slaw', caption: 'Grilled chicken wrap' },
      { src: 'southwest-chicken.jpg', alt: 'Grilled chicken with black bean salsa, avocado and lime', caption: 'Southwest chicken' },
      { src: 'strawberry-sundae.jpg', alt: 'A strawberry sundae in a glass dish', caption: 'Strawberry sundae' },
    ],
  },
  timeline: {
    title: 'Why Massapequa keeps coming back',
    rows: [
      { k: '1950', v: 'Serving Sunrise Highway for more than seventy-five years.' },
      { k: '24 hours', v: 'All night on Fridays and Saturdays, and open till 2 AM the rest of the week.' },
      { k: '4.7 stars', v: 'From more than 3,000 Uber Eats ratings.' },
      { k: 'Seinfeld', v: 'A touchstone in the early coffee-drinking career of Massapequa’s most famous comedian, with an omelette to prove it.' },
    ],
    photo: { src: 'sign.jpg', alt: 'The art deco Massapequa Diner lettering against a blue sky', aspect: 'aspect-[4/5]', position: '38% 50%' },
  },
  reviews: {
    title: 'What regulars say',
    note: 'From the customer reviews on the Massapequa Diner’s own website.',
    items: [
      { text: 'There are about 10,000 diners on Sunrise Highway, but given the choice, I always prefer to hit this one up.', who: 'A regular' },
      { text: 'My friends and I don’t mind coming out from Islip to go here. Service is quick, the wait staff is always friendly, and the food is always delicious. Your cup is never empty, either.', who: 'A regular from Islip' },
    ],
  },
  form: {
    title: 'Parties, big tables and catering',
    intro: 'Birthdays, team breakfasts, after-game dinners and holiday get-togethers. Send the date and headcount and the Massapequa Diner will call you back to set it up.',
    formTitle: 'Party and catering request',
    dateLabel: 'Date',
    options: ['Party at the diner', 'Large group table', 'Catering trays to go', 'Gift cards for a group', 'Something else'],
    placeholder: 'Time, occasion, anything we should know',
    thanks: 'The Massapequa Diner will call you to go over the details.',
    photo: { src: 'dining-room.jpg', alt: 'The Massapequa Diner dining room with copper chairs and big windows', position: '50% 55%' },
  },
  visit: {
    address1: '4420 Sunrise Highway', address2: 'Massapequa, NY 11758', mapQuery: 'Massapequa Diner, 4420 Sunrise Hwy, Massapequa, NY 11758',
    hours: [['Sunday – Thursday', '6:00 AM – 2:00 AM'], ['Friday – Saturday', 'Open 24 hours']],
    hoursNote: 'Dine in, take out and delivery. Free Wi-Fi.',
    email: 'info@massapequadiner.com',
  },
  socials: [
    { kind: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/MassapequaDiner' },
    { kind: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/massapequadiner/' },
  ],
  footerLine: 'On Sunrise Highway since 1950. Open till 2 AM, all night Fridays and Saturdays.',
  photoCredit: 'Photos from the Massapequa Diner’s current website.',
}
