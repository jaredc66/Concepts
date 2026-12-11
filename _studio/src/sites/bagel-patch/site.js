import '@fontsource/young-serif'
import '@fontsource-variable/figtree'

const i = (name, desc, price) => ({ name, ...(desc ? { desc } : {}), ...(price ? { price } : {}) })

export default {
  name: 'Bagel Patch',
  shortName: 'Bagel Patch',
  town: 'Holbrook',
  phone: '(631) 567-4786',
  tel: '+16315674786',
  colors: {
    paper: '#f8f5ee', paper2: '#efeadf', ink: '#1b241d', inkSoft: '#4f5b52',
    brand: '#1f6a3c', brandDeep: '#16502d', onBrand: '#f6fbf5', accent: '#f1c26b',
    rule: '#ddd8cb', night: '#142219', nightInk: '#f4f1e8', nightSoft: '#bcc6bc',
  },
  fonts: { display: "'Young Serif', Georgia, serif", body: "'Figtree Variable', system-ui, sans-serif" },
  nav: { menu: 'Menu', order: 'Catering' },
  hero: {
    photo: 'bagel-racks.jpg', alt: 'Racks of fresh bagels at Bagel Patch: plain, sesame, poppy, egg and everything', position: '50% 45%',
    tagline: 'Hand-rolled, kettle-boiled bagels baked right here every morning. A Holbrook breakfast stop for over 25 years.',
    secondary: { label: 'Call to order', href: 'tel:+16315674786' },
    facts: ['Open every day from 6 AM', 'Baked on the premises', '4.8 stars, 1,500+ Uber Eats ratings'],
  },
  story: {
    title: 'Baked here, every single morning',
    paragraphs: [
      'At Bagel Patch all the baking is done on the premises: hand-rolled, kettle-boiled bagels in a dozen flavors, muffins, rolls and croissants, ready when the doors open at 6 AM.',
      'Behind the counter there is a case of house cream cheeses, from scallion and olive to bacon herb and strawberry, plus fresh salads, soups, heroes and a breakfast menu built for the commute. It has been a privately owned Holbrook business for over 25 years, in the Sunlake Shopping Center next to Stop & Shop.',
    ],
    photo: { src: 'bacon-egg-cheese.jpg', alt: 'A bacon, egg and cheese on a sesame bagel, wrapped in deli paper', aspect: 'aspect-[3/4]', position: '50% 50%', caption: 'Bacon, egg and cheese on a sesame bagel' },
  },
  menu: {
    intro: 'The whole Bagel Patch menu with prices, from the first bacon, egg and cheese to a six-foot party hero. Search for a favorite or tap a section.',
    searchHint: 'Search the menu, try “lox”',
    tabs: [
      { id: 'bagels', label: 'Bagels and spreads', sections: [
        { title: 'Bagels', note: 'Hand-rolled and kettle-boiled, baked on the premises', items: [
          i('One Bagel', null, '$1.75'), i('Dozen Bagels', 'Buy a dozen, get one free', '$16.99'),
          i('Bagel Flavors', 'Plain, sesame, poppy, onion, salt, garlic, egg, whole wheat, pumpernickel, everything, whole wheat everything, egg everything, egg onion'),
          i('Specialty Bagels', 'Cinnamon raisin, bialys, flagels and twists, 10¢ extra'),
          i('Box of Coffee and a Dozen Bagels', 'Serves 10 people', '$29.99'),
        ] },
        { title: 'On a bagel', items: [
          i('Butter', null, '$2.99'), i('Cream Cheese', null, '$4.59'), i('Special Cream Cheese', null, '$5.51'), i('Lox Spread', null, '$6.99'),
          i('Peanut Butter and Jelly', null, '$3.98'), i('Lox and Cream Cheese', 'With tomato and onion', '$10.99'),
        ] },
        { title: 'Cream cheese by the pound', note: '¼ lb $3 · ½ lb $6 · 1 lb $12', items: [
          i('House Cream Cheeses', 'Plain, low fat plain, vegetable, low fat vegetable, lox spread, scallion, olive, bacon herb, chocolate chip, strawberry, walnut raisin'),
        ] },
        { title: 'Muffins and bakery', items: [
          i('Muffin with Butter', 'Blueberry, chocolate chip, corn or Dutch chip', '$3.25'), i('Muffin', 'Blueberry, chocolate chip, corn or Dutch chip', '$2.99'), i('Croissant with Butter', null, '$2.99'),
        ] },
      ] },
      { id: 'breakfast', label: 'Breakfast', sections: [
        { title: 'Breakfast sandwiches', note: 'On a bagel or a roll. Weekday breakfast specials come with a free 10 oz coffee or juice.', items: [
          i('Two Eggs, Bacon and Cheese', null, '$8.99'), i('Two Eggs, Sausage and Cheese', null, '$8.99'), i('Two Eggs, Ham and Cheese', null, '$8.99'),
          i('Two Eggs, Turkey Bacon and Cheese', null, '$8.99'), i('Two Egg Whites, Turkey and Cheese', null, '$9.99'), i('Egg White and Cheese', null, '$6.99'),
          i('Two Eggs and Cheese', null, '$6.99'), i('Two Eggs with Bacon, Ham or Sausage', null, '$8.99'), i('Grilled Cheese', null, '$7.99'),
        ] },
        { title: 'Omelets and plates', items: [
          i('Hungry Man', 'Three eggs, bacon, sausage, ham, cheese and home fries', '$14.99'), i('Western Omelet', 'Three eggs, green peppers, onions, ham, hash browns', '$10.99'),
          i('Bacon Cheese Omelet', 'Three eggs, bacon and cheese', '$10.99'), i('Veggie Omelet', 'Peppers, mushrooms, onions and spinach', '$9.99'),
          i('Cheese Omelet', 'With American', '$8.99'), i('Turkey Omelet', 'Three eggs, or egg whites, with or without cheese', '$7.99'),
          i('French Toast with Bacon', null, '$10.99'), i('French Toast with Sausage', null, '$9.20'),
        ] },
        { title: 'On the side', items: [i('Home Fries', '½ pound', '$3.99'), i('Bacon', 'Five slices', '$4.99'), i('Sausage Patties', null, '$1.99')] },
      ] },
      { id: 'lunch', label: 'Sandwiches and heroes', sections: [
        { title: 'Signature sandwiches', note: 'With ¼ lb of any salad or a pickle, served all day', items: [
          i('Reuben', 'Rye, pastrami, Swiss, sauerkraut, Russian dressing', '$10.99'), i('New Yorker', 'Hot pastrami, Swiss, lettuce, tomato, spicy mustard', '$13.99'),
          i('Italian Hero', 'Ham cappy, salami, pepperoni, roasted peppers, provolone, oil and vinaigrette', '$13.99'), i('All American Hero', 'Ham, roast beef, turkey, American, Swiss', '$13.99'),
          i('Philly Cheese', 'Grilled steak, onions and peppers, melted cheddar on a garlic hero', '$13.99'), i('Brooklyn Bridge', 'Grilled chicken, fresh mozzarella, roasted peppers, balsamic', '$12.99'),
          i('Chicken Deluxe', 'Breaded chicken, American, crisp bacon on a garlic roll', '$10.99'), i('Healthy Choice', 'Honey maple turkey, Alpine Swiss, honey mustard', '$10.99'),
          i('The Cable Guy', 'Chicken salad, crisp bacon, melted Swiss', '$9.99'), i('Tuna Melt', 'American or Swiss', '$10.99'), i('Egg Salad BLT', null, '$8.99'), i('BLT', null, '$8.99'),
        ] },
        { title: 'Wraps', note: 'On a wheat wrap', items: [
          i('Greek Wrap', 'Grilled chicken, feta, black olives, red onion, Greek dressing', '$10.99'), i('Caesar Wrap', 'Grilled or breaded chicken, parmesan, croutons', '$10.99'),
          i('Grilled Chicken Wrap', 'Lettuce, tomato and Swiss', '$10.99'),
        ] },
        { title: 'Gyros and soup', items: [i('Chicken Gyro', null, '$11.99'), i('Beef Gyro', null, '$11.99'), i('Chicken Noodle Soup', '16 oz $5.99 · 32 oz $8.99')] },
        { title: 'Simple sandwiches', items: [
          i('Lox and Cream Cheese', 'With tomato and onion', '$10.99'), i('Tuna Salad', null, '$7.99'), i('Chicken Salad', null, '$7.99'), i('Whitefish Salad', null, '$7.99'),
          i('Egg Salad', null, '$5.99'), i('Bologna and Cheese', null, '$7.99'), i('American or Swiss Cheese', null, '$3.99'),
        ] },
        { title: 'Salads by the pound', note: '¼ lb / ½ lb / 1 lb', items: [
          i('Chicken, Tuna or Whitefish Salad', '$3.99 / $7.99 / $14.99'), i('Egg Salad', '$2.50 / $4.99 / $9.99'), i('Fresh Lox', '$7.49 / $14.99 / $29.99'),
        ] },
      ] },
      { id: 'catering', label: 'Catering and party heroes', sections: [
        { title: 'Party heroes', items: [
          i('3 ft Hero', null, '$65.99'), i('4 ft Hero', 'With a 6-pack of soda and 1 lb each of potato salad, macaroni salad and cole slaw', '$89.99'),
          i('5 ft Shaped Hero', 'Numbers, letters, a heart, a cross or round', '$109.99'), i('6 ft Hero', 'With a 12-pack of soda and 2 lbs each of potato salad, macaroni salad and cole slaw', '$130.99'),
          i('Assorted Wrap Platter', 'Minimum 15 people, with garden salad and soda', '$119.99'),
        ] },
        { title: 'Platters', note: 'Half tray / full tray', items: [
          i('Cold Cuts Platter', 'Assorted Boar’s Head cold cuts and cheese', '$45 / $85'), i('Cheese Platter', 'Assorted cheese, crackers, grapes and strawberries', '$45 / $85'),
          i('Cold Antipasto', null, '$45 / $85'), i('Veggie Dip', 'Assorted vegetables with dressing', '$45 / $55'), i('Fruit Platter', 'Priced by the season'),
        ] },
      ] },
    ],
    footnote: 'Menu and prices from Bagel Patch’s own website. Prices are subject to change; call for today’s specials.',
    cta: { label: 'Order catering', href: '#order' },
  },
  timeline: {
    title: 'Why Holbrook stops here first',
    rows: [
      { k: '6 AM', v: 'Open every day of the week, with bagels out of the oven before the morning rush.' },
      { k: 'Hand-rolled', v: 'Kettle-boiled and baked on the premises, a dozen flavors plus bialys, flagels and twists.' },
      { k: '4.8 stars', v: 'From more than 1,500 Uber Eats ratings.' },
      { k: '25+ years', v: 'A privately owned Holbrook business in the Sunlake Shopping Center.' },
    ],
    photo: { src: 'cream-cheese-case.jpg', alt: 'The Bagel Patch cream cheese case: scallion, olive, lox, strawberry, bacon herb and more', aspect: 'aspect-[4/5]', position: '50% 50%' },
  },
  form: {
    title: 'Catering, heroes and office breakfasts',
    intro: 'Three- to six-foot party heroes, cold cut and cheese platters, wrap platters and coffee with a dozen bagels for the office. Send the date and headcount and Bagel Patch will call you back to set it up.',
    formTitle: 'Catering request',
    dateLabel: 'Date needed',
    options: ['Party hero', 'Platters', 'Bagels and coffee for the office', 'Wrap platter', 'Something else'],
    placeholder: 'Pickup time, hero size, anything we should know',
    thanks: 'Bagel Patch will call you to go over the order.',
    photo: { src: 'counter.jpg', alt: 'Inside Bagel Patch: the deli counter and menu boards', position: '50% 55%' },
  },
  visit: {
    address1: '5721 Sunrise Highway', address2: 'Holbrook, NY 11741', mapQuery: 'Bagel Patch, 5721 Sunrise Hwy, Holbrook, NY 11741',
    hours: [['Monday – Saturday', '6:00 AM – 3:00 PM'], ['Sunday', '6:00 AM – 2:30 PM']],
    hoursNote: 'In the Sunlake Shopping Center, next to Stop & Shop. Free Wi-Fi and parking. Delivery through Uber Eats, DoorDash and Grubhub.',
    email: 'info@bagelpatch.com',
  },
  socials: [
    { kind: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/Bagel-Patch-115052518514379' },
    { kind: 'yelp', label: 'Yelp', url: 'https://www.yelp.com/biz/bagel-patch-holbrook' },
  ],
  footerLine: 'Hand-rolled bagels baked on the premises. Open every day from 6 AM.',
  photoCredit: 'Photos from Bagel Patch’s current website.',
}
