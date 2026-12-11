import '@fontsource-variable/playfair-display'
import '@fontsource-variable/playfair-display/wght-italic.css'
import '@fontsource-variable/figtree'

const i = (name, desc, price) => ({ name, ...(desc ? { desc } : {}), ...(price ? { price } : {}) })
const SLICE = 'https://slicelife.com/restaurants/ny/port-washington/11050/dimaggio-s-trattoria/menu'

export default {
  name: 'DiMaggio’s Trattoria',
  shortName: 'DiMaggio’s',
  town: 'Port Washington',
  phone: '(516) 944-6363',
  tel: '+15169446363',
  colors: {
    paper: '#f8f3ea', paper2: '#eee6d6', ink: '#241c16', inkSoft: '#5f5448',
    brand: '#8c2a1e', brandDeep: '#6f2016', onBrand: '#fbf3ea', accent: '#d9b46a',
    rule: '#e2d7c4', night: '#1d1813', nightInk: '#f6eee2', nightSoft: '#c5b8a6',
  },
  fonts: { display: "'Playfair Display Variable', Georgia, serif", body: "'Figtree Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Parties' },
  hero: {
    photo: 'bar-mural.jpg', alt: 'The bar at DiMaggio’s Trattoria, with the hand-painted Italian village mural on the wall', position: '35% 55%',
    tagline: 'Port Washington’s Italian trattoria since 1978. Old World cooking from Bari, a stone pizza oven, and a private Courtyard Room for your party.',
    secondary: { label: 'Order delivery', href: SLICE },
    facts: ['Since 1978', 'Lunch and dinner, Tuesday to Sunday', 'Courtyard Room for 20 to 50 guests'],
  },
  story: {
    title: 'Three generations of regulars',
    paragraphs: [
      'In 1978 DiMaggio’s opened its doors in a Port Washington storefront. Many of the first customers still come in regularly, only now they bring their children and grandchildren.',
      'Inside you’ll find exposed brick, the stone pizza oven, a full bar and a sweeping hand-painted mural of the Old World. Every dish is made to order, and the kitchen is happy to make one your way. Just ask.',
    ],
    photo: { src: 'courtyard-room.jpg', alt: 'The Courtyard Room at DiMaggio’s, set for a party under a trellis of vines', aspect: 'aspect-[4/3]', position: '50% 45%', caption: 'The Courtyard Room, modeled on a courtyard in Conversano, Bari' },
  },
  menu: {
    intro: 'Old World favorites, pizzettas from the stone oven and a blackboard of daily specials. Search for a dish or tap a section.',
    searchHint: 'Search the menu, try “vodka”',
    tabs: [
      { id: 'dinner', label: 'Lunch and dinner', sections: [
        { title: 'Appetizers', items: [
          i('Clams Oreganata', null, '17.95'), i('Fried Calamari', null, '19.50'),
          i('Hot Antipasto for One', 'Eggplant rollatini, shrimp, clams and artichoke hearts oreganata', '22.95'),
          i('Cold Antipasto', null, '19.95'), i('Jumbo Artichoke Oreganata', null, '18.95'), i('Mussels in Bianco', null, '17.95'),
          i('La Foresta', 'Roasted wild mushrooms and Gaeta olives', '18.95'), i('Mozzarella Sticks', null, '13.50'),
          i('Garlic Bread', null, '7.50'), i('Garlic Cheesy Mozzarella Bread', null, '8.50'),
        ] },
        { title: 'Soup', items: [
          i('Tortellini in Brodo', null, '10.50'), i('Minestrone', null, '11.50'), i('Pasta Fagioli', 'A DiMaggio’s favorite', '14.50'),
          i('Pastina in Brodo', null, '10.50'), i('Escarole and Bean', null, '14.50'), i('Italian Wedding', 'Meatballs, escarole and orzo in brodo', '14.50'),
        ] },
        { title: 'Salad', note: 'Add grilled chicken +9.50, blackened chicken +9.95, chopped or split +2.50', items: [
          i('Mixed Salad', 'With DiMaggio’s own vinaigrette', '14.75'), i('DiMaggio’s Salad', 'Italian-style chef’s salad with salami and provolone', '16.75'),
          i('Red Leaf Greens', 'Dried cranberries and gorgonzola', '17.75'), i('Caesar', null, '15.95'),
        ] },
        { title: 'Pasta', items: [
          i('Gnocchi', 'Homemade, with tomato sauce', '29.50'), i('Cheese Ravioli', null, '19.50'),
          i('Spaghetti Carbonara', 'Onion, prosciutto, egg, Parmesan', '23.95'), i('Fettuccine Alfredo', null, '21.95'), i('Manicotti', null, '19.95'),
          i('Meat Tortellini alla Panna', 'Prosciutto and cream', '22.95'), i('Linguine White Clam Sauce', 'Fresh chopped clams', '26.95'),
          i('Lasagne della Nonna', 'With meat and cheese, like Grandma used to make', '26.95'), i('Penne alla Vodka', 'Prosciutto and pink sauce', '22.95'),
          i('Fettuccine alla Bolognese', 'Meat sauce with a touch of cream and prosciutto', '23.95'),
          i('Rigatoni Pollo Oreganata', 'Chicken and zucchini, garlic and oil, oreganata style, on filetto pomodoro', '27.95'),
          i('Occhi del Bue Arrabbiata', '“Eye of the bull” short rigatoni in a very spicy garlic and oil sauce with Gaeta olives', '23.95'),
          i('Cavatelli Spezzatino di Vitello', 'Tender veal, mushrooms and peas in a brown sauce', '29.95'),
          i('Vegetable Lasagna', 'Baked with marinara sauce', '24.95'), i('Spaghetti and Meatballs', null, '22.95'),
        ] },
        { title: 'Meat and vegetable entrées', note: 'Served with penne or spaghetti in tomato sauce, or a mixed green salad', items: [
          i('Chicken Paillard', 'Thinly pounded and grilled', '24.95'), i('Chicken Livers Veneziana', 'Shallots, mushrooms and sherry in a red-brown sauce', '23.95'),
          i('Chicken Verde', 'Topped with broccoli and mozzarella in a brown sauce', '28.95'), i('Chicken Francese or Marsala', null, '28.95'),
          i('Veal Francese or Marsala', null, '36.95'), i('Pork Chop a la Cherry Peppers', 'Spicy cherry peppers and potatoes, brown sauce', '41.95'),
          i('Sausage and Peppers', 'Garlic and oil', '24.95'), i('Veal Parmigiana', null, '36.95'), i('Veal Pizzaiola', 'Peppers and mushrooms in a zesty marinara', '36.95'),
          i('Chicken Scarpariello', 'On the bone with peppers, mushrooms, garlic and lemon (dark meat only)', '27.95'),
          i('Chicken Spuntino', 'Peas in filetto pomodoro, topped with fresh mozzarella', '27.95'), i('Drunken Chicken Parmigiana', 'Baked with vodka sauce', '28.95'),
          i('Chicken Parmigiana', null, '26.95'), i('Veal Sorrentino', 'Eggplant and mozzarella in a red-brown sauce', '36.95'),
          i('Eggplant Parmigiana', null, '25.95'), i('Eggplant Rollatini', null, '25.95'),
        ] },
        { title: 'Seafood', items: [
          i('Shrimp Parmigiana', null, '37.95'), i('Scungilli Marinara', null, '38.95'), i('Clams Posillipo', 'Whole littleneck clams in a light marinara', '34.95'),
          i('Calamari Marinara', null, '27.95'), i('Shrimp', 'Francese, oreganata or marinara', '37.95'), i('Frutti di Mare', 'Mixed fruits of the sea in marinara', '44.95'),
          i('Fresh Fish Filet', 'See the blackboard for today’s fish and styles', 'Market'),
        ] },
        { title: 'Sides', items: [
          i('Broccoli', null, '13.95'), i('Spinach', null, '18.95'), i('Meatballs (2) or Sausages (3)', null, '9.50'), i('Broccoli Rabe', null, '23.95'),
        ] },
      ] },
      { id: 'pizza', label: 'Pizza and heroes', sections: [
        { title: 'From the stone oven', note: 'Personal pizzettas, extra toppings 3.50 each', items: [
          i('Napolitana', 'Hand-crushed tomato sauce and cheese', '22.95'),
          i('DiMaggio’s Bruschetta', 'Crisp crust topped with chopped tri-color salad, fresh mozzarella, basil and tomatoes', '22.95'),
          i('DiMaggio’s Pillow Bread', null, '13.95'), i('Bianca con Funghi', 'Ricotta and mozzarella with sautéed shiitake mushrooms', '23.95'),
          i('Focaccia Milanese', 'Crisp baked crust with herbs and olive oil', '12.50'), i('Large 16-inch Pie', '8 slices, toppings additional', '33.00'),
        ] },
        { title: 'Hot and cold heroes', items: [
          i('Meatball Parmigiana', null, '16.95'), i('Sausage and Peppers', 'Garlic and oil', '18.95'), i('Veal Parmigiana', null, '21.95'),
          i('Chicken Parmigiana', null, '18.95'), i('Eggplant Parmigiana', null, '17.95'), i('Pepper and Egg', null, '17.95'),
          i('Shrimp Parmigiana', 'Jumbo shrimp', '21.95'), i('Our Own Tuna Fish Salad', 'Herbs, diced tomato, lettuce and mayo', '18.95'),
          i('Italian Submarine', 'Prosciutto, salami, provolone and greens with DiMaggio’s own vinaigrette', '18.95'),
          i('Grilled Chicken', 'Lettuce and tomato with DiMaggio’s own dressing', '18.95'),
        ] },
        { title: 'Children’s menu', items: [
          i('Penne', 'With tomato or butter', '12.95'), i('Spaghetti and Meatballs', null, '14.95'), i('Baked Ziti', null, '12.95'),
          i('Mozzarella Sticks', null, '13.50'), i('Chicken Parmigiana', 'With penne', '20.95'), i('Cheese Ravioli', null, '12.95'),
          i('Chicken Fingers', 'With fries', '14.95'),
        ] },
      ] },
      { id: 'dessert', label: 'Desserts', sections: [
        { title: 'Marianne’s homemade desserts', items: [
          i('Chocolate Layer Cake'), i('Apple Crumble'), i('Tiramisu'), i('Italian Cheesecake'), i('Cannoli'), i('Limoncello Cake'),
        ] },
        { title: 'Classics', items: [
          i('Oreo Ice Cream'), i('Tartufo'), i('Tortoni'), i('Sorbets', 'Lemon, coconut or mango'), i('Biscotti'), i('Ice Cream', 'Vanilla or chocolate'),
        ] },
      ] },
    ],
    footnote: 'Menu and prices from DiMaggio’s own website. Prices subject to change. Gluten-free gnocchi, penne, meatballs and personal pizza available, with gluten-free bread crumbs and flour. A full bar and wine list are available.',
    cta: { label: 'Plan a party', href: '#order' },
  },
  timeline: {
    title: 'Why Port Washington keeps coming back',
    rows: [
      { k: '1978', v: 'Opened in a Port Washington storefront. The first customers now come in with their grandchildren.' },
      { k: 'Bari', v: 'Dishes from the owners’ home region, like roasted rabbit and stuffed zucchini blossoms, next to the classics.' },
      { k: 'On TV', v: 'Featured on Fox & Friends and CBS, and named one of the 25 Best Long Island Restaurants.' },
      { k: 'Your way', v: 'Every dish is made to order, with gluten-free pasta, pizza and meatballs on request.' },
    ],
    photo: { src: 'dining-room.jpg', alt: 'DiMaggio’s main dining room with wood tables and red leather chairs', aspect: 'aspect-[4/3]', position: '50% 50%' },
  },
  form: {
    title: 'Parties in the Courtyard Room',
    intro: 'The Courtyard Room seats 20 to 50 guests and feels like a get-together with good friends in Italy. Or let DiMaggio’s cater your party at home with hot and cold trays. Send the date and headcount and DiMaggio’s will call you to design the menu.',
    formTitle: 'Party and catering request',
    dateLabel: 'Date',
    options: ['Courtyard Room party', 'Catering trays to go', 'Large table reservation', 'Something else'],
    placeholder: 'Occasion, time, favorite dishes, dietary needs',
    thanks: 'DiMaggio’s will call you to plan the menu.',
    photo: { src: 'bar.jpg', alt: 'The full bar at DiMaggio’s with the painted mural', position: '50% 50%' },
  },
  visit: {
    address1: '706 Port Washington Boulevard', address2: 'Port Washington, NY 11050', mapQuery: 'DiMaggio’s Trattoria, 706 Port Washington Blvd, Port Washington, NY 11050',
    hours: [['Monday', 'Closed'], ['Tuesday – Thursday', '11 AM – 9 PM'], ['Friday', '11 AM – 9:30 PM'], ['Saturday', '11:30 AM – 9:30 PM'], ['Sunday', '12 – 9 PM']],
    hoursNote: 'Pickup: call the restaurant. Delivery: order online. Parking in the lot next door Tuesday to Friday after 5 PM, and all day on weekends.',
    email: 'dimaggios@dimaggios.net',
  },
  socials: [
    { kind: 'facebook', label: 'Facebook', url: 'http://www.facebook.com/pages/DiMaggios-Trattoria/250881885675' },
    { kind: 'tripadvisor', label: 'TripAdvisor', url: 'http://www.tripadvisor.com/Restaurant_Review-g48435-d521632-Reviews-DiMaggio_s-Port_Washington_New_York.html' },
    { kind: 'yelp', label: 'Yelp', url: 'http://www.yelp.com/biz/dimaggios-trattoria-port-washington' },
    { kind: 'foursquare', label: 'Foursquare', url: 'https://foursquare.com/v/di-maggios-trattoria/4b9c4f16f964a520335e36e3' },
  ],
  footerLine: 'Old World Italian cooking on Port Washington Boulevard since 1978.',
  photoCredit: 'Photos from DiMaggio’s current website.',
}
