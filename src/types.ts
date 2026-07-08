export type Page = 'home' | 'products' | 'gallery' | 'contact' | 'about';

export type LocalCartItem = {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
};
