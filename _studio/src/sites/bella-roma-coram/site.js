import '@fontsource/marcellus'
import '@fontsource-variable/manrope'

const i = (name, desc, price) => ({ name, ...(desc ? { desc } : {}), ...(price ? { price } : {}) })
const n = (...names) => names.map((x) => i(x))
const SLICE = 'https://slicelife.com/restaurants/ny/coram/11727/bella-roma-restaurant-pizzeria/menu'
const EZCATER = 'https://www.ezcater.com/catering/pvt/bella-roma-restaurant-and-pizzeria-3'

export default {
  name: 'Bella Roma',
  shortName: 'Bella Roma',
  town: 'Coram',
  phone: '(631) 732-3000',
  tel: '+16317323000',
  colors: {
    paper: '#faf4ec', paper2: '#f2e6d8', ink: '#24140f', inkSoft: '#5f4b41',
    brand: '#7a1c17', brandDeep: '#621511', onBrand: '#fdf3ea', accent: '#e9b68a',
    rule: '#e6d6c4', night: '#22120f', nightInk: '#f8ede2', nightSoft: '#c8b4a5',
  },
  fonts: { display: "'Marcellus', 'Trajan Pro', Georgia, serif", body: "'Manrope Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Catering' },
  hero: {
    photo: 'tomato-basil-pie.jpg', alt: 'A square tomato and basil pie fresh out of the oven at Bella Roma', position: '50% 50%',
    size: 'text-[clamp(3.4rem,10vw,7.5rem)]',
    tagline: 'Restaurant and pizzeria in the Coram Shopping Center. Pizza, pasta and Italian dinners, open seven days, with delivery from 11 AM.',
    secondary: { label: 'Order online', href: SLICE },
    facts: ['Open daily 11 AM – 10 PM', 'Pasta night Monday and Tuesday', 'Catering on and off premises'],
  },
  story: {
    title: 'Coram’s Italian kitchen and pizzeria',
    paragraphs: [
      'Bella Roma is a restaurant and pizzeria on Middle Country Road in the Coram Shopping Center, cooking Italian classics, pizza and catering for every occasion.',
      'Sit down in the dining room for chicken francese, zuppa di pesce or a plate of linguine with fresh clams, grab a slice at the counter, or have a hot dinner delivered starting at 11 AM.',
    ],
    photo: { src: 'dining-room.jpg', alt: 'The Bella Roma dining room with set tables', aspect: 'aspect-[4/3]', position: '50% 50%', caption: 'The dining room at Bella Roma' },
  },
  menu: {
    intro: 'The full Bella Roma menu, from pizza by the slice to zuppa di pesce. Search for a favorite or tap a section. Call for today’s prices.',
    searchHint: 'Search the menu, try “vodka”',
    tabs: [
      { id: 'pizza', label: 'Pizza', sections: [
        { title: 'Pies', items: [
          i('Cheese Pizza', 'Classic cheese, or build your own'),
          i('Sicilian Pizza', 'Square, thick golden crust, tomato sauce and mozzarella'),
          i('Grandma Pizza', 'Thin square crust, tomato sauce, mozzarella and herbs'),
          i('Personal Pizza', 'A 10-inch round'),
          ...n('Gluten Free Personal Pizza', 'Cauliflower Personal Pizza'),
        ] },
        { title: 'Specialty pies', note: 'Every specialty also comes by the slice', items: [
          i('Crispino Pizza', 'Fresh mozzarella, roasted peppers and tomato on a thin, crispy square crust'),
          i('Hawaiian Pizza', 'Pineapple and ham'),
          ...n('House Special Pizza', 'Fresh Homemade Mozzarella Pizza', 'Fresh Mozzarella & Tomato Pizza', 'Vegetable Pizza', 'White Pizza', 'White Pizza with Broccoli', 'White Pizza with Spinach', 'Baked Ziti Pizza', 'Penne alla Vodka Pizza', 'Chicken Parmigiana Pizza', 'Eggplant Parmigiana Pizza', 'Chicken Francese Pizza', 'Marsala Chicken Pizza', 'Buffalo Chicken Pizza', 'BBQ Chicken Pizza', 'Bacon Chicken Ranch Pizza', 'Greek Salad Pizza', 'Stuffed All Meats Pizza'),
        ] },
        { title: 'Calzones and rolls', items: [
          i('Panini', 'Fresh mozzarella and tomato'),
          ...n('Regular Calzone', 'Ham Calzone', 'Stromboli', 'Chicken Roll', 'Sausage Roll', 'Spinach Roll', 'Broccoli Roll', 'Pinwheel', 'Pepperoni Bites', 'Garlic Knots', 'Garlic Bread', 'Small Rice Ball (Arancinetti)'),
        ] },
      ] },
      { id: 'starters', label: 'Starters and salads', sections: [
        { title: 'Appetizers', items: [
          i('Bella’s Fried Sampler', 'Fried ravioli, mozzarella sticks, fried zucchini and chicken fingers'),
          i('Shrimp Cocktail', 'Five shrimp with cocktail sauce'),
          ...n('Fried Calamari', 'Buffalo Fried Calamari', 'Mussels Marinara', 'Baked Clams', 'Fried Zucchini Sticks', 'Mozzarella Sticks', 'Toasted Ravioli', 'Buffalo Wings', 'Chicken Fingers with Fries'),
        ] },
        { title: 'Soups', items: n('Soup of the Day', 'Pasta Fagioli', 'Shrimp Bisque', 'Minestrone', 'Tortellini in Brodo', 'Chicken Noodle') },
        { title: 'Salads', note: 'Caesar, Italian and Greek come as a side or a full salad, with or without chicken', items: [
          i('Bruschetta Salad', 'Garlic toast, red onions, basil, cubed fresh mozzarella and fresh tomatoes'),
          i('Capricciosa Salad', 'Mesclun greens, walnuts, cranberries, Roma tomatoes and gorgonzola'),
          i('Fresh Mozzarella, Roasted Pepper, Tomato & Basil'),
          ...n('Antipasto Salad', 'Caesar Salad', 'Italian Salad', 'Greek Salad'),
        ] },
      ] },
      { id: 'pasta', label: 'Pasta', sections: [
        { title: 'Pasta specialties', items: [
          i('Alla Vodka', 'Shallots, prosciutto, cream and vodka'),
          i('Alla Bella Roma', 'Peas, prosciutto and chicken in a cream sauce'),
          i('Al Pesto', 'Homemade pesto with ground pignoli nuts, parmesan and a touch of cream'),
          i('Vesuvio', 'Fresh tomatoes, basil and cubed fresh mozzarella'),
          i('Linguine Puttanesca', 'Capers, garlic, black olives, anchovies and baby tomatoes'),
          i('Clam Sauce', 'Red or white. Fresh clams only'),
          i('Scampi', 'Angel hair with baby shrimp scampi'),
          i('Romano', 'Grilled shrimp, tomatoes, herbs and garlic'),
          i('Pescatore', 'Shrimp, clams and calamari, red or white, hot or mild'),
          i('Rustico', 'Vodka sauce, spinach and baby shrimp'),
          i('Broccoli Rabe & Sausage', 'In a garlic and oil sauce'),
          i('Mussels or Calamari', 'Marinara or garlic and oil'),
          ...n('Broccoli', 'Primavera', 'Alfredo', 'Chicken Broccoli Alfredo'),
        ] },
        { title: 'Classic pasta', items: [
          i('Bolognese', 'A hearty fresh ground meat sauce with peas and cream'),
          ...n('Marinara', 'Tomato Sauce', 'Garlic & Oil', 'Sausage', 'Meatballs', 'Meat Sauce', 'Gluten Free Penne with Meatballs'),
        ] },
        { title: 'Baked specialties', items: [
          i('Casserole Special', 'Lasagna, ravioli, meatballs and sausage, topped with mozzarella'),
          i('Baked Ziti Sicilian', 'With ricotta, eggplant and mozzarella'),
          i('Baked Gnocchi', 'Basil and tomato sauce, topped with fresh mozzarella'),
          i('Manicotti', 'Stuffed with ricotta, topped with mozzarella and tomato sauce'),
          i('Eggplant Rollatini', 'Stuffed with ricotta and mozzarella, served with pasta'),
          i('Eggplant Parmigiana', 'With mozzarella and tomato sauce, served with pasta'),
          ...n('Baked Ziti', 'Stuffed Shells', 'Baked Cheese Ravioli', 'Baked Meat Ravioli'),
        ] },
      ] },
      { id: 'entrees', label: 'Entrées', sections: [
        { title: 'Chicken', items: [
          i('Bella Roma Special 1', 'Chicken, shrimp and broccoli in white wine, garlic and capers, topped with mozzarella'),
          i('Bella Roma Special 2', 'Breaded veal, chicken and eggplant rollatini parmigiana'),
          i('Chicken Parmigiana', 'Breaded cutlet with tomato sauce and mozzarella'),
          i('Chicken Francese', 'Dipped in egg batter, sautéed in lemon wine sauce'),
          i('Chicken Marsala', 'Wine sauce with fresh mushrooms'),
          i('Chicken Rollatine', 'Stuffed with prosciutto, provolone, spinach and mozzarella, light marsala sauce'),
          i('Chicken Bruschetta', 'Lightly breaded, topped with diced tomatoes, red onions and fresh mozzarella'),
          i('Chicken Gorgonzola', 'Mushrooms and sun-dried tomatoes in a creamy gorgonzola sauce'),
          i('Chicken Scarpariello', 'Sweet sausage, jalapeños and potatoes in a light white wine sauce'),
          i('Chicken Cacciatore', 'Mushrooms, onions and peppers in sherry wine and a light brown sauce'),
          i('Chicken Mozzarella & Prosciutto', 'In a white wine sauce'),
          ...n('Grilled Chicken Primavera', 'Chicken & Eggplant Parmigiana Combo', 'Chicken & Shrimp Scarpariello'),
        ] },
        { title: 'Veal and sausage', items: [
          i('Veal Parmigiana', 'Breaded veal, tomato sauce and mozzarella'),
          i('Veal Francese', 'Dipped in egg batter, sautéed in lemon wine sauce'),
          i('Veal Marsala', 'Wine sauce with fresh mushrooms'),
          i('Veal Gorgonzola', 'Mushrooms in a creamy gorgonzola sauce'),
          i('Sausage Pizzaiola', 'Sausage, peppers and onions in white wine and marinara'),
        ] },
        { title: 'Seafood', items: [
          i('Zuppa di Pesce', 'Shrimp, clams, calamari and mussels over linguine with marinara'),
          i('Shrimp Scampi', 'Broiled with garlic butter and wine'),
          i('Shrimp Marinara', 'Crushed Italian tomatoes with garlic and basil'),
          i('Shrimp Parmigiana', 'Breaded and baked with tomato sauce and mozzarella'),
        ] },
        { title: 'Heroes', items: [
          ...n('Chicken Cutlet', 'Chicken Parm', 'Meatball', 'Sausage', 'Sausage & Meatball', 'Eggplant', 'Sausage & Peppers', 'Chicken Marsala', 'Chicken Francese', 'Veal Cutlet', 'Shrimp', 'Philly Cheesesteak', 'Egg, Peppers & Sausage', 'Potato & Egg'),
          i('Ham, Salami, Provolone & Capicola', 'Cold, with lettuce, tomatoes and onions'),
          i('Fried or Grilled Chicken', 'Cold, with lettuce and tomatoes'),
        ] },
      ] },
      { id: 'catering', label: 'Catering', sections: [
        { title: 'Catering trays', note: 'On and off premise catering. Call or send the catering form to plan your trays', items: [
          i('Chicken', 'Parmigiana, francese, marsala, bruschetta, piccata, cacciatore, rollatine, primavera, or mozzarella and prosciutto'),
          i('Veal', 'Parmigiana, francese or piccata'),
          i('Seafood', 'Shrimp parmigiana, francese, scampi, marinara or monachina, zuppa di pesce, salmon over spinach'),
          i('Meats', 'Roast pork, pepper steak, beef and broccoli, meatballs, sausage and peppers pizzaiola'),
          i('Pasta', 'Baked ziti, rigatoni bolognese, lasagna, manicotti, penne alla vodka, tortellini Bella Roma, bowties primavera, orecchiette with rabe and sausage, linguine with clam sauce, and more'),
          i('Eggplant', 'Parmigiana or rollatini'),
          i('Appetizers', 'Bruschetta, baked clams, toasted ravioli, mozzarella sticks, fried calamari, stuffed mushrooms, wings, chicken fingers, fried zucchini, mussels marinara'),
          i('Salads and sides', 'Italian, Greek, Caesar, Capricciosa, antipasto, caprese; broccoli rabe, spinach, broccoli, mini rice balls, grilled vegetables'),
          i('Hero platters', 'Italian, American, or chicken with fresh mozzarella and roasted peppers'),
        ] },
      ] },
      { id: 'dessert', label: 'Dessert', sections: [
        { title: 'Dessert', items: n('Cannoli', 'Tiramisu', 'Tartufo', 'Zeppoli', 'Cheesecake', 'Carrot Cake', 'Gelato', 'Ice Cream Bar') },
      ] },
    ],
    footnote: 'Menu from Bella Roma’s current ordering menu. Prices come from the restaurant. Please tell them about any food allergy before you order.',
    cta: { label: 'Plan catering', href: '#order' },
  },
  gallery: {
    title: 'From the Bella Roma kitchen',
    intro: 'Real plates and pies from Bella Roma’s own photos.',
    items: [
      { src: 'linguine-clams.jpg', alt: 'Linguine with clams in the shell and basil', caption: 'Linguine with clam sauce' },
      { src: 'spaghetti-meatballs.jpg', alt: 'Meatballs in tomato sauce over pasta with basil', caption: 'Spaghetti and meatballs' },
      { src: 'eggplant-parm.jpg', alt: 'Eggplant parmigiana with melted mozzarella and basil', caption: 'Eggplant parmigiana' },
      { src: 'penne-vodka.jpg', alt: 'Penne in a pink vodka sauce', caption: 'Penne alla vodka' },
      { src: 'chicken-bruschetta.jpg', alt: 'Chicken bruschetta with tomatoes, fresh mozzarella and balsamic', caption: 'Chicken bruschetta' },
      { src: 'tortellini.jpg', alt: 'Tortellini in a cream sauce with peas and prosciutto', caption: 'Tortellini alla Bella Roma' },
      { src: 'pepperoni-pie.jpg', alt: 'A pepperoni pie on a wooden board', caption: 'Pepperoni pie' },
      { src: 'garlic-knots.jpg', alt: 'A tray of garlic knots', caption: 'Garlic knots' },
      { src: 'zeppole.jpg', alt: 'Zeppole dusted with powdered sugar', caption: 'Zeppole' },
    ],
  },
  timeline: {
    title: 'Something good every night',
    rows: [
      { k: 'Mon, Tue', v: 'Pasta night, 4 to 10 PM: $24.95 plus tax, served with salad, dessert, coffee, and soda or wine.' },
      { k: 'Wed', v: 'Wednesday special: $3 off a large pie.' },
      { k: 'Lunch', v: 'Everyday lunch special until 3 PM, for pickup or dine in.' },
      { k: 'Parties', v: 'Dine-in lunch and dinner packages for parties, plus catering on and off premises.' },
    ],
    photo: { src: 'shrimp-scampi.jpg', alt: 'A plate of linguine from the Bella Roma kitchen', aspect: 'aspect-[4/5]', position: '50% 50%' },
  },
  form: {
    title: 'Catering and parties',
    intro: 'Birthdays, showers, communions and office lunches, in the dining room with a lunch or dinner package or catered at your place. Send the date and headcount and Bella Roma will call you to plan the menu.',
    formTitle: 'Party and catering request',
    dateLabel: 'Date',
    options: ['Party in the dining room (lunch package)', 'Party in the dining room (dinner package)', 'Off-premise catering trays', 'Something else'],
    placeholder: 'Occasion, time, favorite dishes, dietary needs',
    thanks: 'Bella Roma will call you to plan the details.',
    photo: { src: 'dining-room-2.jpg', alt: 'The Bella Roma dining room set for guests', position: '50% 50%' },
  },
  visit: {
    address1: '264L Middle Country Road', address2: 'Coram, NY 11727', mapQuery: 'Bella Roma Restaurant & Pizzeria, 264 Middle Country Rd, Coram, NY 11727',
    hours: [['Every day', '11 AM – 10 PM']],
    hoursNote: 'In the Coram Shopping Center. Dine in, take out, and delivery starting at 11 AM.',
  },
  socialsTitle: 'Order and catering',
  socials: [
    { kind: 'order', label: 'Order on Slice', url: SLICE },
    { kind: 'order', label: 'Catering on ezCater', url: EZCATER },
  ],
  footerLine: 'Restaurant and pizzeria in the Coram Shopping Center, Middle Country Road.',
  photoCredit: 'Photos from Bella Roma’s current website.',
}
