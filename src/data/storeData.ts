export interface Product {
  id: string;
  name: string;
  category: string;
  filterKey: string;
  price: number;
  oldPrice: number;
  discountBadge: string;
  rating: number;
  image: string;
  description: string;
  hasCountdown?: boolean;
  isNewArrival?: boolean;
  isDealOfTheDay?: boolean;
}

export interface CategoryItem {
  id: string;
  name: string;
  countText: string;
  image: string;
  filterKey: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: string;
  title: string;
  quote: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  category: string;
  author: string;
  date: string;
  title: string;
  image: string;
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'skin-care',
    name: 'Skin Care',
    countText: '52 Products',
    image: '/assets/images/cat-skincare.jpg',
    filterKey: 'Skin Care',
  },
  {
    id: 'makeup',
    name: 'Makeup',
    countText: '48 Products',
    image: '/assets/images/cat-makeup.jpg',
    filterKey: 'Make Up',
  },
  {
    id: 'hair-care',
    name: 'Hair Care',
    countText: '86 Products',
    image: '/assets/images/cat-haircare.jpg',
    filterKey: 'Hair Care',
  },
  {
    id: 'fragrances',
    name: 'Fragrances',
    countText: '27 Products',
    image: '/assets/images/cat-fragrances.jpg',
    filterKey: 'Fragrances',
  },
  {
    id: 'nail-care',
    name: 'Nail Care',
    countText: '86 Products',
    image: '/assets/images/cat-nailcare.jpg',
    filterKey: 'Nail Care',
  },
];

export const BEST_SELLER_TABS = [
  'All',
  'Skin Care',
  'Make Up',
  'Hair Care',
  'Fragrances',
  'Nail Care',
  'Body Care',
  'Accessories & Tools',
];

export const BEST_SELLERS: Product[] = [
  {
    id: 'silksculpt-serum',
    name: 'SilkSculpt Serum',
    category: 'Skin Care',
    filterKey: 'Skin Care',
    price: 35.0,
    oldPrice: 70.0,
    discountBadge: '50% off',
    rating: 4.9,
    image: '/assets/images/prod-silksculpt-serum.jpg',
    description:
      'Cold-pressed botanical peptides and hyaluronic complexes formulated to visibly firm, hydrate, and illuminate your complexion.',
    hasCountdown: true,
  },
  {
    id: 'silkskin-serum',
    name: 'SilkSkin Serum',
    category: 'Skin Care',
    filterKey: 'Skin Care',
    price: 48.0,
    oldPrice: 60.0,
    discountBadge: '20% off',
    rating: 4.8,
    image: '/assets/images/prod-silkskin-serum.jpg',
    description:
      'Dual-phase plant ceramide elixir that restores skin barrier balance and leaves a velvety dewy finish.',
  },
  {
    id: 'argan-glow',
    name: 'Argan Glow',
    category: 'Hair Care',
    filterKey: 'Hair Care',
    price: 63.0,
    oldPrice: 90.0,
    discountBadge: '30% off',
    rating: 5.0,
    image: '/assets/images/prod-argan-glow.jpg',
    description:
      'Pure Moroccan cold-pressed argan oil infused with vitamin E to smooth frizz and restore radiant shine.',
  },
  {
    id: 'argan-glow-lotion',
    name: 'Argan Glow Lotion',
    category: 'Body Care',
    filterKey: 'Body Care',
    price: 45.0,
    oldPrice: 50.0,
    discountBadge: '10% off',
    rating: 4.9,
    image: '/assets/images/prod-argan-lotion.jpg',
    description:
      'Silky fast-absorbing botanical body lotion enriched with whipped shea and nourishing argan esters.',
  },
];

export const DEALS_OF_THE_DAY: Product[] = [
  {
    id: 'smooth-foundation',
    name: 'Smooth Foundation',
    category: 'Makeup',
    filterKey: 'Make Up',
    price: 20.0,
    oldPrice: 40.0,
    discountBadge: '50% off',
    rating: 5.0,
    image: '/assets/images/prod-foundation.jpg',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
    isDealOfTheDay: true,
  },
  {
    id: 'smooth-body-cream',
    name: 'Smooth Body Cream',
    category: 'Body Care',
    filterKey: 'Body Care',
    price: 30.0,
    oldPrice: 60.0,
    discountBadge: '50% off',
    rating: 5.0,
    image: '/assets/images/prod-body-cream.jpg',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
    isDealOfTheDay: true,
  },
];

export const NEW_ARRIVALS: Product[] = [
  {
    id: 'aquaaura-wellness',
    name: 'AquaAura Wellness',
    category: 'Body Care',
    filterKey: 'Body Care',
    price: 30.0,
    oldPrice: 60.0,
    discountBadge: '50% off',
    rating: 4.8,
    image: '/assets/images/prod-aquaaura.jpg',
    description:
      'Mineral-rich botanical body soufflé with marine algae extract for deep 24-hour moisture.',
    isNewArrival: true,
  },
  {
    id: 'velvet-rose',
    name: 'Velvet Rose',
    category: 'Makeup',
    filterKey: 'Make Up',
    price: 10.0,
    oldPrice: 20.0,
    discountBadge: '50% off',
    rating: 4.9,
    image: '/assets/images/prod-velvet-rose.jpg',
    description:
      'Satin-matte botanical lip pigment crafted with rosehip seed oil and natural beeswax.',
    isNewArrival: true,
  },
  {
    id: 'herbal-haven',
    name: 'Herbal Haven',
    category: 'Body Care',
    filterKey: 'Body Care',
    price: 10.0,
    oldPrice: 20.0,
    discountBadge: '50% off',
    rating: 5.0,
    image: '/assets/images/prod-herbal-haven.jpg',
    description:
      'Triple-milled botanical cleansing bar infused with olive leaf, oat milk, and sweet almond.',
    isNewArrival: true,
  },
  {
    id: 'essence-body-gel',
    name: 'Essence Body Gel',
    category: 'Body Care',
    filterKey: 'Body Care',
    price: 30.0,
    oldPrice: 60.0,
    discountBadge: '50% off',
    rating: 4.8,
    image: '/assets/images/prod-essence-gel.jpg',
    description:
      'Cooling botanical aloe & neroli shower gel that gently cleanses without stripping moisture.',
    isNewArrival: true,
  },
  {
    id: 'hydraluxe-serum',
    name: 'HydraLuxe Serum',
    category: 'Skin Care',
    filterKey: 'Skin Care',
    price: 20.0,
    oldPrice: 40.0,
    discountBadge: '50% off',
    rating: 4.9,
    image: '/assets/images/prod-hydraluxe.jpg',
    description:
      'Chamomile and squalane intensive night concentrate for calm, supple, luminous skin.',
    isNewArrival: true,
  },
  {
    id: 'oceanmist-moisturizer',
    name: 'OceanMist Moisturizer',
    category: 'Skin Care',
    filterKey: 'Skin Care',
    price: 20.0,
    oldPrice: 40.0,
    discountBadge: '50% off',
    rating: 4.8,
    image: '/assets/images/prod-oceanmist.jpg',
    description:
      'Weightless cloud-gel daily moisturizer powered by sea kelp ferment and niacinamide.',
    isNewArrival: true,
  },
];

export const ALL_PRODUCTS: Product[] = [
  ...BEST_SELLERS,
  ...DEALS_OF_THE_DAY,
  ...NEW_ARRIVALS,
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Eleanor Pena',
    role: 'Skincare Enthusiast',
    rating: '5.0',
    title: 'My Daily Routine Feels Like a Spa Ritual',
    quote:
      'Every serum absorbs effortlessly without any heaviness. Within two weeks my skin barrier felt calmer, brighter, and noticeably more hydrated.',
    avatar: '/assets/images/avatar-1.jpg',
  },
  {
    id: 't2',
    name: 'Savannah Nguyen',
    role: 'Verified Buyer',
    rating: '4.9',
    title: 'Clean Formulas That Actually Deliver Glow',
    quote:
      'I switched my entire morning shelf to Beauty Shop botanicals. The textures feel luxurious and the natural scent is subtle and grounding.',
    avatar: '/assets/images/avatar-2.jpg',
  },
  {
    id: 't3',
    name: 'Bessie Cooper',
    role: 'Happy Customer',
    rating: '5.0',
    title: "The Best Thing I've Used for My Skin!",
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut.',
    avatar: '/assets/images/avatar-3.jpg',
  },
  {
    id: 't4',
    name: 'Devon Lane',
    role: 'Beauty Editor',
    rating: '5.0',
    title: 'Effortless Elegance in Every Bottle',
    quote:
      'From the SilkSculpt Serum to the Argan Glow hair elixir, the botanical concentration rivals boutique luxury houses at half the markup.',
    avatar: '/assets/images/avatar-4.jpg',
  },
  {
    id: 't5',
    name: 'Courtney Henry',
    role: 'Loyal Member',
    rating: '5.0',
    title: 'Fast Delivery and Thoughtful Packaging',
    quote:
      'My order arrived in two days beautifully cushioned with recyclable botanical wraps. The Smooth Body Cream is an instant staple.',
    avatar: '/assets/images/avatar-5.jpg',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    category: 'Skin Care',
    author: 'Jenny Alexander',
    date: '22 January 2025',
    title: 'Your Ultimate Guide to Healthy, Radiant Skin',
    image: '/assets/images/blog-1.jpg',
    featured: true,
  },
  {
    id: 'blog-2',
    category: 'Body Care',
    author: 'Jenny Alexander',
    date: '21 January 2025',
    title: 'The Best Body Care Products for Every Skin Type',
    image: '/assets/images/blog-2.jpg',
  },
  {
    id: 'blog-3',
    category: 'Skin Care',
    author: 'Jenny Alexander',
    date: '20 January 2025',
    title: 'Why Sun Protection is Essential for Healthy Skin',
    image: '/assets/images/blog-3.jpg',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What types of products do you offer?',
    answer:
      'We curate clean botanical skincare, nourishing hair care, silk-finish makeup, artisanal fragrances, body care, and holistic nail essentials crafted without harsh sulfates or parabens.',
  },
  {
    id: 'faq-2',
    question: 'Do you offer any discounts or promotions?',
    answer:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua eiusmod tempor incididunt ut labore...',
  },
  {
    id: 'faq-3',
    question: 'How can I provide feedback about my experience?',
    answer:
      'You can leave a verified product review directly from your order confirmation email or reach our care team anytime through the Contact Us portal.',
  },
  {
    id: 'faq-4',
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit and debit cards, Apple Pay, Google Pay, Shop Pay, and split-installment options at checkout with end-to-end encryption.',
  },
  {
    id: 'faq-5',
    question: 'Do you offer customer support?',
    answer:
      'Yes! Our skincare specialists and customer support team are available 24x7 via live chat, email, and phone to help with shade matching and order inquiries.',
  },
  {
    id: 'faq-6',
    question: 'How do I track my order?',
    answer:
      'Once your parcel dispatches, you receive an instant tracking link via email and SMS, or you can use Track Your Order in the footer anytime.',
  },
];

export const MARQUEE_ITEMS = [
  'Skin Care',
  'Makeup',
  'Hair Care',
  'Fragrances',
  'Nail Care',
  'Body Care',
];
