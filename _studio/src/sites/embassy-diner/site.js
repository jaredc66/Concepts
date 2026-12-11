import '@fontsource/instrument-serif'
import '@fontsource-variable/instrument-sans'

const i = (name, desc) => (desc ? { name, desc } : { name })
const list = (arr) => arr.map((n) => i(n))

export default {
  name: 'Embassy Diner',
  shortName: 'Embassy Diner',
  town: 'Bethpage',
  phone: '(516) 796-1132',
  tel: '+15167961132',
  colors: {
    paper: '#f8f5ef', paper2: '#efe9de', ink: '#141a33', inkSoft: '#4c5269',
    brand: '#c1272d', brandDeep: '#9d1d22', onBrand: '#fff8f4', accent: '#f0b7a4',
    rule: '#e1d9ca', night: '#101a4a', nightInk: '#f5f1ea', nightSoft: '#b9bfd8',
  },
  fonts: { display: "'Instrument Serif', 'Times New Roman', serif", body: "'Instrument Sans Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Parties' },
  hero: {
    photo: 'sign-flags.jpg', alt: 'The Embassy Diner sign on Hempstead Turnpike surrounded by American flags', position: '62% 50%',
    size: 'text-[clamp(3.4rem,10vw,8rem)]',
    tagline: 'Voted Best Diner on Long Island. Breakfast, lunch and dinner on Hempstead Turnpike, open till 2 AM and all night on weekends.',
    secondary: { label: 'Call for pickup', href: 'tel:+15167961132' },
    facts: ['Open 24 hours Friday and Saturday', 'Daily 6 AM – 2 AM Sunday to Thursday', 'Family-run for 50+ years'],
  },
  story: {
    title: 'Treated like family, every time',
    paragraphs: [
      'Our family has been in the restaurant business for over 50 years. Every customer who walks into the Embassy is considered family and treated with love and respect. Your happiness with our food and service is what matters most.',
      'Our staff are our extended family, ready to make you comfortable from the moment you walk in. Stop by for a stack of pancakes at 6 AM, a Greek platter at dinner, or cheesecake after midnight. Long Island noticed: Daily Voice readers voted the Embassy the Best Diner on Long Island.',
    ],
    photo: { src: 'owners.jpg', alt: 'The Embassy Diner family at the counter, with American flags behind them', aspect: 'aspect-[3/2]', position: '50% 45%', caption: 'The Embassy family, Bethpage' },
  },
  menu: {
    intro: 'The whole diner menu written out, from eggs to steaks to the dessert case. Search for a favorite or tap a section. Breakfast is served any time.',
    searchHint: 'Search the menu, try “gyro”',
    tabs: [
      { id: 'breakfast', label: 'Breakfast', sections: [
        { title: 'Eggs and omelettes', note: 'Served any day, any time', items: [
          i('Eggs, Any Style', 'One or two eggs, or egg whites'), i('Eggs Benedict', 'Poached eggs and Canadian bacon on a toasted English muffin with hollandaise'),
          i('Western or Spanish Omelette'), i('Feta Cheese Omelette'), i('Greek Omelette', 'Spinach and feta'), i('Mushroom, Onion, Tomato & Feta Omelette'),
          i('Nova Scotia Lox & Onion Omelette'), i('Corned Beef, Pastrami or Salami Omelette'), i('Cheese Omelette', 'American, Swiss or cottage cheese'), i('Ham, Bacon, Onion or Mushroom Omelette'),
        ] },
        { title: 'Steak and eggs', items: [i('Virginia Ham Steak & Eggs', 'With home fries or french fries and toast'), i('Ribeye Steak & Eggs'), i('Roumanian Steak & Eggs')] },
        { title: 'From the griddle', items: [
          i('Golden Brown Griddle Cakes', 'Full or short stack, with butter and syrup'), i('Chocolate Chip Pancakes'), i('Ten Silver Dollar Pancakes'),
          i('Rolled Pancakes', 'Strawberry or blueberry'), i('Griddle Cakes Deluxe', 'With ham, bacon and sausage'), i('Challah French Toast', 'Homemade challah dipped in rich egg batter'),
          i('Golden Brown Belgian Waffle'),
        ] },
        { title: 'Lighter', items: [i('Embassy Greek Yogurt', 'Plain, with fresh fruit or berries, raisins, honey or nuts'), i('Fresh Fruit and Juices'), i('Bagels, Toast and Muffins')] },
      ] },
      { id: 'sandwiches', label: 'Burgers and sandwiches', sections: [
        { title: 'Charbroiled 6 oz burgers', note: 'With cole slaw and pickle. Deluxe burgers come with fries, lettuce and tomato', items: [
          i('Beefburger'), i('Cheeseburger'), i('Bacon Cheeseburger'), i('Pizza Burger'), i('Turkey Burger'), i('Deluxe Twin Burger'),
          i('The Texan Burger', 'On grilled pita with mozzarella and marinara'), i('The English Burger', 'Grilled pita, crisp bacon and cheddar'),
          i('The Canadian Burger', 'Grilled pita, Canadian bacon and Swiss'), i('The New Yorker', 'Grilled pita, bacon, grilled tomato and American'),
          i('The Greek Burger', 'Grilled pita, bacon, feta and tomato sauce'),
        ] },
        { title: 'Triple deckers', note: 'With lettuce and tomato', items: list(['Sliced Turkey & Crisp Bacon', 'Tuna Salad & Sliced Egg', 'Boiled Ham & Swiss', 'Chicken Salad & Crisp Bacon', 'Grilled Chicken & Crisp Bacon', 'Roast Beef & Bacon Club', 'BLT Club', 'Hamburger & Bacon Club', 'Corned Beef & Swiss Club']) },
        { title: 'Hot sandwiches', items: [
          i('Grilled Reuben', 'Corned beef, pastrami or turkey with sauerkraut on rye'), i('French Dip', 'Roast beef, mozzarella and fried onions, natural gravy'),
          i('Philly Cheesesteak'), i('Romanian Steak Sandwich'), i('Sliced London Broil Sandwich'), i('Hot Sliced Chinese Roast Pork', 'On a toasted garlic bun'),
          i('Deli Duo', 'On homemade twin rolls with potato salad and cole slaw'), i('Grilled Cheese Deluxe'),
        ] },
        { title: 'International paninis', items: [
          i('New York', 'Roast beef, Swiss, sautéed onions and tomato'), i('Chicken Cordon Bleu'), i('Mediterranean', 'Chicken cutlet, sun-dried tomato, spinach and mozzarella'),
          i('Tuscan Steak', 'Sliced steak, basil, sun-dried tomato and mushrooms'), i('The Cuban'), i('The Athenian', 'Gyro, tomato, feta and oregano'),
          i('California', 'Grilled chicken, bacon, avocado, spinach and Swiss'), i('Chicken Parmigiana'), i('Meatloaf Parmigiana'), i('Roasted Vegetables'),
        ] },
        { title: 'Wraps and quesadillas', items: list(['Gyro Wrap', 'Chicken Gyro Wrap', 'Grilled Chicken Greek Salad Wrap', 'Chicken Caesar Wrap', 'Thanksgiving Wrap', 'Chicken & Cheese Quesadilla', 'Philly Steak Quesadilla', 'Shrimp Quesadilla']) },
      ] },
      { id: 'greek', label: 'Greek specialties', sections: [
        { title: 'Greek specialties', items: [
          i('Souvlaki or Gyro', 'On pita with lettuce and tomato'), i('Souvlaki or Gyro Platter', 'Grilled vegetables, french fries and Greek salad'),
          i('Chicken Souvlaki Platter'), i('Moussaka'), i('Pastichio'), i('Spanakopita', 'With Greek salad or rice'),
          i('Shrimp Santorini', 'Feta, tomato and onions over rice'), i('Athenian Pizza', 'Spinach and feta with melted mozzarella'),
        ] },
        { title: 'Shish kebabs', items: [i('Beef or Chicken Kebab', 'Marinated, with vegetables on rice pilaf'), i('Sea Kebab', 'Shrimp, scallops and filet on rice pilaf')] },
      ] },
      { id: 'dinner', label: 'Dinners', sections: [
        { title: 'Entrées and roasts', note: 'With vegetable, potato, bread and salad', items: list(['Roast Top Sirloin of Beef au Jus', 'Roast Turkey with Dressing', 'Baked Meatloaf', 'Broiled Virginia Ham Steak, Hawaiian Style', 'Liver with Onions or Bacon', 'Roast Half Chicken', 'Broiled Half Chicken', 'Barbecued Chicken', 'Fried Chicken']) },
        { title: 'Steaks and chops', items: list(['Broiled NY Cut Sirloin', 'Broiled Roumanian Steak', 'Marinated London Broil', 'Broiled Chopped Steak (1 lb)', 'Broiled Lamb Chops', 'Broiled Jersey Pork Chops', 'Sea & Land', 'Surf & Turf']) },
        { title: 'Seafood', items: [
          i('Fisherman’s Catch', 'Broiled scallops, shrimp and filet of sole scampi'), i('Broiled Shrimp Santorini', 'Topped with feta'), i('Stuffed Filet of Sole Athenian', 'Spinach and feta'),
          i('Jumbo Shrimp Scampi'), i('Stuffed Shrimp', 'Crabmeat stuffing'), i('Broiled Filet of Sole'), i('Broiled Sea Scallops'), i('Broiled Salmon Steak'),
          i('Fried Jumbo Shrimp'), i('Fried Clams'), i('Fried Sea or Bay Scallops'),
        ] },
      ] },
      { id: 'starters', label: 'Starters, soups and salads', sections: [
        { title: 'Appetizers and munchies', items: list(['Baked Stuffed Clams', 'Jumbo Shrimp Cocktail', 'Buffalo Wings', 'Chicken Fingers', 'Fried Mozzarella Sticks', 'Stuffed Mushrooms', 'Potato Skins', 'Fried Zucchini Sticks', 'Spanakopita', 'French Fries & Mozzarella']) },
        { title: 'Soups', items: [i('French Onion Soup', 'Baked in a crock with melted cheese'), i('Manhattan Clam Chowder')] },
        { title: 'Salads and cold platters', items: [
          i('Greek Salad', 'Add grilled chicken'), i('Caesar Salad', 'Add grilled salmon'), i('Chef’s Salad'), i('Combo Salad', 'Tuna, chicken and egg salad'),
          i('Whole Shrimp Supreme'), i('Sliced Roast Turkey Platter'), i('Tuna Salad Platter'), i('Cold Cuts Platter'),
        ] },
      ] },
      { id: 'dessert', label: 'Desserts and fountain', sections: [
        { title: 'From the dessert case', items: list(['Creamy Cheesecake', 'Fruit Cheesecake', 'Strawberry Shortcake', 'Lemon Meringue Pie', 'Coconut Custard Pie', 'Boston Cream Cake', 'Victory Layer Cake', 'Napoleon', 'Baklava', 'Apple or Cheese Strudel', 'Custard Éclair', 'Rugelach', 'Chocolate Mousse', 'Pudding']) },
        { title: 'From the fountain', items: list(['Milkshake or Malted', 'Frosted Float', 'Egg Cream', 'Hot Fudge Sundae', 'Embassy Banana Split']) },
      ] },
    ],
    footnote: 'Menu items from the Embassy Diner’s current menu. Prices are on the in-house menu; call for today’s specials.',
    cta: { label: 'Plan a party', href: '#order' },
  },
  gallery: null,
  timeline: {
    title: 'Why Bethpage calls it the best',
    rows: [
      { k: '50+ yrs', v: 'The family has been in the restaurant business for more than five decades.' },
      { k: 'Best', v: 'Voted Best Diner on Long Island in the Daily Voice Readers’ Choice Awards.' },
      { k: '24 hrs', v: 'Open all night Friday and Saturday, and until 2 AM the rest of the week.' },
      { k: '1,500+', v: 'Delivery ratings and counting, averaging 4.6 stars on Uber Eats.' },
    ],
    photo: { src: 'pancakes.jpg', alt: 'Pancakes browning on the Embassy griddle', aspect: 'aspect-[4/3]', position: '50% 50%' },
  },
  reviews: {
    title: 'What Long Island says',
    note: 'From Daily Voice readers who voted the Embassy Best Diner on Long Island.',
    items: [
      { text: 'Delicious food, great service, awesome decorations, just the nicest people ever.', who: 'A Daily Voice voter' },
      { text: 'So American loving!', who: 'Another Daily Voice voter' },
    ],
  },
  form: {
    title: 'Parties and big tables',
    intro: 'Birthdays, team dinners, after-game crowds and holiday get-togethers. Send the date and headcount and the Embassy will call you back to set it up.',
    formTitle: 'Party request',
    dateLabel: 'Party date',
    options: ['Party in the diner', 'Large group table', 'Take-out trays for a party', 'Something else'],
    placeholder: 'Time, occasion, anything we should know',
    thanks: 'The Embassy will call you to go over the details.',
    photo: { src: 'booths.jpg', alt: 'Embassy Diner booths under American flags and wreaths', position: '50% 50%' },
  },
  visit: {
    address1: '4280 Hempstead Turnpike', address2: 'Bethpage, NY 11714', mapQuery: 'Embassy Diner, 4280 Hempstead Tpke, Bethpage, NY 11714',
    hours: [['Sunday – Thursday', '6:00 AM – 2:00 AM'], ['Friday – Saturday', 'Open 24 hours']],
    hoursNote: 'Dine in, take out and delivery.',
  },
  socials: [
    { kind: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/EmbassyDiner' },
    { kind: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/embassydiner/' },
  ],
  footerLine: 'Voted Best Diner on Long Island. 4280 Hempstead Turnpike, Bethpage.',
  photoCredit: 'Photos from the Embassy Diner’s current website.',
}
