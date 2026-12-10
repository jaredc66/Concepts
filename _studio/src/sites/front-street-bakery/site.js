import '@fontsource-variable/fraunces'
import '@fontsource-variable/manrope'

const classic = ['White Out','Lemon Coconut','Chocolate Coconut','Fudge','Fudge Fudge','Chocolate Buttercream','Coffee Buttercream','Walnut Buttercream','Vanilla Fudge','Shadow','Cookie ’N’ Cream','Ganache','M&M','Angel Food','Raspberry Zombie','Strawberry Shortcake','Caramel Tres Leches','Cheesecake','Carrot Cake','Coconut Almond','Red Velvet','Rainbow Cookie','Cannoli Royale','Milky Way','Raspberry Chocolate Mousse','Tiramisu','Fresh Fruit Marianne','White Ribbon','Chocolate Ribbon','Black Out','Devil Dog','Seven Layer','Checkerboard']

export default {
  name: 'Front Street Bakery',
  town: 'Rockville Centre',
  phone: '(516) 766-1199',
  tel: '+15167661199',
  colors: {
    paper: '#f8f2e7', paper2: '#efe5d2', ink: '#1c2a20', inkSoft: '#4f5b4f',
    brand: '#1f5233', brandDeep: '#163c25', onBrand: '#fbf6ec', accent: '#d2ab55',
    rule: '#dcd0b9', night: '#143522', nightInk: '#f6efe1', nightSoft: '#bfc9b8',
  },
  fonts: { display: "'Fraunces Variable', Georgia, serif", body: "'Manrope Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Cake orders' },
  hero: {
    photo: 'storefront.jpg', alt: 'The Front Street Bakery storefront on Front Street in Rockville Centre', position: '50% 40%',
    tagline: 'Danish crumb cake, dot cookies and custom cakes, baked from scratch on Front Street by the same family since 1946.',
    secondary: { label: 'Order a custom cake', href: '#order' },
    facts: ['Tuesday to Saturday, 7 AM to 5 PM', 'Three generations of bakers', 'Bethpage Best of LI 2023 and 2024'],
  },
  story: {
    title: 'Eighty years of baking on Front Street',
    paragraphs: [
      'Front Street Bakery has been part of Rockville Centre since 1946. Three generations of the family have run the ovens, and most of the recipes are the same ones the bakery started with. Everything is still made from scratch.',
      'Jeffrey Wohlfarth leads the bakers and his sister Lisa Acerno runs the shop, while the next generation, Robert and JJ, learn the craft beside them. Come in for the Danish crumb cake, a box of rainbow cookies or a cake for the big day, and every kid leaves with a dot cookie.',
    ],
    photo: { src: 'seven-layer.jpg', alt: 'A slice of Front Street Bakery seven layer cake', aspect: 'aspect-[4/3]', caption: 'Seven layer cake, one of 33 classic flavors' },
  },
  menu: {
    intro: 'Everything we make, written out. Search for a favorite or tap a section, then call or stop in. For a custom cake, send us the details below.',
    searchHint: 'Search the menu, try “crumb”',
    tabs: [
      { id: 'case', label: 'In the case', sections: [
        { title: 'Bakery favorites', items: [
          { name: 'Danish crumb cake', desc: 'A Front Street specialty for generations', tag: 'Famous' },
          { name: 'Dot cookies', desc: 'Our pink dots, now in colors for every season and holiday. Free for kids who visit' },
          { name: 'Rainbow cookies', desc: 'Almond layers, raspberry jam and dark chocolate' },
          { name: 'Seven layer cake', desc: 'Thin sponge layers with chocolate buttercream' },
          { name: 'Cheesecake', desc: 'Creamy and tall, finished with a chocolate drizzle' },
          { name: 'Chocolate croissants' },
          { name: 'Fresh bread', desc: 'Baked daily' },
          { name: 'Decorated cookies', desc: 'Custom shapes and colors for showers, birthdays and graduations' },
        ] },
      ] },
      { id: 'classic', label: 'Classic cakes', sections: [
        { title: 'Classic cakes', note: `${classic.length} flavors, ready to personalize with a message and decorations.`, items: classic.map((name) => ({ name })) },
      ] },
      { id: 'celebration', label: 'Celebration cakes', sections: [
        { title: 'Celebration cakes', items: [
          { name: 'Specialty cakes', desc: 'Your design, from a photo, a theme or an idea' },
          { name: 'Specialty tier cakes', desc: 'Two and three tiers for the biggest days' },
          { name: 'Anniversary and bridal cakes', desc: 'Flowers and lace for showers, weddings and anniversaries' },
          { name: 'Graduation cakes', desc: 'Caps, diplomas and school colors' },
          { name: 'Baby cakes', desc: 'Soft colors for baby showers and gender reveals' },
          { name: 'Religious cakes', desc: 'Communions, christenings and confirmations' },
          { name: 'Kids cakes', desc: 'Bright colors and favorite characters' },
          { name: 'Dainty cakes', desc: 'Elegant flavors with fine decorating' },
        ] },
      ] },
    ],
    footnote: 'Items and flavors from Front Street Bakery’s own website and press. The case changes every day, so call ahead for something special.',
    cta: { label: 'Order a custom cake', href: '#order' },
  },
  gallery: {
    title: 'Cakes that leave our kitchen',
    intro: 'A few recent custom cakes from the decorating room.',
    items: [
      { src: 'gold-drip-tier.jpg', alt: 'Two-tier white cake with gold drip and sugar roses', caption: 'Gold drip tier cake' },
      { src: 'blue-floral-tier.jpg', alt: 'Two-tier cake painted with blue flowers', caption: 'Blue floral tier cake' },
      { src: 'rose-wedding-tier.jpg', alt: 'Three-tier wedding cake with mauve roses', caption: 'Three-tier wedding cake' },
      { src: 'butterfly-tier.jpg', alt: 'Three-tier cake with lavender roses and butterflies', caption: 'Lavender butterfly cake' },
      { src: 'gold-drip-birthday.jpg', alt: 'Pink birthday cake with gold drip and flowers', caption: 'Birthday cake with sugar flowers' },
      { src: 'autumn-floral-tier.jpg', alt: 'Two-tier cake with autumn buttercream flowers', caption: 'Autumn floral cake' },
      { src: 'strawberry-shortcake.jpg', alt: 'Strawberry shortcake', caption: 'Strawberry shortcake' },
      { src: 'cheesecake.jpg', alt: 'Cheesecake with chocolate drizzle', caption: 'Cheesecake' },
    ],
  },
  timeline: {
    title: 'A Rockville Centre tradition',
    rows: [
      { k: '1946', v: 'The family opens Front Street Bakery in Rockville Centre.' },
      { k: '3 gens', v: 'Great-uncle, grandfather, then parents. Today Jeffrey and Lisa, with Robert and JJ learning the recipes.' },
      { k: '2016', v: 'The bakery expands its kitchen to keep up with demand.' },
      { k: 'Awards', v: 'Bethpage Best of Long Island winner in 2023 and 2024, and a Herald Long Island Choice Awards winner.' },
      { k: 'Daily', v: 'Crumb cake, cookies and bread made from scratch, the same way since the start.' },
    ],
    photo: { src: 'decorated-cookies.jpg', alt: 'Hand-decorated cookies for a 50th birthday, a communion and a graduation', aspect: 'aspect-square' },
  },
  reviews: {
    title: 'What Rockville Centre says',
    note: 'Google reviews, as shown on Front Street Bakery’s website.',
    items: [
      { text: 'I ordered a rainbow cookie birthday cake. The cake was delicious, I wish I still had some! They took care of every detail.', who: 'Yasmin H.', src: 'Google' },
      { text: 'My go-to is their crumb cake. Been going here since 1999. I highly recommend!', who: 'Rob D.', src: 'Google' },
      { text: 'Got a rainbow cookie cake and it was scrumptious! Everything I have ever purchased from this bakery has been wonderful.', who: 'Lauren', src: 'Google' },
      { text: 'Best bakery ever! Be prepared to stand in line, but know that it’s worth every minute. Best cheesecake in the world.', who: 'Barbara O.', src: 'Google' },
    ],
  },
  form: {
    title: 'Order a custom cake',
    intro: 'Birthdays, showers, communions, graduations and weddings. Tell us the date, the size and the idea, add any inspiration in the notes, and we’ll call you back to plan it with you.',
    formTitle: 'Cake and party order request',
    dateLabel: 'Pickup date',
    options: ['Birthday cake', 'Shower or bridal cake', 'Wedding or tier cake', 'Graduation cake', 'Communion or christening cake', 'Decorated cookies', 'Pastry and cookie trays'],
    placeholder: 'Flavor, size, colors, writing on the cake, allergies',
    thanks: 'Front Street Bakery will call you to go over the design, flavor and pickup time.',
    photo: { src: 'butterfly-tier.jpg', alt: 'Three-tier cake with lavender roses', position: '50% 40%' },
  },
  visit: {
    address1: '51 Front Street', address2: 'Rockville Centre, NY 11570', mapQuery: 'Front Street Bakery, 51 Front St, Rockville Centre, NY 11570',
    hours: [['Tuesday to Saturday', '7:00 AM – 5:00 PM'], ['Sunday and Monday', 'Closed']],
    hoursNote: 'Hours from the bakery’s Google listing. Holiday hours may change.',
    email: 'fsbakery@aol.com',
  },
  socials: [
    { kind: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/Frontstreetbakery/' },
    { kind: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/frontstreetbakery/' },
  ],
  footerLine: 'Family owned and baking from scratch in Rockville Centre since 1946.',
  photoCredit: 'Photos from Front Street Bakery’s current website.',
}
