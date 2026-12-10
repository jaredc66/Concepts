import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/600.css'
import '@fontsource-variable/jost'

const p = (name, price, desc, tag) => ({ name, price: `$${price}`, desc, ...(tag ? { tag } : {}) })

export default {
  name: 'Saverio’s Authentic Pizza',
  shortName: 'Saverio’s',
  town: 'Massapequa',
  phone: '(516) 799-0091',
  tel: '+15167990091',
  colors: {
    paper: '#f8f2e7', paper2: '#efe5d4', ink: '#241a14', inkSoft: '#5e4f44',
    brand: '#b52d28', brandDeep: '#93231f', onBrand: '#fff8f1', accent: '#ee7a5f',
    rule: '#e1d3bd', night: '#1b2e21', nightInk: '#f6efe2', nightSoft: '#bfc8b8',
  },
  fonts: { display: "'Cormorant Garamond', 'Times New Roman', serif", body: "'Jost Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Private events' },
  hero: {
    photo: 'oven-pie.jpg', alt: 'A Saverio’s pie with crumbled sausage in front of the wood-fired oven', position: '50% 60%',
    size: 'text-[clamp(3rem,8.4vw,6.4rem)]',
    tagline: 'Neapolitan pizza from a certified pizzaiolo, baked at 850 degrees in a wood-fired oven from Naples. Inside the A&S Pork Store on North Broadway.',
    secondary: { label: 'Call to order', href: 'tel:+15167990091' },
    facts: ['Tuesday to Sunday from 11:30 AM', 'Certified by the Associazione Pizzaiuoli Napoletani', 'Mozzarella made daily since 1967'],
  },
  story: {
    title: 'A taste of Napoli on North Broadway',
    paragraphs: [
      'Saverio’s grew out of the Cataldo family’s A&S Pork Store, a Massapequa fixture since 1967. Saverio is a certified pizzaiolo of the Associazione Pizzaiuoli Napoletani and trained with Roberto Caporuscio of Don Antonio by Starita.',
      'Every pie follows Neapolitan tradition: dough of 00 Caputo flour, water, salt and yeast that rises 24 to 48 hours, San Marzano D.O.P. tomatoes, buffalo mozzarella from Campania or the mozzarella the store makes every day, a drizzle of Italian olive oil, then about ninety seconds in an 850-degree Acunto oven from Naples.',
    ],
    photo: { src: 'saverio-oven.jpg', alt: 'Saverio standing in front of his tiled wood-fired oven', aspect: 'aspect-[4/5]', position: '50% 40%', caption: 'Saverio and the Acunto oven he brought over from Naples' },
  },
  menu: {
    intro: 'Every pie, appetizer and add-on, written out with prices. Search for a favorite or tap a section, then call it in.',
    searchHint: 'Search the menu, try “hot honey”',
    tabs: [
      { id: 'classic', label: 'Neapolitan pies', sections: [
        { title: 'The classics', note: 'All pies are made with extra virgin olive oil', items: [
          p('Classic Margherita', 14, 'Imported tomato sauce, homemade mozzarella, basil, pecorino romano. Add pepperoni +$4'),
          p('Margherita D.O.P.', 19, 'San Marzano tomato sauce D.O.P., mozzarella di bufala Campana D.O.P., pecorino romano, basil', 'Recommended'),
          p('Saverio’s Margherita', 17, 'San Marzano tomato sauce D.O.P., homemade mozzarella, grated Parmigiano Reggiano D.O.P., basil'),
          p('Marinara', 12, 'Imported tomato sauce, oregano, fresh garlic, pecorino romano'),
          p('Mom’s', 15, 'Mom’s homemade Genovese sauce, pecorino romano. Add homemade mozzarella +$3', 'Recommended'),
          p('Mom’s Special', 24, 'Mom’s homemade Genovese sauce, homemade mozzarella, meatballs, grated and shaved Parmigiano Reggiano D.O.P.'),
          p('Montanara', 14, 'Lightly fried dough, marinara sauce, homemade mozzarella, basil, pecorino romano. Upon availability'),
        ] },
        { title: 'Red pies', items: [
          p('Saporita', 24, 'Mom’s homemade Genovese sauce, mozzarella di bufala D.O.P., fried eggplant, splashes of pesto, pecorino romano', 'Recommended'),
          p('Melanzane', 21, 'Imported tomato sauce, homemade mozzarella, fried eggplant, ricotta, basil, pecorino romano'),
          p('Meatball with Ricotta', 21, 'Imported tomato sauce, homemade mozzarella, meatballs, ricotta, basil, pecorino romano'),
          p('Vodka Meatball Ricotta', 24, 'Vodka sauce, homemade mozzarella, meatballs, ricotta, basil, pecorino romano'),
          p('Crumbled Sausage', 21, 'Imported tomato sauce, homemade mozzarella, crumbled broccoli rabe sausage, basil, pecorino romano. Add broccoli rabe +$5'),
          p('Gio', 22, 'Imported tomato sauce, homemade mozzarella, pecorino romano, pepperoni, shaved Parmigiano Reggiano D.O.P., Mike’s Hot Honey'),
          p('Hot Mama', 24, 'Imported tomato sauce, homemade mozzarella, pecorino romano, pepperoni, hot cherry peppers, Mike’s Hot Honey'),
          p('Alla Vodka', 18, 'Homemade vodka sauce, homemade mozzarella, basil, pecorino romano'),
        ] },
        { title: 'White pies', items: [
          p('Alina', 22, 'Homemade mozzarella, fried eggplant, ricotta, pecorino romano, sweet honey'),
          p('MTE', 24, 'Cream, homemade mozzarella, fried eggplant, sautéed mushrooms, shaved Parmigiano Reggiano D.O.P., truffle oil'),
          p('Speck', 23, 'Cream, homemade mozzarella, speck (smoked prosciutto), pecorino romano, shaved Parmigiano Reggiano D.O.P., truffle oil and/or Mike’s Hot Honey'),
          p('Hot ’n Spicy', 23, 'Cream, homemade mozzarella, diced provolone and hot sopressata, pecorino romano, Mike’s Hot Honey'),
          p('Pesto', 18, 'Homemade pesto, homemade mozzarella, pecorino romano'),
          p('Bianca', 18, 'Homemade mozzarella, ricotta, pecorino romano'),
          p('Fig Arugula', 17, 'Fig purée, homemade mozzarella, mascarpone, arugula, balsamic glaze. Add prosciutto +$5'),
          p('Amalfi', 24, 'Homemade mozzarella, fresh garlic, pecorino romano, prosciutto, lemon-infused ricotta'),
          p('Buffalo Chicken', 22, 'Homemade mozzarella, fried chicken cutlet tossed in buffalo sauce, pecorino romano, fresh parsley'),
        ] },
      ] },
      { id: 'depequa', label: 'Depequa', sections: [
        { title: 'Depequa Detroit-style pizza', note: 'Detroit style made in Massapequa: an airy, crispy pie with three cheeses, baked in a steel pan. Fresh Wednesdays after 3 PM and all day Thursday. Depequa wheels also sold frozen.', items: [
          p('Depequa', 22, 'Classic Detroit pizza with robust red sauce stripes, oregano, pecorino romano, infused garlic oil. Add pepperoni +$4'),
          p('Del Nonno', 22, 'Our Depequa pizza covered in marinara sauce, oregano, pecorino romano, infused garlic oil. Add pepperoni +$4'),
        ] },
      ] },
      { id: 'apps', label: 'Appetizers and pasta', sections: [
        { title: 'Appetizers', items: [
          { name: 'Mom’s Meatballs', price: '$11 · $22', desc: 'Homemade meatballs in marinara sauce with ricotta and basil' },
          p('Pasta Fritta', 12, 'Fried angel hair pasta balls served with marinara sauce'),
          p('Burrata Salad', 12, 'Burrata over baby arugula and grape tomatoes with olive oil, salt and balsamic glaze. Add prosciutto +$5'),
          p('Mozzarella and Tomato Caprese', 14, 'A&S homemade mozzarella and tomatoes dressed with olive oil, salt and balsamic glaze'),
          { name: 'Angioletti alla Genovese', price: '$6 · $12', desc: 'Lightly fried dough served with Mom’s homemade Genovese sauce' },
          { name: 'Garlic Knots', price: '$5 · $10' },
        ] },
        { title: 'Pasta', items: [
          p('Pasta of the Day', 18, 'Your choice of sauce: marinara, alla vodka, pesto, Genovese or meat sauce'),
        ] },
      ] },
      { id: 'addons', label: 'Add to any pie', sections: [
        { title: 'Toppings', items: [
          { name: 'Burrata ball', price: '+$4' }, { name: 'Shaved Parmigiano', price: '+$2' }, { name: 'Chicken cutlet', price: '+$5' },
          { name: 'Prosciutto', price: '+$5' }, { name: 'Broccoli rabe sausage', price: '+$5' }, { name: 'Meatball', price: '+$5' },
          { name: 'Pepperoni', price: '+$4' }, { name: 'Hot sopressata', price: '+$5' }, { name: 'Broccoli rabe', price: '+$5' },
          { name: 'Mushroom', price: '+$5' }, { name: 'Eggplant', price: '+$5' }, { name: 'Mike’s Hot Honey', price: '+$2' },
        ] },
      ] },
      { id: 'drinks', label: 'Drinks and dessert', sections: [
        { title: 'Dessert', items: [
          { name: 'Angioletti alla Nutella', price: '$6 · $12', desc: 'Lightly fried dough with Nutella and powdered sugar' },
        ] },
        { title: 'Beverages', note: 'Ask about weekly specials, seasonal desserts and signature cocktails', items: [
          p('Fountain drinks', 2, 'Pepsi, Diet Pepsi, 7 Up, Dr Pepper, ginger ale, root beer, Brisk iced tea'),
          p('Bottled drinks', 3, 'Pepsi, Diet Pepsi, 7 Up, orange soda, ginger ale, lemonade, Arizona iced tea, apple juice'),
          p('Manhattan Special', 5),
          { name: 'San Pellegrino', price: '$3 · $6' },
        ] },
      ] },
    ],
    footnote: 'Prices from Saverio’s current menu and may change; call to confirm. Homemade mozzarella and sauces are also sold to take home.',
    cta: { label: 'Plan a private event', href: '#order' },
  },
  gallery: {
    title: 'Straight from the oven',
    intro: 'Leopard-spotted crusts, San Marzano tomatoes and mozzarella made down the hall.',
    items: [
      { src: 'margherita.jpg', alt: 'Margherita with torn mozzarella and basil', caption: 'Classic Margherita' },
      { src: 'oven-margherita.jpg', alt: 'A Margherita coming out of the wood-fired oven', caption: 'Margherita D.O.P.' },
      { src: 'saporita.jpg', alt: 'A pie with crumbled sausage on a marble counter', caption: 'Crumbled Sausage' },
      { src: 'pepperoni.jpg', alt: 'Cupped pepperoni on a Neapolitan crust', caption: 'Pepperoni, cupped and crisp' },
      { src: 'depequa.jpg', alt: 'A Depequa Detroit-style square pie held up in the shop', caption: 'Depequa Detroit-style' },
      { src: 'two-pies.jpg', alt: 'Two pies served side by side', caption: 'Pesto and sausage pies' },
      { src: 'antipasto.jpg', alt: 'Salami, olives, cheese and bread from the A&S Pork Store', caption: 'From the A&S counter' },
    ],
  },
  timeline: {
    title: 'How a Saverio’s pie is made',
    rows: [
      { k: '1967', v: 'The Cataldo family opens the A&S Pork Store on North Broadway. Its fresh mozzarella still tops the pies.' },
      { k: 'APN', v: 'Saverio is certified by the Associazione Pizzaiuoli Napoletani, the association of Neapolitan pizza makers.' },
      { k: '48 hrs', v: 'Dough of 00 Caputo flour, water, salt and yeast rests 24 to 48 hours, so it bakes light and easy to digest.' },
      { k: '850°', v: 'Every pie is baked to order in an Acunto wood-fired brick oven imported from Naples.' },
      { k: 'Press', v: 'Named on Yelp’s list of the top pizza places in the US and among Newsday’s Long Island pies worth the drive.' },
    ],
    photo: { src: 'dough.jpg', alt: 'Hands stretching Neapolitan dough on a floured counter', aspect: 'aspect-[4/5]', position: '50% 50%' },
  },
  form: {
    title: 'Private events and the mobile oven',
    intro: 'Host up to 25 guests in the restaurant, book a family dinner in the kitchen, or bring Saverio’s mobile wood-fired oven to your home or event. Tell us the date and headcount and we’ll call you back.',
    formTitle: 'Request an event',
    dateLabel: 'Event date',
    options: ['Private party in the restaurant (up to 25)', 'Family dinner in the kitchen', 'Mobile pizza oven at my home or event', 'Large take-out order', 'Something else'],
    placeholder: 'Time, location for the mobile oven, favorite pies, allergies',
    thanks: 'Saverio’s will call you to go over the date, the menu and the details.',
    photo: { src: 'dining-room.jpg', alt: 'The Saverio’s dining room with red tablecloths', position: '50% 55%' },
  },
  visit: {
    address1: '929 N. Broadway (inside A&S Pork Store)', address2: 'Massapequa, NY 11758',
    mapQuery: "Saverio's Authentic Pizza Napoletana, 929 N Broadway, North Massapequa, NY 11758",
    hours: [['Tuesday – Thursday', '11:30 AM – 8:00 PM'], ['Friday – Saturday', '11:30 AM – 8:30 PM'], ['Sunday', '11:30 AM – 8:00 PM'], ['Monday', 'Closed']],
    hoursNote: 'Or until the dough runs out. Depequa pies Wednesday after 3 PM and all day Thursday.',
    email: 'info@saveriospizza.com',
  },
  socials: [
    { kind: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/saveriospizza/' },
    { kind: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/saverios_authentic_pizza/' },
    { kind: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/channel/UCIb730ZAMAmwNeDVD-P1x6g' },
  ],
  footerLine: 'Authentic pizza Napoletana from the Cataldo family, inside the A&S Pork Store since 1967.',
  photoCredit: 'Photos from Saverio’s current website.',
}
