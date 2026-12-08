export type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
};

export const initialProducts: Product[] = [
  { id: 1, name: "Laptop", price: 1200, stock: 2 },
  { id: 2, name: "Keyboard", price: 100, stock: 3 },
  { id: 3, name: "Mouse", price: 50, stock: 9 },
  { id: 4, name: "Monitor", price: 300, stock: 0 },
];
