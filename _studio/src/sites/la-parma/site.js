import '@fontsource/dm-serif-display'
import '@fontsource-variable/figtree'

const i = (name, desc) => (desc ? { name, desc } : { name })

export default {
  name: 'La Parma',
  shortName: 'La Parma',
  town: 'Huntington and Oceanside',
  phone: '(631) 367-6360',
  tel: '+16313676360',
  colors: {
    paper: '#f8f4ec', paper2: '#efe8da', ink: '#1f1a14', inkSoft: '#5a5045',
    brand: '#b0261f', brandDeep: '#8c1c16', onBrand: '#fff8f1', accent: '#efd29b',
    rule: '#e0d6c4', night: '#1d2a21', nightInk: '#f6f1e6', nightSoft: '#bfc7b8',
  },
  fonts: { display: "'DM Serif Display', Georgia, serif", body: "'Figtree Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Parties' },
  hero: {
    photo: 'family-table.jpg', alt: 'A La Parma table spread with pasta, seafood, salads, wine and antipasto', position: '50% 55%',
    size: 'text-[clamp(3.6rem,11vw,8.5rem)]',
    tagline: 'Family-style Southern Italian since 1984. Big platters, made to order, meant for the whole table. In Huntington and Oceanside.',
    secondary: { label: 'Call Huntington', href: 'tel:+16313676360' },
    facts: ['One of Long Island’s first family-style Italian restaurants', 'Zagat rated', 'Catering and private parties'],
  },
  story: {
    title: 'Pull up a chair, bring everyone',
    paragraphs: [
      'In 1984 La Parma became one of the first restaurants on Long Island to serve Italian food family style: extra-large platters, made to order and passed around the table. Chef Dominic Gregorio, from a town near Naples, built the menu on Neapolitan cooking: Lobster Fra Diavolo, Linguine with White Clam Sauce, Chicken Scarpariella.',
      'Four decades later the family keeps it going. La Parma 2 in Huntington is run by Anthony and Vincent, La Parma 3 in Oceanside by Richie and Guido, and you can still catch Tony and Dominic stopping by. Same recipes, same portions, same Sunday-dinner feeling.',
    ],
    photo: { src: 'dining-room-tall.jpg', alt: 'The La Parma dining room with chandeliers and white tablecloths', aspect: 'aspect-[4/5]', position: '50% 45%', caption: 'The dining room, set for dinner' },
  },
  menu: {
    intro: 'Dinner is served family style: one order feeds two or more. Search for a favorite or tap a section. Menu items and pricing vary by location, so call your La Parma for tonight’s specials.',
    searchHint: 'Search the menu, try “clam”',
    tabs: [
      { id: 'start', label: 'Appetizers and salads', sections: [
        { title: 'To start the table', note: 'Family style, serves two or more', items: [
          i('Baked Clams', 'Little necks baked with seasoned bread crumbs'), i('Zuppa di Clams', 'Red sauce or white wine sauce'), i('Zuppa di Mussels', 'Prince Edward mussels, red or white'),
          i('Fried Calamari', 'Crispy, with tomato sauce'), i('Fried Calamari Arrabiata', 'Tossed in a spicy cherry pepper marinara'), i('Stuffed Artichoke', 'Baked with seasoned bread crumbs'),
          i('Fried Zucchini', 'With homemade tomato sauce'), i('Stuffed Mushrooms'), i('Sautéed Peppers & Onions', 'Sweet red peppers, garlic and basil'), i('Soup of the Day'),
        ] },
        { title: 'Salads and cold plates', items: [
          i('La Parma Salad', 'Romaine, artichoke hearts, roasted peppers, fresh mozzarella, warm balsamic'), i('Cold Antipasto Salad', 'Prosciutto, salami, provolone, marinated mushrooms, artichokes, anchovies'),
          i('Seafood Salad', 'Calamari, scungilli and shrimp with garlic, celery and lemon'), i('Mozzarella & Tomatoes', 'With sun-dried tomatoes, olive oil and balsamic'),
          i('Shrimp Salad'), i('Caesar Salad', 'Homemade dressing'), i('Mesclun Salad', 'Gorgonzola, sun-dried tomato, walnuts, olives'), i('House Salad'),
          i('Shrimp Cocktail'), i('Clam Cocktail'),
        ] },
      ] },
      { id: 'pasta', label: 'Pasta', sections: [
        { title: 'Pasta', note: 'Linguine, spaghetti, fettuccine, rigatoni, penne, zucchini linguine, whole wheat or gluten free', items: [
          i('White or Red Clam Sauce', 'Fresh clams sautéed with garlic and olive oil'), i('Seafood', 'Calamari, shrimp, clams and mussels marinara'), i('Shrimp Marinara'), i('Calamari Marinara'),
          i('Baked Penne', 'Ricotta and mozzarella, baked golden'), i('Stuffed Shells', 'Seasoned ricotta and melted mozzarella'), i('Filetto di Pomodoro', 'Heart of tomato with onions, or with prosciutto'),
          i('Alla Vodka', 'Onions and prosciutto in a cream sauce'), i('Marinara', 'Tomatoes, fresh garlic and basil'), i('Meat Sauce'), i('Broccoli', 'Light red sauce with garlic'),
          i('Escarole & Beans'), i('Broccoli Rabe', 'Garlic and oil'), i('Garlic & Oil'),
        ] },
      ] },
      { id: 'meat', label: 'Meat and chicken', sections: [
        { title: 'Veal and steak', items: [
          i('Veal La Parma', 'Mushrooms and onions in sherry wine with a touch of red sauce'), i('Veal Parmesan'), i('Veal Pizzaiola', 'Mushrooms, red peppers and onions in marinara'),
          i('Veal Lemon & Butter'), i('Veal & Eggplant'), i('Veal Chop', 'Broiled or pizzaiola'), i('Rib Eye Steak', 'Broiled or pizzaiola'),
        ] },
        { title: 'Chicken and sausage', items: [
          i('Chicken Scarpariella', 'Half chicken, on or off the bone, baked with garlic, white wine and lemon'), i('Chicken Chinese', 'Half chicken baked in tomato sauce with garlic'),
          i('Chicken La Parma', 'Mushrooms and onions in sherry wine'), i('Chicken Parmesan'), i('Chicken Francese'), i('Chicken Piccata', 'Lemon, light butter and capers'),
          i('Campagnolo Style', 'Sausage, potatoes, peppers and onions'), i('Grilled Chicken & Shrimp Combo', 'Zucchini, asparagus, red peppers and onions'),
        ] },
      ] },
      { id: 'sea', label: 'From the sea', sections: [
        { title: 'From the sea', items: [
          i('Lobster', 'Fra diavolo, oreganata, broiled or steamed'), i('Lobster Tails', 'Fra diavolo, oreganata, broiled or steamed'), i('Shrimp La Parma', 'Light red sauce, garlic, white wine and lemon'),
          i('Shrimp Oreganata'), i('Shrimp Marinara'), i('Seafood Marinara', 'Calamari, shrimp, clams and mussels'), i('Calamari Marinara'), i('Scungilli Marinara'), i('Fish of the Day', 'Any style'),
        ] },
      ] },
      { id: 'garden', label: 'Garden and sides', sections: [
        { title: 'From the garden', items: [i('Eggplant Parmesan'), i('Eggplant Rollatini', 'Rolled with seasoned ricotta, baked with mozzarella')] },
        { title: 'Sides', note: 'Sautéed, or “burnt” with crispy garlic', items: [i('Broccoli'), i('Broccoli Rabe'), i('Escarole'), i('String Beans'), i('Spinach'), i('Peas & Onions'), i('Brussels Sprouts')] },
      ] },
    ],
    footnote: 'Dinner menu from La Parma’s own website. Prices vary by location and aren’t shown here; ask about the lunch menu and nightly specials.',
    cta: { label: 'Plan a party', href: '#order' },
  },
  gallery: {
    title: 'Made to order, served to share',
    intro: 'Real platters and real rooms, from La Parma’s own photos.',
    items: [
      { src: 'seafood-salad.jpg', alt: 'Seafood salad with shrimp, calamari and lemon', caption: 'Seafood salad' },
      { src: 'seafood-marinara.jpg', alt: 'Seafood in marinara with clams and shrimp', caption: 'Seafood marinara' },
      { src: 'mussels.jpg', alt: 'Platters of mussels in red sauce and baked pasta', caption: 'Zuppa di mussels' },
      { src: 'antipasto.jpg', alt: 'Cheese, grapes and fruit for the antipasto table', caption: 'Antipasto' },
      { src: 'from-the-grill.jpg', alt: 'Grilled chops with lemon on a platter', caption: 'From the grill' },
      { src: 'dessert.jpg', alt: 'A layered pastry with a strawberry and chocolate sauce', caption: 'Dessert' },
    ],
  },
  timeline: {
    title: 'Why Long Island keeps coming back',
    rows: [
      { k: '1984', v: 'One of the first restaurants on Long Island to serve Italian food family style.' },
      { k: 'Naples', v: 'Chef Dominic’s Neapolitan recipes, every dish made to order.' },
      { k: 'Zagat', v: '“Mammoth portions of wonderful Italian soul food, ideal for outings with a mob.”' },
      { k: 'Two homes', v: 'La Parma 2 in Huntington and La Parma 3 in Oceanside, each run by family partners.' },
    ],
    photo: { src: 'bar.jpg', alt: 'The bar at La Parma with wine glasses overhead', aspect: 'aspect-[4/5]', position: '45% 50%' },
  },
  reviews: {
    title: 'What the critics said',
    note: 'From the press page on La Parma’s own website.',
    items: [
      { text: 'The napkin in the collar, the laughter in the air and the aroma of everything from scratch brings La Parma’s customers back three and four times a week.', who: 'Jacqualyn Coletta Hession', src: 'NightLife Magazine' },
      { text: 'Mammoth portions of wonderful Italian soul food, ideal for outings with a mob. The tumult is part of the fun.', who: 'Zagat' },
    ],
  },
  form: {
    title: 'Parties and catering',
    intro: 'Birthdays, showers, communions, office parties and holiday dinners, in the dining room or catered to your door. Send the date and headcount and La Parma will call you back to plan it.',
    formTitle: 'Party or catering request',
    dateLabel: 'Event date',
    options: ['Party at La Parma Huntington', 'Party at La Parma Oceanside', 'Catering trays to go', 'Something else'],
    placeholder: 'Occasion, time, dishes you have in mind',
    thanks: 'La Parma will call you to plan the menu.',
    photo: { src: 'back-room.jpg', alt: 'A La Parma dining room set with white tablecloths', position: '50% 50%' },
  },
  visit: {
    mapQuery: 'La Parma, 452 Jericho Tpke, Huntington, NY 11743',
    locations: [
      { name: 'Huntington', address1: '452 Jericho Turnpike', address2: 'Huntington, NY 11743', phone: '(631) 367-6360', tel: '+16313676360', mapQuery: 'La Parma, 452 Jericho Tpke, Huntington, NY 11743', note: 'La Parma 2' },
      { name: 'Oceanside', address1: '410 Merrick Road', address2: 'Oceanside, NY 11572', phone: '(516) 763-1815', tel: '+15167631815', mapQuery: 'La Parma, 410 Merrick Rd, Oceanside, NY 11572', note: 'La Parma 3' },
    ],
    hoursNote: 'Lunch and dinner. Call either location for tonight’s hours and reservations.',
    email: 'laparma@laparma.com',
  },
  socials: [
    { kind: 'facebook', label: 'Facebook', url: 'http://www.facebook.com/pages/La-Parma-Restaurant/271796289501216' },
    { kind: 'x', label: 'X (Twitter)', url: 'http://twitter.com/LaParma' },
  ],
  footerLine: 'Family-style Southern Italian since 1984.',
  photoCredit: 'Photos from La Parma’s current website.',
}
