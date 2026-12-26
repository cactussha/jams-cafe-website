export interface BestSellerItem {
  id: string;
  category: string;
  name: string;
  price: string;
  image: string;
}

export interface MenuLineItem {
  name: string;
  price: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  fit: 'contain' | 'cover';
  imageBg?: string;
  items: MenuLineItem[];
  notes?: string[];
}

export interface GalleryItem {
  id: string;
  caption: string;
  image: string;
}

export const bestSellers: BestSellerItem[] = [
  {
    id: 'caramel-macchiato',
    category: 'CAFÉ LATTE',
    name: 'Caramel Macchiato',
    price: '₱39 / ₱49',
    image: '/assets/best-caramel-macchiato.png',
  },
  {
    id: 'original-milk-tea',
    category: 'MILK TEA',
    name: 'Original Milk Tea',
    price: '₱39 / ₱49',
    image: '/assets/best-original-milktea.png',
  },
  {
    id: 'matcha-strawberry',
    category: 'MATCHA FUSION',
    name: 'Matcha Strawberry',
    price: '₱59 / ₱69',
    image: '/assets/best-matcha-strawberry.png',
  },
];

export const menuCategories: MenuCategory[] = [
  {
    id: 'cafe-latte',
    title: 'Café Latte',
    subtitle: 'Hot or cold',
    image: '/assets/menu-latte.png',
    fit: 'contain',
    imageBg: '#faebd0',
    items: [
      { name: 'Hot Latte', price: '₱39 / ₱49' },
      { name: 'Caramel Macchiato', price: '₱39 / ₱49' },
      { name: 'Chocolate', price: '₱39 / ₱49' },
      { name: 'Hazelnut Brew', price: '₱39 / ₱49' },
      { name: 'Salted Caramel', price: '₱39 / ₱49' },
      { name: 'Vanilla Blanca', price: '₱39 / ₱49' },
      { name: 'White Cappuccino', price: '₱39 / ₱49' },
      { name: 'Red Velvet', price: '₱49 / ₱59' },
    ],
  },
  {
    id: 'cafe-americano',
    title: 'Café Americano',
    subtitle: 'Hot or cold',
    image: '/assets/menu-americano.png',
    fit: 'contain',
    imageBg: '#fbecd2',
    items: [
      { name: 'Hot Americano', price: '₱39 / ₱49' },
      { name: 'Original', price: '₱39 / ₱49' },
      { name: 'Caramel Macchiato', price: '₱39 / ₱49' },
      { name: 'Hazelnut Brew', price: '₱39 / ₱49' },
      { name: 'Salted Caramel', price: '₱39 / ₱49' },
      { name: 'Vanilla Blanca', price: '₱39 / ₱49' },
      { name: 'Black Cappuccino', price: '₱39 / ₱49' },
    ],
  },
  {
    id: 'milk-tea',
    title: 'Milk Tea',
    subtitle: 'Classic milk tea',
    image: '/assets/menu-milkteas.png',
    fit: 'contain',
    imageBg: '#f9e9cf',
    items: [
      { name: 'Original', price: '₱39 / ₱49' },
      { name: 'Brown Sugar', price: '₱39 / ₱49' },
      { name: 'Chocolate', price: '₱39 / ₱49' },
      { name: 'Cookies & Cream', price: '₱39 / ₱49' },
      { name: 'Hokkaido', price: '₱39 / ₱49' },
      { name: 'Purple Taro', price: '₱39 / ₱49' },
      { name: 'Okinawa', price: '₱39 / ₱49' },
      { name: 'Wintermelon', price: '₱39 / ₱49' },
      { name: 'Matcha', price: '₱49 / ₱59' },
    ],
  },
  {
    id: 'frappe',
    title: 'Frappé',
    subtitle: 'Blended drinks',
    image: '/assets/menu-frappe.png',
    fit: 'contain',
    imageBg: '#fbedd2',
    items: [
      { name: 'Cheesecake', price: '₱59 / ₱69' },
      { name: 'Cookies & Cream', price: '₱59 / ₱69' },
      { name: 'Java Chip', price: '₱59 / ₱69' },
      { name: 'Mocha', price: '₱59 / ₱69' },
      { name: 'Strawberry', price: '₱59 / ₱69' },
      { name: 'Vanilla Coffee', price: '₱59 / ₱69' },
    ],
  },
  {
    id: 'matcha-fusion',
    title: 'Matcha Fusion',
    subtitle: 'Medium / large',
    image: '/assets/menu-matchas.png',
    fit: 'cover',
    items: [
      { name: 'Matcha Ube Fusion', price: '₱59 / ₱69' },
      { name: 'Matcha Strawberry', price: '₱59 / ₱69' },
      { name: 'Matcha Choco Dream', price: '₱59 / ₱69' },
    ],
  },
  {
    id: 'matcha-creamy',
    title: 'Matcha Creamy',
    subtitle: 'Medium / large',
    image: '/assets/menu-creamy.png',
    fit: 'cover',
    items: [
      { name: 'Matcha Latte', price: '₱59 / ₱69' },
      { name: 'Red Velvet Crush', price: '₱59 / ₱69' },
      { name: 'Choco Loco', price: '₱59 / ₱69' },
    ],
  },
  {
    id: 'fruit-and-soda',
    title: 'Fruit & Soda',
    subtitle: 'Same flavors in both series',
    image: '/assets/menu-fruit.png',
    fit: 'contain',
    imageBg: '#fbebd1',
    items: [
      { name: 'Fruit Series', price: '₱39 / ₱49' },
      { name: 'Soda Series', price: '₱49 / ₱59' },
    ],
    notes: ['Green Apple · Blueberry · Kiwi · Lychee · Strawberry · Passionfruit'],
  },
  {
    id: 'belgian-waffles',
    title: 'Belgian Waffles',
    subtitle: 'Sweet bites',
    image: '/assets/menu-waffle.png',
    fit: 'cover',
    items: [
      { name: 'Mango Bliss', price: '₱59' },
      { name: 'Choco Crave', price: '₱59' },
      { name: 'Berry Delight', price: '₱59' },
      { name: 'Perfect Duo', price: '₱99' },
    ],
    notes: ['Perfect Duo: waffle + medium milk tea.'],
  },
  {
    id: 'sides',
    title: 'Sides',
    subtitle: 'Savory bites',
    image: '/assets/menu-snacks.png',
    fit: 'contain',
    imageBg: '#f3eadc',
    items: [
      { name: 'Cheese Sticks · 6 pcs', price: '₱30' },
      { name: 'Fries · Small', price: '₱35' },
      { name: 'Fries · Large', price: '₱55' },
    ],
  },
  {
    id: 'siomai',
    title: 'Siomai',
    subtitle: 'Pork, chicken, beef, Japanese & Dynamite',
    image: '/assets/menu-siomai.png',
    fit: 'contain',
    imageBg: '#ecdbc2',
    items: [
      { name: 'Siomai with rice or 4 pcs¹', price: '₱55' },
      { name: 'Big Siomai with rice²', price: '₱50' },
      { name: 'Japanese with rice²', price: '₱59' },
      { name: 'Dynamite with rice²', price: '₱53' },
    ],
    notes: ['¹ Siomai special poster. ² Main menu. Confirm current options and prices with the café.'],
  },
  {
    id: 'buldak-ramen',
    title: 'Buldak Ramen',
    subtitle: 'Carbonara, x3 Spicy or Cheese',
    image: '/assets/menu-ramen.png',
    fit: 'cover',
    items: [
      { name: 'Paluto Buldak', price: '₱99' },
      { name: 'For Two', price: '₱169' },
      { name: 'Group Combo', price: '₱349' },
    ],
    notes: [
      'For Two: 1 ramen + 2 milk teas.',
      'Group Combo: 2 ramen + 2 milk teas + 2 fruit teas.',
    ],
  },
  {
    id: 'add-ons',
    title: 'Add-ons',
    subtitle: 'Make it yours',
    image: '/assets/menu-addons.png',
    fit: 'contain',
    imageBg: '#f9ebd1',
    items: [
      { name: 'Espresso', price: '₱5' },
      { name: 'Pearls', price: '₱10' },
      { name: 'Nata', price: '₱10' },
      { name: 'Coffee Jelly', price: '₱10' },
      { name: 'Cream Cheese', price: '₱10' },
      { name: 'Yakult', price: '₱15' },
    ],
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gallery-matcha',
    caption: 'Matcha Fusion',
    image: '/assets/menu-matchas.png',
  },
  {
    id: 'gallery-waffles',
    caption: 'Belgian waffles',
    image: '/assets/gallery-waffle.png',
  },
  {
    id: 'gallery-shop',
    caption: 'Jam’s Cafe · Maligaya',
    image: '/assets/jams-cafe-entrance.jpg',
  },
];
