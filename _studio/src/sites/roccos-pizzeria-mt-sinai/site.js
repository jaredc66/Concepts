import '@fontsource-variable/fraunces'
import '@fontsource-variable/fraunces/wght-italic.css'
import '@fontsource-variable/figtree'

const i = (name, desc, price) => ({ name, ...(desc ? { desc } : {}), ...(price ? { price } : {}) })
const n = (...names) => names.map((x) => i(x))
const SLICE = 'https://slicelife.com/restaurants/ny/mt-sinai/11766/rocco-s-pizzeria-ristorante/menu'
const EZCATER = 'https://www.ezcater.com/catering/pvt/roccos-pizzeria-ristorante-mount-sinai'

export default {
  name: 'Rocco’s Pizzeria & Ristorante',
  shortName: 'Rocco’s',
  town: 'Mount Sinai',
  phone: '(631) 928-5892',
  tel: '+16319285892',
  colors: {
    paper: '#f8f3ea', paper2: '#efe6d6', ink: '#1f1a14', inkSoft: '#5b5145',
    brand: '#a2321f', brandDeep: '#84271a', onBrand: '#fdf6ee', accent: '#9cc27a',
    rule: '#e2d6c2', night: '#162114', nightInk: '#f4efe4', nightSoft: '#b9c2ad',
  },
  fonts: { display: "'Fraunces Variable', Georgia, serif", body: "'Figtree Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Catering' },
  hero: {
    photo: 'buffalo-chicken-pie.jpg', alt: 'A Rocco’s buffalo chicken pizza, seen from above on a pizza tray', position: '50% 55%',
    size: 'text-[clamp(2.9rem,7.4vw,6rem)]',
    tagline: 'Brick oven pies, New York slices and a homemade Italian kitchen on Route 347. Open seven days, with free delivery and catering.',
    secondary: { label: 'Order online', href: SLICE },
    facts: ['Open 7 days from 11 AM', 'Free delivery', 'Family packs every day'],
  },
  story: {
    title: 'Paul and Vinny’s brick oven, since 2011',
    paragraphs: [
      'Rocco’s opened in the King Kullen shopping center in Mount Sinai in 2011, but owners Paul and Vinny have been making their specialty pies since 2007 in Queens and Nassau County.',
      'Come in for brick oven and regular pizzas, specialty rolls and stuffed pies, and the classic Italian dishes from the kitchen. If you don’t see what you want on the menu but they have the ingredients, they’ll make it for you.',
    ],
    photo: { src: 'margherita.jpg', alt: 'A brick oven margherita with fresh mozzarella and basil', aspect: 'aspect-[4/5]', position: '50% 50%', caption: 'Brick oven margherita, fresh mozzarella and basil' },
  },
  menu: {
    intro: 'The full Rocco’s menu, from brick oven pizzettes to parm dinners. Search for a favorite or tap a section. Call for today’s prices and the slice of the day.',
    searchHint: 'Search the menu, try “vodka”',
    tabs: [
      { id: 'pizza', label: 'Pizza', sections: [
        { title: 'Brick oven pizzettes', items: [
          i('Margherita Pizzetta', 'Fresh mozzarella, plum tomato sauce and fresh basil'),
          i('Pizzetta alla Vodka', 'Fresh mozzarella, vodka sauce and fresh basil'),
          i('Tomato & Basil Pizzetta', 'Fresh sliced tomatoes, fresh mozzarella and basil. No sauce'),
          i('Rocco’s Special Pizzetta', 'Pepperoni, sausage, meatballs, hot cherry peppers and ricotta'),
          i('The Godfather Pizzetta', 'Fresh mozzarella, sautéed onions, imported prosciutto, plum tomatoes and basil'),
          i('The Amazin’ Pizzetta', 'Fried chicken cutlet, bacon, fresh mozzarella and vodka sauce'),
          i('Grilled Chicken & Roasted Peppers Pizzetta', 'With fresh mozzarella and basil. No sauce'),
          i('Potato Skin Pizzetta', 'Fried potato slices with bacon, mozzarella and American cheese'),
          i('Greek Pizzetta', 'Kalamata olives, diced tomatoes and feta. No sauce'),
          i('Portobello Pizzetta', 'Portobello mushrooms, broccoli rabe and goat cheese. No sauce'),
          i('Hawaiian Pizzetta', 'Pineapple, ham and mozzarella. No sauce'),
        ] },
        { title: 'Pies', note: 'Every pie also comes by the slice', items: [
          i('Cheese Pizza', 'Classic cheese, or build your own'),
          ...n('Sicilian Pizza', 'Brooklyn Pizza', 'Grandma Pizza', 'Grandma alla Vodka Pizza'),
          i('Grandma alla Pesto Pizza', 'Grilled chicken and roasted peppers'),
          ...n('Salad Pizza', 'White Pizza', 'Chicken Parmigiana Pizza', 'Buffalo Chicken Pizza', 'BBQ Chicken Pizza', 'Penne alla Vodka Pizza', 'Veggie Pizza', 'Sausage & Peppers Pizza', 'Philly Cheese Steak Pizza', 'Chicken & Broccoli Pizza', 'Chicken Marsala Pizza', 'Grilled Chicken Caesar Pizza', 'Stuffed Meat Pizza', 'Chicken Bacon Ranch Pizza', 'Chicken Bruschetta Pizza'),
        ] },
      ] },
      { id: 'starters', label: 'Starters and salads', sections: [
        { title: 'Appetizers', items: [
          i('Rocco’s Homemade Meatballs', 'Three meatballs in San Marzano tomato sauce with a dollop of fresh ricotta'),
          i('Sicilian Rice Ball', 'Extra large, in San Marzano sauce with melted mozzarella and seasoned ricotta. Serves two'),
          i('Baked Clams', 'Little necks on the half shell, breaded and baked'),
          i('Mussels', 'Steamed, with marinara or garlic and oil'),
          i('Fried Calamari', 'With plum tomato sauce'),
          i('Fried Ravioli', 'With plum tomato sauce'),
          i('Mozzarella Sticks', 'With plum tomato sauce'),
          i('Chicken Wings', 'Buffalo, BBQ, or caramelized onions and cherry peppers'),
          ...n('Fresh Mozzarella, Tomato & Roasted Peppers', 'Eggplant Rollatini', 'Chicken Fingers', 'Garlic Bread'),
        ] },
        { title: 'Soups', items: n('Momma’s Pasta Fagioli', 'Italian Wedding Soup', 'Lasagna Soup', 'Stracciatella', 'Tortellini Soup') },
        { title: 'Salads', items: [
          i('Rocco’s Cold Antipasto', 'Romaine, ham, salami, provolone, roasted peppers, green olives and fresh mozzarella'),
          i('House Salad', 'Romaine, black olives, tomatoes and red onions'),
          i('Caesar Salad', 'Shaved parmesan and homemade croutons'),
          i('Craisin Salad', 'Mesclun, goat cheese, craisins and sliced almonds, raspberry dressing'),
          i('Popeye Salad', 'Spinach, mushrooms, bacon, walnuts and gorgonzola, ranch on the side'),
          i('Greek Salad', 'Kalamata olives, peppers, cucumber, red onion, tomato and feta'),
        ] },
        { title: 'Sides', items: [
          ...n('French Fries', 'Sautéed Broccoli', 'Sautéed Spinach', 'Sautéed Broccoli Rabe', 'Meatballs', 'Sausage'),
          i('Rocco’s Fries', 'With vodka sauce, bacon and mozzarella'),
          i('Mike’s Hot Honey Dip Cup', 'Chili-infused honey for your crust'),
        ] },
      ] },
      { id: 'heroes', label: 'Heroes and rolls', sections: [
        { title: 'Heroes', note: 'Most heroes also come as a wrap', items: [
          ...n('Chicken Cutlet', 'Veal Cutlet', 'Fried Shrimp', 'Eggplant', 'Meatball', 'Sausage', 'Grilled Chicken, Roasted Peppers & Fresh Mozzarella', 'Sausage, Peppers & Onions', 'Chicken BLT', 'Chicken & Broccoli Rabe', 'Eggs, Peppers & Potato', 'Philly Cheese Steak', 'Italian Combo', 'Chicken Rocco'),
          i('Paulie & Vinny’s Special', 'Fried chicken, broccoli rabe, hot cherry peppers and provolone'),
        ] },
        { title: 'Wraps', items: n('Grilled Chicken Caesar Wrap', 'Portobello Mushroom Wrap', 'Greek Salad Wrap') },
        { title: 'Rolls and calzones', items: [
          i('Chicken Roll', 'Chicken, sauce and cheese'),
          ...n('Eggplant Roll', 'Sausage & Pepper Roll', 'Stromboli', 'Buffalo Chicken Roll', 'Deep Fried Cheese Calzone', 'Pepperoni Pinwheel', 'Spinach Pinwheel', 'Garlic Knots', 'Stuffed Garlic Knots'),
        ] },
      ] },
      { id: 'kitchen', label: 'Pasta and entrées', sections: [
        { title: 'Rocco’s favorites', items: [
          i('Chicken alla Rocco', 'Chicken cutlet topped with prosciutto and fresh mozzarella in vodka sauce'),
          i('Tina’s Chicken', 'Sautéed chicken in a lemon sauce with fresh mozzarella and hot cherry peppers'),
          i('Ronnie’s Eggplant Stack', 'Fried eggplant layered with fresh tomato, fresh mozzarella and balsamic'),
          i('Gemelli con Broccoli Rabe', 'In a cream sauce with crumbled sausage'),
          i('Sausage & Peppers'),
        ] },
        { title: 'Pasta', items: n('Pasta alla Vodka', 'Pasta Marinara', 'Pasta Alfredo', 'Pasta Garlic & Oil', 'Red Clam Sauce', 'White Clam Sauce', 'Pasta Primavera', 'Pasta with Meatballs', 'Pasta with Two Sausages', 'Pasta alla Pesto', 'Pasta with Meat Sauce', 'Seafood Fra Diavolo') },
        { title: 'Baked pasta', items: n('Baked Ziti', 'Baked Ravioli', 'Stuffed Shells', 'Lasagna') },
        { title: 'Entrées', items: [
          ...n('Eggplant Parmigiana', 'Chicken Parmigiana', 'Veal Parmigiana', 'Shrimp Parmigiana', 'Chicken Marsala', 'Veal Marsala', 'Chicken Francese', 'Veal Francese', 'Shrimp Francese', 'Eggplant Rollatini'),
          i('Chicken Scarpariello', 'Chicken and sliced sausage with peppers, mushrooms and potatoes in a white wine rosemary sauce'),
          i('Chicken & Broccoli Rabe', 'Fried or grilled'),
          i('Balsamic Chicken', 'Fried or grilled, topped with tomato, red onion and fresh mozzarella, balsamic glaze'),
        ] },
        { title: 'Kids', items: n('Chicken Fingers & Fries', 'Spaghetti & Meatballs', 'Penne with Butter', 'Macaroni & Cheese', 'Chicken Parmigiana') },
      ] },
      { id: 'dessert', label: 'Dessert', sections: [
        { title: 'Dessert', items: n('NY Cheesecake', 'Chocolate Mousse Cake', 'Cannoli', 'Fried Oreos', 'Zeppoles', 'Italian Ices') },
      ] },
    ],
    footnote: 'Menu from Rocco’s current ordering menu. Prices come from the shop; Rocco’s offers a 4% cash discount. Please tell them about any food allergy before you order.',
    cta: { label: 'Plan catering', href: '#order' },
  },
  gallery: {
    title: 'Out of the brick oven',
    intro: 'Pies from Rocco’s own photo gallery.',
    items: [
      { src: 'basil-pie.jpg', alt: 'A round pie with fresh mozzarella, basil and toppings', caption: 'Fresh mozzarella and basil' },
      { src: 'grandma-pie.jpg', alt: 'A square grandma pie', caption: 'Grandma pie' },
      { src: 'white-broccoli-pie.jpg', alt: 'A white pizza topped with broccoli and peppers', caption: 'White pie with broccoli' },
      { src: 'square-pies.jpg', alt: 'A square pie with two different halves', caption: 'Half and half, square' },
      { src: 'pepperoni-sausage-pie.jpg', alt: 'A pie topped with pepperoni and sausage', caption: 'Pepperoni and sausage' },
    ],
  },
  timeline: {
    title: 'Every day at Rocco’s',
    rows: [
      { k: 'Slices', v: 'Ask about the slice of the day special, from grandma alla vodka to chicken bruschetta.' },
      { k: 'Family', v: 'Family packs seven days a week: chicken or eggplant parm, penne alla vodka or baked ziti, house or Caesar salad, bread and a 2 liter soda. $54.95, feeds 4 to 5. Pickup only on Friday.' },
      { k: 'Delivery', v: 'Free delivery, curbside pickup and gift cards.' },
      { k: 'Catering', v: 'Catering on or off premises, from hero platters to trays of baked ziti.' },
    ],
    photo: { src: 'wrap-platter.jpg', alt: 'A catering platter of wraps from Rocco’s', aspect: 'aspect-[3/4]', position: '50% 50%' },
  },
  form: {
    title: 'Catering and parties',
    intro: 'Office lunches, birthdays, graduation parties and game days. Send the date and headcount and Rocco’s will call you to plan the trays, on or off premises.',
    formTitle: 'Catering request',
    dateLabel: 'Date',
    options: ['Catering trays (pickup)', 'Catering delivered', 'Party at Rocco’s', 'Something else'],
    placeholder: 'Occasion, time, favorite trays, dietary needs',
    thanks: 'Rocco’s will call you to plan the details.',
    photo: { src: 'fruit-platter.jpg', alt: 'A fresh fruit catering platter', position: '50% 55%' },
  },
  visit: {
    address1: '5507-17 Route 347', address2: 'Mount Sinai, NY 11766', mapQuery: 'Rocco’s Pizzeria & Ristorante, 5507 NY-347, Mount Sinai, NY 11766',
    hours: [['Monday – Thursday', '11 AM – 9 PM'], ['Friday – Saturday', '11 AM – 10 PM'], ['Sunday', '11 AM – 9 PM']],
    hoursNote: 'In the King Kullen shopping center at Crystal Brook Hollow Road and Route 347. Dine in, take out, free delivery and catering.',
    email: 'Roccosbrickovenpizza@yahoo.com',
  },
  socialsTitle: 'Order and catering',
  socials: [
    { kind: 'order', label: 'Order on Slice', url: SLICE },
    { kind: 'order', label: 'Catering on ezCater', url: EZCATER },
  ],
  footerLine: 'Brick oven pizzeria and Italian kitchen on Route 347, Mount Sinai.',
  photoCredit: 'Hero photo from Rocco’s Slice ordering page; other photos from Rocco’s current website.',
}
