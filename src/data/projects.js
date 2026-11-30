import blusheCover from '../assets/projects/blushe-cover.webp'
import blusheShop from '../assets/projects/blushe-shop.webp'
import blusheProduct from '../assets/projects/blushe-product.webp'
import blusheCart from '../assets/projects/blushe-cart.webp'
import blusheAbout from '../assets/projects/blushe-about.webp'
import blusheMobile from '../assets/projects/blushe-mobile.webp'

export const projects = [
  {
    title: 'Blushe Jewelry',
    tag: 'Latest',
    featured: true,
    summary:
      'A mobile-first e-commerce frontend for a jewelry brand, covering the full path from browsing to the bag.',
    points: [
      'Shop page with category filters and sorting.',
      'Product page with image thumbnails, quantity selector and expandable details.',
      'Bag page with an order summary and a free-shipping progress bar.',
    ],
    stack: ['React 19', 'Vite', 'React Router', 'Responsive UI'],
    image: blusheCover,
    gallery: [
      { src: blusheShop, alt: 'Blushe shop page with category filters' },
      { src: blusheProduct, alt: 'Blushe product details page' },
      { src: blusheCart, alt: 'Blushe bag page with order summary' },
      { src: blusheAbout, alt: 'Blushe brand story page' },
      { src: blusheMobile, alt: 'Blushe mobile layouts' },
    ],
    live: '',
    repo: '',
  },
  {
    title: 'Electrycle',
    tag: '2026',
    summary:
      'An e-waste recycling platform where users submit electronic items, track them and manage their accounts.',
    points: ['Responsive React interface built from reusable components.'],
    stack: ['React', 'JavaScript', 'CSS3'],
    image: null,
    live: '',
    repo: '',
  },
  {
    title: 'Fashion Store',
    tag: '2026',
    summary: 'An e-commerce frontend built in React.',
    points: ['Documented with UML diagrams and UI screenshots.'],
    stack: ['React', 'JavaScript', 'CSS3'],
    image: null,
    live: '',
    repo: '',
  },
  {
    title: 'Pharmacy Management System',
    tag: '2025',
    summary:
      'A web system for pharmacy inventory, sales and customer records, with medicine search and filtering for fast lookup.',
    points: [],
    stack: ['HTML', 'CSS', 'JavaScript'],
    image: null,
    live: '',
    repo: '',
  },
]