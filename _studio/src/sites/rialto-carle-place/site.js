import '@fontsource-variable/bodoni-moda'
import '@fontsource-variable/jost'

const i = (name, desc) => ({ name, ...(desc ? { desc } : {}) })

export default {
  name: 'Rialto',
  shortName: 'Rialto',
  town: 'Carle Place',
  phone: '(516) 997-5283',
  tel: '+15169975283',
  colors: {
    paper: '#fbf8f3', paper2: '#f3ece4', ink: '#22161c', inkSoft: '#5f4f57',
    brand: '#6b1f45', brandDeep: '#521635', onBrand: '#fbf3f6', accent: '#d9a441',
    rule: '#e4d9d0', night: '#1d1117', nightInk: '#f7eef2', nightSoft: '#c9b6bf',
  },
  fonts: { display: "'Bodoni Moda Variable', 'Didot', Georgia, serif", body: "'Jost Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Parties' },
  hero: {
    photo: 'dining-room-wine.jpg', alt: 'A bottle of red wine and a full glass on a white tablecloth in Rialto’s candlelit dining room', position: '50% 55%',
    tagline: 'Chef Fabio Ventura’s Italian bistro on Westbury Avenue: fresh seafood, homemade pasta and desserts made right here.',
    secondary: { label: 'Reserve a table', href: 'https://www.opentable.com/r/rialto-carle-place-new-york-carle-place' },
    facts: ['Dinner Tuesday to Sunday', '3-course prix fixe, Sunday to Friday', 'Parties up to 75 guests'],
  },
  story: {
    title: 'Good food, good friends',
    paragraphs: [
      'That’s the motto at Rialto, and it’s a promise. Owner and chef Fabio Ventura has spent more than 30 years cooking creative, generous Italian food, and his son John runs the dining room with the kind of warmth that makes every table feel like the only one.',
      'Dinner leans on fresh seafood and homemade pasta, with American and Mediterranean touches in the daily specials. The desserts are made on premise by Chef Fabio, and the bar pours an impressive list of wines by the glass or bottle. Zagat put it simply: “top-notch,” “each and every time.”',
    ],
    photo: { src: 'storefront.jpg', alt: 'Rialto’s plum and gold “Good Food Good Friends” banner outside the restaurant on Westbury Avenue', aspect: 'aspect-[4/3]', position: '40% 60%', caption: '588 Westbury Avenue, Carle Place' },
  },
  menu: {
    intro: 'The dinner menu, desserts and catering trays, all in one place. Search for a dish or tap a section. Ask about tonight’s specials.',
    searchHint: 'Search the menu, try “veal”',
    tabs: [
      { id: 'dinner', label: 'Dinner', sections: [
        { title: 'Starters', items: [
          i('Blue Point Oysters', 'With spinach, pancetta, seasoned breadcrumbs and scampi sauce'),
          i('Clams Oreganata'),
          i('PEI Mussels', 'With chorizo sausage in a pomodoro sauce, or garlic and oil'),
          i('Fresh Burrata Cheese', 'Prosciutto di Parma and steak tomato, drizzled with balsamic reduction'),
          i('Romano Crusted Stuffed Artichoke'),
          i('Jumbo Shrimp Cocktail'),
          i('Homemade Gnocchi', 'In a pesto cream sauce'),
          i('Polpette', 'Whipped rosemary ricotta cheese with roasted tomato sauce'),
          i('Italian Eggroll', 'Sweet sausage, Italian ham, broccoli rabe and cheese'),
        ] },
        { title: 'Salads', items: [
          i('Rialto Cestino Salad', 'Mixed greens, cherry tomatoes, cucumbers, almonds and goat cheese served in a dulcetta cheese basket'),
          i('Traditional Caesar Salad', 'Crisp romaine, garlic baked croutons, homemade dressing'),
          i('Wedge Salad', 'Iceberg, crumbled bacon, red onion and ceci beans in a blue cheese vinaigrette'),
          i('Kale Salad', 'Sliced green apples, dried cranberries, pumpkin seeds and feta in a yogurt vinaigrette'),
          i('Pear Salad', 'Mixed greens, dried cranberries, candied walnuts and gorgonzola with a champagne vinaigrette'),
        ] },
        { title: 'Pasta', note: 'Whole wheat or gluten-free pasta available on request', items: [
          i('Rialto Rigatoni', 'Spinach, crumbled sweet sausage, cherry peppers and melted mozzarella in a pomodoro sauce'),
          i('Linguine in Clam Sauce', 'Choice of red or white sauce'),
          i('Pappardelle alla Bolognese', 'Traditional ragù with whipped rosemary ricotta'),
          i('Orecchiette Pasta', 'Crumbled sweet sausage, broccoli rabe and crushed tomatoes in garlic and olive oil'),
          i('Homemade Ravioli', 'Filled with ricotta and mozzarella in a fresh marinara sauce'),
          i('Lobster Ravioli', 'With shrimp, diced tomato and English peas in a champagne cream sauce'),
          i('Tagliatelle Pasta', 'Shrimp and spinach in a basil pomodoro sauce'),
          i('Linguini allo Scoglio', 'Shrimp, scallops, mussels, clams and calamari in marinara sauce'),
        ] },
        { title: 'House specialties', note: 'Signature parmigiana, marsala and francese with chicken, veal or shrimp on request. Child portions for ages 10 and under.', items: [
          i('Almond Crusted Chicken Breast', 'Stuffed with spinach, artichoke hearts and asiago, with sweet mashed potato in a wild cherry brandy sauce'),
          i('Chicken Cacciatore', 'Hand-cut white meat sautéed with onions, peppers and mushrooms in marinara and a touch of white wine'),
          i('Chicken Scarpariello', 'Breast only, sweet sausage, peppers, green beans and roasted potatoes in a garlic lemon white wine sauce'),
          i('Veal Scallopini Prosciutto', 'Topped with fresh mozzarella in a tomato brandy sauce'),
          i('Veal Scallopini Ciliegino', 'Battered veal with fresh mozzarella and cherry peppers in a lemon white wine sauce with herbs'),
          i('Black Angus Skirt Steak', 'With garlic mashed potatoes and broccoli rabe'),
          i('Braised Pork Osso Buco', 'Over Rialto saffron risotto'),
          i('Berkshire Pork Chop', 'Pounded thin with cherry peppers and fresh mozzarella in a lemon white wine sauce'),
          i('New Zealand Rack of Lamb', 'Herb crusted with a rosemary brandy sauce'),
          i('Grilled Veal Chop', 'Topped with sautéed mushrooms and onions'),
        ] },
        { title: 'From the sea', items: [
          i('Pan Seared Salmon', 'With a Dijon mustard sauce'),
          i('Shrimp Scampi', 'Served with linguini'),
          i('Branzino Filet with Shrimp'),
          i('Filet of Sole Toscana', 'Sautéed in a lemon white wine sauce with artichokes and capers'),
        ] },
      ] },
      { id: 'prix', label: 'Prix fixe', sections: [
        { title: '3-course prix fixe dinner', note: 'Sunday to Friday, 3 to 6 PM. Choose one appetizer, one entrée and one dessert, with coffee or tea.', items: [
          i('Appetizer', 'Shrimp cocktail, burrata, clams oreganata, PEI mussels, homemade gnocchi, wedge, cestino or kale salad'),
          i('Entrée', 'Almond crusted chicken, Berkshire pork chop alla Catherine, braised pork osso buco, branzino with grilled shrimp, pan seared salmon, spaghetti and meatballs, zucchini linguine, linguine with shrimp and PEI mussels, homemade ravioli'),
          i('Dessert', 'Zuccotto, NY cheesecake, chocolate mousse cake or limoncello cake'),
        ] },
      ] },
      { id: 'dessert', label: 'Dessert', sections: [
        { title: 'Made in house by Chef Fabio', items: [
          i('Zuccotto', 'Our signature dessert: almonds, hazelnut, chocolate and cream drizzled with amaretto'),
          i('NY Cheesecake'), i('Boston Chocolate Cheesecake'), i('Chocolate Mousse Cake'), i('Limoncello Mascarpone Cake'), i('Tartufo'),
          i('Affogato', 'Vanilla ice cream topped with espresso, Tia Maria or Kahlúa'),
          i('Ice Cream and Sorbets', 'Chocolate, vanilla or seasonal sorbet'),
          i('Seasonal Fruit and Whipped Cream'),
        ] },
      ] },
      { id: 'catering', label: 'Catering to go', sections: [
        { title: 'Trays to go', note: 'Half tray serves 8 to 12 guests, full tray 18 to 24. Call the restaurant for today’s tray prices.', items: [
          i('Appetizers', 'Baked clams, meatball sliders, hot antipasto, stuffed mushrooms, chicken fingers, grilled panini platter, fresh wraps'),
          i('Salads', 'Garden, grilled chicken, arugula, red beet, kale, Caesar, grilled vegetable platter, beefsteak tomato and mozzarella, cold antipasto, string bean and shrimp'),
          i('Pasta', 'Pomodoro, marinara, garlic and oil, pesto, Alfredo, primavera, vodka, Bolognese, gnocchi, ravioli, spaghetti pescatore, zucchini lasagna, baked ziti, spaghetti and meatballs'),
          i('Chicken and veal', 'Almond crusted, Valdostano, Martini, parmigiana, marsala, francese, Milanese, cacciatore, scarpariello; veal marsala, parmigiana, saltimbocca and more'),
          i('Seafood and more', 'Shrimp parmigiana, fra diavolo or francese, grilled salmon Dijon, stuffed filet of sole, branzino and shrimp, pork tenderloin, sausage and peppers, eggplant parmigiana or rollatine'),
          i('Sides', 'Sweet or garlic mashed potatoes, roasted potatoes, seasonal vegetables, quarts of marinara, vodka or pesto sauce'),
        ] },
      ] },
    ],
    footnote: 'Dishes from Rialto’s own dinner, prix fixe, dessert and catering menus. Prices aren’t listed here; call or ask your server, and ask about the daily specials.',
    cta: { label: 'Plan a party', href: '#order' },
  },
  gallery: {
    title: 'From Chef Fabio’s kitchen',
    intro: 'Real plates and pours from the dining room and the bar.',
    items: [
      { src: 'salad-tower.jpg', alt: 'A tall chopped salad stacked on a square white plate with a glass of white wine', caption: 'Chopped salad, stacked high' },
      { src: 'crusted-chicken.jpg', alt: 'Almond crusted chicken in a pan sauce on a white plate', caption: 'Almond crusted chicken' },
      { src: 'olives-cheese.jpg', alt: 'Green and Kalamata olives with cubes of aged cheese', caption: 'Olives and aged cheese' },
      { src: 'italian-eggroll.jpg', alt: 'Italian eggroll cut open to show sausage and broccoli rabe', caption: 'Italian eggroll' },
      { src: 'dessert-roll.jpg', alt: 'A chocolate-filled pastry with vanilla ice cream and caramel', caption: 'Made-here desserts' },
      { src: 'rainbow-cake.jpg', alt: 'A slice of rainbow cookie cake with a chocolate top', caption: 'Rainbow cake' },
      { src: 'bar-amarone.jpg', alt: 'A bottle of Amarone and a glass of red on the bar', caption: 'Amarone at the bar' },
    ],
  },
  timeline: {
    title: 'Celebrate at Rialto',
    rows: [
      { k: '75 guests', v: 'The dining room hosts private parties for up to 75, with event packages for dinner designed around your celebration.' },
      { k: 'Lunch', v: 'The restaurant opens for lunch for private parties and events, from showers to memorial luncheons.' },
      { k: 'Trays', v: 'Catering to go in half trays for 8 to 12 guests and full trays for 18 to 24, including holiday catering orders.' },
      { k: 'The bar', v: 'A handsome bar with generous cocktails and a wine list by the glass or bottle.' },
    ],
    photo: { src: 'bar-wine.jpg', alt: 'A bottle of red wine and a glass on Rialto’s bar, shelves of bottles glowing behind', aspect: 'aspect-[4/5]', position: '50% 50%' },
  },
  reviews: {
    title: 'What the critics said',
    note: 'From the Zagat review featured on Rialto’s own website. Guests rate Rialto 4.8 out of 5 across 951 OpenTable reviews.',
    items: [
      { text: 'Top-notch, each and every time.', who: 'Zagat' },
      { text: 'Heavenly old-line cuisine, served with style by warm hosts who look after you like their only customer.', who: 'Zagat' },
      { text: 'Pretty pricey, and worth every penny.', who: 'Zagat' },
    ],
  },
  form: {
    title: 'Plan a party or order trays',
    intro: 'Birthdays, showers, rehearsal dinners and holiday parties in the dining room, or trays to go for home and the office. Send the date and headcount and John will call you back.',
    formTitle: 'Party and catering request',
    dateLabel: 'Date',
    options: ['Private party in the dining room', 'Lunch event', 'Catering trays to go', 'Holiday catering', 'Table reservation', 'Something else'],
    placeholder: 'Occasion, time, headcount, menu ideas, dietary needs',
    thanks: 'John will call you to confirm the details.',
    photo: { src: 'catering-trays.jpg', alt: 'Catering trays of orecchiette with sausage and broccoli rabe and baked ravioli, with vegetables and chocolate cake', position: '50% 55%' },
  },
  visit: {
    address1: '588 Westbury Avenue', address2: 'Carle Place, NY 11514', mapQuery: 'Rialto Restaurant, 588 Westbury Ave, Carle Place, NY 11514',
    hours: [['Monday', 'Closed'], ['Tuesday – Thursday', '3 – 10 PM'], ['Friday – Saturday', '3 – 11 PM'], ['Sunday', '1 – 8 PM']],
    hoursNote: 'Open for lunch for private parties and events. Reservations on OpenTable or by phone.',
    email: 'manager@rialtorestaurantli.com',
  },
  socials: [
    { kind: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/pages/Rialto-Restaurant/114041881960238' },
    { kind: 'order', label: 'OpenTable', url: 'https://www.opentable.com/r/rialto-carle-place-new-york-carle-place' },
  ],
  socialsTitle: 'Find Rialto online',
  footerLine: 'Good food, good friends. Italian dinners, parties and catering on Westbury Avenue.',
  photoCredit: 'Photos from Rialto’s own website.',
}
