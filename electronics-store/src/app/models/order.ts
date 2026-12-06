export interface Order {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  totalPrice: number;
  products: {
    id: number;
    quantity: number;
  }[];
}