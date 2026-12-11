import '@fontsource/young-serif/400.css'
import '@fontsource-variable/figtree'

const i = (name, desc) => ({ name, ...(desc ? { desc } : {}) })

export default {
  name: 'Celeste Bakery',
  shortName: 'Celeste Bakery',
  town: 'Riverhead',
  phone: '(631) 381-0747',
  tel: '+16313810747',
  colors: {
    paper: '#fbf7f1', paper2: '#eef3f6', ink: '#2a1d16', inkSoft: '#5e4c42',
    brand: '#4a2e20', brandDeep: '#362116', onBrand: '#fbf4ec', accent: '#9cc6de',
    rule: '#e5dbd0', night: '#22160f', nightInk: '#f8f1e8', nightSoft: '#cbbcae',
  },
  fonts: { display: "'Young Serif', Georgia, serif", body: "'Figtree Variable', system-ui, sans-serif" },
  nav: { menu: 'What we bake', order: 'Cake orders' },
  hero: {
    photo: 'croissants.jpg', alt: 'A tray of fresh croissants and powdered-sugar pastries at Celeste Bakery', position: '50% 50%',
    size: 'text-[clamp(3rem,8.5vw,6.5rem)]',
    tagline: 'A family panadería on Old Country Road: pan dulce, tres leches and custom cakes, baked from scratch every morning.',
    secondary: { label: 'Order a cake', href: '#order' },
    facts: ['Open 7 days from 6 AM', 'Custom cakes for every occasion', 'Se habla español'],
  },
  story: {
    title: 'A labor of love, baked every morning',
    paragraphs: [
      'Daniela Saavedra learned to bake as a little girl in her mother’s kitchen, using the family’s own recipes. In August 2017 she and her mom, Itza Medrano, opened Celeste Bakery in the Route 58 plaza at Ostrander Avenue. “It’s a family operation,” Daniela says.',
      'Every morning the cases fill with sweet rolls, jam-filled breads, croissants and pan chapín, the Central American sweet bread. There are cream puffs, napoleons and tres leches, and tamales, empanadas and paches to take home for dinner.',
    ],
    photo: { src: 'storefront.jpg', alt: 'The Celeste Bakery storefront with its sky-blue Panadería Hispana sign', aspect: 'aspect-[4/3]', position: '50% 18%', caption: '857 Old Country Road, Riverhead' },
  },
  menu: {
    intro: 'Everything is baked fresh daily from scratch. Search for a favorite or tap a section, and call ahead for big orders.',
    searchHint: 'Search, try “tres leches”',
    tabs: [
      { id: 'breads', label: 'Breads and pastries', sections: [
        { title: 'Breads', items: [
          i('Pan Dulce', 'Sweet breads in the morning case'), i('Pan Chapín', 'Central American sweet bread'),
          i('Rolls'), i('Sweet Rolls'), i('Croissants'), i('Muffins'),
          i('Jam-Filled Breads'), i('Sugar-Topped Breads'), i('Cinnamon-Filled Breads'), i('Ham and Cheese Filled Breads'),
          i('French Bread'), i('Rye and Wheat Bread'), i('Bread Pudding'),
        ] },
        { title: 'Pastries', items: [
          i('Fruit Tarts'), i('Turnovers'), i('Horns'), i('Cream Puffs'), i('Napoleons'), i('Cannolis'),
          i('Mini Chocolate Mousse Cups'), i('Vanilla Pudding Cups'), i('Meringues'), i('Coconut and Almond Macaroons'),
        ] },
      ] },
      { id: 'cakes', label: 'Cakes', sections: [
        { title: 'Custom cakes', note: 'Choose your cake flavor, fruit, icing and special touches. Gluten-free products available, call for details.', items: [
          i('Tres Leches Cake', 'Our famous one'), i('Birthday Cakes'), i('Wedding Cakes'), i('Quinceañera Cakes'),
          i('Sweet 16 Cakes'), i('Communion and Christening Cakes'), i('Graduation Cakes'), i('Specialty Cakes', 'Shaped and decorated cakes for any theme'),
          i('Cheesecakes'), i('Flan'), i('Cupcakes'),
        ] },
        { title: 'Cake flavors', items: [
          i('Vanilla'), i('Chocolate'), i('Marble'), i('Strawberry'), i('Almond'), i('Red Velvet'), i('Pineapple'), i('Lemon'),
        ] },
      ] },
      { id: 'cookies', label: 'Cookies', sections: [
        { title: 'Cookies baked fresh daily', items: [
          i('Chocolate Chip'), i('Coconut'), i('Almond'), i('Jam-Filled'), i('Peanut Butter'), i('Oatmeal'), i('Sugar'),
        ] },
      ] },
      { id: 'togo', label: 'Food to go', sections: [
        { title: 'Ready to take home', items: [
          i('Chicken Empanadas'), i('Beef Empanadas'), i('Beef and Potato Empanadas'),
          i('Stuffed Peppers', 'Sweet or spicy'), i('Chicken Tamales'), i('Pork Tamales'),
          i('Chicken Paches', 'Spicy available'), i('Pork Paches', 'Spicy available'),
          i('Puff Pastries', 'Filled with a choice of meats'), i('Corn on the Cob', 'With cheese, mayo, butter and more'),
        ] },
      ] },
      { id: 'drinks', label: 'Drinks', sections: [
        { title: 'Hot', items: [
          i('Coffee'), i('Tea'), i('Hot Chocolate'), i('Cappuccino'), i('Atole', 'Rice, corn, strawberry, chocolate, vanilla or oatmeal'),
        ] },
        { title: 'Cold', items: [
          i('Iced Coffee'), i('Iced Tea'), i('Fresh Fruit Drinks', 'Hibiscus flower, tamarind, passion fruit, açaí'), i('Horchata', 'Rice flour drink'), i('Soft Drinks'),
        ] },
      ] },
    ],
    footnote: 'From Celeste Bakery’s own product pages. Ask at the counter about today’s breads and prices.',
    cta: { label: 'Order a cake', href: '#order' },
  },
  gallery: {
    title: 'Fresh from the case',
    intro: 'Real cakes, cookies and plates from the bakery on Old Country Road.',
    items: [
      { src: 'charlotte-cake.jpg', alt: 'A charlotte cake ringed with ladyfingers, topped with strawberries and cream, tied with a red ribbon', caption: 'Strawberry charlotte' },
      { src: 'rainbow-slice.jpg', alt: 'A slice of rainbow layer cake with chocolate glaze and sprinkles', caption: 'Rainbow cake slice' },
      { src: 'flower-cake.jpg', alt: 'A round cake decorated with bright tropical flowers', caption: 'Tropical flower cake' },
      { src: 'cookie-platter.jpg', alt: 'A platter of butter cookies, chocolate chip cookies and coconut macaroons', caption: 'Cookie platter' },
      { src: 'tamales.jpg', alt: 'Tamales in banana leaves with a fresh roll on a plate', caption: 'Tamales to go' },
      { src: 'unicorn-cake.jpg', alt: 'A unicorn cake with a gold horn and a mane of buttercream roses', caption: 'Unicorn cake' },
      { src: 'mothers-day-cake.jpg', alt: 'A Mother’s Day cake with strawberries and pink piping', caption: 'Mother’s Day cake' },
      { src: 'coffee.jpg', alt: 'Fresh coffee pouring into a cup at the counter', caption: 'Coffee all day' },
    ],
  },
  timeline: {
    title: 'Cakes for every celebration',
    rows: [
      { k: 'Custom', v: 'Pick the flavor, fruit, icing and decorations. Shaped and themed cakes, sheet cakes and tiered cakes.' },
      { k: 'Occasions', v: 'Birthdays, weddings, quinceañeras, Sweet 16s, communions, christenings, graduations and holidays.' },
      { k: 'Classics', v: 'The bakery’s famous tres leches, plus flan, cheesecakes and cupcakes by the dozen.' },
      { k: 'Dietary', v: 'Gluten-free products are available. Call for details.' },
    ],
    photo: { src: 'bakery-counter.jpg', alt: 'Inside Celeste Bakery: long glass cases of cakes and pastries and racks of fresh bread', aspect: 'aspect-[4/5]', position: '45% 50%' },
  },
  form: {
    title: 'Order a cake or a party tray',
    intro: 'Tell us the date, the size and the design you have in mind, and the family will call you back to plan it. Se habla español.',
    formTitle: 'Cake and order request',
    dateLabel: 'Pickup date',
    options: ['Birthday cake', 'Wedding or quinceañera cake', 'Tres leches cake', 'Pastry or cookie platter', 'Tamales or empanadas by the dozen', 'Something else'],
    placeholder: 'Flavor, filling, size, design, message on the cake',
    thanks: 'We’ll call you to confirm your order.',
    photo: { src: 'breads.jpg', alt: 'Fresh sweet rolls, filled breads and sesame rings from the morning bake', position: '50% 50%' },
  },
  visit: {
    address1: '857 Old Country Road', address2: 'Riverhead, NY 11901', mapQuery: 'Celeste Bakery, 857 Old Country Rd, Riverhead, NY 11901',
    hours: [['Monday – Friday', '6 AM – 9 PM'], ['Saturday – Sunday', '7 AM – 9 PM']],
    hoursNote: 'In the Route 58 plaza at Ostrander Avenue, behind Peconic Bay Diner. Free parking. Se habla español.',
    email: 'celestebakery@gmail.com',
  },
  socials: [
    { kind: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/Celeste-Bakery-Panaderia-Hispana-1770453699919418/' },
    { kind: 'instagram', label: 'Instagram', url: 'http://instagram.com/celestebakery857' },
  ],
  footerLine: 'Panadería Hispana. Baked fresh daily from scratch in Riverhead.',
  photoCredit: 'Photos from Celeste Bakery’s current website.',
}
