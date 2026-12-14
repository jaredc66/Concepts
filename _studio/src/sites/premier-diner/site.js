import '@fontsource/marcellus'
import '@fontsource-variable/jost'

const i = (name, desc) => (desc ? { name, desc } : { name })
const list = (arr) => arr.map((n) => i(n))

export default {
  name: 'Premier Diner',
  shortName: 'Premier Diner',
  town: 'Commack',
  phone: '(631) 462-1432',
  tel: '+16314621432',
  colors: {
    paper: '#f6f5f2', paper2: '#ecebe6', ink: '#1d1722', inkSoft: '#544c5a',
    brand: '#c21f2a', brandDeep: '#9c1620', onBrand: '#fff7f5', accent: '#9fe3c9',
    rule: '#dcd8d0', night: '#24152f', nightInk: '#f7f3f9', nightSoft: '#c6bad0',
  },
  fonts: { display: "'Marcellus', 'Times New Roman', serif", body: "'Jost Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Parties' },
  hero: {
    photo: 'sign-exterior.jpg', alt: 'The chrome Premier Diner sign and the diner on Commack Road', position: '18% 45%',
    size: 'text-[clamp(3.4rem,10vw,8rem)]',
    tagline: 'Breakfast, lunch and dinner on Commack Road, seven days a week. Family-run by the Georgatos family for twenty years.',
    secondary: { label: 'Order online', href: 'https://order.online/store/premier-diner-115644' },
    facts: ['Open daily 7 AM – 11 PM', 'Famous lamb chops', 'Fireplace room and new bar'],
  },
  story: {
    title: 'A Commack diner that keeps getting better',
    paragraphs: [
      'Peter and Helen Georgatos opened the Premier on Commack Road in the mid-2000s, and their sons Archie and Gus run the floor with them today. Regulars come for the lamb chops with lemon, olive oil and garlic, the challah French toast and a menu that runs from omelettes to Greek specialties to steaks.',
      'A recent renovation added a new bar, green and purple lighting overhead, and a fireplace room with windows that open up to the patio in warm weather. Same menu the regulars love, a room that finally matches it.',
    ],
    photo: { src: 'booths.jpg', alt: 'Booths and the dessert case inside the Premier Diner', aspect: 'aspect-[3/2]', position: '50% 55%', caption: 'Booths, the bakery case and the new lighting' },
  },
  menu: {
    intro: 'The whole Premier menu written out, from the griddle to the carving board. Search for a favorite or tap a section. Breakfast is served all day.',
    searchHint: 'Search the menu, try “gyro”',
    tabs: [
      { id: 'breakfast', label: 'Breakfast', sections: [
        { title: 'Eggs and omelettes', note: 'Served all day', items: [
          i('Two Eggs, Any Style', 'With bacon, ham, sausage or Canadian bacon'), i('Corned Beef Hash with Two Eggs'), i('Pastrami or Corned Beef with Two Eggs', 'Pancake style'),
          i('Western Omelette', 'Ham, peppers, onions'), i('Spanish Omelette', 'House-made salsa'), i('Greek Omelette', 'Gyro, tomato, feta, onions'),
          i('Florentine Omelette', 'Spinach, feta, onions'), i('Santorini Omelette', 'Spinach, feta, tomato, onions'), i('Pesto Omelette', 'Bacon, feta, potatoes'),
          i('Texas Omelette', 'Chicken, jack cheese, mushrooms, diced tomatoes'), i('Farmer’s Omelette', 'Bacon, sausage, ham and cheese'), i('Garden Omelette', 'With three vegetables'),
          i('Turkey Omelette', 'Fresh turkey, cheddar, onions'), i('He-Man Special', 'Three eggs, three pancakes, bacon, ham and sausage'),
        ] },
        { title: 'From the griddle', items: [
          i('Golden Brown Pancakes', 'Full or short stack, with bacon, ham or sausage'), i('Stack of Silver Dollar Pancakes'), i('Pancakes Deluxe', 'With bacon, ham and sausage'),
          i('Homemade Challah French Toast'), i('French Toast Deluxe', 'With bacon, ham and sausage'), i('Crisp Belgian Waffle', 'Plain, with two eggs or with two scoops of ice cream'), i('Waffle Deluxe'),
        ] },
        { title: 'On the side', items: list(['Bacon', 'Ham', 'Sausage', 'Canadian Bacon', 'Corned Beef Hash', 'Ham Steak', 'Avocado']) },
      ] },
      { id: 'sandwiches', label: 'Sandwiches and burgers', sections: [
        { title: 'Premier signature sandwiches', note: 'With coleslaw and pickle', items: [
          i('Milano Hero', 'Grilled chicken, salami, ham, asiago, lettuce, tomato, pesto mayo'), i('Monte Cristo', 'Grilled challah French toast layered with ham, turkey and melted swiss'),
          i('10 oz Ribeye Steak Sandwich', 'Fried onions and peppers on a garlic roll'), i('Brisket Hero', 'Caramelized onions, cheddar, horseradish sauce'),
          i('Manhattan Hero', 'Pastrami, corned beef, swiss'), i('Jack Daniel’s Chicken Sandwich', 'Cheddar and bacon on toasted pita'), i('Italian Hero', 'Chicken breast, salami, lettuce, tomato, pesto mayo'),
          i('Breakfast Hero', 'Three eggs, peppers, onions, sausage, cheddar'), i('Deli Style Reuben', 'Corned beef or pastrami, grilled swiss, sauerkraut'), i('French Dip', 'Roast sirloin, mozzarella, au jus'),
          i('Open Philly Cheese Steak'), i('South West Chicken Sandwich', 'Cajun chicken, cheddar, avocado'),
        ] },
        { title: 'Panini', note: 'With coleslaw and french fries', items: [
          i('Chicken Cordon Bleu Panini'), i('Grilled Chicken Panini', 'Roasted peppers, fresh mozzarella'), i('Portobello Mushroom Panini', 'Roasted peppers, fresh mozzarella, red onion'),
          i('Greek Panini', 'Gyro, feta, tomato'), i('Cuban Panini', 'Pulled pork, ham, swiss, pickle, mustard'),
        ] },
        { title: 'Wraps', items: list(['Gyro Wrap', 'Stuffed Turkey Wrap', 'Premier Salmon Wrap', 'Brisket Wrap', 'Chicken Teriyaki Wrap', 'Philly Cheesesteak Wrap', 'Chicken Caesar Salad Wrap', 'Chicken Greek Salad Wrap', 'Shrimp Salad Wrap', 'Roast Sirloin of Beef Wrap']) },
        { title: 'Melts, clubs and the carving board', items: [
          i('Tuna Melt'), i('Chicken Melt'), i('Gyro Melt'), i('Mixed Vegetable Pita Melt'),
          i('Triple Decker Clubs', 'Turkey and bacon, chicken salad, tuna and egg, roast beef and swiss, or ham and swiss'),
          i('From the Carving Board', 'Virginia ham, roast sirloin, fresh turkey, pastrami, corned beef'),
        ] },
        { title: 'Half-pound burgers', note: '8 oz of pure beef or turkey, with coleslaw and pickle', items: [
          i('Commack Burger', 'Bacon, mushrooms, fried onions, cheddar'), i('Brooklyn Burger', 'Pastrami and melted swiss'), i('Greek Burger', 'Gyro, tomato, feta, tzatziki'),
          i('California Burger', 'Turkey bacon, avocado, cheddar'), i('El Paso Burger', 'Jalapeño, pepper jack, spicy mayo'), i('Breakfast Burger', 'Fried egg, bacon, cheese'),
          i('Jack Daniel’s Burger', 'Bacon, mozzarella, Jack Daniel’s sauce'), i('Chipotle Burger', 'Avocado, cheddar, chipotle mayo'), i('Boston Burger', 'Mushrooms, fried onions, swiss'),
          i('Patty Melt Burger'), i('Jumbo Burger or Cheeseburger'), i('Turkey or Veggie Burger'),
        ] },
      ] },
      { id: 'dinner', label: 'Dinners', sections: [
        { title: 'Greek specialties', items: [
          i('Lamb Chops', 'The house favorite, with lemon, olive oil and garlic'), i('Authentic Greek Gyro', 'Lettuce, tomato, onion on pita, yogurt sauce'), i('Chicken Souvlaki'),
          i('Chicken Gyro'), i('Athenian Chicken', 'Grilled chicken, spinach, feta and mozzarella on pita'), i('Greek Pizza', 'Spinach, feta and mozzarella on pita'),
        ] },
        { title: 'Steaks, chops and Italian', note: 'With soup or salad', items: list(['N.Y. Sirloin Steak', 'Two Broiled Jersey Pork Chops', 'Broiled Chopped Steak', 'Broiled Half Chicken', 'Broiled Turkey Chopped Steak', 'Chicken Cutlet Parmigiana', 'Baked Stuffed Clams with Spaghetti']) },
        { title: 'Treasures from the sea', note: 'With soup or salad, and pasta, rice or potato', items: [
          i('Filet of Sole', 'Garlic and lemon butter'), i('Stuffed Filet of Sole', 'Crabmeat stuffing'), i('Jumbo Shrimp Scampi'), i('Norwegian Salmon'),
          i('Tender Sea Scallops', 'Garlic butter'), i('Stuffed Shrimp', 'Crabmeat stuffing'),
        ] },
        { title: 'Hot open sandwiches', note: 'With soup or salad and potato', items: list(['Roast Sirloin of Beef', 'Sliced Fresh Turkey', 'Brisket of Beef', 'Sugar Cured Virginia Ham', 'Deli Style Pastrami', 'Lean Corned Beef']) },
      ] },
      { id: 'salads', label: 'Salads and platters', sections: [
        { title: 'Premier salad creations', items: [
          i('Greek Salad', 'Lettuce, tomato, red onion, cucumber, feta, grape leaves, olives'), i('Caesar Salad', 'Thick house-made Caesar dressing and romano'),
          i('Baby Arugula Salad', 'Grilled shrimp, asiago, balsamic vinaigrette'), i('Summer Berry Salad', 'Spinach, blueberries, strawberries, tuna'),
          i('Mexican Salad', 'BBQ chicken, black beans, corn, tortilla chips, jack'), i('Cobb Salad'), i('Chef’s Salad'), i('Mango Salad', 'Mango, cranberries, walnuts'),
          i('Goat Cheese Salad'), i('Spinach Greek Salad'), i('Italian Salad', 'Sun-dried tomato, fresh mozzarella, artichoke hearts'), i('Premier Spinach Salad'),
        ] },
        { title: 'Cold platters', items: list(['Fresh Chunky Chicken Salad Platter', 'Fresh Tuna Salad Platter', 'Shrimp Salad Platter', 'Nova Scotia Lox Platter', 'California Supreme', 'Turkey or Veggie Burger Diet Platter']) },
      ] },
      { id: 'starters', label: 'Starters and soups', sections: [
        { title: 'Appetizers', items: [
          i('Premier Sampler'), i('Tangy Buffalo Wings'), i('Jack Daniel’s Chicken Wings'), i('Stuffed Grape Leaves (Dolmades)'), i('Baked Stuffed Clams'),
          i('Stuffed Mushrooms', 'Crabmeat stuffing'), i('Fried Clam Strips'), i('Potato Skins', 'Broccoli and cheddar, or bacon and cheddar'), i('Mozzarella Sticks'), i('Chicken Fingers'),
          i('Onion Rings'), i('Quesadillas', 'Cheese, chicken or steak'),
        ] },
        { title: 'Soups', items: [i('Soup du Jour'), i('French Onion Soup', 'With melted cheese'), i('Manhattan Clam Chowder'), i('Chicken Consommé', 'With rice, noodles or matzah ball')] },
      ] },
    ],
    footnote: 'Menu items from the Premier Diner’s current menu. Prices are on the in-house menu; ask your server about today’s specials.',
    cta: { label: 'Plan a party', href: '#order' },
  },
  gallery: {
    title: 'From the kitchen',
    intro: 'Real plates from the Premier, photographed in the dining room.',
    items: [
      { src: 'lamb-chops.jpg', alt: 'Broiled lamb chops with kale', caption: 'Lamb chops' },
      { src: 'avocado-toast.jpg', alt: 'Avocado toast with tomato, mozzarella and balsamic', caption: 'Avocado toast' },
      { src: 'souvlaki-platter.jpg', alt: 'Souvlaki platter with fries and Greek salad', caption: 'Souvlaki platter' },
      { src: 'grilled-fish.jpg', alt: 'Whole grilled fish with lemon and olive oil', caption: 'Grilled whole fish' },
      { src: 'burger-deluxe.jpg', alt: 'Burger deluxe with fries and onion rings', caption: 'Burger deluxe' },
      { src: 'strawberry-cheesecake.jpg', alt: 'Strawberry cheesecake with whipped cream', caption: 'Strawberry cheesecake' },
      { src: 'rainbow-cake.jpg', alt: 'A slice of rainbow cake', caption: 'Rainbow cake' },
    ],
  },
  timeline: {
    title: 'Why Commack keeps coming back',
    rows: [
      { k: '7 to 11', v: 'Open every day of the week, from first coffee at 7 AM to dessert at 11 PM.' },
      { k: 'Family', v: 'Peter and Helen Georgatos and their sons Archie and Gus, on the floor every week.' },
      { k: '2,400+', v: 'Google reviews and counting, averaging 4.3 stars.' },
      { k: 'New room', v: 'A fireplace room, a new bar and windows that open onto the patio in summer.' },
    ],
    photo: { src: 'bar-counter.jpg', alt: 'The new bar at the Premier Diner with purple glass and green lighting', aspect: 'aspect-[4/5]', position: '42% 50%' },
  },
  reviews: {
    title: 'What regulars say',
    note: 'From a Yelp review featured on the Premier’s own site.',
    items: [
      { text: 'Came here for lunch with coworkers. The crab cake had real crabmeat and it was not bready. The chowder had whole pieces of clams. The salad was a very big portion. I had leftovers!', who: 'A Yelp reviewer' },
    ],
  },
  form: {
    title: 'Parties and big tables',
    intro: 'Birthdays, showers, team lunches and holiday dinners, in the fireplace room or the main dining room. Send the date and headcount and the Premier will call you back to set it up.',
    formTitle: 'Party request',
    dateLabel: 'Party date',
    options: ['Party in the diner', 'Large group table', 'Take-out trays for a party', 'Gift cards for a group', 'Something else'],
    placeholder: 'Time, occasion, anything we should know',
    thanks: 'The Premier will call you to go over the details.',
    photo: { src: 'dining-room.jpg', alt: 'The Premier Diner dining room with booths along the wall', position: '50% 55%' },
  },
  visit: {
    address1: '690 Commack Road', address2: 'Commack, NY 11725', mapQuery: 'Premier Diner, 690 Commack Rd, Commack, NY 11725',
    hours: [['Monday – Sunday', '7:00 AM – 11:00 PM']],
    hoursNote: 'Dine in, take out and delivery. Gift cards available.',
    email: 'info@premier-diner.com',
  },
  socials: [
    { kind: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/pages/Premier-Diner/154125707989098' },
    { kind: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/premierdiner/' },
    { kind: 'yelp', label: 'Yelp', url: 'https://www.yelp.com/biz/premier-diner-commack' },
  ],
  footerLine: 'Family-run on Commack Road. Open every day, 7 AM to 11 PM.',
  photoCredit: 'Photos from the Premier Diner’s current website.',
}
