// Single source of truth for the demo. Swap an image path here and it updates everywhere.

const R = "/images/real";

const G = "/images/generated";

// Editorial images generated with Antigravity (prompts in public/images/generated/PROMPTS.md).
export const IMG = {
  hero: `${G}/hero-patisserie.png`,
  loxPlatter: `${G}/lox-bagel-platter.png`,
  bentoCake: `${G}/bento-box-cake.png`,
  breakfastPlatter: `${G}/breakfast-bagel-platter.png`,
  drinks: `${G}/signature-drinks.png`,
  boardGames: `${G}/board-games-cafe.png`,
  catering: `${G}/catering-spread.png`,
  roseLychee: `${G}/rose-lychee-chiffon.png`,
  wholesale: `${G}/wholesale-croissants.png`,
  matchaLatte: `${G}/matcha-latte.png`,
  sesameLatte: `${G}/black-sesame-latte.png`,
  butterCroissant: `${G}/butter-croissant.png`,
  loxBagel: `${G}/lox-bagel.png`,
  hojichaLatte: `${G}/hojicha-latte.jpg`,
  icedStrawberryMatcha: `${G}/iced-strawberry-matcha.jpg`,
  cappuccino: `${G}/cappuccino.jpg`,
  batchBrewCoffee: `${G}/batch-brew-coffee.jpg`,
  blackSesameCroissant: `${G}/black-sesame-croissant.jpg`,
  pistachioCroissant: `${G}/pistachio-croissant.jpg`,
  kunafaCroissant: `${G}/kunafa-croissant.jpg`,
  bagelCreamCheese: `${G}/bagel-cream-cheese.jpg`,
  eggAvocadoBagel: `${G}/egg-avocado-bagel.jpg`,
  matchaFrenchToast: `${G}/matcha-french-toast.jpg`,
  croqueMonsieur: `${G}/croque-monsieur.jpg`,
  tamagoSando: `${G}/tamago-sando.jpg`,
  logo: `${R}/logo.jpg`,
};

export const SITE = {
  name: "Little Pebbles",
  url: "https://little-pebbles.com",
  email: "order@little-pebbles.com",
  instagram: "https://www.instagram.com/littlepebblesto/",
  facebook: "https://www.facebook.com/littlepebblesto/",
  tiktok: "https://www.tiktok.com/@littlepebblesto",
};

export type LocationSlug = "baldwin-village" | "college-street" | "augusta-bagels";

// [open, close] in 24h "HH:MM", index 0 = Sunday. Proposed unified hours, confirm with owners.
export type WeekHours = [string, string][];

export type Location = {
  slug: LocationSlug;
  name: string;
  label: string;
  short: string;
  street: string;
  postal: string;
  phone: string;
  tel: string;
  image: string;
  imageAlt: string;
  blurb: string;
  hours: WeekHours;
  geo: [number, number];
  transit: string[];
  schemaType: "Bakery" | "CafeOrCoffeeShop";
};

const daily = (o: string, c: string): WeekHours => Array.from({ length: 7 }, () => [o, c]);

export const LOCATIONS: Location[] = [
  {
    slug: "baldwin-village",
    name: "Little Pebbles Baldwin Village",
    label: "Baldwin Village",
    short: "Baldwin Village",
    street: "160 Baldwin St",
    postal: "M5T 3K7",
    phone: "647-901-7532",
    tel: "+16479017532",
    image: `${R}/loc-baldwin.jpg`,
    imageAlt: "Little Pebbles Baldwin storefront with its orange tiled facade, white sign and sidewalk menu boards",
    blurb: "Our original patisserie counter. Chiffon cream cakes, croissant flights and Uji matcha, steps from the AGO.",
    hours: daily("08:00", "19:00"),
    geo: [43.656, -79.394],
    transit: [
      "505 Dundas streetcar to McCaul St, then a 3 minute walk north",
      "St Patrick Station (Line 1), 6 minute walk",
      "Green P parking on McCaul St; bike racks out front",
    ],
    schemaType: "Bakery",
  },
  {
    slug: "college-street",
    name: "Little Pebbles Board Games Cafe",
    label: "Board Games Cafe",
    short: "540 College St.",
    street: "540 College St",
    postal: "M6G 1A6",
    phone: "647-975-4728",
    tel: "+16479754728",
    image: IMG.boardGames,
    imageAlt: "Sunlit oak table at the College Street board games cafe set with a wooden board game, dice, espresso, a matcha latte and croissants",
    blurb: "Brunch, board games and late matcha. Our largest room, with a 200+ game library and group tables.",
    hours: [
      ["09:00", "22:00"],
      ["10:00", "21:00"],
      ["10:00", "21:00"],
      ["10:00", "21:00"],
      ["10:00", "22:00"],
      ["10:00", "23:00"],
      ["09:00", "23:00"],
    ],
    geo: [43.6557, -79.4111],
    transit: [
      "506 College streetcar to Euclid Ave, stop is at the door",
      "Bathurst Station (Line 2), 9 minute walk",
      "Metered street parking on College St and Euclid Ave",
    ],
    schemaType: "CafeOrCoffeeShop",
  },
  {
    slug: "augusta-bagels",
    name: "Little Pebbles Bagels Kensington",
    label: "Kensington Bagels",
    short: "240 Augusta Ave.",
    street: "240 Augusta Ave",
    postal: "M5T 2L7",
    phone: "416-792-0404",
    tel: "+14167920404",
    image: `${R}/loc-augusta.jpg`,
    imageAlt: "Montreal-style bagels baking on long wooden planks in front of an open wood-fired oven",
    blurb: "Wood-fired Montreal bagels in Kensington Market, hand-rolled and boiled in honey water every morning.",
    hours: daily("07:30", "17:00"),
    geo: [43.6549, -79.4009],
    transit: [
      "510 Spadina streetcar to Baldwin St, then 2 minutes west",
      "Green P Kensington lot on Nassau St, 1 minute walk",
      "Bike Share Toronto dock at Augusta Ave and Denison Sq",
    ],
    schemaType: "Bakery",
  },
];

export const locationBySlug = (slug: string) => LOCATIONS.find((l) => l.slug === slug);
export const locationOptions = LOCATIONS.map((l) => ({ value: l.slug, label: l.label, sublabel: `${l.street} · ${l.postal}` }));

/* ---------- Daily cafe menu (same-day) ---------- */

export type MenuCategory = "Coffee & Matcha" | "Croissants & Pastries" | "Montreal Bagels" | "College St. Brunch";
export const MENU_CATEGORIES: MenuCategory[] = ["Coffee & Matcha", "Croissants & Pastries", "Montreal Bagels", "College St. Brunch"];

export type MenuItem = {
  id: string;
  name: string;
  desc: string;
  price: number;
  category: MenuCategory;
  locations: LocationSlug[];
  vegetarian: boolean;
  nutFree: boolean;
  allergens: string[];
  image: string;
};

const ALL: LocationSlug[] = ["baldwin-village", "college-street", "augusta-bagels"];
const PATISSERIE: LocationSlug[] = ["baldwin-village", "college-street"];

export const MENU: MenuItem[] = [
  { id: "uji-matcha-latte", name: "Uji Matcha Latte", desc: "Ceremonial-grade Uji matcha, whisked to order, with oat or whole milk.", price: 6.25, category: "Coffee & Matcha", locations: ALL, vegetarian: true, nutFree: true, allergens: ["Milk"], image: IMG.matchaLatte },
  { id: "black-sesame-latte", name: "Black Sesame Cream Latte", desc: "Roasted black sesame paste, espresso and a cold cream cap.", price: 6.75, category: "Coffee & Matcha", locations: PATISSERIE, vegetarian: true, nutFree: true, allergens: ["Milk", "Sesame"], image: IMG.sesameLatte },
  { id: "hojicha-latte", name: "Hojicha Latte", desc: "Toasty roasted green tea, lightly sweet.", price: 6.0, category: "Coffee & Matcha", locations: PATISSERIE, vegetarian: true, nutFree: true, allergens: ["Milk"], image: IMG.hojichaLatte },
  { id: "strawberry-matcha", name: "Iced Strawberry Matcha", desc: "House strawberry compote layered under Uji matcha and milk.", price: 7.25, category: "Coffee & Matcha", locations: PATISSERIE, vegetarian: true, nutFree: true, allergens: ["Milk"], image: IMG.icedStrawberryMatcha },
  { id: "cappuccino", name: "Cappuccino", desc: "Double shot, silky microfoam.", price: 5.0, category: "Coffee & Matcha", locations: ALL, vegetarian: true, nutFree: true, allergens: ["Milk"], image: IMG.cappuccino },
  { id: "drip-coffee", name: "Batch Brew Coffee", desc: "Rotating single origin from a Toronto roaster.", price: 3.5, category: "Coffee & Matcha", locations: ALL, vegetarian: true, nutFree: true, allergens: [], image: IMG.batchBrewCoffee },

  { id: "butter-croissant", name: "Butter Croissant", desc: "72-hour laminated, French butter.", price: 4.25, category: "Croissants & Pastries", locations: ALL, vegetarian: true, nutFree: true, allergens: ["Wheat", "Milk", "Egg"], image: IMG.butterCroissant },
  { id: "matcha-strawberry-croissant", name: "Matcha Strawberry Croissant", desc: "Bi-colour matcha lamination, matcha cream and freeze-dried raspberry.", price: 7.5, category: "Croissants & Pastries", locations: PATISSERIE, vegetarian: true, nutFree: true, allergens: ["Wheat", "Milk", "Egg"], image: `${R}/prod-assorted-croissant.jpg` },
  { id: "black-sesame-croissant", name: "Black Sesame Croissant", desc: "Charcoal-striped croissant with black sesame cream and tuile.", price: 7.25, category: "Croissants & Pastries", locations: PATISSERIE, vegetarian: true, nutFree: true, allergens: ["Wheat", "Milk", "Egg", "Sesame"], image: IMG.blackSesameCroissant },
  { id: "pistachio-croissant", name: "Pistachio Cream Croissant", desc: "Filled with house pistachio cream.", price: 7.25, category: "Croissants & Pastries", locations: PATISSERIE, vegetarian: true, nutFree: false, allergens: ["Wheat", "Milk", "Egg", "Tree Nuts"], image: IMG.pistachioCroissant },
  { id: "kunafa-croissant", name: "Kunafa Croissant", desc: "Toasted kataifi, pistachio and white chocolate.", price: 8.0, category: "Croissants & Pastries", locations: PATISSERIE, vegetarian: true, nutFree: false, allergens: ["Wheat", "Milk", "Egg", "Tree Nuts"], image: IMG.kunafaCroissant },
  { id: "basque-slice", name: "Basque Cheesecake Slice", desc: "Burnt top, molten centre.", price: 7.5, category: "Croissants & Pastries", locations: PATISSERIE, vegetarian: true, nutFree: true, allergens: ["Milk", "Egg", "Wheat"], image: `${R}/prod-basque-cheesecake.jpg` },
  { id: "daifuku", name: "Strawberry Daifuku", desc: "Whole strawberry and red bean in soft mochi.", price: 4.0, category: "Croissants & Pastries", locations: PATISSERIE, vegetarian: true, nutFree: true, allergens: ["Soy"], image: `${R}/prod-daifuku-mochi.jpg` },

  { id: "sesame-bagel", name: "Sesame Bagel", desc: "Wood-fired, honey-boiled Montreal style.", price: 2.0, category: "Montreal Bagels", locations: ALL, vegetarian: true, nutFree: true, allergens: ["Wheat", "Sesame"], image: `${R}/prod-bagels-dozen.jpg` },
  { id: "bagel-cream-cheese", name: "Bagel & Cream Cheese", desc: "Plain, chive, or honey walnut cream cheese.", price: 5.25, category: "Montreal Bagels", locations: ALL, vegetarian: true, nutFree: true, allergens: ["Wheat", "Sesame", "Milk"], image: IMG.bagelCreamCheese },
  { id: "lox-bagel", name: "Classic Lox Bagel", desc: "Smoked salmon, cream cheese, capers, red onion, dill.", price: 14.5, category: "Montreal Bagels", locations: ["augusta-bagels", "college-street"], vegetarian: false, nutFree: true, allergens: ["Wheat", "Sesame", "Milk", "Fish"], image: IMG.loxBagel },
  { id: "egg-avocado-bagel", name: "Egg & Avocado Bagel", desc: "Soft-scrambled egg, avocado, chili crisp.", price: 11.5, category: "Montreal Bagels", locations: ["augusta-bagels", "college-street"], vegetarian: true, nutFree: true, allergens: ["Wheat", "Sesame", "Egg"], image: IMG.eggAvocadoBagel },
  { id: "half-dozen-bagels", name: "Half Dozen Bagels", desc: "Mix sesame, poppy, everything and pumpernickel.", price: 9.15, category: "Montreal Bagels", locations: ALL, vegetarian: true, nutFree: true, allergens: ["Wheat", "Sesame"], image: `${R}/prod-bagels-half-dozen.jpg` },

  { id: "matcha-french-toast", name: "Matcha French Toast", desc: "Brioche, matcha custard, berries, chantilly.", price: 17.0, category: "College St. Brunch", locations: ["college-street"], vegetarian: true, nutFree: true, allergens: ["Wheat", "Milk", "Egg"], image: IMG.matchaFrenchToast },
  { id: "croque-monsieur", name: "Croissant Croque Monsieur", desc: "Ham, gruyere, bechamel on a butter croissant.", price: 16.0, category: "College St. Brunch", locations: ["college-street"], vegetarian: false, nutFree: true, allergens: ["Wheat", "Milk", "Egg"], image: IMG.croqueMonsieur },
  { id: "tamago-sando", name: "Tamago Sando", desc: "Japanese egg salad on milk bread.", price: 13.0, category: "College St. Brunch", locations: ["college-street"], vegetarian: true, nutFree: true, allergens: ["Wheat", "Milk", "Egg"], image: IMG.tamagoSando },
  { id: "board-game-board", name: "Game Night Sharing Board", desc: "Mini croissants, bagel bites, daifuku and fruit for 4.", price: 34.0, category: "College St. Brunch", locations: ["college-street"], vegetarian: true, nutFree: false, allergens: ["Wheat", "Milk", "Egg", "Sesame", "Tree Nuts"], image: IMG.boardGames },
];

/* ---------- 24h pre-order catalog (real Little Pebbles shop, cleaned up) ---------- */

export type PreorderItem = {
  slug: string;
  name: string;
  desc: string;
  price: number; // starting price CA$
  image: string;
  alt: string;
  group: "Cakes" | "Pastry Boxes" | "Bagels & Platters";
  cake?: boolean; // eligible for +$5 inscription
  sized?: boolean; // whole cake: 6" or 8"
  replaced?: boolean; // photo replaced in this redesign
};

export const PREORDER: PreorderItem[] = [
  { slug: "earl-grey-chestnut-chiffon-cake", name: "Earl Grey Chestnut Chiffon Cake", desc: "Earl Grey chiffon, chestnut cream.", price: 45, image: `${R}/prod-earlgrey-chiffon.jpg`, alt: "Earl Grey chiffon cake topped with chestnut cream piping", group: "Cakes", cake: true, sized: true },
  { slug: "strawberry-shortcake", name: "Strawberry Shortcake", desc: "Japanese sponge, fresh cream, Ontario strawberries.", price: 55, image: `${R}/prod-strawberry-shortcake.jpg`, alt: "Japanese strawberry shortcake crowned with whole strawberries and whipped cream", group: "Cakes", cake: true, sized: true },
  { slug: "matcha-strawberry-shortcake", name: "Matcha Strawberry Shortcake", desc: "Uji matcha sponge with strawberries and cream.", price: 60, image: `${R}/prod-matcha-shortcake.jpg`, alt: "Matcha strawberry shortcake with green sponge layers and strawberries", group: "Cakes", cake: true, sized: true },
  { slug: "black-sesame-chiffon-cake", name: "Black Sesame Chiffon Cake", desc: "Roasted black sesame chiffon, sesame cream.", price: 42, image: `${R}/prod-black-sesame-cake.jpg`, alt: "Grey black sesame chiffon cake with sesame cream", group: "Cakes", cake: true, sized: true },
  { slug: "mango-chiffon-cream-cake", name: "Mango Chiffon Cream Cake", desc: "Ataulfo mango, vanilla chiffon.", price: 45, image: `${R}/prod-mango-chiffon.jpg`, alt: "Mango chiffon cream cake topped with fresh mango", group: "Cakes", cake: true, sized: true },
  { slug: "rose-lychee-chiffon-cream-cake", name: "Rose & Lychee Chiffon Cream Cake", desc: "Rose cream, lychee, raspberry.", price: 45, image: IMG.roseLychee, alt: "Blush pink rose and lychee chiffon cream cake on a stoneware stand, topped with lychees, raspberries and dried rose petals", replaced: true, group: "Cakes", cake: true, sized: true },
  { slug: "strawberry-matcha-chiffon-cream-cake", name: "Strawberry Matcha Chiffon Cream Cake", desc: "Matcha chiffon, strawberry cream.", price: 45, image: `${R}/prod-strawberry-matcha-chiffon.jpg`, alt: "Strawberry matcha chiffon cream cake with green and pink layers", group: "Cakes", cake: true, sized: true },
  { slug: "classic-tiramisu-chiffon-cream-cake", name: "Classic Tiramisu Chiffon Cream Cake", desc: "Espresso-soaked chiffon, mascarpone.", price: 45, image: `${R}/prod-tiramisu-chiffon.jpg`, alt: "Tiramisu chiffon cream cake dusted with cocoa", group: "Cakes", cake: true, sized: true },
  { slug: "blueberry-yuzu-chiffon-cream-cake", name: "Blueberry & Yuzu Chiffon Cream Cake", desc: "Yuzu cream, wild blueberries.", price: 45, image: `${R}/prod-blueberry-yuzu-chiffon.jpg`, alt: "Blueberry and yuzu chiffon cream cake with fresh blueberries", group: "Cakes", cake: true, sized: true },
  { slug: "basque-cheesecake", name: "Basque Cheesecake", desc: "Caramelised top, creamy centre.", price: 25, image: `${R}/prod-basque-cheesecake.jpg`, alt: "Whole Basque burnt cheesecake with a deeply caramelised top", group: "Cakes", cake: true, sized: true },
  { slug: "pistachio-raspberry-tart", name: "Pistachio Raspberry Tart", desc: "Pistachio frangipane, fresh raspberries.", price: 47, image: `${R}/prod-pistachio-tart.jpg`, alt: "Pistachio tart ringed with fresh raspberries", group: "Cakes", cake: true, sized: true },
  { slug: "bento-box-cake", name: "Bento Box Cake", desc: "Mini vintage-piped cake for one or two, boxed to go.", price: 20, image: IMG.bentoCake, alt: "Pastel mini bento cake with vintage ruffle piping and a single strawberry in an open kraft box", group: "Cakes", cake: true, replaced: true },
  { slug: "assorted-croissant-box", name: "Assorted Croissant Box", desc: "Six signature croissants, chef's selection.", price: 32, image: `${R}/prod-assorted-croissant.jpg`, alt: "Open box of six assorted croissants including matcha, black sesame and strawberry cream", group: "Pastry Boxes" },
  { slug: "giant-croissant", name: "Giant Croissant", desc: "A celebration-sized croissant for sharing.", price: 25, image: `${R}/prod-giant-croissant.png`, alt: "Oversized golden croissant on a serving board", group: "Pastry Boxes" },
  { slug: "dubai-chewy-cookies", name: "Dubai Chewy Cookies", desc: "Kunafa and pistachio stuffed cookies, half dozen.", price: 22.5, image: `${R}/prod-dubai-cookie.webp`, alt: "Six cocoa-dusted Dubai chewy cookies in paper cups inside an open white gift box", group: "Pastry Boxes" },
  { slug: "strawberry-daifuku-mochi", name: "Strawberry Daifuku Mochi", desc: "Half dozen, whole strawberry and red bean.", price: 22.5, image: `${R}/prod-daifuku-mochi.jpg`, alt: "Strawberry daifuku mochi cut in half to show the strawberry inside", group: "Pastry Boxes" },
  { slug: "giant-kunafa-chocolate-bar", name: "Giant Kunafa Chocolate Bar", desc: "Pistachio kunafa in dark chocolate.", price: 25, image: `${R}/prod-kunafa-bar.jpg`, alt: "Broken chocolate bar revealing crunchy pistachio kunafa filling", group: "Pastry Boxes" },
  { slug: "half-dozen-bagels", name: "Half Dozen Bagels", desc: "Wood-fired Montreal bagels, your mix.", price: 9.15, image: `${R}/prod-bagels-half-dozen.jpg`, alt: "Row of pumpernickel and multigrain Montreal bagels", group: "Bagels & Platters" },
  { slug: "dozen-bagels", name: "Dozen Bagels", desc: "Twelve wood-fired Montreal bagels.", price: 15.95, image: `${R}/prod-bagels-dozen.jpg`, alt: "Pile of sesame, poppy and everything bagels", group: "Bagels & Platters" },
  { slug: "lox-bagel-platter", name: "Lox Bagel Platter", desc: "Bagels, smoked salmon, cream cheese, capers, dill. Serves 8 to 10.", price: 95, image: IMG.loxPlatter, alt: "Sesame and poppy seed Montreal bagels on an oak board with smoked salmon, whipped cream cheese, capers, dill, lemon and red onion", group: "Bagels & Platters", replaced: true },
  { slug: "breakfast-bagel-platter", name: "Breakfast Bagel Platter", desc: "Sliced bagels, cream cheeses, compote. Serves 6 to 12.", price: 55, image: IMG.breakfastPlatter, alt: "Halved Montreal bagels with chive and plain cream cheese, berry compote and egg and avocado bagel sandwiches", group: "Bagels & Platters", replaced: true },
];

export const GIFT_CARD = { image: `${R}/prod-gift-card.png`, alt: "Little Pebbles gift card with the pebble flower logo", amounts: [25, 50, 75, 100] };

/* ---------- Catering ---------- */

export const CATERING = [
  { id: "croissant-espresso", name: "Morning Croissant & Espresso Bar", perPerson: 18, desc: "Two croissants per guest, batch brew, espresso and matcha station with a barista." },
  { id: "bagel-lox", name: "Kensington Bagel & Lox Spread", perPerson: 22, desc: "Wood-fired bagels, smoked salmon, three cream cheeses, capers, dill, fruit." },
  { id: "dessert-table", name: "Japanese-French Dessert Table", perPerson: 26, desc: "Mini chiffon cakes, daifuku, tarts and macarons, styled on ceramic risers." },
] as const;

/* ---------- Wholesale (real prices from /wholesale-order) ---------- */

export const WHOLESALE = [
  { id: "butter-croissant", name: "Butter Croissant", baked: 2.05, frozen: 1.55 },
  { id: "pain-au-chocolat", name: "Pain au Chocolat", baked: 2.3, frozen: 1.85 },
] as const;
export const WHOLESALE_QTYS = [0, 30, 60, 90, 120];
