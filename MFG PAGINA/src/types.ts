export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  stock: number;
}

export interface Category {
  id: string;
  name: string;
  imageUrl: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id?: string;
  customerName: string;
  customerPhone: string;
  city: string;
  deliveryDay: 'Martes' | 'Jueves' | 'Sábado';
  items: CartItem[];
  total: number;
  status: 'pendiente' | 'confirmado' | 'enviado' | 'entregado' | 'cancelado';
  createdAt: any; // ServerTimestamp
  userId: string | null;
}
