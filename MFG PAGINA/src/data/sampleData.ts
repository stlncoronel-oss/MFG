import { Product, Category } from '../types';

export const SAMPLE_CATEGORIES: Category[] = [
  { id: 'frenos', name: 'Frenos', imageUrl: 'https://images.unsplash.com/photo-1596752044800-4b6795f590b1?auto=format&fit=crop&q=80&w=400' },
  { id: 'aceites', name: 'Aceites', imageUrl: 'https://images.unsplash.com/photo-1549467724-4ce736340243?auto=format&fit=crop&q=80&w=400' },
  { id: 'filtros', name: 'Filtros', imageUrl: 'https://images.unsplash.com/photo-1593440539126-7f41f92c68e1?auto=format&fit=crop&q=80&w=400' },
  { id: 'accesorios', name: 'Accesorios', imageUrl: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=400' },
];

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Pastillas de Freno Premium',
    description: 'Pastillas de cerámica de alta resistencia para frenado silencioso y duradero.',
    price: 45.00,
    category: 'frenos',
    imageUrl: 'https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&q=80&w=400',
    stock: 20
  },
  {
    id: '2',
    name: 'Aceite Sintético 5W-30',
    description: 'Máxima protección para motores modernos. Galón de 4 litros.',
    price: 38.50,
    category: 'aceites',
    imageUrl: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=400',
    stock: 50
  },
  {
    id: '3',
    name: 'Filtro de Aire Deportivo',
    description: 'Mejora el flujo de aire y la respuesta del motor.',
    price: 25.00,
    category: 'filtros',
    imageUrl: 'https://images.unsplash.com/photo-1593440539893-68d27a4d5573?auto=format&fit=crop&q=80&w=400',
    stock: 15
  },
  {
    id: '4',
    name: 'Limpiaparabrisas Bosch',
    description: 'Silicona de alta calidad para visibilidad clara en cualquier clima.',
    price: 15.20,
    category: 'accesorios',
    imageUrl: 'https://images.unsplash.com/photo-1619689278677-d03583517455?auto=format&fit=crop&q=80&w=400',
    stock: 30
  }
];
