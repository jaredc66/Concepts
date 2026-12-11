import '@fontsource/dm-serif-display'
import '@fontsource/dm-serif-display/400-italic.css'
import '@fontsource-variable/work-sans'

const i = (name, desc, price) => ({ name, ...(desc ? { desc } : {}), ...(price ? { price } : {}) })
const ORDER = 'https://www.pizzaiolaoceansidetogo.com/ny3191/menu.php'

export default {
  name: 'Pizzaiola',
  shortName: 'Pizzaiola',
  town: 'Oceanside',
  phone: '(516) 594-3939',
  tel: '+15165943939',
  colors: {
    paper: '#f8f4ee', paper2: '#efe8de', ink: '#221c1a', inkSoft: '#5c524d',
    brand: '#a8231c', brandDeep: '#861a15', onBrand: '#fdf6f1', accent: '#e8b86d',
    rule: '#e0d6c9', night: '#1c1817', nightInk: '#f7f1ea', nightSoft: '#c4b8ae',
  },
  fonts: { display: "'DM Serif Display', Georgia, serif", body: "'Work Sans Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Catering' },
  hero: {
    photo: 'brick-oven-pizza.jpg', alt: 'A brick oven pizza with eggplant, ricotta and basil at Pizzaiola Oceanside', position: '50% 50%',
    tagline: 'Brick oven pizza, homemade pasta and Italian family cooking on Long Beach Road. Order direct for pickup or delivery.',
    secondary: { label: 'Order pickup or delivery', href: ORDER },
    facts: ['Open every day from 11 AM', 'Brick oven pizzettas', '4.7 stars, 2,000+ Uber Eats ratings'],
  },
  story: {
    title: 'Inspired by the cooking we grew up with',
    paragraphs: [
      'Pizzaiola is everyday Italian family cooking, done with care: pies from the brick oven, pasta sautéed to order, chicken and veal the way Sunday dinner tastes, and a casual, relaxed dining room where you feel at home.',
      'Stop in for a slice and a Drunken Grandma, sit down for Branzino Marechiara, or let Pizzaiola cater the party. Oceanside has made it one of the most popular restaurants in town.',
    ],
    photo: { src: 'brick-oven.jpg', alt: 'The tiled brick oven at Pizzaiola', aspect: 'aspect-[4/3]', position: '50% 50%', caption: 'The brick oven behind the counter' },
  },
  menu: {
    intro: 'The full Pizzaiola menu, from the slice counter to the brick oven to Sunday-dinner entrées. Search for a favorite or tap a section, then order direct.',
    searchHint: 'Search the menu, try “vodka”',
    tabs: [
      { id: 'pizza', label: 'Pizza', sections: [
        { title: 'Pies', items: [
          i('Neapolitan Pie', '18-inch round thin crust with mozzarella and tomato sauce'),
          i('Sicilian Pie', 'Square thick-crust pan pizza, 9 slices'),
          i('Grandma Pie', 'Extra-thin square crust layered with fresh mozzarella, 9 slices'),
          i('Drunken Grandma Pie', 'Extra-thin square crust layered with fresh mozzarella and pecorino, 10 slices'),
          i('Margherita Pie', 'Crushed San Marzano plum tomato, fresh mozzarella, basil'),
          i('Bianca Pie', 'Fresh mozzarella, aged Romano and seasoned ricotta'),
          i('Hot Honey Pie', 'Fresh mozzarella, pepperoni and cherry peppers with hot honey'),
          i('Buffalo Chicken Pie', 'Louisiana-style chicken, bleu cheese sauce, mozzarella'),
          i('Eggplant Delight Pie', 'Battered eggplant, sliced Roma tomatoes, seasoned ricotta'),
          i('Vegetarian Pie', 'Spinach, broccoli, mushrooms and roasted peppers'),
          i('Tossed Salad Pie'), i('Mesclun Salad Pie', 'Spring greens, tomatoes, red onion and gorgonzola'),
          i('Neapolitan or Sicilian Special', 'Pepperoni, meatballs, sausage, onions, peppers and mushrooms'),
          i('Two-Topping or Deluxe Pie', 'Neapolitan or Sicilian, two toppings or three to five'),
        ] },
        { title: '12-inch brick oven pizzettas', items: [
          i('Brick Oven Margherita', 'Crushed San Marzano tomato, fresh mozzarella, basil'),
          i('Pizzetta Napolitana', 'Neapolitan-style tomato sauce and shredded mozzarella'),
          i('Al Formaggio', 'Fresh mozzarella, imported fontina and provolone'),
          i('Alla Melanzana', 'Tomato basil sauce, battered eggplant, seasoned ricotta'),
          i('Prosciutto and Arugula', 'Fresh mozzarella, fontina, Parma prosciutto'),
          i('Sausage and Broccoli Rabe', 'Fresh mozzarella, hot Italian sausage, broccoli rabe'),
          i('Fra Diavolo', 'Hot sausage and cherry peppers'), i('Supremo', 'Sausage, pepperoni and meatballs'),
          i('Hot Honey'), i('Buffalo Chicken'), i('Mesclun Salad Pizza'), i('Vegetarian'),
        ] },
        { title: 'By the slice', items: [
          i('Regular'), i('Sicilian'), i('Grandma'), i('Drunken Grandma'), i('Margherita'), i('Hot Honey'), i('Buffalo Chicken'), i('Mesclun Salad'),
        ] },
      ] },
      { id: 'pasta', label: 'Pasta', sections: [
        { title: 'Pasta', note: 'Every pasta comes as a dinner or a lunch portion', items: [
          i('Pasta alla Vodka', 'Creamy vodka pink sauce with imported prosciutto'),
          i('Pasta Bolognese', 'Southern Italian-style veal meat sauce'),
          i('Pasta Campagnola', 'Broccoli rabe and crumbled sausage in roasted garlic and olive oil'),
          i('Pasta Campania', 'Escarole, sausage and cannellini beans in roasted garlic'),
          i('Pasta Pesto Rosso', 'Grilled chicken in San Marzano tomato sauce blended with pesto'),
          i('Pasta Fiorentina', 'Chicken, spinach and mozzarella in a creamy pink sauce'),
          i('Pasta Madeira', 'Grilled chicken and fresh mozzarella in a brown sauce'),
          i('Pasta Melanzana', 'Roasted eggplant in a marsala plum tomato sauce'),
          i('Pasta Oreganate', 'Shrimp and asparagus in garlic white wine scampi sauce'),
          i('Pasta Gamberi', 'Shrimp, broccoli and Roma tomatoes in roasted garlic'),
          i('Pasta di Mare', 'Shrimp, mussels and baby clams, garlic and oil or marinara'),
          i('Pasta con Vongole', 'Imported baby clams, red or white'),
          i('Pasta Shrimp Marinara or Fra Diavolo'), i('Tortellini alla Panna', 'Prosciutto and peas in a creamy Alfredo'),
          i('Pasta Caprese', 'Fresh mozzarella, plum tomato and basil'), i('Pasta Primavera'), i('Pasta Broccoli'),
          i('Pasta Aglio e Olio'), i('Pasta Alfredo'), i('Pasta Marinara or Pomodoro'), i('Pasta with Meatballs', 'Mamma’s homemade meatballs'),
        ] },
        { title: 'Baked', items: [
          i('Baked Meat Lasagna'), i('Baked Penne', 'Ricotta, mozzarella and pomodoro'), i('Baked Ravioli'), i('Baked Penne Siciliana', 'With fried eggplant'),
        ] },
      ] },
      { id: 'entrees', label: 'Entrées', sections: [
        { title: 'Chicken, veal and seafood', items: [
          i('Chicken or Veal Francese', 'Egg-battered, white wine, lemon and butter'),
          i('Chicken or Veal Marsala', 'Mushroom and marsala wine sauce'),
          i('Chicken or Veal Piccata', 'Capers and artichoke hearts in white wine lemon'),
          i('Chicken or Veal Milanese', 'Breaded cutlet with balsamic glaze, arugula and red onion'),
          i('Chicken or Veal Pizzaiola', 'Garlic and white wine plum tomato sauce'),
          i('Chicken Scarpariello', 'Sausage, potatoes and peppers'),
          i('Chicken Bruschetta', 'Fried or grilled, topped with fresh plum tomato bruschetta'),
          i('Chicken Verde', 'Broccoli spears and melted mozzarella'),
          i('Grilled Chicken Primavera'), i('Parmigiana Trio', 'Veal, chicken and jumbo shrimp parmigiana'),
          i('Eggplant Rollatini'), i('Shrimp Francese'), i('Shrimp Oreganata'), i('Shrimp Monachina', 'Mushrooms in marsala, topped with mozzarella'),
          i('Salmon Piccata'), i('Pan-Seared Salmon and Risotto', 'Over rosemary primavera risotto'),
          i('Branzino Mediterraneo', 'Oven-roasted sea bass with olive oil, lemon and herbs'),
          i('Branzino Marechiara', 'Pan-seared with clams and mussels'),
        ] },
        { title: 'Parmigiana platters', items: [
          i('Chicken Parmigiana'), i('Chicken alla Vodka Parmigiana'), i('Grilled Chicken Parmigiana'), i('Veal Parmigiana'),
          i('Eggplant Parmigiana'), i('Shrimp Parmigiana'), i('Meatball Parmigiana'), i('Sausage Parmigiana'), i('Sausage and Peppers'),
        ] },
      ] },
      { id: 'starters', label: 'Starters and salads', sections: [
        { title: 'Appetizers', items: [
          i('Calamari Fritti', 'Marinara or fra diavolo'), i('Calamari Scarpariello', 'Sausage and cherry peppers'), i('Calamari Arrabbiata'), i('Buffalo Calamari'),
          i('Baked Clams', 'Six little necks'), i('Zuppa di Cozze', 'Mussels, white wine garlic or marinara'), i('Mamma’s Meatballs', 'With tomato sauce and fresh ricotta'),
          i('Eggplant Involtini'), i('Bruschetta di Pomodoro'), i('Mozzarella Caprese'), i('Zucchini Chips'), i('Mozzarella Sticks'),
          i('Buffalo Wings'), i('Chicken Fingers'), i('Garlic Bread'), i('Garlic Knots'), i('Rice Ball'), i('Potato Croquette'), i('Capellini Cake'),
        ] },
        { title: 'Salads and soups', items: [
          i('Pizzaiola Salad', 'Romaine, grilled vegetables and sun-dried tomatoes'), i('Caesar Salad', 'Focaccia croutons, shaved Parmigiana'),
          i('Avocado Salad', 'Mesclun, tomatoes, imported feta, avocado'), i('Buffalo Chicken Salad'), i('Cold Antipasto'), i('Tossed Garden Salad'),
          i('Pasta Fagioli'), i('Vegetable Minestrone'), i('Tortellini en Brodo'), i('Stracciatella'), i('Lentil and Spinach Soup'),
        ] },
      ] },
      { id: 'heros', label: 'Heros and panini', sections: [
        { title: 'Heros', items: [
          i('Chicken Parmigiana Hero'), i('Chicken alla Vodka Hero'), i('Grilled Chicken Parmigiana Hero'), i('Veal Parmigiana Hero'),
          i('Meatball Parmigiana Hero'), i('Eggplant Parmigiana Hero'), i('Shrimp Parmigiana Hero'), i('Sausage Parmigiana Hero'),
          i('Sausage, Peppers and Onions Hero'), i('Fried Chicken Club'), i('Grilled Chicken Club'),
        ] },
        { title: 'Panini, rolls and calzones', items: [
          i('Americano Panino', 'Grilled chicken, tomato, baby arugula, fresh mozzarella'), i('Pollo e Rabe Panino', 'Grilled chicken, broccoli rabe, roasted peppers, mozzarella'),
          i('Buffalo Chicken Panino'), i('Primavera Panino', 'Grilled eggplant, zucchini, roasted peppers, fresh mozzarella'),
          i('Chicken Roll'), i('Sausage Roll'), i('Pepperoni Pinwheel'), i('Spinach and Broccoli Pinwheel'), i('Buffalo Chicken Pinwheel'), i('Calzone'),
        ] },
      ] },
      { id: 'dessert', label: 'Dessert', sections: [
        { title: 'Dessert', items: [
          i('Pizzetta al Cioccolato', 'Brick oven pizzetta stuffed with Nutella, serves 2'), i('Homemade Mini Cannoli', 'Three per order'),
          i('Tiramisu'), i('Tartufo Gelato'), i('NY Style Cheesecake'), i('Cantuccini Biscotti', 'Warm, with powdered sugar and whipped cream'),
        ] },
      ] },
    ],
    footnote: 'Menu from Pizzaiola’s online ordering listing, shown without prices; prices and today’s weekend specials are on Pizzaiola’s own order page.',
    cta: { label: 'Order direct', href: ORDER },
  },
  gallery: {
    title: 'Fresh from the kitchen',
    intro: 'Real plates from Pizzaiola’s dining room.',
    items: [
      { src: 'pasta-al-cartoccio.jpg', alt: 'Shrimp linguine in a pink sauce', caption: 'Pasta al cartoccio' },
      { src: 'burrata-fritta.jpg', alt: 'Fried burrata over tomato sauce with pesto and balsamic', caption: 'Burrata fritta' },
      { src: 'calamari-scarpariello.jpg', alt: 'Fried calamari tossed with sausage and cherry peppers', caption: 'Calamari scarpariello' },
      { src: 'chicken-milanese.jpg', alt: 'Chicken Milanese topped with arugula and tomatoes', caption: 'Chicken Milanese' },
      { src: 'rigatoni-campania.jpg', alt: 'Rigatoni with escarole and sausage', caption: 'Rigatoni Campania' },
      { src: 'pan-seared-salmon.jpg', alt: 'Pan-seared salmon over risotto', caption: 'Pan-seared salmon and risotto' },
      { src: 'chicken-parm-hero.jpg', alt: 'Chicken parmigiana hero', caption: 'Chicken parm hero' },
    ],
  },
  timeline: {
    title: 'Why Oceanside orders here',
    rows: [
      { k: '4.7 stars', v: 'From more than 2,000 Uber Eats ratings.' },
      { k: 'Brick oven', v: 'Twelve-inch pizzettas fired in the tiled oven, next to the classic slice counter.' },
      { k: 'Order direct', v: 'Pickup or delivery straight from Pizzaiola, no app needed.' },
      { k: 'Every day', v: 'Open from 11 AM, until 9:30 PM Sunday to Thursday and 10 PM Friday and Saturday.' },
    ],
    photo: { src: 'dining-booths.jpg', alt: 'Pizzaiola’s dining room with leather booths and pendant lights', aspect: 'aspect-[4/5]', position: '50% 50%' },
  },
  form: {
    title: 'Catering for every party',
    intro: 'From the casual party to the elegant affair: trays of pasta, chicken and veal, heros and party pies. Send the date and headcount and Pizzaiola will call you back to plan the menu.',
    formTitle: 'Catering request',
    dateLabel: 'Date needed',
    options: ['Catering trays', 'Party pies and heros', 'Lunch for the office', 'Gift cards', 'Something else'],
    placeholder: 'Pickup or delivery, time, favorite dishes, dietary needs',
    thanks: 'Pizzaiola will call you to go over the order.',
    photo: { src: 'dining-room.jpg', alt: 'Pizzaiola’s bright dining room', position: '50% 50%' },
  },
  visit: {
    address1: '3191 Long Beach Road', address2: 'Oceanside, NY 11572', mapQuery: 'Pizzaiola, 3191 Long Beach Rd, Oceanside, NY 11572',
    hours: [['Sunday – Thursday', '11 AM – 9:30 PM'], ['Friday – Saturday', '11 AM – 10 PM']],
    hoursNote: 'Dine in, pickup or delivery. Gift cards available in store.',
    email: 'info@pizzaiolaoceanside.com',
  },
  socials: [
    { kind: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/pizzaiolaoceanside/' },
    { kind: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/people/Pizzaiola-Oceanside/100066513937915/' },
  ],
  footerLine: 'Pizza, pasta and brick oven. Long Beach Road, Oceanside.',
  photoCredit: 'Photos from Pizzaiola’s current website.',
}
