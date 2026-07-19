export type Product = {
  id: string
  name: string
  category: string
  price: number
  originalPrice?: number
  image: string
  badge?: string
}

export const FACEBOOK_URL = 'https://www.facebook.com/collection.SaajBoutique'

// Replace with the boutique's real WhatsApp number (country code + number, no spaces)
export const WHATSAPP_URL =
  'https://wa.me/919999999999?text=Hi%20Saaj%20Boutique!%20I%20saw%20your%20website%20and%20would%20like%20to%20order.'

export const bestSellers = () => products.filter((p) => p.badge === 'Bestseller')

export const products: Product[] = [
  {
    id: 'saree-maroon-zari',
    name: 'Maroon Handloom Saree with Gold Zari',
    category: 'Sarees',
    price: 2499,
    originalPrice: 3199,
    image: '/images/product-saree-1.png',
    badge: 'Bestseller',
  },
  {
    id: 'saree-sage-organza',
    name: 'Sage Green Organza Floral Saree',
    category: 'Sarees',
    price: 2899,
    image: '/images/product-saree-2.png',
    badge: 'New',
  },
  {
    id: 'kurti-mustard-block',
    name: 'Mustard Block Print Cotton Kurti',
    category: 'Kurtis',
    price: 1199,
    originalPrice: 1499,
    image: '/images/product-kurti-1.png',
    badge: 'Bestseller',
  },
  {
    id: 'kurta-indigo-chikankari',
    name: 'Indigo Chikankari Anarkali Set',
    category: 'Kurtis',
    price: 1899,
    image: '/images/product-kurti-2.png',
    badge: 'New',
  },
  {
    id: 'dress-material-bandhani',
    name: 'Terracotta Bandhani Dress Material',
    category: 'Dress Materials',
    price: 1599,
    image: '/images/product-dress-material.png',
  },
  {
    id: 'jhumka-oxidized-pearl',
    name: 'Oxidized Silver Pearl Jhumkas',
    category: 'Jewelry',
    price: 549,
    originalPrice: 749,
    image: '/images/product-jewelry-1.png',
    badge: 'Bestseller',
  },
  {
    id: 'dupatta-rust-gota',
    name: 'Rust Silk Dupatta with Gota Patti',
    category: 'Dupattas',
    price: 899,
    image: '/images/product-dupatta.png',
    badge: 'Bestseller',
  },
]

export const categories = [
  { name: 'Sarees', image: '/images/product-saree-1.png' },
  { name: 'Kurtis', image: '/images/product-kurti-2.png' },
  { name: 'Dress Materials', image: '/images/product-dress-material.png' },
  { name: 'Jewelry', image: '/images/product-jewelry-1.png' },
]

export function formatINR(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
