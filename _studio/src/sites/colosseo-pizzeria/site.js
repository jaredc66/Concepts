import '@fontsource/marcellus'
import '@fontsource-variable/work-sans'

const sp = (name, slice, pie, desc) => ({ name, desc, price: slice ? `${slice} · ${pie}` : pie })

export default {
  name: 'Colosseo Pizzeria',
  shortName: 'Colosseo',
  town: 'Port Jefferson Station',
  phone: '(631) 928-4972',
  tel: '+16319284972',
  colors: {
    paper: '#faf5ee', paper2: '#f1e7d9', ink: '#24170f', inkSoft: '#5f5045',
    brand: '#a8262b', brandDeep: '#871d22', onBrand: '#fff8f0', accent: '#dcae4a',
    rule: '#e2d4c2', night: '#20140e', nightInk: '#f8efe3', nightSoft: '#c9b8a6',
  },
  fonts: { display: "'Marcellus', 'Times New Roman', serif", body: "'Work Sans Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Parties' },
  hero: {
    photo: 'dining-room.jpg', alt: 'The Colosseo dining room with orange booths and Roman murals', position: '50% 55%',
    tagline: 'Old-school Neapolitan, Sicilian and grandma pies on Route 112. Family owned since 1980.',
    secondary: { label: 'Call to order', href: 'tel:+16319284972' },
    facts: ['Open every day, 11:30 AM to 10 PM', 'Family owned since 1980', 'Voted Suffolk’s best pizza by Daily Voice readers'],
  },
  story: {
    title: 'Pizza the way Port Jeff has loved it since 1980',
    paragraphs: [
      'Colosseo has been the neighborhood pizzeria on Route 112 for more than forty years. Same family, same old-school pies: an 18-inch Neapolitan with eight big slices, a ten-slice Sicilian square and a thin grandma pie with crushed plum tomatoes and a touch of garlic.',
      'Grab a slice at the counter, slide into a booth under the Roman murals, or call ahead and pick up a pie on the way home. When Daily Voice asked readers for the best pizza in Suffolk County, Colosseo came out on top.',
    ],
    photo: { src: 'storefront.jpg', alt: 'The lit Colosseo Pizza sign over the storefront at night', aspect: 'aspect-[4/3]', position: '40% 35%', caption: '1049 Route 112, Port Jefferson Station' },
  },
  menu: {
    intro: 'The whole menu, written out with prices. Search for a pie or tap a section, then call in your order.',
    searchHint: 'Search the menu, try “grandma”',
    tabs: [
      { id: 'pizza', label: 'Pizza', sections: [
        { title: 'Pies and slices', note: 'Slice · whole pie', items: [
          sp('Neapolitan pizza', '$3.65', '$22.30', '18-inch round, 8 slices, with cheese and tomatoes'),
          sp('Sicilian pizza', '$3.65', '$25.25', '12 x 18 square, 10 slices, with cheese and tomatoes'),
        ] },
        { title: 'Toppings', note: 'Pepperoni, sausage, meatball, mushroom, peppers, onions, anchovies, ham, olives, extra cheese', items: [
          { name: 'Half topping', price: '$4.20' }, { name: 'One topping', price: '$6.15' }, { name: 'Two toppings', price: '$10.85' },
          { name: 'Half three toppings or half special', price: '$9.35' }, { name: 'Three toppings or full special', price: '$14.55', desc: 'Includes the first six toppings' },
          { name: 'Slice toppings', price: '$1.30 · $2.10 · $2.90', desc: 'One, two, or three or more' },
        ] },
      ] },
      { id: 'specialty', label: 'Specialty pizza', sections: [
        { title: 'Specialty pizza', note: 'Slice · whole pie', items: [
          sp('Grandma pizza', '$4.20', '$25.25', 'Thin crust covered with mozzarella, a touch of garlic and crushed plum tomatoes'),
          sp('Marinara pizza', '$3.65', '$22.75', 'Thin crust with homemade marinara, fresh garlic, oregano, basil, olive oil and grated cheese'),
          sp('Buffalo chicken pizza', '$5.45', '$34.95', 'Spicy chicken, blue cheese sauce and mozzarella'),
          sp('White pizza', '$4.50', '$26.75', 'Mozzarella, ricotta and grated cheese drizzled with fresh garlic oil'),
          sp('Special pizza', '$6.55', '$36.80', 'Pepperoni, sausage, meatball, mushroom, peppers and onion with mozzarella'),
          sp('Stuffed pizza', '$6.15', '$25.25', 'Layers of sausage, mozzarella, pepperoni and ham. 3 or 5 slices'),
          sp('Salad pizza', '$4.95', '$28.40', 'Crispy thin dough topped with iceberg, olives, tomatoes, celery, cucumbers, scallions, peppers and homemade Italian dressing'),
          sp('Fresh mozzarella pizza', '$5.10', '$31.40', 'Fresh mozzarella, tomatoes, basil and olive oil on thin crispy dough'),
          { name: 'Focaccia pie', price: '$17.25', desc: 'Sicilian dough with tomatoes, olive oil, oregano and fresh garlic' },
        ] },
      ] },
      { id: 'more', label: 'Salads and more', sections: [
        { title: 'Salads', note: 'Add shredded mozzarella to any salad, $2.30. Dressings: house Italian, creamy Italian, blue cheese', items: [
          { name: 'House salad', price: '$12.20', desc: 'Iceberg with tomatoes, celery, peppers, olives, scallions and cucumber' },
          { name: 'House salad with chicken', price: '$18.90', desc: 'Topped with marinated grilled chicken' },
          { name: 'Antipasto salad', price: '$18.90', desc: 'Artichokes, hard boiled egg, provolone, salami and ham' },
          { name: 'Side of chicken', price: '$8.85' },
        ] },
        { title: 'Specialties', items: [
          { name: 'Calzone', price: '$8.35', desc: 'Ricotta and mozzarella. Extra toppings $1.30 each, marinara on the side $1.25' },
          { name: 'Pinwheels', price: '$4.20', desc: 'Pepperoni, ham and mozzarella rolled into a wheel' },
          { name: 'Garlic knots', price: '55¢ each', desc: 'Tossed with fresh garlic, olive oil and grated cheese' },
        ] },
      ] },
      { id: 'drinks', label: 'Drinks and ices', sections: [
        { title: 'Italian ices', note: 'Lemon, cherry, chocolate, rainbow, vanilla chip, spumoni', items: [
          { name: 'Ice cup', price: '$3.10' }, { name: 'Half pint', price: '$4.85' }, { name: 'Pint', price: '$9.25' },
        ] },
        { title: 'Beverages', items: [
          { name: 'Fountain soda', price: '$2.55 · $2.95', desc: 'Medium or large. Coke, Diet Coke, Cherry Coke, Sprite, iced tea' },
          { name: '20 oz bottled soda', price: '$3.25' },
          { name: 'Liter bottles', price: '$4.75 · $6.15', desc: '1 liter or 2 liter' },
          { name: 'Minute Maid juices', price: '$3.45' },
          { name: 'Stewart’s root beer', price: '$2.75' },
          { name: 'Acqua Panna or San Pellegrino', price: '$3.15' },
          { name: 'Dasani water', price: '$2.25' },
          { name: 'Snapple or Gold Peak', price: '$3.10' },
        ] },
      ] },
    ],
    footnote: 'Prices from Colosseo’s posted menu and may have changed; call to confirm. Please tell us about any food allergy before you order.',
    cta: { label: 'Plan a pizza party', href: '#order' },
  },
  gallery: {
    title: 'Slices worth the drive',
    items: [
      { src: 'neapolitan-slice.jpg', alt: 'A Neapolitan cheese slice', caption: 'Neapolitan slice' },
      { src: 'grandma-slice.jpg', alt: 'A square grandma slice with basil', caption: 'Grandma slice' },
      { src: 'white-slice.jpg', alt: 'A white pizza slice with ricotta', caption: 'White pizza' },
      { src: 'salad-slice.jpg', alt: 'A salad pizza slice with lettuce, olives and peppers', caption: 'Salad pizza' },
      { src: 'sicilian-slice.jpg', alt: 'A Sicilian square slice', caption: 'Sicilian slice' },
      { src: 'calzone.jpg', alt: 'A calzone cut open with ricotta and mozzarella', caption: 'Calzone' },
      { src: 'house-salad.jpg', alt: 'House salad with tomatoes and olives', caption: 'House salad' },
    ],
  },
  timeline: {
    title: 'Old school, every day',
    rows: [
      { k: '1980', v: 'The family opens Colosseo on Route 112 in Port Jefferson Station.' },
      { k: '18 in', v: 'The classic Neapolitan round, cut into eight big slices.' },
      { k: '12 x 18', v: 'The Sicilian square: ten slices, crisp on the bottom.' },
      { k: '#1', v: 'Top pick when Daily Voice readers named the best pizza in Suffolk County.' },
      { k: '7 days', v: 'Open every day from 11:30 AM to 10 PM for slices, pies and takeout.' },
    ],
    photo: { src: 'counter.jpg', alt: 'The Colosseo pizza counter and ovens', aspect: 'aspect-[4/5]', position: '45% 50%' },
  },
  form: {
    title: 'Pies for the party',
    intro: 'Birthday parties, team dinners, office lunches and game nights. Tell us the date and how many people, and we’ll call you back with how many pies, trays and salads you’ll need.',
    formTitle: 'Plan a party order',
    dateLabel: 'Party date',
    options: ['Pizza party (whole pies)', 'Sicilian and grandma trays', 'Salads for a group', 'Garlic knots and pinwheels', 'School or team event', 'Something else'],
    placeholder: 'Pickup or delivery time, favorite pies, allergies',
    thanks: 'Colosseo will call you to go over the order and the pickup time.',
    photo: { src: 'booths.jpg', alt: 'Booths in the Colosseo dining room', position: '50% 60%' },
  },
  visit: {
    address1: '1049 Route 112', address2: 'Port Jefferson Station, NY 11776', mapQuery: 'Colosseo Pizza, 1049 NY-112, Port Jefferson Station, NY 11776',
    hours: [['Every day', '11:30 AM – 10:00 PM']],
    hoursNote: 'Dine in, takeout and slices at the counter.',
  },
  socials: [
    { kind: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/pages/Colosseo-Pizza/145159272192393' },
  ],
  footerLine: 'Family owned and making old-school pizza in Port Jefferson Station since 1980.',
  photoCredit: 'Photos from Colosseo’s current website.',
}
