import '@fontsource-variable/fraunces'
import '@fontsource-variable/work-sans'

const i = (name, price, desc) => ({ name, ...(price ? { price } : {}), ...(desc ? { desc } : {}) })

export default {
  name: 'Thomas’s Ham & Eggery',
  shortName: 'Thomas’s',
  town: 'Carle Place',
  phone: '(516) 333-3060',
  tel: '+15163333060',
  colors: {
    paper: '#fbf6ea', paper2: '#f3ead6', ink: '#1d2430', inkSoft: '#525a66',
    brand: '#1f4f86', brandDeep: '#173d69', onBrand: '#fdf9ef', accent: '#f2c94c',
    rule: '#e4d9c0', night: '#13262f', nightInk: '#f6efe0', nightSoft: '#b8c6c9',
  },
  fonts: { display: "'Fraunces Variable', Georgia, serif", body: "'Work Sans Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Groups' },
  hero: {
    photo: 'skillet-benedict.jpg', alt: 'Eggs Benedict and home fries in a Thomas’s skillet, with a sandwich platter and coffee behind it', position: '62% 55%',
    size: 'text-[clamp(3rem,8.2vw,6.4rem)]',
    tagline: 'Serving Long Island breakfast since 1946. Eggs in our famous skillets, endless coffee, and breakfast all day.',
    secondary: { label: 'Call to order', href: 'tel:+15163333060' },
    facts: ['Since 1946 in Carle Place', 'Breakfast served all day', 'Muffins, pies and coffee cake baked daily'],
  },
  story: {
    title: 'Eighty years of eggs in a skillet',
    paragraphs: [
      'Thomas’s first opened its doors on Old Country Road in 1946. Back in the day a tall neon chicken sat perched on the roof, dropping eggs into a skillet. A storm in the late ’70s took the chicken, but the skillets never left the kitchen.',
      'Come in for the specialties, like the leek and chicken sausage frittata, stuffed French toast, homemade corned beef hash or huevos rancheros. Or keep it simple: ham steak and eggs cooked and served in a skillet with zesty home fries and your choice of toast. Save room for a slice of cinnamon coffee cake.',
    ],
    photo: { src: 'thomass-1950s.jpg', alt: 'The original Thomas’s building on Old Country Road, with the neon chicken on top of the sign tower', aspect: 'aspect-[3/2]', position: '50% 50%', caption: 'The original Thomas’s, neon chicken and all' },
  },
  menu: {
    intro: 'The whole menu, written out so it reads on a phone. Search for a favorite or tap a section. Breakfast is served all day.',
    searchHint: 'Search the menu, try “benedict”',
    tabs: [
      { id: 'eggs', label: 'Eggs and skillets', sections: [
        { title: 'Eggs', note: 'Cooked and served in a skillet with home fries and toast. 2 eggs / 1 egg', items: [
          i('Applewood Bacon & Eggs', '14.95 / 13.50'), i('Ham Steak & Eggs', '13.95 / 12.50'), i('Sausage & Eggs', '13.95 / 12.50'),
          i('Canadian Bacon & Eggs', '14.45 / 12.95'), i('Turkey Sausage or Turkey Bacon & Eggs', '13.95 / 12.45'), i('Eggs, Any Style', '10.75 / 8.75'),
        ] },
        { title: 'Frittatas', note: 'Hearty open-faced omelettes cooked in skillets and browned under the broiler. Your choice 15.95', items: [
          i('Vegetable', null, 'Mixed vegetables, potato and Jack cheese'), i('Leek & Chicken Sausage', null, 'Chicken sausage, leeks, tomato, potato and Swiss'),
          i('Bacon & Gorgonzola', null, 'Bacon, potato, tomato, scallion and gorgonzola'), i('Fontina & Pancetta', null, 'Pancetta, zucchini, tomato, potato, basil and fontina'),
          i('Greek', null, 'Spinach, tomato, potato, scallion and feta'),
        ] },
        { title: 'Omelettes', note: 'With home fries and toast', items: [
          i('Cajun Omelette', '16.45', 'Andouille sausage, tomato, scallions and green peppers'), i('Fiesta Omelette', '16.45', 'Chorizo, onion, pepper and tomato'),
          i('Nova Scotia Lox, Eggs & Onions', '17.95'), i('Ham, Bacon or Sausage Omelette', '14.95'), i('Cheese Omelette', '12.95', 'Swiss, cheddar, mozzarella, Monterey Jack or American'),
          i('Western or Spanish Omelette', '14.95'), i('Pastrami Omelette', '14.95'), i('Hamburger Omelette', '17.50'),
          i('Fresh Vegetable Omelette', '14.95', 'One of: tomato, mushroom and onion, broccoli, onion, pepper and onion, spinach or zucchini'),
          i('Combination Omelette', '15.95', 'Any two items. Hamburger or gyro combo 6.00 extra'),
        ] },
        { title: 'Thomas’s scrambles', note: 'With home fries and toast. Your choice 15.95', items: [
          i('Popeye', null, 'Spinach, onion, bacon and Jack cheese'), i('Mexican', null, 'Chorizo, jalapeño and Jack cheese'), i('Italian', null, 'Prosciutto, basil, plum tomato and fontina'),
          i('Texan', null, 'Bacon, sausage, onion, pepper and cheddar'), i('Lox & CC', null, 'Chopped Nova Scotia lox, scallion and cream cheese'),
        ] },
        { title: 'Breakfast wraps', note: 'Grilled tortilla omelette sandwiches with Jack cheese and home fries. Your choice 15.95', items: [i('Cajun'), i('Vegetable'), i('Fiesta'), i('Western')] },
      ] },
      { id: 'benedicts', label: 'Benedicts and specialties', sections: [
        { title: 'Benedicts', items: [
          i('Thomas’s Benedict', '16.50', 'Poached eggs, English muffin, Canadian bacon and hollandaise'), i('Chicken Sausage & Biscuit Benedict', '17.50', 'Chicken sausage, biscuit, tomato and hollandaise'),
          i('Smoked Salmon Benedict', '19.50', 'Smoked Nova lox on a croissant with hollandaise'), i('BLT Benedict', '17.50', 'Applewood bacon, baby spinach and hollandaise'),
          i('Homemade Corned Beef Benedict', '18.50', 'English muffin, corned beef hash and hollandaise'),
        ] },
        { title: 'Thomas’s specialties', items: [
          i('Cheese Grits, Bacon & Eggs', '17.95', 'Creamy cheese grits, thick-cut applewood bacon and 2 fried eggs'), i('Huevos Rancheros', '14.95', 'Corn tortilla, salsa, Jack cheese, black beans and Spanish rice'),
          i('Breakfast Sliders', '13.95', 'Canadian bacon, fried egg and American on a fresh slider roll'), i('Homemade Corned Beef Hash & Eggs', '17.95'),
          i('Country Chicken Sausage & Eggs', '16.95'), i('Thomas’s Steak & Eggs', '28.95', 'Grilled boneless ribeye'), i('Pork Chop & Eggs', '22.95'),
          i('Grandma Seiden’s Homemade Cheese Blintzes', '17.95', 'With sour cream'), i('Sliced Nova Scotia Lox', '18.45', 'On a bagel with cream cheese, onion and tomato'),
        ] },
        { title: 'This season’s specials', items: [
          i('Egg Sandwich Melts', '14.50', 'On grilled sourdough with 2 fried eggs: chorizo and pepper Jack, turkey bacon and avocado, or applewood bacon, tomato and cheddar'),
          i('Cottage Cheese Bowl', '16.95', 'Whipped cottage cheese, bacon, avocado, grape tomatoes, 2 sunny eggs and chili oil'),
          i('Tuscan Benedict', '15.95', 'Avocado, roasted tomato, poached eggs, hollandaise and basil'), i('The New Yorker', '17.95', 'Bagel with scallion cream cheese, bacon and 2 fried eggs'),
          i('Roasted Apple Frittata', '16.95', 'Turkey sausage, roasted apples, cheddar and potatoes'), i('Gingerbread Waffle', '16.95', 'Whipped cream, roasted pears and pear caramel sauce'),
        ] },
      ] },
      { id: 'griddle', label: 'Pancakes and French toast', sections: [
        { title: 'Pancakes', note: 'With butter and syrup. Pure maple syrup jar 4.00', items: [
          i('Traditional Buttermilk Pancakes', '9.50'), i('Short Stack', '7.75'), i('Silver Dollar Pancakes', '9.50'), i('Fresh Blueberry Pancakes', '13.95'),
          i('Chocolate Chip Pancakes', '11.95'), i('Banana Walnut Pancakes', '12.95'), i('Blueberry Lemon Ricotta Pancakes', '15.50', 'Lemon ricotta and house-made blueberry compote'),
          i('Blueberry Pecan Pancakes', '14.95'), i('Apple Caramel Pancakes', '13.95', 'Flame-roasted Fuji apples, cinnamon, brown sugar and caramel'),
        ] },
        { title: 'French toast', items: [
          i('Thomas’s French Toast', '9.50'), i('Strawberry Croissant French Toast', '13.95', 'Fresh strawberries and toasted almonds'),
          i('Stuffed Mixed Berry French Toast', '13.95', 'Sweet cream cheese, mascarpone and mixed berries'), i('Banana Stuffed French Toast', '13.95', 'Sautéed bananas and caramel pecan sauce'),
          i('Nutella Stuffed French Toast', '13.95', 'Nutella and mascarpone with whipped cream'),
        ] },
        { title: 'Belgian waffles', items: [
          i('Belgian Waffle', '9.50'), i('Pecan Belgian Waffle', '12.50', 'Loaded with pecans and topped with more'), i('Belgian Waffle with Ice Cream', '13.95'),
          i('Chocolate Almond Chip Waffle', '12.50', 'Chocolate chips, toasted almonds and whipped cream'),
        ] },
        { title: 'Juices, fruit and cereal', items: [
          i('Assorted Juices', '4.75'), i('Fresh Fruit Medley', '7.75'), i('Fresh Strawberries', '8.25'), i('Old Fashioned Oatmeal', '7.00'),
          i('Homemade Granola', '9.00', 'Hot or cold. With fresh yogurt 12.00'), i('Assorted Cereal', '5.50'),
        ] },
      ] },
      { id: 'lunch', label: 'Burgers and sandwiches', sections: [
        { title: 'Burgers', note: 'With cole slaw and pickle', items: [
          i('Hamburger', '9.50'), i('Cheeseburger', '10.75'), i('Patty Melt', '11.50', 'Grilled rye, Swiss and sautéed onions'), i('BBQ Burger', '11.50'),
          i('Deluxe Hamburger', '16.50', 'Bacon, cole slaw, onion ring and fries'), i('Diet Burger', '14.95', 'With salad'),
        ] },
        { title: 'Specialty burgers', note: 'With fries, cole slaw and pickle. Your choice 18.45', items: [
          i('Bullseye Burger', null, 'Applewood bacon, cheddar and a sunny egg'), i('Reuben Burger', null, 'Pastrami, sauerkraut and Swiss'),
          i('California Club Burger', null, 'Applewood bacon, avocado, lettuce, tomato and Jack'), i('Bleu Burger', null, 'Applewood bacon and bleu cheese'),
        ] },
        { title: 'Sandwiches', items: [
          i('Fresh Roast Turkey', '12.50'), i('Pastrami', '12.50'), i('Corned Beef', '12.50'), i('BLT', '11.75'), i('Chicken Cutlet', '12.95'),
          i('Tuna Melt', '13.75'), i('Turkey Club', '14.50'), i('Reuben', '17.95'), i('Crab Cake Sandwich', '18.95'), i('Pulled Pork Sandwich', '17.95'),
          i('Sliced Steak Sandwich', '21.50'), i('Old Fashioned Meatloaf', '14.95', 'On a roll with gravy'), i('Yankee Pot Roast', '15.95', 'On rye with gravy'),
        ] },
      ] },
      { id: 'platters', label: 'Platters and salads', sections: [
        { title: 'Thomas’s homemade platters', note: 'Add a cup of soup 3.50 or a tossed salad 4.50', items: [
          i('Yankee Pot Roast', '22.95', 'Homemade potato pancakes, red cabbage and apple sauce'), i('Roast Turkey', '20.95'), i('Old Fashioned Meatloaf', '19.95', 'Pop’s original'),
          i('Liver & Onions', '17.95'), i('Grilled Boneless Ribeye Steak', '31.95'), i('Grilled Marinated Pork Chops', '26.95'), i('Grilled Chicken Breast', '22.95'),
          i('Southern Fried Chicken', '23.95'), i('Crab Cakes', '24.95'), i('Fish & Chips', '18.95'), i('Quiche', '15.50'), i('Potato Pancakes', '11.95'),
        ] },
        { title: 'Soups and salads', items: [
          i('House Made Chili', '10.95', 'Craig’s award-winning recipe'), i('Chicken Soup', '4.50 / 6.95', 'Cup or bowl'),
          i('Souvlaki Salad', '18.95'), i('Grilled Chicken Salad', '16.95'), i('Crispy Chicken Salad', '18.95'), i('Cobb Salad', '18.95'), i('Greek Salad', '12.95'),
        ] },
      ] },
      { id: 'bakery', label: 'Bakery and drinks', sections: [
        { title: 'Fresh baked goods', items: [
          i('Homemade Muffins or Scones', '4.25'), i('Homemade Coffee Cake', '7.25'), i('Assorted Homemade Cookies', '3.25'), i('Homemade Pies', '9.00', 'À la mode 13.00'),
          i('Homemade Rice Pudding', '6.25'), i('Fresh Bagel', '3.50', 'With cream cheese 5.50'),
        ] },
        { title: 'Drinks', items: [
          i('Thomas’s Special Blended Coffee', '3.50'), i('Homemade Lemonade', '5.50'), i('Milk Shakes', '6.95', 'Chocolate, vanilla or strawberry'), i('Egg Cream', '4.25'), i('Hot Chocolate', '3.75'),
        ] },
        { title: 'For the kids', items: [i('Silver Dollar Pancakes', '6.50'), i('Hamburger with Fries', '10.50'), i('Chicken Fingers with Fries', '10.75'), i('Grilled Cheese with Fries', '7.75')] },
      ] },
    ],
    footnote: 'Menu and prices copied from Thomas’s current menu. Prices can change; call to confirm.',
    cta: { label: 'Plan a group visit', href: '#order' },
  },
  gallery: null,
  timeline: {
    title: 'Why Carle Place keeps coming back',
    rows: [
      { k: '1946', v: 'Thomas’s opens on Old Country Road, a breakfast stop with a neon chicken on the roof.' },
      { k: 'Skillets', v: 'Eggs are still cooked and served in the skillet, with zesty home fries and toast.' },
      { k: 'All day', v: 'Breakfast is served from open to close: 7 AM to 9 PM Monday to Saturday.' },
      { k: 'Daily', v: 'Muffins, cookies, pies and cinnamon coffee cake are baked fresh every day.' },
    ],
    photo: { src: 'neon-night.jpg', alt: 'Thomas’s Diner at night with its red neon sign and blue neon trim', aspect: 'aspect-[4/3]', position: '45% 50%' },
  },
  reviews: null,
  form: {
    title: 'Bringing a group?',
    intro: 'Team breakfasts, family brunches, after-game crowds. Send the date and headcount and Thomas’s will call you back. You can also order pies, coffee cake and muffins ahead.',
    formTitle: 'Group or order request',
    dateLabel: 'Date',
    options: ['Group breakfast or brunch', 'Pies or coffee cake to go', 'Muffins and baked goods', 'Something else'],
    placeholder: 'Time, how many kids, anything we should know',
    thanks: 'Thomas’s will call you to confirm the details.',
    photo: { src: 'skillet-benedict.jpg', alt: 'A Thomas’s skillet breakfast in the sun', position: '70% 60%' },
  },
  visit: {
    address1: '325 Old Country Road', address2: 'Carle Place, NY 11514', mapQuery: "Thomas's Ham & Eggery Diner, 325 Old Country Rd, Carle Place, NY 11514",
    hours: [['Monday – Saturday', '7:00 AM – 9:00 PM'], ['Sunday', '7:00 AM – 4:00 PM']],
    hoursNote: 'Yes, breakfast is served all day.',
  },
  socials: [
    { kind: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/theeggery/' },
    { kind: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/Thomass-Ham-N-Eggery-Diner-192087337505353/' },
    { kind: 'x', label: 'X (Twitter)', url: 'https://twitter.com/hamandeggery' },
  ],
  footerLine: 'Serving Long Island’s breakfast since 1946. 325 Old Country Road, Carle Place.',
  photoCredit: 'Photos from Thomas’s current website.',
}
