export type Category = 'clothes' | 'bags' | 'shoes';


export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  image: string;
}

