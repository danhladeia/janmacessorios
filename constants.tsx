
import { Category, Product } from './types';

// Business constants for Janmily Acessórios
export const WHATSAPP_NUMBER = "5538999235946";

// Navigation categories
export const CATEGORIES_LIST: Category[] = [
  { id: 'brincos', label: 'Brincos', icon: 'fa-gem' },
  { id: 'colares', label: 'Colares', icon: 'fa-necklace' },
  { id: 'pulseiras', label: 'Pulseiras', icon: 'fa-hand-sparkles' },
  { id: 'aneis', label: 'Anéis', icon: 'fa-ring' },
  { id: 'correntes', label: 'Correntes', icon: 'fa-link' },
  { id: 'conjuntos', label: 'Conjuntos', icon: 'fa-box-open' },
  { id: 'pulseiras-masculinas', label: 'Masculino', icon: 'fa-mars' },
  { id: 'relogios', label: 'Relógios', icon: 'fa-clock' },
];

// Product catalog
export const PRODUCTS: Product[] = [
  { 
    id: 101, 
    name: "Brincos Coração Prata", 
    price: 45.00, 
    category: "brincos", 
    badge: "Mais Vendido", 
    img: "https://images.unsplash.com/photo-1535633302703-b0703af6c392?auto=format&fit=crop&w=500&q=80",
    rating: 5,
    reviews: 12,
    description: "Delicados brincos em formato de coração, fabricados em prata 925 legítima. Perfeitos para o dia a dia."
  },
  { 
    id: 102, 
    name: "Argola Cravejada", 
    price: 89.90, 
    category: "brincos", 
    img: "https://images.unsplash.com/photo-1630139676227-427c5d4f5ab2?auto=format&fit=crop&w=500&q=80",
    rating: 4.8,
    reviews: 8
  },
  { 
    id: 301, 
    name: "Choker Coração Passante", 
    price: 60.00, 
    category: "colares", 
    badge: "Tendência", 
    img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=500&q=80",
    rating: 5,
    reviews: 24
  },
  { 
    id: 302, 
    name: "Colar Dupla Florzinha", 
    price: 60.00, 
    category: "colares", 
    img: "https://images.unsplash.com/photo-1611085583191-a3b136340921?auto=format&fit=crop&w=500&q=80",
    rating: 4.5,
    reviews: 15
  },
  { 
    id: 303, 
    name: "Colar Coração Liso", 
    price: 60.00, 
    category: "colares", 
    img: "https://images.unsplash.com/photo-1599643477877-537ef5278531?auto=format&fit=crop&w=500&q=80",
    rating: 4.9,
    reviews: 19
  },
  { 
    id: 401, 
    name: "Anel Coração Vazado", 
    price: 50.00, 
    category: "aneis", 
    badge: "Clássico", 
    img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=500&q=80",
    rating: 5,
    reviews: 31
  },
  { 
    id: 501, 
    name: "Conjunto Gota", 
    price: 90.00, 
    category: "conjuntos", 
    badge: "Presente Ideal", 
    img: "https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&w=500&q=80",
    rating: 5,
    reviews: 42
  },
  { 
    id: 701, 
    name: "Pulseira Três Pontos de Luz", 
    price: 50.00, 
    category: "pulseiras", 
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=500&q=80",
    rating: 4.7,
    reviews: 9
  },
  { 
    id: 801, 
    name: "Pulseira Grumet 3 em 1", 
    price: 130.00, 
    category: "pulseiras-masculinas", 
    badge: "Premium", 
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=500&q=80",
    rating: 5,
    reviews: 7
  },
  { 
    id: 901, 
    name: "Relógio Digital Vintage", 
    price: 189.90, 
    category: "relogios", 
    img: "https://images.unsplash.com/photo-1522312346375-d1ad505d683b?auto=format&fit=crop&w=500&q=80",
    rating: 4.6,
    reviews: 18
  }
];
