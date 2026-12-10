import '@fontsource/dm-serif-display'
import '@fontsource-variable/figtree'

const i = (name, desc) => (desc ? { name, desc } : { name })

export default {
  name: 'PieZano’s of Northport',
  shortName: 'PieZano’s',
  town: 'Northport',
  phone: '(631) 651-5015',
  tel: '+16316515015',
  colors: {
    paper: '#f9f4ec', paper2: '#f0e6d8', ink: '#22191a', inkSoft: '#5b4d4b',
    brand: '#b81d34', brandDeep: '#951629', onBrand: '#fff7f4', accent: '#f08a6c',
    rule: '#e3d5c4', night: '#25353b', nightInk: '#f5efe6', nightSoft: '#bccacd',
  },
  fonts: { display: "'DM Serif Display', 'Times New Roman', serif", body: "'Figtree Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Catering' },
  hero: {
    photo: 'pizza-counter.jpg', alt: 'The PieZano’s pizza counter with round pies, grandma squares and pinwheels', position: '50% 40%',
    size: 'text-[clamp(3rem,8.6vw,6.6rem)]',
    tagline: 'Voted Best Pizza on Long Island in 2025 and 2026. Specialty pies, deep dish, grandma squares and a full Italian kitchen on Fort Salonga Road.',
    secondary: { label: 'Order online', href: 'https://www.toasttab.com/piezanos-of-northport-395-fort-salonga-road' },
    facts: ['Open 7 days a week', 'Best Pizza on Long Island, 2025 and 2026', 'Dine in, take out, delivery and catering'],
  },
  story: {
    title: 'Old-fashioned pizza, the same recipes every day',
    paragraphs: [
      'John Vigliotti and Ralph Caruso have been in the pizza business for a long time. They opened on Fort Salonga Road in 2013 as Mama Mia, renamed it PieZano’s during the pandemic, and never changed the recipes: same products, same old-fashioned way.',
      'Long Island noticed. In the FourLeaf Best of Long Island awards, PieZano’s won Best Pizza in 2025, ending Grandpa Tony’s five-year run, along with best specialty pizza, calzone, rice ball, baked clams and linguine with clam sauce. In 2026 the pizza won again.',
    ],
    photo: { src: 'storefront.jpg', alt: 'The PieZano’s Pizzeria & Restaurant storefront in Northport', aspect: 'aspect-[4/3]', position: '50% 50%', caption: '395 Fort Salonga Road, Northport' },
  },
  menu: {
    intro: 'The whole menu written out, from slices to Sunday dinner. Search for a favorite or tap a section, then call or order online.',
    searchHint: 'Search the menu, try “vodka”',
    tabs: [
      { id: 'pizza', label: 'Pizza', sections: [
        { title: 'Pies', note: 'Any specialty pie comes as an 18-inch round or a 16-inch deep dish', items: [
          i('18" Round Pizza', 'Large pie, 8 slices'), i('14" Round Pizza', 'Small pie, 6 slices'),
          i('Grandma Pizza', 'Thin crust square, 12 x 17, 8 slices'), i('Sicilian Pizza', 'Thick crust square, 12 x 17, 8 slices'),
          i('Brooklyn Pizza', 'Upside-down Sicilian, thick crust square, 8 slices'), i('Margherita Pizza', 'Fresh mozzarella, plum tomato sauce and basil. 18" or 14"'),
          i('16" Deep Dish Pie', 'Thick crust pan pie, 8 slices'), i('9" Personal Deep Dish', 'Individual pan pie, 4 slices'),
        ] },
        { title: 'Specialty pies', items: [
          i('Chicken Parmigiana', 'Tomato sauce and mozzarella'), i('Chicken alla Vodka', 'Vodka sauce and mozzarella'),
          i('Buffalo Chicken', 'Buffalo sauce and mozzarella'), i('Baconator', 'Chicken, bacon, cheddar and ranch'),
          i('Chicken Marsala', 'Mushrooms, Marsala sauce and mozzarella'), i('BBQ Chicken', 'BBQ sauce and mozzarella'),
          i('Chicken Campagnola', 'Sausage, peppers, mushrooms, marinara and mozzarella'), i('Sweet & Spicy Chicken', 'Scallions, sesame seeds and mozzarella'),
          i('Bianca', 'White pie with ricotta, garlic and mozzarella'), i('Rapini', 'Broccoli rabe, sun-dried tomatoes and sausage'),
          i('Eggplant Rollatini', 'Ricotta, tomato sauce and mozzarella'), i('Romano', 'Pepperoni, ricotta, romano, tomato sauce and mozzarella'),
          i('Penne alla Vodka', 'Vodka sauce and mozzarella'), i('Primavera', 'Sautéed vegetables and mozzarella'),
          i('Fried Calamari', 'Marinara and mozzarella'), i('Fried Calamari Arrabbiata', 'Hot cherry peppers, spicy sauce and mozzarella'),
          i('Half & Half Special', 'Two specialty pies on one'),
        ] },
        { title: 'Specialty squares', items: [
          i('Crispino', 'Sliced tomato, fresh mozzarella, basil, roasted peppers, balsamic drizzle'), i('Chicken Bruschetta', 'Chicken cutlet, tomato, red onion, fresh mozzarella, balsamic drizzle'),
          i('Grandma Vodka', 'Fresh mozzarella and vodka sauce'), i('Bolognese', 'Fresh mozzarella and creamy meat sauce'),
          i('Chicken Caesar Salad', 'Romaine, grilled chicken, shaved parmesan, creamy Caesar'), i('Stuffed Square', 'Baked ziti, eggplant rollatini, spinach and ricotta, or meat'),
          i('MVP Pizza', 'Thin crust square with marinara, vodka and pesto sauces'),
        ] },
        { title: 'Pizzettes', note: 'Personal thin crust pies', items: [
          i('Margherita', 'Plum tomato sauce, basil, fresh mozzarella'), i('Fra Diavolo', 'Sausage, hot cherry peppers, fresh mozzarella, plum tomato, basil'),
          i('Quattro Formaggio', 'Ricotta, romano, provolone, fresh mozzarella, plum tomato, basil'), i('Melanzane', 'Roasted eggplant, fresh mozzarella, plum tomato, basil'),
          i('Vodka Margherita', 'Vodka sauce and fresh mozzarella'), i('Spinachi', 'Sautéed shrimp, baby spinach, fresh mozzarella'),
          i('Mama Mia', 'Chopped meatball, sausage, pepperoni, ricotta, mozzarella, tomato sauce'), i('Porto Fino', 'Prosciutto, arugula, truffle oil, fresh mozzarella, plum tomato'),
          i('PieZano', 'Goat cheese, arugula, prosciutto, apricot marmalade, balsamic drizzle'), i('Bianca', 'Ricotta, garlic and mozzarella'),
          i('Primavera', 'Sautéed vegetables and fresh mozzarella'), i('Regular', 'Pizza sauce and mozzarella'),
        ] },
      ] },
      { id: 'slices', label: 'Slices and rolls', sections: [
        { title: 'Slices', items: ['Regular', 'Sicilian', 'Grandma', 'Brooklyn (upside-down Sicilian)', 'White', 'Vodka Square', 'Penne Vodka', 'Chicken Vodka', 'Chicken Parm', 'Chicken Marsala', 'Chicken Scarpariello', 'Chicken Buffalo', 'Chicken BBQ', 'Baconator', 'Bolognese', 'Crispino', 'MVP', 'Rapini', 'Romano', 'Primavera'].map((n) => i(`${n} slice`)) },
        { title: 'Rolls, calzones and knots', items: [
          i('Cheese Calzone', 'Add sausage, mushroom, ham, spinach, pepperoni or broccoli'), i('Chicken Roll', 'Tomato sauce and mozzarella'),
          i('Sausage Roll', 'Peppers, onions and mozzarella'), i('Spinach & Broccoli Roll', 'Ricotta and mozzarella'),
          i('Buffalo Chicken Roll', 'Grilled buffalo chicken and mozzarella, blue cheese on the side'), i('Meatball Roll', 'Ricotta, tomato sauce and mozzarella'),
          i('Eggplant Roll', 'Fried eggplant, ricotta, mozzarella and tomato sauce'), i('Pinwheel', 'Pepperoni and mozzarella'),
          i('Caesar Pizza Wrap', 'Grilled chicken, tomato, lettuce and Caesar wrapped in a slice'), i('Garlic Knots', 'Six to an order'),
        ] },
      ] },
      { id: 'starters', label: 'Starters and salads', sections: [
        { title: 'Appetizers', items: [
          i('Stuffed Baked Clams', 'Chopped seafood and vegetable stuffing in lemon and white wine sauce'), i('Mini Rice Balls', 'Chopped meat, peas, rice, mozzarella and tomato sauce'),
          i('Eggplant Rollatini', 'Rolled with ricotta and mozzarella, parmigiana style'), i('Caprese', 'Fresh mozzarella, roasted peppers, tomatoes, basil, balsamic'),
          i('Calamari Fritti', 'With marinara'), i('Calamari Arrabbiata', 'Spicy fra diavolo sauce and hot cherry peppers'),
          i('Calamari Speciali', 'Hot cherry peppers, broccoli rabe, gorgonzola and garlic sauce'), i('Mussels', 'White wine, marinara, arrabbiata or Mandolino (pink cream, baby shrimp, cherry peppers)'),
          i('Cold Antipasto', 'Italian cold cuts and cheeses, olives, roasted peppers, tomatoes, artichokes'), i('Stuffed Mushrooms', 'Fresh mushrooms with vegetable stuffing'),
          i('Tre Fritti', 'Fried ravioli, mozzarella sticks and chicken fingers'), i('Fried Ravioli'), i('Mozzarella Sticks'), i('Zucchini Sticks'),
          i('Chicken Wings', 'Crispy, buffalo or BBQ'), i('Chicken Fingers', 'With french fries'), i('Garlic Bread'),
        ] },
        { title: 'Soups', items: [
          i('Pasta e Fagioli'), i('Minestrone'), i('Pasta Piselli', 'Peas, pancetta and onion'), i('Tortellini in Brodo'),
          i('Stracciatella Romana', 'Spinach and egg in chicken broth'), i('Escarole & Beans'), i('Chicken Noodle'),
        ] },
        { title: 'Salads', items: [
          i('Garden'), i('Caesar'), i('Greek'), i('Avocado', 'Grilled chicken, gorgonzola, broccoli, roasted peppers'),
          i('Buffalo Chicken'), i('Walnut', 'Grilled chicken, candied walnuts, goat cheese'), i('Gorgonzola', 'Dried cranberries, candied walnuts'),
          i('Chopped Tomato', 'Plum tomatoes, red onion, basil, fresh mozzarella'), i('Wedge', 'Bacon, gorgonzola, balsamic glaze'), i('Salmon', 'Seared salmon over arugula, endive and radicchio'),
        ] },
      ] },
      { id: 'pasta', label: 'Pasta', sections: [
        { title: 'House pastas', note: 'Your choice of pasta', items: [
          i('Linguine with Clam Sauce', 'Chopped and whole clams, garlic and basil, red or white'), i('Pasta PieZano', 'Grilled chicken, zucchini, broccoli rabe and plum tomatoes in garlic and oil'),
          i('Riggie', 'Grilled chicken, mushrooms, hot cherry peppers, scallions, spicy pink cream'), i('Mama Mia', 'Shrimp, mussels, clams and calamari, marinara, fra diavolo or white wine'),
          i('Fiorentina', 'Grilled chicken, spinach and sun-dried tomatoes in pink cream'), i('Appetitose', 'Broccoli rabe, sun-dried tomato and sweet sausage in garlic and oil'),
          i('Rosa', 'Grilled chicken, artichoke hearts, roasted peppers in pink cream'), i('Tre Formaggio', 'Three-cheese sauce with chicken cutlet and toasted bread crumbs'),
          i('Melanzane', 'Eggplant in San Marzano tomato sauce with a scoop of ricotta'), i('Toscana', 'Escarole, white beans and sausage in garlic and oil'),
          i('Salsiccia', 'Bowties, sweet sausage, peppers and onions'), i('Speciali', 'Baby shrimp, mushrooms and broccoli in pink cream'),
          i('Pesto Rosso', 'Grilled chicken and sun-dried tomatoes in tomato and pesto'), i('Bolognese', 'Southern Italian meat sauce with a touch of cream'),
          i('Primavera', 'Mixed vegetables in pink, marinara or garlic and oil'), i('Pasta with Meatballs or Sausage'),
        ] },
        { title: 'Classic sauces', items: ['Alla Vodka', 'Marinara', 'Fra Diavolo', 'Arrabbiata', 'Puttanesca', 'Alfredo', 'Pesto', 'Pink Sauce', 'Meat Sauce', 'Marsala', 'Francese', 'Garlic & Oil', 'Mac & Cheese'].map((n) => i(n)) },
        { title: 'Baked', items: [
          i('Baked Ziti'), i('Baked Ziti Siciliano', 'With eggplant'), i('Meat Lasagna'), i('Stuffed Shells'), i('Cheese Manicotti'),
          i('Cheese Ravioli'), i('Baked Bolognese', 'Creamy meat sauce, peas and mozzarella'), i('Tortellini Vodka'),
        ] },
      ] },
      { id: 'entrees', label: 'Dinners', sections: [
        { title: 'Parmigiana', note: 'Baked with tomato sauce and mozzarella', items: ['Chicken Cutlet', 'Chicken Cutlet Vodka', 'Grilled Chicken', 'Veal Cutlet', 'Eggplant', 'Eggplant Rollatini', 'Meatball', 'Sausage', 'Shrimp', 'Trio (chicken, meatball, sausage)'].map((n) => i(`${n} Parm`)) },
        { title: 'Chicken, veal and seafood', items: [
          i('Francese', 'Egg battered, white wine, lemon and butter'), i('Marsala', 'Mushrooms in Marsala wine sauce'), i('Piccata', 'Capers and artichoke hearts, lemon and white wine'),
          i('Piezano', 'Cutlets topped with broccoli rabe, cherry peppers and melted mozzarella'), i('Sorrentino', 'Prosciutto, eggplant and mozzarella in Marsala'),
          i('Portofino', 'Artichoke hearts, portobello and sun-dried tomatoes'), i('Palermo', 'Pepperoncini, artichoke hearts and peas'), i('Milanese', 'Fried cutlets over lettuce and tomato'),
          i('Pizzaiola', 'Mushrooms, onions and peppers in marinara'), i('Chicken Scarpariello', 'Sausage, potatoes, peppers, onions, rosemary, lemon sauce'),
          i('Chicken Bruschetta'), i('Chicken Caprese', 'Tomato, fresh mozzarella, avocado, balsamic'), i('Sausage & Peppers'),
          i('Shrimp', 'Fried, oreganata, scampi, francese, grilled, marinara or fra diavolo'), i('Sautéed Seafood', 'Shrimp, clams, mussels, calamari and scallops'),
          i('Filet of Branzino', 'Garlic, lemon and white wine over broccoli rabe'), i('Salmon', 'Grilled, Cajun or piccata'),
        ] },
      ] },
      { id: 'heroes', label: 'Heroes and panini', sections: [
        { title: 'Heroes', items: [
          i('Chicken Parm'), i('Chicken Vodka Parm'), i('Meatball Parm'), i('Sausage & Pepper Parm'), i('Eggplant Parm'), i('Veal Parm'), i('Shrimp Parm'),
          i('Chicken Rapini', 'Breaded cutlet, broccoli rabe, fresh mozzarella on garlic bread'), i('Veal Rapini', 'Breaded veal, broccoli rabe, fresh mozzarella on garlic bread'),
          i('Napoletano', 'Prosciutto, arugula, provolone, cherry peppers, balsamic, pesto mayo'), i('Italian', 'Capicola, prosciutto, salami, fresh mozzarella, roasted peppers'),
          i('Philly Cheese Steak'), i('Spicy Chicken'), i('Milano', 'Grilled eggplant, roasted peppers, artichokes, fresh mozzarella'),
        ] },
        { title: 'Panini and wraps', items: ['Chicken Avocado', 'Chicken Caprese', 'Chicken Pesto', 'Chicken Caesar', 'Buffalo Chicken', 'Grilled Chicken Rapini', 'Grilled Sausage Rapini', 'Parma', 'Melanzane', 'Primavera'].map((n) => i(n)) },
        { title: 'Frittata heroes', items: ['Potato', 'Potato, Pepper & Onion', 'Peppers & Onions', 'Sausage & Cherry Peppers', 'Bacon, Sausage & Ham', 'Spinach & Broccoli', 'Spinach & Mushroom', 'Zucchini'].map((n) => i(`${n} Frittata`)) },
        { title: 'Dessert', items: [i('Cannoli'), i('Cheesecake')] },
      ] },
      { id: 'nights', label: 'Dining room nights', sections: [
        { title: 'Weekly specials in the dining room', note: 'Dine-in only, starting at 4 PM', items: [
          i('Pasta Night · Monday & Tuesday', '30 pasta dishes to choose from, with soup or salad, pasta dinner and homemade dessert'),
          i('Chicken Night · Wednesday', 'Any chicken entrée from the specials menu, with soup or salad, chicken entrée, side of pasta and homemade dessert'),
          i('Combo Night · Thursday', 'A pairing of your favorite dishes: soup or salad, combination entrée, side of pasta and homemade dessert'),
          i('Sunday Special · all day', 'Complete dinner with a personal appetizer, main course and homemade dessert'),
        ] },
      ] },
    ],
    footnote: 'Menu items from PieZano’s current menu. Prices are on the in-store menu or call; delivery-app prices differ. All prices reflect a cash discount at the register.',
    cta: { label: 'Plan a catering order', href: '#order' },
  },
  gallery: null,
  timeline: {
    title: 'Why Northport keeps voting PieZano’s',
    rows: [
      { k: '2013', v: 'John Vigliotti and Ralph Caruso open on Fort Salonga Road, first as Mama Mia.' },
      { k: '6 wins', v: '2025 Best of Long Island: best pizza, specialty pizza, calzone, rice ball, baked clams, and linguine and clam sauce.' },
      { k: '2026', v: 'Voted Best Pizza on Long Island for the second year in a row.' },
      { k: '16 in', v: 'Any specialty pie can be made deep dish, the style the owners say they’re known for.' },
      { k: '4 PM', v: 'Pasta, Chicken and Combo nights in the dining room Monday through Thursday, plus a Sunday special all day.' },
    ],
    photo: { src: 'dinner-table.jpg', alt: 'A PieZano’s dinner table with pizza, pasta fagioli, salad, mussels and rice balls', aspect: 'aspect-square', position: '50% 50%' },
  },
  form: {
    title: 'Catering and party trays',
    intro: 'Office lunches, birthdays, team parties and holidays. Hot trays of pasta, parm and entrées, salads, heroes and as many pies as you need. Send the date and headcount and PieZano’s will call you back with a plan.',
    formTitle: 'Plan a catering order',
    dateLabel: 'Party date',
    options: ['Party trays (pasta, parm, entrées)', 'Pizza party (pies and squares)', 'Heroes and salads', 'Office lunch', 'Holiday or family event', 'Something else'],
    placeholder: 'Pickup or delivery, favorite trays, allergies',
    thanks: 'PieZano’s will call you to go over the order and the pickup or delivery time.',
    photo: { src: 'pizza-counter.jpg', alt: 'Grandma squares with fresh mozzarella and tomato at the PieZano’s counter', position: '70% 85%' },
  },
  visit: {
    address1: '395 Fort Salonga Road', address2: 'Northport, NY 11768', mapQuery: "PieZano's of Northport, 395 Fort Salonga Rd, Northport, NY 11768",
    hours: [['Monday – Thursday', '11:00 AM – 10:00 PM'], ['Friday – Saturday', '11:00 AM – 11:00 PM'], ['Sunday', '12:00 PM – 10:00 PM']],
    hoursNote: 'Dine in, take out and delivery. Order online through Toast.',
  },
  socials: [
    { kind: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/100481721712877' },
    { kind: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/piezanosofnorthport' },
  ],
  footerLine: 'Best Pizza on Long Island, 2025 and 2026. Family-style Italian on Fort Salonga Road since 2013.',
  photoCredit: 'Photos from PieZano’s current website.',
}
