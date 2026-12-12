import type { Dish, GalleryImage } from '../types/portfolio';

export const expertise = [
  'Italian, Sushi & Indian',
  'Continental, South Indian, Chinese & Arabic',
  'Menu Planning',
  'Station Management',
  'Inventory Control',
  'Team Mentoring',
  'Fast-paced Kitchen Operations',
  'Creativity & Carving',
];

export const experience = [
  { company: 'Hilton', role: 'Chef de Partie' },
  { company: 'Casper & Gambini’s', role: 'Chef de Partie' },
  { company: 'Spicy Village Restaurant', role: 'Chef de Partie' },
  { company: 'Sathyam Grand Resort', role: 'Commi I' },
  { company: 'Minister’s Kourt', role: 'Commi I' },
  { company: 'Paradise Resort', role: 'Kitchen Training' },
];

export const dishes: Dish[] = [
  {
    name: 'Crispy Tempura Sushi Roll',
    description: 'A fusion of delicate textures and flavors, this sushi roll showcases:',
    details: [
      'Perfectly seasoned sushi rice wrapped in crispy seaweed (nori).',
      'A filling of crispy tempura shrimp, delivering a light crunch and umami flavor.',
      'Fresh, vibrant leafy greens adding color, freshness, and a hint of natural sweetness.',
      'Lightly sprinkled toasted sesame seeds for a nutty aroma and extra texture.',
    ],
    image: '/assets/portfolio/crispy-tempura-sushi-roll.jpg',
    imageAlt: 'Crispy Tempura Sushi Roll prepared by Chef Gunesh Ravi',
  },
  {
    name: 'Appam with Vegetable Stew & Cutlets',
    description: 'A classic South Indian delicacy, showcasing authentic flavors and culinary finesse:',
    details: [
      'Appam – Soft, lacy rice pancakes with a golden crust, perfectly fermented for lightness and aroma.',
      'Vegetable Stew – A mildly spiced coconut milk-based curry, cooked with fresh vegetables, black pepper, curry leaves, and aromatic spices.',
      'Crispy Cutlets – Golden-brown, spiced patties adding a crunchy texture and complementing the soft appam and creamy stew.',
    ],
    image: '/assets/portfolio/appam-vegetable-stew-cutlets.jpg',
    imageAlt: 'Appam with vegetable stew and cutlets prepared by Chef Gunesh Ravi',
  },
  {
    name: 'Momos in Spiced Curry Sauce',
    description: 'A fusion of Himalayan and Asian flavors, crafted with precision and finesse:',
    details: [
      'Steamed Momos – Soft dumplings filled with a savory mix, folded with delicate pleats for visual appeal.',
      'Spiced Curry Sauce – A rich, velvety broth infused with aromatic spices and a hint of chili oil.',
      'Fresh Vegetables & Garnish – Broccoli, carrots, and snow peas add color, crunch, and freshness, enhancing both flavor and presentation.',
    ],
    image: '/assets/portfolio/momos-spiced-curry-sauce.jpg',
    imageAlt: 'Momos in spiced curry sauce prepared by Chef Gunesh Ravi',
  },
  {
    name: 'Classic Hummus with Pita Bread',
    description: 'A smooth and creamy Middle Eastern delight, presented with authentic flair:',
    details: [
      'Hummus – A velvety blend of chickpeas, tahini, lemon juice, and olive oil, seasoned with paprika and herbs for a hint of spice and freshness.',
      'Pita Bread – Soft, warm, and perfect for dipping, complementing the rich and tangy flavors of the hummus.',
      'Garnish – A sprinkle of paprika and fresh herbs adds a vibrant touch to the presentation.',
    ],
    image: '/assets/portfolio/classic-hummus-pita.jpg',
    imageAlt: 'Classic hummus with pita bread prepared by Chef Gunesh Ravi',
  },
  {
    name: 'Crispy Chicken Kiev with Mashed Potatoes',
    description: 'A European classic, perfectly executed with attention to taste and presentation:',
    details: [
      'Chicken Kiev – Golden-fried, breadcrumb-coated chicken fillet filled with herb-infused garlic butter, ensuring a juicy, flavorful bite.',
      'Mashed Potatoes – Creamy and smooth, seasoned lightly to complement the richness of the chicken.',
      'Garnish – Fresh greens and pomegranate seeds for a refreshing contrast and vibrant visual appeal.',
    ],
    image: '/assets/portfolio/chicken-kiev-mashed-potatoes.jpg',
    imageAlt: 'Crispy Chicken Kiev with mashed potatoes prepared by Chef Gunesh Ravi',
  },
  {
    name: 'Creamy Gnocchi with Spinach & Walnuts',
    description: 'A luxurious Italian creation blending rich textures and bold flavors:',
    details: [
      'Gnocchi – Soft, pillowy potato dumplings coated in a creamy, herb-infused sauce.',
      'Fresh Spinach – Adds a hint of earthiness and vibrant green contrast.',
      'Toasted Walnuts – Provide a nutty crunch, elevating both flavor and presentation.',
      'Parmesan Shavings & Black Pepper – Finish the dish with a touch of sharpness and aromatic spice.',
    ],
    image: '/assets/portfolio/creamy-gnocchi-spinach-walnuts.jpg',
    imageAlt: 'Creamy gnocchi with spinach and walnuts prepared by Chef Gunesh Ravi',
  },
];

export const achievements = [
  {
    value: '1000',
    label: 'Happy Customers',
    description:
      'Trusted by hundreds of satisfied clients worldwide, delivering consistent quality and exceptional culinary experiences.',
  },
  {
    value: '150',
    label: 'Projects Completed',
    description:
      'Successfully completed numerous culinary projects, delivering innovative dishes and exceptional dining experiences.',
  },
  {
    value: '300',
    label: 'Food Presentation',
    description:
      'Crafted visually stunning and innovative food presentations, enhancing every dish with creativity and precision.',
  },
  {
    value: '95',
    label: 'Positive Feedback',
    description:
      'Consistently praised for exceptional culinary quality, earning high satisfaction ratings from guests and clients.',
  },
];

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#expertise' },
  { label: 'Selected Work', href: '#dishes' },
  { label: 'Experience', href: '#journey' },
  { label: 'Awards', href: '#recognition' },
  { label: 'Contact', href: '#contact' },
];

export const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61561383291958' },
  { label: 'Twitter', href: 'https://x.com/gunesh_ravi' },
  { label: 'Instagram', href: 'https://www.instagram.com/chefgunesh.ravi/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chef-guneshravi/' },
];

export function dishToGalleryImage(dish: Dish): GalleryImage {
  return { src: dish.image, alt: dish.imageAlt, label: dish.name };
}
